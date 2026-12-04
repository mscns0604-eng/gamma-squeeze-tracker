# 최근 데이터·전향적 주간 옵션 검증 v0.2-W1-P1
- 사용자 승인 2026-12-04 / B 작성. 기존 weekly_option_protocol.md, 7종목, T01~21/BT01~07/WT01~08 및 비용 0원·실거래 금지 유지. 운영/최적 가중치 승인 아님.
- 2024 개발, 2025 검증, 2026-01-02~11-30 C 잠금 평가를 보존한다. 2026-12-01~03은 신규 출처 접근성/탐색용. 12-04 이후는 실제 기록 동결 시각 뒤 결과만 prospective. 과거 결과를 이미 본 사례의 사후 예측 금지. 평가 성과 미열람/독립 제출 유지. 미래 모델 수정은 새 버전·새 미사용 기간으로 평가.
- 연구 목표: 감마 선행 신호의 주간 옵션 비용 차감 순성과·위험 기여 검증. 최근 데이터 확보와 실제 실행 가능성 구별.

## 1. 자료 수집 계층
1. 먼저 7종목 AAPL TSLA BAC RGTI SMR / 연구 전용 QUBT ACHR. 동일 cutoff 및 스키마, 누락 유지. 출처/시간/권리/쿼터 충족 전 102개 전체 감시 완료 주장 금지.
2. 향후 102개 일별 기본 수집은 적법한 현물/OCC 공식 배치 경로부터 검증. VIX/VIX9D/VIX3M, 최신 공개 SI, OI/거래량, 가능 IV. OI나 SI는 공개시각 이전 반영 금지. 일별 전체 체인 102회가 무료 50/100 한도에 맞는다고 가정 금지.
3. 통과한 모델에 따라 상위 10개 심층 체인(0~30DTE, 실제 주간 만기 중심), 핵심 3개 장중 관측. 첫 파일럿은 7개 전체에서 동일 필드 확보 우선, 아직 상위 선정 없음. 정규장 개장 후 5분, 장중 30/60분 연구, 허용 최종 청산 시각 이전 5분, EOD 공개후 스냅샷은 각 별도 모드. API 지연 24h 또는 이전 세션 데이터는 실시간/당일 장중 추적으로 표현 금지. 15분 지연도 실제 사용 가능 시각 기준. 장중 호가 원시 이력/권리 부재시 모의 손절·실제 순성과 HOLD.
4. 모형 P/I/H_time/T/R, no_trade, contract eligibility, dealer unknown, 예산/비용 미확정 HOLD. 실시간 순위/실제 매매 없음.

## 2. 수집 및 증거 계약
- key=(provider,ticker,contract_id,observed_at,cutoff,mode,schema_version). timestamp UTC, ET session_date, publication, retrieved, staleness, availability, source URL, entitlement/license, scope, quote bid/ask 및 size, OI as-of, volume scope, IV 단위·Greeks·승수·조정·만기. 현물/옵션 동기화 확인, 제공처간 관측시간 불명·충돌은 held. 전체 체인/정확 시각 미확인 값은 탐색만. 신규 데이터가 있어도 cutoff 당시 미공개 값은 입력 금지.
- 원자료 저장은 공급자/거래소의 이용권이 명시적으로 허용하는 로컬 개인 저장소에만. 공개 GitHub에는 코드, URL, 접근 상태, 필드/시간/권리 메타데이터, 허용된 파생값만. 값 없는 로그도 가능. 무료 가입/키 필요 시 사용자가 직접 가입, 로컬 환경변수로 보관; 채팅/GitHub에 키 금지. 여러 계정으로 한도 우회 금지. 공유/파생/AI 분석 권리 불명은 C와 확인 전 보류. 무료/유료 전환·결제 없음.
- 적법한 API만, 공급자 문서의 한도 적용. 초기 7회 체인 요청 최대 10회(재시도 포함)/회차, 순차 1개, 15초 timeout, 최대 2 재시도 및 회차 5분 hard deadline, 429 Retry-After/남은 credits 고려해 즉시 중단 가능. 401/403/권한/스키마 변화/취소 시 중단. checkpoint는 응답 메타데이터 및 성공 키; 같은 키 재호출/중복 저장 금지. 위 숫자는 안전 상한, 실제 일일 크레딧 한도는 더 엄격한 쪽 우선. 자동 수집은 승인된 공급원/실행 환경이 확보된 이후만.
- preflight → source_access → research_snapshot → frozen_prediction → actual later observed outcome → C audit. 모델/정책/예산/비용/계약/공표시간 미동결이면 frozen_prediction 차단. 기존 weekly 규격의 실제 관측 호가 및 평가 규칙 유지. 소급 수집한 12월 데이터는 retrospective exploratory, prospective 아님.
- 보고서: coverage per ticker×field×session, source conflicts, eligible vs research, no_trade vs missing, actual vs estimated, hold reasons. C는 원자료 접근/시점/라이선스와 재현성 확인; 잠금 평가값 전달하지 않는다. A는 공통 모의 예산 및 정책 동결. 본 문서는 지속 실행 스케줄이나 자동화 설치가 아니다.
