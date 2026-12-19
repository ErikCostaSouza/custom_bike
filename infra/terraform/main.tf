# ============================================================================
# 1. DYNAMODB TABLES (MULTI-TENANT SAAS • PAY_PER_REQUEST / FREE TIER)
# ============================================================================

resource "aws_dynamodb_table" "tenants" {
  name         = "${var.project_name}-tenants"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "tenantId"

  attribute {
    name = "tenantId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "catalog" {
  name         = "${var.project_name}-catalog"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "tenantId"
  range_key    = "sku"

  attribute {
    name = "tenantId"
    type = "S"
  }

  attribute {
    name = "sku"
    type = "S"
  }
}

resource "aws_dynamodb_table" "garage" {
  name         = "${var.project_name}-garage"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "tenantId"
  range_key    = "bikeId"

  attribute {
    name = "tenantId"
    type = "S"
  }

  attribute {
    name = "bikeId"
    type = "S"
  }
}

resource "aws_dynamodb_table" "orders" {
  name         = "${var.project_name}-orders"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "tenantId"
  range_key    = "orderId"

  attribute {
    name = "tenantId"
    type = "S"
  }

  attribute {
    name = "orderId"
    type = "S"
  }
}

# ============================================================================
# 2. AMAZON S3 BUCKET (ORDENS DE SERVIÇO, FICHAS TÉCNICAS & ASSETS)
# ============================================================================

resource "aws_s3_bucket" "assets" {
  bucket        = "${var.project_name}-saas-assets"
  force_destroy = true
}

resource "aws_s3_bucket_cors_configuration" "assets_cors" {
  bucket = aws_s3_bucket.assets.id

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["GET", "PUT", "POST", "DELETE", "HEAD"]
    allowed_origins = ["*"]
    expose_headers  = ["ETag"]
    max_age_seconds = 3000
  }
}

# ============================================================================
# 3. AMAZON SQS QUEUE + DEAD LETTER QUEUE (FILA ASSÍNCRONA DE PEDIDOS #OS)
# ============================================================================

resource "aws_sqs_queue" "orders_dlq" {
  name                      = "${var.project_name}-orders-dlq"
  message_retention_seconds = 1209600 # 14 dias
}

resource "aws_sqs_queue" "orders_queue" {
  name                       = "${var.project_name}-orders-queue"
  visibility_timeout_seconds = 30
  message_retention_seconds  = 345600 # 4 dias

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.orders_dlq.arn
    maxReceiveCount     = 3
  })
}

# ============================================================================
# 4. IAM ROLE & POLICY PARA AS FUNÇÕES AWS LAMBDA
# ============================================================================

resource "aws_iam_role" "lambda_exec" {
  name = "${var.project_name}-lambda-exec-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_role_policy" "lambda_saas_policy" {
  name = "${var.project_name}-lambda-saas-policy"
  role = aws_iam_role.lambda_exec.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Query",
          "dynamodb:Scan",
          "dynamodb:BatchWriteItem"
        ]
        Resource = [
          aws_dynamodb_table.tenants.arn,
          aws_dynamodb_table.catalog.arn,
          aws_dynamodb_table.garage.arn,
          aws_dynamodb_table.orders.arn
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:PutObject",
          "s3:ListBucket",
          "s3:DeleteObject"
        ]
        Resource = [
          aws_s3_bucket.assets.arn,
          "${aws_s3_bucket.assets.arn}/*"
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "sqs:SendMessage",
          "sqs:ReceiveMessage",
          "sqs:DeleteMessage",
          "sqs:GetQueueAttributes",
          "sqs:GetQueueUrl"
        ]
        Resource = [
          aws_sqs_queue.orders_queue.arn,
          aws_sqs_queue.orders_dlq.arn
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "arn:aws:logs:*:*:*"
      }
    ]
  })
}

# ============================================================================
# 5. EMPACOTAMENTO (.ZIP) & CRIAÇÃO DAS FUNÇÕES AWS LAMBDA
# ============================================================================

data "archive_file" "api_handler_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../backend/lambdas/api_handler"
  output_path = "${path.module}/.build/api_handler.zip"
}

data "archive_file" "order_worker_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../backend/lambdas/order_worker"
  output_path = "${path.module}/.build/order_worker.zip"
}

resource "aws_lambda_function" "api_handler" {
  function_name    = "${var.project_name}-api-handler"
  role             = aws_iam_role.lambda_exec.arn
  handler          = "handler.lambda_handler"
  runtime          = "python3.11"
  filename         = data.archive_file.api_handler_zip.output_path
  source_code_hash = data.archive_file.api_handler_zip.output_base64sha256
  timeout          = 20
  memory_size      = 256

  environment {
    variables = {
      TENANTS_TABLE    = aws_dynamodb_table.tenants.name
      CATALOG_TABLE    = aws_dynamodb_table.catalog.name
      GARAGE_TABLE     = aws_dynamodb_table.garage.name
      ORDERS_TABLE     = aws_dynamodb_table.orders.name
      ASSETS_BUCKET    = aws_s3_bucket.assets.bucket
      ORDERS_QUEUE_URL = aws_sqs_queue.orders_queue.id
    }
  }
}

resource "aws_lambda_function_url" "api_url" {
  function_name      = aws_lambda_function.api_handler.function_name
  authorization_type = "NONE"

  cors {
    allow_credentials = false
    allow_origins     = ["*"]
    allow_methods     = ["*"]
    allow_headers     = ["*"]
    max_age           = 86400
  }
}

resource "aws_lambda_function" "order_worker" {
  function_name    = "${var.project_name}-order-worker"
  role             = aws_iam_role.lambda_exec.arn
  handler          = "handler.lambda_handler"
  runtime          = "python3.11"
  filename         = data.archive_file.order_worker_zip.output_path
  source_code_hash = data.archive_file.order_worker_zip.output_base64sha256
  timeout          = 25
  memory_size      = 256

  environment {
    variables = {
      CATALOG_TABLE = aws_dynamodb_table.catalog.name
      ORDERS_TABLE  = aws_dynamodb_table.orders.name
      ASSETS_BUCKET = aws_s3_bucket.assets.bucket
    }
  }
}

# Gatilho SQS -> AWS Lambda Worker
resource "aws_lambda_event_source_mapping" "sqs_to_order_worker" {
  event_source_arn = aws_sqs_queue.orders_queue.arn
  function_name    = aws_lambda_function.order_worker.arn
  batch_size       = 5
  enabled          = true
}

# ============================================================================
# 6. AMAZON API GATEWAY (REST API INTEGRADA COM A LAMBDA)
# ============================================================================

resource "aws_api_gateway_rest_api" "saas_api" {
  name        = "${var.project_name}-rest-api"
  description = "API Gateway Multi-Tenant do SaaS VeloCustom"
}

resource "aws_api_gateway_resource" "proxy" {
  rest_api_id = aws_api_gateway_rest_api.saas_api.id
  parent_id   = aws_api_gateway_rest_api.saas_api.root_resource_id
  path_part   = "{proxy+}"
}

resource "aws_api_gateway_method" "proxy_any" {
  rest_api_id   = aws_api_gateway_rest_api.saas_api.id
  resource_id   = aws_api_gateway_resource.proxy.id
  http_method   = "ANY"
  authorization = "NONE"
}

resource "aws_api_gateway_integration" "lambda_proxy" {
  rest_api_id             = aws_api_gateway_rest_api.saas_api.id
  resource_id             = aws_api_gateway_method.proxy_any.resource_id
  http_method             = aws_api_gateway_method.proxy_any.http_method
  integration_http_method = "POST"
  type                    = "AWS_PROXY"
  uri                     = aws_lambda_function.api_handler.invoke_arn
}

resource "aws_api_gateway_deployment" "saas_deploy" {
  depends_on = [
    aws_api_gateway_integration.lambda_proxy
  ]

  rest_api_id = aws_api_gateway_rest_api.saas_api.id
}

resource "aws_api_gateway_stage" "prod" {
  deployment_id = aws_api_gateway_deployment.saas_deploy.id
  rest_api_id   = aws_api_gateway_rest_api.saas_api.id
  stage_name    = "prod"
}

resource "aws_lambda_permission" "apigw_permission" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.api_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_api_gateway_rest_api.saas_api.execution_arn}/*/*"
}
