"""Rebuild v2/index.html: embeds screens/*.webp, data.js and app.js into template.html.
Usage: python3 v2/src/build.py   (needs Pillow)"""
import base64, json, os, pathlib
from PIL import Image
W = pathlib.Path(__file__).parent
imgs = {}
for f in sorted((W / "screens").glob("*.webp")):
    w, h = Image.open(f).size
    imgs[f.stem] = {"src": "data:image/webp;base64," + base64.b64encode(f.read_bytes()).decode(), "w": w, "h": h}
t = (W / "template.html").read_text()
data = "const IMGS=" + json.dumps(imgs) + ";\n" + (W / "data.js").read_text()
t = t.replace("/*DATA*/", data).replace("/*APP*/", (W / "app.js").read_text())
(W.parent / "index.html").write_text(t)
print("wrote", W.parent / "index.html", len(t), "bytes")
