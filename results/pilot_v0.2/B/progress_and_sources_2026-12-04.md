# 감마스퀴즈 추적기 — B 진행 이력·자료 출처·현재 상태
2026-12-04 KST / 기준 작업 이전 HEAD fd4a3733af2a708aeba5e8908f9d19870c33f0e8. 작성 B. 이 문서는 공개 메타데이터용 통합 인덱스; A/C 독립 산출물의 결과를 열람하지 않았고 미동결 B의 정량 결과를 C에 전달하지 않는다. B/C 공유 대상은 원자료 접근·필드·권리·시점·실패 및 공통 규격이다.

## 1. 사용자 목적 및 운영 조건
- 삼성증권 미국 개별주식 주간 옵션에서 감마 선행 신호의 비용 차감 순성과와 손실 위험 개선 검증. 롱 콜 연구 우선. 실거래/자동 주문 없음, 추가 구독 비용 0원. P/I/H_time/T/R을 분리, dealer sign unknown. 위험 예산·청산 규칙 사전등록, 실제 호가 손익과 모형 결과 구별.
- [universe.csv](../../../universe.csv) / [metadata](../../../universe_metadata.json): 2026-12-04-mpop-v1, 사용자 제공 mPOP 12장 102개 종목, 중복 0, 개별 계약 제한과 독립 브로커 총수 미확인. 원시 캡처 비공개. 고정 시험 AAPL TSLA BAC RGTI SMR(목록 확인), QUBT ACHR(연구 전용). 2024 개발/2025 검증/2026-01-02~11-30 C 독립 평가, 12-01~03 탐색, 12-04 이후 동결 후 실제 미래 관측만 전향 평가.

## 2. 변경 이력 (기존 Git 기록)
| 단계 | 완료 및 보존 위치 | 실제 검증 상태 |
|---|---|---|
| B 독립 설계 | reviews/B_independent_model.md, d8f29b589c65f3b4ddd7aed7b80f382c119d1291 | 모델 가설, 데이터 미실측 |
| B-01~08, C 데이터 계약 | review_prompts/review_B_quant.md, research/B_C_historical_data_contract.md | 시장 VIX/IV, 시간·만기·반례 협업 기준 |
| mPOP 목록 | e8e7a4b00531e3ddc78a0c7129e928c45da2508a | 102개 사용자 자료 기반 |
| 주간 옵션 시험 개정 | f13b7b43e0aba1fc4134251da688d8ed284a5760 | B-R01~16, A/B/C 규격, T21+BT7+WT8 |
| B 착수 | ddeac2fe54997f0308a2f853f883880a5b498741 | smoke 9개 세부 통과 |
| B reference tests | 89e90335d80c60777b104100fbf231b26d4048a7 | 36개 가상 fixture, 32 PASS/4 BLOCKED(T06,T17,WT01,WT08); 9개 중복 합산 금지 |
| 최근 데이터 P1 | 915de1d28d86fbe4d84876cf3e91af99d2f87f96 | 7종목 공개 체인 접근성, 10 gate fixture 통과, 실제 모의거래 미실행 |
| API 인증 | fd4a3733af2a708aeba5e8908f9d19870c33f0e8 | MD RGTI 6계약/1credit, TD RGTI 10계약/1call, 최신 10계약/1call, 로컬 PC 실제 통신 |
| 본 회차 | [quota probe](prospective/quota_probe_2026-12-04.md), [MD ledger](prospective/marketdata_quota_probe_2026-12-04.csv), [TD ledger](prospective/tradytics_quota_probe_2026-12-04.csv) | MD 4484계약/7credit, TD 2524행/4call(부분), 원자료 미보존 |
| 보존 기준 | research/data_retention_and_quota_P1.md | 약관 확인, 로컬 저장 설계만. 실제 collector/보존 실행 전 |

## 3. 출처 인덱스 (조회 경로, 실제 수신 여부, 보존 여부)
| 데이터 | 실제 출처/문서 | 현재 상태 |
|---|---|---|
| 브로커 모집단 | 사용자 mPOP, 삼성증권 https://www.samsungpop.com/ux/kor/trading/foreignOption/guide/usaOptionInfo.do | 종목 ID 및 근거 파일만 저장 |
| 현물 역사 예시 | https://www.statmuse.com/money/ask/rgti-stock-price-in-jan-2025 | 선택 사례 확인/파생 계산 기존 checkpoint_02.md; 7종목 OHLCV 전 기간 미확보, 2025 노출 기록 |
| VIX | https://fred.stlouisfed.org/data/VIXCLS ; https://alfred.stlouisfed.org/series/downloaddata?seid=VIXCLS ; https://www.cboe.com/tradable-products/vix/vix-historical-data | 일부 공개 표 확인, 일괄/vintage 미확보. 당일 최종 VIX 16:00 ET cutoff 조인 금지 |
| 공식 SI | https://otce.finra.org/otce/equityShortInterest | 경로 확인, 잔고/공표/float 원자료 미확보 |
| 공식 옵션 OI/volume | https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/daily-open-interest ; https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/volume-query-batch-processing | 문서·배치 경로 확인, 실제 역사 배치 미확보 |
| 공개 최신 체인 | https://optionscout.ai/option-chain/rgti (동일 경로 다른 7종목); https://chartexchange.com/symbol/nasdaq-qubt/optionchain/ ; https://marketchameleon.com/Overview/RGTI/OptionChain/ | 5개 부분, BAC 시점 불일치, QUBT 대체 일부; 원자료 보존·자동 조회 권리 미확인 |
| Market Data 체인 | https://www.marketdata.app/docs/api/options/chain/ ; https://api.marketdata.app/v1/options/chain/{ticker}/?date=2026-12-02&dte=0-30 | 인증/7개 4484계약 수신, 원자료 파일 없음. 체험/Free 보존 규칙 분리 |
| Tradytics 체인 | https://tradytics.com/docs/options-contracts/options-chain ; https://tradytics.com/api/public/v1/options/chain (sanitized query in quota probe) | 인증/2524행, TSLA 미완료, 원자료 파일 없음 |
| 기타 역사 후보 | https://www.dolthub.com/repositories/post-no-preference/options ; https://datashop.cboe.com/option-trades | 실제 무료 기간/권리 미확보 |

Market Data 응답 필드: s, optionSymbol, underlying, expiration, side, strike, firstTraded, dte, updated, bid, bidSize, mid, ask, askSize, last, openInterest, volume, inTheMoney, intrinsicValue, extrinsicValue, underlyingPrice, iv, delta, gamma, theta, vega. Tradytics: contract,type,strike,expiry,dte,bid,ask,mid,last,volume,open_interest,iv,delta,gamma,theta,vega,underlying_price,updated_at; data/next_cursor/next_url/meta. 수신 여부 ≠ 전체 행 non-null/정확성. 키는 문서에 미기록, 원시 옵션 행은 공개/로컬 파일로 저장하지 않음.

## 4. 최신 실측 및 제한
- MD: 7 요청, 4484계약, 3337 양수 비비교차 호가, 4466 gamma+OI non-null; 7credits, 마지막 99992/100000. 일반 Free 기준 보수 9credit/7개(계약당 ceil(n/1000)); AAPL 0차감 이유 미검증. 100000 한도는 Trader Trial에 부합, 실제 plan/만료 확인 필요. 최초 1credit 포함 총8. MD 일반 Free 100/day, 최소24h 지연, 역사 최대1년.
- TD: 4회, 2524행, RGTI/AAPL pagination 완료, TSLA 첫 페이지만. 44/50/day, 마지막 1/5/min; 최초2 포함 총6. 데이터 시각 16:00 ET 이후 값 존재, 16:00 cutoff 입력 금지. 두 공급자의 RGTI gamma/OI non-null 건수 차이 확인, 계약별 동일성/값 검증 미실시.
- 원자료 보존: 지금까지 0개 파일. 메모리 조회 및 건수/필드/쿼터 기록만. 원자료 재요청 없이는 복원 불가. MD 체험→Free 전환시 체험 원자료 삭제 의무; Free 데이터만 계정 열린 동안 허용된 개인 저장 가능. TD 보존 권리 별도 확인. 공개 repo에 원자료·키 저장 금지.
- 실증 상태: M0~M7 전체 기간 미실행, P/I/H/T/R 운영 점수 미동결, 실제 장중 옵션 호가 및 비용/계약별 제한 미확인, 7종목 전향예측/102개 전수 감시/주간 순성과 HOLD. 공통 모의 예산 미동결. C의 평가 성과 열람하지 않음.

## 5. 다음 실행 순서
1. 사용자 계정 대시보드에서 Market Data 현재 plan/만료 확인, Tradytics API 보존/사용 권리 확인. 원자료 삭제 조건 및 개인/공유 범위 C 감사.
2. 허용된 개인 PC 로컬 저장/요금제별 디렉터리/manifest/쿼터 ledger 구현. 소량 재조회로 원자료 저장·해시·스키마·재호출 차단 검증. 체험자료 영구 보존을 목표로 재다운로드 금지.
3. 7종목, 12월 이후 접근성 시험. 과거 개발/검증 기간의 자료는 권한/실제 범위 재검증; C 평가기간 미사용. 102 종목 확대 전에 free quota와 실제 수집률 확인.
4. 공통 모의 예산·비용·계약/청산 정책 A/C와 고정 후 모델 동결; 이후 관측만 평가. 과거 장중 호가 없으면 정식 주간 옵션 성과 HOLD.
5. 매 실행 후 quota, 커버리지, 원자료 저장 여부, 권리·실패, 시각, 버전을 기록. 자동 스케줄·수집기는 아직 설치하지 않음.
