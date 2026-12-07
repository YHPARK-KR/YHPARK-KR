# 맨 위 배너를 만든다: 일러스트(assets/src/elder.png, Codex image_gen) + 글꼴 Jua(OFL, 눈누 「배민 주아체」).
# 색은 DESIGN.md 값. 라이트·다크 두 장.
from PIL import Image, ImageDraw, ImageFont
import os
D = os.path.dirname(os.path.abspath(__file__))
S = 2
W, H = 880 * S, 300 * S
TITLE = "하네스 깎는 장인"
SUB = "AI 에이전트가 일하는 틀을 직접 만들어 씁니다"
THEMES = {
    "light": dict(card="#EFF2F5", ink="#101418", muted="#555C63", rule="#D4D8DD"),
    "dark":  dict(card="#15191C", ink="#ECEFF2", muted="#9DA2A8", rule="#2D3135"),
}
art = Image.open(f"{D}/assets/src/elder.png").convert("RGBA")
art = art.crop(art.getbbox())
ah = int(H * 0.86); art = art.resize((int(art.width * ah / art.height), ah), Image.LANCZOS)
title_f = ImageFont.truetype(f"{D}/assets/src/Jua-Regular.ttf", 60 * S)
sub_f = ImageFont.truetype(f"{D}/assets/src/Jua-Regular.ttf", 21 * S)
for name, t in THEMES.items():
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, W - 1, H - 1), radius=20 * S, fill=255)
    card = Image.new("RGBA", (W, H), t["card"]); im.paste(card, (0, 0), mask)
    dr = ImageDraw.Draw(im)
    x = 56 * S
    tb = dr.textbbox((0, 0), TITLE, font=title_f); th = tb[3] - tb[1]
    sb = dr.textbbox((0, 0), SUB, font=sub_f); sh = sb[3] - sb[1]
    gap = 22 * S
    y = (H - (th + gap + sh)) // 2
    dr.text((x, y - tb[1]), TITLE, font=title_f, fill=t["ink"])
    dr.text((x + 3 * S, y + th + gap - sb[1]), SUB, font=sub_f, fill=t["muted"])
    im.alpha_composite(art, (W - art.width - 36 * S, H - art.height - 14 * S))
    im.save(f"{D}/assets/header-{name}.png", optimize=True)
    print(name, im.size, os.path.getsize(f"{D}/assets/header-{name}.png"))
