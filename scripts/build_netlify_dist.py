#!/usr/bin/env python3
"""Build a Netlify-ready dist folder from the public site files."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
PUBLIC_FILES = ["index.html", "404.html", "robots.txt", "_headers"]
PUBLIC_DIRS = ["assets", "legal"]


def copy_public_file(name: str) -> None:
    src = ROOT / name
    dst = DIST / name
    if not src.exists():
        raise FileNotFoundError(f"Missing required public file: {src}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)


def copy_public_dir(name: str) -> None:
    src = ROOT / name
    dst = DIST / name
    if not src.exists():
        raise FileNotFoundError(f"Missing required public directory: {src}")
    shutil.copytree(src, dst, dirs_exist_ok=True)


def main() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True, exist_ok=True)

    for name in PUBLIC_FILES:
        copy_public_file(name)

    for name in PUBLIC_DIRS:
        copy_public_dir(name)

    print(f"Built {DIST.relative_to(ROOT)} with public site files only.")


if __name__ == "__main__":
    main()
