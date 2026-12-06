# Contact sheet (2 columns) from preview stills, so many scenes can be checked in one image.
# usage: python sheet.py <out.jpg> <img1> <img2> ...      (needs Pillow: pip install pillow)
import sys
from PIL import Image, ImageDraw

out, files = sys.argv[1], sys.argv[2:]
W, H, cols = 960, 540, 2
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, H * rows), (40, 40, 40))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).resize((W, H))
    x, y = (i % cols) * W, (i // cols) * H
    sheet.paste(im, (x, y))
    d.rectangle([x, y, x + 150, y + 26], fill=(255, 0, 255))
    d.text((x + 6, y + 6), f.replace("\\", "/").split("/")[-1], fill=(0, 0, 0))
sheet.save(out, quality=85)
print("wrote", out)
