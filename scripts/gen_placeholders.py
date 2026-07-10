"""Generate clean placeholder poster images for the evaluation prototype.

Creates /public/assets/promptN/image-{a,b,c}.png for prompts 1-4.
Replace these with real AI-generated images before a live run.
"""

import os
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.join(os.path.dirname(__file__), "..", "public", "assets")

PROMPTS = {
    1: "Roadside shop scene",
    2: "Health effects poster",
    3: "Motivational poster",
    4: "COTPA warning",
}

# Soft, distinct background tints per image slot (A / B / C).
TINTS = {
    "a": ((239, 246, 255), (37, 99, 235)),   # brand blue
    "b": ((245, 243, 255), (124, 58, 237)),  # violet
    "c": ((236, 253, 245), (5, 150, 105)),   # emerald
}

SIZE = 800


def load_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def draw_centered(draw, text, font, y, width, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    draw.text(((width - tw) / 2, y), text, font=font, fill=fill)


def make_image(prompt_id, slot, title):
    bg, accent = TINTS[slot]
    img = Image.new("RGB", (SIZE, SIZE), bg)
    draw = ImageDraw.Draw(img)

    # Border frame
    draw.rounded_rectangle(
        [24, 24, SIZE - 24, SIZE - 24], radius=28, outline=accent, width=3
    )

    # Big letter badge
    letter = slot.upper()
    badge_font = load_font(180, bold=True)
    bbox = draw.textbbox((0, 0), letter, font=badge_font)
    lw, lh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    cx, cy = SIZE / 2, SIZE / 2 - 60
    r = 150
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=accent)
    draw.text((cx - lw / 2 - bbox[0], cy - lh / 2 - bbox[1]), letter, font=badge_font, fill="white")

    # Labels
    draw_centered(draw, f"Image {letter}", load_font(40, bold=True), cy + r + 40, SIZE, (17, 24, 39))
    draw_centered(draw, f"Prompt {prompt_id} · {title}", load_font(26), cy + r + 95, SIZE, (75, 85, 99))
    draw_centered(draw, "Placeholder — replace with generated image", load_font(20), cy + r + 140, SIZE, (156, 163, 175))

    out_dir = os.path.join(BASE, f"prompt{prompt_id}")
    os.makedirs(out_dir, exist_ok=True)
    img.save(os.path.join(out_dir, f"image-{slot}.png"))


def main():
    for pid, title in PROMPTS.items():
        for slot in ("a", "b", "c"):
            make_image(pid, slot, title)
    print("Generated 12 placeholder images.")


if __name__ == "__main__":
    main()
