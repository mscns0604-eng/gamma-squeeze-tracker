# GPT A — W1 foundation kickoff (2026-12-04)

Status: development prototype, no operating approval. Branch based on ddeac2fe54997f0308a2f853f883880a5b498741; common W1 protocol f13b7b43e0aba1fc4134251da688d8ed284a5760. A read shared B/C kickoff only, not B's independent result path or C's held-out data. Prior exposure to earlier B model disclosed in A's design branch. The seven ticker cohort, frozen v0.1, W1 instructions and B/C files unchanged.

## Order of work
1. Intake adapter and common safety gates before rendering dashboard; build separate, independently testable code.
2. A/C common policy review before freezing any weekly comparison; send only shared rules, not A/B results.
3. A independent historical availability + synthetic T01-21/WT01-08, M0-M3 as permitted, gamma and prospective capture preparation in parallel. Freeze independent output before reading B. C owns 2026 evaluation.
4. After both freezes compare same observation/same formula, then independent source/same formula, then common samples/independent model. Keep failed rows and distinct coverage.
5. Dashboard follows validated view bundle; preserve A previous P/I/S and T, add H_time, R, actual weekly expiration, policy/coverage, weekly return, no_trade, blocked/unresolved; no UI-side scientific calculation or fake ranks. Prior A design branch is not merged; W1 extension remains draft.

## Executed now
- results/pilot_v0.2/A/code/intake_validator.cjs: pure JS normalized-bundle intake prototype (offline, no dependency) plus Node CLI. Run node <file> --self-test, or node <file> <normalized_bundle.json>.
- results/pilot_v0.2/A/intake_smoke.json: AF01-AF19 actually executed in isolated JavaScript runtime, 19/19 pass. These are prototype subcases, NOT the full official T/WT/BT suite. Node CLI wrapper itself not executed in this environment.
- Draft paper policy: design/W1_common_policy_proposal.json. Arbitrary synthetic budget numbers are for comparison only; not user's capital, advice, or approved risk. C review and shared freeze before portfolio comparison. Unknown commissions or slippage keep net null, unknown broker eligibility prevents official rank. Default no reinvestment assumption means no external replenishment; cash and carry exposure continue across weeks, no double funding.

## Interface and remaining work
Normalized adapter envelope: manifest with role/mode/split/run_id/cutoff_utc and 40-character code/rules/universe/instruction SHAs; observations with id/ticker/cohort/mode/status/value/unit/observed_at/available_at/retrieved_at/used_as_input/source and evidence; contracts with identity/cohort/mode/eligibility/entry-exit state and timestamps/quote/quantity/multiplier/cost/net values; weeks with mode/status/net_pnl/attempted/blocked/unresolved/exposure/budget. UTC timestamps only. Actual CSV mapping will be a separate adapter; common submission CSVs are not replaced by this prototype.

Gates implemented: null/zero, time and late input, duplicate IDs, cohort mismatch, synthetic isolation, broker rank flag, entry and last permitted close, crossed quote, net arithmetic, unknown costs, no_trade vs missing, carry exposure. Not yet implemented: source rights verification, source and manifest hash validation beyond shape, calendar/DST and actual cutoff session validation, dynamic purge/embargo, quote window and size verification, adjusted contract identity, observed/model separation at field level, cash ledger and mark-to-market, full contract-week linkage, cross-bundle duplicate/revision validation, score/model computation, CSV adapter, full official test suite. The fixture checks independent record invariants, not an end-to-end ledger; no market predictions or actual source probes run here. No PASS for full W1 or performance.

C review requested: canonical simulated budget, per-ticker/slot/open exposure, weekly accounting denominator and carry, fee evidence and slippage convention, contract/entry/exit policy and terminal timestamp, shared comparison population. If no consensus, weekly comparison remains HOLD; individual contract work may proceed under documented research assumptions. Main and B/C independent work untouched.
