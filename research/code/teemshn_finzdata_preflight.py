"""C-only metadata preflight; no order, no raw serialization, no locked data."""
import argparse
import csv
import io
import json
import math
import os
import signal
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = "https://api.finzdata.com"
SYMBOLS = ("AAPL", "TSLA", "BAC", "RGTI", "SMR", "QUBT", "ACHR")
EXPLORATORY = {"2026-12-01", "2026-12-02", "2026-12-03"}
LIMIT = 10000
CAP = 10 * 1024 * 1024
DEADLINE = 300
ALIASES = {
    "ticker": ("ticker", "underlying", "symbol"),
    "date": ("date", "quote_date", "trade_date", "session_date"),
    "expiry": ("expiry", "expiration", "expiration_date"),
    "right": ("right", "type", "option_type", "call_put"),
    "strike": ("strike", "strike_price"),
    "bid": ("bid",), "ask": ("ask",),
    "oi": ("open_interest", "oi"),
    "volume": ("volume",),
    "iv": ("iv", "implied_volatility", "bid_iv", "ask_iv"),
    "gamma": ("gamma",),
    "bid_size": ("bid_size",), "ask_size": ("ask_size",),
    "quote_time": ("quote_time", "quote_timestamp", "quote_datetime"),
    "oi_asof": ("oi_asof", "oi_as_of", "open_interest_as_of"),
    "published_at": ("published_at", "publication_time", "available_at"),
    "contract_id": ("contract_id", "contract", "occ_symbol", "option_symbol"),
    "multiplier": ("multiplier", "contract_multiplier"),
    "adjustment": ("adjustment", "adjusted", "deliverable"),
}

def alarm_handler(signum, frame):
    raise TimeoutError('wall clock limit')

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def fetch(path, key, deadline, params=None):
    remaining = deadline - time.monotonic()
    if remaining <= 0:
        return {"status": "deadline"}, None
    url = BASE + path + (("?" + urllib.parse.urlencode(params)) if params else "")
    headers = {"User-Agent": "teemshn-source-preflight/1.0", "Accept": "*/*"}
    if key:
        headers["X-API-Key"] = key
    req = urllib.request.Request(url, headers=headers)
    # Enforce wall clock, not only per-socket idle timeout (Linux/Unix).
    if not hasattr(signal, 'setitimer'):
        return {'status': 'unsupported_wall_timer'}, None
    previous = signal.signal(signal.SIGALRM, alarm_handler)
    signal.setitimer(signal.ITIMER_REAL, min(15, remaining))
    try:
        with urllib.request.build_opener(NoRedirect).open(
            req, timeout=min(15, remaining)
        ) as f:
            body = f.read(CAP + 1)
            if len(body) > CAP:
                return {"status": "size_cap"}, None
            if time.monotonic() >= deadline:
                return {"status": "deadline"}, None
            return {"status": f.status, "content_type": f.headers.get_content_type()}, body
    except urllib.error.HTTPError as e:
        # Do not print error bodies, headers, request URLs or credentials.
        return {"status": e.code}, None
    except (OSError, ValueError):
        return {"status": "network_error"}, None
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)
        signal.signal(signal.SIGALRM, previous)

def csv_audit(body, ticker, day):
    # In-memory bounded metadata only. Unrecognized schemas are never guessed.
    reader = csv.DictReader(io.StringIO(body.decode("utf-8-sig"), newline=""))
    raw_header = reader.fieldnames or []
    header = [h.strip().lower() for h in raw_header]
    if not header or len(set(header)) != len(header):
        return {"state": "HOLD_SCHEMA", "rows": None}
    fields = {a: next((x for x in candidates if x in header), None)
              for a, candidates in ALIASES.items()}
    missing = [a for a, col in fields.items() if col is None]
    count = invalid_scope = valid_quote = valid_oi = duplicate = 0
    keys = set()
    for original in reader:
        count += 1
        if None in original:
            return {"state": "HOLD_MALFORMED_CSV", "rows": count}
        row = {k.strip().lower(): (v or "").strip() for k,v in original.items()}
        value = lambda a: row.get(fields.get(a) or "", "")
        if value("ticker").upper() != ticker or value("date") != day:
            invalid_scope += 1
            continue
        sk = (value("expiry"), value("right"), value("strike"))
        if all(sk):
            if sk in keys:
                duplicate += 1
            keys.add(sk)
        try:
            bid, ask = float(value("bid")), float(value("ask"))
            valid_quote += int(math.isfinite(bid) and math.isfinite(ask) and 0 < bid <= ask)
        except (ValueError, OverflowError):
            pass
        try:
            oi = float(value("oi"))
            valid_oi += int(math.isfinite(oi) and oi >= 0 and oi.is_integer())
        except (ValueError, OverflowError):
            pass
    return {
        "state": "HOLD_SCOPE" if invalid_scope else
                 "HOLD_EMPTY" if not count else
                 "HOLD_LIMIT" if count >= LIMIT else
                 "HOLD_CANDIDATE_ONLY",
        "rows": count, "missing_or_unrecognized_fields": missing,
        "scope_mismatch_count": invalid_scope, "duplicate_candidate_keys": duplicate,
        "arithmetic_valid_quote_count": valid_quote,
        "nonnegative_integer_oi_count": valid_oi,
        "complete_chain_proven": False,
        "execution_quote_proven": False,
        "point_in_time_proven": False,
    }

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--authenticated", action="store_true",
                   help="metadata /v1/me and /v1/datasets only; requires local env key")
    p.add_argument("--sample-date", choices=sorted(EXPLORATORY),
                   help="only exploratory dates; not C holdout")
    p.add_argument("--rights-reviewed", action="store_true",
                   help="confirm provider permits this personal research and processing")
    p.add_argument("--quota-confirmed", action="store_true",
                   help="verify remaining shared free quota permits up to 9 calls")
    a=p.parse_args()
    if a.sample_date and not (a.authenticated and a.rights_reviewed and a.quota_confirmed):
        p.error("sample requires authenticated mode, verified rights and remaining quota")
    key=os.environ.get("FINZDATA_API_KEY") if a.authenticated else None
    deadline=time.monotonic()+DEADLINE
    result={"mode":"metadata", "requests":0, "observations":[], "weekly_net_pnl":"HOLD"}
    def get(path, params=None):
        result["requests"]+=1
        return fetch(path,key,deadline,params)
    if a.authenticated and not key:
        result["state"]="HOLD_NO_KEY"
    else:
        if a.authenticated:
            for path in ("/v1/me","/v1/datasets"):
                status, body=get(path)
                result["observations"].append({"path":path,**status})
                if status["status"] != 200:
                    break
            else:
                if a.sample_date:
                    for ticker in SYMBOLS:
                        # At most 9 total requests, no retries; conservative 1/s.
                        if time.monotonic()+1 >= deadline:
                            break
                        time.sleep(1)
                        status,body=get("/v1/options/eod",{"ticker":ticker,"start":a.sample_date,
                            "end":a.sample_date,"format":"csv","limit":LIMIT})
                        record={"ticker":ticker,"date":a.sample_date,**status}
                        if status["status"] == 200:
                            try:
                                if status.get("content_type") not in ("text/csv","application/csv","text/plain","application/octet-stream"):
                                    record["state"]="HOLD_NON_CSV"
                                else:
                                    record.update(csv_audit(body,ticker,a.sample_date))
                            except (UnicodeError,csv.Error,ValueError):
                                record["state"]="HOLD_SCHEMA"
                        result["observations"].append(record)
                        if status["status"] != 200 or record.get("state") in ("HOLD_SCOPE","HOLD_SCHEMA","HOLD_NON_CSV","HOLD_MALFORMED_CSV"):
                            break
        else:
            status,body=get("/openapi.json")
            result["observations"].append({"path":"/openapi.json",**status})
            if status["status"]==200:
                try:
                    spec=json.loads(body)
                    endpoint=spec["paths"]["/v1/options/eod"]["get"]
                    result["options_parameters"]=[x["name"] for x in endpoint.get("parameters",[])]
                    result["response_schema_specified"]=bool(endpoint["responses"]["200"]["content"]["application/json"]["schema"])
                except (KeyError,TypeError,ValueError):
                    result["state"]="HOLD_SCHEMA"
        result.setdefault("state","HOLD_METADATA_ONLY")
    print(json.dumps(result, indent=2))
if __name__ == "__main__":
    main()
