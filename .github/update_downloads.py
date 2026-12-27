"""Refresh versioned links from a GitHub releases/latest response."""

import json
import re
import sys
from pathlib import Path

VERSION = r"v[0-9]+\.[0-9]+\.[0-9]+"
BASE = "https://github.com/APOTHEKKER/GrandTheftMenu/releases/download"
GUIDES = {
    "README.md": ("loader", "zip-new", "zip-ps5", "zip-pc", "bat"),
    "docs/INSTALLATION.md": ("loader", "zip-new", "zip-ps5"),
    "docs/PC.md": ("loader", "zip-pc"),
}


def update(release):
    tag = release["tag_name"]
    if release["draft"] or release["prerelease"] or not re.fullmatch(VERSION, tag):
        raise ValueError(f"Expected a stable GTM release, got {tag}")

    assets = {a["name"] for a in release["assets"] if a["state"] == "uploaded" and a["size"] > 0}
    loaders = [name for name in assets if re.fullmatch(rf"GTM-Remote-Loader_{VERSION}\.exe", name)]
    if len(loaders) != 1:
        raise ValueError(f"Expected one Remote Loader, got {loaders}")
    loader_version = loaders[0].split("_")[1].removesuffix(".exe")
    files = {
        "loader": loaders[0],
        "zip-new": f"GTM_{tag}_PS5-01.003.001.zip",
        "zip-ps5": f"GTM_{tag}_PS5.zip",
        "zip-pc": f"GTM_{tag}_PC-XBOX.zip",
        "bat": "GTM_PC_Installer.bat",
    }
    missing = set(files.values()) - assets
    if missing:
        raise ValueError(f"Missing assets for {tag}: {sorted(missing)}")

    # Validate every guide before writing any changes.
    changes = {}
    for guide, keys in GUIDES.items():
        path = Path(guide)
        original = path.read_text(encoding="utf-8")
        text = re.sub(rf"(?<=GTM Remote Loader ){VERSION}", loader_version, original)
        text = re.sub(rf"{VERSION}(?=\]\[(?:stable|zip-new|zip-ps5|zip-pc)\])", tag, text)
        for key in keys:
            url = f"{BASE}/{tag}/{files[key]}"
            text, count = re.subn(rf"^\[{key}\]: \S+$", f"[{key}]: {url}", text, flags=re.M)
            if count != 1 or f"][{key}]" not in text:
                raise ValueError(f"Check the [{key}] reference in {guide}")
        if text != original:
            changes[path] = text

    for path, text in changes.items():
        path.write_bytes(text.encode("utf-8"))
    print(f"GTM {tag}, Remote Loader {loader_version}, {len(changes)} files updated")


if __name__ == "__main__":
    update(json.loads(Path(sys.argv[1]).read_bytes()))
