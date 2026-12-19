import datetime
import json
import pathlib

ROOT_DIR = pathlib.Path(__file__).resolve().parents[2]
LOCAL_SILVER_DIR = ROOT_DIR / "etl" / "output" / "silver"


def clamp(val, min_v, max_v):
    return max(min_v, min(max_v, int(round(val))))


def normalize_frame(raw: dict):
    """
    Normaliza e valida um quadro bruto para o Schema Canônico Silver.
    Retorna (item_normalizado, lista_de_erros_ou_warnings).
    """
    issues = []
    geo = raw.get("geometry", {})

    stack_mm = float(geo.get("stack_mm", 545))
    reach_mm = float(geo.get("reach_mm", 388))
    hta = float(geo.get("head_tube_angle_deg", 72.5))
    sta = float(geo.get("seat_tube_angle_deg", 73.5))
    ht_len = float(geo.get("head_tube_length_mm", 140))
    st_len = float(geo.get("seat_tube_length_mm", 495))
    chainstay = float(geo.get("chainstay_mm", 412))
    bb_drop = float(geo.get("bb_drop_mm", 72))
    wheelbase = float(geo.get("wheelbase_mm", 988))
    dropped_ratio = float(geo.get("dropped_seatstay_ratio", 0.78))

    # Regras de Data Quality físicas
    if not (62.0 <= hta <= 76.0):
        issues.append(f"head_tube_angle_deg fora do range físico ({hta}°)")
    if not (68.0 <= sta <= 78.0):
        issues.append(f"seat_tube_angle_deg fora do range físico ({sta}°)")
    if not (450 <= stack_mm <= 700):
        issues.append(f"stack_mm fora do range físico ({stack_mm}mm)")
    if not (320 <= reach_mm <= 520):
        issues.append(f"reach_mm fora do range físico ({reach_mm}mm)")

    if issues:
        return None, issues

    weight_g = int(round(float(raw.get("weight_g", 1050))))
    price = int(round(float(raw.get("price_brl", 3500))))
    style = raw.get("category_style", "estrada").lower()
    material = raw.get("material", "Fibra de Carbono")
    is_alloy = "alum" in material.lower() or "alloy" in material.lower()

    # Mapeamento do tipo de geometria compatível com o frontend
    geom_type = "gravel" if style in ("gravel", "mtb") else ("trabalho" if style == "trabalho" else "estrada")

    # Cálculo analítico de scores (0-100)
    weight_score = clamp(108 - (weight_g / 22.0), 35, 99)
    price_score = clamp(105 - (price / 85.0), 22, 98)
    comfort_score = clamp(
        (stack_mm - reach_mm) * 0.42 + (22 if style in ("gravel", "trabalho", "mtb") else 0),
        45,
        96,
    )
    maint_score = 94 if is_alloy else (78 if style in ("gravel", "mtb") else 66)

    speed_stat = 16 if style == "estrada" else (9 if style == "gravel" else 5)
    terrain_stat = 20 if style == "mtb" else (16 if style == "gravel" else (8 if style == "trabalho" else 0))

    normalized = {
        "id": raw["id"],
        "sku": raw["sku"],
        "categoryId": "quadro",
        "brand": raw["brand"].upper(),
        "name": raw["name"],
        "desc": raw["desc"],
        "price": price,
        "weightGrams": weight_g,
        "weightKg": round(weight_g / 1000.0, 2),
        "stock": int(raw.get("stock", 8)),
        "material": material,
        "categoryStyle": style,
        "geometryType": geom_type,
        "tubeProfile": raw.get("tube_profile", "aero_clean"),
        "defaultColor": raw.get("default_color", "#ef4444"),
        "defaultDecal": raw.get("default_decal", "#f8fafc"),
        "steererStandard": raw.get("steerer_standard", "tapered_1_5"),
        "brakeMount": raw.get("brake_mount", "flat_mount"),
        "maxTireMm": int(raw.get("max_tire_mm", 32)),
        "sizeRef": raw.get("size_ref", "54 (M)"),
        "dimensions": (
            f"Tam {raw.get('size_ref', '54')} • Stack {int(stack_mm)}mm • Reach {int(reach_mm)}mm • "
            f"HTA {hta}° • Chainstay {int(chainstay)}mm • Pneu até {int(raw.get('max_tire_mm', 32))}mm"
        ),
        "geometry": {
            "stackMm": round(stack_mm, 1),
            "reachMm": round(reach_mm, 1),
            "headTubeAngle": round(hta, 2),
            "seatTubeAngle": round(sta, 2),
            "headTubeLengthMm": round(ht_len, 1),
            "seatTubeLengthMm": round(st_len, 1),
            "chainstayMm": round(chainstay, 1),
            "bbDropMm": round(bb_drop, 1),
            "wheelbaseMm": round(wheelbase, 1),
            "droppedSeatstayRatio": round(dropped_ratio, 2),
        },
        "compatibility": raw.get("compatibility", "Estrada / All-Road"),
        "maintenanceNotes": raw.get("maintenance_notes", "Inspeção periódica recomendada."),
        "scores": {
            "weight": weight_score,
            "price": price_score,
            "comfort": comfort_score,
            "maintenance": maint_score,
        },
        "stats": {
            "speed": speed_stat,
            "weight": clamp(weight_score / 6.0, 4, 18),
            "comfort": clamp((comfort_score - 55) / 3.0, -4, 16),
            "terrain": terrain_stat,
        },
        "etlSource": raw.get("source", "velocustom_etl"),
    }
    return normalized, []


def normalize_fork(raw: dict):
    """
    Normaliza e valida um garfo bruto para o Schema Canônico Silver.
    """
    issues = []
    geo = raw.get("geometry", {})

    atc_mm = float(geo.get("axle_to_crown_mm", 372))
    rake_mm = float(geo.get("rake_mm", 45))
    travel_mm = float(geo.get("travel_mm", 0))

    if not (340 <= atc_mm <= 560):
        issues.append(f"axle_to_crown_mm fora do range físico ({atc_mm}mm)")
    if not (28 <= rake_mm <= 62):
        issues.append(f"rake_mm fora do range físico ({rake_mm}mm)")

    if issues:
        return None, issues

    weight_g = int(round(float(raw.get("weight_g", 420))))
    price = int(round(float(raw.get("price_brl", 1400))))
    style = raw.get("category_style", "aero").lower()
    fork_profile = raw.get("fork_profile", "aero_blade")
    is_susp = travel_mm > 0

    weight_score = clamp(108 - (weight_g / 20.0), 42, 99)
    price_score = clamp(104 - (price / 48.0), 24, 98)
    comfort_score = 98 if is_susp else (86 if style == "gravel" else (78 if style == "urbano" else 62))
    maint_score = 64 if is_susp else (98 if "alum" in raw.get("material", "").lower() else 92)

    normalized = {
        "id": raw["id"],
        "sku": raw["sku"],
        "categoryId": "garfo",
        "brand": raw["brand"].upper(),
        "name": raw["name"],
        "desc": raw["desc"],
        "price": price,
        "weightGrams": weight_g,
        "weightKg": round(weight_g / 1000.0, 2),
        "stock": int(raw.get("stock", 10)),
        "material": raw.get("material", "Carbono Monocoque"),
        "categoryStyle": style,
        "forkStyle": fork_profile,
        "steererStandard": raw.get("steerer_standard", "tapered_1_5"),
        "brakeMount": raw.get("brake_mount", "flat_mount"),
        "maxTireMm": int(raw.get("max_tire_mm", 34)),
        "dimensions": (
            f"Axle-to-Crown {int(atc_mm)}mm • Rake/Offset {int(rake_mm)}mm"
            + (f" • Curso {int(travel_mm)}mm" if is_susp else " • Rígido")
            + f" • Pneu até {int(raw.get('max_tire_mm', 34))}mm"
        ),
        "geometry": {
            "axleToCrownMm": round(atc_mm, 1),
            "rakeMm": round(rake_mm, 1),
            "travelMm": round(travel_mm, 1),
        },
        "compatibility": raw.get("compatibility", "Universal Tapered"),
        "maintenanceNotes": raw.get("maintenance_notes", "Revisar caixa de direção semestralmente."),
        "scores": {
            "weight": weight_score,
            "price": price_score,
            "comfort": comfort_score,
            "maintenance": maint_score,
        },
        "stats": {
            "speed": -2 if is_susp else (12 if style == "aero" else 6),
            "weight": -4 if is_susp else (14 if style == "aero" else 8),
            "comfort": 20 if is_susp else (12 if style == "gravel" else 4),
            "terrain": 20 if is_susp else (14 if style == "gravel" else 2),
        },
        "etlSource": raw.get("source", "velocustom_etl"),
    }
    return normalized, []


def run_silver_transformation(bronze_payload: dict, s3_client=None, bucket_name="velocustom-saas-assets"):
    """
    CAMADA SILVER (Transform & Data Quality):
    Valida todas as geometrias em mm/graus, padroniza o schema canônico e grava na camada Silver.
    """
    LOCAL_SILVER_DIR.mkdir(parents=True, exist_ok=True)
    today = datetime.date.today().isoformat()

    frames_silver = []
    forks_silver = []
    rejected = []

    for raw in bronze_payload.get("frames", []):
        norm, errs = normalize_frame(raw)
        if norm:
            frames_silver.append(norm)
        else:
            rejected.append({"entity": "frame", "id": raw.get("id"), "errors": errs})

    for raw in bronze_payload.get("forks", []):
        norm, errs = normalize_fork(raw)
        if norm:
            forks_silver.append(norm)
        else:
            rejected.append({"entity": "fork", "id": raw.get("id"), "errors": errs})

    quality_report = {
        "transformedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "partitionDate": today,
        "framesValid": len(frames_silver),
        "forksValid": len(forks_silver),
        "rejectedCount": len(rejected),
        "rejectedRecords": rejected,
    }

    (LOCAL_SILVER_DIR / "frames_normalized.json").write_text(
        json.dumps(frames_silver, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (LOCAL_SILVER_DIR / "forks_normalized.json").write_text(
        json.dumps(forks_silver, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (LOCAL_SILVER_DIR / "quality_report.json").write_text(
        json.dumps(quality_report, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    s3_keys = []
    if s3_client:
        for fname, data in [
            ("frames_normalized.json", frames_silver),
            ("forks_normalized.json", forks_silver),
            ("quality_report.json", quality_report),
        ]:
            key = f"datalake/silver/{fname}"
            try:
                s3_client.put_object(
                    Bucket=bucket_name,
                    Key=key,
                    Body=json.dumps(data, ensure_ascii=False, indent=2).encode("utf-8"),
                    ContentType="application/json",
                )
                s3_keys.append(f"s3://{bucket_name}/{key}")
            except Exception as exc:
                print(f"  [Silver][WARN] S3 indisponível para {key}: {exc}")

    return {
        "frames": frames_silver,
        "forks": forks_silver,
        "qualityReport": quality_report,
        "s3Keys": s3_keys,
    }
