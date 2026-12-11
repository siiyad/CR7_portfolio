"""Download and optimize authentic, attributed CR7 photography from Wikimedia Commons.

Run from the project root: python scripts/fetch_media.py
The script refuses assets without an artist, source page and license. Derivatives are
 resized and converted to WebP; original authorship and licensing stay attached in
 src/data/media-manifest.json.
"""
from __future__ import annotations

import base64
import html
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "media"
MANIFEST = ROOT / "src" / "data" / "media-manifest.json"
USER_AGENT = "CR7-The-Legacy/1.0 (educational football history website)"

ASSETS = {
    "portugal-hero": "File:Cristiano Ronaldo 2223.jpg",
    "portugal-action": "File:Cristiano Ronaldo 0889.jpg",
    "sporting-museum": "File:C.Ronaldo at Museum Mundo Sporting.JPG",
    "united-first": "File:Cristiano Ronaldo of Manchester United, November 5, 2008, B.jpg",
    "united-second": "File:Manchester United v Newcastle United, 11 September 2021 (01).jpg",
    "real-madrid": "File:Cristiano Ronaldo (35480124482).jpg",
    "real-madrid-action": "File:Al Jazira Club v Real Madrid CF, 13 December 2017 - 07.jpg",
    "juventus": "File:Cristiano-ronaldo-juventus-2019 (cropped).jpg",
    "al-nassr": "File:Cristiano Ronaldo with Al Nassr, 19 September 2023 - 23.jpg",
    "ballon-dor": "File:Cristiano Ronaldo's 2008 Ballon d'Or trophy, Real Madrid Museum, Santiago Bernabéu, Madrid, Spain (Ank Kumar, Infosys Limited) 01.jpg",
}


def request_json(title: str) -> dict:
    params = {
        "action": "query",
        "titles": title,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "iiurlwidth": 1600,
        "format": "json",
    }
    request = urllib.request.Request(
        "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params),
        headers={"User-Agent": USER_AGENT},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        data = json.load(response)
    page = next(iter(data["query"]["pages"].values()))
    if "imageinfo" not in page:
        raise RuntimeError(f"No image information returned for {title}")
    return page


def clean(value: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip()


def download(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=90) as response:
        return response.read()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, dict] = {}

    for asset_id, title in ASSETS.items():
        page = request_json(title)
        info = page["imageinfo"][0]
        metadata = info.get("extmetadata", {})
        artist = clean(metadata.get("Artist", {}).get("value", ""))
        license_name = clean(metadata.get("LicenseShortName", {}).get("value", ""))
        license_url = metadata.get("LicenseUrl", {}).get("value", "")
        source_page = info.get("descriptionurl", "")
        if not all((artist, license_name, source_page)):
            raise RuntimeError(f"Provenance gate failed for {title}")

        source_url = (info.get("thumburl") or info["url"]).split("?")[0]
        image = Image.open(io.BytesIO(download(source_url)))
        image = ImageOps.exif_transpose(image).convert("RGB")
        original_size = image.size
        image.thumbnail((1280, 1600), Image.Resampling.LANCZOS)

        variants = {}
        for width in (640, 1280):
            variant = image.copy()
            if variant.width > width:
                height = round(variant.height * width / variant.width)
                variant = variant.resize((width, height), Image.Resampling.LANCZOS)
            filename = f"{asset_id}-{width}.webp"
            variant.save(OUT / filename, "WEBP", quality=80, method=4)
            variants[str(width)] = {
                "src": f"/media/{filename}",
                "width": variant.width,
                "height": variant.height,
            }

        placeholder = image.copy()
        placeholder.thumbnail((24, 24), Image.Resampling.LANCZOS)
        buffer = io.BytesIO()
        placeholder.save(buffer, "WEBP", quality=35)
        blur = "data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode()

        manifest[asset_id] = {
            "id": asset_id,
            "title": page["title"],
            "sourcePage": source_page,
            "artist": artist,
            "license": license_name,
            "licenseUrl": license_url,
            "modifications": "Resized and converted to WebP; presentation crops are applied in CSS.",
            "originalSize": list(original_size),
            "variants": variants,
            "blurDataURL": blur,
        }
        print(f"Optimized {asset_id}: {original_size[0]}×{original_size[1]} · {license_name}")

    hero = Image.open(OUT / "portugal-hero-1280.webp").convert("RGB")
    og = ImageOps.fit(hero, (1200, 630), Image.Resampling.LANCZOS, centering=(0.5, 0.28))
    og_dir = ROOT / "public" / "images"
    og_dir.mkdir(parents=True, exist_ok=True)
    og.save(og_dir / "cr7-portugal-og.webp", "WEBP", quality=86)
    MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {len(manifest)} fully attributed assets to {MANIFEST.relative_to(ROOT)}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
