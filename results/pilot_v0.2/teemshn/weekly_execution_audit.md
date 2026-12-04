# C 주간 옵션 실행 감사 커널 — 2026-12-04

## 상태
- 사용자 승인: B가 수집한 Market Data 및 Tradytics만 자료원으로 우선 사용, 추가 공급원 발굴/FinzData 보류. 확인 HEAD 9986afb25b1ecb0b27561f2c98c5003a874565ab. B의 접근 로그만 존재, raw_retained=false (MD 4484개, Tradytics 2524개는 접근성 기록이지 원자료 보유 아님). 실계약 결과 데이터 없음, 2026-01-02~11-30 잠금, B/A 모델 결과 미열람.
- 기준: weekly_option_protocol.md, C_test_instruction.md, prospective_data_protocol.md. 기존 모델/가중치/정책을 변경하지 않음. 새 실제 거래/자동화/유료 API 없음.
- `code/weekly_execution_audit.py`: 독립 C의 순수 함수 기반 계약 1개 재계산 및 비교 커널. 네트워크·거래·파일 입력/출력 없음. 보관/권리 확인 이후 정규화된 공급자 자료를 로컬에서 호출할 때만 실제 적용 가능.
- `code/test_weekly_execution_audit.py`: 가상의 계약과 시각/가격으로 실제 실행한 27/27 하위 시험 PASS. 주간 옵션 순성과 검증 합격 아님. `weekly_execution_audit_tests.json`은 결과 메타데이터.

## 입력과 판정 계약
1. case: case_id, cohort, contract_id, C/P, 표준 100 승수, adjusted=false, 주간 만기 분류, DTE, cutoff/다음 정규장 시작·종료 5분창/마지막 허용 청산/expiry/period start·end, embargo_ok. 이용권/선정 동결/계약 적격성/거래소 캘린더/quote path 완전성/실측 호가 출처는 별도 독립 증거 필수(단순 bool 자체가 증거 아님). 입력 normalized.
2. policy: frozen, policy_id, mode(fixed 또는 target_stop), 사전 지정 fixed_exit_start, target_roi/stop_roi(해당 모드), staleness seconds, entry/exit fee와 각 slippage (USD/계약, 스프레드와 별도), 1계약 연구. 정책의 실제 값·경계는 A/C 사전 동결 전 적용 금지. 기타 청산 정책은 구현 미완료.
3. quote: observed_bid_ask, contract_id, observed_at, available_at (UTC offset 포함 ISO), bid/ask, bid_size/ask_size. 동일 시각 충돌, 결측, 규모·시점·지연 점검. quote observed/available 구별, 정해진 창 내 최초 유효 ask; 목표/손절 발동 이후 실제 다음 관측 bid, 가격 갭 반영; 고정 청산은 사전 시간창 첫 유효 bid. 거래소/브로커 마감 이후 제외. 비용 불명시 net 계산 안 함. 0DTE core 금지. 관측 체결 대리값이며 실제 체결 아님.
4. 상태: MEASURED=관측 호가에 기초한 모의 결과, NO_TRADE=입력완비·동결된 비진입, BLOCKED=필수 조건 없음, UNMEASURED=진입호가 없음, UNRESOLVED=진입 후 청산 미측정 (entry_cost 기록, pnl/roi null). unknown을 0으로 대체하지 않음. 딜러 인과 unknown.
5. paired_summary: 동일 case 모집단/contract/cohort/policy hash/budget hash/period, 하나의 군·정책·기간별, 공통 측정 분모의 기술통계; portfolio와 채택은 HOLD. tail_diagnostics는 계약단위 꼬리손실, MDD 계산하지 않음. 전방 예측 점수 및 감마 모델 산식 구현 아님.

## 시험 및 남은 항목
| 조건 | 시험 범위 |
|---|---|
| WT01~02 | 0DTE, 캘린더, 허용 청산, 기간/purge/embargo 차단 |
| WT03~04 | 가격 대리 라벨 대비 옵션 비용, 목표/손절 갭, 누락·충돌 |
| WT05~06 | no_trade/missing 구분, 수수료·slippage; 실제 정수계약/공통 포트폴리오 예산 미구현 |
| WT07~08 | tail vs 평균, 동일 paired 분모·정책·군, 기술통계; 주간 포트폴리오·낙폭·bootstrap 및 실제 감마 ablation 미실행 |
| 기타 | 지연/호가수량/출처/계약 식별/정책 동결 |

실데이터 대기: B가 확인한 Market Data 및 Tradytics의 허용 원자료 또는 사용자가 소유한 개인 장치에 적법한 보관 및 C 접근 경로가 필요. 당시 B의 시험은 EOD 자료이며 개장 직후·장중 호가 경로는 미확인. 원자료 없는 값을 복원/추정 금지, EOD로 장중 모의청산 대체 금지. A/C 공통 비용·주별 예산·리스크·정책 봉인 전 최종 위험 비교 HOLD. 모델 평가기간 변경 없음.

재현: `cd results/pilot_v0.2/teemshn/code && python3 -m unittest -v test_weekly_execution_audit`.
