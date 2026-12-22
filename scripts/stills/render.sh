#!/usr/bin/env bash
# Renders a banner picture from 3D to public/assets/images/<name>.webp
#   scripts/stills/render.sh chips/stack
# Needs Google Chrome, and Python 3 with Pillow.
set -euo pipefail
cd "$(dirname "$0")/../.."
name="$1"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
npx --yes esbuild scripts/stills/index.ts --bundle --minify --log-level=error --outfile="$tmp/still.js"
echo "<body data-still='$name'><canvas></canvas><output></output><script src='still.js'></script></body>" > "$tmp/index.html"
google-chrome --headless=new --user-data-dir="$tmp/profile" --use-gl=angle --use-angle=swiftshader \
  --enable-unsafe-swiftshader --virtual-time-budget=20000 --dump-dom "file://$tmp/index.html" 2>/dev/null > "$tmp/out.html"
python3 -I - "$tmp/out.html" "public/assets/images/$name.webp" <<'PY'
import base64, io, os, re, sys
from PIL import Image
match = re.search(r'base64,([A-Za-z0-9+/=]+)', open(sys.argv[1]).read())
if not match:
    sys.exit('Nothing was rendered: check the name in scripts/stills/index.ts')
image = Image.open(io.BytesIO(base64.b64decode(match[1])))
image = image.crop(image.getbbox())
image.thumbnail((1000, 1000))
os.makedirs(os.path.dirname(sys.argv[2]), exist_ok=True)
image.save(sys.argv[2], quality=86, method=6)
print(sys.argv[2], *image.size)
PY
