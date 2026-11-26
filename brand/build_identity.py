"""SOLARWATT PRO — app identity built from the supplied master logo.

The swirl is taken from the master PNG and re-composited; nothing is redrawn or
regenerated, so the mark stays exact. Edge alpha is solved from the white/mark
mix in the green channel, which gives a clean knockout with no white fringe.
"""
import os
from PIL import Image, ImageDraw, ImageFont

SRC = r"C:\Users\solar\OneDrive - Wheat Field Energy Co Ltd\Desktop\SOLARWATT\Marketing\Logos\Solarwatt logo small.png"
ROOT = r"C:\Users\solar\.doubao\lark-chats\2026-11-26\new-chat-3\field-guide"
BRAND = os.path.join(ROOT, "brand")
ICONS = os.path.join(ROOT, "icons")
for d in (BRAND, ICONS):
    os.makedirs(d, exist_ok=True)

# brand colour measured from the master: (6, 67, 73)
BRAND_RGB = (6, 67, 73)
WHITE = (255, 255, 255)


def knockout(src_path):
    """Return the mark as RGBA: flat brand colour, alpha solved from the mix."""
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    out = Image.new("RGBA", (w, h), BRAND_RGB + (0,))
    src = im.load()
    dst = out.load()
    span = 255.0 - BRAND_RGB[1]          # 188 for (.., 67, ..)
    for y in range(h):
        for x in range(w):
            g = src[x, y][1]
            a = (255.0 - g) / span
            if a <= 0.004:
                continue
            dst[x, y] = BRAND_RGB + (min(255, int(round(a * 255)),),)
    return out


MARK = knockout(SRC)
bb = MARK.getbbox()
MARK = MARK.crop(bb)                      # trim to the mark itself
MARK_W, MARK_H = MARK.size
print("mark trimmed:", MARK.size, "aspect %.3f" % (MARK_W / MARK_H))


def recoloured(mark, rgb):
    """Same alpha, different ink — used for the white (reverse) version."""
    m = Image.new("RGBA", mark.size, rgb + (0,))
    m.putalpha(mark.split()[3])
    return m


MARK_W_IMG = recoloured(MARK, WHITE)


def place(canvas, mark, frac, centre_y=None):
    """Scale the mark to `frac` of the canvas width and paste it centred."""
    target_w = canvas.width * frac
    sc = target_w / mark.width
    m = mark.resize((max(1, round(mark.width * sc)), max(1, round(mark.height * sc)),), Image.LANCZOS)
    x = (canvas.width - m.width) // 2
    y = (canvas.height - m.height) // 2 if centre_y is None else round(centre_y - m.height / 2)
    canvas.alpha_composite(m, (x, y))


def icon(size, ink, bg, frac, radius_ratio=None, ss=4, outline=None):
    """Build a square icon. radius_ratio None = full bleed square."""
    S = size * ss
    tile = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(tile)
    if radius_ratio is None:
        d.rectangle([0, 0, S - 1, S - 1], fill=bg + (255,))
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius_ratio), fill=bg + (255,))
    place(tile, ink, frac)
    if outline and radius_ratio is not None:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius_ratio),
                            outline=outline + (255,), width=max(2, S // 400))
    return tile.resize((size, size), Image.LANCZOS)


# ---------------- icons ----------------
# full bleed square, no alpha: iOS masks it itself, App Store wants it flat
icon(1024, MARK_W_IMG, BRAND_RGB, 0.60, None).convert("RGB").save(os.path.join(BRAND, "icon-1024.png"), "PNG")
icon(180, MARK_W_IMG, BRAND_RGB, 0.62, None).convert("RGB").save(os.path.join(ICONS, "apple-touch-icon.png"), "PNG")

# rounded for web / Android launchers
icon(192, MARK_W_IMG, BRAND_RGB, 0.62, 0.2223).save(os.path.join(ICONS, "icon-192.png"), "PNG")
icon(512, MARK_W_IMG, BRAND_RGB, 0.62, 0.2223).save(os.path.join(ICONS, "icon-512.png"), "PNG")

# maskable: full bleed, glyph inside the 80% safe zone
icon(512, MARK_W_IMG, BRAND_RGB, 0.52, None).convert("RGB").save(os.path.join(ICONS, "icon-512-maskable.png"), "PNG")

# inverse variant: white tile, brand mark (for light launchers / dark mode swap)
icon(512, MARK, WHITE, 0.60, 0.2223, outline=(216, 224, 223)).save(os.path.join(ICONS, "icon-512-inverse.png"), "PNG")

# bare marks for the in-app header — kept at or below native size so nothing softens
MARK.save(os.path.join(BRAND, "mark-brand.png"), "PNG")
MARK_W_IMG.save(os.path.join(BRAND, "mark-white.png"), "PNG")
for px in (64, 128):
    MARK.resize((px, round(px * MARK_H / MARK_W)), Image.LANCZOS).save(
        os.path.join(BRAND, f"mark-brand-{px}.png"), "PNG")
    MARK_W_IMG.resize((px, round(px * MARK_H / MARK_W)), Image.LANCZOS).save(
        os.path.join(BRAND, f"mark-white-{px}.png"), "PNG")

# ---------------- wordmark ----------------
FONT_PATHS = [r"C:\Windows\Fonts\bahnschrift.ttf", r"C:\Windows\Fonts\segoeuib.ttf"]
TRACK = 0.07          # letter spacing, fraction of font size
WORD_GAP = 0.30       # word space, fraction of font size
CAP_TARGET = 82       # ≈ the mark's native pixel width / 1.42 — no upscaling
MARK_TO_CAP = 1.42


def load_font(size):
    for p in FONT_PATHS:
        if not os.path.exists(p):
            continue
        f = ImageFont.truetype(p, size)
        if os.path.basename(p).startswith("bahnschrift"):
            for name in ("SemiBold", "Bold", "Regular"):
                try:
                    f.set_variation_by_name(name)
                    break
                except Exception:
                    continue
        return f
    return ImageFont.load_default()


def measure(text, font):
    d = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    return d.textbbox((0, 0), text, font=font)


def tracked_width(text, font):
    d = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    total = 0
    for i, ch in enumerate(text):
        total += d.textlength(ch, font=font)
        if i != len(text) - 1:
            total += font.size * TRACK
    return total


def draw_tracked(d, xy, text, font, fill):
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + font.size * TRACK
    return x


def lockup(mark, ink, out_path, cap_target=CAP_TARGET, pad_ratio=0.22):
    F = int(cap_target / 0.70)                 # cap height ≈ 0.70 em for DIN caps
    font = load_font(F)
    words = ["SOLARWATT", "PRO"]
    # measure
    widths = [tracked_width(w, font) for w in words]
    gap_word = font.size * WORD_GAP
    text_w = sum(widths) + gap_word
    cap_top = measure("S", font)[1]
    cap_bottom = measure("S", font)[3]
    cap_h = cap_bottom - cap_top

    D = int(cap_h * MARK_TO_CAP)                # circular mark diameter
    gap = int(D * 0.42)
    total_w = int(D + gap + text_w)
    total_h = D
    margin = int(total_h * 0.45)                 # generous working margin, trimmed later

    canvas = Image.new("RGBA", (total_w + margin * 2, total_h + margin * 2), ink + (0,))
    d = ImageDraw.Draw(canvas)

    m = mark.resize((D, round(D * mark.height / mark.width)), Image.LANCZOS)
    my = margin + (total_h - m.height) // 2
    canvas.alpha_composite(m, (margin, my))

    # centre the cap height on the mark's centre
    ty = margin + total_h // 2 - (cap_top + cap_bottom) // 2
    x = margin + D + gap
    draw_tracked(d, (x, ty), words[0], font, ink + (255,))
    x += widths[0] + gap_word
    draw_tracked(d, (x, ty), words[1], font, ink + (255,))

    # trim to real ink, then pad evenly so the lockup sits optically centred
    canvas = canvas.crop(canvas.getbbox())
    pad = int(round(canvas.height * pad_ratio))
    out = Image.new("RGBA", (canvas.width + pad * 2, canvas.height + pad * 2), ink + (0,))
    out.alpha_composite(canvas, (pad, pad))
    out.save(out_path, "PNG")
    print(os.path.basename(out_path), out.size)
    return out


lockup(MARK, BRAND_RGB, os.path.join(BRAND, "lockup-horizontal.png"))
lockup(MARK_W_IMG, WHITE, os.path.join(BRAND, "lockup-horizontal-white.png"))

# flat white-background version for places that cannot take alpha
lu = Image.open(os.path.join(BRAND, "lockup-horizontal.png")).convert("RGBA")
flat = Image.new("RGB", lu.size, WHITE)
flat.paste(lu, (0, 0), lu)
flat.save(os.path.join(BRAND, "lockup-horizontal-whitebg.png"), "PNG")

print("done")

# ---------------- iOS launch screens ----------------
# iOS picks exactly one launch image per device; mismatched sizes are ignored, so
# these cover the two common modern iPhone canvases.
lu_white = Image.open(os.path.join(BRAND, "lockup-horizontal-white.png")).convert("RGBA")
for w, h in ((1170, 2532), (1179, 2556)):
    splash = Image.new("RGBA", (w, h), BRAND_RGB + (255,))
    tw = int(w * 0.66)
    m = lu_white.resize((tw, round(tw * lu_white.height / lu_white.width)), Image.LANCZOS)
    splash.alpha_composite(m, ((w - m.width) // 2, int(h * 0.46) - m.height // 2))
    splash.convert("RGB").save(os.path.join(BRAND, f"splash-{w}x{h}.png"), "PNG")
    print("splash", w, h)

