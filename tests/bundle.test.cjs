const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
assert.equal((html.match(/<\/body>/g)||[]).length,1,'HTML must not be injected into script text');
const match=html.match(/<script>\s*([\s\S]*?)<\/script>/);
assert(match,'Expected generated bundle');
const graph=new Proxy({}, {get(t,k){if(k==='createLinearGradient')return ()=>({addColorStop(){}});return ()=>{}},set(){return true}});
const elements=new Map(),eventHandlers={},storage=new Map();
function make(id){return {id,width:360,height:154,hidden:false,innerHTML:'',textContent:'',value:id==='mode-select'?'standard':id==='background-select'?'normal':id==='company-name'?'Bundle Test':'',dataset:{},disabled:false,classList:{toggle(){}},style:{},setAttribute(){},addEventListener(){},getContext(){return graph},querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},focus(){},click(){}}}
function get(id){if(!elements.has(id))elements.set(id,make(id));return elements.get(id)}
const document={hidden:false,getElementById:get,querySelector:()=>make('any'),querySelectorAll:()=>[],addEventListener:(name,fn)=>eventHandlers[name]=fn,createElement:()=>make('new')};
const ctx=vm.createContext({document,window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},requestAnimationFrame:()=>1,performance:{now:()=>0},setTimeout:()=>1,clearTimeout(){},console,Blob,URL});
new vm.Script(match[1],{filename:'index.html'}).runInContext(ctx);
assert(get('boot-status').hidden,'Bundle did not start');assert.match(get('origin-grid').innerHTML,/España/);assert(get('start-btn').disabled);
const click=(action,value='')=>eventHandlers.click({target:{closest(sel){return sel==='[data-action]'?{dataset:{action,value},disabled:false}:null}}});
click('origin','spain');assert(!get('start-btn').disabled);
click('new');assert(get('start-screen').hidden);assert(!get('game-screen').hidden);assert.match(get('page').innerHTML,/Bundle Test/);
assert.match(get('page').innerHTML,/quick-buy/);
click('quick-buy','shop');
assert.equal(JSON.parse(storage.get('cement.v2.save')).owned.spain.shop,2);
click('nav','more');assert.match(get('page').innerHTML,/Finanzas/);
click('nav','finance');assert.match(get('page').innerHTML,/history-chart/);
click('nav','overview');
click('step');assert.match(get('game-date').textContent,/Febrero/);
click('nav','business');assert.match(get('page').innerHTML,/Comercio de barrio/);click('buy','shop');
const save=JSON.parse(storage.get('cement.v2.save'));assert.equal(save.owned.spain.shop,3);assert.equal(save.month,1);assert.equal(save.origin,'spain');
click('nav','overview');click('view','home');assert.match(get('page').innerHTML,/Habitación alquilada/);
click('menu');assert(!get('resume-btn').hidden);click('resume');assert.match(get('game-date').textContent,/Febrero/);
console.log('PASS production HTML: real bundle parses, boots, starts, advances, builds, saves and resumes');
