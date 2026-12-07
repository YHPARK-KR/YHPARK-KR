// README 그림을 만든다. 색과 글꼴은 DESIGN.md 머리말에서 읽는다(Hallmark Console).
//   node build-figures.js  →  assets/pipeline-{light,dark}.svg, assets/results-{light,dark}.svg
const fs = require("fs");

const front = fs.readFileSync(__dirname + "/DESIGN.md", "utf8").split("---")[1];
const colors = Object.fromEntries([...front.matchAll(/^  ([a-z0-9-]+): "(#[0-9A-Fa-f]{6})"$/gm)].map((m) => [m[1], m[2]]));
const KEYS = ["primary", "accent", "ink", "ink-2", "muted", "rule", "rule-2", "paper", "paper-2", "paper-3"];
const pick = (prefix) =>
  Object.fromEntries(KEYS.map((k) => {
    const v = colors[prefix + k];
    if (!v) throw new Error(`DESIGN.md에 ${prefix + k} 색이 없다`);
    return [k.replace("-", ""), v];
  }));
const font = (role) => {
  const m = front.match(new RegExp(`  ${role}:\\n    fontFamily: "([^"]+)"`));
  if (!m) throw new Error(`DESIGN.md에 ${role} 글꼴이 없다`);
  return m[1];
};
const SANS = font("body-md"), MONO = font("measure-md");

const W = 830, PAD = 20;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const open = (h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-label="${esc(label)}" font-family="${esc(SANS)}" style="font-variant-numeric: tabular-nums">`;
const panel = (h, c) => `<rect x="0.5" y="0.5" width="${W - 1}" height="${h - 1}" rx="10" fill="${c.paper2}" stroke="${c.rule}"/>`;
const mono = (x, y, size, fill, s, extra = "") =>
  `<text x="${x}" y="${y}" font-family="${esc(MONO)}" font-size="${size}" font-weight="500" fill="${fill}"${extra}>${s}</text>`;

// 팀 프로젝트 처리 순서
const STEPS = ["심볼 검출", "텍스트 짝짓기", "배관 연결", "CAD 원본 추출"];
const DECISION = "팀 시스템의 기본 엔진으로 채택";
// 글자는 본문 글꼴, 잰 값은 고정폭(쿨)
const READING = [["검출 모델 ", 0], ["mAP50 0.986", 1], [", 재현율 ", 0], ["0.988", 1], ["(내부 검증셋 82타일)", 2]];
const READING_TEXT = READING.map((r) => r[0]).join("");
function pipeline(c) {
  const TOP = 52, CH = 76, H = TOP + CH + 64;
  const cw = (W - PAD * 2) / STEPS.length;
  const p = [open(H, `공정 도면 심볼 인식: ${STEPS.join(", ")} 순서로 처리. ${DECISION}. ${READING_TEXT}.`)];
  p.push(panel(H, c));
  p.push(`<text x="${PAD}" y="34" font-size="17" font-weight="500" fill="${c.ink}" letter-spacing="-0.17">공정 도면 심볼 인식</text>`);
  // 한 판을 네 칸으로 나눈다
  p.push(`<rect x="${PAD + 0.5}" y="${TOP + 0.5}" width="${W - PAD * 2 - 1}" height="${CH - 1}" rx="6" fill="${c.paper}" stroke="${c.rule}"/>`);
  STEPS.forEach((name, i) => {
    const x = PAD + i * cw;
    if (i > 0) p.push(`<line x1="${x + 0.5}" y1="${TOP + 1}" x2="${x + 0.5}" y2="${TOP + CH - 1}" stroke="${c.rule}"/>`);
    p.push(mono(x + 16, TOP + 28, 15, c.primary, String(i + 1)));
    p.push(`<text x="${x + 16}" y="${TOP + 56}" font-size="15" font-weight="500" fill="${c.ink2}">${name}</text>`);
    if (i < STEPS.length - 1) {
      const ax = x + cw - 26, ay = TOP + 51;
      p.push(`<path d="M${ax} ${ay}h12m-4 -4l4 4l-4 4" fill="none" stroke="${c.muted}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
  });
  const by = TOP + CH + 36;
  p.push(`<text x="${PAD}" y="${by}" font-size="14" font-weight="500" fill="${c.accent}">${DECISION}</text>`);
  const span = ([t, k]) => k === 1
    ? `<tspan font-family="${esc(MONO)}" font-weight="500" fill="${c.primary}">${t}</tspan>`
    : `<tspan fill="${c.muted}"${k === 2 ? ' dx="4" font-size="13"' : ""}>${t}</tspan>`;
  p.push(`<text x="${PAD + 216}" y="${by}" font-size="14">${READING.map(span).join("")}</text>`);
  p.push("</svg>");
  return p.join("\n") + "\n";
}

// 같은 조건에서 바꾸기 전과 후. full=막대 끝값(이 값이면 막대 최대 길이)
const GROUPS = [
  { title: "노트 검색", note: "같은 119개 질문, 노트 단위 R@10", note2: "벡터 단독 대 하이브리드", before: 78.2, after: 88.2, full: 100, fmt: (v) => v.toFixed(1) + "%" },
  { title: "개인정보 가림", note: "같은 22개 사례, 가려진 결과 기준 재현율", note2: "오탐률은 그대로", before: 0.875, after: 1.0, full: 1, fmt: (v) => v.toFixed(3) },
  { title: "관상네컷", note: "같은 사진 기준 평균 응답 시간", note2: "짧을수록 좋음", before: 80, after: 40, full: 80, fmt: (v) => v + "초" },
];
function results(c) {
  const STRIDE = 112, BAR_X = 330, BAR_MAX = W - PAD - BAR_X, BH = 8;
  const H = PAD + GROUPS.length * STRIDE + 4;
  const alt = "같은 조건에서 바꾸기 전과 후. " + GROUPS.map((g) => `${g.title} ${g.fmt(g.before)}에서 ${g.fmt(g.after)}`).join(", ") + ".";
  const p = [open(H, alt)];
  p.push(panel(H, c));
  GROUPS.forEach((g, i) => {
    const y0 = PAD + i * STRIDE;
    if (i > 0) p.push(`<line x1="${PAD}" y1="${y0 - 0.5}" x2="${W - PAD}" y2="${y0 - 0.5}" stroke="${c.rule}"/>`);
    p.push(`<text x="${PAD}" y="${y0 + 32}" font-size="17" font-weight="500" fill="${c.ink}" letter-spacing="-0.17">${g.title}</text>`);
    p.push(`<text x="${PAD}" y="${y0 + 54}" font-size="13" fill="${c.muted}">${g.note}</text>`);
    if (g.note2) p.push(`<text x="${PAD}" y="${y0 + 72}" font-size="13" fill="${c.muted}">${g.note2}</text>`);
    // 이전 값(줄 그음) → 바꾼 값
    p.push(`<text x="${BAR_X}" y="${y0 + 37}" font-family="${esc(MONO)}" font-weight="500">` +
      `<tspan font-size="15" fill="${c.muted}" text-decoration="line-through">${g.fmt(g.before)}</tspan>` +
      `<tspan font-size="15" fill="${c.muted}" dx="10">→</tspan>` +
      `<tspan font-size="24" fill="${c.primary}" dx="10">${g.fmt(g.after)}</tspan></text>`);
    [[g.before, c.rule2], [g.after, c.primary]].forEach(([v, fill], j) => {
      const w = (v / g.full) * BAR_MAX;
      p.push(`<rect x="${BAR_X}" y="${y0 + 56 + j * 14}" width="${w.toFixed(1)}" height="${BH}" rx="4" fill="${fill}"/>`);
    });
  });
  p.push("</svg>");
  return p.join("\n") + "\n";
}

// 맨 위 한 줄(사용자가 정한 문구 그대로)
const HEADLINE = "하네스 깎는 장인";
function header(c) {
  const H = 112;
  const p = [open(H, HEADLINE + "입니다.")];
  p.push(panel(H, c));
  p.push(`<text x="${PAD + 8}" y="70" font-size="36" font-weight="500" fill="${c.ink}" letter-spacing="-0.7">${HEADLINE}</text>`);
  p.push(`<rect x="${PAD + 8}" y="84" width="40" height="3" rx="1.5" fill="${c.accent}"/>`);
  p.push("</svg>");
  return p.join("\n") + "\n";
}

fs.mkdirSync(__dirname + "/assets", { recursive: true });
for (const [mode, prefix] of [["light", ""], ["dark", "dark-"]]) {
  const c = pick(prefix);
  fs.writeFileSync(`${__dirname}/assets/pipeline-${mode}.svg`, pipeline(c));
  fs.writeFileSync(`${__dirname}/assets/results-${mode}.svg`, results(c));
  fs.writeFileSync(`${__dirname}/assets/header-${mode}.svg`, header(c));
}
console.log("ok");
