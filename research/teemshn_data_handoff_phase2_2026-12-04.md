# teemshn — 원자료 수집 2차 인계 (2026-12-04)

- 사용자 계속 진행 지시에 따라 2024 개발/2025 검증 자료만 실측. 현재 2026 잠금 평가 결과, A/B 예측 및 성과 미열람·미공유.
- 공개 원자료 읽기 전용 조회를 실제 실행. 코드/출처/커버리지/해시/일정만 공유하고 저작권·권리 제한 확인 전 원자료 전체는 공개 GitHub에 복제하지 않는다.
- [1차 인계](teemshn_data_handoff_2026-12-04.md)의 CSV 접근 미확보 상태를 아래 결과로 갱신한다.

## 1. Cboe VIX 공식 파일 직접 수집 성공
| 지수 | 2023 유효 | 2024 유효 | 2025 유효 |
|---|---:|---:|---:|
| VIX | 257 | 259 | 258 |
| VIX9D | 250 | 252 | 250 |
| VIX3M | 250 | 252 | 250 |
- 공식 CDNs [VIX](https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv), [VIX9D](https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX9D_History.csv), [VIX3M](https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX3M_History.csv) HTTP 200. DATE,OPEN,HIGH,LOW,CLOSE 확인. 2022-12-01~2025-12-31 범위 필터 후 hash 기록. 2026 행은 출력·분석·공유 대상 아님.
- VIX/VIX3M 2024/25 연도별 관측 수 및 두 표본 종가가 1차 FRED 추출과 일치. FRED와 Cboe는 동일 원천이므로 독립 공급자 증거 아님. VIX9D 신규 원자료 확보.
- 16:00 ET 입력 cutoff에 당일 최종 종가 소급 사용 금지. 이전 공개 종가 기본, 공식 주식 거래일 캘린더로 정렬, 1/5일 및 직전 252개 warm-up, VIX9D/VIX·VIX/VIX3M 동일 관측 기준. 공표시간별 별도 증거 없다면 보수적 lag. FRED로부터 원본 CSV 추출 불가했던 문제 해결(직접 공표 파일 활용). VIX 데이터는 실제 옵션 수익 성과 아님.

## 2. FINRA 공매도 잔고 공식 API 수집 성공
- 공개 [공식 consolidated dataset](https://developer.finra.org/docs), endpoint `https://api.finra.org/data/group/otcMarket/name/consolidatedShortInterest`: 7개 모두 200, ticker별 2024/25 48개 결제일, 총 **336개**. 2024-01-12~2025-12-31; 중복 결제일 0. 7개 모두 잔고 주수 및 FINRA DTC 값 확보.
| ticker | 2024 | 2025 | total | revisionFlag 표시 건수 |
|---|---:|---:|---:|---:|
| AAPL | 24 | 24 | 48 | 2 |
| TSLA | 24 | 24 | 48 | 3 |
| BAC | 24 | 24 | 48 | 0 |
| RGTI | 24 | 24 | 48 | 0 |
| QUBT | 24 | 24 | 48 | 0 |
| ACHR | 24 | 24 | 48 | 0 |
| SMR | 24 | 24 | 48 | 0 |
- API 주요 실측 필드: symbolCode, settlementDate, currentShortPositionQuantity, previousShortPositionQuantity, averageDailyVolumeQuantity, daysToCoverQuantity, marketClassCode, revisionFlag, stockSplitFlag. **float 및 publication timestamp 없음**. FINRA DTC 공표값과 기준서 SI/ADV20 파생 DTC는 구분.
- AAPL 정정 표시 2024-04-30/2025-01-15; TSLA 2024-02-29/2024-04-30/2025-11-28. 당시 최초 발표값 복원 불가시 해당 발표 시계열을 vintage 미확인/strict point-in-time HOLD, 별도 정정후 탐색 결과만. 공표 당시 값과 현재 API값 동일하다고 가정 금지.
- 2024 및 2025 Nasdaq 공식 거래 달력 PDF에서 purple outlined square(공매도 발표 예정일) 벡터 및 날짜 글자 위치 추출, 각 연도 24개 발표 표식(범례 제외). FINRA 결제일 다음·다음 결제일 이전 유일 표식 연결로 48회 중 47회 예정일 확인. [2024 달력](https://www.nasdaqtrader.com/content/technicalsupport/2024tradingcalendar.pdf), [2025 달력](https://www.nasdaq.net/PublicPages/assets/MyMID/Trade_Calendar_2025.pdf). [공통 예정일 매핑](teemshn_si_scheduled_publication_2026-12-04.csv) 48행. 마지막 2025-12-31 잔고는 2026 공표 대상이므로 2025 검증 입력에서 제외하며 날짜 미확인 상태 유지.
- FINRA 공식 문서의 Consolidated Short Interest 섹션은 발표일 ET 16:40까지 dataset 제공이라고 명시하고, [Nasdaq](https://www.nasdaqtrader.com/trader.aspx?id=ShortInterest)은 발표일 16:00 이후 제공. 예정일 이후 첫 주식 거래일 16:00 cutoff부터 적용하는 **예정일 기반 보수적 탐색**; 실제 배포/정정 시각의 당시 증거 없이는 strict PIT 성과로 인증하지 않음. 2024 말 발표분이 2025로 넘어가는 경계 확인.
- 현재 float denominator 및 역사 float source 미확보. SMR 분모 상충은 계속 HOLD. 원자료 이용조건 확인 전 재배포 금지. [FINRA Data](https://www.finra.org/finra-data/browse-catalog/equity-short-interest/data) 비상업적 이용 조건 확인 필요.

## 3. DoltHub 역사 체인 데이터 실제 조회: 부분적, 주간 수익 검증 불가
- [데이터베이스](https://www.dolthub.com/repositories/post-no-preference/options), [공개 SQL API 문서](https://www.dolthub.com/docs/products/dolthub/api/v1alpha1/sql/) 읽기 전용 조회 성공(HTTP200, status Success). AAPL 2024-06-03 실제 row 1개 조회해 schema 확인.
- 선택 날짜 2024-06-03/2025-06-02/2025-11-03 × 7종목 =21 ticker-date. 실제 9개(3개 종목 AAPL/BAC/TSLA) 확인, 총 1244 계약 관측 행, bid>0·ask>=bid 조건 1225행. 4종목 RGTI/QUBT/ACHR/SMR은 3표본 날짜에서 행 없음(전 기간 데이터 부재 확정 아님).
- 3개 날짜에 동일 주 금요일 만기 행 **0**. 별도 expiration 그룹 조회로 가장 이른 만기가 각각 2024-06-14/2025-06-13/2025-11-14임을 확인. B 연구용 다음 주 만기 비교만 부분 가능. 날짜 단위 표본에서 거래 시각/size/승수·조정계약 정보 불명. OI 및 volume 필드 없음.
- schema: date, act_symbol, expiration, strike, call_put, bid, ask, vol, delta, gamma, theta, vega, rho. vol은 제공자 정의(IV 후보) 확인 전 거래량 처리 금지. 주간 계약/OI/실제 장중 체결 호가 검증 불가능; 시점·권리 확인 전 모형 스냅샷 연구도 보류, 현재 미확인.
- 실제 coverage 세부/만기 날짜와 쿼리 재현 소스는 [phase2 metadata](teemshn_source_coverage_phase2_2026-12-04.json). 실제 옵션 수익성(L3), OI 기반 감마(L2) 모두 HOLD.

## 4. B/A 인계 및 다음 단계
- B: VIX 3개 공식 원본, FINRA 7개 공매도 직접 공개 API 조회 경로 + 시점/정정 위험 확인. 독립 지표 산출에 활용하되 cutoff 및 provenance 필수. 동일 주 금요일 옵션은 DoltHub 표본에서 미확인. [재현용 수집 코드](code/teemshn_public_source_probe.py)는 기본 모드에서 원시 데이터 복제 없이 메타데이터만 출력한다. 호출 한도 및 권리 확인 후 사용.
- C: 실제 공표일·정정 전 데이터, 역사 float 및 OCC 계약별 OI/진입청산 호가 추가 검증. 전향 규격과 동일 7종목·동일 스키마로만 연구. A와 공통 모의 정책 동결 전 주간 자본 성과 HOLD. 모델/예측/2026 평가 결과는 공유하거나 동결 전 열람하지 않는다. 
