const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:1100,height:1800}});p.setDefaultTimeout(2200);p.on('pageerror',e=>console.log(e.stack))
await p.goto(require('url').pathToFileURL(__dirname+'/../frontend/index.html').href+'#budgets')
async function show(){await p.click('#categoryTab');await p.click('#sortCats');console.log(await p.evaluate(()=>[document.body.scrollWidth,Object.values(localStorage).filter(s=>s.includes("網路費")).map(s=>JSON.parse(s)[0]?.cat),localStorage['together-category-tree-v1'],Object.values(localStorage).filter(s=>s.startsWith('{"limit"'))]))}
await show()
async function drag(a,d,out=false){
const row=s=>p.locator('.catLine').filter({hasText:s}).first()
const g=await row(a).locator('.catGrip').boundingBox(),t=await row(d).boundingBox()
console.log(g,t)
await p.mouse.move(g.x+12,g.y+18);await p.mouse.down();await p.mouse.move(out?g.x-13:t.x+100,t.y+18,{steps:10});await p.mouse.up()
await p.getByText('確認移動',{exact:true}).click();await p.waitForTimeout(150);await p.reload();await show()}
await p.click('[aria-label=下移餐飲]');await p.click('#cancelSort');await p.click('#sortCats');await p.click('[aria-label=下移餐飲]');await p.click('#saveSort');await p.click('#sortCats');
for(const [a,d] of [['日用品','餐飲'],['午餐','早餐']]){
const grip=s=>p.locator('.catLine').filter({hasText:s}).first().locator('.catGrip').boundingBox()
const g=await grip(a),t=await grip(d)
await p.mouse.move(g.x+12,g.y+18);await p.mouse.down();await p.mouse.move(t.x+12,t.y+18,{steps:8})
console.log(await p.locator('#moveHint').innerText());await p.mouse.up()
}
await p.click('#saveSort');await p.reload();await show()
const labels=await p.locator('.catLine .treeEdit').allTextContents()
if(!labels[0].includes('餐飲')||!labels[1].includes('午餐'))throw Error('order')
await drag('日用品','交通');await drag('日用品','交通',true);await drag('清潔用品','日用品');await p.setViewportSize({width:390,height:1800});await drag('加油','交通',true)
}finally{await b.close()}})()
