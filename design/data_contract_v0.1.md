# GAMMA SQUEEZE TRACKER — 데이터 및 UI 연동 계약 v0.1
- GPT A / 2026-12-04 KST / DRAFT, JSON Schema 구현 전
- 기준 HEAD 45612fa0924a11a1fdb15727f1f83ca7116942c7; frozen 807b66d5d41ad41225a47e9e5ded59cc8e597ece
- B↔C 역사자료 규격의 공통 시간/식별/출처 요구사항 수용 가능하게 설계. 수식/컷오프/허용 지연은 승인 전 미확정. 숫자는 단위와 의미를 강제, 화면 표시 반올림 전 계산.
- 모든 키 snake_case. schema_version은 데이터 형태, score_version은 산식·임계치·정규화, rules_commit은 기준서 Git SHA, engine_version은 계산 코드, universe_version은 적격 목록 스냅샷. 각자 독립 버전으로 잠금.

## 1. 물리적 분리 및 소유권
| 파일/논리 테이블 | 생성 주체 | 기본 키·책임 |
|---|---|---|
| universe snapshot + metadata | A, teemshn 감사 | universe_version + instrument_id; 공식 지원 시점, scope/완전성, 출처, 과거 자격 |
| run manifest + assignments | A/엔진 | run_id; cutoff, 모드, scope, 버전 및 배정, 필수 source profile, 연구/실측/demo |
| observations.jsonl / chain refs | A/B 수집, C 독립 원천 | observation_id; 계약별/종목별 값·시각·단위·원천. 재배포 불가 원본은 로컬 권한 보관/메타만 |
| submissions/A.jsonl,B.jsonl | 각 담당 | run_id + instrument_id + analyst + submission_revision; 정성 판단, 관측 ID, 작업 상태, 뉴스 사건 |
| features/scores.jsonl | 엔진 | run_id + instrument_id + contract_id(nullable) + model_version + revision; 계산값, 입력 참조, null 사유, 모델 모드 |
| audits.jsonl | teemshn | audit_id + subject_revision; 표본 선정, 검토 필드, 정정 제안·재시험 |
| corrections.jsonl | A/엔진, C 재감사 | correction_id; old/new, target revision, 근거, 승인·효력, parent hash |
| outcomes.jsonl | 별도 평가, C holdout | prediction_id + horizon + contract_id; cutoff 이후 결과, score 입력과 물리적으로 분리 |
| view.json + manifest | 엔진 | run_id+view_revision; UI 전용 파생 결과, sha256, lineage, counts, sort eligibility |

경로 후보: runs/<run_id>/manifest.json, inputs/, submissions/, computed/, audits/, published/. 실제 원시 시장 자료는 GitHub 공개 커밋 금지; 허용된 메타·합성 fixture만 GitHub. 평가 잠금 자료는 접근 통제 가능한 C 별도 저장소/로컬 보관, 공개 브랜치로 접근 통제 불가. 원자료·점수·정정은 불변 append-only; 최신 view pointer만 원자적 교체. ingestion idempotency (run_id, analyst, instrument_id, submission_revision, content_hash), 동일 key 다른 hash는 충돌 hold. Canonical JSON UTF-8 정렬 키, SHA256, NaN/Infinity 금지. 파일별 hash와 input manifest hash 기록.

## 2. Run 및 대상 식별
run manifest 필수: schema_version, run_id, rules_commit(40 hex), engine_version, score_version(null if no approved model), universe_version, universe_status(partial/user_supplied_complete/independently_verified_complete), research_universe_ready(bool), research_expected_count(nullable), expected_universe_count(nullable, 독립 확인 공식 총건수), approximate_universe_count(nullable, 공식 안내 추정), scope(research_partial/research_snapshot/official_full/stress_test), mode(eod/intraday_delayed/intraday), data_kind(observed/synthetic), cutoff_utc, session_date(ET 거래일), generated_at, available_at, published_at(nullable), assignment_version, config_hash(nullable), normalization_ref(nullable), source_profile_version, input_manifest_hash, run_status(planned/running/partial/complete/held), revision, parent_revision(nullable).
instrument_id: 안정적인 내부 ID 및 source symbol/exchange/currency/product_type, ticker as_of, 상장/폐지/분할 유효기간. 단순 ticker 재사용으로 과거 데이터 합치지 않음. contract_id: OCC/OSI 또는 검증된 공급자 ID와 canonical mapping; instrument_id, expiry_date ET, last_trade_at, put_call(C/P), strike USD/주, multiplier, deliverable_spec, adjusted flag. 조정 계약 인도 조건이 불명확하면 계약 계산 제외. broker eligibility는 underlying_status(verified_public_listing/user_screenshot_listed/announced_eligible/verified_full_list/unsupported/unknown), contract_open_status(allowed/blocked/unknown), contract_close_status 별도, as_of, effective interval, source refs; 공식 전체 적격과 예시 목록 및 사용자 캡처 근거 분리. 기존 CSV의 verified_public_listing은 source_scope가 user_supplied_mPOP이면 canonical user_screenshot_listed로 매핑(원본 그대로 보존). 현재 자격을 과거에 복사 금지.
assignment: expected IDs(공식/연구 scope), group A/B/unassigned, pilot_overlap boolean; 중복 배정은 명시 pilot만. 스캔 상태 not_checked/in_progress/complete/partial/failed/held; 완료와 점수 가능 여부 별도. 분모 미확정이면 완료율은 '현재 확보 목록 대비'만.

## 3. 관측 공통 규격 (원자 단위)
observation_id, run_id, instrument_id(nullable for market), contract_id(nullable), metric_id, value(number/string/bool/null, metric registry 타입), unit, currency(nullable), scope, denominator_ref(nullable), definition_id, provider, origin_provider, source_url, source_ref, observed_at, published_at(nullable), retrieved_at, availability_basis(exact/date_bound/unknown), available_at(nullable), delay_seconds(nullable), status, quality_flags[], method(observed/model_estimate/derived), input_refs[], revision, source_rights_ref.
status = observed/estimated/not_available/not_checked/stale/conflicting/not_applicable/retrieval_failed. value=null for not_available/not_checked/not_applicable/retrieval_failed; stale/conflicting은 원수치 보존 가능하나 필수 입력 사용 차단, UI에 사유. estimated는 방법·가정·입력 필수. observed 0은 유효값. observed_at/published_at/retrieved_at UTC ISO8601; 날짜만 제공되면 날짜 및 시간 정밀도 별도 저장하고 보수적인 availability bound 입증 없으면 역사 feature 제외. 과거 retrieval은 cutoff 이후일 수 있으나 당시 실제 공개됐다는 근거 필요. published/available_at>cutoff이면 feature 제외; unavailable timestamp는 미래 정보 부재를 증명하지 못함. 현물/옵션 호가/Greek 허용 시각차는 metric profile 별도 설정. OI/SI는 의도된 과거 관측·공표일 포함, 단순히 조회일이 최신이라 유효하지 않음.
source registry: provider, origin_provider, URL, access_method, terms_url, terms_checked_at, allowed_manual/allowed_automated/allowed_storage/allowed_redistribution (yes/no/unknown), coverage/scope, delays, failure, evidence_ref. unknown 자동수집/공개 원자료 금지. 독립 출처는 origin_provider 기준 중복 제거. 단위 표준 예: USD/share, shares, contracts, USD/contract, decimal_ratio, decimal_annualized, percentage_point, days, sessions, seconds. 20%=0.20; 20pp=20; delta 단위less, gamma per USD/share; 원단위/변환식 별도.

## 4. 데이터 도메인
| domain | metrics 및 필수 의미 |
|---|---|
| spot | OHLCV/adjusted basis, ADV20 shares, RVOL(동일 시간대), benchmark ID/relative return, realized vol, corporate actions |
| options | OI by effective session, volume session/scope, bid/ask + quote time, IV annualized, delta, gamma, DTE calendar days 및 expiry instant, strike/put_call/multiplier, contract/ OI coverage 분모와 범위 |
| short | SI shares + settlement/publication dates; float shares + class/definition/as_of; SI/float, DTC formula/ADV ref; CTB annualized, available shares, lender sample |
| market | VIX/VIX9D/VIX3M, VXN optional, reference sessions; 1/5 session change, prior 252-valid percentile, term ratios computed only |
| news | event_id, first_public_at, detected_at, direction, primary refs, surprise/expectations unknown 허용, priced_in/risk notes, duplicate_of |
| temporal | 1/3/5/10/20 session change, matched contracts/roll/expiry/new listing, 0–4/5–12/13–30 DTE grouping with exact boundary version |
| historical cases | case_id, cohort, selection_rule, t0 cutoff, point-in-time universe, t-20,-10,-5,-3,-1 window and all available sessions; outcome separately |

float numerator/denominator may be observed at different required effective dates; incompatible definition or conflicting provider values -> derived ratio null, reason denominator_conflict, keep original observations and source definitions. Never average conflicting floats. RGTI/SMR audit 45612fa motivates dedicated regression. Chain coverage count and OI-weighted coverage both separate; unknown denominator -> coverage null. Domain coverage numerator/denominator for required feature groups, no universal confidence blend.

## 5. Computed objects and gates
score record: score_id, target_type(underlying/contract), instrument_id, contract_id, model_version, normalization_ref+hash, feature_profile_id, metric_name, value 0..100 or null, state(not_computed/experimental/computed/held), reason_codes[], input_refs[], formula_id, engine_version, coverage object, comparable_group_id, calc_at, revision. P gamma_potential, I ignition, S squeeze_signal separate; T option_trade_score at contract level. No forced total. Phase state accumulation/ignition/conditional_amplification/overheated/unwind/unknown with transition rule version and timestamps. direction evidence status unknown/assumed/evidence_supported with evidence refs (assumed scenario not observed actual positioning). Actual gamma causation separate unknown/supported/contradicted with independently documented evidence; price label never changes it automatically.
scenario record: scenario_id, model_id, option refs, spot move decimal, iv_shift_pp, elapsed_time, assumed dealer fraction & sign, assumptions, hedge_shares and hedge_over_adv, model ROI (nullable), costs, limitation. For basic sensitivity use frozen formulas: gross gamma USD per 1% = sum(OI*M*abs(gamma)*S^2*.01); H shares = -sum(n*M*(delta_after-delta_before)); signed H positive buy, negative sell under assumption. Missing actual deliverable/IV/Greeks does not get invented; use clearly labeled model estimate only with required inputs. Future prices or quotes are not observations.
gates: source/time/identity/version -> feature validity -> model input/normalization -> contract broker open+close+valid quote+cost/approved rule -> comparable group -> audit/publication. Status per gate pass/fail/unknown/not_applicable, reason_codes and evidence. Gate failure blocks affected output, not unrelated valid fields. Unknown quote/Greek/cost/eligibility => T null. Missing approved config => scores null. Partial 또는 user_supplied_complete universe => official_rank_allowed=false; research view descriptive values only. Observed and synthetic never share run, group or outcome.
reasons controlled: model_unapproved, universe_partial, broker_unknown, broker_blocked, missing_greeks, missing_quote, invalid_quote, missing_costs, incomplete_chain, missing_normalization, source_rights_unknown, cutoff_violation, timestamp_unknown, stale, conflicting, denominator_conflict, adjusted_contract_unknown, version_mismatch, audit_held, not_checked, retrieval_failed, insufficient_history, no_applicable_contract. Additional reason registry versioned.

## 6. Audit, outcome, and view
audit: audit_id, run_id, rules_commit, universe_version, cutoff_utc, reviewer_id, scope(type/sample seed/count/selected IDs/field paths), target_revision, status(pending/verified/correction_required/held/not_reviewed), severity, field_path, original, proposed, evidence_refs, issue_type, reason, reviewed_at, retest_status. verified applies only to named subject/revision/field scope. No blanket approval. correction: correction_id, audit_id, original_hash, approved_by, approved_at, original/proposed/accepted, effective_revision, recomputed_score_ids, retest refs. Critical/major unresolved hold affected view; systemic issue hold run.
prediction: prediction_id, target_id, original run+revision+score version, cutoff, actual available/detected/published timestamps, selection_policy_id, first signal/phase, label_spec_id, entry policy, horizon. outcome: outcome_id, prediction_id, observed post-cutoff price path, first-hit, max/min returns, MFE/MAE, retracement, censor, price_proxy_label, market_adjusted_return, entry_ask_ref/exit_bid_ref/cost, ROI nullable, estimated_model_roi separate, actual_gamma_causation state. No post-cutoff data in features. EOD cannot claim intraday unavailable outcome.
view manifest: schema_version, run_id, view_revision, input_hash, rules_commit, score_version, engine_version, universe_version, generated_at/published_at, payload_hash, official_rank_allowed, hold_reasons. payload: header, scope_counts, team_status, market_context, rows[], contracts[], details keyed instrument_id, alerts[], audits[], performance_summary. header includes research/observed/synthetic, universe 상태(partial/user_supplied_complete/independently_verified_complete), last_valid_bundle time. counts expected_exact(독립 공식), research_expected, approximate, list_rows, scanned_complete, partial, failed, not_checked, provisional, verified_subjects, eligible_contracts, held; counts missing if not measured, not guessed. row fields instrument_id/ticker/sector, scope, group, scan_status, spot, P/I/S (score refs), direction, phase, representative_contract_id/T(policy version/eligible count), coverage, freshness, audit scope/status, rank_eligible, reasons. Details tabs map directly to domain/score/scenario/audit/outcome IDs. Browser never recalculates scientific values, only displays, filters, sorts comparable groups. Null shows em dash + reason. New invalid bundle fails closed with last valid snapshot visible labeled historic.

## 7. Minimal synthetic fragment (NOT a valid full manifest, schema not implemented)
```json
{
  "instrument_id":"DEMO-001","ticker":"DEMO",
  "scope":"research_partial","scan_status":"not_checked",
  "gamma_potential":null,"ignition":null,"squeeze_signal":null,
  "dealer_direction":"unknown","phase":"unknown",
  "representative_contract_id":null,"option_trade_score":null,
  "broker_open_status":"unknown","audit_status":"not_reviewed",
  "rank_eligible":false,"reason_codes":["universe_partial","model_unapproved","not_checked"]
}
```
No fabricated market price. Complete schema/examples later must validate all fields.

## 8. Acceptance cases (planned)
DC01 true zero/null; DC02 future publication and timestamp precision; DC03 same ticker different security/adjusted contract; DC04 mismatched score/ref/mode versions; DC05 duplicate input conflict; DC06 SMR-style denominator conflict ratio null; DC07 partial/unknown universe; DC08 stress research scope isolation; DC09 T missing quote/cost/eligibility; DC10 incomplete chain denominator; DC11 missing Greek -> raw activity only; DC12 source rights unknown; DC13 post-cutoff outcome separation; DC14 audit revision scope & critical hold; DC15 synthetic isolation; DC16 manifest hash mismatch/atomic publish; DC17 stale vs retrieval failure; DC18 first available vs cutoff lead time; DC19 0DTE expiry and DST. All must pass before release, not executed in this design session.

## 9. 최신 universe 변경 수용 (e8e7a4b, 이번 검토 도중)
2026-12-04-mpop-v1: 102개 고유 ticker, USER_SUPPLIED_LIST_COMPLETE, research_universe_ready=true, full_list_retrieved=true(사용자 12장 캡처의 완료 범위), 독립 총건수/종료 표시 미확보, rank_eligible=false. 매핑: universe_status=user_supplied_complete, research_expected_count=102, expected_universe_count=null, approximate_universe_count=100. source_scope와 capture batch 문서의 증거를 보존하고 일반 공식 가이드 URL을 개별 티커 직접 근거라고 오인하지 않음. 모든 개별 계약의 open/close는 검증 전 unknown. RGTI/SMR은 연구 스냅샷과 스트레스 코호트 모두 속하므로 동일 instrument_id와 cohort tags, 한 회차 분석 중복 금지; QUBT/ACHR은 102 밖 연구 스트레스 표본이며 공식 거래 대상 불인정. 스냅샷으로 과거 자격 추정 금지. 추가 DC20: 102 distinct와 102 연구 분모, 공식 총건수 null, 연구 배정 허용/정식 거래 순위 차단, 코호트 중복 및 미포함 검증. 설계 테스트 미실행.
