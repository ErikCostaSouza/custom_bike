import csv
import datetime
import http.server
import json
import os
import pathlib
import socketserver
import sys
import time
import urllib.parse
import urllib.request

ROOT_DIR = pathlib.Path(__file__).resolve().parents[1]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from etl.extractors.catalog_extractor import run_bronze_extraction, DROPZONE_DIR, LOCAL_BRONZE_DIR
from etl.transformers.geometry_normalizer import run_silver_transformation, LOCAL_SILVER_DIR
from etl.transformers.sprite_processor import (
    run_sprite_medallion_pipeline,
    load_sprite_anchors_manifest,
    save_sprite_anchors_manifest,
)
from etl.loaders.gold_publisher import run_gold_publish, LOCAL_GOLD_DIR
from etl.run_pipeline import try_connect_aws

PORT = int(os.environ.get("PORT", "8080"))
LOCALSTACK_ENDPOINT = os.environ.get("LOCALSTACK_ENDPOINT", "http://localstack:4566")
AWS_REGION = os.environ.get("AWS_REGION", "us-east-1")
ASSETS_BUCKET = os.environ.get("ASSETS_BUCKET", "velocustom-saas-assets")
CATALOG_TABLE = os.environ.get("CATALOG_TABLE", "velocustom-catalog")
HISTORY_FILE = ROOT_DIR / "etl" / "output" / "etl_runs_history.json"


def load_etl_history():
    if HISTORY_FILE.exists():
        try:
            return json.loads(HISTORY_FILE.read_text(encoding="utf-8"))
        except Exception:
            return []
    return []


def save_etl_history(entries):
    HISTORY_FILE.parent.mkdir(parents=True, exist_ok=True)
    HISTORY_FILE.write_text(
        json.dumps(entries[:25], ensure_ascii=False, indent=2), encoding="utf-8"
    )


def detect_localstack_endpoint():
    candidates = [LOCALSTACK_ENDPOINT, "http://localhost:4566"]
    for ep in candidates:
        if not ep:
            continue
        try:
            with urllib.request.urlopen(f"{ep.rstrip('/')}/_localstack/health", timeout=1.5) as resp:
                if resp.status == 200:
                    return ep.rstrip("/")
        except Exception:
            continue
    return None


def read_etl_layers_snapshot():
    bronze_files = sorted(LOCAL_BRONZE_DIR.glob("*.json")) if LOCAL_BRONZE_DIR.exists() else []
    silver_frames_path = LOCAL_SILVER_DIR / "frames_normalized.json"
    silver_forks_path = LOCAL_SILVER_DIR / "forks_normalized.json"
    quality_path = LOCAL_SILVER_DIR / "quality_report.json"
    gold_path = LOCAL_GOLD_DIR / "catalog_master.json"
    dropzone_csvs = sorted(DROPZONE_DIR.glob("*.csv")) if DROPZONE_DIR.exists() else []

    bronze_frames = []
    bronze_forks = []
    for p in bronze_files:
        if p.name.startswith("frames_raw_"):
            bronze_frames = json.loads(p.read_text(encoding="utf-8"))
        elif p.name.startswith("forks_raw_"):
            bronze_forks = json.loads(p.read_text(encoding="utf-8"))

    silver_frames = json.loads(silver_frames_path.read_text(encoding="utf-8")) if silver_frames_path.exists() else []
    silver_forks = json.loads(silver_forks_path.read_text(encoding="utf-8")) if silver_forks_path.exists() else []
    quality_report = json.loads(quality_path.read_text(encoding="utf-8")) if quality_path.exists() else None
    gold_master = json.loads(gold_path.read_text(encoding="utf-8")) if gold_path.exists() else None

    active_ls = detect_localstack_endpoint()

    return {
        "ok": True,
        "localstackOnline": bool(active_ls),
        "localstackEndpoint": active_ls or "offline (espelho local)",
        "dropzoneFiles": [p.name for p in dropzone_csvs],
        "layers": {
            "bronze": {
                "framesCount": len(bronze_frames),
                "forksCount": len(bronze_forks),
                "files": [p.name for p in bronze_files],
                "sampleFrames": bronze_frames,
                "sampleForks": bronze_forks,
            },
            "silver": {
                "framesCount": len(silver_frames),
                "forksCount": len(silver_forks),
                "qualityReport": quality_report,
                "frames": silver_frames,
                "forks": silver_forks,
            },
            "gold": {
                "generatedAt": gold_master.get("generatedAt") if gold_master else None,
                "stats": gold_master.get("stats") if gold_master else {"totalFrames": 0, "totalForks": 0, "uniqueBrands": 0},
                "frames": gold_master.get("frames", []) if gold_master else [],
                "forks": gold_master.get("forks", []) if gold_master else [],
                "componentSprites": gold_master.get("componentSprites", {}) if gold_master else {},
                "spriteReport": gold_master.get("spriteReport", {}) if gold_master else {},
            },
        },
        "history": load_etl_history(),
    }


def execute_etl_pipeline(trigger_source="Admin UI"):
    started = time.time()
    ts = datetime.datetime.now().strftime("%d/%m/%Y %H:%M:%S")
    logs = [f"[{ts}] 🚀 Iniciando Pipeline ETL Medallion (Gatilho: {trigger_source})..."]

    active_ls = detect_localstack_endpoint()
    s3_client, ddb_resource = (None, None)
    if active_ls:
        s3_client, ddb_resource = try_connect_aws(active_ls, AWS_REGION, offline=False)
        if s3_client:
            logs.append(f"[{ts}] ☁️ Conectado ao LocalStack AWS ({active_ls}) via boto3.")
        else:
            logs.append(f"[{ts}] ℹ️ LocalStack detectado em {active_ls} (gravando espelho local + sync API).")
    else:
        logs.append(f"[{ts}] 💻 LocalStack offline — executando com espelho local em etl/output/ + etl-catalog-data.js.")

    # 1. BRONZE
    logs.append(f"[{ts}] 🥉 [1/3] BRONZE: Extraindo JSONs de fabricantes + CSVs em etl/sources/dropzone/...")
    bronze = run_bronze_extraction(s3_client=s3_client, bucket_name=ASSETS_BUCKET)
    bp = bronze["payload"]
    logs.append(
        f"[{ts}]    ✓ Bronze concluída: {bp['framesCount']} quadros e {bp['forksCount']} garfos brutos ingeridos."
    )
    for k in bronze.get("s3Keys", []):
        logs.append(f"[{ts}]    ✓ Gravado no S3: {k}")

    # 2. SILVER
    logs.append(f"[{ts}] 🥈 [2/3] SILVER: Validando geometrias físicas (HTA, Stack, Reach, ATC, Rake) e normalizando schema...")
    silver = run_silver_transformation(bp, s3_client=s3_client, bucket_name=ASSETS_BUCKET)
    qr = silver["qualityReport"]
    logs.append(
        f"[{ts}]    ✓ Silver concluída: {qr['framesValid']} quadros válidos | {qr['forksValid']} garfos válidos | {qr['rejectedCount']} rejeitados."
    )
    for k in silver.get("s3Keys", []):
        logs.append(f"[{ts}]    ✓ Gravado no S3: {k}")

    # 2.5 SPRITES HD + ÂNCORAS (Pillow Alpha Cutout + Trim + S3)
    logs.append(f"[{ts}] 🖼️ [2.5/3] SPRITES HD: Recortando PNGs transparentes (Pillow) e validando pontos de âncora...")
    sprites = run_sprite_medallion_pipeline(s3_client=s3_client, bucket_name=ASSETS_BUCKET)
    sr = sprites["report"]
    logs.append(
        f"[{ts}]    ✓ Sprites HD prontos: {sr['framesSprites']} quadros HD | {sr['forksSprites']} garfos HD | {len(sr['rejected'])} rejeitados."
    )

    # 3. GOLD
    logs.append(f"[{ts}] 🥇 [3/3] GOLD: Publicando Catálogo Master + Sprites HD + etl-catalog-data.js + carga DynamoDB...")
    gold = run_gold_publish(
        silver,
        sprite_result=sprites,
        s3_client=s3_client,
        dynamodb_resource=ddb_resource,
        bucket_name=ASSETS_BUCKET,
        catalog_table_name=CATALOG_TABLE,
    )
    logs.append(f"[{ts}]    ✓ Gold Master publicado em etl/output/gold/catalog_master.json e etl-catalog-data.js.")
    for k in gold.get("s3Keys", []):
        logs.append(f"[{ts}]    ✓ Gravado no S3: {k}")
    if gold.get("dynamodbWrittenItems", 0) > 0:
        logs.append(f"[{ts}]    ✓ DynamoDB ({CATALOG_TABLE}): {gold['dynamodbWrittenItems']} registros gravados em lote.")

    elapsed_ms = int((time.time() - started) * 1000)
    logs.append(f"[{ts}] ✅ Pipeline concluído com sucesso em {elapsed_ms} ms!")

    run_record = {
        "runId": f"ETL-{int(time.time())}",
        "executedAt": ts,
        "trigger": trigger_source,
        "durationMs": elapsed_ms,
        "destination": f"LocalStack ({active_ls})" if s3_client else "Espelho Local + Frontend Gold",
        "bronzeFrames": bp["framesCount"],
        "bronzeForks": bp["forksCount"],
        "silverValid": qr["framesValid"] + qr["forksValid"],
        "silverRejected": qr["rejectedCount"],
        "goldTotal": len(silver["frames"]) + len(silver["forks"]),
        "dynamodbWritten": gold.get("dynamodbWrittenItems", 0),
        "s3Keys": bronze.get("s3Keys", []) + silver.get("s3Keys", []) + gold.get("s3Keys", []),
        "logs": logs,
    }

    history = load_etl_history()
    history.insert(0, run_record)
    save_etl_history(history)

    snapshot = read_etl_layers_snapshot()
    snapshot["lastRun"] = run_record
    return snapshot


def append_dropzone_frame_csv(payload):
    DROPZONE_DIR.mkdir(parents=True, exist_ok=True)
    csv_path = DROPZONE_DIR / "frames_admin_dropzone.csv"

    fieldnames = [
        "id", "sku", "brand", "name", "category_style", "tube_profile",
        "default_color", "default_decal", "price_brl", "weight_g", "stock",
        "material", "max_tire_mm", "size_ref", "stack_mm", "reach_mm",
        "head_tube_angle_deg", "seat_tube_angle_deg", "head_tube_length_mm",
        "seat_tube_length_mm", "chainstay_mm", "bb_drop_mm", "wheelbase_mm",
        "dropped_seatstay_ratio", "desc",
    ]

    slug_base = (payload.get("name") or f"custom_{int(time.time())}").lower()
    clean_id = "".join(ch if ch.isalnum() else "_" for ch in slug_base).strip("_")[:24]
    clean_id = f"{clean_id}_{int(time.time()) % 1000}"

    row = {
        "id": clean_id,
        "sku": (payload.get("sku") or f"VC-ETL-{int(time.time()) % 10000}").upper(),
        "brand": (payload.get("brand") or "SCOTT").upper(),
        "name": payload.get("name") or "Foil RC Pro (Dropzone)",
        "category_style": payload.get("category_style") or "estrada",
        "tube_profile": payload.get("tube_profile") or "aero_sl8",
        "default_color": payload.get("default_color") or "#84cc16",
        "default_decal": payload.get("default_decal") or "#0f172a",
        "price_brl": payload.get("price_brl", 5800),
        "weight_g": payload.get("weight_g", 840),
        "stock": payload.get("stock", 6),
        "material": payload.get("material") or "Carbono HMX SL",
        "max_tire_mm": payload.get("max_tire_mm", 32),
        "size_ref": payload.get("size_ref") or "54 (M)",
        "stack_mm": payload.get("stack_mm", 540),
        "reach_mm": payload.get("reach_mm", 390),
        "head_tube_angle_deg": payload.get("head_tube_angle_deg", 73.0),
        "seat_tube_angle_deg": payload.get("seat_tube_angle_deg", 73.5),
        "head_tube_length_mm": payload.get("head_tube_length_mm", 136),
        "seat_tube_length_mm": payload.get("seat_tube_length_mm", 490),
        "chainstay_mm": payload.get("chainstay_mm", 410),
        "bb_drop_mm": payload.get("bb_drop_mm", 72),
        "wheelbase_mm": payload.get("wheelbase_mm", 985),
        "dropped_seatstay_ratio": payload.get("dropped_seatstay_ratio", 0.74),
        "desc": payload.get("desc") or "Quadro ingerido via Dropzone CSV no Painel ETL do Admin.",
    }

    write_header = not csv_path.exists()
    with csv_path.open("a", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        if write_header:
            writer.writeheader()
        writer.writerow(row)

    return row, csv_path.name


class VeloCustomSaaSGateway(http.server.SimpleHTTPRequestHandler):
    """
    Servidor Web do Frontend + Bridge para API Gateway/Lambda no LocalStack + Orquestrador ETL.
    """

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header(
            "Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS"
        )
        self.send_header(
            "Access-Control-Allow-Headers", "Content-Type, Authorization, X-Tenant-Id"
        )
        super().end_headers()

    def send_json(self, status_code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        content_length = int(self.headers.get("Content-Length", 0))
        if content_length <= 0:
            return {}
        raw = self.rfile.read(content_length).decode("utf-8")
        try:
            return json.loads(raw)
        except Exception:
            return {}

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/etl/status":
            try:
                self.send_json(200, read_etl_layers_snapshot())
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return
        if parsed.path.startswith("/api/"):
            self.proxy_to_localstack("GET")
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/etl/run":
            try:
                body = self.read_json_body()
                trigger = body.get("trigger", "Admin UI (Botão Manual)")
                result = execute_etl_pipeline(trigger_source=trigger)
                self.send_json(200, result)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return
        if parsed.path == "/api/etl/dropzone":
            try:
                body = self.read_json_body()
                row, fname = append_dropzone_frame_csv(body)
                result = execute_etl_pipeline(trigger_source=f"Dropzone CSV ({fname})")
                result["ingestedRow"] = row
                self.send_json(201, result)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return
        if parsed.path == "/api/etl/anchors":
            try:
                body = self.read_json_body()
                entity_type = body.get("entityType") or body.get("kind")
                item_id = body.get("itemId") or body.get("id")
                anchors = body.get("anchors")
                valid_entities = ("frames", "forks", "handlebars", "wheels", "saddles", "drivetrains", "brakes", "pedals")
                if entity_type not in valid_entities or not item_id or not isinstance(anchors, dict):
                    self.send_json(400, {"ok": False, "error": "Parâmetros inválidos para calibração de âncoras."})
                    return
                manifest = load_sprite_anchors_manifest()
                if item_id not in manifest.get(entity_type, {}):
                    self.send_json(404, {"ok": False, "error": f"Sprite não encontrado no manifesto: {entity_type}/{item_id}"})
                    return
                manifest[entity_type][item_id]["anchors"] = anchors
                if "naturalAngleDeg" in body:
                    manifest[entity_type][item_id]["naturalAngleDeg"] = float(body["naturalAngleDeg"])
                save_sprite_anchors_manifest(manifest)
                result = execute_etl_pipeline(trigger_source=f"Calibrador de Âncoras ({entity_type}/{item_id})")
                self.send_json(200, result)
            except Exception as exc:
                self.send_json(500, {"ok": False, "error": str(exc)})
            return
        if parsed.path.startswith("/api/"):
            self.proxy_to_localstack("POST")
            return
        self.send_error(404)

    def do_PATCH(self):
        if self.path.startswith("/api/"):
            self.proxy_to_localstack("PATCH")
            return
        self.send_error(404)

    def do_DELETE(self):
        if self.path.startswith("/api/"):
            self.proxy_to_localstack("DELETE")
            return
        self.send_error(404)

    def proxy_to_localstack(self, method):
        content_length = int(self.headers.get("Content-Length", 0))
        raw_body = (
            self.rfile.read(content_length).decode("utf-8") if content_length > 0 else None
        )

        try:
            api_gw_id = None
            if os.path.exists("cloud-config.json"):
                with open("cloud-config.json", "r", encoding="utf-8") as f:
                    cfg = json.load(f)
                    api_gw_id = cfg.get("apiGatewayId")

            if api_gw_id:
                target_url = f"{LOCALSTACK_ENDPOINT}/restapis/{api_gw_id}/prod/_user_request_{self.path}"
                req = urllib.request.Request(
                    target_url,
                    data=raw_body.encode("utf-8") if raw_body else None,
                    method=method,
                    headers={"Content-Type": "application/json"},
                )
                with urllib.request.urlopen(req, timeout=15) as resp:
                    resp_body = resp.read()
                    self.send_response(resp.status)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.end_headers()
                    self.wfile.write(resp_body)
                    return
        except Exception as exc:
            self.send_json(
                503,
                {"ok": False, "error": f"Aguardando Terraform provisionar o LocalStack: {exc}"},
            )


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("0.0.0.0", PORT), VeloCustomSaaSGateway) as httpd:
        print(f"[VeloCustom SaaS Web + ETL Console] Servindo em http://localhost:{PORT}")
        httpd.serve_forever()
