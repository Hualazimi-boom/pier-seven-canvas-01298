const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const data=require('../input/story.json'),engine=require('../reference/engine.js')(data);
const {initial,locked,step,session}=engine;
function go(p,route){for(const key of route.split(' ')){assert.equal(locked(p.state,key),'',p.state.card+' / '+key);p.act(key)}}
test('12 cards, original inputs and embedded data match',()=>{
 assert.equal(Object.keys(data.cards).length,12);
 const text=fs.readFileSync(path.join(__dirname,'../reference/data.js'),'utf8');
 assert.deepEqual(JSON.parse(text.trim().slice('const story = '.length,-1)),data)
});
test('gates and blocked actions are side-effect free',()=>{
 const p=session();
 for(const id of ['unlock','send']){assert.match(locked(p.state,id),/缺/);p.act(id);assert.deepEqual(p.state,initial())}
 go(p,'board');assert.equal(p.state.card,'stranded');p.act('stamp');assert.deepEqual(p.state.log,['上车'])
});
test('A rewinds all state and remains reusable',()=>{
 const p=session();go(p,'stamp unlock back');p.save();
 const a={card:'pier',bag:['ticket','key','address'],flags:{stamp:true,unlock:true,send:false},log:['检票','开柜']};
 assert.deepEqual(p.slot,a);
 go(p,'send');p.act('send');assert.deepEqual(p.state.log,['检票','开柜','发报']);
 go(p,'board');assert.equal(p.state.card,'together');p.load();assert.deepEqual(p.state,a);
 go(p,'board');assert.equal(p.state.card,'alone');assert.deepEqual(p.state.log,['检票','开柜','上车']);
 p.load();assert.deepEqual(p.state,a);p.reset();p.load();assert.deepEqual(p.state,initial());assert.equal(p.slot,null)
});
test('navigation is free and actions are single-use',()=>{
 const p=session();go(p,'shore hall gate stamp back hall box unlock back hall wire send back');
 for(const key of ['stamp','unlock','send']){assert.match(locked(p.state,key),/^已/);p.act(key)}
 assert.deepEqual(p.state.log,['检票','开柜','发报'])
});
test('exhaustive graph, shortest successful actions, terminal states',()=>{
 const seen=new Set(),queue=[initial()],ends={},cards=new Set();
 for(const s of queue){
  const key=JSON.stringify([s.card,s.bag,s.flags]);if(seen.has(key))continue;
  seen.add(key);cards.add(s.card);
  const choices=data.cards[s.card].choices;
  if(!choices.length){
   const label=data.cards[s.card].title;
   ends[label]=Math.min(ends[label]??Infinity,s.log.length);
   assert.equal(s.card,s.flags.send?'together':s.flags.stamp?'alone':'stranded')
  }
  for(const id of choices)if(!locked(s,id))queue.push(step(s,id))
 }
 console.log('reachable',seen.size,'cards',cards.size,ends);
 assert.equal(seen.size,31);assert.equal(cards.size,12);assert.deepEqual(ends,{滞留:1,独行:2,重逢:4})
});
test('dangling edge exits nonzero with source and target, clean graph passes',()=>{
 const bad=structuredClone(data);bad.actions.unlock.to='lostPier';
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pier-test-')),file=path.join(dir,'fault.json');
 const run=(...args)=>require('node:child_process').spawnSync(process.execPath,[path.join(__dirname,'validate.cjs'),...args],{encoding:'utf8'});
 try{fs.writeFileSync(file,JSON.stringify(bad));const r=run(file);assert.equal(r.status,1);assert.match(r.stderr,/pier.*unlock.*lostPier/);assert.equal(run().status,0)}
 finally{fs.unlinkSync(file);fs.rmdirSync(dir)}
});

test('unavailable actions cannot bypass card requirements',()=>{
 const p=session();go(p,'hall gate');p.act('board');p.act('unlock');
 assert.deepEqual(p.state,{...initial(),card:'gate'});
 go(p,'stamp board');assert.equal(p.state.card,'alone');assert.deepEqual(p.state.log,['检票','上车'])
});
test('a later save replaces a prior slot without sharing mutable arrays',()=>{
 const p=session();p.save();go(p,'stamp unlock wire');p.save();
 const snapshot=p.slot;snapshot.bag.length=0;snapshot.flags.send=true;snapshot.log.push('上车');
 go(p,'send board');p.load();assert.equal(p.state.card,'wire');assert.equal(p.state.flags.send,false);
 assert.deepEqual(p.state.bag,['ticket','key','address']);assert.deepEqual(p.state.log,['检票','开柜'])
});
test('all three endings close exactly one shown route',()=>{
 for(const [path,expected] of [['board','stranded'],['stamp board','alone'],['stamp unlock send board','together']]){
  const p=session();go(p,path);
  assert.equal(p.state.card,expected);assert.deepEqual(data.cards[expected].choices,[]);
  const before=p.state;
  for(const action in data.actions){p.act(action);assert.deepEqual(p.state,before)}
 }
});
