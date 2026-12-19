import json
import os
import time
import urllib.parse
from decimal import Decimal
import boto3
from boto3.dynamodb.conditions import Key

AWS_REGION = os.environ.get("AWS_REGION", "us-east-1")
LOCALSTACK_HOSTNAME = os.environ.get("LOCALSTACK_HOSTNAME")
AWS_ENDPOINT_URL = os.environ.get("AWS_ENDPOINT_URL")

if not AWS_ENDPOINT_URL and LOCALSTACK_HOSTNAME:
    AWS_ENDPOINT_URL = f"http://{LOCALSTACK_HOSTNAME}:4566"

TENANTS_TABLE = os.environ.get("TENANTS_TABLE", "velocustom-tenants")
CATALOG_TABLE = os.environ.get("CATALOG_TABLE", "velocustom-catalog")
GARAGE_TABLE = os.environ.get("GARAGE_TABLE", "velocustom-garage")
ORDERS_TABLE = os.environ.get("ORDERS_TABLE", "velocustom-orders")
ASSETS_BUCKET = os.environ.get("ASSETS_BUCKET", "velocustom-saas-assets")
ORDERS_QUEUE_URL = os.environ.get("ORDERS_QUEUE_URL", "")


def get_boto_kwargs():
    kwargs = {"region_name": AWS_REGION}
    if AWS_ENDPOINT_URL:
        kwargs["endpoint_url"] = AWS_ENDPOINT_URL
    return kwargs


dynamodb = boto3.resource("dynamodb", **get_boto_kwargs())
s3_client = boto3.client("s3", **get_boto_kwargs())
sqs_client = boto3.client("sqs", **get_boto_kwargs())


class DecimalEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Decimal):
            if obj % 1 == 0:
                return int(obj)
            return float(obj)
        return super().default(obj)


def to_decimal(obj):
    return json.loads(json.dumps(obj), parse_float=Decimal, parse_int=Decimal)


def build_response(status_code, body):
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type,Authorization,X-Tenant-Id",
        },
        "body": json.dumps(body, cls=DecimalEncoder, ensure_ascii=False),
    }


DEFAULT_TENANTS = [
    {
        "tenantId": "oficina-matriz-sp",
        "name": "VeloCustom Flagship SP",
        "city": "São Paulo, SP",
        "plan": "ENTERPRISE",
        "markupMultiplier": 1.0,
        "createdAt": "01/11/2026",
    },
    {
        "tenantId": "gravel-lab-cwb",
        "name": "Gravel Lab & Adventure",
        "city": "Curitiba, PR",
        "plan": "PRO",
        "markupMultiplier": 0.95,
        "createdAt": "05/11/2026",
    },
    {
        "tenantId": "urban-hub-rj",
        "name": "Carioca Commuter Bike Shop",
        "city": "Rio de Janeiro, RJ",
        "plan": "STARTER",
        "markupMultiplier": 0.92,
        "createdAt": "08/11/2026",
    },
]


def ensure_default_tenants():
    table = dynamodb.Table(TENANTS_TABLE)
    resp = table.scan(Limit=10)
    items = resp.get("Items", [])
    if not items:
        for t in DEFAULT_TENANTS:
            table.put_item(Item=to_decimal(t))
        return DEFAULT_TENANTS
    return items


def resolve_queue_url():
    if ORDERS_QUEUE_URL:
        return ORDERS_QUEUE_URL
    try:
        resp = sqs_client.get_queue_url(QueueName="velocustom-orders-queue")
        return resp.get("QueueUrl", "")
    except Exception:
        return ""


def handle_health():
    tenants = ensure_default_tenants()
    s3_objects_count = 0
    try:
        s3_resp = s3_client.list_objects_v2(Bucket=ASSETS_BUCKET)
        s3_objects_count = s3_resp.get("KeyCount", 0)
    except Exception:
        pass

    queue_url = resolve_queue_url()
    return build_response(
        200,
        {
            "ok": True,
            "provider": "AWS Lambda + LocalStack" if AWS_ENDPOINT_URL else "AWS Cloud",
            "region": AWS_REGION,
            "services": {
                "dynamodb": {
                    "tenantsTable": TENANTS_TABLE,
                    "catalogTable": CATALOG_TABLE,
                    "garageTable": GARAGE_TABLE,
                    "ordersTable": ORDERS_TABLE,
                    "activeTenants": len(tenants),
                },
                "s3": {
                    "bucket": ASSETS_BUCKET,
                    "storedReceipts": s3_objects_count,
                },
                "sqs": {
                    "queueUrl": queue_url,
                    "status": "ACTIVE" if queue_url else "NOT_CONFIGURED",
                },
            },
        },
    )


def handle_get_tenants():
    items = ensure_default_tenants()
    items.sort(key=lambda x: x.get("tenantId", ""))
    return build_response(200, {"tenants": items})


def handle_create_tenant(body):
    tenant_id = body.get("tenantId") or f"oficina-{int(time.time())}"
    tenant_item = {
        "tenantId": tenant_id,
        "name": body.get("name", "Nova Oficina SaaS"),
        "city": body.get("city", "Brasil"),
        "plan": body.get("plan", "PRO"),
        "markupMultiplier": body.get("markupMultiplier", 1.0),
        "createdAt": body.get("createdAt", time.strftime("%d/%m/%Y")),
    }
    dynamodb.Table(TENANTS_TABLE).put_item(Item=to_decimal(tenant_item))
    return build_response(201, {"tenant": tenant_item})


def handle_seed_tenant(body):
    tenant_id = body.get("tenantId", "oficina-matriz-sp")
    catalog_items = body.get("catalog", [])
    garage_items = body.get("garage", [])
    order_items = body.get("orders", [])

    ensure_default_tenants()

    cat_table = dynamodb.Table(CATALOG_TABLE)
    existing_cat = cat_table.query(
        KeyConditionExpression=Key("tenantId").eq(tenant_id), Limit=1
    ).get("Items", [])

    seeded_counts = {"catalog": 0, "garage": 0, "orders": 0}

    if not existing_cat and catalog_items:
        with cat_table.batch_writer() as batch:
            for item in catalog_items:
                row = dict(item)
                row["tenantId"] = tenant_id
                batch.put_item(Item=to_decimal(row))
                seeded_counts["catalog"] += 1

    gar_table = dynamodb.Table(GARAGE_TABLE)
    existing_gar = gar_table.query(
        KeyConditionExpression=Key("tenantId").eq(tenant_id), Limit=1
    ).get("Items", [])
    if not existing_gar and garage_items:
        with gar_table.batch_writer() as batch:
            for item in garage_items:
                row = dict(item)
                row["tenantId"] = tenant_id
                row["bikeId"] = str(row.get("id") or f"bike_{int(time.time()*1000)}")
                batch.put_item(Item=to_decimal(row))
                seeded_counts["garage"] += 1

    ord_table = dynamodb.Table(ORDERS_TABLE)
    existing_ord = ord_table.query(
        KeyConditionExpression=Key("tenantId").eq(tenant_id), Limit=1
    ).get("Items", [])
    if not existing_ord and order_items:
        with ord_table.batch_writer() as batch:
            for item in order_items:
                row = dict(item)
                row["tenantId"] = tenant_id
                row["orderId"] = str(row.get("id") or f"OS-{int(time.time())}")
                batch.put_item(Item=to_decimal(row))
                seeded_counts["orders"] += 1

    return build_response(
        200,
        {
            "ok": True,
            "tenantId": tenant_id,
            "seeded": seeded_counts,
        },
    )


def handle_get_all_tenant_data(tenant_id):
    tenants = ensure_default_tenants()
    cat_items = (
        dynamodb.Table(CATALOG_TABLE)
        .query(KeyConditionExpression=Key("tenantId").eq(tenant_id))
        .get("Items", [])
    )
    gar_items = (
        dynamodb.Table(GARAGE_TABLE)
        .query(KeyConditionExpression=Key("tenantId").eq(tenant_id))
        .get("Items", [])
    )
    ord_items = (
        dynamodb.Table(ORDERS_TABLE)
        .query(KeyConditionExpression=Key("tenantId").eq(tenant_id))
        .get("Items", [])
    )

    ord_items.sort(key=lambda x: x.get("orderId", ""), reverse=True)

    s3_files = []
    try:
        s3_resp = s3_client.list_objects_v2(
            Bucket=ASSETS_BUCKET, Prefix=f"orders/{tenant_id}/"
        )
        for obj in s3_resp.get("Contents", []):
            s3_files.append(
                {
                    "key": obj["Key"],
                    "size": obj["Size"],
                    "lastModified": obj["LastModified"].isoformat(),
                }
            )
    except Exception:
        pass

    return build_response(
        200,
        {
            "tenantId": tenant_id,
            "tenants": tenants,
            "catalog": cat_items,
            "garage": gar_items,
            "orders": ord_items,
            "s3Receipts": s3_files,
        },
    )


def handle_upsert_catalog_part(body):
    tenant_id = body.get("tenantId", "oficina-matriz-sp")
    part = dict(body.get("part", body))
    part["tenantId"] = tenant_id
    part["sku"] = str(part.get("sku") or f"VC-SKU-{int(time.time())}")

    dynamodb.Table(CATALOG_TABLE).put_item(Item=to_decimal(part))
    return build_response(201, {"ok": True, "part": part})


def handle_save_garage_bike(body):
    tenant_id = body.get("tenantId", "oficina-matriz-sp")
    bike = dict(body.get("bike", body))
    bike_id = str(bike.get("id") or bike.get("bikeId") or f"bike_{int(time.time()*1000)}")
    bike["id"] = bike_id
    bike["bikeId"] = bike_id
    bike["tenantId"] = tenant_id

    dynamodb.Table(GARAGE_TABLE).put_item(Item=to_decimal(bike))

    s3_key = f"garage/{tenant_id}/{bike_id}.json"
    try:
        s3_client.put_object(
            Bucket=ASSETS_BUCKET,
            Key=s3_key,
            Body=json.dumps(bike, cls=DecimalEncoder, ensure_ascii=False, indent=2).encode(
                "utf-8"
            ),
            ContentType="application/json",
        )
        bike["s3SpecKey"] = s3_key
    except Exception:
        pass

    return build_response(201, {"ok": True, "bike": bike})


def handle_delete_garage_bike(tenant_id, bike_id):
    dynamodb.Table(GARAGE_TABLE).delete_item(
        Key={"tenantId": tenant_id, "bikeId": bike_id}
    )
    return build_response(200, {"ok": True, "deletedBikeId": bike_id})


def handle_create_order(body):
    tenant_id = body.get("tenantId", "oficina-matriz-sp")
    order = dict(body.get("order", body))
    order_id = str(order.get("id") or order.get("orderId") or f"OS-{int(time.time())}")
    order["id"] = order_id
    order["orderId"] = order_id
    order["tenantId"] = tenant_id
    order["status"] = order.get("status", "aberto")

    s3_key = f"orders/{tenant_id}/{order_id}.json"
    order["s3ReceiptKey"] = s3_key

    dynamodb.Table(ORDERS_TABLE).put_item(Item=to_decimal(order))

    # Salva a Ordem de Serviço no S3 e publica evento na fila SQS
    try:
        s3_client.put_object(
            Bucket=ASSETS_BUCKET,
            Key=s3_key,
            Body=json.dumps(order, cls=DecimalEncoder, ensure_ascii=False, indent=2).encode(
                "utf-8"
            ),
            ContentType="application/json",
        )
    except Exception:
        pass

    queue_url = resolve_queue_url()
    sqs_message_id = None
    if queue_url:
        try:
            sqs_resp = sqs_client.send_message(
                QueueUrl=queue_url,
                MessageBody=json.dumps(
                    {
                        "event": "ORDER_CREATED",
                        "tenantId": tenant_id,
                        "orderId": order_id,
                        "order": order,
                    },
                    cls=DecimalEncoder,
                ),
            )
            sqs_message_id = sqs_resp.get("MessageId")
        except Exception:
            pass

    return build_response(
        201,
        {
            "ok": True,
            "order": order,
            "sqsMessageId": sqs_message_id,
            "s3ReceiptKey": s3_key,
        },
    )


def handle_update_order_status(body):
    tenant_id = body.get("tenantId", "oficina-matriz-sp")
    order_id = str(body.get("orderId") or body.get("id"))
    status = body.get("status", "feito")
    closed_at = body.get("closedAt") or time.strftime("%d/%m %H:%M")

    table = dynamodb.Table(ORDERS_TABLE)
    resp = table.update_item(
        Key={"tenantId": tenant_id, "orderId": order_id},
        UpdateExpression="SET #st = :s, closedAt = :c",
        ExpressionAttributeNames={"#st": "status"},
        ExpressionAttributeValues={":s": status, ":c": closed_at},
        ReturnValues="ALL_NEW",
    )
    return build_response(200, {"ok": True, "order": resp.get("Attributes", {})})


def lambda_handler(event, context):
    http_method = (
        event.get("httpMethod")
        or event.get("requestContext", {}).get("http", {}).get("method")
        or "GET"
    ).upper()

    if http_method == "OPTIONS":
        return build_response(200, {"ok": True})

    raw_path = event.get("path") or event.get("rawPath") or "/"
    # Remove stage prefix if invoked via API Gateway stage (e.g. /prod/api/...)
    if raw_path.startswith("/prod"):
        raw_path = raw_path[len("/prod") :] or "/"

    query_params = event.get("queryStringParameters") or {}
    if not query_params and event.get("rawQueryString"):
        parsed_qs = urllib.parse.parse_qs(event["rawQueryString"])
        query_params = {k: v[0] for k, v in parsed_qs.items()}

    tenant_id = query_params.get("tenantId") or "oficina-matriz-sp"

    body = {}
    if event.get("body"):
        try:
            body = json.loads(event["body"])
        except Exception:
            body = {}

    try:
        if raw_path in ["/", "/health", "/api/health"]:
            return handle_health()

        if raw_path in ["/tenants", "/api/tenants"]:
            if http_method == "GET":
                return handle_get_tenants()
            if http_method == "POST":
                return handle_create_tenant(body)

        if raw_path in ["/seed", "/api/seed"] and http_method == "POST":
            return handle_seed_tenant(body)

        if raw_path in ["/state", "/api/state"] and http_method == "GET":
            return handle_get_all_tenant_data(tenant_id)

        if raw_path in ["/catalog", "/api/catalog"]:
            if http_method == "POST":
                return handle_upsert_catalog_part(body)

        if raw_path in ["/garage", "/api/garage"]:
            if http_method == "POST":
                return handle_save_garage_bike(body)
            if http_method == "DELETE":
                bike_id = query_params.get("bikeId") or body.get("bikeId")
                return handle_delete_garage_bike(tenant_id, bike_id)

        if raw_path in ["/orders", "/api/orders"]:
            if http_method == "POST":
                return handle_create_order(body)
            if http_method in ["PATCH", "PUT"]:
                return handle_update_order_status(body)

        return build_response(
            404, {"error": f"Rota não encontrada: {http_method} {raw_path}"}
        )
    except Exception as exc:
        return build_response(500, {"error": str(exc), "path": raw_path})
