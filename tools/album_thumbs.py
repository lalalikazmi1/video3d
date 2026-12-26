# Compose YouTube thumbnails (1280x720) from official album artwork (downloaded separately, not committed).
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
F = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
W, H = 1280, 720

def text(d, xy, s, size, fill, stroke=8, sfill='black', anchor='la', rot=None, img=None):
    f = ImageFont.truetype(F, size)
    d.text(xy, s, font=f, fill=fill, stroke_width=stroke, stroke_fill=sfill, anchor=anchor)

def pill(img, xy, s, size, fg, bg, pad=(26, 14), angle=0):
    f = ImageFont.truetype(F, size); l, t, r, b = f.getbbox(s)
    tile = Image.new('RGBA', (r - l + pad[0] * 2, b - t + pad[1] * 2), bg)
    ImageDraw.Draw(tile).text((pad[0] - l, pad[1] - t), s, font=f, fill=fg)
    tile = tile.rotate(angle, expand=True, resample=Image.BICUBIC); img.alpha_composite(tile, xy)

def base(cover, tint, dark=0.45):
    bg = cover.resize((W, W)).crop((0, (W - H) // 2, W, (W + H) // 2)).filter(ImageFilter.GaussianBlur(28))
    bg = ImageEnhance.Brightness(bg).enhance(dark); bg = Image.blend(bg, Image.new('RGB', (W, H), tint), 0.25)
    return bg.convert('RGBA')

def placed(img, cover, size, xy, angle):
    c = cover.resize((size, size)).convert('RGBA'); sh = Image.new('RGBA', (size + 60, size + 60), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle((30, 30, size + 30, size + 30), fill=(0, 0, 0, 170)); sh = sh.filter(ImageFilter.GaussianBlur(18))
    sh = sh.rotate(angle, expand=True, resample=Image.BICUBIC); c = c.rotate(angle, expand=True, resample=Image.BICUBIC)
    img.alpha_composite(sh, (xy[0] - 10, xy[1] + 6)); img.alpha_composite(c, xy)

def medal(img, cx, cy, r):
    d = ImageDraw.Draw(img)
    d.polygon([(cx - r * 0.75, cy - r * 1.9), (cx - r * 0.25, cy - r * 1.9), (cx + r * 0.15, cy - r * 0.6), (cx - r * 0.35, cy - r * 0.6)], fill=(208, 32, 42))
    d.polygon([(cx + r * 0.75, cy - r * 1.9), (cx + r * 0.25, cy - r * 1.9), (cx - r * 0.15, cy - r * 0.6), (cx + r * 0.35, cy - r * 0.6)], fill=(240, 60, 70))
    for k, col in [(1.0, (150, 105, 20)), (0.94, (230, 180, 60)), (0.8, (250, 210, 100)), (0.74, (226, 172, 52))]: d.ellipse((cx - r * k, cy - r * k, cx + r * k, cy + r * k), fill=col)
    f = ImageFont.truetype(F, int(r * 0.32)); d.text((cx, cy - r * 0.08), 'PULITZER', font=f, fill=(90, 60, 10), anchor='mm'); d.text((cx, cy + r * 0.3), 'PRIZE', font=ImageFont.truetype(F, int(r * 0.24)), fill=(90, 60, 10), anchor='mm')

def damn(cover, out):
    img = base(cover, (120, 20, 20)); placed(img, cover, 560, (690, 80), -4); medal(img, 1160, 560, 100)
    d = ImageDraw.Draw(img)
    text(d, (50, 80), 'A RAP ALBUM', 86, 'white', 10); text(d, (50, 180), 'WON A', 86, 'white', 10); text(d, (50, 285), 'PULITZER?!', 104, (255, 214, 70), 12)
    pill(img, (50, 470), 'THE FULL STORY', 52, 'white', (208, 32, 42, 255), angle=2)
    img.convert('RGB').save(out, quality=95)

def e808(cover, out):
    img = base(cover, (60, 60, 80), 0.55); placed(img, cover, 600, (40, 60), 4)
    d = ImageDraw.Draw(img)
    text(d, (690, 90), 'THE ALBUM', 92, 'white', 10); text(d, (690, 195), 'THAT BROKE', 92, 'white', 10); text(d, (690, 305), 'KANYE', 140, (255, 70, 80), 12)
    pill(img, (700, 500), 'HOW IT CHANGED RAP', 44, 'white', (20, 18, 26, 255), angle=-2)
    img.convert('RGB').save(out, quality=95)

if __name__ == '__main__':
    d, e, o = sys.argv[1:4]
    damn(Image.open(d).convert('RGB'), f'{o}/damn_thumbnail.jpg'); e808(Image.open(e).convert('RGB'), f'{o}/808s_thumbnail.jpg')
