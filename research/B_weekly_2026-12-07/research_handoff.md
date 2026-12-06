# B — 2026-12-07~11 운영 연구: 102 모집단 재선별 및 분석기준 고도화 제안

- task_id B-WEEKLY-2026-12-07-R1 / B / REVIEW → A 통합, C 권리·시점·반례 검토.
- 기준 main b2c4698cde7c0ac4c053d04cc03e9a6498b9ee66, universe blob 5ca732dbe7191abbe03b227354dfd66d3af08a00, SYSTEM_DIRECTION v1.1, 기존 W1/P1 유지. 12/4 ET 관측 및 12/6 KST 공개 웹 탐색; 공식 사전동결 아님. 고정 7 독립 결과 및 C 봉인 미열람; 고정 기간 재수집/튜닝 없음. 공개 원자료, 제한 수치, 계좌 실제 정보 미포함. 데이터 provider API 0, raw_saved=false. Cboe delayed table 자동 추출 금지 문구 확인, 사용하지 않음. 공식 권리/실행 게이트 미해결.
- 사용자 신규 요청: 악재 레이더 별도 개발 제외(사용자 시장 판단), 분석기준 먼저 고도화, 102 모집단에서 5개 심층 연구, A가 대시보드 담당. 기존 공식 25/10/3, RGTI 지정, 고정 7 변경 없음. 이번 5개는 별도 운영 연구 요청; 기존 25개를 선별 필터로 쓰지 않음.

## 1. 전수 식별자 대조 및 범위
102개 고유 식별자 확인, 공개 웹의 보이는 이상거래/감마 proxy/현물 이상 움직임/예정 이벤트 목록과 교차 대조: 42/102개 하나 이상 일치, 60개 미매치(정상/탈락 아님). 전체 비교 가능 정량행 0/102. Finviz 102 ticker 요청 접근 실패; Market Chameleon 전체 필터 표 비노출; Apex 상위 일부, GEX 소스 시점 및 signed assumption 제약. 소스별 조회범위와 전체 종목 상태는 companion JSON. 중복은 한 번만. 공급자 권리 미확인 수치/테이블/파생값 공개 금지. 일부 화면에 노출되는 자료에 대한 수동 탐색으로 한정; 통계적 순위 아님. 기존 25 미포함 신규 4개, SNDK는 별도 근거로 재선정. RGTI는 지정 별도 WATCH; IONQ·MSTR·PANW·F 등은 차순위 연구 가능, 점수 미측정으로 배제하지 않음. 후보 5는 5개 매매 의무가 아님.

## 2. 시장/섹터 관찰 및 분석기준 개선안
12/4 기술·반도체 집중 매도, 방어 섹터 상승, 산업 분산 확인. 나스닥 단일 비교는 불충분. 출처 https://www.persistfolio.com/market-conditions/daily/2026-12-04?rev=bf7d9bc00eac ; https://www.quantisnow.com/articles/chip-selloff-drags-nasdaq-100-down-2-61-as-equal-weight-s-p-slips-0-05 ; https://www.liberal.markets/markets.html . 수치는 공개 재배포권 미확인으로 생략. 1일 가격 차이는 인과 효과 아님. ETF 매핑: technology XLK, semiconductor SMH, communication XLC, discretionary XLY, financials XLF, industrials XLI, energy XLE, staples XLP, health XLV; bitcoin-sensitive는 동기화한 BTC proxy 별도, quantum leave-one-out peer basket; ANT identity/sector separately verified from Nasdaq, official universe sector unchanged. 공개 보고에 시장/섹터 출처 및 시각 포함.
- B-SR01: raw return, market excess, sector excess(percentage points) 병렬. beta-adjusted 연구: r_i=alpha+beta_m*r_m+beta_s*(r_s-r_m)+epsilon, prior 60 valid sessions 최소40 후보, 120 sensitivity. 종목·ETF 동시 cutoff, 회귀 입력/추정오차/공선성/급락 국면 한계; 섹터와 시장 단순 중복 차감 금지. locked-period tuning 금지; 신규 데이터로 별도 사전등록.
- B-SR02: existing P/I/G untouched. 기존 P/I 계산과 I3 baseline 시장/섹터 수익률 유지, 새 feature 실험 별도. 축적/점화/해소: 동일 계약 및 동일 날짜 scope, expiry 제거, 신규·롤·기업행동 분리, 순 OI 변화와 전체 감마 집중도/분모 같이 확인. 거래량 spike != open/new buy. dealer sign unknown; q scenario both signs; signed GEX proxies never ground truth. 12/4 expiry 제외 후 12/11/18 분리, 12/11 주간 핵심, 12/18 비교(12/7 기준 11 calendar DTE); actual calendar/eligibility 확인.
- B-SR03: 남은 기회 측정: +/−5% 및 1/3세션, IV−10/−20pp stress, actual quotes vs repricing separate; theta, premium, bid/ask/size, max premium loss, q integer, 비용/FX/잔고. 금요일 가격을 월요일 체결가로 쓰지 말 것. 30/40/50만원 fixture, 500만원 가상 시작자본, 손실/동시노출/청산 정책 미동결. 기준 위반이면 0 계약; 더 먼 OTM으로 우회 금지. 기존 T gate 미승인 후보. Long call/put 각각 신규 정책; 현금 baseline 및 M0~7 비교. 향후 일정: https://www.federalreserve.gov/newsevents/2026-December.htm , https://www.bls.gov/schedule/2026/12_sched_list.htm . 12/9 FOMC 및 AVGO 장후 실적, 12/10 CPI는 각자 확인·기록할 이벤트, 독립 레이더 개발 없음.
- B-SR04: 동일 공개 정보에도 공급자 간 OI 시각/정규화/만기/승수/부호/호가 충돌하면 separate, unknown/HOLD. 실제 옵션체인·이용권·PIT 미검증. 전향 성과는 policy/model/forecast freeze 이후만 인정. 5개 조건은 정성적 연구 가설; 수익률, 예측확률, 공식 점수 미측정.

## 3. 5개 상세 분석 및 반증
### SNDK — conditional_bullish / WATCH, 거래 HOLD
- 가설: 반도체 전반 매도 속 상대강도 및 옵션 활동 지속. 상방 수급이 재차 축적되는지 검사. 공급자 signed GEX proxy 양수도 보고되어 자동 증폭 가정 금지.
- 확인 조건: 개장 이후 전일 범위 상단 돌파와 상대강도 유지; 12/11 근현가·상단 콜의 실제 신규 OI와 호가 확인.
- 반증/중단: 전일 범위 하단 이탈·SMH 대비 강도 소멸·콜 OI 감소/롤 실패 또는 예산 초과.
- 계약 및 위험: 높은 IV, 주식분할/조정계약 deliverable, 프리미엄 부담. ATM/첫 OTM만, 먼 OTM으로 우회 금지.
- 수집 목표: 12/11 및 비교 12/18 체인; near spot call/put, 동일 계약 전후 OI, gamma/IV/Greeks/승수/조정/유효 quote size, SI 공개시각. H_time/T/R 및 net null. 
- 근거 링크: [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport) · [source](https://apexvol.com/unusual-options-activity) · [source](https://www.spxlens.com/max-pain/sndk) · [source](https://tradytics.com/research/SNDK/options) · [source](https://www.optionistics.com/quotes/option-prices?optsym=SNDK++261211C00103130)

### ANT — conditional_bullish / WATCH, 거래 HOLD
- 가설: 신규 상장 AI 종목의 시장 역행과 근월 옵션 이상거래를 검증. 공급자 proxy 방향 충돌 및 짧은 이력으로 정규화 불가.
- 확인 조건: 금요일 고가 회복·상단 콜 OI 순증·근현가 거래 지속 및 IPO 상품/승수 적격 확인.
- 반증/중단: 금요일 상승폭 소멸·거래량 둔화·양방향 헤지/롤로 설명되거나 정규화 및 비용 게이트 실패.
- 계약 및 위험: 신규 상장 이력 부족, 고IV, 공급자 정의 차이; 20/60일 기준 부족하면 null.
- 수집 목표: 12/11 및 비교 12/18 체인; near spot call/put, 동일 계약 전후 OI, gamma/IV/Greeks/승수/조정/유효 quote size, SI 공개시각. H_time/T/R 및 net null. 
- 근거 링크: [source](https://www.nasdaqtrader.com/TraderNews.aspx?id=DTN2026-28) · [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport) · [source](https://optioncharts.io/options/ANT/unusual-options) · [source](https://optioncharts.io/options/ANT/gamma-exposure) · [source](https://tradytics.com/research/ANT/options) · [source](https://www.optionistics.com/quotes/stock-option-chains/ANT?date=2026-12-04&expirations=0&expiry=2026-12-11&greeks=0&nonstd=-1&putcall=all&range=ntm)

### IBM — conditional_bullish / WATCH, 거래 HOLD
- 가설: 기술주 매도 대비 상대적 방어 및 콜 중심 이상거래. 양자 관련 공통 촉매와 개별 포지션을 분리.
- 확인 조건: 금요일/목요일 상단 회복, 근월 콜 OI 순증, 종목 상대강도·옵션 경제성 동시 확인.
- 반증/중단: 반등 실패·콜 활동이 청산/스프레드로 확인되거나 양의 gamma proxy에 따른 가격 고정 가능성, 예산 초과.
- 계약 및 위험: 높은 현물 단가 및 근현가 계약 비용; 높은 거래량만으로 진입하지 않음.
- 수집 목표: 12/11 및 비교 12/18 체인; near spot call/put, 동일 계약 전후 OI, gamma/IV/Greeks/승수/조정/유효 quote size, SI 공개시각. H_time/T/R 및 net null. 
- 근거 링크: [source](https://apexvol.com/unusual-options-activity) · [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport) · [source](https://oicharts.com/us/stocks/IBM) · [source](https://squawkflow.com/ticker/IBM) · [source](https://www.optionistics.com/quotes/stock-option-chains/IBM?date=2026-12-04&expirations=0&expiry=2026-12-11&greeks=0&nonstd=-1&putcall=all&range=ntm)

### ORCL — conditional_bearish_or_reversal / WATCH, 거래 HOLD
- 가설: 기술주 대비 큰 낙폭 및 근월 양방향 이상거래; 일부 공급자의 음수 signed GEX proxy를 실제 dealer sign 아닌 스트레스 가설로 사용. 하방 지속과 숏커버 반등 경쟁.
- 확인 조건: 하방: 금요일 저점 재이탈+근월 풋 OI 증가+XLK 대비 약세; 상방 반증: 금요일 범위 회복+콜 OI 증가. 동시 충족/불명 시 대기.
- 반증/중단: 하방 가설 중 전일 범위 회복, 풋 OI 감소·IV 급락, 비용/계약 게이트 실패.
- 계약 및 위험: 급락 추격 및 반등, 서로 다른 벤더의 gamma wall 불일치. 실적 일정은 공식 IR 재확인.
- 수집 목표: 12/11 및 비교 12/18 체인; near spot call/put, 동일 계약 전후 OI, gamma/IV/Greeks/승수/조정/유효 quote size, SI 공개시각. H_time/T/R 및 net null. 
- 근거 링크: [source](https://www.quantisnow.com/articles/chip-selloff-drags-nasdaq-100-down-2-61-as-equal-weight-s-p-slips-0-05) · [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport) · [source](https://waveradar.us/gamma/ORCL) · [source](https://optionmind.cloud/options/ORCL/) · [source](https://squawkflow.com/ticker/ORCL) · [source](https://www.aries.com/us/en/stocks/ORCL/options)

### AVGO — uncertain_event_two_sided / WATCH, 거래 HOLD
- 가설: 반도체 매도와 12/9 장후 공식 실적 이벤트가 주간 만기와 겹침. 콜·풋 동시 활동을 관찰; 이벤트 변동과 감마 증폭을 분리.
- 확인 조건: 12/9 실적 이전·이후 분리. 발표 후 유효 호가와 반도체 대비 상대강도, 새 OI 방향이 일치할 때만 각각의 call/put 연구.
- 반증/중단: IV crush 후 비용차감 여력 부족·이벤트 갭·불충분한 시점/호가, 상하 방향 근거 충돌.
- 계약 및 위험: 실적·FOMC·CPI 중첩 및 고가 근현가 옵션. 먼 OTM으로 예산 우회하지 않음.
- 수집 목표: 12/11 및 비교 12/18 체인; near spot call/put, 동일 계약 전후 OI, gamma/IV/Greeks/승수/조정/유효 quote size, SI 공개시각. H_time/T/R 및 net null. 
- 근거 링크: [source](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announce-fourth-quarter-and-fiscal-year-2026) · [source](https://optionmind.cloud/options/AVGO/) · [source](https://flowmonkey.net/levels/avgo/options-flow) · [source](https://firmtape.com/gex/avgo) · [source](https://optionsbell.com/unusual-options-activity/2026-12-04)

## 4. A/C 인계 및 완료조건
A: companion JSON의 5개 연구 후보/출처 링크/결측 상태 및 조건을 검토. 승인된 schema가 없는 만큼 공식 exchange submission 아님. UI는 WATCH, trade HOLD, no rank, no score, no probability, 미측정과 미선정 구분. 사용자 별도 요청에 따라 A가 대시보드 수정·검증·read-back 수행; B는 UI, deployed assets, 기존 queue, 정책 변경하지 않음. A/C: 실제 plan/retention/AI/team/public rights, actual OI vintage, quote/contract, 비용 및 정책 동결 우선. C: 표본 편향, 소스 차이, 신규 상장 warmup, split, 만기 비교, risk/FX, holdout 점검. A가 역할 배정 후 중복수집 방지. 권리 확인 이전 제한 데이터 공개 및 실수집 금지. 이 작업으로 공식 모의 기간 시작/실거래 승인/배포 성공을 주장하지 않음.

## 5. 완료 증거
- 102 unique membership checked, source match 42; formal metrics 0; 5 qualitative hypotheses; no provider requests/paid services/real orders; no official thresholds/weights changed. Public source refs and status in JSON. Official model result/freeze/quote-based PnL/validated dashboard release remain BLOCKED. 다음 담당 A/C, B는 승인된 분석/수집 이어갈 준비.
