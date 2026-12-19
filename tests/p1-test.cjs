const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
for(const width of [360,1280]){
const p=await b.newPage({viewport:{width,height:780}});p.setDefaultTimeout(2300);const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto(require('url').pathToFileURL(__dirname+'/../frontend/index.html').href);
const v=s=>p.evaluate(s=>eval(s),s),click=s=>p.click(s),fill=(s,x)=>p.fill(s,x),total=()=>v('Number(q(".totals strong").textContent.replace(/[^0-9]/g,""))');
let start=await total();
await click('#quickOut');await fill('#txCost','160');await fill('#txName','晚餐');await click('#txClose');assert.equal(await total(),start);
await click('#quickOut');await fill('#txCost','160');await fill('#txName','晚餐');await p.selectOption('#txWho',{index:1});await p.selectOption('#txOwner',{index:1});
assert(await v('q("#txDialog").scrollWidth<=q("#txDialog").clientWidth'));
await v('window.orig=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error()}');await click('#txForm .action');assert(await v('q("#txDialog").open&&q("#txError").textContent&&q("#txCost").value==="160"'));await v('Storage.prototype.setItem=window.orig');
await click('#txForm .action');assert.equal(await total(),start+160);assert(await v('Object.values(changes[index]).some(t=>t.owner!==t.who&&t.cost===160)'));
await click('#savedEntry button');await p.waitForTimeout(150);assert((await p.innerText('#details')).includes('晚餐'));
const sums=()=>v('Object.fromEntries(Object.entries(budgetItems).map(([k,items])=>[k,items.reduce((sum,t)=>sum+t[3],0)]))');
const before=await sums();
await p.locator('[data-tx]').filter({hasText:'晚餐'}).first().click();
const old=await p.inputValue('#txCat'),owner=await p.inputValue('#txOwner');
const target=await v('Array.from(q("#txCat").options).find(o=>o.value&&o.value!==q("#txCat").value&&!o.disabled).value');
await p.selectOption('#txCat',target);assert.equal(await p.inputValue('#txOwner'),owner);
await click('#txForm .action');
const after=await sums();assert.equal(before[old]-after[old],160);assert.equal(after[target]-before[target],160);
await p.goto(p.url().split('#')[0]+'#dashboard');await p.reload();assert.equal(await total(),start+160);
await click('#quickIn');await fill('#inValue','5000');await fill('#inName','兼職');await fill('#inShare','1200');await fill('#inDate','2026-11-12');await click('#inSave');console.log(width,await v('[index,book.receipts.length,q("#inError").textContent]'));assert(await v('index===24322&&book.receipts.at(-1).share===1200'));await click('#savedEntry button');await p.waitForTimeout(150);assert((await p.innerText('body')).includes('兼職'));assert.deepEqual(errors,[]);
await p.close()
}}finally{await b.close()}})()
