function runChecks(){
 const out=[];const check=(id,expected,actual)=>out.push({id,expected,actual,status:JSON.stringify(expected)===JSON.stringify(actual)?"PASS":"FAIL"});
 const roi=(ask,bid,m=100,feeIn=7.5,feeOut=7.5)=>Math.round((bid*m-feeOut-ask*m-feeIn)/(ask*m+feeIn)*10000)/100;
 check("C01_WT06_fee_break_even","0",String(roi(.50,.65)));
 check("C02_WT03_gross_gain_net_loss",-4.65,roi(1,1.10));
 check("C03_WT06_unknown_fee",null,((a,b,f)=>f==null?null:roi(a,b,100,f,f))(1,1.2,null));
 const known=(published,cutoff)=>published<=cutoff;
 check("C04_T05_BT02_vix_after_cutoff",false,known("2026-12-03T21:15:00Z","2026-12-03T21:00:00Z"));
 check("C05_WT02_label_horizon_crosses_split",false,known("2026-01-02T20:55:00Z","2025-12-31T23:59:59Z"));
 const quotes=[{bid:1.40,ask:1.45,size:1},{bid:1.10,ask:1.15,size:1}];
 const idx=quotes.findIndex(q=>q.bid>=1.30&&q.size>0&&q.ask>=q.bid);
 check("C06_WT04_trigger_not_fill",1.10,quotes[idx+1]?.bid??null);
 const valid=(bid,ask,size)=>bid>0&&ask>=bid&&size>0;
 check("C07_WT04_crossed_quote_invalid",false,valid(1.4,1.3,1));
 check("C08_WT05_no_trade_vs_missing",[0,null],["no_trade","blocked"].map(s=>s==="no_trade"?0:null));
 const qty=(available,cost)=>Math.floor(available/cost);
 check("C09_WT05_integer_budget",1,qty(100,57.5));
 const cohort=(s)=>s==="mpop_list_confirmed"?"eligible_research":"research_only";
 check("C10_T21_unknown_broker_group","research_only",cohort("not_confirmed_in_snapshot"));
 return out;
}
console.log(JSON.stringify(runChecks(), null, 2));
