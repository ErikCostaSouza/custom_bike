import datetime
import json
import pathlib
from decimal import Decimal

ROOT_DIR = pathlib.Path(__file__).resolve().parents[2]
LOCAL_GOLD_DIR = ROOT_DIR / "etl" / "output" / "gold"
FRONTEND_EXPORT_JS = ROOT_DIR / "etl-catalog-data.js"


def to_decimal(obj):
    return json.loads(json.dumps(obj), parse_float=Decimal, parse_int=Decimal)


def run_gold_publish(
    silver_result: dict,
    sprite_result: dict = None,
    s3_client=None,
    dynamodb_resource=None,
    bucket_name="velocustom-saas-assets",
    catalog_table_name="velocustom-catalog",
    tenant_ids=None,
):
    """
    CAMADA GOLD (Load & Publish):
    1. Consolida o Master Catalog de Quadros e Garfos Reais + Sprites HD & Âncoras na camada Gold (S3 + local).
    2. Gera o arquivo etl-catalog-data.js para o frontend carregar instantaneamente os modelos reais e sprites HD.
    3. Quando o LocalStack DynamoDB estiver online, carrega todos os itens em lote na tabela velocustom-catalog.
    """
    LOCAL_GOLD_DIR.mkdir(parents=True, exist_ok=True)
    frames = [dict(f) for f in silver_result["frames"]]
    forks = [dict(fk) for fk in silver_result["forks"]]

    sprite_index = (sprite_result or {}).get("index", {"frames": {}, "forks": {}})
    sprite_report = (sprite_result or {}).get("report", {"totalSprites": 0, "framesSprites": 0, "forksSprites": 0})

    for f in frames:
        sp = sprite_index.get("frames", {}).get(f["id"])
        if sp:
            f["sprite"] = sp

    for fk in forks:
        sp = sprite_index.get("forks", {}).get(fk["id"])
        if sp:
            fk["sprite"] = sp

    component_sprites = {
        "handlebars": sprite_index.get("handlebars", {}),
        "wheels": sprite_index.get("wheels", {}),
        "saddles": sprite_index.get("saddles", {}),
        "drivetrains": sprite_index.get("drivetrains", {}),
        "brakes": sprite_index.get("brakes", {}),
        "pedals": sprite_index.get("pedals", {}),
    }
    component_sprite_count = sum(len(v) for v in component_sprites.values())

    gold_master = {
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "pipelineVersion": "2.1.0-medallion-full-bike-sprites",
        "stats": {
            "totalFrames": len(frames),
            "totalForks": len(forks),
            "uniqueBrands": len({item["brand"] for item in frames + forks}),
            "hdFrameSprites": sum(1 for f in frames if f.get("sprite")),
            "hdForkSprites": sum(1 for fk in forks if fk.get("sprite")),
            "hdComponentSprites": component_sprite_count,
            "totalHdSprites": sum(1 for f in frames if f.get("sprite"))
            + sum(1 for fk in forks if fk.get("sprite"))
            + component_sprite_count,
        },
        "spriteReport": sprite_report,
        "frames": frames,
        "forks": forks,
        "componentSprites": component_sprites,
    }

    gold_json_path = LOCAL_GOLD_DIR / "catalog_master.json"
    gold_json_path.write_text(json.dumps(gold_master, ensure_ascii=False, indent=2), encoding="utf-8")

    # Exporta também como script carregável pelo navegador (mesmo offline/sem servidor)
    js_content = (
        "// GERADO AUTOMATICAMENTE PELO PIPELINE ETL MEDALLION (python etl/run_pipeline.py)\n"
        "// Contém o Catálogo Gold de Quadros e Garfos Reais com Geometrias de Fábrica (mm / graus).\n"
        f"window.VELOCUSTOM_ETL_GOLD = {json.dumps(gold_master, ensure_ascii=False, indent=2)};\n"
    )
    FRONTEND_EXPORT_JS.write_text(js_content, encoding="utf-8")

    s3_keys = []
    if s3_client:
        key = "datalake/gold/catalog_master.json"
        try:
            s3_client.put_object(
                Bucket=bucket_name,
                Key=key,
                Body=json.dumps(gold_master, ensure_ascii=False, indent=2).encode("utf-8"),
                ContentType="application/json",
            )
            s3_keys.append(f"s3://{bucket_name}/{key}")
        except Exception as exc:
            print(f"  [Gold][WARN] S3 indisponível para {key}: {exc}")

    # Carga em lote no DynamoDB (velocustom-catalog) para todas as oficinas do SaaS
    ddb_written = 0
    if dynamodb_resource:
        target_tenants = tenant_ids or ["oficina-matriz-sp", "gravel-lab-cwb", "urban-hub-rj"]
        try:
            table = dynamodb_resource.Table(catalog_table_name)
            for tid in target_tenants:
                with table.batch_writer() as batch:
                    for item in frames + forks:
                        row = dict(item)
                        row["tenantId"] = tid
                        batch.put_item(Item=to_decimal(row))
                        ddb_written += 1
        except Exception as exc:
            print(f"  [Gold][WARN] DynamoDB indisponível ({catalog_table_name}): {exc}")

    return {
        "goldMaster": gold_master,
        "localFile": str(gold_json_path),
        "frontendExport": str(FRONTEND_EXPORT_JS),
        "s3Keys": s3_keys,
        "dynamodbWrittenItems": ddb_written,
    }
