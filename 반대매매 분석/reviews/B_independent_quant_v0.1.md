# GPT B 독립 정량 연구 — 반대매매 분석 v0.1
- task_id CT-B-P1-20261208; role B(사용자 명시 지정); phase P1 독립 설계; status REVIEW / 시장 실측 BLOCKED.
- 기준 HEAD 48cef86c82b320a1a3fb54350bf3352f460ce65c; SYSTEM_DIRECTION blob 3b6a01c013c9e99d144173cac6cc15883ce8d2c6; 반대매매 README bf2c459ad9b55030b5cfcb6396e422b3cad17980; B 지시서 78064a0e221c731ad930443fccd2609dbceea577; universe 5ca732dbe7191abbe03b227354dfd66d3af08a00; theme 843404294eb7a44ebd2fa4764bd29d94af7b41b8. 작업일 2026-12-08 KST; 신규 시장 cutoff/평가기간 미설정.
- 공통 기준·PANW 4주 탐색자료 및 과거 B 접근 metadata 사전 노출 인정. 신규 A/C 독립 결론 및 C 잠금 평가 미열람. 공개 저장소의 독립은 절차적 분리이지 접근 차단 아님.
- 실제 작업: 공용 CSV join, 공식 공급원 공개 문서 확인, B 계산 참조 함수와 28개 합성 테스트 실행, 파일 read-back. 신규 원자료 API 호출/거래/실측 순성과/102종목 점수/자동 수집·분석 없음. 계정 entitlement 및 공개/AI 처리권 미확정. 기존 LIVE_DISABLED 유지.
- [기능 명세](../proposals/B_feature_spec_v0.1.json) / [비교 실험 계획](../proposals/B_experiment_plan_v0.1.md) / [실행 코드](../results/design/B/code/reference_model.js) / [합성 시험 결과](../results/design/B/synthetic_test_results.json) / [모집단 검산](../results/design/B/universe_join_check.json).

## 요약: 가장 가치 높은 3개 제안
1. 가격왜곡 D와 반전 R을 분리. 추세가 강할수록 과매도가 깊어지지만 반전 점수는 오히려 낮아질 수 있다. 점수는 사용자 판단용이며 단일 지표 탈락으로 분석을 숨기지 않는다.
2. 테마의 실제 가격동조 검증. 18개 주 테마 중 7개 17종목은 LOO 비교 동료 3개 미만. 시장·테마 잔차 모형의 추가효과 없으면 시장만 사용하는 단순 모델 유지. 소규모 테마는 검증된 외부 비교지표, 실패시 UNKNOWN.
3. 옵션 경제성 별도 평가. 6~40만원 총 진입비용과 실제 bid/ask·사이즈·IV·시간 손실을 고려. 방향 적중이 곧 옵션 수익은 아니다. 감마/반대매매 충돌 flag만 기록, 결과 모두 표시. 최종 판단 사용자.

## B01 시장·테마 관성
- 시장 SPY/QQQ, VIX 및 가능시 VIX9D/VIX; 일봉 1/3/5세션 log return(단위 decimal), prior 120세션 수익률/변동성 분포, VIX 백분위(동일 가용시점). 5분봉은 동일 장중 clock bin, 확정 봉만. 장중 수익률은 전일 종가 기준과 세션 개장 기준 별도; 갭을 혼합하지 않는다.
- 테마 동일가중 peer log return 평균, 중앙값, 상승비중 B+=count(r>0)/n_valid, 하락비중 B-, RSI2/14 극단 비중, 구성원 커버리지. 주 테마는 하나/보조태그 복수; 같은 움직임 중복 점수 금지. LOO 대상 종목 제외, n_valid>=3 및 기존 유효 표본수·전체 수 기록. 표본 부족이면 외부 ETF 대표성(사전 60/120세션 상관·노출·동시시각)을 검증, 아니면 null. 현재 102/18 join 결과 7그룹 17종목 부족(TRANSPORT/MEME/SPACE/DEFENSE/CYBER/OIL/QUANTUM); 85개는 구조상 peer 수만 충족, 실제 데이터 가용성 불명.
- signed ER= (P_end-P_start)/sum(abs(P_j-P_(j-1))) ∈[-1,1], denominator 0 => null. 시장·테마 5분봉 6개 수익 구간(30분) 또는 일봉 5일 연구는 분리. ER의 절댓값은 방향 일관성, 부호는 방향. 소진은 이전 방향 ER 감소/반대 방향 증가, 단순 낮은 ER이 반전을 뜻하지 않는다. 시장 공통 급변/VIX 확대는 불리한 근거·위험 flag, 반전 점수 감점 및 사용자에게 노출; 자동 신호 억제 아님. 뉴스/수급과 가격 움직임을 동일시하지 않는다.
- 검증: M3 vs M4, peer equal vs median vs 외부 proxy, 낮은 상관/이질 그룹/ETF 내 자기 포함을 C 점검. 실제 가격 동조·예측력 미검증.

## B02 가격왜곡 D (0~100)
- d=+1 콜(하락 과잉), d=-1 풋(상승 과잉). TR=max(H-L,abs(H-prevClose),abs(L-prevClose)); ATR14는 직전 완료 14일 TR 단순평균 초기 후보(다른 방식 별도). a=(S_t-prevClose)/ATR14. 주식분할/배당 처리 명시, 장중 기준값에 당일 미완성 ATR 금지.
- r=log(S_t/prevClose). 사전 60~120 동시각 과거 관측으로 OLS alpha,beta_m,beta_t 추정; theme_orth = theme return - (alpha_theme+beta_theme*market return). e=r-alpha-beta_m*r_market-beta_t*r_theme_orth. z=e/sigma_past, sigma는 동일 시각 과거 잔차 SD; 0/불안정 beta/자료 부족 null. 시각별 표본 부족 시 EOD 모형으로만 별도 분석. 사전 기준 버전 고정.
- D=100*[0.5*clip(-d*a/2,0,1)+0.5*clip(-d*z/2,0,1)] (초기 가설). 둘 중 하나 누락 시 전체 점수 null. ATR vs 잔차 중복 가능성 있어 각각 단독 ablation 필수. 시장만 보정 D는 별도 버전, 미측정 테마를 0으로 대체하지 않는다.
- RSI2/14(Wilder 평균 상승/하락, 양쪽 0이면 undefined), 5일 누적수익률 과거 percentile, 볼린저 이격은 진단/비교군으로 보존, D에 중복 가점 금지. 고변동성 ATR/price 3% 등은 관심 우선순위 가설이지 강제 제외 기준 아님.
- 검증: D 단독 vs RSI 단독, 가격 충격/시장보정/테마보정. 실제 임계값은 미동결. D가 100이어도 R이 낮을 수 있음.

## B03 반전 점수 R (0~100)
방향 d 기준 각 x_i∈[-1,1]. 0은 관측된 중립, null은 미측정. 모든 입력은 같은 cutoff 이전 확정 자료.
| 구성 | 가중치 | 산식/단위 | 필요한 원자료 |
|---|---:|---|---|
| 관성 소진 | 25 | clip(d*(ER_new-ER_old),-1,1) | 5분봉 직전 6수익 구간과 그 이전 6구간(총13 종가) |
| 가격 구조 | 25 | clip(d*(close-pivot)/ATR5,-1,1) | pivot은 충격 이후 현재봉 제외 직전 6 완료봉의 high 최대(콜) / low 최소(풋); ATR5는 이전 20개 완료 5분봉 TR 평균, 달러 |
| 반대 방향 거래량 | 20 | d*(sum(sign(C_i-C_prev)*V_i)/sum(V_i)) | 최근 6 완료봉 거래량, 0분모 null; 실제 매수·매도 체결 구분이 아니라 가격 방향 거래량 대리값 |
| 잔차 회복 | 20 | clip(d*residualChangeZ/2,-1,1) | 30분 시장·테마 보정 누적 잔차 변화 / 과거 동일시각 변화 SD; rolling 학습은 cutoff 이전 |
| 시장/테마 방향 | 10 | clip(d*(0.6*ER_theme+0.4*ER_market),-1,1) | 동일 기간 signed ER; 불명 시 null |
R=50+0.5*sum(w_i*x_i). 범위 0~100. 모두 관측 중립이면 50. 점수는 반전 확률/승률/수익률 아님.
- 결측: 관측 가중치 W, sum_obs. 완전 점수 null; 가능한 구간 [50+(sum_obs-(100-W))/2,50+(sum_obs+(100-W))/2] 표시(점수 불확실 범위이지 주가 범위 아님). 중간값은 참고 관측기여 중심, 정식 점수 아님. coverage를 신뢰확률로 해석 금지. 0으로 대체/관측 부분 재가중 금지.
- VWAP(체결 기반 sum(price*volume)/sum volume, 5분 HLC3 대체는 approximate), AVWAP(충격 발생 당시 고정 앵커), RVOL(동일 시각 누적 거래량/과거 20세션 평균), 고저점 실패, RSI는 진단 및 ablation. 구조 점수와 중복 가중하지 않는다. 구조 pivot은 움직이는 단기 기준이므로 기존 고정 충격 pivot과 별도 시험. 5분봉 부족/장 시작/휴장/0 volume은 null.
- 초기형: 충격 직후 관성 소진의 개선을 관찰. 확인형: 구조/상대강도 회복까지 포함한 높은 R. 비교 후보 점수 55/65/75는 사전등록 후보(공식 기준 아님), score crossing 시각 당시 계약으로 각각 비교. 최초 충격→첫 관측 점수→청산까지 기록. 사용자에게 모든 근거 제공, 자동 관망/진입 확정 금지. 과도한 확증 지연과 잘못된 초기 신호 모두 측정. 기존 README의 극단 시장 보류 문구는 위험 표시/실행 적격성 보류로 해석하고 자동 결과 억제는 §11과 불일치하므로 A 수정 제안.
- 구현 범위: JS reference는 이미 계산된 입력의 점수/경계/상태 검사만 수행. 원시 OHLCV feature extraction, OLS, ATR/VWAP, timestamps joins, 현물/옵션 체인 ingestion 및 history backtest는 미구현. A/B 승인된 자료 후 구현·검증.

## B04 종목 행동 특성/후보 전수
- 120세션 rolling 기준 및 최근 4주(요약용), 24주 주간 표본(가용성 가설). 모든 102행 상태 포함. 후보군 규모 25/10/3은 최대 연구 자원 상한, 강제 선별 금지. 신규 공통 cutoff EOD 스캔부터 진행.
- 사건별 최초 가격왜곡 시각/방향, peak shock, 반전 score 경로, 1/2/3/5세션 방향 라벨(학습기간 abs return q25/q80 기준 가설), 첫 반전 도달시간, entry 이후 MAE/MFE, 회복비율, 추세 지속, 수익·손실, 뉴스 유형. 회복비율은 충격 발생 시 기준가격과 당시 극단값을 고정하고 이후 관측 signed 회복폭/충격 크기, 0분모 null; 최대 1 초과도 가능, 사후 저점으로 기준 변경 금지. 생존/선택 편향과 censor 기록.
- 평균회귀형/추세지속형/고변동횡보형/이벤트형/저유동성형 분류는 관측 결과로만 결정, 종목 고정 label 아님. CT-A~D와 콜풋, 요일, 시장국면별 결과 분리. 단일 실적 급등으로 일반 반전 우위 주장 금지.
- 현재 시장 데이터 0/102, 브로커 계약 확인 0/102, 점수 0/102. 분류 검증만 102/102. 따라서 현재 종목 순위·후보 추천 없음.

## B05 옵션의 경제성
- 계약 총 진입비용 KRW = ask(USD/share)×실제 승수×정수 qty×FX + 진입 수수료/환전/슬리피지(중복계산 금지). 신규 60,000~400,000 KRW, 60k 미만 탐색만; 청산 비용 별도 reserve 및 순손익 반영. 가상 시작자본 5M, 상위 위험한도/동시노출 미동결. 실제 브로커·권리·시각·양방향 호가/size·만기·조정 승수 필수. B reference의 size는 진입 가능 수량 단일 fixture이며 실제 운영에는 bid_size/ask_size 분리·청산 미체결 검사 필수.
- Greeks: delta ∂V/∂S, gamma ∂²V/∂S², theta USD/share/calendar day(제공자 convention 확인), vega USD/share/1%p IV. IV 단위 annualized, IV rank/percentile은 동일 delta/DTE 과거 분포; RV20은 sqrt(252)*SD 일별 log return. 역사 IV 부족 null. 높은 IV를 자동 제외하지 말고 IV vs 활용 가능 움직임 비교.
- 7~21 DTE, |delta| .30~.55, spread≤10% 선호 등 기존 제안은 민감도/계약 품질 항목, 미승인 강제 기준 아님. 반전 점수로 계약 실행 불가를 보상하지 않는다. 가격 대비 비용을 보고, 예산 맞추기 위해 극단적 OTM 선택 금지.
- 조건부 손익 스트레스: V_mid'=max(0,mid+delta*dS+0.5*gamma*dS²+theta*days+vega*dIVpp), Bid'=max(0,V_mid' - spread_abs*stress/2), 순손익=Bid'×승수×qty×exitFX-exitCost-entryCost_total. dS는 사전 명시한 가격 구조까지의 가상 이동/0/불리한 충격; 가격 예측·목표가 아님. IV 유지/-3/-5/+5%p, 1~2일, spread 확대, 갭 전액 손실. 큰 변화·만기 임박 근사 불안정; 재가격 모형과 실제 호가 비교. 사용자에게 이익과 위험 독립 제공. 계약 경제성 score는 실제 분포·정규화 검증 전 null; 초기에는 손익/비용/유동성 벡터만 제시.
- 합성 T21: 진입 261,000원, 기초자산 +$1인데 IV -5%p, 하루, 스프레드 1.5배, 순손익 -74,800원. 실측 아님. 합성 T15~20,24~25 예산/권리/호가/승수/수량 검사. 실제 계약 선택/실측 결과 없음.

## B06 공매도·감마
- SI/float, DTC=SI/동일 기간 ADV, 공표시각과 settlement 구분. short volume은 거래량이며 잔고 아님. CTB/대차 가능 수량은 제공자별 관측, 시장 전체 단정 금지. OI·volume, 만기/행사가별 gamma·승수 구분. signed GEX는 실제 딜러 부호 없으면 unknown; unsigned OI*abs(gamma)*승수는 집중도 대리량이지 순헤지. OI 당일 미공개 소급 금지.
- 과매수 풋의 숏커버링 위험, 과매도 콜의 추가 하방 가속 위험을 별도 evidence/risk flags로 보고. 추가/제거 검증 전 반전 score 직접 중복 가점 금지. 두 모델 신호/결론 독립; CONFLICT flag만. 충돌 관측 ledger는 별도이며 통합 순위·자동 거래/자동 관망 금지. T22로 결과 보존 검사.

## B07 무료 데이터·권리·실행 제약 (공개 문서 확인 2026-12-08)
| 영역 | 공개 문서에서 확인 | 이번 actual 상태 |
|---|---|---|
| Market Data Free | 100 credits/day, 24h 이상 지연, 최대 1년 역사; bulk candles는 단일 일자 다수 심볼, symbol credit 소모 규칙 확인 필요 | 계정/만료/잔여/보존/AI/공개 권리 미검증; API 0 |
| Tradytics | Free API 50/day·5/min으로 안내된 문서와 별도 무료 플랜 소개 페이지의 표현 불일치; 실제 entitlement/endpoint별 지연 확인 필요 | API 0, plan 불명, EOD와 장중 구분 |
| Cboe | VIX 일별 이력, DataShop 별도 historical quote interval 상품, 지연 quote dashboard 자동 추출 금지 | 공개 문서만, 수치 미수집 |
| SEC | EDGAR submissions/XBRL 공개 API, fair access; filing 공표/acceptance와 뉴스 최초 공개 시각 구분 | API 0 |
| FINRA | SI와 short volume 구분 공식 설명 | 실제 최신 SI/공표/대차 미수집 |
| 삼성증권 | 저장소 mPOP 사용자 자료 102행, 개별 계약 미확인 | actual eligibility 0 |
- 기존 B 12/04 인증 호출 metadata는 이전 관측일 뿐 현재 권한 아님. 당시 실제 원자료 미보존 보고; 기존 캐시가 있다고 가정하지 않는다. 102 bulk 조회도 호출수와 credits가 다르므로 1요청=1credit 가정 금지. 실제 free 계정 확인 후 공용 EOD 캐시/동일 요청키/기존 adapter 재사용. 모든 자료 observed/available/retrieved/cutoff 및 권리 operation별 검증. 24h 지연 자료는 과거 cutoff 실시간 신호로 금지. Cboe 화면 자동 스크래핑 우회 금지.
- 비용 0원 목표, 승인 전 LIVE_DISABLED. 실제 원자료 권리/저장 권한 불확실하면 수집 정지. 장중 옵션 실측은 현재 차단, 과거 호가만으로 실제 체결 단정 금지. 신규 데이터 없이 합성·metadata만 수행.
- 기존 P1 순차 1/최대10회 포함 재시도/15s timeout/최대2회 retry/5분 hard deadline, 401/403/429/권리·quota·schema 오류 안전중단; checkpoint/cache/dedupe/cancel/restore. 이번 JS는 API/파일수집·주문 없음, 고정 28개 시험·유한 루프; production adapter 미구현. 기존 수집 안전규격 변경 없음.

## B08 검증 설계 및 실제 실행
- [실험 계획](../proposals/B_experiment_plan_v0.1.md) M0~M7, 초기 vs 확인형, 비용/IV/요일/테마 ablation. 평가기간은 C 독립 설계 및 A/사용자 사전등록 승인 전 null. 1개월 최소 전향 모의 정책 동결 전 성과 HOLD. 콜/풋 비대칭 및 군집 중복 관리.
- 28/28 실제 합성 시험 통과(함수 직접 실행). T05 정상 반전 R=90.6; T06 하락 지속 R=14.25; T07 풋 대칭 확인(계산 대칭만, 실제 성과 대칭 아님); T08 missing context coverage 90, score null, 구간 폭 10; T11~12 LOO/소규모; T13~14 공표 cutoff; T15~25 예산/권리/호가·손실·충돌; T26~28 불량 입력/결측 방지. 모든 수치는 합성.
- 재현: 저장소에서 node "반대매매 분석/results/design/B/code/reference_model.js". 네트워크/인증키 불필요. JSON output과 [저장 결과](../results/design/B/synthetic_test_results.json) 대조. 함수 코드 실행은 이번 JS 도구 환경에서 수행했으며 별도 Node 프로세스에서 실행한 증거는 없음. C가 Node 재현 및 독립 반례 시험 수행. 실제 시장 예측력, 경제적 우월성, 최대낙폭/실현 성과 검증 0건.

## C에게 요청 (독립 설계 제출 후 열람)
- score bounded/missing/공표 시점, signed ER 초기/후기 중복 및 pivot lookahead, theme proxy 자기 포함, 17종목 작은 그룹, signed volume 대리량의 해석, residual 회귀 과최적화, 콜풋 실제 비대칭을 반증.
- quoteGate는 simplified fixture: 별도 bid/ask size, DTE/조정 deliverable, 비용/FX·현재 체인 동시성, 오류 상태(권리 false와 missing 혼합), actual broker eligibility, 현금/exit reserve/위험한도 검토. reference는 실제 사용 가능한 계약 판정/주문 모듈 아님.
- reference score는 미완성 자료 null이므로 부분 관측 점수 중심을 실제 점수로 노출하지 않는 UI, coverage와 신뢰도 분리. CONFLICT가 한쪽 결과를 억제하지 않는지 검사.
- 가중치 25/25/20/20/10, D 50/50, context .6/.4, 수치 문턱/표본 길이와 변수 중복은 가설. 데이터 부족/반전 놓친 사례도 기록, 제약 완화로 손실 숨기지 않는다.

## A에게 남기는 쟁점 및 완료조건
- A 통합 시 점수 구성 및 missing bound schema, 독립 분석 결과/충돌 flag, 시장·테마 reference, 시간정렬·동시성, 공통 예산 및 실제 비용·위험 정책. 반전 신호 자체의 하드 게이트 제거, 계약/권리/자료 실행 게이트 유지. 사용자 결정권과 별개로 AI가 불리한 근거를 명시.
- 제거/별도: RSI/볼린저/5일 수익률 중복 가점, ER/VWAP/구조의 중복, SI/short volume 혼합, signed GEX 임의 추정, 부분 점수 재가중, 요일 강제 진입.
- 공식 데이터/API 권리/계약 적격/실측 역사 및 전향 성과 미확정. 정식 기준/가중치/공통 시험 정책 승인 필요. A/B/C 신규 독립 제출 확인 이전 상호 결론 열람 금지; C 독립 제출 이후 본 연구 패키지 감사 가능. B의 P1 설계 및 합성시험 완료, 실제 전수 분석·파일럿은 BLOCKED. 모든 자료는 별도 연구 폴더에 저장, 기존 감마 기준 수정 없음.

## 근거 URL (공개 문서, 2026-12-08 확인)
- Market Data https://www.marketdata.app/docs/account/plans/free-forever/ ; https://www.marketdata.app/docs/account/data-freshness/ ; https://www.marketdata.app/docs/api/rate-limiting/ ; https://www.marketdata.app/docs/api/stocks/bulkcandles/ ; https://www.marketdata.app/docs/account/data-policies/free-accounts/
- Tradytics https://tradytics.com/docs/pricing ; https://tradytics.com/docs/coverage ; https://tradytics.com/learn/free-stock-market-api ; https://tradytics.com/learn/tradytics-free-plan
- Cboe https://www.cboe.com/tradable_products/vix/vix_historical_data ; https://datashop.cboe.com/option-quote-intervals ; https://www.cboe.com/data/quotes/OPTIONS_QUOTES/options
- SEC https://www.sec.gov/search-filings/edgar-application-programming-interfaces ; https://www.sec.gov/about/developer-resources
- FINRA https://syndication.finra.org/content/short-interest-what-it-what-it-not
- 기존 접근 증거 [B quota probe](../../results/pilot_v0.2/B/prospective/quota_probe_2026-12-04.md) (과거 metadata; 현재 entitlement 아님).
