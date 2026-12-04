# teemshn — B 데이터 수집 메타데이터 독립 재계산 (2026-12-04)

사용자 지시: 추가 공급원(FinzData) 개발은 보류하고 우선 B가 확보한 자료를 이용한다. C 독립 역할, A/B 모델 결과 봉인, 2026-01-02~11-30 holdout 및 비용 0원 기존 규칙 유지.
검토 SHA d41ab1e78fc6c4e3c1969bb784d83f9d06068ad3. B의 공개 자료 접근/품질/쿼터 로그만 읽었으며, 모델 성과·스코어·잠금 원자료 미열람. 계약별 원시 행은 B 로그상 raw_retained=false, 실제 원자료 파일을 받은 것이 아님. 추가 API 호출 없음.

## 재계산 (12-02 exploratory, 0~30 DTE)
| ticker | Market Data 계약 | bid>0 & ask>=bid | 비율 | gamma/OI non-null | 비율 |
|---|---:|---:|---:|---:|---:|
| RGTI | 370 | 254 | 68.65% | 369 | 99.73% |
| SMR | 196 | 128 | 65.31% | 195 | 99.49% |
| BAC | 380 | 262 | 68.95% | 380 | 100.00% |
| QUBT | 244 | 148 | 60.66% | 234 | 95.90% |
| ACHR | 170 | 105 | 61.76% | 167 | 98.24% |
| AAPL | 1154 | 843 | 73.05% | 1154 | 100.00% |
| TSLA | 1970 | 1597 | 81.07% | 1967 | 99.85% |
| 합계 | 4484 | 3337 | 74.42% | 4466 | 99.60% |

MD 7 requests / 7 credits (HTTP203, s=ok B 보고), 7/7 접근. Tradytics 4 requests / 2524 rows / positive uncrossed 1869 / gamma+OI present 2064; TSLA 1페이지에서 중단. 동일 RGTI와 AAPL 응답 건수 일치하나 contract-level 대조 없음. RGTI gamma/OI MD 369/370 vs Tradytics 308/370, AAPL 1154/1154 vs 988/1154. 동일 종목·동일 건수는 계약 및 가격 일치 증거 아님. Tradytics updated range 09:30~16:15 ET, MD reported EOD 16:00 ET label; as-of/availability 및 quote freshness 별도. MD plan 100000 credit 실제 관측은 쿼터이지 영구 free 증거 아님. 현재 잔여량 주장 금지. 
## 판단
- 접근성: PASS(메타데이터), 주간 옵션 순수익·감마 기여: HOLD(실제 호가 경로·OI 공개시점·권리·수수료·공통 정책 미확정).
- MD를 우선 후보, Tradytics는 일치성 검증용 보조 후보. QUBT/ACHR 연구군 분리, 0DTE 기본 제외, DTE 0~30 전체 커버리지와 당주 실제 만기 커버리지 구별. 같은 raw 데이터의 사용은 공급자 허용 범위 확인 이후만. 
- 우선 B에게 2024 개발/2025 검증과 2026-12-01~03 exploratory 실제 허용 자료 존재 여부, 개인 장치 보관 권한·plan/trial 만료 확인 후 승인된 접근 경로를 요청. trial→Free 전환 시 원자료 보존 조건 위반 금지. B의 모델 결과 공유를 요청하지 않음.
- 현재 메타데이터만으로 티커 순위·옵션 가격·수익·승률 또는 실제 감마 추정 불가. 수집 성공/품질 비율은 예측 성공이 아님. 추가 신규 공급원 탐색 보류. A/B/C가 승인한 데이터/정책으로 독립 검증 착수.
## 입력 로그
- results/pilot_v0.2/B/prospective/marketdata_quota_probe_2026-12-04.csv
- results/pilot_v0.2/B/prospective/tradytics_quota_probe_2026-12-04.csv
- results/pilot_v0.2/B/prospective/quota_probe_2026-12-04.md
- results/pilot_v0.2/B/prospective/api_auth_probe_2026-12-04.md
- research/data_retention_and_quota_P1.md
