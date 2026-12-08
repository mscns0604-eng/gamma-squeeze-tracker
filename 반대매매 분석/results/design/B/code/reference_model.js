// Offline, bounded synthetic reference, no API or order execution.
// Proposed B model v0.1; feature extraction and historical evaluation not implemented.
function clamp(x,a=-1,b=1){return Math.max(a,Math.min(b,x))}

function finite(x){return typeof x==="number"&&Number.isFinite(x)}

function score(parts,weights){
  let seen=0, sum=0, detail={};
  for(const [k,w] of Object.entries(weights)){
    if(!finite(w)||w<=0)throw Error("weight");
    const x=parts[k];
    if(x===null||x===undefined){detail[k]=null;continue}
    if(!finite(x)||x< -1||x>1)throw Error("component "+k);
    seen+=w;sum+=w*x;detail[k]=w*x;
  }
  const total=Object.values(weights).reduce((a,b)=>a+b,0);
  if(Math.abs(total-100)>1e-9)throw Error("weight sum");
  return {score:seen===100?50+sum/2:null,observed_center:seen?50+sum/2:null,coverage_weight:seen,lower:50+(sum-(100-seen))/2,upper:50+(sum+(100-seen))/2,contributions:detail};
}

function reversal(x){
  if(![1,-1].includes(x.d))throw Error("direction");
  const d=x.d, f=(keys,fn)=>keys.every(k=>finite(x[k]))?clamp(fn()):null;
  if((finite(x.atr5)&&x.atr5<=0)||(finite(x.adv)&&x.adv<=0)||(finite(x.volumeRatio)&&x.volumeRatio<0))throw Error("invalid denominator");
  const p={
    exhaustion:f(["oldSignedER","newSignedER"],()=>d*(x.newSignedER-x.oldSignedER)),
    structure:f(["close","pivot","atr5"],()=>d*(x.close-x.pivot)/x.atr5),
    flow:f(["signedVolumeBalance"],()=>d*x.signedVolumeBalance),
    relative:f(["residualChangeZ"],()=>d*x.residualChangeZ/2),
    context:f(["themeSignedER","marketSignedER"],()=>d*(0.6*x.themeSignedER+0.4*x.marketSignedER))
  };
  for(const k of ["oldSignedER","newSignedER","signedVolumeBalance","themeSignedER","marketSignedER"])if(finite(x[k])&&Math.abs(x[k])>1)throw Error("bounded input "+k);
  return {...score(p,{exhaustion:25,structure:25,flow:20,relative:20,context:10}),parts:p,d};
}

function distortion(x){
  if(![1,-1].includes(x.d))throw Error("direction");
  const f=(k)=>finite(x[k])?clamp(-x.d*x[k]/2,0,1):null;
  const a=f("atrShock"),b=f("residualZ");
  return {score:a===null||b===null?null:100*(0.5*a+0.5*b),atr:a,residual:b};
}

function signedER(p){if(!Array.isArray(p)||p.length<2||p.length>121||!p.every(x=>finite(x)&&x>0))return null;let den=0;for(let i=1;i<p.length;i++)den+=Math.abs(p[i]-p[i-1]);return den?clamp((p.at(-1)-p[0])/den):null}

function peerMean(rows,self){const others=rows.filter(x=>x.ticker!==self);if(new Set(others.map(x=>x.ticker)).size!==others.length)throw Error("duplicate peer");const ok=others.filter(x=>finite(x.r));return {n:ok.length,eligible:others.length,mean:ok.length>=3?ok.reduce((a,b)=>a+b.r,0)/ok.length:null}}

function quoteGate(q){
  const required=["ask","bid","size","multiplier","fx","entryCost","exitReserve","qty"];
  if(!required.every(k=>finite(q[k]))||typeof q.brokerEligible!=="boolean"||typeof q.rights!=="boolean"||typeof q.synced!=="boolean")return {state:"MISSING",cost:null};
  if(q.ask<=0||q.bid<=0||q.bid>q.ask||q.size<0||q.multiplier<=0||q.fx<=0||q.entryCost<0||q.exitReserve<0||!Number.isInteger(q.qty)||q.qty<1||!Number.isInteger(q.multiplier))return {state:"BLOCKED",cost:null};
  const cost=q.ask*q.multiplier*q.qty*q.fx+q.entryCost;
  const spread=(q.ask-q.bid)/((q.ask+q.bid)/2);
  const state=!q.rights||!q.brokerEligible||!q.synced||q.size<q.qty?"BLOCKED":cost<60000?"EXPLORATORY_BELOW_BUDGET":cost>400000?"ABOVE_BUDGET":"BUDGET_ELIGIBLE";
  return {state,cost,spread,exitReserve:q.exitReserve,totalCashRequired:cost+q.exitReserve};
}

function stress(q,s){
  if(quoteGate(q).state!=="BUDGET_ELIGIBLE")return null;
  if(!["delta","gamma","theta","vega"].every(k=>finite(q[k]))||!["dS","dIV","days","spreadMultiplier","exitFx","exitCost"].every(k=>finite(s[k]))||q.gamma<0||q.vega<0||Math.abs(q.delta)>1||s.days<0||s.spreadMultiplier<0||s.exitFx<=0||s.exitCost<0)return null;
  const mid=(q.ask+q.bid)/2, futureMid=Math.max(0,mid+q.delta*s.dS+0.5*q.gamma*s.dS*s.dS+q.theta*s.days+q.vega*s.dIV);
  const futureBid=Math.max(0,futureMid-(q.ask-q.bid)*s.spreadMultiplier/2);
  return {futureBid,net:futureBid*q.multiplier*q.qty*s.exitFx-s.exitCost-quoteGate(q).cost,kind:"synthetic_or_model_stress_not_forecast"};
}

function available(row,cutoff){const a=Date.parse(row.available_at),o=Date.parse(row.observed_at),t=Date.parse(cutoff);return Number.isFinite(a)&&Number.isFinite(o)&&Number.isFinite(t)&&o<=a&&a<=t}

function conflict(a,b){return {gamma:a,contrarian:b,conflict:!!a&&!!b&&a.direction!==b.direction&&["up","down"].includes(a.direction)&&["up","down"].includes(b.direction)}}

function runTests(){
 const cases=[];const test=(id,fn)=>{try{const evidence=fn();cases.push({id,pass:evidence===true||evidence?.pass===true,evidence})}catch(e){cases.push({id,pass:false,error:String(e)})}};
 const x={d:1,oldSignedER:-0.9,newSignedER:0.6,close:102,pivot:101,atr5:1,signedVolumeBalance:.6,residualChangeZ:1.6,themeSignedER:.4,marketSignedER:.2};
 const q={ask:2,bid:1.9,size:1,multiplier:100,fx:1300,entryCost:1000,exitReserve:1000,qty:1,brokerEligible:true,rights:true,synced:true,delta:.4,gamma:.03,theta:-.1,vega:.15};
 test("T01 score all favorable",()=>score({a:1},{a:100}).score===100);
 test("T02 score all adverse",()=>score({a:-1},{a:100}).score===0);
 test("T03 missing not neutral",()=>{let r=score({a:1,b:null},{a:50,b:50});return {pass:r.score===null&&r.lower===50&&r.upper===100&&r.coverage_weight===50,r}});
 test("T04 no observations",()=>{let r=score({a:null},{a:100});return r.score===null&&r.observed_center===null&&r.lower===0&&r.upper===100});
 test("T05 reversal favorable",()=>{let r=reversal(x);return {pass:r.score>75,r}});
 test("T06 continuing crash adverse",()=>{let r=reversal({...x,newSignedER:-1,close:98,signedVolumeBalance:-.8,residualChangeZ:-2,themeSignedER:-.8,marketSignedER:-.8});return {pass:r.score<25,r}});
 test("T07 mirrored put symmetry",()=>{let y={...x,d:-1,oldSignedER:-x.oldSignedER,newSignedER:-x.newSignedER,close:100,pivot:101,signedVolumeBalance:-x.signedVolumeBalance,residualChangeZ:-x.residualChangeZ,themeSignedER:-x.themeSignedER,marketSignedER:-x.marketSignedER};return reversal(y).score===reversal(x).score});
 test("T08 missing theme",()=>{let r=reversal({...x,themeSignedER:null});return r.score===null&&r.coverage_weight===90&&r.upper-r.lower===10});
 test("T09 flat ER undefined",()=>signedER([100,100,100])===null);
 test("T10 ER trend",()=>signedER([100,98,96])===-1&&signedER([100,102,100])===0);
 test("T11 LOO self excluded",()=>{let r=peerMean([{ticker:"A",r:10},{ticker:"B",r:1},{ticker:"C",r:2},{ticker:"D",r:3}],"A");return r.mean===2&&r.n===3});
 test("T12 small peer unknown",()=>peerMean([{ticker:"A",r:1},{ticker:"B",r:2},{ticker:"C",r:3}],"A").mean===null);
 test("T13 future release",()=>!available({observed_at:"2026-12-08T14:00:00Z",available_at:"2026-12-08T15:01:00Z"},"2026-12-08T15:00:00Z"));
 test("T14 exact cutoff",()=>available({observed_at:"2026-12-08T14:00:00Z",available_at:"2026-12-08T15:00:00Z"},"2026-12-08T15:00:00Z"));
 test("T15 cost valid",()=>quoteGate(q).cost===261000&&quoteGate(q).state==="BUDGET_ELIGIBLE");
 test("T16 above budget",()=>quoteGate({...q,ask:3.1}).state==="ABOVE_BUDGET");
 test("T17 below budget",()=>quoteGate({...q,ask:.4,bid:.35}).state==="EXPLORATORY_BELOW_BUDGET");
 test("T18 no rights",()=>quoteGate({...q,rights:false}).state==="BLOCKED");
 test("T19 crossed quotes",()=>quoteGate({...q,bid:2.1}).state==="BLOCKED");
 test("T20 missing actual multiplier",()=>quoteGate({...q,multiplier:null}).state==="MISSING");
 test("T21 spot rises but IV loss",()=>{let r=stress(q,{dS:1,dIV:-5,days:1,spreadMultiplier:1.5,exitFx:1300,exitCost:1000});return {pass:r.net<0,r}});
 test("T22 conflict no suppression",()=>{let a={direction:"up",score:80},b={direction:"down",score:70};let r=conflict(a,b);return r.conflict&&r.gamma===a&&r.contrarian===b});
 test("T23 distortion not reversal",()=>distortion({d:1,atrShock:-2,residualZ:-2}).score===100&&reversal({...x,newSignedER:-1,close:98,signedVolumeBalance:-.8,residualChangeZ:-2,themeSignedER:-.8,marketSignedER:-.8}).score<25);
 test("T24 integer contracts",()=>quoteGate({...q,qty:1.5}).state==="BLOCKED");
 test("T25 zero quote size",()=>quoteGate({...q,size:0}).state==="BLOCKED");
 test("T26 invalid input reject",()=>{try{reversal({...x,atr5:0});return false}catch{return true}});
 test("T27 duplicate peer reject",()=>{try{peerMean([{ticker:"B",r:1},{ticker:"B",r:2}],"A");return false}catch{return true}});
 test("T28 insufficient score no fabricated value",()=>distortion({d:1,atrShock:-2,residualZ:null}).score===null);
 return {kind:"SYNTHETIC_ONLY",passed:cases.filter(x=>x.pass).length,total:cases.length,cases};
}

if (typeof module !== "undefined") { module.exports={score,reversal,distortion,signedER,peerMean,quoteGate,stress,available,conflict,runTests}; if (require.main===module) { const r=runTests(); console.log(JSON.stringify(r,null,2)); if(r.passed!==r.total)process.exitCode=1; } }
