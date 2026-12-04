function smoke(){
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
 const approx=(a,b)=>Math.abs(a-b)<1e-9;
 const rank=(x,a,min=40)=>a.length<min?null:100*(a.filter(v=>v<x).length+.5*a.filter(v=>v===x).length)/a.length;
 const combine=(p,i)=>p==null||i==null?null:Math.sqrt(p*i);
 const available=(p,c)=>p!=null&&Date.parse(p)<=Date.parse(c);
 const hedge=(n,m,d0,d1)=>-n*m*(d1-d0);
 const net=(ask,bid,m,fee1,fee2)=>[ask,bid,fee1,fee2].some(v=>v==null)?null:(bid*m-fee2-ask*m-fee1)/(ask*m+fee1);
 const rows=[];
 const add=(id,expected,actual,ok)=>rows.push({id,expected,actual,status:ok?"PASS":"FAIL"});
 const h=[hedge(-500,100,.4,.7),hedge(500,100,.4,.7)];
 add("T01","+15000/-15000 shares",h.map(Math.round).join("/"),approx(h[0],15000)&&approx(h[1],-15000));
 const r=net(2,1.5,100,0,0);add("T09","-0.25 gross ROI",r,approx(r,-.25));
 const past=Array(20).fill(100),today=200,adv=mean([...past.slice(1),today]),rvol=today/mean(past);
 add("BT-01","ADV=105 RVOL=2",`${adv}/${rvol}`,adv===105&&rvol===2);
 const av=[available("2024-01-02T21:15:00Z","2024-01-02T21:00:00Z"),available("2023-12-29T21:15:00Z","2024-01-02T21:00:00Z"),available(null,"2024-01-02T21:00:00Z")];
 add("BT-02","late=false prior=true unknown=false",av.join("/"),!av[0]&&av[1]&&!av[2]);
 add("BT-03","60 and null",`${combine(90,40)}/${combine(90,null)}`,combine(90,40)===60&&combine(90,null)===null);
 add("BT-04","null (7<20)",String(rank(5,[1,2,3,4,5,6,7],20)),rank(5,[1,2,3,4,5,6,7],20)===null);
 const n=net(2,1.5,100,1,1);add("BT-05","negative despite +10% spot",n,n<0);
 const g=net(2,3,100,1,1);add("WT06","98/201; unknown fee->null",`${g}/${net(2,3,100,null,1)}`,approx(g,98/201)&&net(2,3,100,null,1)===null);
 const within=(exit,end)=>Date.parse(exit)<=Date.parse(end);
 add("WT02","cross-year=false; same-year=true",`${within("2025-01-03","2024-12-31")}/${within("2024-12-27","2024-12-31")}`,!within("2025-01-03","2024-12-31")&&within("2024-12-27","2024-12-31"));
 return rows;
}
console.log(JSON.stringify(smoke(), null, 2));
