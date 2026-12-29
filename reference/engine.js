'use strict';
function station(data){
 const {start,cards,actions,items}=data;
 if(!Object.hasOwn(cards,start)) throw Error('start -> '+start);
 for(const [id,card] of Object.entries(cards)){
  for(const key of card.choices){
   const act=actions[key];
   if(!act) throw Error(id+' -> '+key);
   for(const r of act.routes||[act]){
    if(!Object.hasOwn(cards,r.to))throw Error(id+' / '+key+' -> '+r.to);
   }
   for(const item of [...act.needs||[],...act.gain||[]]){
    if(!Object.hasOwn(items,item))throw Error(id+' / '+key+' -> '+item);
   }
  }
 }
 const initial=()=>({card:start,bag:[],flags:{stamp:false,unlock:false,send:false},log:[]});
 function locked(s,key){
  if(!cards[s.card].choices.includes(key))return '当前不可用';
  const a=actions[key];
  if(a.once&&s.flags[a.once])return '已'+a.label;
  const absent=(a.needs||[]).filter(i=>!s.bag.includes(i));
  return absent.length?'缺'+absent.map(i=>items[i]).join('、'):'';
 }
 function step(s,key){
  if(locked(s,key))return s;
  const a=actions[key],next=structuredClone(s);
  if(a.once)next.flags[a.once]=true;
  next.bag.push(...(a.gain||[]));
  next.card=a.routes?a.routes.find(r=>!r.when||next.flags[r.when]).to:a.to;
  if(a.once||a.routes)next.log.push(a.label);
  return next;
 }
 function session(){
  let now=initial(),saved;
  return {
   get state(){return structuredClone(now)},
   get slot(){return saved?JSON.parse(saved):null},
   act(key){now=step(now,key)},
   save(){saved=JSON.stringify(now)},
   load(){if(saved)now=JSON.parse(saved)},
   reset(){now=initial();saved=undefined}
  }
 }
 return {initial,locked,step,session};
}
if(typeof module!=='undefined')module.exports=station;
