---
version: alpha
name: Console Readings
description: Hallmark 테마 Console을 깃허브 프로필 README 그림에 옮긴 디자인 기준. README 그림은 build-figures.js가 이 값을 읽어 만든다.
colors:
  primary: "#116BB5"
  accent: "#A15C00"
  ink: "#101418"
  ink-2: "#2E3339"
  muted: "#555C63"
  rule: "#D4D8DD"
  rule-2: "#ACB2B9"
  paper: "#F9FAFC"
  paper-2: "#EFF2F5"
  paper-3: "#E7EAED"
  dark-primary: "#6EBCFC"
  dark-accent: "#F7B83D"
  dark-ink: "#ECEFF2"
  dark-ink-2: "#C3C8CC"
  dark-muted: "#9DA2A8"
  dark-rule: "#2D3135"
  dark-rule-2: "#484E54"
  dark-paper: "#0D1013"
  dark-paper-2: "#15191C"
  dark-paper-3: "#06080B"
typography:
  headline-md:
    fontFamily: "'Apple SD Gothic Neo', Pretendard, 'Malgun Gothic', 'Noto Sans KR', system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-md:
    fontFamily: "'Apple SD Gothic Neo', Pretendard, 'Malgun Gothic', 'Noto Sans KR', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-sm:
    fontFamily: "'Apple SD Gothic Neo', Pretendard, 'Malgun Gothic', 'Noto Sans KR', system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  measure-md:
    fontFamily: "'SF Mono', ui-monospace, Menlo, Consolas, 'Liberation Mono', monospace"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.4
  measure-lg:
    fontFamily: "'SF Mono', ui-monospace, Menlo, Consolas, 'Liberation Mono', monospace"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.1
rounded:
  sm: 4px
  md: 6px
  lg: 10px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 20px
  xl: 28px
components:
  panel:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  reading:
    textColor: "{colors.primary}"
    typography: "{typography.measure-lg}"
  decision:
    textColor: "{colors.accent}"
    typography: "{typography.label-sm}"
  bar-before:
    backgroundColor: "{colors.rule-2}"
    rounded: "{rounded.sm}"
  bar-after:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.sm}"
---

# Console Readings

hallmark: console (light=paper 계열 직접 파생, dark=graphite), deal 1/3, seed `github-profile-readme-industrial-automation-turned-ai-ebe0·bb4fc7f1·2026-12-07·r0`

## Overview

깃허브 프로필 README(YHPARK-KR/YHPARK-KR)에 들어가는 그림에 쓴다. 읽는 사람은 채용 담당자와 개발자이고 1분 안에 훑는다. README 첫 문장이 「맡긴 결과가 맞는지 무엇으로 확인할지」이므로, 그림도 계측기 기록처럼 보이게 한다. 값과 단위가 먼저 보이고, 바꾼 값 옆에 이전 값이 남고, 사람이 내린 결정과 기계가 잰 값이 색으로 갈린다.

테마 선택(2026-12-07): Hallmark `deal`이 modern-minimal에서 Console·Blueprint·Vantage를 냈다.

- **Console을 골랐다.** 이 테마의 Range 「Readings(바뀐 값 위에 이전 값을 남김)」와 「사람=앰버, 계측=쿨 블루」 두 의미가 README의 전·후 수치와 「채택은 내가 정했다」는 문장에 그대로 맞는다. 고정폭 글꼴은 숫자에만 쓰므로 한글 본문과 충돌하지 않는다.
- Blueprint는 도면 인식 프로젝트와 소재가 맞지만 대문자 제도 글꼴이 목소리의 중심이라 한글에서는 그 맛이 사라지고, 파란 종이를 칠한 그림이 깃허브 라이트 화면에서 무겁다.
- Vantage는 검은 바탕+라임 하나라 디자인 정본의 AI 수렴 모습 ②에 걸려 버렸다.

옮기면서 바꾼 것:

- 이전 판(Stitch 「Precision Metric Panel」, 코발트 하나)은 `docs/stitch/`에 기록으로 남기고 기준에서 뺐다.
- Console은 다크(graphite)가 기본이다. 깃허브 라이트 화면용은 테마의 `paper` 색 방향(밝은 바탕, 앰버 54%, 쿨 52%)을 따르되 바탕 색상각을 85에서 250으로 돌려 미색 바탕(AI 수렴 ①)을 피하고, 나머지 단계(paper-2·rule·muted)는 graphite의 명도 간격을 뒤집어 만들었다. 대비는 모두 4.5:1 이상이다(라이트 앰버 4.62∼4.97, 쿨 4.93∼5.30, muted 6.03 이상).
- 깃허브 README의 SVG는 `<img>`로 열려 웹 글꼴을 불러오지 못한다. Host Grotesk·Atkinson Hyperlegible Mono 대신 한글 시스템 글꼴과 시스템 고정폭 글꼴로 내려간다.
- 테마의 ok/bad(초록·빨강)는 diff용인데 README 그림에는 diff가 없으므로 쓰지 않는다.

## Colors

- **쿨 블루(`primary`)=계측기가 잰 값.** 바꾼 뒤 수치, 그 막대, 단계 번호. Console의 `--color-cool`.
- **앰버(`accent`)=사람.** 「팀 시스템의 기본 엔진으로 채택」처럼 사람이 정한 결론 한 줄에만 쓴다. 그림 하나에 한 번.
- **이전 값:** 막대는 `rule-2`, 글자는 `muted`에 가운데 줄을 긋는다.
- **글자:** 제목 `ink`, 설명 `muted`, 단계 이름 `ink-2`.
- **바탕:** 판 `paper-2`, 판 안 칸 `paper`, 칸 사이 1px `rule`. 다크는 `dark-*`가 같은 역할이다.
- 세 번째 신호색, 그라디언트, 광채는 쓰지 않는다.

## Typography

- 제목 17px/500. 굵기 700은 쓰지 않는다.
- 설명·꼬리표 13∼14px. 문장형 대소문자, 자간 없음.
- 잰 값(수치+단위, 단계 번호)만 고정폭. 큰 값 24px/500, 단계 번호·작은 값 15px. 숫자는 `tabular-nums`.

## Layout

- 그림 폭 830px(깃허브 README 본문 폭), README에서는 `width="100%"`.
- 판 안쪽 여백 20px. 서로 붙은 칸은 한 판을 1px 선으로 나눈 것이고 칸마다 테두리를 따로 두르지 않는다.
- 맨 위: `build-header.py`가 만드는 배너 PNG 두 장(라이트 바탕 `paper-2` #EFF2F5·글자 `ink`, 다크 바탕 `dark-paper-2` #15191C·글자 `dark-ink`, 보조 줄은 `muted`/`dark-muted`). 오른쪽 그림은 한복 차림 노인이 작은 로봇에게 채울 나무 하네스를 깎는 일러스트(`assets/src/elder.png`, Codex `image_gen`으로 생성, 글자 없음). 글자는 그림에 그리지 않고 코드로 얹는다. 글꼴은 눈누에 「배민 주아체」로 올라 있는 Jua(우아한형제들, SIL OFL 1.1, 원본과 라이선스 `assets/src/`)이며 배너에만 쓴다(2026-12-07 사용자 지시 「하네스 깎는 노인 귀엽게 이미지 만들어서 넣고 폰트도 눈누보고」). 이전의 GIF와 capsule-render·타이핑 배너는 뺐다.
- 처리 순서: 한 판을 네 칸으로 나누고 칸마다 단계 번호(쿨, 고정폭)와 이름. 아래 줄에 사람이 정한 결론(앰버)과 잰 값(쿨).
- 전·후: 묶음마다 왼쪽에 제목과 조건 두 줄, 오른쪽에 이전 값(줄 그음)→바꾼 값(큰 고정폭)을 적고 그 아래 두 막대. 범례·격자선 없음.

## Elevation & Depth

그림자·광채·흐림 없음. 깊이는 바탕 세 단계(paper-3, paper, paper-2)와 1px 선으로만 나눈다.

## Shapes

판 10px, 막대 4px. 알약 모양·원형 배지 없음.

## Components

- 기반 라이브러리 없음(정적 SVG). `build-figures.js`가 이 파일 머리말의 색을 읽어 라이트·다크 SVG를 만든다. 값은 손으로 SVG에 옮기지 않는다.
- 움직이는 그림은 없다. 모든 그림이 Console 원칙대로 멈춰 있다.

## Do's and Don'ts

- Do: 수치는 원문 그대로, 단위와 조건을 같이 적고 그림 `alt`에도 같은 숫자를 적는다.
- Do: 앰버는 사람의 결정, 쿨은 잰 값. 의미를 바꾸지 않는다.
- Don't: 제목 위 꼬리표(키커), 이모지, 가운데점(`·`) 구분자, 대문자 꼬리표.
- Don't: 고정폭 글꼴을 제목·꼬리표에 쓰기.
- Don't: 그림자 있는 떠 있는 카드, 카드 안 카드, 색 왼쪽 띠.
- Don't: 이름·아이디를 그림 글자로 넣기.
