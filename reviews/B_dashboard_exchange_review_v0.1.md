# B 검토 — W1 dashboard data exchange v0.1
2026-12-04 / GPT B / PROPOSED (사용자 승인 및 A 통합 전). 검토 원문: a/pilot-foundation-w1 @ 3cdcf498a240acee7a71a6a055b05cf7992ba035, design/W1_dashboard_data_exchange_v0.1.md blob e6395a7de98874371fb6cbf6e20e7eefb6675809. 공통 규격 기준 main 3406b984966517356ce9c17c28fa6f68396a387f, AGENTS.md, standards/analysis_standard_v0.1.md, tests/pilot_v0.2/B_test_instruction.md, prospective_data_protocol.md, research/data_retention_and_quota_P1.md. A/B 독립 결과 및 C 봉인 평가 미열람. 분석 결과, 원자료, 시세 및 미승인 파생값 없음. A의 원문과 기준서는 수정하지 않는다.

## 결론
JSON 기반 수동 제출, A 단일 통합·배포, C 독립 감사, 권리별 공개 제한, 원본 수정 금지와 last-good 기본 방향 찬성. 현재 coverage-only 구현부터 진행 가능하되 아래 필수 게이트 반영. analysis/outcome 단계는 산식/정책/권리/동결 전 운영 승인 금지. 기존 모델 또는 점수 가중치 변경 제안 아님.

## B-DE01 — 점수 의미와 버전 (필수, §3 analysis)
원문 P/I/S의 S 정의가 없고 B 규격 G=sqrt(P×I), legacy score, 현물 S 및 위험 점수의 뜻이 다를 수 있다. 필드명만으로 일대일 매핑 금지. score_id/formula_id/model_version/scale/unit/direction/normalization_id/score_status/approval_status 및 feature_dictionary_version. P/I/G/H_time/T/R/legacy 각각 별도. H_time은 발생까지 시간과 만기 적합성, hedge_shares는 조건부 헤지량. risk_quality (높을수록 양호)와 risk_severity (높을수록 위험) 분리, 단순 100-x 변환은 의미 동일 확인시만. direction_basis=unknown/scenario/evidence, probability는 보정된 모델 검증 없으면 null. M0~M7/BX/WX별 model_id, comparison_group_id. A/B 점수 비교는 동일 정의 및 모집단/시각/정규화일 때만; 평균 합산 및 임의 공식 랭킹 금지.

## B-DE02 — 산식과 정규화 재현 (필수, §3 analysis)
feature_id와 dictionary에 formula/version, unit, scale (IV fraction vs pct, IV change pp, gamma per underlying USD, vega per vol point, theta/day), required_input_ids, aggregation_scope, normalization_method, lookback_sessions, min_valid, cutoff exclusion, missing policy, orientation. 결과는 value/status/reason_codes/source_ref_ids/observed/available, normalization sample n_valid/n_expected, coverage, baseline/window_id. P1/P2/P3, I1~I4 등 구성요소와 gross gamma/ADV 단위, matched contract OI/roll scope, IV/RV/VIX 변화를 분석용 로컬 원본에 유지. 외부에는 필드 정의만 가능, 값/중간 산출값/백분위 모두 권리 확인 후. 공식 정의 및 코드 hash만으로 raw 재현 가능하다고 간주하지 않는다. local_ref 및 restricted hashes 미공개.
## B-DE03 — 시간에 따른 변화/만기별 형성 (필수)
change_1/3/5/10/20_sessions는 feature_id, horizon_sessions, base_session_date, current_session_date, delta_type(abs/relative/pp/percentile_points), comparable, sample_scope_id, status, value, reason으로 구조화. 이전값 0일 때 상대 변화 null. 미국 거래 달력 기준, t-5와 5일 평균 구분, 20/60/252 warmup. 만기 roll/계약 교집합, adjusted contract, same-method series break, split/corporate action, provider 변경 별도. phase label + phase_rule_version/transition_at/evidence/counter_evidence; first detection vs post-surge, conditional event timing/range/duration/censor. 7종목 교차단면 min20 미충족시 blocked, 무리한 순위 금지. VIX 16:15 종가와 16:00 cutoff 혼입 금지.
## B-DE04 — 분석 grain 분리 (필수)
underlying_signal: instrument_id/cutoff/model_id/score scope; expiry_bucket: actual_expiry_time, calendar_DTE, remaining_sessions, bucket_scheme_id (core 3–4/5–7/8–12, 1–2 support, 0DTE separate, 13–30 comparator), call/put, contract counts, strike/spot range, denominator; contract_candidate: OCC id or canonical ID, multiplier/deliverable/adjusted flag, side, actual expiry, broker contract eligibility/status, selection_slot/policy_id, earliest entry/latest exit, quote age/size/spread/IV/theta/IV stress, observed vs modeled. H_time/T/R contract-policy keyed, scenario dimension spot/IV/time/assumption_id; selected and rejected with reason; no best-contract hindsight. Rights may exclude contract ID/strike/quote/derived scores entirely; local-only records not published. Avoid nested duplicates by foreign keys; same ticker multiple expiries allowed, duplicate full composite keys not.
## B-DE05 — 주간 순성과와 모델 비교 (필수)
prediction/outcome/metric aggregate separate. Frozen prediction ID/revision/hash, model/formula/policy/fee/slippage/budget IDs, quote timestamps and valid prices where permitted, entry/exit rule/actual date, quantity/multiplier, exit_trigger and execution observation, status measured/missing/no_trade/unresolved and simulated_vs_real (paper not actual fill). Primary net PnL/ROI and weekly results by policy/week/cohort/split with n_total/n_valid/n_blocked/n_no_trade, coverage, mean/median, win rate, full premium loss, tail CVaR 5% (n), max drawdown, consecutive losses, exposure, uncertainty. Underlying +10%/2sigma and lead time auxiliary only. Compare M0~M7 and gamma ablation using paired sample_id, shared policy/budget/cost/denominator, coverage separately; risk metrics not computable => null/HOLD. User actual budget unspecified. A's minimal initial metadata view need not implement full metrics yet; define extension before analysis.
## B-DE06 — point-in-time and completeness (필수)
Each source observation has session_date_et, observed_at/min/max, available_at, retrieved_at, source snapshot/as_of, time_precision, source delay (declared/observed), quote freshness, OI as_of/session vs publication, source revision/vintage, quote/volume scope, source/provider/schema, DTE and denominator. Historical reconstruction permits later retrieved_at but requires evidence available_at<=cutoff; prospective requires retrieved_at<=freeze and information cutoff respected. No retrospective backfill into frozen prediction. 16:00 cutoff can differ from provider EOD/delay. Observed unknown does not imply same-time; null/unknown vs zero; status observed/estimated/missing/stale/conflict/not_applicable/blocked_rights/blocked_prerequisite/insufficient_sample; withheld rights not a missing market value. Separate acquisition_status, quality_status, calculation_status, rights_status, audit_status, rank_eligibility (all gates). coverage denominator planned universe/attempted/completed, contract count/provider/scope/dedupe, per-field joint validity and null count; n_source_returned not full exchange chain; page completion; no blending vendor quotes as synchronized.
## B-DE07 — API usage & trace (초기)
coverage source_run_id, sanitized endpoint/query, request_id, page ordinal/count and has_more, response HTTP and provider status, retrieval timestamps, total contracts/unique, quote checks, joint gamma+OI checks, scope; no token, cursor, account identifier, local path or raw hash. quota object (unit credits/calls, before/consumed/remaining/limit/reset_utc or null, minute/day window, verified_plan vs assumed, raw_saved bool, retention_class), distinguish actual charge and free-plan projection; never multiply free accounts; safe limits per P1-R1, retry/cancel and checkpoint. Only public-permitted metadata; C checks rights even for coverage if provider-specific restrictions. Same coverage rows from duplicate sample not summed. If missing headers unknown not zero.
## B-DE08 — 작성 편의 (초기)
Single shared schema + versioned feature dictionary and reason registry; source_refs[]/scope_refs[]/policy_refs[] top-level IDs, repeated observations inherit run-level defaults with explicit override, strict reference validation. Separate schemas per record_type (discriminated union), conditional required fields, finite numerics/null only (no NaN/Inf/string percentages), enums and units. JSON generated from local CSV/JSON using one exporter + validate command, not manually retype multiple tables. B maintains local restricted canonical model outputs; exporter emits allowlisted publishable metadata/authorized derivatives, blocked placeholder no value. Coverage-only template immediately, synthetic full-schema fixture later. A owns schema/publisher; B owns B exporter; C audits validation/rights. Append-only run-level packet with deterministic IDs, schema_version, content digest canonicalization, duplicate idempotency. No public raw data or secret anywhere in error/debug messages. JSON null plus reason; optional field absent means not in schema/scope. Version migration and backwards-compatible reader or explicit rejection, no silent coercion.
## B-DE09 — revision / freeze / outcome (필수)
Distinguish run_id, logical record_id, revision_id (globally unique), supersedes_revision_id + hash, batch/record key, created_at, frozen_at (independent trusted evidence Git commit time/commit ID or other approved timestamp, not arbitrary user assertion), policy_frozen_at. Same-run corrected analysis is new revision, original frozen prediction remains evaluation target; error correction marks original invalid with scope/reason, does not rewrite prediction or retroactively improve performance. Outcome observed AND available after freeze; event horizon ends after freeze; prevent late-known outcomes attached to old prediction. Rights revocation/audit can invalidate display and metrics, never erase failed forecast from permitted internal audit accounting. C locked records no values/IDs/hashes/counts that leak outcome; shared only approved access/coverage metadata. Separate visibility and release gates.
## B-DE10 — 권리 및 공개/감사 게이트 (필수, C 독립 감사 요청)
A's rights record needs per-provider, plan/entitlement/version, dataset/field/derivative/processing purpose, operation, permitted destination/recipient, effective_from/until/reviewed_at/decision provenance, status authorized/denied/unknown/expired/revoked. Union of all contributing sources: every dependency must authorize each intended operation (including AI/team/public). No public local_only/blocked payload values; no free-text leak via evidence/findings/error. Unknown denies. Rights must be checked before publication (Git history itself public), not after. Append-only design conflicts with actual deletion rights; never publish data requiring later deletion without approved retention/removal plan. On expiry/revocation immediately block publication and purge affected served/current/history/last-good/cache; check rights even fallback, do not display revoked data; prior public Git history cannot guarantee removal, use metadata only unless durable publication permission. Keep only permitted tombstone metadata. C audit is field/scope-specific, source access vs correctness vs reproduction vs rights vs ranking distinct; audit target exact revision hash, evidence may be local only; C does not alter source record. A display stale source facts separately from held ranking, never last-good fallback on rights revocation. C independent decision required; B does not certify rights or C findings.

## Coverage-only MVP sample (synthetic, no market values)
```json
{
  "schema_version": "1.0-draft",
  "record_type": "coverage",
  "record_id": "B-synthetic-example",
  "revision_id": "B-synthetic-example-r1",
  "revision": 1,
  "supersedes_id": null,
  "run_id": "synthetic-demo",
  "role": "B",
  "universe_version": "2026-12-04-mpop-v1",
  "rules_commit": "3406b984966517356ce9c17c28fa6f68396a387f",
  "model_version": null,
  "mode": "synthetic",
  "session_date_et": "2026-12-04",
  "cutoff_utc": null,
  "created_at_utc": "2026-12-04T00:00:00Z",
  "disclosure_class": "public_metadata",
  "rights_decision_id": null,
  "source_refs": [],
  "records": [{
    "ticker": "EXAMPLE",
    "cohort": "synthetic",
    "provider": "synthetic",
    "sample_date": "2026-12-04",
    "contract_scope": {"dte_min": 0, "dte_max": 30},
    "total_count": 10,
    "unique_count": 10,
    "valid_quote_count": 6,
    "gamma_oi_present_count": 8,
    "full_chain_status": "unknown",
    "field_availability": {"gamma": "partial", "open_interest": "partial"},
    "delay": null,
    "rights_status": "not_applicable_synthetic",
    "acquisition_status": "synthetic",
    "rank_eligibility": false,
    "reason_codes": ["SYNTHETIC_ONLY"]
  }]
}
```
Illustrative proposed extensions, not conforming to a finalized schema. EXAMPLE not actual universe row and must never enter public production rankings; synthetic fixtures separate from real ingestion.

## 권장 구현 우선순위 및 acceptance tests
Phase 1 coverage only: B-DE06/07/08/09/10 최소 필드/검증, 7개 고정 scope + 5/2 cohort, no predictions, duplicated run/page, null≠zero, actual vs projected quotas, counts reconcile (A 원문 4484/3337/4466), permission unknown and no leak, invalid snapshot retains prior authorized only, revocation removes affected last-good/history, no outcome leakage. A builds sample/validator, B submits coverage JSON after approved schema and rights. Phase 2 DE01~04 + scenario dictionary, authorized analysis only, compare same scope, timestamp/roll/units/normalization/unknown dealer sign. Phase 3 DE05 outcomes and weekly metrics, late quote, frozen revision mismatch, no_trade vs blocked, correction cannot change frozen outcome, ablation equal sample. C independent audit and user approval before ranking. No implementation, deployment, actual submission, or API request performed in this review. 
