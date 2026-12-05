# -*- coding: utf-8 -*-
"""魔塔地块/怪物/主角像素素材，32x32，输出到 site/assets/tiles/"""
from PIL import Image, ImageDraw
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "tiles")
os.makedirs(OUT, exist_ok=True)
T = 32

INK = (40, 26, 16)


def save(im, name):
    im.save(os.path.join(OUT, name))


def floor(base, speck, name):
    im = Image.new("RGB", (T, T), base)
    d = ImageDraw.Draw(im)
    # 四分之一偏移砖缝
    for x in (0, 16):
        d.line([(x, 0), (x, T)], fill=tuple(max(0, c - 22) for c in base))
    for y in (0, 16):
        d.line([(0, y), (T, y)], fill=tuple(max(0, c - 22) for c in base))
    for px, py in ((5, 5), (22, 10), (10, 24), (27, 27), (14, 14)):
        d.point((px, py), fill=speck)
        d.point((px + 1, py), fill=speck)
    save(im, name)


def wall():
    im = Image.new("RGB", (T, T), (58, 38, 24))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, T - 1, T - 1], outline=(30, 18, 10))
    for y in (7, 15, 23):
        d.line([(0, y), (T, y)], fill=(34, 20, 12), width=2)
    for x in (10, 26):
        d.line([(x, 0), (x, 7)], fill=(34, 20, 12), width=2)
        d.line([(x, 15), (x, 23)], fill=(34, 20, 12), width=2)
    for x in (4, 18):
        d.line([(x, 7), (x, 15)], fill=(34, 20, 12), width=2)
        d.line([(x, 23), (x, 31)], fill=(34, 20, 12), width=2)
    # 顶部高光
    d.line([(1, 1), (30, 1)], fill=(96, 64, 40), width=2)
    save(im, "wall.png")


def door(key_col, name):
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([2, 1, 29, 30], fill=(92, 56, 28), outline=INK, width=2)
    d.rectangle([5, 4, 26, 28], fill=(140, 88, 40))
    for x in (11, 18):
        d.line([(x, 5), (x, 27)], fill=(108, 64, 28), width=2)
    d.rectangle([5, 4, 26, 7], fill=(170, 112, 56))
    # 锁孔 + 钥匙色描边
    d.ellipse([13, 14, 19, 20], fill=INK)
    d.rectangle([15, 19, 17, 25], fill=INK)
    d.rectangle([4, 3, 27, 29], outline=key_col, width=1)
    save(im, name)


def key(col, name):
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([4, 9, 16, 21], fill=col, outline=INK, width=2)
    d.ellipse([8, 13, 12, 17], fill=(0, 0, 0, 0), outline=INK, width=2)
    d.rectangle([16, 14, 29, 17], fill=col, outline=INK)
    d.rectangle([22, 17, 25, 22], fill=col, outline=INK)
    d.rectangle([27, 17, 30, 21], fill=col, outline=INK)
    d.line([(6, 10), (10, 10)], fill=(255, 255, 255), width=2)
    save(im, name)


def gem(col, name):
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    dark = tuple(max(0, c - 80) for c in col)
    d.polygon([(16, 3), (28, 14), (16, 29), (4, 14)], fill=col, outline=INK)
    d.polygon([(16, 3), (28, 14), (16, 14)], fill=tuple(min(255, c + 50) for c in col))
    d.polygon([(4, 14), (16, 29), (16, 14)], fill=dark)
    d.line([(10, 9), (14, 6)], fill=(255, 255, 255), width=2)
    save(im, name)


def stairs(up=True):
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for i in range(4):
        y = 24 - i * 7 if up else i * 7 + 1
        x = 4 + (0 if up else i * 0)
        w = 24 - i * 6 if up else 24 - (3 - i) * 6
        d.rectangle([4 + (3 - i) * 0 if up else 4 + i * 0, y, 4 + w, y + 6],
                    fill=(150, 110, 70), outline=INK)
    save(im, "stairs_up.png" if up else "stairs_dn.png")


def potion():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([13, 4, 19, 10], fill=(200, 190, 170), outline=INK)      # 瓶口
    d.rectangle([14, 2, 18, 5], fill=(120, 90, 60), outline=INK)        # 软木塞
    d.polygon([(10, 10), (22, 10), (27, 26), (25, 29), (7, 29), (5, 26)], fill=(235, 120, 130), outline=INK)
    d.rectangle([9, 20, 12, 26], fill=(255, 190, 195))
    save(im, "potion.png")


def sword():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon([(16, 2), (21, 8), (14, 22), (9, 17)], fill=(200, 210, 225), outline=INK)
    d.rectangle([8, 19, 18, 23], fill=(150, 110, 50), outline=INK)
    d.rectangle([10, 23, 16, 30], fill=(110, 74, 30), outline=INK)
    save(im, "sword.png")


def shield():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon([(6, 5), (26, 5), (26, 17), (16, 29), (6, 17)], fill=(90, 140, 200), outline=INK)
    d.polygon([(9, 8), (23, 8), (23, 16), (16, 24), (9, 16)], fill=(200, 215, 235))
    save(im, "shield.png")


def slime(col=(110, 190, 90), name="m_slime.png"):
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon([(6, 28), (4, 20), (8, 10), (16, 6), (24, 10), (28, 20), (26, 28)], fill=col, outline=INK)
    dark = tuple(max(0, c - 45) for c in col)
    d.polygon([(6, 28), (4, 20), (10, 24), (22, 24), (28, 20), (26, 28)], fill=dark)
    d.ellipse([10, 14, 14, 19], fill=INK)
    d.ellipse([19, 14, 23, 19], fill=INK)
    d.ellipse([11, 15, 13, 17], fill=(255, 255, 255))
    d.ellipse([20, 15, 22, 17], fill=(255, 255, 255))
    d.arc([12, 18, 21, 25], 10, 170, fill=INK, width=2)
    save(im, name)


def bat():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    body = (96, 70, 120)
    # 翅膀
    d.polygon([(4, 10), (14, 14), (12, 22), (2, 24)], fill=(70, 48, 92), outline=INK)
    d.polygon([(28, 10), (18, 14), (20, 22), (30, 24)], fill=(70, 48, 92), outline=INK)
    d.ellipse([11, 9, 21, 24], fill=body, outline=INK)
    d.polygon([(12, 9), (14, 4), (16, 9)], fill=body, outline=INK)
    d.polygon([(20, 9), (18, 4), (16, 9)], fill=body, outline=INK)
    d.ellipse([13, 13, 16, 17], fill=(255, 80, 80), outline=INK)
    d.ellipse([17, 13, 20, 17], fill=(255, 80, 80), outline=INK)
    save(im, "m_bat.png")


def skeleton():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    bone = (235, 228, 210)
    d.rounded_rectangle([8, 4, 24, 18], 4, fill=bone, outline=INK, width=2)
    d.ellipse([11, 9, 15, 14], fill=INK)
    d.ellipse([17, 9, 21, 14], fill=INK)
    d.rectangle([13, 15, 19, 17], fill=INK)
    d.rectangle([10, 18, 22, 27], fill=bone, outline=INK, width=2)
    for y in (20, 23, 26):
        d.line([(11, y), (21, y)], fill=INK)
    save(im, "m_skel.png")


def dragon():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    col = (170, 70, 70)
    d.ellipse([7, 10, 25, 28], fill=col, outline=INK)                    # 身
    d.polygon([(24, 12), (30, 8), (29, 16), (25, 20)], fill=col, outline=INK)  # 头颈
    d.ellipse([24, 5, 31, 12], fill=col, outline=INK)                   # 头
    d.polygon([(25, 5), (27, 1), (29, 5)], fill=(250, 200, 90), outline=INK)   # 角
    d.polygon([(8, 12), (2, 4), (6, 14)], fill=(120, 40, 40), outline=INK)     # 翅膀
    d.ellipse([26, 7, 29, 10], fill=(255, 220, 80), outline=INK)         # 眼
    d.rectangle([12, 20, 20, 26], fill=(235, 180, 140))                  # 肚皮
    save(im, "m_boss.png")


def player():
    """小勇者：头盔+红缨+披风"""
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    skin = (255, 214, 180)
    # 披风
    d.polygon([(9, 14), (23, 14), (26, 29), (6, 29)], fill=(180, 60, 60), outline=INK)
    # 头
    d.ellipse([9, 5, 23, 18], fill=skin, outline=INK)
    # 头盔
    d.pieslice([8, 2, 24, 16], 180, 360, fill=(150, 160, 175), outline=INK)
    d.rectangle([8, 9, 24, 11], fill=(150, 160, 175), outline=INK)
    d.polygon([(15, 2), (17, -1), (19, 2)], fill=(220, 70, 70), outline=INK)  # 缨
    # 眼
    d.ellipse([12, 12, 14, 15], fill=INK)
    d.ellipse([18, 12, 20, 15], fill=INK)
    # 身体
    d.rectangle([11, 18, 21, 28], fill=(120, 140, 160), outline=INK)
    d.rectangle([13, 20, 19, 22], fill=(200, 210, 225))
    save(im, "player.png")


def flag():
    im = Image.new("RGBA", (T, T), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([8, 3, 11, 29], fill=(110, 74, 30), outline=INK)
    d.polygon([(11, 4), (28, 9), (11, 15)], fill=(255, 210, 80), outline=INK)
    save(im, "flag.png")


if __name__ == "__main__":
    floor((196, 176, 148), (170, 150, 122), "floor.png")            # 石色
    floor((238, 190, 196), (214, 160, 168), "floor1.png")          # 粉
    floor((176, 208, 232), (146, 182, 210), "floor2.png")          # 蓝
    floor((238, 206, 140), (210, 172, 104), "floor3.png")          # 金
    floor((186, 222, 160), (152, 192, 126), "floor4.png")          # 绿
    wall()
    door((248, 200, 70), "door_y.png")
    door((90, 160, 235), "door_b.png")
    door((235, 90, 90), "door_r.png")
    key((248, 200, 70), "key_y.png")
    key((90, 160, 235), "key_b.png")
    key((235, 90, 90), "key_r.png")
    gem((235, 90, 90), "gem_r.png")
    gem((90, 160, 235), "gem_b.png")
    stairs()
    potion(); sword(); shield(); flag()
    slime(); bat(); skeleton(); dragon(); player()
    print("done")
