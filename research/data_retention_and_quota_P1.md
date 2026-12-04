# 원자료 보존·출처·호출량 관리 지침 P1-R1
2026-12-04 / B 작성. 사용자 요청에 따라 수집·보존 규칙 구체화. 공통 [P1 규격](../tests/pilot_v0.2/prospective_data_protocol.md)과 [주간 시험](../tests/pilot_v0.2/weekly_option_protocol.md) 유지. 최종 운영 승인/실거래 아님.

## 1. 권리 및 보존 게이트
- Market Data https://www.marketdata.app/terms/ (Storing the Data, Derived Data, When You Must Delete the Data): 개인 비전문 사용 범위, 본인 소유/통제 장치에서 개인 보존 가능, 타인 접근·공유 폴더·공개 링크 금지. 공식 API만 자동 수집, 쿼터 우회 금지. 원자료는 요금제에 귀속: Trader/Starter Trial 포함 유료→Free/해지시 해당 원자료 및 백업 삭제; Free에서 취득한 데이터는 Free 계정 열려 있는 동안 보존 가능, 폐쇄 시 삭제. 파생값 공개는 거래소 권한 별도 확인. 값 없는 호출 메타데이터 및 코드만 장기 보존 가능. 데이터 권리 확인 전 실제 자료를 계정 간 전송하지 않음.
- Tradytics https://tradytics.com/docs/pricing ; https://tradytics.com/terms-and-conditions : Free API는 개인 스크립트·연구 용도 안내; 복제·재배포 제한. 원시 API 장기 보관/교차 계정 공유 허용 범위 명시 확인 전 원시 영구 저장 HOLD, 메타데이터만 보존. 상업적 재배포 금지.
- 실제 Market Data plan/만료일, Tradytics retention entitlement 미확인. 대량 자료 확보 후 영구 사용 가정 금지. 이번까지 원자료 파일 없음. 과거 시험을 원자료 저장으로 소급 표시 금지.

## 2. 로컬 저장 설계 (제안, 아직 미설치)
- 개인 PC의 비동기화·비공유 디렉터리를 사용. 예: %LOCALAPPDATA%/GammaSqueezeTracker/private-data/ (사용자 지정 경로로 변경 가능). GitHub 밖, 계정별 접근 통제. raw/marketdata/trial/<acquisition_session>/, raw/marketdata/free/<acquisition_session>/, raw/tradytics/<entitlement>/ 분리. 미확인 요금제는 원시 저장 차단. 계약별 파일은 JSON 원문 및 필요 시 허용된 로컬 파생 parquet; 임시 파일→검증→원자 rename, SHA256, 메타데이터 sidecar, 내용 없는 GitHub ledger. trial 폴더는 자동 백업/공유 제외, 전환시 purge 절차 확인. Free 파일과 혼합 금지. 삭제 대상 원자료를 다른 파일/파생값 이름으로 위장하지 않음.
- manifest 필수: run_id, request_id, provider, endpoint_without_secrets, sanitized_parameters, ticker, session_date, mode, requested_at_utc, retrieved_at_utc, observed_min/max_utc, published_at_utc 또는 null, cutoff_utc, timezone, license_checked_at, license_url, account_plan_verified, retention_class, retention_end, status_http, api_status, row_count, unique_count, page_count, full_chain_status, schema_version, field_coverage, staleness, source_hash_local_only, raw_saved, local_file_ref_local_only, universe_version, rules_commit, credits_before/consumed/remaining/limit/reset, failure_reason. API 키/인증 헤더/cursor/계정식별자 비공개.
- 공개 로그에는 데이터 값·시세/계약별 행·개인 로컬 경로·원자료 해시(필요성/권리 확인 전) 제외. 출처 URL, 요청 파라미터, 상태, 건수, 쿼터, 실패, 코드/규격 버전만. 데이터 수집 성공과 모델 검증 성공은 분리. C는 원자료 이용권 자체 확인 후 독립 실행; 승인된 데이터 공유만. 독립 평가기간 접근 금지 유지.

## 3. 쿼터 관리
- 초기 안전 예산: 일반 MD 80/100 credits 사용, 20 유보; Tradytics 40/50 calls 사용, 10 유보. 체험판도 실제 plan 확인 및 이용권 검토 전 일반 무료 예산 기준으로 설계. 이는 사용자 실제 투자금과 무관한 연구 호출량 기본안. 현재 회차의 상한 10요청(재시도 포함), 5분, 순차 1개, timeout 15s, 최대 2회 허용된 일시적 오류 재시도. 401/403/429 및 권한 오류는 즉시 중단; 429는 reset/Retry-After 확인 전 재개 금지. 다음 요청 예산 추정치와 헤더 실제 잔액 비교, 알려지지 않은 소비/리셋/스키마/반복 cursor/파일 충돌/취소 시 안전 정지. 반복 요청은 checkpoint의 동일 요청키 및 저장상태 확인; 원자료 미저장인 이전 시험은 원자료가 존재한다는 의미 아님. 요청 수/소모량을 헤더로 기록, missing≠0.
- 7개 파일럿의 데이터 품질 및 예산 실측→C 검토→허용된 로컬 수집 구현→일별 스캔/심층 후보 확대. 고정 102개는 선정 대상이지 확보 완료가 아님. 자동 스케줄 미설치, 계정 한도 공유 우회 금지. Market Data의 지연된 역사 EOD는 당일 장중 진입/청산 호가가 아님.
