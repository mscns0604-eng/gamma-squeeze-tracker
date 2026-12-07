// B L0 exploratory comparator; offline, no automatic data retrieval or trading.
// Input text rows: ticker c1 c2 c3 c4 fri_open fri_high fri_low volume1_M volume2_M volume3_M volume4_M.
// Only 2026-12-01..04 ET; no other dates; caller must verify scope and rights. No 20/60d or official signal.
export function scan(universe, input, oldQueue, suspect) {
  if(!Array.isArray(universe)||universe.length!==102||new Set(universe.map(x=>x.ticker)).size!==102||typeof input!=="string"||input.length>100000)throw Error("invalid universe/input");
  const lookup=new Map(),allowed=new Set(universe.map(x=>x.ticker));
  const avg=a=>a.reduce((s,x)=>s+x,0)/a.length,median=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y);return (b[Math.floor((b.length-1)/2)]+b[Math.ceil((b.length-1)/2)])/2};
  const ret=(a,b)=>(a/b-1)*100;
  for(const line of input.trim().split(/\n/)){const [ticker,...s]=line.trim().split(/\s+/);const a=s.map(Number);
    if(!allowed.has(ticker)||lookup.has(ticker)||a.length!==11||a.some(v=>!Number.isFinite(v)||v<=0))throw Error("invalid row "+ticker);
    const [c1,c2,c3,c4,o,h,l,v1,v2,v3,v4]=a;
    if(h<Math.max(o,c4)||l>Math.min(o,c4))throw Error("invalid OHLC "+ticker);
    lookup.set(ticker,{ticker,friday:ret(c4,c3),thursday:ret(c3,c2),three:ret(c4,c1),friUp:ret(h,o),friDown:ret(l,o),gap:ret(o,c3),intraday:ret(c4,o),rv3:v4/avg([v1,v2,v3]),rv2Thu:v3/avg([v1,v2]),retention:c3>c2?(c4-c2)/(c3-c2):null,closeLocation:h>l?(c4-l)/(h-l):null});
  }
  const rows=universe.map(u=>{const v=lookup.get(u.ticker);return {...u,old25:oldQueue.includes(u.ticker),adjustment_review:suspect.includes(u.ticker),data_status:v?"OBSERVED_EXPLORATORY":"MISSING",...(v||{})}});
  for(const r of rows){if(r.data_status==="MISSING")continue;const peers=rows.filter(x=>x.ticker!==r.ticker&&x.sector===r.sector&&x.data_status==="OBSERVED_EXPLORATORY");r.peerMedian=peers.length>=3?median(peers.map(x=>x.friday)):null;r.peerExcess=r.peerMedian===null?null:r.friday-r.peerMedian;}
  function stat(rs){const n=rs.length;return {n,up:rs.filter(r=>r.friday>0).length,down:rs.filter(r=>r.friday<0).length,flat:rs.filter(r=>r.friday===0).length,mean:avg(rs.map(r=>r.friday)),median:median(rs.map(r=>r.friday)),abs5:rs.filter(r=>Math.abs(r.friday)>=5).length,up10:rs.filter(r=>r.friUp>=10).length,down10:rs.filter(r=>r.friDown<=-10).length};}
  const valid=rows.filter(r=>r.data_status==="OBSERVED_EXPLORATORY");
  const diag=(rs)=>{let up=rs.filter(r=>r.thursday>=5),dn=rs.filter(r=>r.thursday<=-5),up10=rs.filter(r=>r.thursday>=10),upVol=up.filter(r=>r.rv2Thu>=1.5);return {all:stat(rs),old:stat(rs.filter(r=>r.old25)),outside:stat(rs.filter(r=>!r.old25)),up5:{n:up.length,continued:up.filter(r=>r.friday>0).length,up10:up.filter(r=>r.friUp>=10).length},up10:{n:up10.length,continued:up10.filter(r=>r.friday>0).length},up5rv:{n:upVol.length,continued:upVol.filter(r=>r.friday>0).length},down5:{n:dn.length,continued:dn.filter(r=>r.friday<0).length,down10:dn.filter(r=>r.friDown<=-10).length}}};
  const sectors=[...new Set(valid.map(r=>r.sector))].map(s=>({sector:s,...stat(valid.filter(r=>r.sector===s))}));
  const by=(field,reverse=false)=>[...valid].sort((a,b)=>(reverse?1:-1)*(a[field]-b[field])||a.ticker.localeCompare(b.ticker));
  return {rows,summary:diag(valid),sensitivity:diag(valid.filter(r=>!r.adjustment_review)),sectors,top:by("friday").slice(0,10),bottom:by("friday",true).slice(0,10),top3:by("three").slice(0,8),bestRV:by("rv3").slice(0,8),up10:valid.filter(r=>r.friUp>=10),down10:valid.filter(r=>r.friDown<=-10)};
}
