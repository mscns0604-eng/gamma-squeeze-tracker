# C(teemshn) 독립 검토 — W1 dashboard data exchange v0.1

- 검토일: 2026-12-04 KST. 검토 대상: [A 명세](https://github.com/mscns0604-eng/gamma-squeeze-tracker/blob/3cdcf498a240acee7a71a6a055b05cf7992ba035/design/W1_dashboard_data_exchange_v0.1.md) (branch a/pilot-foundation-w1, commit 3cdcf498a240acee7a71a6a055b05cf7992ba035, file blob e6395a7de98874371fb6cbf6e20e7eefb6675809).
- main 기준: 3406b984966517356ce9c17c28fa6f68396a387f; AGENTS, W1-P1, C_test_instruction, P1-R1 및 B_C_kickoff 참조. A/B 독립 모델·성과 파일 및 C 잠금 자료 미열람. 기존 A 명세나 규격 수정하지 않음.
- 의견: **조건부 설계 PASS / coverage-only 1단계는 필수 gate와 검수 후 가능 / 분석·예측·outcome 공개 HOLD.** 본 문서는 C 제안이며 승인 또는 배포 실행이 아님. 공개 Cloudflare/GitHub의 권리 제한, 동결 전 자료 봉인, 기존 비용/거래 제한 유지.

## 1. A/B/C 역할별 제안

| 역할 | 제출 책임 | 검증 조건 | 금지 |
|---|---|---|---|
| A | 스키마/validator 버전, run scope, 원본 참조, release manifest, publish receipt | 통합 규칙/정규화/공개권/충돌/회귀 시험·배포본 read-back 검증 | 원본·감사 덮어쓰기, 자동 권리 승인, 검증 전 랭킹 |
| B | 표준 JSON coverage와 출처·표본범위·누락/실패 로그; 이후 승인된 분석값과 근거 | 독립 버전/산식/단위/시점/정규화/모델·policy 식별 및 사전등록 | raw/제한 파생값 공개, 만기·나중 행을 사전 입력으로 사용, 누락 0 대체 |
| teemshn(C) | immutable target 기반 field-level audit, rights 판단, finding lifecycle, 적격성/재현성 판정 | 독립 evidence 및 범위·검증 상태 명시; 재현 못한 값은 not_verified | A/B 원본 수정, 소스 접근성만으로 예측 검증 승인, 봉인된 결과 제출 |

B의 작성 편의성에는 A가 coverage-only JSON template, 스키마 및 validator CLI, reason vocabulary, 최소 유효 example(완전/부분/실패 각각), 필드별 오류 경로를 제공할 것을 권고. B의 실제 독립 분석 방식에 관여하지 않는다. 제출 템플릿은 관측값이 아닌 구조만. 자동 생성 시 실제 source receipt를 없애거나 unknown을 default 0으로 채우지 않는다.

## 2. 필수 변경 제안

| ID | 중요도 | v0.1 현황/위험 | 개선안 |
|---|---|---|---|
| C-DE01 | P0 | record_id, revision, supersedes_id 의미 중복 가능 | stable logical_record_id + revision_id (immutable unique), positive integer revision, supersedes_revision_id + supersedes_payload_sha256. 동일 revision_id·동일 bytes 재처리 idempotent; 동일 ID·다른 hash 또는 fork/단절/cycle은 격리. role namespace+run_id 포함. 모든 참조는 정확한 revision 고정. |
| C-DE02 | P0 | release hash는 있으나 직렬화/원본 범위 불명 | SHA256은 UTF-8 원본 파일 exact bytes로 정의하고 Git blob SHA와 구분. Release view 파일 hash는 외부 manifest/receipt에 저장(자기참조 금지). payload 일부 투영 시 input revision+hash·mapper/schema 버전과 commit·변환 결과 해시. 커밋/파일 경로는 공개 승인 metadata만. 비공개 raw hash 금지. |
| C-DE03 | P0 | audit 단일 status로 서로 다른 검증 층 혼동 | verification_dimensions: identity, schema, provenance, availability, completeness, arithmetic, reproducibility, rights, execution_eligibility, freeze_integrity. 각각 not_reviewed/pass/partial/fail/blocked/not_applicable + evidence_scope. rights 별도 decision. scope는 record/JSON Pointer/path 및 종목·세션·policy/model; critical/major는 affected dependency 차단, 다른 검증된 coverage는 유지. |
| C-DE04 | P0 | 정정 revision 추가만으로 이전 audit 자동 적용 위험 | correction/retraction 사건 추가: prior revision/hash, reason_codes, affected paths, change_kind, created_at, correction evidence, affected dependency IDs. 새 revision은 선행 audit pass 승계 금지, pending 재검증; 기존 release는 superseded 표시. C가 독립 re-audit 하고 A가 publish. 원본 수정 없이 stale finding 종결에도 새 audit revision 필요. |
| C-DE05 | P0 | public_metadata도 공급자/개인정보 노출 가능 | public allowlist per type+field; metadata aggregate/coverage도 rights 판단 필요. rights_decision은 provider/제품/plan scope·purpose·processor·destination(개인 장치/AI/팀/GitHub/Cloudflare)·데이터 종류/필드·operation별 allow/deny/unknown·유효기간·검토시각/근거. publishable metadata도 최소 공개. 원시/제한 파생/봉인 메타데이터, 비공개 URL query/header/cursor/경로/hash 금지. |
| C-DE06 | P0 | 마지막 정상 snapshot이 권리 철회/만료 후에도 보일 수 있음 | manifest rights_effective_until/valid_until, revoke event 및 active denials precedence. publication/revalidation에서 현재 권리·만료·철회 확인. client는 만료/철회/권리 상태 불명 시 대상 숨김; 캐시 무효화/정정 배포. 공개 Git 이력·CDN copies 완전 삭제 보장 불가 → 철회 조건 있는 값은 공개 전 차단/보존되지 않는 허용 경로 검토. |
| C-DE07 | P0 | observed_at/available_at/null 구분은 있으나 PIT 규칙 명시 부족 | per feature observed/as_of, initially_published_at, available_at, retrieved_at, revision/vintage, age/delay; SI 결제일/OI as-of/VIX session은 공표시각과 별도. observed <= available <= feature cutoff; retrieved는 뒤여도 당시에 공개된 vintage 입증 필요. unknown time, amended data, 이후 공표 값은 feature·rank HOLD. coverage metadata만 null 허용. |
| C-DE08 | P0 | mode만으로 봉인·동결 상태 판정 불충분 | 독립 평가자료 공개/공유 허용 상태와 stage ID 별도: independent_dev/validation/holdout/sealed_submission/approved_release. A/B 두 동결 확인 전 access/coverage/rights만. 잠금 dataset은 값·성과·예측·run별 단서·해시·private paths 포함 공개 금지. 향후 허용 범위는 별도 사용자 승인. 기존 2026-12-01~03 exploratory, 12-04 이후 실제 freeze 뒤 prospective. |
| C-DE09 | P0 | observed_at>frozen_at만으로 사전 예측 입증 어려움 | 별도 immutable freeze receipt에 prediction revision/hash, model/feature/cutoff/rules/schema/universe/policy/budget/cost hashes, prediction created_at 및 신뢰 가능한 외부 수신/게시 시각, entry/exit horizon과 label 정의 포함. Git 작성자 timestamp만 증거로 금지. feature available <= cutoff <= freeze < 진입/결과 관측. 사후 정정 prediction은 기존 outcome에 소급 연결 금지; 원본 그대로 평가하고 새 예측은 새 ID. |
| C-DE10 | P0 | valid quote count가 실행 가능성과 혼동될 수 있음 | arithmetic_valid_bidask_count, gamma_nonnull_count/oi_nonnull_count/intersection, quote_size_present/usable, time_valid_count, unique/expected_count(알 수 없으면 null), page_complete, coverage_scope(DTE·만기군), observation gap, staleness. 분모 정의, total>=unique>=각 count, 집계 합계·cohort 분리. 동일 제공자·ticker·sample scope 재제출은 correction/skip, 서로 다른 공급원 row 더해 전체 종목표본으로 주장 금지. |
| C-DE11 | P0 | one JSON/last good은 좋으나 release race/부분 실패 규칙 부족 | deterministic sort/mapping; latest 단일 원자 교체, release seq/parent_release_id, snapshot schema/validator version, target immutable input set and audit/rights exact revisions. 오래된 release/경합 reject, 역순·중복 revision fail. fetch/schema 오류→권리 유효한 last-good만 stale 표시; 만료/철회/오래됨/없음→해당 panel HOLD. release publication status와 fetched_at/source_asof 별도; 실제 Cloudflare URL read-back verified hash. |
| C-DE12 | P1 | status와 reason_codes 초안 | data_status(observed/modeled/missing/not_requested/partial/error/blocked_rights/stale/conflict), decision_status(no_trade/blocked/eligible), audit_status, disclosure_status, presentation_status를 분리. 숫자 null이면 reason 필수, zero는 관측·산식 근거. schema strict allowlist, additionalProperties 거절, 범위/단위/finite/ISO UTC, stable enum, incompatible major reject. |
| C-DE13 | P1 | 비교 그룹 조건 있으나 비용/선정/평가 분모 추가 필요 | model_version+normalization+cutoff+cohort+label/horizon+universe+policy_hash+budget_hash+cost_hash+eligible denominator. gamma ablation 비교는 동일 case/계약/정책·공통 유효 표본 및 전체 시도·결측 공개. 실제 측정 vs model repricing/estimate, quote-proxy vs 실제 fill 구분, risk direction 명시. 공급원 혼용 시 sync evidence 없으면 HOLD. |
| C-DE14 | P1 | audit/outcome 참조와 오류 내용에 권리 제한 누출 위험 | public audit only allowed evidence refs/enum/approved messages, no restricted value/path/hash and no private notes. proposed correction=공개 가능한 path+rule/reason, 실제 수정값은 권리 승인 후만. producer가 자신의 audit 승인하지 않음. runtime/local 상세 에러와 공개 reason codes 분리. |

P0: 1단계 공개 coverage 구현 전 해당되는 gate 우선 반영, 분석/outcome 고유 gate는 해당 기능 활성화 전 필수. P1: 최초 해당 유형 제출 전에 구현.

## 3. C audit payload 구조 제안 (가상 예시 — 실제 audit 아님)

```json
{
  "schema_version": "1.0.0",
  "record_type": "audit",
  "logical_record_id": "teemshn:synthetic:audit:001",
  "revision_id": "teemshn:synthetic:audit:001:r1",
  "revision": 1,
  "supersedes_revision_id": null,
  "supersedes_payload_sha256": null,
  "run_id": "teemshn:synthetic:001",
  "role": "teemshn",
  "mode": "synthetic",
  "target": {
    "revision_id": "B:synthetic:coverage:001:r1",
    "payload_sha256": "0000000000000000000000000000000000000000000000000000000000000000"
  },
  "scope": { "record_type": "coverage", "field_paths": ["/records/0/arithmetic_valid_bidask_count"] },
  "verification_dimensions": {
    "schema": "pass",
    "arithmetic": "pass",
    "reproducibility": "partial",
    "rights": "not_reviewed",
    "execution_eligibility": "not_reviewed"
  },
  "status": "held",
  "findings": [
    {
      "finding_id": "SYNTH-01",
      "severity": "major",
      "reason_code": "EXECUTION_QUOTE_PATH_UNVERIFIED",
      "affected_use": ["rank", "weekly_net_roi"],
      "evidence_refs": []
    }
  ],
  "disclosure_class": "public_metadata"
}
```

위 예시는 구조 설명용이며 target SHA는 고의 placeholder. A의 스키마에는 공통 필수 envelope 필드를 포함하고 placeholder/없는 target을 실제 ingest에서 reject해야 한다. audit 결과는 대상의 revision에 해당하며 다음 revision은 다시 pending. `coverage schema pass` 표시와 `execution/market performance HOLD`를 동시에 표기 가능. C의 27/27 합성 시험과 실증 성공률도 분리.

## 4. 상태 및 정정 처리

- 수신 → schema/rights/independence gate → immutable 저장(공개 가능 레코드만) → target 검증 → C finding/audit → A deterministic view → deploy/read-back. 프로세스 실패시 이전 유효 view를 유지하되 rights/expiry/hold 우선. 서버 receipt와 실 데이터의 as-of 혼동 금지.
- 치명/중대 오류: 잘못된 계약/시점/권리/봉인 관련은 affected output 즉시 HOLD. coverage의 별도 검증된 사실은 유지. 공유 금지 자료는 최초 공개 단계에서 차단, 해당 값/경로/해시가 로그나 UI에 남지 않게 한다.
- correction은 변경 전/후 revision/hash와 영향 범위 기록, 이전 감사 무효화, 연계 예측/score/ROI 재검증. 오류 수정된 원본과 실제 과거 예측은 별개. Rights revocation은 일반 정정과 다르게 즉시 deny 표시, 외부 cache invalidation/purge 검토, 이미 공개된 내용 회수 보장 금지.
- A의 UI 예시: source access VERIFIED, arithmetic count VERIFIED, execution eligibility HOLD, derived dissemination BLOCKED; global green 금지. 실제 수행/수집/보고/배포 상태를 독립 표시.

## 5. A 수락 시험 (제안, 실행하지 않음)

세부 케이스는 동반 JSON에 정리. 1단계는 권리 확인된 coverage-only, 7종목(브로커 확인5/연구2), 현재 승인·공개 가능한 건수와 출처만. 모델 점수/추천/원자료/잠금 성과 없음. 1단계 schema·rights·correction·release tests 통과 후 C 감사. 2단계는 두 독립 제출 동결, 별도 권리/모델/시점/예산/정책 승인 이후만. 실제 시장검증 결과나 성과 보장 아님.

## 6. 최종 의견

A: 현재 초안 유지하되 P0 우선 적용한 v0.2 제안. B: JSON template 및 validator로 작성 부담 최소화, 원시 데이터 내용 대신 provenance/coverage metadata와 확정된 모델·분모 참조. C: target revision 단위 검증 및 rights/time/정정 독립 감사. 승인 전 구현/배포/운영 규칙과 원자료 이동 없음. 
