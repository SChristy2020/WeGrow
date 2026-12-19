const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:360,height:800}});p.setDefaultTimeout(5000)
const errors=[];p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
await p.clock.setFixedTime(new Date('2028-02-29T15:30:00Z'))
await p.goto(require('url').pathToFileURL(__dirname+'/../frontend/dist/index.html').href)
const v=s=>p.evaluate(s=>eval(s),s),click=s=>p.click(s),fill=(s,x)=>p.fill(s,String(x)),total=()=>v('q(".totals strong").textContent')
assert.equal(await total(),'$0');assert.equal(await v('asOf'),'2028-02-29')
await v('navigate(true);billForm(null)');await fill('#billName','租金');await fill('#cost',9000);await fill('#due',31);await v('q("#add").requestSubmit()')
assert.equal(await v('listBills(index,29)'),9000)
for(const expected of ['$9,000','$0','$9,000']){await click('[data-pay]');await click('#yes');assert.equal(await total(),expected)}
assert.equal(await v('entries(index,{})[0].day'),29)
await click('#inTab');await click('#newIn');await fill('#inName','月薪');await fill('#inValue',40000);await fill('#inDue',31);await click('#inSave')
await click('#inQueue button');await fill('#inShare',15000);await click('#inSave')
assert.deepEqual(await v('[book.receipts.length,book.receipts[0].value-book.receipts[0].share,q("#inQueue").hidden]'),[1,25000,true])
await v('navigate("people");editPerson(people[0])');await p.check('#individual');await fill('#personalAmount',5000);await click('#savePerson')
assert.deepEqual(await v('["","shared",people[0].id].map(s=>{scope=s;return withinBudget(index)})'),[30000,25000,5000])
await v('scope="";navigate("import")')
const csv='日期,記錄類型,主類別,子類別,幣種,金額,名稱\n2028/2/26,支出,住家,,TWD,9000,房租\n2028/2/28,支出,餐飲,,TWD,120,午餐'
await p.setInputFiles('#csvSource',{name:'test.csv',mimeType:'text/csv',buffer:Buffer.from(csv)})
await click('#pendingReview td:nth-child(2) button');console.log(await v('[q("#matchDialog").open,staged[0].rows.map(r=>r.dup)]'));await p.selectOption('#matchList select >> nth=0',{index:1});await click('#matchDone')
await click('#pendingReview td:nth-child(3) button');await click('#bvContent tbody button');await p.check('[value=skip]');await click('#singleSave');await click('#bvClose');await click('#applyBatch')
assert.equal(await total(),'$9,120')
await v('commitCSV([],historyCSV[0].id);render(index)');assert.equal(await total(),'$9,000')
await v('commitCSV([],historyCSV[0].id,true);render(index)');assert.equal(await total(),'$9,120')
await v('navigate(false);view="analysis";render(index)')
assert.equal(await v('q(".headline").textContent'),'$9,120')
await click('#privacy');assert.equal(await v('q(".headline").textContent'),'••••')
await p.reload();assert.equal(await total(),'••••')
for(const width of [360,390,768,1280]){
await p.setViewportSize({width,height:800})
for(const page of [false,true,'people','transactions','budgets','import']){
await v('navigate('+JSON.stringify(page)+')')
const data=await v('[document.documentElement.scrollWidth-document.documentElement.clientWidth,document.body.innerText.match(/[$][0-9,]+|9,120|9,000|40,000|15,000|25,000/g)]')
if(data[0]>0||data[1])console.log(width,page,data)
assert(data[0]<=0 && !data[1])
}}
await click('#privacy');await v('navigate(false)');assert.equal(await total(),'$9,120')
await p.clock.setFixedTime(new Date('2028-02-29T16:05:00Z'));await v('refreshDate()')
assert.deepEqual(await v('[asOf,monthCode(index),listBills(index,31),entries(index,{}).length]'),['2028-03-01','2028-03',9000,0])
assert.deepEqual(errors,[]);console.log('P1 integration OK')
}finally{await b.close()}})()




