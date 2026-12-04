# C 독립 감사 — B P1 접근·커버리지 메타데이터 (2026-12-04)
담당 teemshn (인증 계정 확인). main 검토 SHA 89bc15df5b7a114f904a1cbb5d12253b9dbacd12; A dashboard SHA 459b70920a96f147f7ee4c1c2b973f8e3db48e66. A 별도 설계 a1e0ca17cd785e3bf50a0a68f299a54672abfda9도 초안 확인. 기존 기준서 노출 있음. 독립 점수/성과 및 C 잠금 자료 미열람. 범위는 B가 공개 허용 대상으로 제출한 coverage/access metadata만; 원자료 권리 및 aggregate 공개권 최종 미확인.
## 실제 검사
대상: results/pilot_v0.2/B/prospective/coverage_run_2026-12-04T074649Z.json, checkpoint_03_2026-12-04.md, coverage_2026-12-04.csv (위 main SHA). P1/R1 및 C 지시서 참조.
JSON 전수 검사 실행: provider/ticker/session 키 유일, 정수 건수 범위, observed<=requested<=retrieved, raw/score/rank false, availability 전부 null, credit 합계 일치. 6개 조건 모두 일치(마지막 두 상태는 품질 승인 아님). 날짜별 합계와 checkpoint 일치: 12-01 7종목, 12-02 2종목 재관측. 전체 9회 체인 요청, 별도 quota check 1회, 10 credits. 동일 종목 반복은 독립 계약 수로 합산하지 않음. 수치 자체는 기존 메타데이터 참조; 권리 미확인 aggregate 재게시 생략. 후보는 AAPL TSLA BAC RGTI SMR 확인군, QUBT ACHR 연구군. 102개 전체 수집/순위 완료 증거 없음.
## 발견 및 조치
- C-P1-01 major HOLD: 전 요청 available_at null, cutoff null, EOD label만 존재. 12-01~02 관측은 탐색용. OI 공표 vintage, VIX/SI 실제 공개시각 및 현물 동기화 미입증. B는 시점 근거를 제출해야 함.
- C-P1-02 major HOLD: raw_saved=false, 진단 수치 폐기, 권리 및 plan/retention/AI/team/public derived 미확인. 로컬 실행 주장과 독립 재현 구분. HTTP203/s=ok는 완전성/권리 증거 아님. 응답 상태 의미와 전체 체인 분모 확인 필요. 권리 확인 전 원자료 재요청/이동 금지.
- C-P1-03 major HOLD: TSLA matched OI 제외 원인(DTE/결측) 미분해; RGTI/TSLA 비교는 반환 계약만, 승수/조정/근월 범위 미확인. 정식 I1 또는 감마 점수 아님. 진단 eligible count와 거래 적격 count 분리. B는 제외 원인별 건수와 분모 정의 제공.
- C-P1-04 major HOLD: 별도 12-03 웹 접근 CSV의 BAC 날짜 충돌 및 QUBT 대체 출처 부분 체인. 나머지도 전체 체인/정확 cutoff/권리 미검증. 서로 다른 세션/출처 합치거나 최신 점수로 표시 금지.
- C-P1-05 major HOLD: A 공통 정책 PROPOSED_NOT_FROZEN, 비용 미확인; A/B 양측 동결 증거 확인 못함. 공식 예측/순위/ROI/ablation 미실행. 기존 C 커널은 실제 장중 호가 경로 및 동결 정책 없으므로 적용 불가. 잠금 평가 유지.
- C-P1-06 improvement: B의 10요청/시간/credit 보고는 내부 일치. 실제 hard process deadline/cancel 미구현이라고 명시. 요금제와 무료 예산 기준을 별도 확인 후 반복 수집 승인.
- C-P1-07 major HOLD: A v0.1.3 데이터 분리 문서상 기존 coverage view와 모의 시험만, 실제 Cloudflare read-back 미실행, aggregate 권리/immutable revision/field audit/revocation 미완료. main 및 A 브랜치에 승인 exchange schema 경로 확인 못함. B provisional JSON은 공식 제출 형식 아님. C 공식 exchange JSON 제출 보류; 이 보고서는 별도 감사 기록이며 배포 승인 아님.
## 결론
접근 로그 산술·구조 일치만 확인. 시장 데이터 자체 정확성/예측력/거래 성과는 미검증. B는 권리 결정, 재현 가능한 허용 입력, 시점/승수/전체 체인 근거, 제외 분해 및 완료/동결 receipt를 제공. A는 공통 정책 동결 및 승인 스키마, 공개권 및 배포 read-back 완료 필요. 신규 공급원/결제/거래/원본 수정 없음.
