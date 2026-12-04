"""Read-only pre-2026 source probe. No raw data is printed or committed.
Check provider terms/rate limits before use. Use Python 3 stdlib.
No credential, paid subscription, login bypass, or market orders.
"""
import csv, io, json, hashlib, urllib.request, urllib.parse
from datetime import datetime
SYMBOLS = ["AAPL","TSLA","BAC","RGTI","QUBT","ACHR","SMR"]
def retrieve(url, payload=None):
    headers = {"User-Agent": "Mozilla/5.0"}
    if payload is not None:
        headers.update({"Content-Type":"application/json","Accept":"application/json"})
    request = urllib.request.Request(url, data=json.dumps(payload).encode() if payload is not None else None, headers=headers)
    with urllib.request.urlopen(request,timeout=15) as response:
        return response.status,response.read(2_000_000)
def source_hash(obj):
    return hashlib.sha256(json.dumps(obj,sort_keys=True).encode()).hexdigest()
def vix(name):
    url = "https://cdn.cboe.com/api/global/us_indices/daily_prices/"+name+"_History.csv"
    status,b = retrieve(url)
    data = {}
    for row in csv.DictReader(io.StringIO(b.decode("utf-8-sig"))):
        d=datetime.strptime(row["DATE"],"%m/%d/%Y").date().isoformat()
        if "2022-12-01"<=d<="2025-12-31":
            try: data[d]=float(row["CLOSE"])
            except (ValueError,TypeError): data[d]=None
    return {"series":name,"status":status,"rows":len(data),"annual":{str(y):sum(d.startswith(str(y)) and v is not None for d,v in data.items()) for y in [2023,2024,2025]},"hash":source_hash(data)}
def short_interest(t):
    url="https://api.finra.org/data/group/otcMarket/name/consolidatedShortInterest"
    p={"limit":100,"compareFilters":[{"compareType":"equal","fieldName":"symbolCode","fieldValue":t},{"compareType":"greater","fieldName":"settlementDate","fieldValue":"2023-12-31"},{"compareType":"lesser","fieldName":"settlementDate","fieldValue":"2026-01-01"}]}
    status,b=retrieve(url,p);j=sorted(json.loads(b),key=lambda x:x["settlementDate"])
    return {"ticker":t,"status":status,"rows":len(j),"revision_dates":[x["settlementDate"] for x in j if x.get("revisionFlag") not in [None,"","N",False]],"hash":source_hash(j)}
def chain():
    sql="SELECT date,act_symbol,expiration,COUNT(*) AS chain_rows FROM option_chain WHERE date IN ('2024-06-03','2025-06-02','2025-11-03') AND act_symbol IN ('AAPL','TSLA','BAC','RGTI','QUBT','ACHR','SMR') GROUP BY date,act_symbol,expiration ORDER BY date,act_symbol,expiration"
    status,b=retrieve("https://www.dolthub.com/api/v1alpha1/post-no-preference/options/master?q="+urllib.parse.quote(sql))
    data=json.loads(b)
    return {"status":status,"query_execution_status":data.get("query_execution_status"),"rows":data.get("rows")}
if __name__=="__main__":
    # Intentionally sequential; no retries or bulk scraping.
    for fn,tasks in [(vix,["VIX","VIX9D","VIX3M"]),(short_interest,SYMBOLS)]:
        for t in tasks:
            try: print(json.dumps(fn(t)))
            except Exception as e: print(json.dumps({"source":t,"error":str(e)}))
    try: print(json.dumps(chain()))
    except Exception as e: print(json.dumps({"source":"options","error":str(e)}))
