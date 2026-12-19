import csv
import datetime
import json
import os
import pathlib
import urllib.request

ROOT_DIR = pathlib.Path(__file__).resolve().parents[2]
SOURCES_DIR = ROOT_DIR / "etl" / "sources"
DROPZONE_DIR = SOURCES_DIR / "dropzone"
LOCAL_BRONZE_DIR = ROOT_DIR / "etl" / "output" / "bronze"


def parse_dropzone_csvs(entity_type: str):
    """
    Lê automaticamente qualquer arquivo .csv depositado em etl/sources/dropzone/
    cujo nome comece com 'frames_' ou 'forks_' para ingestão na camada Bronze.
    """
    items = []
    if not DROPZONE_DIR.exists():
        return items

    prefix = f"{entity_type}_"
    for csv_path in sorted(DROPZONE_DIR.glob(f"{prefix}*.csv")):
        with csv_path.open("r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                if not row.get("id") or not row.get("name"):
                    continue
                if entity_type == "frames":
                    items.append(
                        {
                            "id": row["id"].strip(),
                            "sku": row.get("sku", f"VC-FRM-{row['id'][:4].upper()}").strip(),
                            "brand": row.get("brand", "CUSTOM").strip().upper(),
                            "name": row["name"].strip(),
                            "category_style": row.get("category_style", "estrada").strip().lower(),
                            "tube_profile": row.get("tube_profile", "aero_clean").strip(),
                            "default_color": row.get("default_color", "#ef4444").strip(),
                            "default_decal": row.get("default_decal", "#f8fafc").strip(),
                            "desc": row.get("desc", "Quadro importado via CSV Dropzone ETL.").strip(),
                            "price_brl": float(row.get("price_brl", 3500)),
                            "weight_g": float(row.get("weight_g", 1050)),
                            "stock": int(row.get("stock", 5)),
                            "material": row.get("material", "Fibra de Carbono").strip(),
                            "steerer_standard": row.get("steerer_standard", "tapered_1_5").strip(),
                            "brake_mount": row.get("brake_mount", "flat_mount").strip(),
                            "max_tire_mm": int(row.get("max_tire_mm", 35)),
                            "size_ref": row.get("size_ref", "54 (M)").strip(),
                            "geometry": {
                                "stack_mm": float(row.get("stack_mm", 545)),
                                "reach_mm": float(row.get("reach_mm", 388)),
                                "head_tube_angle_deg": float(row.get("head_tube_angle_deg", 72.5)),
                                "seat_tube_angle_deg": float(row.get("seat_tube_angle_deg", 73.5)),
                                "head_tube_length_mm": float(row.get("head_tube_length_mm", 140)),
                                "seat_tube_length_mm": float(row.get("seat_tube_length_mm", 495)),
                                "chainstay_mm": float(row.get("chainstay_mm", 412)),
                                "bb_drop_mm": float(row.get("bb_drop_mm", 72)),
                                "wheelbase_mm": float(row.get("wheelbase_mm", 988)),
                                "dropped_seatstay_ratio": float(row.get("dropped_seatstay_ratio", 0.78)),
                            },
                            "compatibility": row.get("compatibility", "Estrada / All-Road").strip(),
                            "maintenance_notes": row.get("maintenance_notes", "Importado via ETL CSV.").strip(),
                            "source": f"csv_dropzone:{csv_path.name}",
                        }
                    )
                else:
                    items.append(
                        {
                            "id": row["id"].strip(),
                            "sku": row.get("sku", f"VC-FRK-{row['id'][:4].upper()}").strip(),
                            "brand": row.get("brand", "CUSTOM").strip().upper(),
                            "name": row["name"].strip(),
                            "category_style": row.get("category_style", "aero").strip().lower(),
                            "fork_profile": row.get("fork_profile", "aero_blade").strip(),
                            "desc": row.get("desc", "Garfo importado via CSV Dropzone ETL.").strip(),
                            "price_brl": float(row.get("price_brl", 1200)),
                            "weight_g": float(row.get("weight_g", 420)),
                            "stock": int(row.get("stock", 8)),
                            "material": row.get("material", "Fibra de Carbono").strip(),
                            "steerer_standard": row.get("steerer_standard", "tapered_1_5").strip(),
                            "brake_mount": row.get("brake_mount", "flat_mount").strip(),
                            "max_tire_mm": int(row.get("max_tire_mm", 35)),
                            "geometry": {
                                "axle_to_crown_mm": float(row.get("axle_to_crown_mm", 372)),
                                "rake_mm": float(row.get("rake_mm", 45)),
                                "travel_mm": float(row.get("travel_mm", 0)),
                            },
                            "compatibility": row.get("compatibility", "Universal Tapered").strip(),
                            "maintenance_notes": row.get("maintenance_notes", "Importado via ETL CSV.").strip(),
                            "source": f"csv_dropzone:{csv_path.name}",
                        }
                    )
    return items


def extract_from_json_url(url: str, timeout: int = 10):
    """
    Conector HTTP plugável para ingerir feeds JSON públicos de parceiros/fornecedores.
    Respeita User-Agent explícito e timeout curto.
    """
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "VeloCustom-ETL-Bot/1.0 (+https://github.com/ErikCostaSouza/custom_bike)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def run_bronze_extraction(s3_client=None, bucket_name="velocustom-saas-assets", extra_urls=None):
    """
    CAMADA BRONZE (Extract):
    Coleta os arquivos brutos das fontes (JSON de fabricantes + CSVs em dropzone + URLs opcionais)
    e persiste integralmente no Data Lake Bronze (S3 LocalStack + espelho local).
    """
    today = datetime.date.today().isoformat()
    LOCAL_BRONZE_DIR.mkdir(parents=True, exist_ok=True)

    frames_raw = json.loads((SOURCES_DIR / "real_frames_raw.json").read_text(encoding="utf-8"))
    forks_raw = json.loads((SOURCES_DIR / "real_forks_raw.json").read_text(encoding="utf-8"))

    # Anexa registros depositados na pasta dropzone/*.csv (deduplicando por id)
    for csv_frame in parse_dropzone_csvs("frames"):
        if not any(f["id"] == csv_frame["id"] for f in frames_raw):
            frames_raw.append(csv_frame)
    for csv_fork in parse_dropzone_csvs("forks"):
        if not any(f["id"] == csv_fork["id"] for f in forks_raw):
            forks_raw.append(csv_fork)

    # Suporte opcional a feeds JSON remotos
    if extra_urls:
        for entity, url in extra_urls.items():
            try:
                remote_data = extract_from_json_url(url)
                if isinstance(remote_data, list):
                    if entity == "frames":
                        frames_raw.extend(remote_data)
                    elif entity == "forks":
                        forks_raw.extend(remote_data)
            except Exception as exc:
                print(f"  [Bronze][WARN] Falha ao coletar URL remota ({url}): {exc}")

    bronze_payload = {
        "extractedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "partitionDate": today,
        "framesCount": len(frames_raw),
        "forksCount": len(forks_raw),
        "frames": frames_raw,
        "forks": forks_raw,
    }

    local_frames_path = LOCAL_BRONZE_DIR / f"frames_raw_{today}.json"
    local_forks_path = LOCAL_BRONZE_DIR / f"forks_raw_{today}.json"
    local_frames_path.write_text(json.dumps(frames_raw, ensure_ascii=False, indent=2), encoding="utf-8")
    local_forks_path.write_text(json.dumps(forks_raw, ensure_ascii=False, indent=2), encoding="utf-8")

    s3_keys = []
    if s3_client:
        for name, data in [("frames", frames_raw), ("forks", forks_raw)]:
            key = f"datalake/bronze/{name}/dt={today}/raw.json"
            try:
                s3_client.put_object(
                    Bucket=bucket_name,
                    Key=key,
                    Body=json.dumps(data, ensure_ascii=False, indent=2).encode("utf-8"),
                    ContentType="application/json",
                )
                s3_keys.append(f"s3://{bucket_name}/{key}")
            except Exception as exc:
                print(f"  [Bronze][WARN] S3 indisponível para {key}: {exc}")

    return {
        "payload": bronze_payload,
        "s3Keys": s3_keys,
        "localFiles": [str(local_frames_path), str(local_forks_path)],
    }
