<img src="https://capsule-render.vercel.app/api?type=soft&color=15191C&height=150&section=header&text=%ED%95%98%EB%84%A4%EC%8A%A4%20%EA%B9%8E%EB%8A%94%20%EC%9E%A5%EC%9D%B8&fontSize=46&fontColor=ECEFF2&fontAlignY=50&animation=fadeIn" width="100%" alt="하네스 깎는 장인">

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Noto+Sans+KR&weight=500&size=20&pause=1400&color=6EBCFC&center=true&vCenter=true&width=620&height=40&lines=%EB%85%B8%ED%8A%B8%20%EA%B2%80%EC%83%89%20R%4010%2078.2%25%20%E2%86%92%2088.2%25%3B%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%20%EA%B0%80%EB%A6%BC%20%EC%9E%AC%ED%98%84%EC%9C%A8%200.875%20%E2%86%92%201.000%3B%EB%8F%84%EB%A9%B4%20%EC%8B%AC%EB%B3%BC%20%EA%B2%80%EC%B6%9C%20mAP50%200.986">
    <img src="https://readme-typing-svg.demolab.com?font=Noto+Sans+KR&weight=500&size=20&pause=1400&color=116BB5&center=true&vCenter=true&width=620&height=40&lines=%EB%85%B8%ED%8A%B8%20%EA%B2%80%EC%83%89%20R%4010%2078.2%25%20%E2%86%92%2088.2%25%3B%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%20%EA%B0%80%EB%A6%BC%20%EC%9E%AC%ED%98%84%EC%9C%A8%200.875%20%E2%86%92%201.000%3B%EB%8F%84%EB%A9%B4%20%EC%8B%AC%EB%B3%BC%20%EA%B2%80%EC%B6%9C%20mAP50%200.986" alt="노트 검색 R@10 78.2%에서 88.2%, 개인정보 가림 재현율 0.875에서 1.000, 도면 심볼 검출 mAP50 0.986">
  </picture>
</p>

## 혼자 깎아 쓰는 하네스

AI 에이전트가 일하는 틀을 직접 만들어 씁니다. 검색, 개인정보 가림, 작업 위임, 수집, 감시가 여기에 들어갑니다.

| 하네스 | 확인한 것 |
| :--- | :--- |
| **작업 위임**<br>Claude Code가 구현을 다른 모델에 맡깁니다 | 맡길 때 검사 명령을 함께 주고, 그 명령을 통과한 결과만 받습니다 |
| **노트 검색**<br>관련 노트와 출처를 MCP로 에이전트에 넘깁니다 | 같은 119개 질문에서 노트 단위 R@10이 벡터 검색 단독 78.2%, BM25를 더한 하이브리드 88.2%로 나와 하이브리드를 기본값으로 채택했습니다 |
| **개인정보 가림**<br>외부 AI로 보내기 전에 이름, 기관, 주소를 로컬 모델로 가립니다 | 같은 22개 사례에서 실제로 가려진 결과 기준 재현율이 0.875에서 1.000이 됐고, 오탐률은 그대로였습니다 |
| **채용공고 수집**<br>39개 경로에서 공고를 모읍니다 | 수집에 실패한 경로를 따로 표시합니다. 건수만 보면 정상처럼 보이던 부분 실패가 여기서 드러납니다 |
| **24시간 개인 서버**<br>정기 작업 31개를 돌리고 결과는 디스코드로 받습니다 | 두 번 연속 확인된 장애만 알립니다 |
| **논문 재현 실험**<br>12.7B 모델의 어텐션 구조를 약 350만 파라미터로 다시 구현해 12번 학습했습니다 | 차이가 시드 편차보다 작았습니다. 이 규모에서는 두 구조를 구분할 수 없다고 보고했습니다 |

### 같은 조건에서 바꾸기 전과 후

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/results-dark.svg">
  <img src="assets/results-light.svg" width="100%" alt="같은 조건에서 바꾸기 전과 후. 노트 검색 R@10 벡터 단독 78.2%에서 하이브리드 88.2%, 개인정보 가림 재현율 0.875에서 1.000(오탐률 그대로), 관상네컷 평균 응답 80초에서 40초.">
</picture>

<details>
<summary><b>막혔던 지점들</b></summary>
<br>

- 도면 인식 모델 네 종을 같은 조건으로 돌려도 차이가 2%p 안이었습니다. 모델보다 데이터 문제로 보고 라벨 점검과 데이터 보강에 시간을 돌렸습니다.
- 개인정보 가림에서 모델은 기관명을 제대로 찾았습니다. 그런데 괄호가 붙었다는 이유로 후처리 필터가 그 이름을 버리고 있었습니다. 그 뒤로는 모델 점수와 실제로 밖에 나가는 결과를 따로 셉니다.
- 논문 재현 실험은 500스텝에서 멈추거나 시드 하나만 봤다면 결론이 달라졌을 것입니다. 우위가 나오지 않은 결과를 그대로 남겼습니다.

</details>

## 팀 프로젝트

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/pipeline-dark.svg">
  <img src="assets/pipeline-light.svg" width="100%" alt="공정 도면 심볼 인식: 심볼 검출, 텍스트 짝짓기, 배관 연결, CAD 원본 추출 순서로 처리. 팀 시스템의 기본 엔진으로 채택. 검출 모델 mAP50 0.986, 재현율 0.988(내부 검증셋 82타일).">
</picture>

| 프로젝트 | 맡은 일 | 결과 |
| :--- | :--- | :--- |
| **공정 도면 심볼 인식**<br>SEMES 기업연계, 2026.04∼05 | AI 파이프라인 전체<br>심볼 검출, 텍스트 짝짓기, 배관 연결, CAD 원본 추출 | 팀 시스템의 기본 엔진으로 채택<br>검출 모델 mAP50 0.986, 재현율 0.988(내부 검증셋 82타일) |
| **EyeSpeak**<br>루게릭병 환자 시선 의사소통, 2026.02∼03 | AI 전부<br>시선 추적, 메시지 추천, 음성 합성, 모델 학습 | 30fps 실시간 시선 입력<br>특화 프로젝트 우수상(반 1등) |
| **관상네컷**<br>얼굴 인식 분석 서비스, 2026.01∼02 | 팀장, React 화면, AI 전체 | 같은 사진 기준 평균 응답 80초에서 40초로(병렬 요청과 프롬프트 개선)<br>공통 프로젝트 우수상 3등 |
| **AI 직무능력 나침반**<br>교육기관 검색과 커리어 상담, 2024.06∼08 | React 화면, 후기 감성분석 추천, PDF 기반 RAG 상담 | 제3회 고용노동 공공데이터 활용 공모전 장려상 |

## 직접 열어 볼 수 있는 것

<table>
<tr>
<td width="50%" valign="top">
<a href="https://yhpark-kr.github.io/olpark-guide/"><img src="assets/olpark.png" alt="올팍 길잡이 첫 화면: 질문 입력창과 주차 예보"></a>
<h3>올팍 길잡이</h3>
올림픽공원에 가기 전에 묻는 질문에 한국체육산업개발 FAQ 원문을 붙여 답합니다. 2024년 7월 입출차 기록 215,528건으로 요일과 시각별 주차 혼잡을 예보합니다. 서버 없이 브라우저에서 돌아갑니다.
<br><br>
<a href="https://yhpark-kr.github.io/olpark-guide/"><b>바로 열기</b></a>&nbsp;&nbsp;&nbsp;<a href="https://github.com/YHPARK-KR/olpark-guide">코드</a>
</td>
<td width="50%" valign="top">
<a href="https://yhpark-kr.github.io/jobdash/"><img src="assets/jobdash.png" alt="Jobdash 오늘 탭: 다가오는 일정과 서류를 넘은 지원"></a>
<h3>Jobdash</h3>
지원 기록 CSV를 넣으면 이번 주에 챙길 일과 지원 유형별 서류 통과율이 한 화면에 나옵니다. 데이터는 브라우저 밖으로 나가지 않습니다. 화면의 회사와 숫자는 지어낸 예시입니다.
<br><br>
<a href="https://yhpark-kr.github.io/jobdash/"><b>바로 열기</b></a>&nbsp;&nbsp;&nbsp;<a href="https://github.com/YHPARK-KR/jobdash">코드</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/YHPARK-KR/jeju-harvest-agent"><img src="assets/jeju.png" alt="밭에서 묻는 시세 비서: 당근 조금 기다리면 값 오를까? 질문에 대한 답"></a>
<h3>밭에서 묻는 시세 비서</h3>
출하 시기를 일상어로 물으면 AI Agent가 제주데이터허브 시세를 붙여 답합니다. 전망이 나와 있는 품목은 가격 전망도 함께 보여 줍니다. 2026 제주 AI·빅데이터 활용 AI Agent 개발 챌린지 출품작입니다.
<br><br>
<a href="https://github.com/YHPARK-KR/jeju-harvest-agent#시연"><b>시연 영상</b></a>&nbsp;&nbsp;&nbsp;<a href="https://github.com/YHPARK-KR/jeju-harvest-agent">코드</a>
</td>
<td width="50%" valign="top">
<a href="https://github.com/YHPARK-KR/fitcast"><img src="assets/fitcast.png" alt="핏캐스트: 주행 중 부담이 커져 브리핑을 잠시 멈춘 화면"></a>
<h3>핏캐스트</h3>
차량용 AI 음성 브리핑입니다. 도착 시각에 맞춰 끝나고 운전이 바빠지면 스스로 멈춥니다. Pleos Connect 공모전 출품작 시제품입니다. 에뮬레이터에서만 돌려 봤습니다.
<br><br>
<a href="https://github.com/YHPARK-KR/fitcast"><b>코드와 APK</b></a>
</td>
</tr>
</table>

**[rustdock](https://github.com/YHPARK-KR/rustdock)** 여러 모니터를 쓰는 맥에서 Dock을 고른 화면에만 두는 작은 Rust CLI입니다.

## 다뤄 본 기술

| 분야 | 기술 |
| :--- | :--- |
| 언어 | Python, Rust |
| 모델과 데이터 | PyTorch, YOLO, MediaPipe, 로컬 언어모델(Ollama, MLX), ChromaDB와 BM25 |
| 에이전트 | MCP, Claude Code, Codex |
| 서비스 | React, Vue, Django |
| 운영 | Ubuntu와 systemd, AWS EC2 |

<sub>저장소는 대부분 비공개입니다. 개인 도구의 코드는 AI 코딩 도구의 도움을 받았습니다. 무엇을 만들지와 어떻게 평가해 무엇을 채택할지는 제가 정했습니다.</sub>
