# GAMMA SQUEEZE TRACKER — A/B/C 공통 최종 운영 방향 v1.0
- 문서 ID: GST-DIRECTION-2026-12-06-v1.0 / 사용자 선택 2026-12-06 KST / A 통합
- 상태: USER_APPROVED_DIRECTION. 이 문서는 목표·역할·운영 방향의 승인본이다. 모델/가중치/수치 임계값·공통 모의 정책·실데이터 처리권·운영 순위·실거래 승인본이 아니다.
- 공용 위치: main/SYSTEM_DIRECTION.md. A/B/C는 작업 시작 시 최신 main의 이 문서, AGENTS.md, README와 해당 실행지시서를 읽고 기준 SHA를 기록한다. 계정 역할이 불확실하면 추측하지 않는다. 이 문서는 세 역할의 공통 방향을 한곳에 모은 단일 진입점이며, 이전 개별 기준서와 시험 결과를 덮어쓰지 않는다.
- 통합 기준 main 76bf84959eeb6acd9baf23a8e713de96c56ca010, A prototype 459b70920a96f147f7ee4c1c2b973f8e3db48e66. B/C의 2026-12-06 공개 시스템 검토 및 C-P1 감사, 기존 W1/P1 기준 참조. 봉인된 독립 분석값·평가 성과 미열람.
 
## 1. 사용자 확정 방향 (원문 취지 유지)
1. 발생 가능성과 신뢰성의 균형.
2. 주요 감시 시간 범위 1주일 이내.
3. 예상 이익과 위험 독립 표시.
4. 데이터 수집만 자동화, 판단은 AI와 사용자.
5. 공매도·현물·뉴스·IV 등을 보조 지표로 활용.
6. 진입·청산 시나리오까지 포함한 연구 보고.
7. 연구·개발은 자율, 공식 기준 변경은 사용자 승인.
기존 추가 비용 0원, 자동매매/실거래 금지, 원자료 권리, 독립 평가 규칙 유지. 사용자 질문 답변에 없던 자본, 손실 한도, 알림 수, 최소 효과/표본, 실시간 제공권, 매매·비용 승인 등은 임의 확정하지 않는다.

## 2. 최종 목표와 평가 기준
삼성증권 미국주식옵션 연구 모집단에서 1주 이내 감마스퀴즈 형성/점화 가능성을 선행 탐지하고, 신뢰성 있는 근거·반증·계약 경제성·위험·진입/청산 조건을 제공하는 의사결정 지원 시스템. 사용자 최종 판단. 실거래나 수익 보장 없음.
- 목표축 A: 예측력/신뢰성 균형 — 사전 고정된 동일 alert budget/표본에서 precision, recall, PR-AUC, 오탐/미탐, 선행시간, coverage, 불확실성. 단순 적중률이나 늦은 확인만 최적화하지 않는다. 확률은 calibration 검증 후만. 발생 가능성 점수는 확률 아님.
- 목표축 B: 실제 관측 호가 기반 주간 롱콜 모의 순성과 — ask→bid, 수수료/슬리피지, 손실/낙폭/전액 프리미엄 손실/꼬리위험, no_trade와 missing/blocked 분리, 전체 분모. 실체결과 구분. 감마 추가효과는 동일 계약 선택·정책·비용·예산·표본의 무감마 baseline과 비교. 감마 기여가 없다면 보류 또는 기각. 두 목표축을 임의 합산하지 않는다.
- 예상 이익/상방 시나리오와 하방 위험은 별도 표기. 높은 변동성 자체로 일률 배제 또는 가점하지 않음. 프리미엄 전액 손실 가능, IV crush/theta/spread/size/갭/만기/거래 제한. 딜러 포지션·인과 unknown 기본, 조건부 헤지 시나리오 명시.
- 주요 예측창 1주일 이내. 실무 설계안으로 cutoff 이후 7 calendar days와 1/3/5 거래세션을 병기하되 정확한 공식 1주 라벨, 달력·휴일·경계/최대 청산 규칙은 사전등록 후 승인. 기존 W1 1/3일 +10%, 2σ 보조 라벨과 3–4/5–7/8–12 DTE core, 1–2 임박, 0DTE 별도, 13–30 비교 유지. 신호 horizon과 옵션 만기 DTE는 별개. 롱콜 우선 연구, 풋/다른 전략 별도 승인.
- SI/현물/거래량/뉴스/IV/VIX는 보조 입력으로서 공표·가용 시점과 기여 검증 필요. 뉴스/테마 자체 탐색이 목적 아님. 소형/저가/양자·AI 등은 연구 선호 태그이지 검증된 가점이 아니다.

## 3. 역할/권한 및 완료조건
### A — 시스템·연구 통합 책임 (공통 목표에 대한 총괄 책임)
- 단일 작업계획, 업무 배정, 의존성/차단 사유 관리, 공식 기준/스키마/데이터 계약 및 버전 관리, 저장·실행 인프라, 대시보드, 릴리스/rollback. 코드와 합성 시험·권리 확인된 연구는 자율 추진. 정식 정책/가중치/거래·비용 변경은 승인 전 별도 후보.
- 연구자로서 기존 A_test_instruction의 독립 7종목 실행·결과 동결을 완수할 책임. 이후 B와 동일한 승인된 규격으로 배정 종목을 분석한다. B 결과에 맞추어 독립 모델 수정 금지.
- C와 공통 모의 예산/노출/비용/계약/진입·청산 정책을 사전등록하고 사용자 승인 및 freeze receipt 확보. 현재 A-W1-baseline-draft는 PROPOSED_NOT_FROZEN. 실제 자금·위험한도 미확정.
- B/C 제출 규격을 최소 coverage-only부터 확정, strict validation 및 정확한 revision/감사 연결, 허용된 공개 뷰만 배포. 실제 Cloudflare URL read-back 확인. 사용자에게 연구 결과와 한계·다음 조치 중심 보고.
- 완료 증거: 배정과 기준 SHA, 실행 코드/시험 결과, 독립 제출 SHA+동결 영수증, 정책 승인/동결 기록, validated release 및 실제 read-back, 미완료 HOLD 목록. 승인되지 않은 변경을 공식 운영에 반영하지 않는다.
### B — 데이터 수집·정량 모델 연구 책임
- 허용된 공급원 및 실제 plan/expiry 확인, A의 저장 계약에 맞춘 provider adapter/수집·재사용·시간조인·품질·실패 로그 개발. 승인 전 LIVE_DISABLED 우회 금지. 수집 성공은 저장 성공과 구별.
- P/I/G 등 감마와 수급 특징, 조건부 헤지, 만기/행사가 구조, H_time/T/R 계약 경제성/위험, 발생 시점 및 지속성, 후보 선별/반례, 무감마 비교모델을 연구. 수치 정의/단위/정규화/분모/결측 사유/모델 버전 및 실행 코드 제공. 임의 점수나 공식 순위 금지.
- 고정 7 독립 시험과 운영 연구 queue 분리. 동결 전 A 결과 및 C 잠금 평가 미열람. 운영 단계 A와 배정 종목 분석, 중복 수집 방지. 기존 RGTI 2026년 10~11월 공개자료 노출 기록 C에게 전달, 해당 기간 튜닝 금지.
- 완료 증거: 허용된 데이터의 실제 저장·readback·재사용/무결성, 모든 요청 상태/쿼터/시점/분모, 재현 코드와 독립 결과 동결, 이후 승인된 JSON 결과 및 요약/반증/실패 사례. 권리 미확인 값은 공개 안 함.
### C (teemshn) — 독립 감사·레드팀 책임
- 공급자 및 거래소 이용권/보존/공표·시점·데이터 품질·계약 적격성/비용 근거 검토. C의 의견 자체가 공급자 권리 허가를 대체하지 않는다. 실제 권리 불명은 영향 기능 차단.
- A와 공통 모의 정책 검토·동결 준비. 동결 전에는 공용 접근/품질/권리/규격만 검토. 2026-01-02~11-30 독립 잠금 평가 보존, RGTI 노출 범위와 해당 평가 영향 독립 판정, 기존 기간 임의 변경 금지.
- 양쪽 동결 후 독립 재현/반례/오탐·미탐/예측 실패/실제 호가 기반 모의 성과·감마 및 보조지표 ablation 검토. 기계적 검사 전수 + 공식 후보/치명·중대 오류 집중 감사 + 나머지 사전등록 표본 방식 제안. 정식 표본 기준은 후속 승인.
- 원본/예측 수정 금지. 정확한 revision/hash와 대상 필드/증거/심각도/영향/조치/재검증을 별도 제출. 치명적 문제: 해당 자료 사용 차단; 중대: 영향 받는 공식 점수/순위/성과 HOLD; 개선: 허용된 탐색 연구 유지. C 감사가 예측력/거래 승인으로 자동 전환되지 않음.
- 완료 증거: 감사 대상 SHA/revision, 독립 실행/재현 여부, 차원별 상태 및 실패 ID, 정정 요구와 재검증 결과, 사용자/A의 채택·보류·기각 판단 근거.
### 사용자 — 최종 승인 및 판단
- 목표/공식 기준 변경/비용/위험 한도/실행환경 및 실제 수집 활성화 승인, 최종 거래 판단. AI 간 자료 전달을 기본 업무로 요구하지 않는 방향. 실거래 실행은 시스템 범위 밖.

## 4. 작동 구조 및 자료 흐름
(1) 연구 목록/수집 범위 확정 → (2) 권리/쿼터/실행환경 검증 → (3) 허용된 자료 자동 수집·원본 보존 → (4) A/B 재현 가능한 분석 → (5) 사전 예측/시나리오 동결 → (6) 후속 관측 → (7) C 독립 감사 → (8) A 통합·허용 결과 게시 → (9) 실패 기반 개선 후보 → C 검증·사용자 승인·새 버전.
- 102 사용자 제공 mPOP 목록(공식 완전/개별 계약 거래 적격 미확인) → 저비용 기본 스캔 → 25 관심 → 10 심층 → 3 집중 + 대조군 3. 기존 사용자 승인 운영 연구 queue 활용, RGTI 지정 유지. 현재 queue는 수동 우선순위이며 102 정량 전수 스캔/순위가 아니다. 별도로 고정 7종목 AAPL TSLA BAC RGTI SMR / QUBT ACHR 연구 전용 유지. 초기에는 허용된 소규모 실행부터, 공식 확대는 데이터/쿼터/검증 및 승인 후. 운영 연구와 고정 평가 표본 혼합 금지.
- 수집 자동화만 목표. 자동 실행 환경이 아직 설치되거나 승인된 상태 아님. API 공식 접근, 로컬 사용자 제어 환경, 데이터 권리/actual plan/retention/취소 확인 후 활성화. 기존 P1 순차 1, 최대10 요청/회차 포함 재시도, 15s timeout, 최대2 허용 재시도, 5분 hard deadline, 401/403/429/권리·쿼터·스키마 오류 안전중단. B 제안 MD 80/100 credits, TD 40/50 calls 연구상한은 실제 plan/쿼터와 더 엄격한 쪽; 102 체인 무료 일괄 가정 금지. 자동 분석/판단·거래·모델 재학습 승인 아님.
- 원자료: 개인 PC 비공유 JSON.gz + manifest, exact-byte SHA256, request key, provider/plan별 보존, 원본 불변/정정 추가, cache HIT=API 0, MISS만 적법 수집, 중복·부분/충돌/오류 검증. 수집·readback·권리 철회/만료/삭제 및 crash recovery. 클라우드/AI 처리/팀 공유/공개 파생 권리 각각 검토. 공개 GitHub 및 Cloudflare에 제한 원자료·키·비공개 경로/hash·잠금 평가 단서 금지. 기존 aggregate 공개권도 pending. 사전 확인 없는 추가 공개 금지. SQLite/DuckDB/R2/D1은 필요와 권리·비용 검토 전 보류.
- observed_at/as_of, initially_published/available_at, retrieved_at, cutoff, ET session, actual expiry, delay/vintage 및 source version 분리; available_at<=cutoff 증거 없으면 탐색/HOLD. 무료 전일·24h 지연을 실시간 점화로 표시 금지. EOD와 장중 별도. raw_saved=false이면 실제 재사용 가능하다고 주장하지 않는다.
- 예측 ledger: record/revision, model/feature/policy/schema/universe versions, input reference, cutoff, 신뢰 가능한 동결 시각, 관측 이후 outcome. 과거 예측을 사후 덮어쓰지 않는다. 동결 전에는 기존 독립 파일럿 봉인 유지. 2024 개발/2025 검증/2026 Jan-Nov C 평가 보호; 2026 Dec1–3 탐색 전용, Dec4 이후도 실제 freeze 뒤 관측만 prospective. RGTI 노출 영향 C 판단 대기. 새 모델은 새 미사용 기간으로 평가.
- 공용 협업: 각 담당자는 최신 main/SYSTEM_DIRECTION.md와 해당 지시·기준 SHA를 읽고 자신에게 배정된 업무 확인. GitHub Issues/PR 또는 공용 작업 문서에 task_id, 담당자, 범위/기준 SHA, 완료조건, 상태 READY/IN_PROGRESS/REVIEW/REVISION/APPROVED/DEPLOYED/BLOCKED, 결과 링크, 다음 담당자, 차단 사유 기록. 원자료·봉인 자료 포함 금지. A가 중복 작업·인계·우선순위를 통제하고 C가 승인 제안. 역할자 직접 자동 호출·상시 실행이나 Issue 자동 이벤트는 미설치; 실제 권한/트리거 시험 전 자동 협업을 주장하지 않는다. 사용자에게 필요한 결정을 모아서 요청한다. 데이터 수집 외 AI 분석/판단은 명시적 실행.

## 5. 공통 분석/보고 출력
허용된 결과는 분석 기준시각/신선도/모델/감사 상태와 함께 다음을 제시. 정식 분석 schema가 승인되기 전 기존 provisional payload는 공식 아님.
1) 종목/연구군/데이터 가용성, P(잠재), I(점화), S 또는 G(모델별 정의), 단계/변화(1/3/5/10/20세션), 1주 이내 예상 구간 및 근거·반증. 임의 확률·단순 합산·S/G 강제 매핑 금지. 비교는 정의/모집단/cutoff/정규화/정책/표본 동일 시.
2) 감마 집중·OI/거래량·SI/현물/IV/VIX/촉매의 조건부 영향, 출처·시간·결측. dealer sign unknown 기본.
3) 계약별 실제 만기/행사가/DTE/거래세션/브로커 적격, H_time/T/R(위험 R 높을수록 위험, risk_quality 별도), bid/ask/size/IV/Greeks/비용 등 허용·검증된 필드만.
4) 진입 조건/실패 조건/관측 가능한 청산 조건 및 보유기간, 상승·횡보·하락·IV 변화 시나리오. 예상 수익과 위험 각각, 최대 프리미엄 손실, 명시적 모형 가정과 observed/estimated 구분. 실제 호가·비용 불명 시 수치 미측정/HOLD, 목표/손절 체결 보장 없음. no_trade/blocked/missing/unresolved 구분. 실거래 추천·자동 주문 아님.
5) C 검증 범위와 오류·반증, 실제 이후 관측/성과/불확실성, 공식 승인/미검토/보류 구분. 대시보드에는 권리 확인된 데이터만 게시. 로컬 분석 뷰는 권리 허용 시 별도; 로그인만으로 권리 해결 아님.

## 6. 우선순위 및 역할별 다음 작업 (기존 규칙 유지)
P0-1 A/B/C: 실제 plan/권리/보존·AI 처리·공유·공개 근거 확인. B는 실제 계정 entitlement 확인 가능한 근거와 이전 자료 보존 여부, C는 operation별 권리 검토, A는 승인된 provider adapter와 local archive acceptance. 사용자 확인 및 권리/실행 승인 전 라이브 차단. 완료: 허용된 소규모 실제 원본 저장/readback·재호출 0 및 실패/권리 철회 대응. 합성 성공을 실자료 성공으로 간주 금지.
P0-2 A/C: 공통 모의 정책/시나리오/라벨/비용/위험/평가분모 확정안 마련. B 의견은 독립 모델 결과를 노출하지 않는 범위에서. 사용자 승인 후 동결. 완료: policy ID/version/receipt 및 비교 가능성; 미확정 순성과 HOLD.
P0-3 A: 최소 coverage-only 제출 계약·validator·정정/권리 게이트 및 실제 배포 read-back; B exporter, C scoped audit. 권리 미확인 aggregate 재게시 금지. 완료: 승인된 예시/부분·실패 검증 및 인계. 복잡한 DB/UI/자동화보다 우선.
P1-4 A/B: 독립 7종목 시험과 소규모 운영 연구 분리, M0~7 및 허용된 데이터에서 실제 모델 실행. L0/L1 결과를 감마 성과로 주장하지 않음. 양쪽 동결 후 C 검증. 역사 호가/권리 부족하면 실제 가능한 부분/전향 관측 계속하고 미측정 명시.
P1-5 A/B/C: 허용된 3 집중+대조군의 수집→분석→예측 동결→후속 관측→감사→게시 1회차 완결, 그 후 10/25/102 확대 검토. 사용자 승인 및 실제 데이터 게이트 유지. 작업량보다 실측/reproducible 증거 우선.
P2: 사후 실패/미탐·성과 비교 및 새 모델 후보, 데이터 자동 수집 안정화 후 확대. DB/대규모 UI/자동 판단은 별도 필요성 및 승인. 연구 개정은 evidence/대조군/회귀시험/rollback, C 의견, 사용자 승인 순.

## 7. 현재 확인된 증거 및 미해결 사항 (2026-12-06)
- A: v0.1.3 데이터 분리 및 파일 기반 archive 합성 prototype. B가 사용자 PC에서 gzip/SHA256 synthetic disk smoke exit 0을 보고. 실제 persistent archive, 생산 adapter, 실제 자료 보존·권리·C 검증·공식 exchange·배포 read-back 미완료. A 독립 시험 및 공통 정책 동결 미완료.
- B: 탐색 체인 및 coverage preflight, 102 식별자 검토/수동 queue; raw_saved=false, 정식 모델·검증 순위/실측 순성과 미완료. RGTI 평가기간 일부 노출은 별도 C 판정.
- C: 공용 접근 metadata 6개 검사 일치; C-P1-01/02/03/04/05/07 major HOLD, 06 개선. 이는 실데이터 정확성/성과 승인이 아님.
- 미확정 결정: 실제 공급원 plan/expiry/권리, 개인 PC 상시 수집 가용성/실행 권한, 가상 예산/최대 노출/비용/모의 진입·청산 정책, 정확한 1주 공식 라벨/최소 효과/표본/alert budget, 공식 분석 승인 조건. 사용자 실제 투자금·손실 허용도 추정 금지. 이 문서 승인으로 해당 사항 자동 확정하지 않음.
- 문서 적용으로 방향은 확정되지만 코드/데이터/예약 작업/배포 상태는 변경되지 않는다. B/C는 다음 실행부터 이 문서를 우선 확인하고 이해/수행 항목/차단 사항을 자신의 공용 업무 기록에 남긴다. 기준 충돌 시 기존 동결 시험 규칙 우선 보존, A가 변경안/근거를 제안하고 C 검토 후 사용자 승인. 실거래/비용/권리 조건은 완화하지 않는다.

## 8. 근거 및 세부 실행 문서
- [기존 README](README.md), [AGENTS](AGENTS.md), [공통 시험](tests/pilot_v0.2/README.md), [주간 옵션 W1](tests/pilot_v0.2/weekly_option_protocol.md), [전향 P1](tests/pilot_v0.2/prospective_data_protocol.md), [A](tests/pilot_v0.2/A_test_instruction.md), [B](tests/pilot_v0.2/B_test_instruction.md), [C](tests/pilot_v0.2/C_test_instruction.md).
- [B 시스템 검토](reviews/B_system_direction_review_2026-12-06.md), [C 시스템 검토](design/reviews/teemshn_system_direction_proposal_2026-12-06.md), [C-P1 감사](audits/2026-12-04_B_P1_metadata/teemshn_audit.md), [B 진행 기록](research/B_watch_collection_checkpoint_2026-12-04.md), [권리/보존](research/data_retention_and_quota_P1.md).
- A 개발 브랜치 고정 SHA [저장 설계](https://github.com/mscns0604-eng/gamma-squeeze-tracker/blob/459b70920a96f147f7ee4c1c2b973f8e3db48e66/design/W1_storage_decision_v0.1.md), [교환 설계](https://github.com/mscns0604-eng/gamma-squeeze-tracker/blob/459b70920a96f147f7ee4c1c2b973f8e3db48e66/design/W1_dashboard_data_exchange_v0.1.md), [공통 정책 후보](https://github.com/mscns0604-eng/gamma-squeeze-tracker/blob/459b70920a96f147f7ee4c1c2b973f8e3db48e66/design/W1_common_policy_proposal.json).
