#!/usr/bin/env python3
"""
VELOCUSTOM ETL PIPELINE — Arquitetura Medallion (Bronze -> Silver -> Gold -> DynamoDB)

Uso:
  python etl/run_pipeline.py
  python etl/run_pipeline.py --endpoint http://localhost:4566
  python etl/run_pipeline.py --offline
"""

import argparse
import os
import sys
import pathlib

# Garante importações relativas à raiz do projeto
ROOT_DIR = pathlib.Path(__file__).resolve().parents[1]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from etl.extractors.catalog_extractor import run_bronze_extraction
from etl.transformers.geometry_normalizer import run_silver_transformation
from etl.transformers.sprite_processor import run_sprite_medallion_pipeline
from etl.loaders.gold_publisher import run_gold_publish


def try_connect_aws(endpoint_url: str, region: str, offline: bool):
    if offline:
        return None, None
    try:
        import boto3

        kwargs = {
            "region_name": region,
            "aws_access_key_id": os.environ.get("AWS_ACCESS_KEY_ID", "test"),
            "aws_secret_access_key": os.environ.get("AWS_SECRET_ACCESS_KEY", "test"),
        }
        if endpoint_url:
            kwargs["endpoint_url"] = endpoint_url

        s3 = boto3.client("s3", **kwargs)
        ddb = boto3.resource("dynamodb", **kwargs)
        # Teste rápido de conectividade com o LocalStack
        s3.list_buckets()
        return s3, ddb
    except Exception as exc:
        print(f"[INFO] LocalStack/AWS offline ou boto3 indisponível ({exc}). Executando em modo espelho local.")
        return None, None


def main():
    parser = argparse.ArgumentParser(description="Pipeline ETL Medallion de Quadros e Garfos Reais — VeloCustom SaaS")
    parser.add_argument("--endpoint", default=os.environ.get("AWS_ENDPOINT_URL", "http://localhost:4566"))
    parser.add_argument("--region", default=os.environ.get("AWS_REGION", "us-east-1"))
    parser.add_argument("--bucket", default=os.environ.get("ASSETS_BUCKET", "velocustom-saas-assets"))
    parser.add_argument("--table", default=os.environ.get("CATALOG_TABLE", "velocustom-catalog"))
    parser.add_argument("--offline", action="store_true", help="Executa apenas localmente sem tentar conectar ao LocalStack")
    args = parser.parse_args()

    print("=" * 68)
    print(" 🚲 VELOCUSTOM DATA LAKE — ETL MEDALLION (QUADROS & GARFOS REAIS)")
    print("=" * 68)

    s3_client, ddb_resource = try_connect_aws(args.endpoint, args.region, args.offline)
    mode_label = f"AWS LocalStack ({args.endpoint})" if s3_client else "Espelho Local (etl/output/ + etl-catalog-data.js)"
    print(f"📡 Destino Cloud: {mode_label}\n")

    print("🥉 [1/3] CAMADA BRONZE — Extração de fontes brutas (JSON + CSV Dropzone)...")
    bronze = run_bronze_extraction(s3_client=s3_client, bucket_name=args.bucket)
    p = bronze["payload"]
    print(f"   ✓ Extraídos {p['framesCount']} quadros e {p['forksCount']} garfos.")
    if bronze["s3Keys"]:
        for k in bronze["s3Keys"]:
            print(f"   ✓ Persistido no S3: {k}")

    print("\n🥈 [2/3] CAMADA SILVER — Normalização de geometria (mm/°) & Data Quality...")
    silver = run_silver_transformation(p, s3_client=s3_client, bucket_name=args.bucket)
    qr = silver["qualityReport"]
    print(f"   ✓ Válidos: {qr['framesValid']} quadros | {qr['forksValid']} garfos | Rejeitados: {qr['rejectedCount']}")
    if silver["s3Keys"]:
        for k in silver["s3Keys"]:
            print(f"   ✓ Persistido no S3: {k}")

    print("\n🖼️ [2.5/3] PIPELINE DE SPRITES HD — Recorte Alpha (Pillow) + Validação de Âncoras...")
    sprites = run_sprite_medallion_pipeline(s3_client=s3_client, bucket_name=args.bucket)
    sr = sprites["report"]
    print(
        f"   ✓ Sprites HD processados: {sr['framesSprites']} quadros | {sr['forksSprites']} garfos | "
        f"{sr.get('componentSprites', 0)} componentes (Total: {sr['totalSprites']}) | Rejeitados: {len(sr['rejected'])}"
    )

    print("\n🥇 [3/3] CAMADA GOLD — Publicação do Catálogo Master + Sprites HD + Carga DynamoDB...")
    gold = run_gold_publish(
        silver,
        sprite_result=sprites,
        s3_client=s3_client,
        dynamodb_resource=ddb_resource,
        bucket_name=args.bucket,
        catalog_table_name=args.table,
    )
    print(f"   ✓ Gold Master JSON: {gold['localFile']}")
    print(f"   ✓ Frontend Bundle:  {gold['frontendExport']}")
    if gold["s3Keys"]:
        for k in gold["s3Keys"]:
            print(f"   ✓ Persistido no S3: {k}")
    if gold["dynamodbWrittenItems"] > 0:
        print(f"   ✓ DynamoDB ({args.table}): {gold['dynamodbWrittenItems']} itens carregados para os tenants!")

    print("\n✅ PIPELINE ETL CONCLUÍDO COM SUCESSO!")
    print("=" * 68)


if __name__ == "__main__":
    main()
