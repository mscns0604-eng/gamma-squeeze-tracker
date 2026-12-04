# B 1차 자료 접근 점검 (2026-12-04)

상태: 착수 / 부분 확인, 실제 7종목 백테스트 및 최종 옵션 순성과 HOLD. 2026 평가기간의 성과는 조사하지 않았으며 A/C 결과 미열람. 본 파일은 동결 최종 보고서가 아니다.

| 출처 | 실제 확인 | 한계 |
|---|---|---|
| Cboe VIX historical data | 공식 VIX 및 VIX9D 일별 자료 링크 열람 | 2024/25 전량 수집 및 VIX3M 미확인; 재사용 권한/시점 검증 필요 |
| FRED VIXCLS | 2024-01-02, 2025-01-02의 일별 값이 공개 테이블에 존재함을 확인 | 실제 당시 공개 시각/개정 여부 미검증; 16:00 ET 입력으로 당일 최종값 사용 금지 |
| OCC daily OI | 공식 CSV 배치 예제 및 필드 확인 | 실제 파일/2024~25 계약별 보존 범위·공표 시간 미확인 |
| FINRA Equity Short Interest | 공식 다운로드/API 경로 안내 확인 | 원자료/공표일/float 결합 미확보 |
| DoltHub post-no-preference/options | 공개 목록의 체인/호가/Greeks 설명 확인, 원본 페이지 본문 미열람 | 실제 종목/기간/라이선스 및 호가 시각 미확인; EOD 호가만으로 개장 5분 이내 ask 또는 장중 청산 검증 불가 |
| Cboe DataShop | 시간대별 NBBO 및 옵션 거래 상품 설명 확인 | 유료 상품, 무상 파일 확보 못함 |
| 7종목 현물 OHLCV | 공급자 데이터 및 이용조건 실측 미완료 | M0~M7 전기간 미실행 |

출처:
- https://www.cboe.com/tradable-products/vix/vix-historical-data
- https://fred.stlouisfed.org/data/VIXCLS
- https://www.cboe.com/tradable_products/vix/faqs
- https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/daily-open-interest
- https://otce.finra.org/otce/equityShortInterest
- https://www.dolthub.com/repositories/post-no-preference/options
- https://datashop.cboe.com/option-trades

중요 시점 문제: VIX 산출은 16:15 ET까지 이루어질 수 있으므로 16:00 ET cutoff에는 당시 공개 확인된 이전 관측만 사용. 일별 최종값만 있는 경우 이전 거래일의 공개 확인된 값으로 조인하거나 별도 cutoff 모델로 분리. VIX9D/VIX3M도 각각 공개 시각 확인. C에게 공통 재현 및 감사 확인 요청. 이 발견은 기준서 변경 승인 요청이 아니라 기존 cutoff 규칙의 구체 적용이다.
