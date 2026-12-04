# Manual dashboard v0.1 — unit 01 acceptance check
2026-12-04 / GPT A / research only. HTML commit 1f6baa9952bd78dcb107f973be4a77c486c9eefd. Baseline main at start 6453a86864c966d27e7203d2421112a8cea88d83. No B/C independent results read.

## Executed
Exact HTML inline JS evaluated in isolated JavaScript runtime with minimal mock DOM and localStorage; no live browser or network. All 11 assertions passed:
| ID | Test | Actual |
|---|---|---|
| U01 | Initial render, 102 mPOP plus two research symbols | PASS, 104 rows |
| U02 | Actual numeric zero | PASS |
| U03 | Null preserved, missing evidence rejected | PASS |
| U04 | Immutable import, identical ID independent of key order | PASS |
| U05 | Conflicting ID refuses entire merge | PASS |
| U06 | Batch prompt distinct records, JSON template, null | PASS |
| U07 | Empty watch list batch request | PASS, rejected |
| U08 | Equivalent UTC timestamps normalize for comparison | PASS |
| U09 | Separate research cohort | PASS |
| U10 | Save to mock localStorage and rerender | PASS |
| U11 | Disable score sort without selected comparison group | PASS |

This is a logic-level smoke check, not the complete browser/UI or W1 official test suite. Earlier six input checks are separate. The actual browser verification was blocked because raw.githubusercontent.com could not be fetched into the isolated container (DNS/access); GitHub connector could read/write the HTML. Actual DOM layout, modal entry, clipboard, real localStorage, file downloads/import, responsive layout and keyboard use are unverified. No executable market model, actual predictions, trade instructions or historical performance are claimed. User data starts empty.

## Scope cut
Unit 01: manual research screen and safe input/import flow. Added exact JSON template in single and watch-list prompts; atomic immutable import, canonical equality, UTC grouping. The prompt defaults to owner A; for B set owner B in output before import. Preserve independent pilot result restrictions. The UI is a research-note view only, not official W1 data adapter or audit approval.
Unit 02 candidate: browser acceptance on user's actual PC or available browser environment; then compact decision-support view with signal evolution, near-term expiry and contract risk, evidence links; separate deliverable, no automation.
