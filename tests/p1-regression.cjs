const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),assert=require('assert'),fs=require('fs');
global.window={};require(process.env.WEGROW_SAMPLE || require('path').join(process.env.USERPROFILE,'Documents','ChatGPT','記帳理財','本機私用-勿部署-202611.js'));
(async()=>{let b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:375,height:810}});p.setDefaultTimeout(3000);p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(require('url').pathToFileURL(__dirname+'/../frontend/dist/index.html').href+'#analysis');
const v=s=>p.evaluate(s=>eval(s),s);
console.log(await v('[document.title,document.querySelector(".brandHome img").naturalWidth,document.body.innerText.includes("支出變化前")]'));
console.log(await p.evaluate(data=>{
 const batches=data.map(x=>buildBatch(x.file,x.period,x.table,x.who,x.id));
 const rows=batches.flatMap(b=>b.rows).filter(isRegular);
 const sum=rows.filter(r=>r.type==='支出').reduce((a,r)=>a+Math.abs(r.amount),0);
 commitCSV(batches);ensureUnsorted();let n=monthIndex('2026-11');render(n);
 return [rows.length,sum,q('.totals strong').textContent,q('.headline')?.textContent,entries(n,{}).reduce((a,t)=>a+t.cost,0)]
},window.localLedgerBatches));
for(let width of [360,375,390,768,1280]){
 await p.setViewportSize({width,height:810});
 console.log(width,await v('["dashboard","transactions","import","budgets"].map(k=>{navigate(k==="dashboard"?false:k);render(monthIndex("2026-11"));return document.documentElement.scrollWidth-innerWidth})'))
}
await p.reload();console.log(await v('historyCSV.length'));console.log(await v('(()=>{const n=24322,read=()=>entries(n,{}).reduce((a,t)=>a+t.cost,0),id=historyCSV[0].id;commitCSV([],id);const undo=read();commitCSV([],id,true);navigate("budgets");render(n);return [undo,read(),q("#familyLeft").textContent,monthPlan(n).limit,q(".totals div+div strong").textContent]})()'));
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('together-imports-v1',JSON.stringify({active:true,batches:[{id:'one',app:'test',file:'test.csv',who:'A'}],rows:[{batch:'one',month:24322,day:1,cost:168,who:'A',name:'test',cat:'餐飲',sub:''}]}))});await p.goto(p.url().split("#")[0]+"#analysis");await p.reload();console.log(await v('render(24322);[historyCSV.length,q(".totals strong").textContent]'))
}finally{await b.close()}})()



