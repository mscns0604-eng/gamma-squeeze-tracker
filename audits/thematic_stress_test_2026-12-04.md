# teemshn — 신기술 스트레스 테스트 코호트 1차 감사

- 일자: 2026-12-04 KST
- 담당: teemshn (독립 감사)
- 기존 비교군: AAPL, TSLA, BAC.
- 사용자 승인: 양자컴퓨팅 2종목 및 다른 두 테마 각 1종목, 총 4종목 추가. 이는 테마 투자 추천이 아닌 고변동성·이벤트 민감도·데이터 오류에 대한 검증 표본이다.
- 공용 목록: `audits/pilot_universe.csv` (7종목, 4종목 추가). 공식 삼성증권 `universe.csv`에는 미확인 종목을 적격으로 추가하지 않음.
- 상태: 4종목 공개 옵션 체인 및 공매도 잔고 1차 조회 성공. 삼성증권 개별 거래 가능 여부 미확인, 감마 방향·백테스트 미측정.

## 1. 신기술 코호트

| 테마 | 티커 | 기술 및 검증 목적 | 기업 원문 |
|---|---|---|---|
| 양자컴퓨팅 | RGTI | 초전도 양자 프로세서; 동일 테마 내 옵션·수급 신호 및 과열 여부 비교 | https://investors.rigetti.com/ir-resources/investor-faqs |
| 양자컴퓨팅 | QUBT | 광자 기반 양자기술; RGTI와 테마 공통 효과와 개별 수급 분리 | https://quantumcomputinginc.com/investor-relations |
| eVTOL | ACHR | 전기 수직이착륙 항공기; 인허가·상용화 이벤트와 수급 비교 | https://www.investors.archer.com/news/news-details/2026/Archer-Announces-Fourth-Quarter-and-Full-Year-2025-Results-US-and-UAE-Air-Taxi-Pilot-Programs-On-Track-for-2026/default.aspx |
| 소형모듈원전 | SMR | SMR 개발·사업화; 수급 및 유통주식수 분모 오류 스트레스 테스트 | https://www.nuscalepower.com/investors |

## 2. 무료 공개 데이터 접근성 — 실제 조회한 범위

| 티커 | 공개 옵션 체인 확인 | 체인 출처 | SI 결제일 | SI 공개일(2차 제공처) | SI 주수 | SI/float(같은 제공처) | DTC(제공처) |
|---|---|---|---|---|---|---:|---:|---:|
| RGTI | 만기·계약 목록 확인 | https://optioncharts.io/options/RGTI/option-chain | 2026-11-13 | 2026-11-24 | 69,026,618 | 20.22% | 3.53 |
| QUBT | 만기·OI·거래량·호가·IV·델타 열람 확인 | https://chartexchange.com/symbol/nasdaq-qubt/optionchain/ 및 https://optioncharts.io/options/QUBT/option-chain | 2026-11-13 | 2026-11-24 | 69,044,561 | 34.37% | 7.80 |
| ACHR | 만기·OI·IV·호가 제공 안내 및 만기별 거래량 열람 | https://marketchameleon.com/Overview/ACHR/OptionChain/ | 2026-11-13 | 2026-11-24 | 111,280,064 | 16.31% | 4.19 |
| SMR | 만기·계약 목록 확인 | https://optioncharts.io/options/SMR/option-chain | 2026-11-13 | 2026-11-24 | 94,577,074 | 31.07% | 2.88 |

SI 비교값은 Benzinga 공개 short-interest calendar의 관측치이며 공식 거래소 원자료 직접 검증이 아니다. 각각 https://www.benzinga.com/calendars/short-interest?tickers=RGTI, https://www.benzinga.com/calendars/short-interest?tickers=QUBT, https://www.benzinga.com/calendars/short-interest?tickers=ACHR, https://www.benzinga.com/calendars/short-interest?tickers=SMR 에서 확인했다. 조회일 2026-12-04. 지연 또는 변형 호가를 실거래 체결값으로 사용하지 않는다. 자동화·재배포 허용 여부와 과거 계약별 OI/Greeks 가용성은 아직 실측/승인하지 않았다.

## 3. 실제 발견한 반례: 유통주식수 분모 불일치

SMR은 동일 94,577,074주(short position)임에도 Benzinga의 float 304,408,030주(31.07%)와 ChartExchange의 float 130,148,378주(72.67%)가 일치하지 않는다. https://chartexchange.com/symbol/nyse-smr/short-interest/

따라서 공매도 잔고 주수와 공매도 비율을 분리하고, float의 출처·기준일·주식 종류·전환/희석 여부를 검증하기 전에는 SMR의 SI 비율 기반 점수를 보류한다. 두 값의 평균이나 더 높은 값을 임의로 채택하지 않는다. RGTI 역시 같은 잔고 주수이나 출처별 비율 차이가 있다. https://chartexchange.com/symbol/nasdaq-rgti/short-interest/

## 4. 이후 성능 검증 설계

- 기존 3개 비교군과 추가 4개 코호트를 분리해 보고하고, 고변동성 종목만의 성과가 전체 시장에 일반화된다고 주장하지 않는다.
- 과거 일별 주가·VIX와 당시 공표된 SI를 결합하여 1/3거래일 급등 대리 라벨 및 종목 역사적 변동성 정규화 라벨을 사전 고정한 뒤 비교군별 검증한다. 동테마 RGTI/QUBT는 상관을 고려해 같은 테마 이벤트를 독립 표본 2개로 과대 계산하지 않는다.
- 옵션 체인 역사·호가가 확보되면 감마 시나리오 및 계약 점수 검증을 추가한다. 실측 포지션 없이는 감마스퀴즈 원인 확정 금지.
- 삼성증권 HTS #6371 또는 mPOP 전체 목록의 확인 후 적격 종목만 정식 목록·거래 순위에 포함한다. 현재 추가 4종목은 연구 전용이며 매수·거래 권고가 아니다.
- 실제 성공률과 옵션 성과는 아직 미측정이다.
