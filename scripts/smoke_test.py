#!/usr/bin/env python3
"""Small static-site smoke test for the Finding Calm V1."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = [ROOT / "index.html", ROOT / "404.html", *sorted((ROOT / "legal").glob("*.html")), ROOT / "stats/index.html"]
BLOCKED_PATTERNS = {
    'sponsored rel': r'rel="[^"]*sponsored',
    'old affiliate possibility copy': r'may include affiliate|may be affiliate links|Some recommendation links may',
    'launch placeholder': r'findingcalm\.parent|before launch|\[legal name\]|to be completed',
    'third-party asset': r'<(?:script|img|audio)[^>]+src="https?://|<link[^>]+rel="(?:stylesheet|preconnect)"[^>]+https?://|cdn\.tailwindcss|fonts\.googleapis',
    'commission launch copy': r'earn a commission at no extra cost',
}


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    sys.exit(1)


def check_html_files_exist() -> None:
    missing = [str(path.relative_to(ROOT)) for path in HTML_FILES if not path.exists()]
    if missing:
        fail(f"missing HTML files: {', '.join(missing)}")


def check_internal_refs() -> None:
    missing: list[str] = []
    for path in HTML_FILES:
        text = path.read_text(encoding="utf-8")
        for attr in ("href", "src"):
            for raw in re.findall(rf'{attr}="([^"]+)"', text):
                if raw.startswith(("http://", "https://", "#", "mailto:", "tel:", "data:")):
                    continue
                value = raw.split("#", 1)[0].split("?", 1)[0]
                if not value:
                    continue
                if value == "assets/css/tailwind.css":  # written by `npm run build`
                    continue
                target = (ROOT / value.lstrip("/") if value.startswith("/") else path.parent / value).resolve()
                if not target.exists():
                    missing.append(f"{path.relative_to(ROOT)} {attr}=\"{raw}\"")
    if missing:
        fail("missing internal refs:\n" + "\n".join(missing))


def check_blocked_patterns() -> None:
    haystack = "\n".join(path.read_text(encoding="utf-8") for path in HTML_FILES)
    for label, pattern in BLOCKED_PATTERNS.items():
        if re.search(pattern, haystack, re.IGNORECASE):
            fail(f"blocked {label} found")


def check_required_assets() -> None:
    required = [
        ROOT / "assets/css/styles.css",
        ROOT / "assets/js/main.js",
        ROOT / "assets/images/favicon.svg",
        ROOT / "assets/audio/white-noise-fan.wav",
        ROOT / "assets/audio/ocean-waves-loop.wav",
        ROOT / "assets/audio/brown-noise.wav",
        ROOT / "netlify.toml",
        ROOT / "robots.txt",
    ]
    missing = [str(path.relative_to(ROOT)) for path in required if not path.exists()]
    if missing:
        fail(f"missing required assets: {', '.join(missing)}")


def main() -> None:
    check_html_files_exist()
    check_internal_refs()
    check_blocked_patterns()
    check_required_assets()
    print(f"OK: smoke test passed for {len(HTML_FILES)} HTML files")


if __name__ == "__main__":
    main()
