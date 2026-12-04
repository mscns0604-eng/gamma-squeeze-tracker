# Market Data and Tradytics authenticated access probe (2026-12-04)
B / P1 exploratory source access only. Both user-authorized API keys tested via connected local Windows PC. No secrets or raw quote rows committed. No plan upgrade/payment, no trade, no full historical data collection, no persistent credential storage performed. C's held-out outcomes not accessed.

| Provider | Probe | Response | Rows | Quota after call |
|---|---|---|---|---|
| Market Data | RGTI historical chain 2026-12-02, expiry 2026-12-11, strikeLimit=3 | HTTP 203, s=ok | 6 | limit 100000, remaining 99999, consumed 1 |
| Market Data | user entitlement endpoint | HTTP 200 | metadata only | remaining 99999, consumed 0 |
| Tradytics | RGTI chain 2026-12-02, expiry 2026-12-11, limit=10 | HTTP 200 | 10 | day limit 50, remaining 49; minute limit 5 |
| Tradytics | RGTI latest chain max_dte=12, limit=10 | HTTP 200 | 10 | day remaining 48, minute remaining 3 |

Both chain responses contain bid/ask, OI, volume, IV, delta, gamma, theta, vega, underlying price and quote timestamp, with at least one non-null value per listed field. Market Data also returned bidSize/askSize. No assertion that every row is complete or the sample is the full chain. Market Data actual quota 100000 is observed, not proof of permanent free entitlement; check plan/trial expiration and billing before planning collection. HTTP 203 requires provider status/quality checks; not treated as full exchange NBBO verification.

Tradytics historical sample quote timestamps differ (first 2026-12-02T21:00:00Z, last 20:09:39Z). Latest response retrieved 2026-12-04T06:48:47Z had quote timestamps ranging 2026-12-03T14:30:08Z to 21:00:00Z, pagination present; market was closed, live intraday entitlement not yet proven. Dated chain OI is previous-session open interest per docs, IV and Greeks are provider estimates; theta per day and vega per volatility point. Historical chain archive documented from 2026-11-06; contract bars documented separately, not yet tested. No matched synchronized chain or predictive signal yet. Do not treat stale quotes as simultaneous or executable. Source licenses, exact as-of and scope need verification before storing/sharing or using for final score. Keep credentials outside GitHub; rotate exposed credentials when practical. No automated schedule installed.

Sources: https://tradytics.com/docs/authentication ; https://tradytics.com/docs/options-contracts/options-chain ; https://tradytics.com/docs/coverage ; https://www.marketdata.app/docs/api/options/chain/ . 
Next: confirm Market Data account plan and retention/derived-data rights; confirm Tradytics free intraday availability in-session, page limits, permissions and data rights. Then bounded local 7-ticker date-range collector, independent C provenance audit. Existing locked 2026 evaluation not ingested by B.
