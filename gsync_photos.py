#!/usr/bin/env python3
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PHOTOS_DIR = ROOT / "photos"
CONFIG_PATH = ROOT / "config.js"
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def convert_heic_files() -> None:
    if not PHOTOS_DIR.exists():
        return
    for path in sorted(PHOTOS_DIR.rglob("*")):
        if path.is_file() and path.suffix.lower() == ".heic":
            out_path = path.with_suffix(".jpg")
            subprocess.run(
                ["sips", "-s", "format", "jpeg", str(path), "--out", str(out_path)],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            print(f"Converted: {path.relative_to(ROOT)} -> {out_path.relative_to(ROOT)}")


def scan_folders() -> dict[str, list[str]]:
    by_folder: dict[str, list[str]] = {}
    if not PHOTOS_DIR.exists():
        return by_folder
    for subdir in sorted(p for p in PHOTOS_DIR.iterdir() if p.is_dir()):
        files = sorted(
            p.name
            for p in subdir.iterdir()
            if p.is_file() and p.suffix.lower() in IMAGE_EXTS and not p.name.startswith(".")
        )
        key = f"photos/{subdir.name}/"
        by_folder[key] = files
    return by_folder


def replace_photos_for_folder(js_text: str, folder: str, photos: list[str]) -> str:
    photos_json = json.dumps(photos, indent=6)
    # Indent closing bracket to match config.js formatting
    photos_formatted = "\n".join(
        line if i == 0 else f"      {line}" for i, line in enumerate(photos_json.splitlines())
    )
    pattern = re.compile(
        rf'(folder:\s*["\']{re.escape(folder)}["\']\s*,\s*(?://[^\n]*\n\s*)?photos:\s*)\[[\s\S]*?\]',
        re.MULTILINE,
    )
    new_text, count = pattern.subn(rf"\g<1>{photos_formatted}", js_text, count=1)
    if count == 0:
        print(f"Warning: no matching block in config.js for {folder} (skipping)")
        return js_text
    return new_text


def main() -> None:
    if not CONFIG_PATH.exists():
        raise SystemExit(f"Missing {CONFIG_PATH}")

    convert_heic_files()
    folders = scan_folders()
    js_text = CONFIG_PATH.read_text(encoding="utf-8")

    for folder, files in folders.items():
        js_text = replace_photos_for_folder(js_text, folder, files)
        print(f"Synced {folder}: {len(files)} photo(s)")

    CONFIG_PATH.write_text(js_text, encoding="utf-8")
    print("Updated config.js")


if __name__ == "__main__":
    main()