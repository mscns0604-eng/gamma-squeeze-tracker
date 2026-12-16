# A — 초단기 옵션·테마 통합 독립설계 초안 v0.1

- task_id: GST-A-SH-001
- role: A (사용자 직접 지정, 시스템·연구 통합)
- phase/status: DESIGN / PROPOSED_NOT_APPROVED
- 작성 기준: 2026-12-16 KST; 기준 브랜치: main; 기준 Git tree SHA: `c07e961b9415161ba6f807372b8bb37a78226a51`
- 공용 모집단: `universe.csv` SHA `5ca732dbe7191abbe03b227354dfd66d3af08a00` / universe_version `2026-12-04-mpop-v1`
- 테마 overlay: `반대매매 분석/theme_map_v0.1.csv` SHA `843404294eb7a44ebd2fa4764bd29d94af7b41b8`
- 기준: `SYSTEM_DIRECTION.md` §11, `AGENTS.md`, `tests/pilot_v0.2/weekly_option_protocol.md`, `반대매매 분석/README.md`, 역할별 A 지시서
- 독립성/노출: 과거 대화 및 저장소 검토에서 기존 B 실험계획·특성 규격 및 주간 옵션 프로토콜 내용을 이미 확인함. 완전 블라인드 독립설계라고 주장하지 않음. 이번 변경에서 별도의 C 미공개 평가/잠금 결과를 열람하지 않았고, 그런 결과로 임계값을 튜닝하지 않음.
- 실제 수행: GitHub 최신 트리와 정책 파일 확인, 102개 종목/테마 일대일 조인 검증. 102/102 일치, 중복 0, 누락 0, 18개 주 테마.
- 실제 미수행: 실측 옵션호가 수집, 102종목 시세 전수 스캔, 백테스트, 수익 검증, 주문/배포/스케줄링.
- 권한 경계: 공식 기준 및 기존 봉인 시험 불변; 본 파일은 검토용 새 문서이며 main 반영/운영/모의자본 정책 동결은 사용자 승인 전 금지.

## A01. 공통 구조·데이터 계약

**현재:** 감마스퀴즈와 역추세는 공용 102 모집단과 원자료 정책을 공유하고 독립 신호·성과를 유지함. 계약별 삼성증권 적격성, 실시간 유효 bid/ask, 권리 확인 및 비용 데이터가 아직 일반적으로 검증되지 않음.

**제안:** 신호 연구와 옵션 실행 적합성을 분리한 3층 구조를 도입한다. (1) market/theme snapshot (공용), (2) signal per strategy (분리), (3) contract economic gate + paper ledger (분리). 공통 수집기는 한 시점의 원자료를 캐시하고 전략들은 버전 고정 snapshot만 참조. `event_id=(ticker,signal_first_cutoff,strategy_id,side,model_version)`; 반복 갱신은 같은 사건의 revision.

**대안:** 기존 반대매매 분석 내부에 지표만 추가. 단순하지만 감마·추세·반전 사이 공유변수/결과의 경계를 흐릴 수 있음.

**실패 조건/게이트:** 원자료 available_at>cutoff, 권리 미확인, 데이터 지연·누락, 옵션 유효호가 부재 => MISSING/BLOCKED; 가격 신호와 실행 성공 혼동 금지. 실물 quote 없이 순성과 null. 데이터 출처·권리·수집 시각 별도 기록.

**검증:** 동일 ticker/cutoff에 데이터 1회 수집/정확한 버전 재사용, 전략별 별도 signal/paper ledger, 권리/시간 누출 합성 테스트.

## A02. 테마 구조·기대감 변화

**현재:** 102종목 모두 18개 primary_theme에 한 번씩 배정됨. 2~3개 종목뿐인 테마(CYBER/DEFENSE/MEME/TRANSPORT/QUANTUM/SPACE/OIL)는 동종 peer 추정이 취약. HEALTH/POWER/PLATFORM은 이질성 큼.

**제안:** 기존 primary theme 유지. 정적인 `factor_tags`(예: 반도체 메모리, 암호화폐 BTC, 금리민감, 정책, 임상)와 동적으로 변하는 `regime`를 나눈다. market regime(지수/VIX/금리/주요 일정), theme regime(동조성·폭·가속·소진), stock residual(시장·테마를 제거한 종목 고유 변동)을 같은 cutoff로 산출. 테마 내 종목 평가시 자기 자신을 제외한 leave-one-out peer 사용; 충분한 peer 수 부족 또는 기준 ETF 부적합이면 theme effect UNKNOWN(시장만 모형으로 폴백). ETF/지수/코인은 비교변수이지 102 거래 모집단 확대가 아님.

**기대감 구분:** `event_type`, `surprise_vs_expectation`, `already_priced_proxy`, `expectation_evidence`, `effective_at`, `available_at`; '좋은 뉴스=콜' 금지. 시장 기대치를 확인할 자료 없으면 UNKNOWN, 숫자 추측 금지. 이벤트형 실적/규제·희석/임상은 일시적 반전과 별도 태그.

**대안:** 18개 테마의 수익률/동종 비교만 사용. 설명력이 충분하면 복잡한 기대감 점수 생략.

**반증:** 소수 구성 종목에 의해 왜곡, 벤치마크 오지정, 미래 발표치 누출, 가격 파생지표 중복. `market-only` vs `market+theme` vs `+event/expectations`의 독립 기간 추가효과 비교.

## A03. 선별·신호 상태

- 연구 자원 상한: universe 102 → WATCH 최대25 → DEEP 최대10 → 계약검토 최대3. 어떤 단계도 강제 채우지 않음, 0 가능.
- 시작 순위는 확정 수익확률이 아니라 **방향 명료도/변동 가능성/테마 초과 움직임**을 별도 축으로 표시. 상승·하락 두 방향 후보 독립 판정. 단순 절대등락률 순위만 사용하지 않음.
- 신호 상태 `WATCH → ARMED → READY`; 계약 조건 확인시만 `PAPER_READY`. `MISSING`, `BLOCKED`, `NO_TRADE`를 구분; `CONFLICT`는 정보 플래그일 뿐 서로의 신호를 자동 소거하지 않음.
- EOD 스캔은 다음 장 관심대상 선정까지. 지연 EOD 수치만으로 장중 확정 진입 지시를 내지 않음.
- 감마 탐지 점수 자체는 S01 방향 추종의 한 종류로 적용 가능하지만 감마 인과, 추세 신호, 계약 수익을 별개로 검증. 감마 미측정은 '감마 없음'이 아님.
- 검증 기준: 102 대상 분모, missing/blocked/eligible 분리, T+1/T+2 결과 방향, 25/10/3 선택 사건 중복·컷오프 누출 여부.

## A04. 공통 결과 schema 초안

필수군: `run_id,case_id,strategy_id,policy_id,model_version,universe_version,theme_version,ticker,primary_theme,secondary_tags,cutoff_et,cutoff_utc,source,observed_at,available_at,retrieved_at,market_regime,theme_regime,stock_residual,side,signal_state,direction_5class,direction_evidence,catalyst,evidence_against,signal_conflict,missing_reason`.

계약군: `broker_contract_verified,occ_contract_id,put_call,expiry_actual,strike,multiplier,dte_calendar,remaining_sessions,bid,ask,bid_size,ask_size,quote_asof,iv,delta,gamma,theta,vega,fx,entry_fee,exit_fee,estimated_roundtrip_cost,contract_gate,blocked_reason`.

성과군: `attempted,filled_assumption,entry_ask,exit_bid,exit_reason,exit_at,gross_pnl,net_pnl,net_roi,mae,mfe,censored,observation_kind,rights_status,confidence_limits`. 숫자 부재 = null, 0 아님. 방향 5분류와 UNKNOWN; 옵션 적격 판정/성과와 방향 신호 분리.

**합성 검증:** 교차타임존 시각, 휴장 주간 만기, Bid=0, Ask<Bid, 호가 지연, 브로커 거래 제한, 거래액 40만원 초과, 1계약 불가능, data missing, 복수 전략 충돌. 기대 출력은 blocked 또는 null이며 모의 수익을 만들지 않음.

## A05. 전략·계약·시험 정책 (승인 요청)

초기 공식 제안은 S01/S02/S03 세 가지만 신설 연구. 0DTE는 기존 승인 core가 아닌 별도 관찰; 1~2 DTE는 임박 감마·세타 위험과 함께 별도 검증하며 기존 3~4/5~7/8~12 DTE 시험 봉인을 수정하지 않음.

| 전략 | 기초 신호 | 연구 계약 만기 | 진입/청산 가설 | 반례 |
|---|---|---|---|---|
| S01 감마추종 | 감마 가능성+점화·수급 가속 | 해당/다음 실제 주간 만기 | 장중 가속 확인 후 당일~T+2 종료 | 딜러 포지션 미확인, 오탐·호가 확대 |
| S02 단기 추세 | 시장·테마·종목 동조 또는 상대강도 + 가격구조 | 당주 만기 우선, 부적격시 미거래/별도 정책비교 | 강한 상승/하락 지속 시 콜/풋, 당일~T+2 종료 | 갭 이후 소진, 만기 임박 세타, IV 고평가 |
| S03 금요일 역추세 | 금요일 극단 충격 뒤 소진/반전 점수 | 다음 주 실제 주간 만기 | 금요일 후반 진입 대 월요일 확인 진입 비교, 월~화 청산 | 월요일 추세 연장, 주말갭, 실적·규제 재평가 |

S04 장중 반전 및 S05 이벤트 재평가는 후속 연구로 보존. S03은 기존 CT-A~D를 대체하지 않고 요일/만기/보유기간 변형 연구로 참조.

**필수 평가:** 방향 정확도와 신호 선행성(조건부 종목) / 계약 실행가능률 / 실제 ask→bid 비용 차감 모의 수익 / 최대낙폭 및 전액손실·꼬리위험 / 현금 대기 baseline. 당일·T+1·T+2, 콜·풋, 1~2DTE·3~4DTE·다음주 DTE, 테마, 시장상태 독립 성과. 신규 표본만 사전등록하고 기존 잠금 C 평가기간 재사용·최적화 금지. 목표·손절 문턱과 동시노출 수치, 허용위험은 A/C 제안 후 사용자 승인 전에 확정하지 않음.

**예산·실행:** 가상 시작자본 KRW 5,000,000, 신규 거래당 총 진입 비용 KRW 60,000~400,000, long call/put, 정수계약만, 청산비용 별도, 추가 비용 0원 목표, 주문/배포 비활성. 범위 맞추려 과도한 OTM 강요 금지. 1계약도 40만원 초과면 후보 탈락. 만기 전 브로커 청산 마감 검증.

## A06. 협업·이력·실패 관리

- A: 공통 schema, 전략등록부, 실험 사전등록 초안, 통합 차단사항 관리. 공식 main 변경/실거래/자동주문은 사용자 승인 없이 금지.
- B: **A가 승인 전 지시하는 것이 아닌 배정 제안**. 102종목 지표 coverage/동시각 매크로·테마·종목 분석의 무료 소스 가용성, S01~03의 기준 모델/ablation·전향 후보 생성.
- C: 사전등록, 시간 누출, 브로커 계약/quote gate, 주문 가능 오인, 위험·비용 및 독립 재현 시험. 신규 B/C 의견서는 서로 독립 제출 및 A가 이후 통합.
- 협업 표준: task_id, owner, base SHA, model/policy version, artifact path, status, blocker, next_owner, hash/read-back. 변경 전 최신 HEAD 재확인; 역할별 독립 경로, 기존 잠금 평가 수정 금지. 실패는 명시적 BLOCKED, 임의 재시도/결측 0 처리 금지.
- 데이터 수집·실행 안전: 기본 순차1, 회차 최대10 요청(재시도 포함), 요청 timeout15초, 재시도 최대2, 전체 hard deadline5분, checkpoint/idempotency, 수동 중단, 401/403/429/권리·스키마 오류 즉시 안전 정지. 상위 규정이 엄격하면 상위 우선. 이 문서로 수집이나 스케줄을 켜지 않음.

## A07. 보고 화면·운영 갱신

요약 카드: 기준 미국 정규장 날짜/ET cutoff, 시장 국면, 테마 상대강도, 상위 후보 0~3, 전략별 방향 및 상태, 약점/반례, 계약 가능 여부, 관망 이유, 신선도/coverage. 세부 펼침: 개별 신호 지표, 옵션 체인, 진입/청산/스트레스, 비용 차감 결과, C 감사 상태. S01과 S03이 충돌해도 각각 표기; 종합 방향 강제 결정 금지. 화면 배포 승인 전 PROPOSED.

운영 제안: 정규장 종료 후 EOD 분석, 장중은 적법한 동시각 데이터 확보시 정해진 cutoff에서만 갱신; 전략의 변수·가중치·문턱은 매일 수정하지 않고 독립 기간의 성과로 개정. 자동화는 별도 권리·쿼터·안전·승인 게이트 이후.

## 사용자 결정 요청 (A 제안; 모두 미승인)

1. **우선 개발 범위:** S01 감마추종 / S02 1~2일 추세 / S03 금요일 역추세를 1차 연구 3종으로 승인할지. S04/S05 보류.
2. **기간·위험 연구:** 당일~2거래일 보유를 중심으로 하되 당주만기 초단기 매수는 1~2DTE 별도 실험, 0DTE는 라이브 진입 비활성·관찰만, 금요일 역추세는 다음 실제 주간 만기 및 월·화 청산을 **실험 가설**로 둘지. 기존 동결 시험은 불변.
3. **업무 착수:** 위 설계 방향으로 A는 schema/사전등록 초안 작성, B는 커버리지·기준모델 제안, C는 독립 반증·위험 검토 시작할지. 사용자 공식 승인 전 모델 운영 동결/자동수집/배포/실거래는 금지.

## 현재 차단·통과 조건

- BLOCKED: 동시각 계약별 삼성증권 거래 가능·호가·환율/비용·공급자 권리 확인 부재, 새 전략 성능 근거 부재, 손실·동시 노출 정책 미동결, C 독립 감사 미완료.
- PASS for this phase: 공용 universe/theme 조인 102/102, 제안 내용·반례·스키마·검증·권한 경계 서면화. **시장 수익·거래 가능성은 통과하지 않음.**
- Next: 사용자 3개 결정 → A 과제 레지스트리 및 분석 계약 초안 확정 → B/C 독립 검토 → A 통합/사전등록 → 사용자 정식 정책 동결 여부 결정.
