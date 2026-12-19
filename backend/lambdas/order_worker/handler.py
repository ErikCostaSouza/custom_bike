import json
import os
import time
from decimal import Decimal
import boto3
from boto3.dynamodb.conditions import Key

AWS_REGION = os.environ.get("AWS_REGION", "us-east-1")
LOCALSTACK_HOSTNAME = os.environ.get("LOCALSTACK_HOSTNAME")
AWS_ENDPOINT_URL = os.environ.get("AWS_ENDPOINT_URL")

if not AWS_ENDPOINT_URL and LOCALSTACK_HOSTNAME:
    AWS_ENDPOINT_URL = f"http://{LOCALSTACK_HOSTNAME}:4566"

CATALOG_TABLE = os.environ.get("CATALOG_TABLE", "velocustom-catalog")
ORDERS_TABLE = os.environ.get("ORDERS_TABLE", "velocustom-orders")
ASSETS_BUCKET = os.environ.get("ASSETS_BUCKET", "velocustom-saas-assets")


def get_boto_kwargs():
    kwargs = {"region_name": AWS_REGION}
    if AWS_ENDPOINT_URL:
        kwargs["endpoint_url"] = AWS_ENDPOINT_URL
    return kwargs


dynamodb = boto3.resource("dynamodb", **get_boto_kwargs())
s3_client = boto3.client("s3", **get_boto_kwargs())


class DecimalEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Decimal):
            if obj % 1 == 0:
                return int(obj)
            return float(obj)
        return super().default(obj)


def lambda_handler(event, context):
    """
    Worker Lambda acionada automaticamente pela fila SQS (velocustom-orders-queue).
    Para cada pedido criado:
    1. Desconta 1 unidade de estoque no DynamoDB (velocustom-catalog) das peças usadas.
    2. Atualiza o registro da Ordem de Serviço no DynamoDB (velocustom-orders).
    3. Grava o manifesto técnico processado no S3 (velocustom-saas-assets).
    """
    records = event.get("Records", [])
    processed_orders = []

    cat_table = dynamodb.Table(CATALOG_TABLE)
    ord_table = dynamodb.Table(ORDERS_TABLE)

    for record in records:
        try:
            payload = json.loads(record.get("body", "{}"))
            tenant_id = payload.get("tenantId", "oficina-matriz-sp")
            order_id = payload.get("orderId")
            order = payload.get("order", {})
            build = order.get("build", {})

            # Busca catálogo da oficina para encontrar o SKU de cada optionId instalado
            cat_items = cat_table.query(
                KeyConditionExpression=Key("tenantId").eq(tenant_id)
            ).get("Items", [])

            deducted_skus = []
            for cat_id, selection in build.items():
                opt_id = selection.get("option")
                matched = next(
                    (
                        item
                        for item in cat_items
                        if item.get("categoryId") == cat_id and item.get("id") == opt_id
                    ),
                    None,
                )
                if matched and matched.get("sku"):
                    sku = matched["sku"]
                    current_stock = int(matched.get("stock", 1))
                    new_stock = max(0, current_stock - 1)
                    cat_table.update_item(
                        Key={"tenantId": tenant_id, "sku": sku},
                        UpdateExpression="SET stock = :st",
                        ExpressionAttributeValues={":st": Decimal(new_stock)},
                    )
                    deducted_skus.append(sku)

            processed_at = time.strftime("%d/%m/%Y %H:%M:%S")
            if order_id:
                ord_table.update_item(
                    Key={"tenantId": tenant_id, "orderId": order_id},
                    UpdateExpression="SET workerProcessed = :wp, processedAt = :pa, deductedSkus = :ds",
                    ExpressionAttributeValues={
                        ":wp": True,
                        ":pa": processed_at,
                        ":ds": deducted_skus,
                    },
                )

            s3_key = f"orders/{tenant_id}/{order_id}.json"
            receipt_doc = {
                "orderId": order_id,
                "tenantId": tenant_id,
                "processedByLambda": "velocustom-order-worker",
                "processedAt": processed_at,
                "deductedSkus": deducted_skus,
                "orderDetails": order,
            }
            s3_client.put_object(
                Bucket=ASSETS_BUCKET,
                Key=s3_key,
                Body=json.dumps(
                    receipt_doc, cls=DecimalEncoder, ensure_ascii=False, indent=2
                ).encode("utf-8"),
                ContentType="application/json",
            )

            processed_orders.append(order_id)
        except Exception as exc:
            print(f"[order_worker] Erro ao processar mensagem SQS: {exc}")

    return {"statusCode": 200, "processedOrders": processed_orders}
