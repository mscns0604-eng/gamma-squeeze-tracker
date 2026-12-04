function runTests(makeStore,hash){
 const files=new Map(),locks=new Set(),io={read:p=>files.get(p)??null,create:(p,s)=>{if(files.has(p))throw Error("EXISTS");files.set(p,s)},replace:(p,s)=>files.set(p,s),lock:(p,fn)=>{if(locks.has(p))throw Error("BUSY");locks.add(p);try{return fn()}finally{locks.delete(p)}}};let now="2026-12-04T12:00:00Z";
 const store=makeStore(io,hash,()=>now),q={provider:"synthetic",dataset:"option_chain",ticker:"TEST",session_date_et:"2026-12-04",observed_slot_utc:"2026-12-04T10:00:00Z",cutoff_utc:"2026-12-04T10:00:00Z",scope:"dte0-30",mode:"synthetic",schema_version:"v1",page_scope:"all"},r={provider:"synthetic",status:"approved",read:true,write:true,id:"fixture-rights",valid_until:"2026-12-05T00:00:00Z"},receipt={status:"complete",row_count:2,retrieved_at:"2026-12-04T11:00:00Z",run_id:"fixture-01",corrects_snapshot_id:null},body='{"rows":[{"v":2},{"v":4}]}';
 let calls=0,first;const results=[],test=(name,fn)=>{try{results.push({name,pass:!!fn()})}catch(e){results.push({name,pass:false,error:e.message})}},reject=(fn,reason)=>{try{fn();return false}catch(e){return e.message===reason}};
 test("one synthetic acquisition",()=>{first=store.getOrCollect(q,r,()=>{calls++;return {receipt,body}});return first.status==="SAVED"&&calls===1});
 test("repeat acquisition zero calls",()=>store.getOrCollect(q,r,()=>{calls++;throw Error("UNEXPECTED")}).api_calls===0&&calls===1);
 test("two model calculations same snapshot",()=>{const a=store.inspect(q,r),b=store.inspect(q,r),rows=JSON.parse(a.body).rows;return a.snapshot_id===b.snapshot_id&&rows.reduce((x,y)=>x+y.v,0)===6&&Math.max(...JSON.parse(b.body).rows.map(x=>x.v))===4});
 test("duplicate idempotent",()=>store.save(q,r,receipt,body).status==="DUPLICATE");
 test("new observation miss",()=>store.inspect({...q,observed_slot_utc:"2026-12-04T10:01:00Z",cutoff_utc:"2026-12-04T10:01:00Z"},r).status==="MISS");
 test("unknown rights block",()=>reject(()=>store.inspect(q,{...r,status:"unknown"}),"RIGHTS_BLOCKED"));
 test("revoked rights block",()=>reject(()=>store.inspect(q,{...r,status:"revoked"}),"RIGHTS_BLOCKED"));
 test("live provider blocked",()=>reject(()=>store.inspect({...q,provider:"marketdata"},r),"LIVE_DISABLED"));
 test("partial cannot overwrite complete",()=>reject(()=>store.save(q,r,{...receipt,status:"partial"},body),"PARTIAL_CANNOT_REPLACE_COMPLETE"));
 test("changed data requires correction reference",()=>reject(()=>store.save(q,r,receipt,'{"rows":[{"v":3},{"v":4}]}'),"EXPLICIT_CORRECTION_REQUIRED"));
 test("correction appends new revision",()=>{const a=store.save(q,r,{...receipt,corrects_snapshot_id:first.snapshot_id},'{"rows":[{"v":3},{"v":4}]}');return a.snapshot_id!==first.snapshot_id&&store.inspect(q,r).snapshot_id===a.snapshot_id&&[...files.keys()].filter(x=>x.startsWith("raw/")).length===2});
 test("partial initial not reused",()=>{const p={...q,ticker:"PARTIAL"};store.save(p,r,{...receipt,status:"partial"},body);return store.getOrCollect(p,r,()=>{throw Error("UNEXPECTED")}).status==="PARTIAL"});
 test("row count mismatch",()=>reject(()=>store.save(q,r,{...receipt,row_count:3},body),"ROW_COUNT"));
 test("expired blocked",()=>{now="2026-12-05T00:00:00Z";const a=reject(()=>store.inspect(q,r),"RIGHTS_BLOCKED");now="2026-12-04T12:00:00Z";return a});
 test("integrity mismatch blocked",()=>{const key=[...files.keys()].find(x=>x.includes("/TEST/")&&x.startsWith("manifests/"));const m=JSON.parse(files.get(key));files.set(m.revisions.at(-1).raw_path,"corrupted");return reject(()=>store.inspect(q,r),"RAW_INTEGRITY")});
 return results;
}
const {makeStore}=require('./archive_core.cjs');const {createHash}=require('node:crypto');const results=runTests(makeStore,s=>createHash('sha256').update(s,'utf8').digest('hex'));console.log(JSON.stringify(results,null,2));if(results.some(x=>!x.pass))process.exitCode=1;
