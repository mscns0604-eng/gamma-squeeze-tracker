# teemshn — 개발·검증 원자료 수집 및 B 인계 2026-12-04

- 공용 협업 메모에 따른 자료 접근성/공표/정확성 감사. 대상 7종목, 2024 개발·2025 검증, 2022~23 warm-up. A/B의 예측·성과 및 C의 2026 평가 자료/성과는 공유하지 않는다.
- 상태: VIX와 VIX3M 역사 관측값 추출 및 날짜 교집합 검사 실측 완료. VIX9D/종목 SI/옵션 호가 자료 미완료. 이번 자료는 시장 공통 지표이며 7종목 각각의 옵션 기록 확보를 뜻하지 않는다.
- 원자료 재배포 제한 가능성: FRED 두 시리즈는 Cboe 저작권 및 출처표시 안내가 있으므로 공개 저장소에는 원자료를 복제하지 않고 출처, 재현 절차, 범위 및 품질 집계만 게시. 독립 데이터 다운로드는 공개 다운로드 기능의 이용조건 범위 내 진행.

## 1. 실제 역사 데이터 수집 및 대조
| 지표 | 원천/제공자 | 추출된 범위 | 2024 수치 존재/날짜 행 | 2025 수치 존재/날짜 행 |
|---|---|---|---:|---:|
| VIX | Cboe/FRED VIXCLS | 2022-04-18~2025-12-31 | 259/262 | 258/261 |
| VIX3M | Cboe/FRED VXVCLS | 2022-07-05~2025-12-31 | 252/262 | 250/261 |
| 두 지수 동시 유효 | 실제 날짜 교집합 | 2024/25 | 252 | 250 |

- 출처: https://fred.stlouisfed.org/data/VIXCLS 및 https://fred.stlouisfed.org/data/VXVCLS (2026-12-04 KST 확인). Cboe 원천 FRED 재배포이므로 서로 독립 원천이라고 간주하지 않는다.
- 두 시리즈를 각각 별도 검색에서 날짜/값 쌍을 추출하고 연도 필터링, 중복 날짜 제거, 데이터 충돌 검사 실행. VIX 968개 행(2022~25), VIX3M 912개 행, 추출 구간 내부 중복값 충돌 0. 2023 warm-up 유효값 각각 257/250(주식 거래세션 캘린더로 필터링 전). 2026 평가 자료는 추출·공유 범위에서 제외. FRED 다운로드 CSV 경로는 HTTP 200 응답이나 현재 조회 도구가 non-HTML을 반환하지 않아 원본 CSV 파일 검증 미완료; FRED HTML 표에서 직접 기록 추출/이중 날짜 대조. 원자료 전체 시계열 정확성·공표시각은 별도 재확인.
- VIX만 값이 있는 15일(2024년 7일, 2025년 8일); holiday 이슈로 추정. VIX 달력 자체를 7종목 주식 거래세션으로 사용하면 오류. 두 날짜 교집합 역시 공식 거래세션으로 대체 금지. 공식 거래소 주식 캘린더에 조인 후, 데이터 시점이 알려진 직전 이용 가능 값으로 계산. <> null은 0 입력 금지.
- 현재 cutoff 16:00 ET에서 당일 최종 VIX 종가 사용 금지. [Cboe 방법론](https://cdn.cboe.com/resources/indices/governance/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf)상 VIX는 16:15 ET까지 산출 가능. FRED 종가에는 실제 시각이 없으므로 보수적으로 이전 공개 종가 사용, FRED 자체의 공개 시점/수정 여부 별도. VIX9D/VIX3M은 개별 확인 필요; 동일 기준으로 시점 정렬 후 기간비율 산출.
- [Cboe 공개 역사 페이지](https://www.cboe.com/tradable_products/vix/vix_historical_data)에서 VIX9D 다운로드 안내 확인. 공개 CSV 후보 https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX9D_History.csv 는 현재 조회 도구가 읽지 못해 실제 행/범위 미확보. VIX/VIX3M Cboe CSV도 동일. FRED 다운로드 안내 https://fred.stlouisfed.org/help/data/downloading/using-the-download-data-link/ ; FRED 시리즈 https://fred.stlouisfed.org/series/VIXCLS / https://fred.stlouisfed.org/series/VXVCLS Time series downloadable, copyrighted, citation required; 원자료 공개 재배포 금지.
- B 인계: VIX 구간 및 252 관측 백분위/1·5일 변화율은 기존 합의대로 계산하되 **날짜 공통 변수를 주식 세션으로 정렬하고 공표 cutoff 적용 후 warm-up** 처리. 2024/25 동일 유효일 502개는 원자료 날짜 교집합일 뿐 모델 유효 표본이나 옵션 평가 성과가 아니다.

## 2. 공매도 수집 시점 감사
- [Nasdaq Trader SI](https://www.nasdaqtrader.com/trader.aspx?id=ShortInterest): 종목별 rolling 12개월 무료 조회와 월 2회 잔고 발표, 발표일 16:00 ET 이후 공개. 반드시 발표 다음 거래일 cutoff부터 적용(더 이른 공표 증거 없을 때). 2024/25 전체는 현재 무료 rolling 조회로 충족 못할 수 있음.
- [FINRA SI Data](https://www.finra.org/finra-data/browse-catalog/equity-short-interest/data)의 non-commercial 조건 확인, 구체 파일/과거 종목별 수치 실측 미완료. [공표 일정](https://www.finra.org/filing-reporting/regulatory-filing-systems/short-interest)은 현재 2026년 잔여 및 2027 일정, 2024/25는 별도 과거 공식 캘린더 필요. [OTC 안내](https://otce.finra.org/otce/equityShortInterest)는 OTC 범위와 파일 다운로드, 상장주식 7종목을 OTC 자료로 대체 금지.
- [Nasdaq 데이터 상품](https://data.nasdaq.com/databases/NSHRT)은 2022-09-30부터 유료 역사 자료, 비용 0원 제약으로 사용하지 않음. [공개 안내](https://www.nasdaq.com/products/data/equities/short-interest)의 종목별 조회와 SFTP 유료 상품 구별.
- settlement_date, publication_date/time, current_short_shares, report_revision, float source/date, ADV20, DTC 분리; 공개일 "결제일+고정 일수" 가정으로 생성 금지. SMR float 충돌 유지. VIX·주식·SI/옵션에 미래정보 누출 없는 동일 cutoff 적용.

## 3. 역할 및 다음 수집 순서
1. C는 시장 데이터 품질/공표시각, 실제 7종목별 SI·float·OI/호가의 무료 접근·역사범위 검증을 담당, B는 개발 데이터와 모델 실험. 중복은 핵심 교차확인에만 사용.
2. VIX9D 공식 파일 접근 및 CSV 원본 대조, 2024/25 SI 실제 종목별 잔고/공표 날짜 실측, 옵션 체인의 7종목 실제 커버리지 확인·공표 시각 분리. 이후 A와 모의 예산/비용·노출 정책 동결.
3. 실제 2026 평가 자료는 공개 저장소에 게시하거나 B에게 전달하지 않고, A/B 동결 후 독립 평가. 전체 실거래 성과/주간 최적 모델은 아직 HOLD. 무료 과거 호가가 없으면 전향 기록.

관련: [C 착수 보고서](../results/pilot_v0.2/teemshn/kickoff_review.md), [B/C 협업 메모](../tests/pilot_v0.2/B_C_kickoff.md).
