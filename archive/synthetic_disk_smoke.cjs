"use strict";
const fs=require("node:fs"),path=require("node:path"),os=require("node:os"),zlib=require("node:zlib"),crypto=require("node:crypto");
const {makeStore}=require("./archive_core.cjs");
// Synthetic-only temp directory. Real provider storage explicitly disabled in core.
const root=fs.mkdtempSync(path.join(os.tmpdir(),"gamma-synthetic-"));
const hash=s=>crypto.createHash("sha256").update(s,"utf8").digest("hex");
const resolve=p=>{const v=path.resolve(root,p);if(!v.startsWith(root+path.sep))throw Error("PATH");return v;};
const io={
 read(p){const f=resolve(p);try{const b=fs.readFileSync(f);return p.endsWith(".gz")?zlib.gunzipSync(b).toString("utf8"):b.toString("utf8");}catch(e){if(e.code==="ENOENT")return null;throw e;}},
 create(p,s){const f=resolve(p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,zlib.gzipSync(Buffer.from(s,"utf8")),{flag:"wx",mode:0o600});},
 replace(p,s){const f=resolve(p);fs.mkdirSync(path.dirname(f),{recursive:true});const t=f+"."+crypto.randomUUID()+".tmp";try{fs.writeFileSync(t,s,{flag:"wx",mode:0o600});fs.renameSync(t,f);}finally{if(fs.existsSync(t))fs.unlinkSync(t);}},
 lock(k,fn){const p=resolve("locks/"+k+".lock");fs.mkdirSync(path.dirname(p),{recursive:true});fs.mkdirSync(p);try{return fn()}finally{fs.rmdirSync(p);}}
};
const q={provider:"synthetic",dataset:"option_chain",ticker:"TEST",session_date_et:"2026-12-04",observed_slot_utc:"2026-12-04T10:00:00Z",cutoff_utc:"2026-12-04T10:00:00Z",scope:"dte0-30",mode:"synthetic",schema_version:"v1",page_scope:"all"};
const right={provider:"synthetic",status:"approved",read:true,write:true,id:"fixture-rights",valid_until:"2026-12-05T00:00:00Z"};
const store=makeStore(io,hash,()=>"2026-12-04T12:00:00Z");
try{const a=store.getOrCollect(q,right,()=>({receipt:{status:"complete",row_count:2,retrieved_at:"2026-12-04T11:00:00Z",run_id:"fixture-01",corrects_snapshot_id:null},body:'{"rows":[{"v":2},{"v":4}]}' }));const b=store.getOrCollect(q,right,()=>{throw Error("UNEXPECTED_CALL")});if(a.snapshot_id!==b.snapshot_id||b.api_calls!==0)throw Error("TEST_FAILED");console.log("synthetic gzip disk roundtrip PASS; repeat acquisition = 0");}finally{fs.rmSync(root,{recursive:true,force:true});}
