#!/usr/bin/env python3
"""Check outbound links used by the static Finding Calm pages."""
from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = [ROOT / "index.html", ROOT / "404.html", *sorted((ROOT / "legal").glob("*.html"))]
SKIP_HOST_SNIPPETS = (
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "findingcalm.parent",
)


def collect_urls() -> list[str]:
    urls: list[str] = []
    for path in HTML_FILES:
        if not path.exists():
            continue
        urls.extend(re.findall(r'href="(https?://[^"]+)"', path.read_text(encoding="utf-8")))
        urls.extend(re.findall(r'src="(https?://[^"]+)"', path.read_text(encoding="utf-8")))
    deduped = []
    for url in urls:
        if any(skip in url for skip in SKIP_HOST_SNIPPETS):
            continue
        if url not in deduped:
            deduped.append(url)
    return deduped


def check_url(url: str) -> tuple[bool, str]:
    headers = {"User-Agent": "Mozilla/5.0 FindingCalmLinkCheck/1.0"}
    for method in ("HEAD", "GET"):
        try:
            req = Request(url, method=method, headers=headers)
            with urlopen(req, timeout=12) as response:
                status = response.status
                if 200 <= status < 400:
                    return True, str(status)
                return False, str(status)
        except HTTPError as error:
            # Some providers block HEAD; retry GET before failing.
            if method == "HEAD":
                continue
            return False, f"HTTP {error.code}"
        except (TimeoutError, URLError) as error:
            if method == "HEAD":
                continue
            return False, error.__class__.__name__
    return False, "unknown failure"


def main() -> None:
    urls = collect_urls()
    failures: list[str] = []
    for url in urls:
        ok, status = check_url(url)
        print(f"{status:>12} {url}")
        if not ok:
            failures.append(f"{status} {url}")
    if failures:
        print("\nFailed outbound links:")
        print("\n".join(failures))
        sys.exit(1)
    print(f"\nOK: checked {len(urls)} outbound links")


if __name__ == "__main__":
    main()
