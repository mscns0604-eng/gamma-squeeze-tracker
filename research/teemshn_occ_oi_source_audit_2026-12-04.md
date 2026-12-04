# teemshn — OCC OI 원자료 접근 추가 검증 2026-12-04

[2차 수집 인계](teemshn_data_handoff_phase2_2026-12-04.md) 후 계약별 OI의 무료 자료 확보 여부를 추가 실측했다. A/B 결과 및 2026 잠금 평가 기간 원자료/성과를 공개하지 않는다.

- OCC [Daily Open Interest 공식 배치 안내](https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/daily-open-interest)에 기재된 `https://marketdata.theocc.com/daily-open-interest?reportDate=MM/DD/YYYY&action=download&format=csv`에 읽기 전용 헤더 조회(4KB 제한).
- 2024-06-03 요청 HTTP 200, 2025-06-02 요청 HTTP 200, 2026-12-03 신규 출처 점검 요청 HTTP 200. 반환 제목은 각각 해당 월 Daily Open Interest. 2024년 헤더 실제 확인: Date / Equity Calls Puts Total / Index-Other Calls Puts Total / Debt Calls Puts Total / Futures Total / OCC Total. **시장 전체 상품군 집계**이며 종목·strike·expiration·C/P별 계약 OI가 아님. 조회 날짜 이후 같은 월 행도 포함되므로 cutoff 주의. 원시값은 미게시.
- [OCC Series Search](https://www.theocc.com/market-data/market-data-reports/series-and-trading-data/series-search?symbol=A&symbolType=U)는 계약별 만기·strike·OI를 제공하고 이전 거래일 settlement 기반이라고 안내. 현재 스냅샷 출처 후보는 확인했으나 2024~25 역사 스냅샷 제공 범위 미확인. 현재 OI로 과거를 대체 금지.
- [OCC Volume Query](https://www.theocc.com/market-data/market-data-reports/volume-and-open-interest/volume-query)는 지난 24개월 종목/기초자산·계정유형·콜풋 거래량 쿼리 안내. 계약 OI와 구분. 현재 기준 2024년 대부분 접근 미확보. 별도 데이터 가용성 검증 필요.
- [Cboe historical contract NBBO](https://datashop.cboe.com/option-quote-intervals) 유료 자료; 추가 비용 0원. [Syncster 공개 연구 데이터 후보](https://huggingface.co/datasets/syncster-data/historical-market-data)는 1분 옵션 **bar** 및 OI 등 소개, 전체 66.9GB, license other/정확성 미보장. 원천 권리·7종목별 필드·시점/호가/범위 미확인. 구매·대용량 다운로드·실거래 없음. bar 종가를 bid/ask로 대체 금지.

결론: OCC 정식 과거 집계 OI의 접근은 성공했지만 **M4~M7의 개별 계약 OI 역사 자료 및 L3 실거래 가능한 과거 호가 확보는 HOLD**. 시장 집계를 개별 OI로 사용하거나 DoltHub의 vol을 거래량으로 간주하지 않는다. 주간 옵션 실제 bid/ask·OI 시점·size가 확보된 합법적 미래 스냅샷은 prospective_data_protocol.md에 따라 별도 관측, 후행 결과 검증. 
