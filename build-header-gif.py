# 맨 위 「하네스 깎는 장인」 GIF를 만든다. 색은 DESIGN.md 머리말에서 읽는다.
#   python3 build-header-gif.py  →  assets/header-{light,dark}.gif
# Rust가 아니라 Python인 이유: 프레임 합성과 GIF 인코딩을 Pillow에 기대는 일회성 생성기라서(볼트 규칙의 예외).
import math, random, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent
front = (ROOT / "DESIGN.md").read_text().split("---")[1]
COLORS = dict(re.findall(r'^  ([a-z0-9-]+): "(#[0-9A-Fa-f]{6})"$', front, re.M))
FONT = "/System/Library/Fonts/AppleSDGothicNeo.ttc"  # 빌드 머신(맥) 한글 글꼴. 결과는 그림이라 보는 쪽 글꼴과 무관하다

S = 2                      # 2배로 그려 선명하게
W, H = 830 * S, 112 * S
TEXT = "하네스 깎는 장인"
TX, TY = 28 * S, 30 * S    # 글자 왼쪽 위
FPS_MS = 40


def hx(c):
    return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def build(prefix, out):
    c = {k: hx(COLORS[prefix + k]) for k in ["paper-2", "rule", "ink", "accent", "muted", "paper"]}
    font = ImageFont.truetype(FONT, 36 * S, index=2)  # Medium(DESIGN.md 제목 500)
    # 글자 한 장
    txt = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(txt).text((TX, TY), TEXT, font=font, fill=c["ink"])
    x0, _, x1, _ = ImageDraw.Draw(txt).textbbox((TX, TY), TEXT, font=font)
    base_y = TY + 46 * S   # 대패 바닥(글자 줄 아래 끝)

    def panel():
        im = Image.new("RGB", (W, H), c["paper-2"])
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([1, 1, W - 2, H - 2], radius=10 * S, outline=c["rule"], width=S)
        return im, d

    def plane(d, x):
        # 대패: 몸통, 손잡이, 앞쪽 날(앰버)
        bw = 78 * S
        top = TY - 2 * S                 # 글자 줄 전체를 덮는 높이
        d.rounded_rectangle([x - bw, top, x, base_y], radius=6 * S, fill=c["ink"])
        d.rounded_rectangle([x - bw + 16 * S, top - 14 * S, x - bw + 38 * S, top + 4 * S], radius=8 * S, fill=c["ink"])
        d.line([x - 8 * S, top + 6 * S, x - 2 * S, base_y - 2 * S], fill=c["accent"], width=3 * S)

    random.seed(7)
    chips = []   # [x, y, vx, vy, angle, life]
    frames = []
    start, end = x0 - 4 * S, W + 90 * S
    run = 46
    for i in range(run):
        t = i / (run - 1)
        e = t * t * (3 - 2 * t)          # 처음과 끝을 부드럽게
        px = start + (end - start) * e
        im, d = panel()
        # 대패가 지나간 곳까지만 글자를 드러낸다
        reveal = Image.new("L", (W, H), 0)
        ImageDraw.Draw(reveal).rectangle([0, 0, max(0, int(px) - 78 * S), H], fill=255)
        im.paste(txt, (0, 0), Image.composite(txt.split()[3], Image.new("L", (W, H), 0), reveal))
        # 대팻밥
        if x0 + 70 * S < px < x1 + 80 * S:
            for _ in range(2):
                chips.append([px - 10 * S, TY - 4 * S, random.uniform(-3.5, -0.8) * S, random.uniform(-4.5, -2) * S,
                              random.uniform(0, 360), 0])
        alive = []
        for ch in chips:
            ch[0] += ch[2]; ch[1] += ch[3]; ch[3] += 0.45 * S; ch[4] += 25; ch[5] += 1
            if ch[5] < 18 and ch[1] < H - 6 * S:
                fade = ch[5] / 18
                r = 7 * S
                d.arc([ch[0] - r, ch[1] - r, ch[0] + r, ch[1] + r], ch[4], ch[4] + 220,
                      fill=mix(c["accent"], c["paper-2"], fade * 0.8), width=2 * S)
                alive.append(ch)
        chips = alive
        if px < W + 70 * S:
            plane(d, int(px))
        frames.append((im, FPS_MS))
    # 밑줄이 그어진다
    for i in range(10):
        im, d = panel()
        im.paste(txt, (0, 0), txt)
        w = 40 * S * (i + 1) / 10
        d.rounded_rectangle([TX, TY + 54 * S, TX + w, TY + 57 * S], radius=2 * S, fill=c["accent"])
        frames.append((im, FPS_MS))
    # 머무른다
    frames[-1] = (frames[-1][0], 2600)
    # 빠르게 지우고 다시
    last = frames[-1][0]
    blank, _ = panel()
    for k in (0.35, 0.7):
        frames.append((Image.blend(last, blank, k), 60))
    frames.append((blank, 200))

    small = [f.resize((W // S, H // S), Image.LANCZOS) for f, _ in frames]  # README 폭 830으로 줄여 용량을 낮춘다
    pal = [f.convert("P", palette=Image.ADAPTIVE, colors=64) for f in small]
    pal[0].save(out, save_all=True, append_images=pal[1:], duration=[ms for _, ms in frames], loop=0,
                optimize=True, disposal=1)


for mode, prefix in [("light", ""), ("dark", "dark-")]:
    build(prefix, ROOT / f"assets/header-{mode}.gif")
print("ok")
