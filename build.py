from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
ORDER = [
    "00-clearvision-imports-and-settings.css",
    "01-background-and-foundation.css",
    "02-dm-glass-and-component-motion.css",
    "03-mentions-badges-and-dm-contrast.css",
    "04-performance-refinements.css",
]

parts = []
for name in ORDER:
    path = SRC / name
    if not path.is_file():
        raise SystemExit(f"Missing source module: {path}")
    parts.append(path.read_text(encoding="utf-8").rstrip() + "\n")

DIST.mkdir(parents=True, exist_ok=True)
out = DIST / "obsidian-silver.css"
out.write_text("\n".join(parts), encoding="utf-8", newline="")
print(f"Built {out} ({out.stat().st_size:,} bytes)")
