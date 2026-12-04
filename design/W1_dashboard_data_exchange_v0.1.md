# W1 dashboard data exchange — draft v0.1
GPT A / 2026-12-04 / PROPOSED, not an approved change to W1-P1 or independent-pilot rules.
Source baselines: main 3406b984966517356ce9c17c28fa6f68396a387f; dashboard 95f8a3a723804e2e92d2fe031ac648094318b41e. Read AGENTS, tests/pilot_v0.2/prospective_data_protocol.md, research/data_retention_and_quota_P1.md, tests/pilot_v0.2/B_C_kickoff.md. No independent B/C result files read. Goal: manual analysis with fast dashboard updates, not automated data fetching or trading.

## 1. Boundaries
- Public GitHub and public Cloudflare static assets: code, source/coverage/access/rights metadata, explicitly redistribution-authorized derived records only. No raw market data, tokens, account details, private investment notes, local paths, unapproved derived data, or C locked outcomes. Even a private cloud or Access login does not by itself grant a provider's cloud/AI/team-sharing entitlement.
- Provider-permitted personal local storage: raw data and any restricted derivatives, plan-specific retention and deletion; local analysis/import only if terms allow. No assumption that API entitlement permits copying data into GPT, browsers, D1, public assets, or other accounts. No raw file required for public exchange.
- Future private D1 + authenticated API only after user approval and provider rights for that specific processing/storage. Do not use it as current prerequisite.
- Independent 2024/25 A/B and 2026 C holdout unchanged: submissions remain separate; only shared access/coverage/rights metadata until both freezes. Live prospective workflow separately labeled and started only with authorized rules, model/policy and timestamps. 2026-12-01~03 exploratory data never backfilled as prospective predictions.
- User can inspect permitted pending research, not verified/ranked trading recommendations. Critical/major hold is shown and blocks affected ranking, not unrelated source facts.

## 2. Proposed paths (not yet created or activated)
main:
  exchange/README.md
  exchange/schema/v1/                 # A owns definitions and tests
  exchange/submissions/A/<run_id>.json
  exchange/submissions/B/<run_id>.json
  exchange/audits/teemshn/<audit_id>.json
  exchange/outcomes/<role>/<run_id>.json
  exchange/rights/<decision_id>.json
Only publishable metadata or explicitly shareable derivatives here. Each role owns its directory. No overwrite; correction adds new revision pointing to previous ID/hash. C audit never edits A/B original.
a/pilot-foundation-w1:
  dashboard/public/index.html        # stable UI code, A owns
  dashboard/public/data/latest.json # single atomic public view envelope (initial 7 symbols)
  dashboard/public/data/history/<release_id>.json # limited publishable releases if needed
  dashboard/tools/build_view.*      # deterministic validation and mapping
The view is not the original research database. Do not merge main wholesale for a data refresh. A manually reads permitted committed submission files, validates, builds a single release JSON, commits that file to the deployment branch. Existing Cloudflare Git build deploys it. UI fetches own-origin latest.json with cache revalidation, validates schema/revision and shows last valid snapshot and actual timestamp on failure (never claims live). Avoid direct browser fetch of GitHub, provider APIs or credentials. Later optional publisher automation after acceptance.

## 3. Submission envelope (proposal)
Required: schema_version, record_type (coverage / analysis / audit / outcome / rights), record_id, revision, supersedes_id (nullable), run_id, role, universe_version, rules_commit, model_version (nullable for coverage), mode (retrospective_exploratory / historical_development / historical_validation / prospective_research / synthetic), session_date_et, cutoff_utc (nullable for non-feature coverage report), created_at_utc, source_refs[], disclosure_class (public_metadata / public_derived / local_only / blocked), rights_decision_id (mandatory for public_derived), records[]. Source refs: source URL without secrets, source commit/file, provider, field/scope, observed_at, available_at, retrieved_at; time unknown explicitly null. Only publishable types enter public directory. Use Git commit/blob + payload SHA256 at release, not self-referential commit hashes in original file. Missing value null, zero legitimate, no value invented. Validate strict allowlisted fields; no arbitrary raw objects.
Record-specific:
- coverage: ticker/instrument_id, cohort, provider, sample_date, contract_scope, total_count, valid_quote_count, gamma_oi_present_count, full_chain_status, field availability, delay, rights_status, reason_codes. No market price or contract rows.
- analysis (future allowed only): ticker/instrument_id, comparable_group, P/I/S, phase, direction_basis, change_1/3/5/10/20_sessions, estimated event horizon/range/assumptions, counter_evidence, H_time/T/R at contract/policy scope, contract_id + actual expiry, strike, side, DTE/calendar and remaining sessions, quote/IV/theta/risks only where public rights explicitly allow. Each feature value with unit, status, source_ref, observation/availability. Separate research score from probability, modeled from observed. Contract-level fields not conflated with underlying scores. Current numeric risk R higher=riskier UI, B risk-quality component mapped explicitly.
- audit: target record_id/revision/content_hash, audit scope/field paths, status not_reviewed/pending/verified/correction_required/held, severity, findings[], evidence[], reviewed_at, proposed correction; no global verified from one source access check.
- outcome: exact frozen prediction_id + revision, observed_at > frozen_at, label type, actual source references, observed/modeled status, cost/policy/eligibility, measured/missing/no_trade separate, actual option ROI nullable, no holdout exposure. Rights and approval gates.
- rights: provider, plan scope, allowed operations (local_store/AI_process/team_share/cloud_store/public_redistribute/derived_publish), reviewed_at, evidence URL, retention/deletion deadline, status. Unknown denies affected operation; not blanket permission.
Release envelope: schema_version, release_id, published_at_utc, source_commits, rules/universe versions, coverage/analysis/audits/outcomes arrays with exact references, pending/held/missing reasons, source dates and mode; public_metadata vs authorized_derived explicit; no fake scores. Same group comparison requires same model, cutoff, normalization, cohort and target semantics. No official rank before approved model and broker entry/exit verification.

## 4. Initial cadence
User instructs either role with run target, 7 symbols or watch group, cutoff/mode, requested fields. A/B return JSON plus brief human report (not prose-only). C submits a separate audit record. A validates and publishes permitted view; user refreshes same workers.dev URL. No task schedule or live API. During independent pilot only access/coverage metadata follows this path. Prior snapshots not silently overwritten; update scope and missing rows recorded.
Initial implementation unit: extract currently embedded C-reviewed coverage to one public data JSON, add loader/last-good handling and minimal schema validator; give B/C a coverage-only template on shared main after user approval. Then add authorized analysis schema and audit overlays, then append-only outcome and time-series view, then consider D1/auth and automation. Initial test: 7 rows, 4484/3337/4466 reconciliation, source commit, no predictions, two research cohort rows, duplicate/conflict/null, invalid snapshot keeps last-good, pending audit scoped correctly. Browser deploy acceptance separately.
Current status: design only; no data paths or publisher yet installed, no rules changed, no market data obtained.
