# teemshn 계약별 OI·과거 옵션 호가 접근 감사 (2026-12-04 KST, phase 3)

## 결론

- 연구 지속 / 실제 주간 옵션 순성과와 감마 추가기여 검증 HOLD. 사용자 비용 0원·실거래 금지·A/B 독립 제출과 2026-01-02~11-30 C 잠금 유지.
- 실제 공개 API 메타데이터 조회로 7종목 × 2024/2025 만기연도 14개 옵션 OHLCV 파일을 확인했다. 관측 거래일 범위·완전성·정확성은 아직 검증하지 않았다. 만기연도 파일은 관측연도 파일이 아니다.
- 계약 OI 후보도 실제 디렉터리와 스키마가 존재하지만, 7종목×연도 커버리지 및 OI의 시점 정의가 확인되지 않았다. 호가가 없는 분봉을 실제 진입 ask/청산 bid로 바꾸지 않는다.
- 가격/수익/2026 홀드아웃 원자료는 열람하거나 저장하지 않았고 A/B 결과 미열람. 공급자 허용범위 미확인 원자료의 공유·저장 금지. 새 가중치 및 운영정책 승인 없음.

## 1. 실제 확인한 공개 데이터

[Syncster](https://huggingface.co/datasets/syncster-data/historical-market-data) revision eff0dac55d843b3b83caec819efa213021a3e3e5.
- API: https://huggingface.co/api/datasets/syncster-data/historical-market-data/tree/main/data/options/1m/{ticker}
- Schema metadata: https://datasets-server.huggingface.co/info?dataset=syncster-data%2Fhistorical-market-data&config=options (또는 open_interest).
- 14개 파일 합계 625,748,312 bytes. 파일을 다운로드하지 않았다.

| 종목 | 2024 만기 bytes | 2025 만기 bytes | 군 |
|---|---:|---:|---|
| AAPL | 63981770 | 76860039 | 브로커 종목 확인군 |
| TSLA | 157101795 | 244315852 | 브로커 종목 확인군 |
| BAC | 13115316 | 13526969 | 브로커 종목 확인군 |
| RGTI | 746744 | 20992903 | 브로커 종목 확인군 |
| SMR | 1834748 | 10595716 | 브로커 종목 확인군 |
| QUBT | 980200 | 9968297 | 연구 전용 |
| ACHR | 1574937 | 10153026 | 연구 전용 |

분봉 필드: UTC ts, underlying, expiry, right, strike, open, high, low, close, volume. bid/ask/size, quote timestamp, OI, IV/Greeks, 조정계약 및 multiplier 부재. 개별 체결 OHLC는 스프레드/실행 가능성을 관측하지 않으므로 경로 진단(장중 고저 순서도 미상) 후보만. 계약 선정 당시 전체 상장 체인·미거래 계약 여부 미확인.

계약별 OI: `data/other/open_interest/part-0000~0006.parquet` 7개, 2,251,687 bytes. Viewer metadata는 전체 895,020 rows. date, strike, right, open_interest, underlying, expiry. 공표 timestamp/수정 vintage/승수 없음. [공식 필터 문서](https://huggingface.co/docs/dataset-viewer/filter)에 따라 AAPL과 2024~2025 날짜 제한 공개 filter GET을 시도: 첫 요청 422, 정정 1회는 12초 read timeout. 이후 중단. 표본 OI 및 결과값을 얻지 못했으므로 895,020건을 파일럿 확보 데이터로 주장하지 않는다. 카드의 research/education 문구와 license=other는 원천 공급자 권리·팀 공유 허용을 증명하지 않는다. 추가 원자료 다운로드/저장/모델 사용은 확인 이후.

## 2. 다른 자료원 교차 검증

| 공급원 | 확인한 범위/필드 | 파일럿 판단 |
|---|---|---|
| Kaggle Kyle Graupe AAPL/TSLA | 실제 metadata API HTTP 200: AAPL Q1 2016~Q1 2023 (v4), TSLA Q1 2019~Q4 2022 (v1), CC0 표기 | 2024/25 없음; 다른 GitHub 안내의 2025 주장과 불일치. 원출처 우선. 기간 외 연습 후보, 미다운로드 |
| Tradytics | API chain NBBO/OI/Greeks, 문서상 2026-11-06 이후 EOD chain만, 무료 50 calls/day, 5/min, limit 1000/page; 별도 flow history 2022부터 | 2024/25 전체 chain 불가. prospective 후보. 키·권리·시각·페이지네이션 점검 전 미사용, 2026-11 holdout 값 미열람 |
| FinzData | EOD bid/ask, OI, IV, Greeks/volume, free key 최근 rolling 12개월, 개인 연구/백테스트; 재배포 별도 권리 | 2024/25 full 개발·검증 불가. 2026 확보 후보(모델 동결/독립 제출 후 C만); prospective EOD 후보. 키 없음, 행 단위 접근 미검증 |
| Alpaca | 2024-02 이후 historical options; free indicative quote는 실제 OPRA 호가가 아님, OPRA 구독 필요 | 무료 실제 순성과 불가; 장중 indicative 탐색만 (미호출) |
| Alpha Vantage | HISTORICAL_OPTIONS premium, 2008 이후 | 무료 전체 7종목 접근 미확인/유료 금지 |
| Cboe DataShop | NBBO/size/quote datetime, 옵션 OI/Greeks 선택 구매품 | 적합한 구조 참고, 구매하지 않음 |
| DoltHub (phase 2) | 3개 날짜에 1244 rows, 1225 bid>0 ask>=bid; 당주 만기 0, 시각/size/OI 없음 | 목표 순성과 불가 |

원출처:
- https://www.kaggle.com/api/v1/datasets/view/kylegraupe/aapl-options-data-2016-2020
- https://www.kaggle.com/api/v1/datasets/view/kylegraupe/tsla-daily-eod-options-quotes-2019-2022
- https://tradytics.com/docs/options-contracts/options-chain ; https://tradytics.com/docs ; https://tradytics.com/learn/free-stock-market-api
- https://finzdata.com/options-eod-data ; https://finzdata.com/pricing
- https://docs.alpaca.markets/us/docs/historical-option-data ; https://www.alphavantage.co/documentation/
- https://datashop.cboe.com/option-quote-intervals ; https://datashop.cboe.com/faqs (Cboe 전일 OCC 종가 OI를 당일 시작 기준 사용; 해당 정의를 다른 공급자에 자동 적용 금지)

## 3. A/B에게 전달하는 시험 게이트 (기존 규격 변경 아님)

| 게이트 | 합격 증거 | 실패 처리 |
|---|---|---|
| G1 계약별 OI | ticker+contract_id 혹은 표준승수·조정 포함 검증된 series key, OI as-of 및 최초 이용 가능 시간, cutoff 이전 공표 | OI/GEX null; dealer sign unknown 유지 |
| G2 가격·체인 | 선정 cutoff의 상장 계약 전체 범위, 실제 주간 만기, 최소한 동일 시각 현물/IV/Greeks 및 계약 적격성 | 선정 불가/미측정, 사후 대체 금지 |
| G3 진입/청산 | t+1 개장 후 5분 내 첫 유효 ask, size와 quote time; 사전 청산정책의 실제 다음 bid, size 및 허용 마감 | net PnL/ROI null; no_trade와 결측 구별. EOD 단일 호가로 장중 규칙 대체 금지 |
| G4 경제성 | 비용/슬리피지/승수 동결, A/C 동일 모의예산 노출정책 사전등록 | 주간 portfolio HOLD |
| G5 판정 | 공통 분모, 동일 계약/정책/비용·기간, 감마 포함/미포함 비교 및 주차 블록 불확실성 | 목표 성과 HOLD; 시뮬레이션/대리 라벨을 실제 수익으로 표현 금지 |

다음 진행: A/B는 VIX·SI·현물 L0/L1 및 사전등록된 ablation을 계속하되 SI 공개일/vintage 확인, 결측 명시. C는 Tradytics/FinzData를 prospective 후보로 두고 사용자 직접 발급 무료 키, 개인/팀/AI 분석·보관 허용범위, quote time·OI as-of·pagination을 먼저 검증. 2024/25 raw 역사 자료원 탐색 지속. FinzData로 2026 평가 접근은 반드시 독립 모델/정책 봉인 이후만. 실제 수집은 승인 프로토콜의 7개 순차 requests, 최대10 incl retries, 15초 timeout, 5분 hard deadline 및 더 엄격한 공급자 한도 준수. 페이지 수가 늘면 총 한도 내에서 체크포인트 후 다음 회차, 불완전 체인으로 신호 확정하지 않는다. 잠금 보호·비용 0원 유지. 자동화 또는 실거래를 설치하지 않았다.

첨부: `teemshn_option_source_coverage_phase3_2026-12-04.json` (실제 API 메타데이터, 원자료 없음).
