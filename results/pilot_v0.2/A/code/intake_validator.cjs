"use strict";
// A prototype intake validator; not an approved engine. Synthetic tests only.
function validateBundle(b) {
  const errors=[]; const fail=(code,path)=>errors.push({code,path});
  const sha=x=>typeof x==="string"&&/^[0-9a-f]{40}$/.test(x);
  const stamp=x=>typeof x==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(x)&&Number.isFinite(Date.parse(x));
  const num=x=>typeof x==="number"&&Number.isFinite(x);
  const nonneg=x=>num(x)&&x>=0;
  const cohort={AAPL:"broker_list_confirmed",TSLA:"broker_list_confirmed",BAC:"broker_list_confirmed",RGTI:"broker_list_confirmed",SMR:"broker_list_confirmed",QUBT:"research_only",ACHR:"research_only"};
  if(!b||typeof b!=="object")return [{code:"BUNDLE_INVALID",path:"bundle"}];
  const m=b.manifest||{};
  for(const k of ["common_instruction_commit","rules_commit","universe_commit","code_version"])if(!sha(m[k]))fail("VERSION_INVALID","manifest."+k);
  if(!["A","B"].includes(m.role))fail("ROLE_INVALID","manifest.role");
  if(!["synthetic","historical","prospective"].includes(m.mode))fail("MODE_INVALID","manifest.mode");
  if(!["development","validation","reproduction","prospective"].includes(m.split))fail("SPLIT_INVALID","manifest.split");
  if(typeof m.run_id!=="string"||!m.run_id.trim())fail("RUN_ID_MISSING","manifest.run_id");
  if(!stamp(m.cutoff_utc))fail("TIME_INVALID","manifest.cutoff_utc");
  if(m.split==="development"&&(!stamp(m.cutoff_utc)||m.cutoff_utc.slice(0,4)!=="2024"))fail("SPLIT_DATE","manifest.cutoff_utc");
  if(m.split==="validation"&&(!stamp(m.cutoff_utc)||m.cutoff_utc.slice(0,4)!=="2025"))fail("SPLIT_DATE","manifest.cutoff_utc");
  if(m.split==="reproduction"&&m.cutoff_utc!=="2026-12-03T21:00:00Z")fail("REPRO_CUTOFF","manifest.cutoff_utc");
  const states=["observed","estimated","not_available","not_checked","stale","conflicting","not_applicable","retrieval_failed"];
  const unavailable=["not_available","not_checked","not_applicable","retrieval_failed"];
  const seen=new Set();const obs=new Map();
  for(const [i,o] of (Array.isArray(b.observations)?b.observations:[]).entries()){
    const p="observations["+i+"]";
    if(typeof o.id!=="string"||!o.id||seen.has(o.id))fail("DUPLICATE_OR_MISSING_ID",p);seen.add(o.id);obs.set(o.id,o);
    if(!Object.hasOwn(cohort,o.ticker)||cohort[o.ticker]!==o.cohort)fail("COHORT_MISMATCH",p);
    if(o.mode!==m.mode)fail("MODE_MIX",p);
    if(!states.includes(o.status))fail("STATUS_INVALID",p);
    if(unavailable.includes(o.status)&&o.value!==null)fail("MISSING_NOT_NULL",p);
    if(o.status==="observed"&&!num(o.value))fail("OBSERVED_NOT_NUMERIC",p);
    if(o.status==="estimated"&&(!num(o.value)||!o.method))fail("ESTIMATE_UNDOCUMENTED",p);
    if(typeof o.unit!=="string"||!o.unit)fail("UNIT_MISSING",p);
    if(o.used_as_input){
      if(!["observed","estimated"].includes(o.status))fail("INPUT_NOT_VALID",p);
      if(!stamp(o.observed_at)||!stamp(o.available_at)||!stamp(o.retrieved_at)||!stamp(m.cutoff_utc))fail("TIME_INVALID",p);
      else{
        if(Date.parse(o.observed_at)>Date.parse(o.available_at)||Date.parse(o.available_at)>Date.parse(o.retrieved_at))fail("TIME_ORDER",p);
        if(Date.parse(o.available_at)>Date.parse(m.cutoff_utc)||Date.parse(o.observed_at)>Date.parse(m.cutoff_utc))fail("LOOKAHEAD",p);
      }
      if(m.mode!=="synthetic"&&(o.rights!=="allowed"||!o.source_url||!o.evidence_id))fail("SOURCE_NOT_VERIFIED",p);
    }
  }
  const contracts=new Set();
  for(const [i,c] of (Array.isArray(b.contracts)?b.contracts:[]).entries()){
    const p="contracts["+i+"]";
    if(!c.contract_id||contracts.has(c.contract_id))fail("DUPLICATE_CONTRACT",p);contracts.add(c.contract_id);
    if(!Object.hasOwn(cohort,c.ticker)||cohort[c.ticker]!==c.cohort)fail("COHORT_MISMATCH",p);
    if(c.mode!==m.mode)fail("MODE_MIX",p);
    if(c.official_rank===true&&(m.mode==="synthetic"||c.cohort==="research_only"||c.open_status!=="verified"||c.close_status!=="verified"||m.official_rank_allowed!==true))fail("RANK_GATE",p);
    if(c.entry_status==="observed"){
      if(!stamp(c.entry_at)||!stamp(c.expiry_at)||!stamp(c.last_close_at)||!stamp(m.cutoff_utc))fail("TIME_INVALID",p);
      else if(Date.parse(c.entry_at)<=Date.parse(m.cutoff_utc)||Date.parse(c.entry_at)>=Date.parse(c.last_close_at)||Date.parse(c.last_close_at)>Date.parse(c.expiry_at))fail("ENTRY_TIME_GATE",p);
      if(c.dte_at_cutoff===0)fail("EOD_0DTE",p);
      if(!num(c.entry_ask)||c.entry_ask<=0||!num(c.entry_bid)||c.entry_bid<=0||c.entry_ask<c.entry_bid)fail("INVALID_ENTRY_QUOTE",p);
    }
    if(c.exit_status==="observed"){
      if(c.entry_status!=="observed")fail("EXIT_WITHOUT_ENTRY",p);
      if(!stamp(c.exit_at)||!stamp(c.entry_at)||!stamp(c.last_close_at))fail("TIME_INVALID",p);
      else if(Date.parse(c.exit_at)<Date.parse(c.entry_at)||Date.parse(c.exit_at)>Date.parse(c.last_close_at))fail("EXIT_TIME_GATE",p);
      if(!num(c.exit_bid)||c.exit_bid<=0||!num(c.exit_ask)||c.exit_ask<c.exit_bid)fail("INVALID_EXIT_QUOTE",p);
    }
    if(c.net_pnl!==null&&c.net_pnl!==undefined){
      const fs=["entry_fee","exit_fee","entry_slippage","exit_slippage"];
      if(c.entry_status!=="observed"||c.exit_status!=="observed"||!fs.every(k=>nonneg(c[k]))||!Number.isInteger(c.quantity)||c.quantity<=0||!num(c.multiplier)||c.multiplier<=0)fail("NET_UNSUPPORTED",p);
      else{
        const entry=c.entry_ask*c.multiplier*c.quantity+c.entry_fee+c.entry_slippage;
        const exit=c.exit_bid*c.multiplier*c.quantity-c.exit_fee-c.exit_slippage;
        if(!num(c.net_pnl)||Math.abs(c.net_pnl-(exit-entry))>1e-8)fail("NET_MISMATCH",p);
        if(!num(c.net_roi)||Math.abs(c.net_roi-(exit-entry)/entry)>1e-8)fail("ROI_MISMATCH",p);
      }
    }else if(c.net_roi!==null&&c.net_roi!==undefined)fail("ROI_WITHOUT_NET",p);
  }
  for(const [i,w] of (Array.isArray(b.weeks)?b.weeks:[]).entries()){
    const p="weeks["+i+"]";
    if(w.mode!==m.mode)fail("MODE_MIX",p);
    if(w.status==="no_trade"&&(w.net_pnl!==0||w.attempted!==0||w.blocked!==0||w.unresolved!==0))fail("NO_TRADE_INVALID",p);
    if(["blocked","missing","unresolved"].includes(w.status)&&w.net_pnl!==null)fail("UNKNOWN_WEEK_NOT_NULL",p);
    if(w.net_pnl!==null&&w.net_pnl!==undefined&&m.mode!=="synthetic"&&m.policy_status!=="frozen")fail("POLICY_NOT_FROZEN",p);
    if(w.new_exposure!==undefined&&(!nonneg(w.new_exposure)||!nonneg(w.carry_exposure)||!nonneg(w.budget)||w.new_exposure+w.carry_exposure>w.budget))fail("BUDGET_EXCEEDED",p);
  }
  for(const k of ["observations","contracts","weeks"])if(!Array.isArray(b[k]))fail("ARRAY_REQUIRED",k);
  return errors;
}

function selfTest(){
  const fixture=()=>({manifest:{role:"A",mode:"synthetic",split:"development",run_id:"synthetic-001",common_instruction_commit:"a".repeat(40),rules_commit:"b".repeat(40),universe_commit:"c".repeat(40),code_version:"d".repeat(40),cutoff_utc:"2024-06-03T20:00:00Z",official_rank_allowed:false,policy_status:"draft"},observations:[{id:"o1",ticker:"AAPL",cohort:"broker_list_confirmed",mode:"synthetic",status:"observed",value:0,unit:"shares",observed_at:"2024-06-03T19:59:00Z",available_at:"2024-06-03T19:59:30Z",retrieved_at:"2024-06-04T00:00:00Z",used_as_input:true}],contracts:[{contract_id:"synthetic-1",ticker:"AAPL",cohort:"broker_list_confirmed",mode:"synthetic",official_rank:false,open_status:"unknown",close_status:"unknown",entry_status:"observed",exit_status:"observed",dte_at_cutoff:4,entry_at:"2024-06-04T13:31:00Z",exit_at:"2024-06-05T19:55:00Z",last_close_at:"2024-06-07T19:55:00Z",expiry_at:"2024-06-07T20:00:00Z",entry_bid:1.9,entry_ask:2,exit_bid:2.5,exit_ask:2.6,multiplier:100,quantity:1,entry_fee:1,exit_fee:1,entry_slippage:0,exit_slippage:0,net_pnl:48,net_roi:48/201}],weeks:[{mode:"synthetic",status:"no_trade",net_pnl:0,attempted:0,blocked:0,unresolved:0,budget:10000,new_exposure:0,carry_exposure:0}]});
  const cases=[
    ["AF01","valid zero and net calculation",()=>{},null],
    ["AF02","unavailable cannot become zero",b=>{b.observations[0].status="not_available";b.observations[0].used_as_input=false},"MISSING_NOT_NULL"],
    ["AF03","late publication",b=>b.observations[0].available_at="2024-06-03T20:15:00Z","LOOKAHEAD"],
    ["AF04","unknown timestamp",b=>b.observations[0].available_at=null,"TIME_INVALID"],
    ["AF05","scope mismatch",b=>b.observations[0].ticker="QUBT","COHORT_MISMATCH"],
    ["AF06","duplicate observation",b=>b.observations.push({...b.observations[0]}),"DUPLICATE_OR_MISSING_ID"],
    ["AF07","synthetic rank forbidden",b=>b.contracts[0].official_rank=true,"RANK_GATE"],
    ["AF08","expired entry",b=>b.contracts[0].entry_at="2024-06-08T13:30:00Z","ENTRY_TIME_GATE"],
    ["AF09","EOD 0DTE",b=>b.contracts[0].dte_at_cutoff=0,"EOD_0DTE"],
    ["AF10","crossed entry",b=>b.contracts[0].entry_bid=3,"INVALID_ENTRY_QUOTE"],
    ["AF11","cost unknown",b=>b.contracts[0].exit_fee=null,"NET_UNSUPPORTED"],
    ["AF12","wrong net",b=>b.contracts[0].net_pnl=50,"NET_MISMATCH"],
    ["AF13","unknown week not zero",b=>b.weeks[0].status="missing","UNKNOWN_WEEK_NOT_NULL"],
    ["AF14","overlap capital",b=>{b.weeks[0].carry_exposure=8000;b.weeks[0].new_exposure=3000},"BUDGET_EXCEEDED"],
    ["AF15","no trade vs blocked",b=>b.weeks[0].blocked=1,"NO_TRADE_INVALID"],
    ["AF16","mixed run",b=>b.observations[0].mode="historical","MODE_MIX"],
    ["AF17","held-out year in validation",b=>{b.manifest.split="validation";b.manifest.cutoff_utc="2026-06-03T20:00:00Z"},"SPLIT_DATE"],
    ["AF18","exit after last permitted close",b=>b.contracts[0].exit_at="2024-06-07T20:00:00Z","EXIT_TIME_GATE"],
    ["AF19","missing input array",b=>delete b.observations,"ARRAY_REQUIRED"]
  ];
  return cases.map(([id,description,mutate,expected])=>{const b=fixture();mutate(b);const actual=validateBundle(b).map(e=>e.code);return {id,description,expected:expected||"no errors",actual,status:(expected?actual.includes(expected):actual.length===0)?"PASS":"FAIL"};});
}

if (require.main === module) {
  const fs = require("node:fs");
  const path = process.argv[2];
  const out = path && path !== "--self-test" ? validateBundle(JSON.parse(fs.readFileSync(path,"utf8"))) : selfTest();
  console.log(JSON.stringify(out,null,2));
  process.exitCode = path && path !== "--self-test" ? Number(out.length > 0) : Number(out.some(x => x.status !== "PASS"));
}
module.exports = {validateBundle,selfTest};
