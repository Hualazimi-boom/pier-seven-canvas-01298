const $=id=>document.getElementById(id);
const engine=station(story),play=engine.session();
function render(feedback=''){
 const s=play.state,card=story.cards[s.card],end=!card.choices.length;
 $('title').textContent=card.title;
 $('place').textContent=card.place+'   /   '+(end?'旅途结束':'末班列车 · 23:47');
 $('body').textContent=card.body;
 $('quote').textContent=card.quote;
 $('bag').textContent=s.bag.length?s.bag.map(k=>story.items[k]).join('　·　'):'尚未取得物品';
 $('count').textContent=s.bag.length+' / 3';
 $('steps').textContent=s.log.length+' 记';
 $('log').replaceChildren();
 if(!s.log.length)$('log').textContent='今夜尚无记录';
 for(const text of s.log){const li=document.createElement('li');li.textContent=text;$('log').append(li)}
 $('wire').hidden=!s.flags.unlock;
 $('message').textContent=s.flags.unlock?(s.flags.send?'已发电报　':'待发电报　')+story.telegram:'';
 $('pass').src='../input/'+(s.flags.send?'wire':'ticket')+'.svg';
 $('pass').alt=s.flags.send?'北岬灯塔电报回执':'第七码头至北岬的单程票';
 $('load').disabled=!play.slot;
 $('save').disabled=end;
 $('status').textContent=feedback||(play.slot?'存档 A · '+story.cards[play.slot.card].place:'存档 A 为空');
 $('choices').replaceChildren();
 for(const id of card.choices){
  const el=document.createElement('button'),reason=engine.locked(s,id);
  el.dataset.id=id;
  el.textContent=story.actions[id].label;el.disabled=!!reason;
  if(reason){const hint=document.createElement('small');hint.textContent=reason;el.append(hint)}
  else if(story.actions[id].once||id==='board')el.className='primary';
  el.onclick=event=>{if(event.detail>1)return;play.act(id);render();if(innerWidth<720)document.querySelector('article').scrollIntoView()};
  $('choices').append(el);
 }
 coast(s);
}
$('save').onclick=()=>{play.save();render('已保存 A · '+story.cards[play.state.card].place)};
$('load').onclick=()=>{play.load();render('已恢复存档 A')};
$('reset').onclick=()=>{play.reset();render('新旅程 · 存档已清空')};
render();

