import datetime
import json
import pathlib
import shutil
from collections import deque

try:
    from PIL import Image
except ImportError:
    Image = None

ROOT_DIR = pathlib.Path(__file__).resolve().parents[2]
SPRITES_RAW_DIR = ROOT_DIR / "etl" / "sources" / "sprites_raw"
ANCHORS_MANIFEST_PATH = ROOT_DIR / "etl" / "sources" / "sprite_anchors.json"

BRONZE_SPRITES_DIR = ROOT_DIR / "etl" / "output" / "bronze" / "sprites"
SILVER_SPRITES_DIR = ROOT_DIR / "etl" / "output" / "silver" / "sprites"
GOLD_SPRITES_DIR = ROOT_DIR / "etl" / "output" / "gold" / "sprites"
PUBLIC_SPRITES_DIR = ROOT_DIR / "assets" / "sprites"

ENTITY_TYPES = (
    "frames",
    "forks",
    "handlebars",
    "wheels",
    "saddles",
    "drivetrains",
    "brakes",
    "pedals",
)

REQUIRED_ANCHORS = {
    "frames": ["rearAxle", "bottomBracket", "seatClamp", "headTop", "headBottom"],
    "forks": ["crownMount", "frontAxle"],
    "handlebars": ["stemClamp"],
    "wheels": ["centerHub"],
    "saddles": ["postInsert"],
    "drivetrains": ["bbCenter", "pedalSpindle"],
    "brakes": ["axleCenter"],
    "pedals": ["spindleMount"],
}


def load_sprite_anchors_manifest():
    default_manifest = {et: {} for et in ENTITY_TYPES}
    if ANCHORS_MANIFEST_PATH.exists():
        try:
            loaded = json.loads(ANCHORS_MANIFEST_PATH.read_text(encoding="utf-8"))
            for et in ENTITY_TYPES:
                loaded.setdefault(et, {})
            return loaded
        except Exception:
            return default_manifest
    return default_manifest


def save_sprite_anchors_manifest(manifest: dict):
    ANCHORS_MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    ANCHORS_MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def cutout_studio_sprite(
    src_path: pathlib.Path,
    dst_path: pathlib.Path,
    entity_type: str = "frames",
    crop_steerer_ratio: float = 0.0,
    max_width: int = 1024,
):
    """
    CAMADA SILVER (Sprite Processor):
    1. Converte imagem bruta de estúdio para RGBA.
    2. Remove o fundo branco externo via flood-fill a partir das 4 bordas.
    3. Detecta e remove automaticamente janelas brancas vazadas internas (triângulos do quadro,
       furo do movimento central, furo do dropout) preservando peças coloridas/metálicas.
    4. Suaviza bordas anti-aliased para visual limpo sobre fundo escuro.
    5. Aplica trim exato (getbbox) e padroniza para resolução HD (até 1024px).
    """
    if Image is None:
        shutil.copy2(src_path, dst_path)
        return {"width": 900, "height": 560, "pillowUsed": False}

    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    pix = img.load()

    def is_pure_white(r, g, b):
        return r >= 238 and g >= 238 and b >= 238 and (max(r, g, b) - min(r, g, b)) <= 16

    def is_interior_void_white(r, g, b):
        # Mais estrito para áreas internas, evitando apagar reflexos claros da pintura
        return r >= 245 and g >= 245 and b >= 245 and (max(r, g, b) - min(r, g, b)) <= 10

    visited = bytearray(w * h)
    q = deque()

    # 1) Flood-fill externo pelas 4 bordas
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    while q:
        x, y = q.popleft()
        idx = y * w + x
        if visited[idx]:
            continue
        r, g, b, a = pix[x, y]
        if not is_pure_white(r, g, b):
            continue
        visited[idx] = 1
        pix[x, y] = (255, 255, 255, 0)
        if x > 0:
            q.append((x - 1, y))
        if x < w - 1:
            q.append((x + 1, y))
        if y > 0:
            q.append((x, y - 1))
        if y < h - 1:
            q.append((x, y + 1))

    # 2) Detecção automática de janelas brancas vazadas internas (triângulos do quadro, BB, furos do disco, raios da roda)
    min_void_pixels = 18 if entity_type in ("brakes", "drivetrains", "wheels") else (80 if entity_type == "frames" else 50)
    comp_visited = bytearray(w * h)

    for y in range(1, h - 1):
        for x in range(1, w - 1):
            idx = y * w + x
            if visited[idx] or comp_visited[idx]:
                continue
            r, g, b, a = pix[x, y]
            if a == 0 or not is_interior_void_white(r, g, b):
                continue

            # Flood-fill do candidato a região vazada interna
            comp_pixels = []
            cq = deque([(x, y)])
            comp_visited[idx] = 1
            while cq:
                cx, cy = cq.popleft()
                comp_pixels.append((cx, cy))
                for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        nidx = ny * w + nx
                        if not visited[nidx] and not comp_visited[nidx]:
                            nr, ng, nb, na = pix[nx, ny]
                            if na > 0 and is_interior_void_white(nr, ng, nb):
                                comp_visited[nidx] = 1
                                cq.append((nx, ny))

            # Se for uma região vazada expressiva (ex: triângulo principal, traseiro, furo BB) -> transparente!
            if len(comp_pixels) >= min_void_pixels:
                for px, py in comp_pixels:
                    pix[px, py] = (255, 255, 255, 0)
                    visited[py * w + px] = 1

    # 3) Anti-aliasing / remoção suave de halo branco nas bordas encostadas em transparência
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = pix[x, y]
            if a == 0:
                continue
            if r > 220 and g > 220 and b > 220 and (max(r, g, b) - min(r, g, b)) < 18:
                if (
                    pix[x - 1, y][3] == 0
                    or pix[x + 1, y][3] == 0
                    or pix[x, y - 1][3] == 0
                    or pix[x, y + 1][3] == 0
                ):
                    pix[x, y] = (r, g, b, 75)

    # 4) Trim da bounding box + apara opcional da espiga superior do garfo
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)

    if crop_steerer_ratio > 0:
        cw, ch = img.size
        img = img.crop((0, int(ch * crop_steerer_ratio), cw, ch))
        bbox2 = img.getbbox()
        if bbox2:
            img = img.crop(bbox2)

    # 5) Padronização HD (máximo 1024px no maior lado mantendo proporção exata)
    cw, ch = img.size
    if cw > max_width:
        scale = max_width / float(cw)
        img = img.resize((int(round(cw * scale)), int(round(ch * scale))), Image.Resampling.LANCZOS)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst_path, "PNG", optimize=True)
    return {"width": img.size[0], "height": img.size[1], "pillowUsed": True}


def validate_anchors(entity_type: str, anchors: dict):
    errors = []
    for req in REQUIRED_ANCHORS.get(entity_type, []):
        pt = anchors.get(req)
        if not pt or "x" not in pt or "y" not in pt:
            errors.append(f"Âncora obrigatória ausente: {req}")
        else:
            if not (0.0 <= float(pt["x"]) <= 1.0 and 0.0 <= float(pt["y"]) <= 1.0):
                errors.append(f"Âncora {req} fora do intervalo normalizado [0..1]: {pt}")
    return errors


def run_sprite_medallion_pipeline(s3_client=None, bucket_name="velocustom-saas-assets"):
    """
    Executa a Pipeline de Sprites HD (Bronze -> Silver -> Gold):
    - Bronze: preserva os sprites brutos originais em etl/output/bronze/sprites/ e S3 Bronze.
    - Silver: recorta fundo branco + janelas internas com Pillow, valida âncoras e grava em Silver.
    - Gold: publica os PNGs transparentes prontos em assets/sprites/ + S3 Gold e retorna o índice para o Gold Master.
    """
    manifest = load_sprite_anchors_manifest()
    processed_index = {et: {} for et in ENTITY_TYPES}
    report = {
        "processedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "totalSprites": 0,
        "framesSprites": 0,
        "forksSprites": 0,
        "componentSprites": 0,
        "byEntity": {et: 0 for et in ENTITY_TYPES},
        "rejected": [],
        "s3BronzeKeys": [],
        "s3SilverKeys": [],
        "s3GoldKeys": [],
    }

    for entity_type in ENTITY_TYPES:
        entries = manifest.get(entity_type, {})
        for item_id, cfg in entries.items():
            raw_filename = cfg.get("rawFile")
            if not raw_filename:
                continue
            raw_path = SPRITES_RAW_DIR / entity_type / raw_filename
            if not raw_path.exists():
                report["rejected"].append(
                    {"entity": entity_type, "id": item_id, "error": f"Arquivo bruto não encontrado: {raw_filename}"}
                )
                continue

            anchors = cfg.get("anchors", {})
            anchor_errors = validate_anchors(entity_type, anchors)
            if anchor_errors:
                report["rejected"].append({"entity": entity_type, "id": item_id, "errors": anchor_errors})
                continue

            # 1. BRONZE: cópia bruta intacta
            bronze_dst = BRONZE_SPRITES_DIR / entity_type / raw_filename
            bronze_dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(raw_path, bronze_dst)

            if s3_client:
                b_key = f"datalake/bronze/sprites/{entity_type}/{raw_filename}"
                try:
                    s3_client.put_object(
                        Bucket=bucket_name,
                        Key=b_key,
                        Body=raw_path.read_bytes(),
                        ContentType="image/jpeg" if raw_path.suffix.lower() in (".jpg", ".jpeg") else "image/png",
                    )
                    report["s3BronzeKeys"].append(f"s3://{bucket_name}/{b_key}")
                except Exception:
                    pass

            # 2. SILVER: recorte transparente + trim + padronização HD
            silver_dst = SILVER_SPRITES_DIR / entity_type / f"{item_id}.png"
            dims = cutout_studio_sprite(
                raw_path,
                silver_dst,
                entity_type=entity_type,
                crop_steerer_ratio=float(cfg.get("cropSteererRatio", 0.0)),
            )

            if s3_client:
                s_key = f"datalake/silver/sprites/{entity_type}/{item_id}.png"
                try:
                    s3_client.put_object(
                        Bucket=bucket_name,
                        Key=s_key,
                        Body=silver_dst.read_bytes(),
                        ContentType="image/png",
                    )
                    report["s3SilverKeys"].append(f"s3://{bucket_name}/{s_key}")
                except Exception:
                    pass

            # 3. GOLD: publicação final em assets/sprites/ + etl/output/gold/sprites/ + S3 Gold
            gold_dst = GOLD_SPRITES_DIR / entity_type / f"{item_id}.png"
            gold_dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(silver_dst, gold_dst)

            public_dst = PUBLIC_SPRITES_DIR / entity_type / f"{item_id}.png"
            public_dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(silver_dst, public_dst)

            s3_gold_uri = f"s3://{bucket_name}/datalake/gold/sprites/{entity_type}/{item_id}.png"
            if s3_client:
                g_key = f"datalake/gold/sprites/{entity_type}/{item_id}.png"
                try:
                    s3_client.put_object(
                        Bucket=bucket_name,
                        Key=g_key,
                        Body=gold_dst.read_bytes(),
                        ContentType="image/png",
                    )
                    report["s3GoldKeys"].append(s3_gold_uri)
                except Exception:
                    pass

            processed_index[entity_type][item_id] = {
                "url": f"assets/sprites/{entity_type}/{item_id}.png",
                "s3GoldUri": s3_gold_uri,
                "width": dims["width"],
                "height": dims["height"],
                "anchors": anchors,
                "scaleRef": cfg.get("scaleRef", {}),
                "naturalAngleDeg": cfg.get("naturalAngleDeg", 72.5),
                "processedAt": report["processedAt"],
            }
            report["totalSprites"] += 1
            report["byEntity"][entity_type] = report["byEntity"].get(entity_type, 0) + 1
            if entity_type == "frames":
                report["framesSprites"] += 1
            elif entity_type == "forks":
                report["forksSprites"] += 1
            else:
                report["componentSprites"] += 1

    # Salva relatório de sprites na camada Silver
    SILVER_SPRITES_DIR.mkdir(parents=True, exist_ok=True)
    (SILVER_SPRITES_DIR / "sprites_quality_report.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    return {
        "index": processed_index,
        "report": report,
    }
