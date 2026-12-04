# GAMMA SQUEEZE TRACKER — 상세 대시보드 설계 v0.1
- GPT A / 2026-12-04 KST / DRAFT, 구현 전
- 기준 HEAD 45612fa0924a11a1fdb15727f1f83ca7116942c7; 동결 기준 807b66d5d41ad41225a47e9e5ded59cc8e597ece
- 기존 대화 내 레이더 UI의 표·점수 막대·검색/필터·선택 상세·팀 진행 상태·감사 이력을 계승. 원본 소스/실제 화면 파일은 이번 조회에서 확보되지 않아 시각의 픽셀 단위 동일성은 보장하지 않음.
- 고정 UI / 로컬 데이터만 업데이트 / 추가 비용 0. 점수는 확률·예상수익·매수 권유 아님. 연구 상태.

## 1. 화면 구성과 시각 규칙
데스크톱 1440px 기준 12-column, 좌측 8~9열 목록 + 우측 3~4열 상세; 1024px 이하 상세 drawer, 모바일은 가로 스크롤 표 또는 선택 카드. 헤더와 표 열 제목 sticky. 중립 다크/라이트 테마, 고대비 텍스트, 점수 막대 청록/파랑, 경고 호박색, 오류/hold 붉은색, 미확인 회색. 색만으로 의미 구분 금지. 녹색/적색은 방향/오류를 의미할 뿐 매수·매도 지시 아님. 0은 숫자, null은 — 및 사유; 작은 표본·가정은 항상 표시. 키보드로 행 선택, 표 정렬 및 탭 전환 가능.

    GAMMA SQUEEZE TRACKER    [연구 / EOD / 지연 / 장중] [회차▼] [파일 가져오기]
    기준 SHA / score v / universe v    기준 ET·KST / 게시시각 / 마지막 정상 데이터
    [연구 목록 102 / 102] [브로커 독립확인 미완료] [스캔 완료 —] [잠정 경보 —] [검증 —] [계약 적격 —]
    A 배정 x/y | B 배정 x/y | teemshn 감사 x/y | 데이터 충족률 | 오류 및 지연
    [감마 신호] [옵션 활동 관찰] [계약 평가] [연구 전용] [감사/보류] [성과]
    검색 | 산업 | A/B | 진행 단계 | 방향 근거 | 데이터 신선도 | 감사 | 만기 | 리셋
    티커 │ P 잠재력 │ I 점화 │ 신호 S │ 단계 │ 방향 근거 │ 계약 T │ 감사 │ 시각
    ...  │   —      │   —    │   —    │ 미확인 │ unknown   │ —     │ —    │ —
    하단: 표시/전체 목록 수, 연구 범위, null 사유, 제외 수. 102는 사용자 제공 mPOP 연구 스냅샷 분모

최신 main e8e7a4b00531e3ddc78a0c7129e928c45da2508a에서 사용자 제공 mPOP 102종목 연구 목록 확보(102행, 102 unique). 이는 독립적으로 확인된 브로커 전체 총건수 또는 실제 스캔 완료 수가 아니다. 연구 목록 대비 스캔율과 공식 적격 여부를 분리하며 연구 정렬은 승인 모델/데이터 전에는 원수치/티커만. 실제 거래 순위는 rank_eligible=false로 차단. RGTI/SMR은 현재 연구 목록에도 포함, QUBT/ACHR은 목록에 없어 스트레스 전용; 같은 종목을 이중 집계하지 않고 cohort 태그로 연결한다. 샘플 화면은 demo watermark와 가상 ticker만 사용.

## 2. 목록과 정렬/경보
| 화면 | 표시와 정렬 규칙 |
|---|---|
| 감마 신호 | P/I/신호 S, 조건부 증폭 범위, 방향 증거, 단계, 최초 감지, cutoff, 신선도·coverage·audit. 검증/잠정 순위 분리. 전체 목록·비교 가능 모델 없으면 순위 미표시 |
| 옵션 활동 관찰 | OI·volume 및 현물 이상 등 관측 가능 원수치/변화; Greeks/참조 이력 부족 시 감마 점수처럼 표현하지 않음 |
| 계약 평가 | 한 행 한 계약: 티커, C/P, 만기 ET, strike, DTE, bid/ask, IV, delta, 거래 상태, T, 최대 프리미엄 손실, 비용, 호가시각; 적격 검증 계약만 정식 순위 |
| 연구 전용 | broker unknown, user-supplied research/partial universe, stress/control cohort. 정식 순위/거래 신호와 분리 |
| 감사/보류 | 원인 severity, 영향 종목/계약, 변경 revision, pending/held, 증거/재시험 링크 |
| 성과 | 검증 전 '미측정'; 가격 대리 라벨 및 계약 호가 성과 분리 |

기본 필터는 감마 신호와 감사 상태를 숨기지 않음. 사용자가 선택한 탭·필터·정렬·회차를 URL 또는 local preference에 보존(민감정보 제외). 정렬은 동일 mode, score_version, normalization_ref, cohort, cutoff, eligible scope 내에서만. null은 항상 마지막; 동점 ticker/contract_id 오름차순으로 결정적 정렬. 부분/다른 모델 점수의 통합 랭킹 금지. 종목 T 요약은 사전 선택 정책 내 평가 가능한 계약의 대표값 및 계약 ID/개수 표기, 전체 계약 최고점 사후 선택 금지. T와 P/S는 합산하지 않는다.

Alert 카드: alert_id, 종목, 종류, first_detected/available/published, 해당 단계·방향 근거, 데이터 지연, 감사 상태, revision, hold 사유. 점수 기반 경보가 미승인일 때 실시간 알림 없음. 동일 사건/회차 중복 제거. 임계치, 단계 전이, 추격 규칙은 설정 파일에서 버전 관리; UI가 정의하지 않음.

## 3. 클릭한 종목 상세 (7개 탭)
| 탭 | 세부 UI | 입력 없음/실패 |
|---|---|---|
| 종합 | 가격과 시간, P/I/S와 단계(축적/점화/조건부 증폭/과열/해소/미확인), 경보 타임라인, 1·3·5·10·20세션 변화, market regime(VIX 등), 위험·근거 카드 | 각 값 null, 모델 미승인/이력 부족 표시; unknown 방향은 실제 증폭으로 표현 금지 |
| 옵션/감마 | 만기 구간 0–4/5–12/13–30 달력일 및 원시 만기 필터; 행사가별 call/put OI, volume, unsigned GEX 막대, spot 수직선; OI/계약 커버리지; ±1/3/5/10% 조건부 H shares·H/ADV20 표/곡선, 딜러 롱/숏/중립과 OI 비중 가정 선택 | 가정별 사전 계산된 시나리오만 선택; Greeks 없음 OI 차트만; 0DTE EOD 선행 예측 보류 |
| 옵션 계약 | 사전 선택된 계약 리스트, bid/ask/spread·IV 상대값·DTE·승수·적격/제한; price × IV × time 손익 매트릭스, 최대손실(롱 옵션), 비용과 가정 | theoretical ROI와 관측 ask→bid 결과 분리, 불량/누락 호가·비용/적격 미확인 T=null |
| 보조 촉매 | 사건 ID, 최초공개/발견시각, 원문, 방향, 직접/간접, 선반영 위험, 악재, 중복 보도 | no_event_found vs not_checked vs failure 분리 |
| 공매도/현물 | SI 주수/float 기준일/공표일, DTC·CTB 표본, RVOL/ADV20, 시장 상대수익, VIX 국면; 데이터 추이 | float 정의 충돌은 비율 hold, 양쪽 출처/값 표시; SI 주수는 별도 유효성 판단 |
| 감사·근거 | observation_id→출처·단위·scope·시각, 모델/규칙 SHA, 표본 범위, 검증 상태, original→proposed→accepted→recomputed | 미검토≠검증, 과거 수정 이력 조회 |
| 성과 | 경보/실제 이용 가능 시각 기준 1/3세션, 장중 가능 시 30/60분; MFE/MAE, first-hit, retracement, censor, price proxy vs 감마 인과, 비용 반영 계약 ROI | 호가 미측정/관측 범위/평가 잠금 여부 명시, 가상 이력 연결 금지 |

상세 시간축은 cutoff 기준 feature와 cutoff 이후 outcome 영역을 구분하며, 과거 차트의 수정 데이터는 별도 revision 표시. 만기 날짜/거래 캘린더/실제 남은 시간은 엔진 제공.

## 4. 시장/운영/성과
시장 상단 맥락: VIX/VIX9D/VIX3M, 1·5일 변화, 252일 백분위·기간비율, VXN 선택. 같은 cutoff에 공개된 값만, 공통 VIX를 전 종목 일률 가점하지 않음. 시장 모델/정규화 실험 상태 표기.
운영: 목록 상태, A/B 분모(공식 배정 완료 전 unassigned), 분석 성공/실패/미시도, 데이터별 coverage/지연, 공급자 제한, 감사 선택/완료/미검토, 발표→수집→탐지→게시 latency. 전 종목 완료율과 공식 목록 확보 상태를 분리.
성과: 가격 라벨 PR-AUC/precision@5/recall/lift/선행시간, 표본/발생률/CI/coverage; 계약 ROI 평균·중앙값·손실/꼬리위험/호가 측정률, 모형 ROI 별도. 공통 평가표본과 전체 커버리지 병기. A/B 비교는 공통 표본 또는 난이도 층화만. 버전/기간/코호트 필터. 미검증 상태에서는 수치 공란.

## 5. 기술 및 오류 UX
초기 권장: Windows 로컬 Python 표준 HTTP 서버(loopback only) 또는 JSON 파일 import, vanilla HTML/CSS/JS, 내장 SVG/canvas 그래프, SQLite/JSON 결과 보관. 외부 CDN/API·토큰 없이 UI 동작. JSON 파일은 스키마 검증된 view manifest+immutable payload만 읽음. 원자료 링크는 별도 상세에서만, 외부 문자열은 textContent로 출력/URL https 검증, 파일 용량 제한/스키마 허용 버전 검사, 동적 eval 금지. 로컬 서버는 외부 접속 허용하지 않음.
신규 bundle 검증 실패 시 기존 정상 bundle 유지+오류 표시; 기존 시각을 최신으로 바꾸지 않음. 점수 계산/정규화는 UI 금지. 연구 모드/실측 모드/가상 demo 색/문자 분리. 브라우저 새로고침에도 same run/revision 재현.

## 6. 수용 테스트 (미실행)
UI-01 부분 목록 → 전수 순위 없음; UI-02 스캔 미시작 102 ≠ 완료 102; UI-03 0/null 서로 구별; UI-04 score/ref/mode 불일치 정렬 금지; UI-05 stale bundle과 새 오류 표시; UI-06 pending/not_reviewed ≠ verified; UI-07 계약 gate 실패, P는 유지; UI-08 float 충돌 SI ratio hold, 원수치 표시; UI-09 연구 종목 정식 순위 제외, 102 연구 스냅샷과 독립 확인 구별, 코호트 중복 방지; UI-10 가상 watermark 및 실측과 혼용 차단; UI-11 정정 lineage/이전 revision 재조회; UI-12 조정계약/만기 필터 및 null chart gap; UI-13 cutoff/게시시각 표시; UI-14 미래정보/원천 HTML 주입 방어.
구현 단계에서 자동 테스트와 수동 화면 검수(1440/1024/모바일, 키보드)를 기록한다.
