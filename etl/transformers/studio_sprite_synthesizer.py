import math
import pathlib
from PIL import Image, ImageDraw

ROOT_DIR = pathlib.Path(__file__).resolve().parents[2]
SPRITES_RAW_DIR = ROOT_DIR / "etl" / "sources" / "sprites_raw"

OUTLINE = (12, 16, 26, 255)
WHITE_BG = (255, 255, 255, 255)


def _new_canvas(w: int, h: int, ss: int = 3):
    img = Image.new("RGBA", (w * ss, h * ss), WHITE_BG)
    draw = ImageDraw.Draw(img, "RGBA")
    return img, draw, ss


def _finish(img: Image.Image, dst: pathlib.Path, ss: int = 3):
    out_w = img.size[0] // ss
    out_h = img.size[1] // ss
    img = img.resize((out_w, out_h), Image.Resampling.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(dst, "PNG")


def _circle_bbox(cx, cy, r):
    return (cx - r, cy - r, cx + r, cy + r)


def render_wheel_carbon_aero55(dst: pathlib.Path):
    """Deep 55mm matte carbon road wheel + classic tanwall tire + 20 radial spokes + valve."""
    img, d, s = _new_canvas(900, 900, ss=2)
    cx, cy = 450 * s, 450 * s
    r_outer = 420 * s
    r_tan = 392 * s
    r_rim_out = 368 * s
    r_rim_in = 296 * s
    r_hub = 38 * s

    # Outer black tire tread
    d.ellipse(_circle_bbox(cx, cy, r_outer), fill=(26, 30, 38, 255), outline=OUTLINE, width=6 * s)
    # Subtle rubber sheen highlight arc
    d.arc(_circle_bbox(cx, cy, r_outer - 8 * s), 205, 330, fill=(68, 76, 92, 190), width=5 * s)
    # Classic tanwall sidewall
    d.ellipse(_circle_bbox(cx, cy, r_tan), fill=(196, 146, 96, 255), outline=(92, 62, 34, 255), width=3 * s)
    d.arc(_circle_bbox(cx, cy, r_tan - 6 * s), 200, 335, fill=(224, 182, 134, 210), width=4 * s)
    # Deep 55mm carbon aero rim
    d.ellipse(_circle_bbox(cx, cy, r_rim_out), fill=(24, 29, 40, 255), outline=OUTLINE, width=4 * s)
    # Matte carbon specular ring + subtle slate aero bevel
    d.ellipse(_circle_bbox(cx, cy, r_rim_out - 14 * s), fill=(36, 43, 58, 255), outline=(58, 68, 88, 255), width=2 * s)
    d.arc(_circle_bbox(cx, cy, r_rim_out - 28 * s), 205, 345, fill=(96, 110, 136, 150), width=14 * s)
    d.arc(_circle_bbox(cx, cy, r_rim_out - 28 * s), 25, 165, fill=(14, 18, 26, 170), width=16 * s)
    # Inner white cutout
    d.ellipse(_circle_bbox(cx, cy, r_rim_in), fill=WHITE_BG, outline=OUTLINE, width=5 * s)

    # 20 thin metallic spokes + brass nipples
    num_spokes = 20
    for i in range(num_spokes):
        ang = math.radians(i * (360.0 / num_spokes) + 9)
        tang_off = math.radians(11 if i % 2 == 0 else -11)
        x1 = cx + math.cos(ang + tang_off) * (r_hub - 6 * s)
        y1 = cy + math.sin(ang + tang_off) * (r_hub - 6 * s)
        x2 = cx + math.cos(ang) * (r_rim_in + 2 * s)
        y2 = cy + math.sin(ang) * (r_rim_in + 2 * s)
        d.line([(x1, y1), (x2, y2)], fill=(72, 82, 98, 255), width=4 * s)
        d.line([(x1, y1), (x2, y2)], fill=(156, 168, 188, 210), width=1 * s)
        # Silver/brass spoke nipple
        nx = cx + math.cos(ang) * (r_rim_in - 5 * s)
        ny = cy + math.sin(ang) * (r_rim_in - 5 * s)
        d.ellipse(_circle_bbox(nx, ny, 4 * s), fill=(214, 198, 164, 255), outline=OUTLINE, width=1 * s)

    # Presta valve stem at bottom (6 o'clock)
    d.rectangle((cx - 4 * s, cy + r_rim_in - 32 * s, cx + 4 * s, cy + r_rim_in + 2 * s), fill=(42, 48, 60, 255), outline=OUTLINE, width=2 * s)
    d.rectangle((cx - 2 * s, cy + r_rim_in - 42 * s, cx + 2 * s, cy + r_rim_in - 30 * s), fill=(212, 175, 55, 255), outline=OUTLINE, width=1 * s)

    # CNC Center Hub
    d.ellipse(_circle_bbox(cx, cy, r_hub), fill=(30, 36, 48, 255), outline=OUTLINE, width=4 * s)
    d.ellipse(_circle_bbox(cx, cy, 24 * s), fill=(116, 128, 146, 255), outline=OUTLINE, width=3 * s)
    d.ellipse(_circle_bbox(cx, cy, 14 * s), fill=(208, 218, 232, 255), outline=OUTLINE, width=2 * s)
    d.ellipse(_circle_bbox(cx, cy, 7 * s), fill=(20, 24, 34, 255))

    _finish(img, dst, ss=2)


def render_wheel_gravel_heavy(dst: pathlib.Path):
    """Wide gravel/MTB alloy wheel with aggressive knobby 45c tire & 24 crossed spokes."""
    img, d, s = _new_canvas(900, 900, ss=2)
    cx, cy = 450 * s, 450 * s
    r_knob = 426 * s
    r_tire_out = 408 * s
    r_rim_out = 338 * s
    r_rim_in = 304 * s
    r_hub = 42 * s

    # Aggressive knobby off-road tread blocks
    num_knobs = 48
    for i in range(num_knobs):
        a0 = math.radians(i * (360.0 / num_knobs) - 2.3)
        a1 = math.radians(i * (360.0 / num_knobs) + 2.3)
        pts = [
            (cx + math.cos(a0) * (r_tire_out - 4 * s), cy + math.sin(a0) * (r_tire_out - 4 * s)),
            (cx + math.cos(a0) * r_knob, cy + math.sin(a0) * r_knob),
            (cx + math.cos(a1) * r_knob, cy + math.sin(a1) * r_knob),
            (cx + math.cos(a1) * (r_tire_out - 4 * s), cy + math.sin(a1) * (r_tire_out - 4 * s)),
        ]
        d.polygon(pts, fill=(28, 32, 40, 255), outline=OUTLINE)

    # Chunky 45c tire body
    d.ellipse(_circle_bbox(cx, cy, r_tire_out), fill=(32, 36, 44, 255), outline=OUTLINE, width=6 * s)
    d.ellipse(_circle_bbox(cx, cy, r_tire_out - 26 * s), fill=(44, 50, 62, 255), outline=(22, 26, 34, 255), width=4 * s)
    d.arc(_circle_bbox(cx, cy, r_tire_out - 32 * s), 205, 335, fill=(84, 94, 110, 170), width=8 * s)

    # Matte black gravel alloy rim + subtle warm bronze/amber pinstripe accents
    d.ellipse(_circle_bbox(cx, cy, r_rim_out), fill=(26, 31, 42, 255), outline=OUTLINE, width=4 * s)
    d.arc(_circle_bbox(cx, cy, r_rim_out - 15 * s), 18, 62, fill=(217, 152, 56, 230), width=5 * s)
    d.arc(_circle_bbox(cx, cy, r_rim_out - 15 * s), 198, 242, fill=(217, 152, 56, 230), width=5 * s)
    d.ellipse(_circle_bbox(cx, cy, r_rim_in), fill=WHITE_BG, outline=OUTLINE, width=5 * s)

    # 24 crossed stainless spokes
    num_spokes = 24
    for i in range(num_spokes):
        ang = math.radians(i * (360.0 / num_spokes))
        cross = math.radians(18 if i % 2 == 0 else -18)
        x1 = cx + math.cos(ang + cross) * (r_hub - 6 * s)
        y1 = cy + math.sin(ang + cross) * (r_hub - 6 * s)
        x2 = cx + math.cos(ang) * (r_rim_in + 2 * s)
        y2 = cy + math.sin(ang) * (r_rim_in + 2 * s)
        d.line([(x1, y1), (x2, y2)], fill=(76, 86, 102, 255), width=4 * s)
        d.line([(x1, y1), (x2, y2)], fill=(166, 178, 196, 200), width=1 * s)

    # Boost MTB/Gravel Center Hub
    d.ellipse(_circle_bbox(cx, cy, r_hub), fill=(32, 38, 50, 255), outline=OUTLINE, width=4 * s)
    d.ellipse(_circle_bbox(cx, cy, 26 * s), fill=(217, 152, 56, 255), outline=OUTLINE, width=3 * s)
    d.ellipse(_circle_bbox(cx, cy, 16 * s), fill=(182, 192, 208, 255), outline=OUTLINE, width=2 * s)
    d.ellipse(_circle_bbox(cx, cy, 8 * s), fill=(20, 24, 34, 255))

    _finish(img, dst, ss=2)


def render_bar_flat_urban(dst: pathlib.Path):
    """Side profile facing RIGHT of urban riser stem + ergonomic grip + compact hydraulic brake lever."""
    img, d, s = _new_canvas(680, 420, ss=3)

    # Steerer clamp body (left)
    clamp = [(76 * s, 180 * s), (150 * s, 162 * s), (168 * s, 248 * s), (94 * s, 268 * s)]
    d.polygon(clamp, fill=(36, 43, 56, 255), outline=OUTLINE)
    d.line(clamp + [clamp[0]], fill=OUTLINE, width=5 * s)
    # Clamp bolts
    for by in (198, 242):
        d.ellipse(_circle_bbox(108 * s, by * s, 9 * s), fill=(168, 180, 198, 255), outline=OUTLINE, width=3 * s)

    # Angled riser stem arm going up-right
    stem = [(136 * s, 176 * s), (332 * s, 126 * s), (344 * s, 184 * s), (154 * s, 232 * s)]
    d.polygon(stem, fill=(44, 52, 68, 255), outline=OUTLINE)
    d.line(stem + [stem[0]], fill=OUTLINE, width=5 * s)
    # Top highlight stripe on stem
    d.line([(152 * s, 184 * s), (322 * s, 140 * s)], fill=(120, 134, 156, 210), width=6 * s)

    # Hydraulic brake lever extending forward-down (right)
    lever_base = [(348 * s, 148 * s), (455 * s, 164 * s), (446 * s, 200 * s), (340 * s, 188 * s)]
    d.polygon(lever_base, fill=(32, 38, 50, 255), outline=OUTLINE)
    d.line(lever_base + [lever_base[0]], fill=OUTLINE, width=5 * s)
    lever_blade = [
        (430 * s, 186 * s),
        (562 * s, 238 * s),
        (580 * s, 258 * s),
        (566 * s, 272 * s),
        (532 * s, 254 * s),
        (416 * s, 204 * s),
    ]
    d.polygon(lever_blade, fill=(186, 198, 214, 255), outline=OUTLINE)
    d.line(lever_blade + [lever_blade[0]], fill=OUTLINE, width=5 * s)

    # Ergonomic contoured grip (seen end-on / slight side profile at bar clamp)
    d.rounded_rectangle((316 * s, 108 * s, 424 * s, 196 * s), radius=34 * s, fill=(30, 35, 46, 255), outline=OUTLINE, width=6 * s)
    d.rounded_rectangle((334 * s, 122 * s, 408 * s, 180 * s), radius=24 * s, fill=(76, 86, 104, 255), outline=OUTLINE, width=3 * s)
    # Grey ergonomic palm-rest wing + bar end lock ring
    d.ellipse(_circle_bbox(370 * s, 152 * s, 22 * s), fill=(22, 26, 36, 255), outline=(148, 163, 184, 255), width=4 * s)
    d.ellipse(_circle_bbox(370 * s, 152 * s, 8 * s), fill=(148, 163, 184, 255))

    _finish(img, dst, ss=3)


def _render_saddle_base(dst: pathlib.Path, style: str):
    """Side profile facing RIGHT of Saddle + Angled Seatpost (73 deg down-right)."""
    img, d, s = _new_canvas(680, 620, ss=3)

    # Angled seatpost extending down-right at ~73 deg from horizontal
    post_top_x, post_top_y = 300 * s, 178 * s
    post_bot_x, post_bot_y = 415 * s, 560 * s
    post_w = 24 * s if style == "carbon" else 20 * s
    dx, dy = post_bot_x - post_top_x, post_bot_y - post_top_y
    L = math.hypot(dx, dy)
    nx, ny = -dy / L * post_w, dx / L * post_w

    post_fill = (212, 220, 232, 255) if style == "brooks" else (30, 36, 48, 255)
    post_hi = (248, 250, 252, 230) if style == "brooks" else (96, 110, 134, 180)
    post_poly = [
        (post_top_x - nx, post_top_y - ny),
        (post_top_x + nx, post_top_y + ny),
        (post_bot_x + nx, post_bot_y + ny),
        (post_bot_x - nx, post_bot_y - ny),
    ]
    d.polygon(post_poly, fill=post_fill, outline=OUTLINE)
    d.line(post_poly + [post_poly[0]], fill=OUTLINE, width=5 * s)
    d.line(
        [(post_top_x + nx * 0.32, post_top_y + ny * 0.32), (post_bot_x + nx * 0.32, post_bot_y + ny * 0.32)],
        fill=post_hi,
        width=6 * s,
    )

    # Saddle rails & clamp head
    rail_color = (224, 232, 242, 255) if style != "carbon" else (62, 72, 88, 255)
    d.line([(160 * s, 166 * s), (454 * s, 166 * s)], fill=OUTLINE, width=16 * s)
    d.line([(164 * s, 166 * s), (450 * s, 166 * s)], fill=rail_color, width=9 * s)
    d.line([(160 * s, 166 * s), (128 * s, 140 * s)], fill=OUTLINE, width=14 * s)
    d.line([(160 * s, 166 * s), (128 * s, 140 * s)], fill=rail_color, width=8 * s)
    d.line([(454 * s, 166 * s), (496 * s, 148 * s)], fill=OUTLINE, width=14 * s)
    d.line([(454 * s, 166 * s), (496 * s, 148 * s)], fill=rail_color, width=8 * s)
    # Clamp head
    d.rounded_rectangle((268 * s, 146 * s, 342 * s, 198 * s), radius=12 * s, fill=(38, 46, 60, 255), outline=OUTLINE, width=5 * s)
    d.ellipse(_circle_bbox(305 * s, 172 * s, 8 * s), fill=(180, 192, 210, 255), outline=OUTLINE, width=2 * s)

    if style == "carbon":
        # Ultra-slim aero racing carbon saddle
        body = [
            (78 * s, 120 * s),
            (130 * s, 96 * s),
            (258 * s, 108 * s),
            (450 * s, 116 * s),
            (584 * s, 128 * s),
            (604 * s, 142 * s),
            (566 * s, 154 * s),
            (430 * s, 146 * s),
            (240 * s, 144 * s),
            (110 * s, 148 * s),
        ]
        d.polygon(body, fill=(28, 33, 44, 255), outline=OUTLINE)
        d.line(body + [body[0]], fill=OUTLINE, width=6 * s)
        d.line([(124 * s, 110 * s), (540 * s, 128 * s)], fill=(96, 110, 134, 190), width=7 * s)
    elif style == "gel":
        # Sport endurance sculpted gel saddle (black + slate padding)
        body = [
            (70 * s, 112 * s),
            (136 * s, 82 * s),
            (270 * s, 104 * s),
            (462 * s, 108 * s),
            (590 * s, 124 * s),
            (606 * s, 146 * s),
            (558 * s, 160 * s),
            (416 * s, 154 * s),
            (230 * s, 156 * s),
            (96 * s, 154 * s),
        ]
        d.polygon(body, fill=(32, 38, 50, 255), outline=OUTLINE)
        d.line(body + [body[0]], fill=OUTLINE, width=6 * s)
        # Contoured slate-grey gel insert panel
        pad = [(134 * s, 94 * s), (274 * s, 114 * s), (454 * s, 118 * s), (440 * s, 134 * s), (264 * s, 132 * s), (124 * s, 118 * s)]
        d.polygon(pad, fill=(74, 86, 106, 255), outline=(22, 26, 36, 255))
        d.line([(136 * s, 100 * s), (540 * s, 124 * s)], fill=(138, 152, 174, 170), width=5 * s)
    else:
        # Classic Brooks honey-brown leather saddle with brass rivets
        body = [
            (74 * s, 108 * s),
            (146 * s, 84 * s),
            (290 * s, 102 * s),
            (468 * s, 106 * s),
            (592 * s, 122 * s),
            (604 * s, 148 * s),
            (544 * s, 162 * s),
            (420 * s, 162 * s),
            (236 * s, 176 * s),
            (98 * s, 172 * s),
            (72 * s, 142 * s),
        ]
        d.polygon(body, fill=(166, 98, 46, 255), outline=OUTLINE)
        d.line(body + [body[0]], fill=OUTLINE, width=6 * s)
        # Warm leather specular highlight & lower darker bevel
        d.line([(122 * s, 98 * s), (546 * s, 124 * s)], fill=(216, 148, 86, 210), width=10 * s)
        d.line([(106 * s, 162 * s), (416 * s, 154 * s)], fill=(112, 62, 26, 210), width=10 * s)
        # Brass rivets
        for rx, ry in ((110, 128), (138, 146), (174, 156), (528, 138)):
            d.ellipse(_circle_bbox(rx * s, ry * s, 10 * s), fill=(238, 188, 66, 255), outline=OUTLINE, width=3 * s)
            d.ellipse(_circle_bbox((rx - 2) * s, (ry - 2) * s, 3 * s), fill=(255, 240, 180, 255))

    _finish(img, dst, ss=3)


def render_brake_disc_icetech(dst: pathlib.Path):
    """160mm Centerlock Ice-Tech Disc Brake Rotor: brushed steel outer track + 5-arm black spider."""
    img, d, s = _new_canvas(640, 640, ss=2)
    cx, cy = 320 * s, 320 * s
    r_out = 296 * s
    r_track_in = 224 * s
    r_spider_out = 232 * s
    r_hub = 84 * s

    # Outer brushed stainless braking track (slight wave contour)
    wave_pts = []
    for i in range(180):
        ang = math.radians(i * 2.0)
        r = r_out - 5 * s * abs(math.sin(ang * 5))
        wave_pts.append((cx + math.cos(ang) * r, cy + math.sin(ang) * r))
    d.polygon(wave_pts, fill=(196, 206, 220, 255), outline=OUTLINE)
    d.line(wave_pts + [wave_pts[0]], fill=OUTLINE, width=5 * s)
    # Brushed steel sheen bands
    d.arc(_circle_bbox(cx, cy, 260 * s), 195, 340, fill=(238, 244, 252, 210), width=26 * s)
    d.arc(_circle_bbox(cx, cy, 260 * s), 20, 155, fill=(142, 154, 172, 180), width=26 * s)

    # Inner cutout before spider
    d.ellipse(_circle_bbox(cx, cy, r_track_in), fill=WHITE_BG, outline=OUTLINE, width=4 * s)

    # Slotted cooling holes around steel braking track
    for i in range(30):
        ang = math.radians(i * 12.0)
        r_h = (248 if i % 2 == 0 else 270) * s
        hx = cx + math.cos(ang) * r_h
        hy = cy + math.sin(ang) * r_h
        d.ellipse(_circle_bbox(hx, hy, 7 * s), fill=WHITE_BG, outline=OUTLINE, width=2 * s)

    # 5-arm anodized black aluminum Ice-Tech spider
    for i in range(5):
        ang = math.radians(i * 72.0 - 18)
        a_l = ang - math.radians(13)
        a_r = ang + math.radians(13)
        a_tl = ang - math.radians(7)
        a_tr = ang + math.radians(7)
        arm = [
            (cx + math.cos(a_l) * (r_hub - 6 * s), cy + math.sin(a_l) * (r_hub - 6 * s)),
            (cx + math.cos(a_tl) * r_spider_out, cy + math.sin(a_tl) * r_spider_out),
            (cx + math.cos(a_tr) * r_spider_out, cy + math.sin(a_tr) * r_spider_out),
            (cx + math.cos(a_r) * (r_hub - 6 * s), cy + math.sin(a_r) * (r_hub - 6 * s)),
        ]
        d.polygon(arm, fill=(28, 34, 46, 255), outline=OUTLINE)
        d.line(arm + [arm[0]], fill=OUTLINE, width=4 * s)
        # Rivet joining spider arm to steel track
        rx = cx + math.cos(ang) * (r_track_in + 10 * s)
        ry = cy + math.sin(ang) * (r_track_in + 10 * s)
        d.ellipse(_circle_bbox(rx, ry, 13 * s), fill=(154, 166, 184, 255), outline=OUTLINE, width=3 * s)
        d.ellipse(_circle_bbox(rx, ry, 6 * s), fill=(42, 50, 64, 255))

    # Centerlock ring
    d.ellipse(_circle_bbox(cx, cy, r_hub), fill=(26, 31, 42, 255), outline=OUTLINE, width=5 * s)
    d.ellipse(_circle_bbox(cx, cy, 56 * s), fill=(52, 62, 80, 255), outline=(148, 163, 184, 255), width=3 * s)
    d.ellipse(_circle_bbox(cx, cy, 34 * s), fill=WHITE_BG, outline=OUTLINE, width=4 * s)

    _finish(img, dst, ss=2)


def render_pedal(dst: pathlib.Path, style: str):
    """Side profile facing RIGHT of Road Clipless / Gravel SPD / Flat CNC Pedal."""
    img, d, s = _new_canvas(520, 280, ss=3)
    cx, cy = 260 * s, 140 * s

    if style == "road":
        # Low-profile matte black carbon SPD-SL road pedal
        body = [
            (72 * s, 114 * s),
            (186 * s, 96 * s),
            (378 * s, 102 * s),
            (448 * s, 122 * s),
            (436 * s, 152 * s),
            (342 * s, 174 * s),
            (172 * s, 174 * s),
            (84 * s, 152 * s),
        ]
        d.polygon(body, fill=(28, 33, 44, 255), outline=OUTLINE)
        d.line(body + [body[0]], fill=OUTLINE, width=6 * s)
        # Stainless wear plate on top
        d.rounded_rectangle((176 * s, 94 * s, 362 * s, 112 * s), radius=5 * s, fill=(196, 206, 222, 255), outline=OUTLINE, width=3 * s)
        # Rear retention clip latch
        d.rounded_rectangle((84 * s, 102 * s, 146 * s, 142 * s), radius=8 * s, fill=(64, 74, 92, 255), outline=OUTLINE, width=4 * s)
        # Spindle center axle
        d.ellipse(_circle_bbox(cx, cy, 24 * s), fill=(176, 188, 206, 255), outline=OUTLINE, width=4 * s)
        d.ellipse(_circle_bbox(cx, cy, 11 * s), fill=(32, 38, 50, 255))
    elif style == "gravel":
        # Compact anodized gold + black SPD / Candy gravel/MTB pedal
        d.rounded_rectangle((106 * s, 94 * s, 414 * s, 186 * s), radius=24 * s, fill=(217, 152, 38, 255), outline=OUTLINE, width=6 * s)
        d.rounded_rectangle((124 * s, 106 * s, 396 * s, 134 * s), radius=10 * s, fill=(250, 204, 88, 220))
        # Stainless steel 4-sided retention wings
        d.rounded_rectangle((176 * s, 72 * s, 344 * s, 208 * s), radius=14 * s, fill=(192, 204, 220, 255), outline=OUTLINE, width=5 * s)
        d.rounded_rectangle((204 * s, 94 * s, 316 * s, 186 * s), radius=10 * s, fill=(30, 36, 48, 255), outline=OUTLINE, width=4 * s)
        d.ellipse(_circle_bbox(cx, cy, 22 * s), fill=(245, 186, 56, 255), outline=OUTLINE, width=4 * s)
        d.ellipse(_circle_bbox(cx, cy, 10 * s), fill=(26, 31, 42, 255))
    else:
        # Wide CNC machined flat alloy platform pedal with grip pins
        for px in (110, 170, 260, 350, 410):
            # Top & bottom steel traction pins
            d.rectangle(((px - 5) * s, 82 * s, (px + 5) * s, 114 * s), fill=(212, 222, 236, 255), outline=OUTLINE, width=3 * s)
            d.rectangle(((px - 5) * s, 166 * s, (px + 5) * s, 198 * s), fill=(212, 222, 236, 255), outline=OUTLINE, width=3 * s)
        d.rounded_rectangle((74 * s, 106 * s, 446 * s, 174 * s), radius=14 * s, fill=(32, 38, 50, 255), outline=OUTLINE, width=6 * s)
        # CNC weight-saving side windows
        d.rounded_rectangle((112 * s, 122 * s, 198 * s, 158 * s), radius=8 * s, fill=(68, 78, 96, 255), outline=OUTLINE, width=3 * s)
        d.rounded_rectangle((322 * s, 122 * s, 408 * s, 158 * s), radius=8 * s, fill=(68, 78, 96, 255), outline=OUTLINE, width=3 * s)
        d.ellipse(_circle_bbox(cx, cy, 24 * s), fill=(182, 194, 212, 255), outline=OUTLINE, width=4 * s)
        d.ellipse(_circle_bbox(cx, cy, 11 * s), fill=(24, 29, 40, 255))

    _finish(img, dst, ss=3)


def ensure_synthesized_component_sprites(overwrite: bool = False):
    """
    Gera sprites HD de estúdio em alta resolução (supersampled Pillow) para componentes
    cujo arquivo bruto ainda não exista em etl/sources/sprites_raw/.
    Nunca sobrescreve fotos/ilustrações já presentes se overwrite=False.
    """
    jobs = [
        (SPRITES_RAW_DIR / "wheels" / "carbon_aero55.png", render_wheel_carbon_aero55),
        (SPRITES_RAW_DIR / "wheels" / "gravel_heavy.png", render_wheel_gravel_heavy),
        (SPRITES_RAW_DIR / "handlebars" / "flat_urban.png", render_bar_flat_urban),
        (SPRITES_RAW_DIR / "saddles" / "saddle_carbon.png", lambda p: _render_saddle_base(p, "carbon")),
        (SPRITES_RAW_DIR / "saddles" / "saddle_gel.png", lambda p: _render_saddle_base(p, "gel")),
        (SPRITES_RAW_DIR / "saddles" / "saddle_brooks.png", lambda p: _render_saddle_base(p, "brooks")),
        (SPRITES_RAW_DIR / "brakes" / "disc_hydro_pro.png", render_brake_disc_icetech),
        (SPRITES_RAW_DIR / "pedals" / "pedal_road_clipless.png", lambda p: render_pedal(p, "road")),
        (SPRITES_RAW_DIR / "pedals" / "pedal_gravel_spd.png", lambda p: render_pedal(p, "gravel")),
        (SPRITES_RAW_DIR / "pedals" / "pedal_flat_cnc.png", lambda p: render_pedal(p, "flat")),
    ]
    created = []
    for path, fn in jobs:
        if overwrite or not path.exists():
            fn(path)
            created.append(str(path))
    return created


if __name__ == "__main__":
    out = ensure_synthesized_component_sprites(overwrite=True)
    print(f"Synthesized {len(out)} component studio sprites:")
    for p in out:
        print("  -", p)
