output "dynamodb_tables" {
  description = "Tabelas DynamoDB provisionadas para o SaaS Multi-Tenant"
  value = {
    tenants = aws_dynamodb_table.tenants.name
    catalog = aws_dynamodb_table.catalog.name
    garage  = aws_dynamodb_table.garage.name
    orders  = aws_dynamodb_table.orders.name
  }
}

output "s3_assets_bucket" {
  description = "Bucket S3 de Ordens de Serviço e Fichas Técnicas"
  value       = aws_s3_bucket.assets.bucket
}

output "sqs_orders_queue_url" {
  description = "URL da fila SQS de processamento de pedidos"
  value       = aws_sqs_queue.orders_queue.id
}

output "lambda_function_url" {
  description = "Function URL direta da Lambda API"
  value       = aws_lambda_function_url.api_url.function_url
}

output "api_gateway_id" {
  description = "ID do API Gateway REST API"
  value       = aws_api_gateway_rest_api.saas_api.id
}

output "api_gateway_localstack_url" {
  description = "URL do API Gateway no LocalStack (acessível do navegador em localhost:4566)"
  value       = "http://localhost:4566/restapis/${aws_api_gateway_rest_api.saas_api.id}/${aws_api_gateway_stage.prod.stage_name}/_user_request_"
}
