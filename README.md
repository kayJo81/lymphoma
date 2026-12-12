# 림프종 정보 포털

림프종(혈액암) 정보를 한곳에 모은 정적 웹사이트입니다. 빌드 과정 없이 GitHub Pages로 배포됩니다.

| 메뉴 | 내용 | 데이터 |
|---|---|---|
| 질병 정보 | 증상, 진단, 루가노 병기·IPI, WHO 5판/ICC 기준 아형 16종, 치료, FDA 신약 허가 타임라인 | `assets/content.js` (직접 작성) |
| 뉴스·임상 | 신약·임상 뉴스(한/영), 모집 중인 임상시험(국내 기관 필터) | Google News RSS → `data/news.json`, ClinicalTrials.gov API (실시간, 실패 시 `data/trials.json`) |
| 최신 논문 | 아형·주제·기간별 PubMed 검색, 초록 펼쳐보기 | PubMed E-utilities (실시간, 실패 시 `data/papers.json`) |

## 구조

```
index.html               # 단일 페이지 (해시 라우팅: #info, #news, #papers)
assets/app.js            # 화면 로직, PubMed·ClinicalTrials.gov 호출
assets/content.js        # 아형 카드, 신약 타임라인 데이터
assets/style.css
data/*.json              # 자동 수집 스냅샷
scripts/fetch_data.py    # 뉴스·논문·임상 수집 (표준 라이브러리만 사용)
.github/workflows/update-data.yml  # 매일 06:17 KST 수집 후 Pages 배포
```

## 로컬 실행

```bash
python3 scripts/fetch_data.py   # 선택: 데이터 수집
python3 -m http.server 8000     # http://localhost:8000
```

## 배포

1. 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정
2. Actions 탭에서 `Update data & deploy`를 수동 실행(또는 push)

뉴스는 브라우저에서 직접 RSS를 읽을 수 없어(CORS) Actions가 매일 수집한 `data/news.json`을 표시합니다.

## 콘텐츠 수정

- 아형 추가·수정: `assets/content.js`의 `LYMPHOMA_TYPES`
- 신약 타임라인: `assets/content.js`의 `DRUG_TIMELINE`
- 뉴스 검색어: `scripts/fetch_data.py`의 `NEWS_QUERIES`

> 이 사이트의 정보는 교육 목적이며 의학적 진단이나 치료를 대신하지 않습니다.

## 일본어 학습 사이트 (`japanese/`)

같은 저장소에 함께 배포되는 독립 페이지입니다 (`<Pages 주소>/japanese/`). 빌드 없이 정적 파일만 사용합니다.

- **문자**: 히라가나·가타카나 표(청음·탁음·요음), 보고/듣고 맞히기 퀴즈, 익힘 표시
- **한자**: JLPT N5 기초 한자 101자 — 한국 훈음(날 일)·음독·훈독·획수·예시 단어, 단어 읽기·훈음 맞히기 퀴즈, 획순 애니메이션·한 획씩 보기·따라 쓰기
- **동사**: 1·2·3그룹 판별법, 예외 1그룹, て형 음편, 활용 규칙표, 동사별 7가지 활용표(자동 생성), 그룹·활용 퀴즈
- **단어**: 주제별 98개 단어 — 목록, 플래시카드, 뜻 맞히기 퀴즈
- **회화**: 상황별 대화 7편 — 전체 듣기, 롤플레이(내 대사 고르기·직접 말하기 채점)
- **듣기**: 길 안내·역 안내방송·표 사는 법·호텔·약 복용 5편 — 들린 단어 찾기, 어구 순서 배열, 내용 확인 문제, 스크립트
- **문법**: 기초 문형 10가지와 예문
- 음성은 브라우저 내장 TTS(ja-JP), 말하기 채점은 Web Speech API 사용. 학습 기록은 localStorage에 저장
- 획순 데이터: `japanese/strokes.js` — [KanjiVG](https://kanjivg.tagaini.net) (Copyright © 2009-2011 Ulrich Apel)의 획 경로를 추출한 것으로 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)을 따름
- 한자·동사 데이터: `japanese/study.js` (동사는 표기·읽기·그룹만 넣으면 활용형이 자동 생성됨)
- 콘텐츠 수정: `japanese/data.js` (듣기는 `LISTENING`: `w` 어구 조각을 이으면 문장과 같아야 함. 읽기 `r`에서 조사 は/へ는 `_は`, `_へ`로 표기하면 로마자가 wa/e로 변환됨)

## 주제별 영어 독해 사이트 (`english/`)

역사·철학·문학·생명공학·물리학·기계공학·의학·자연과학 8개 주제의 영어 지문(현재 16편)을 읽는 독립 페이지입니다 (`<Pages 주소>/english/`). 빌드 없이 정적 파일만 사용합니다.

- 기능: 주제·난이도·검색, 단어 클릭 뜻풀이, 음성 듣기(브라우저 TTS), 한국어 요약, 이해도 문제, 내 단어장(암기 모드), 진행 상황 저장(localStorage)
- 지문 추가: `english/data.js`의 `PASSAGES`에 객체를 추가 (`vocab[].f`는 본문에 실제로 나오는 표현이어야 강조됨)
