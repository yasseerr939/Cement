/* DOM-contract smoke tests. Real visual testing is separate. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=['engine.js','art.js','app.js'].map(x=>fs.readFileSync(path.join(__dirname,'../src',x),'utf8')).join('\n');
const graphics=new Proxy({}, {get(t,k){if(k==='createLinearGradient')return ()=>({addColorStop(){}});return ()=>{}},set(){return true}});
const elements=new Map();
function make(id){return {id,width:360,height:154,hidden:false,innerHTML:'',textContent:'',value:id==='mode-select'?'standard':id==='company-name'?'Test Company':'',dataset:{},disabled:false,classList:{toggle(){}},style:{},setAttribute(){},addEventListener(){},getContext(){return graphics},querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},focus(){},click(){}}}
function get(id){if(!elements.has(id))elements.set(id,make(id));return elements.get(id)}
const store=new Map();
const document={hidden:false,getElementById:get,querySelector:()=>make('any'),querySelectorAll:()=>[],addEventListener(){},createElement:()=>make('new')};
const ctx=vm.createContext({document,window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},requestAnimationFrame:()=>1,performance:{now:()=>0},setTimeout:()=>1,clearTimeout(){},console,Blob,URL});
vm.runInContext(src,ctx);
const run=s=>vm.runInContext(s,ctx);
assert.match(get('origin-grid').innerHTML,/Marruecos/);
run("chosenOrigin='morocco';action('new-confirm','')");
assert.match(get('page').innerHTML,/Test Company/);
assert.match(get('metrics').innerHTML,/Patrimonio/);
assert.equal((get('metrics').innerHTML.match(/class="metric /g)||[]).length,4);
assert.equal((get('mobile-nav').innerHTML.match(/data-action="nav"/g)||[]).length,4);
assert.match(get('page').innerHTML,/quick-buy/);
run("action('nav','more')");assert.match(get('page').innerHTML,/Cómo jugar/);
run("action('nav','overview')");
for(let id of ['business','contracts','world','research','finance','ranking','journal','help','more','overview']){
 run("page='"+id+"';render()");assert(get('page').innerHTML.length>450,id+' renders');
 assert(!get('page').innerHTML.includes('undefined'),id+' not undefined');assert(!get('page').innerHTML.includes('NaN'),id+' not NaN');
}
run("page='overview';action('view','home')");assert.match(get('page').innerHTML,/Habitación alquilada/);run("action('housing','')");assert.match(get('modal').innerHTML,/TU VIVIENDA/);run("action('close-modal','')");run("page='business';render();action('buy','shop')");assert.equal(run("count(state,'shop')"),2);
run("for(let i=0;i<4;i++)advance()");assert.equal(run("state.pending.kind"),'choice');assert.match(get('modal').innerHTML,/choice/);assert(!get('modal-root').hidden);
run("let opt=state.pending.order.find(i=>!D[state.pending.id].options[i].corrupt&&quote(state.pending,D[state.pending.id].options[i]).now+state.cash>=0);action('choice',String(opt??-1))");
assert.equal(run('state.pending'),null);assert(get('modal-root').hidden);assert.equal(run("readSave().month"),4);
run("action('menu','');action('resume','')");assert.equal(run('state.month'),4);assert.match(get('page').innerHTML,/Test Company/);
run("state.cash=1e12;state.nextDilemma=999;state.nextShock=999;state.nextIncident=999;for(let i=0;i<12;i++)advance()");assert.equal(run('state.ended'),'victory');assert.match(get('modal').innerHTML,/modo legado/);run("action('continue','')");assert.equal(run('state.ended'),null);assert.equal(run('state.won'),true);
console.log('PASS DOM contract: all ten screens and simplified navigation, purchases, decision modal, save/resume, victory and continuation');
