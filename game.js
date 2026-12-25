const $=id=>document.getElementById(id),modal=$('modal'),key='duskstride-1';
let storage=true,page='',section=0,summary,hold=false,timer,ac,frameTime=0,lastSave=0,step=0;
try{const data=JSON.parse(localStorage.getItem(key));if(data?.gear&&data?.record)s=data}catch{storage=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{
  if(storage)note('Storage unavailable • session only');storage=false
 }
}
function note(text){
 (modal.open?modal:document.querySelector('main')).append($('notice'));
 $('notice').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('notice').textContent='',2400);
}
// Short synthesized cues for actions and collisions.
function audio(){
 if(s.mute||!window.AudioContext)return;
 ac??=new AudioContext();if(ac.state==='suspended')ac.resume().catch(()=>{});
}
function sound(f,to,d=.13,vol=.045,kind='triangle'){
 if(!ac||s.mute)return;
 const a=ac.createOscillator(),b=ac.createGain(),t=ac.currentTime;
 a.type=kind;a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(to,t+d);
 b.gain.setValueAtTime(vol,t);b.gain.exponentialRampToValueAtTime(.0001,t+d);
 a.connect(b).connect(ac.destination);a.start(t);a.stop(t+d)
}
emit=(type,a,b,c,d)=>{
 const r=s.run;
 if(s.still&&['jump','wave','lightning'].includes(type))return;
 switch(type){
  case 'note':return note(a);
  case 'jump':sound(196,550,.18);effect('sparks',0,a,0,snow,.25);break;
  case 'dash':sound(700,98,.2);break;
  case 'burst':sound(85,660,.5,.1,'sawtooth');break;
  case 'wave':effect('ring',a,0,0,0,.28);break;
  case 'warn':sound(360,120,.35,.05,'square');break;
  case 'victory':sound(250,1150,.55,.11);break;
  case 'boss':sound(120,39,.9,.18,'sawtooth');break;
  case 'attack':
   if(b&&(s.hero||r.boss))effect('beam',b.x,b.y+12,0,[gold,'#acffaa','#ffa9ff'][s.hero],.14);
   sound(a?235:174,52,.1,.045,'sawtooth');break;
  case 'bolt':effect('beam',a,b,0,aqua,.22);break;
  case 'lightning':for(const o of targets())effect('lightning',o.x,o.y+10,0,0,.18);break;
  case 'hurt':sound(134,33,.29,.1,'sawtooth');shake=.16;effect('text',0,r.y+36,'−'+a,'#ff8297');break;
  case 'text':effect('text',a,b,c,d);break;
  case 'impact':effect('text',a,b+18,c+(d?'!':''),d?gold:snow);if(!s.still)effect('sparks',a,b,0,gold,.25);break;
  case 'kill':sound(110,27,.25,.085,'square');effect('sparks',a,b,0,'#ff9160');break;
  case 'collect':sound(870,1350,.09,.046);break;
 }
};
const fmt=n=>n>99999?Math.floor(n/1000)+'k':Math.floor(n).toLocaleString('en-US');
const number=(n,k='coin')=>'<span class="number '+k+'">'+icon(k)+fmt(n)+'</span>';
const wallet=()=>number(s.gold)+number(s.gems,'gem');
const bar=(v,n,c='')=>'<span class="track"><i style="width:'+clamp(100*v/n,0,100)+'%;'+(c?'background:'+c:'')+'"></i></span>';
const btn=(id,label,cls='secondary',disabled=false)=>'<button data-act="'+id+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const row=(k,title,desc,end='',tag='')=>'<div class="row"><span class="art">'+icon(k)+'</span><div class="info">'+(tag?'<small>'+tag+'</small>':'')+'<strong>'+title+'</strong><p>'+desc+'</p></div>'+end+'</div>';
const stats=list=>'<div class="stats">'+list.map(([name,value])=>'<div><b>'+value+'</b><small>'+name+'</small></div>').join('')+'</div>';
const tabs=names=>'<div class="tabs">'+names.map((n,i)=>btn('tab-'+i,n,'tab'+(i===section?' active':''))).join('')+'</div>';
const regionName=z=>realm(z)[0]+(cycle(z)?' '+(cycle(z)+1):'');
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function replace(id,html){const el=$(id);if(el._html!==html){el.innerHTML=html;el._html=html}}
const canClaim=i=>!s.claimed.includes(i)&&record(deeds[i][3])>=deeds[i][4];
function hud(){
 const r=s.run,z=r?.z??s.start;
 $('home').hidden=!!r;$('play').hidden=!r;
 replace('portrait','<span class="face">'+icon(['hero','bow','wand'][s.hero])+'</span><span><b>'+(r?r.hp+' / '+hpMax():heroes[s.hero][0])+'</b>'+
  (r?bar(r.hp,hpMax(),'#ff5b6c')+'<small>Lv. '+s.level+' · '+r.rank+' ✦</small>':bar(s.xp,need())+'<small>Level '+s.level+'</small>')+'</span>');
 replace('status',r?number(r.gold)+number(r.gems,'gem'):wallet());
 replace('menu',icon(r?'pause':'gear'));$('menu').dataset.act=r?'pause':'settings';
 $('menu').setAttribute('aria-label',r?'Pause':'Settings');
 if(!r){
  replace('place',(z+1)+' · '+regionName(z));
  replace('start',(s.runs?'Run again':'Begin run')+icon('arrow'));
  replace('nav',[['profile','hero','Hero',s.points||s.equipped.length<Math.min(s.high,relicSlots())],['forge','hammer','Forge',gear.some((q,i)=>G(i)<q[4]&&cost(i)<=s.gold)],['road','map','Worlds'],['quests','book','Quests',deeds.some((_,i)=>canClaim(i))]].map(([id,k,n,ready])=>btn(id,icon(k)+n,ready?'ready':'')).join(''));
  return;
 }
 const b=r.boss;
 const cue=r.objects.find(o=>o.speed&&o.x>3&&o.x<o.speed*(1-.1*B(9))*(o.kind==='wall'?.37:.53));
 replace('progress',b?realm(z)[1]+' &nbsp; <b>'+Math.ceil(Math.max(0,b.hp))+' HP</b>'+bar(b.hp,b.max,'#ff866f'):
  regionName(z)+' &nbsp; <b>'+fmt(r.meters)+' m</b>'+bar(Math.floor(r.road),lengthOf(z),'#ffd462'));
 replace('light','Blessing '+r.rank+' '+bar(Math.floor(r.light),lightNeed(),'#c897ff'));
 replace('call',b&&cue?'<span>'+(cue.kind==='wall'?'Dash!':cue.kind==='high'?'Stay low!':cue.kind==='spire'?'Double jump!':'Jump!')+'</span>':b?.warn?'<span class="windup">'+warnings[b.pattern]+'…</span>':r.combo>=5?'<span>×'+r.combo+' streak</span>':'');
 let tip='';
 const shrine=r.objects.find(o=>o.kind==='shrine'&&o.x<147);
 if(shrine)tip='Jump for '+(shrine.treasure?'crystals':'light')+' • Stay low to heal';
 else if(b)tip=s.manual?'Hold Strike • Wait for the cue':'Auto Strike • Watch the cue';
 else if(r.meters<21)tip=s.manual?'Hold Strike to attack':'Auto Strike • Tap left to jump';
 else if(r.meters<55)tip='Tap to hop • Hold for height';
 else if(r.meters<80)tip='Tap again for a double jump';
 else if(r.meters<110)tip=s.manual?'Dash through danger':'Tap right to dash';
 else if(r.charge>=100)tip='Burst ready!';
 else if(r.meters<130)tip='Fill Burst with hits and coins';
 replace('tips',tip?'<span>'+tip+'</span>':'');
 $('jumps').dataset.left=2-r.jumps;
 $('dash').classList.toggle('readyDash',!r.cool);
 $('dash').querySelector('i').style.height=(1-r.cool/dashTime())*100+'%';
 $('burst').querySelector('i').style.height=r.charge+'%';
 $('burst').classList.toggle('primed',r.charge>=100);
}
function profile(){
 const h=heroes[s.hero];
 return stats([['Health',hpMax()],['Damage',power()],['Hero level',s.level]])+bar(s.xp,need())+
 '<p class="center">'+s.xp+' / '+need()+' XP · '+s.points+' talent points</p>'+tabs(['Classes','Talents','Pets','Relics'])+
 (section===0?heroes.map(([name,d,,,level,k],i)=>row(k,name,d,btn('hero-'+i,h===heroes[i]?'Active':s.level<level?'Lv. '+level:'Choose','buy',h===heroes[i]||s.level<level))).join(''):
 section===1?'<p>Gain one point per hero level. Reassign your points freely at camp. Each talent has 20 ranks.</p>'+talents.map(([name,k,d],i)=>row(k,name+' · '+T(i),d,btn('talent-'+i,T(i)===20?'Max':'+1','buy',T(i)>=20||!s.points))).join('')+btn('reset','Refund points','secondary',!s.talents.some(Boolean)):
 section===3?'<p>'+s.equipped.length+' / '+relicSlots()+' relics worn. Beat each keeper for its relic. Win again in higher cycles to reach rank 5. Extra slots at worlds 4, 8 and 12.</p>'+
 relics.map(([name,k,desc],i)=>row(k,name+(relicRank(i)?' · '+relicRank(i):''),desc+' per rank',relicRank(i)?btn('relic-'+i,R(i)?'Remove':'Equip','buy',!R(i)&&s.equipped.length>=relicSlots()):'', 'World '+(i+1))).join(''):
 '<p>Spend crystals from chests, quests and keepers. Train up to rank 8 and bring one familiar along.</p>'+pets.map(([name,k,d,,level],i)=>row(k,name+' · '+s.pets[i],d,'<div>'+btn('pet-'+i,s.level<level?'Lv. '+level:s.pets[i]===8?'Max':number(petCost(i),'gem'),'buy',s.level<level||s.gems<petCost(i)||s.pets[i]===8)+(s.pets[i]?btn('equip-'+i,s.pet===i?'Active':'Equip','equip',s.pet===i):'')+'</div>')).join(''));
}
function road(){
 const last=cycle(s.high);
 let html='<p>Each keeper unlocks the next camp. Start at an earlier camp to gather blessings before the hard fights. A star each for victory, a flawless keeper and a flawless region.</p>';
 for(let lap=last;lap>=0;lap--){
  html+='<h3>Cycle '+(lap+1)+'</h3>';
  html+=realms.map(([name,boss],i)=>{
   const z=i+12*lap,locked=z>s.high;
   return row(locked?'skull':s.stars[z]?'star':'map',(z+1)+'. '+name,boss+' · '+lengthOf(z)+' m',btn('start-'+z,locked?'Locked':s.start===z?'Here':'Travel','buy',locked||s.start===z),stars(s.stars[z]||0))
  }).join('');
 }
 return html+'<p>After Eclipse Keep the road continues with tougher enemies and longer regions.</p>';
}
function quests(){
 const t=task();
 return '<span class="eyebrow">Bounty '+(s.tasks+1)+' · automatic</span><h3>'+t.label+'</h3>'+bar(s.progress,t.n)+
 '<p>'+s.progress+' / '+t.n+' &nbsp; · &nbsp; '+number(t.pay)+' '+number(2,'gem')+'</p>'+
 stats([['Best run',fmt(record('best'))+'m'],['Kills',fmt(record('kills'))],['Runs',s.runs]])+
 deeds.map(([name,desc,k,key,n],i)=>row(k,name,desc+' · '+fmt(Math.min(record(key),n))+'/'+fmt(n),btn('claim-'+i,s.claimed.includes(i)?'Done':number(5+i,'gem'),'buy',!canClaim(i)),canClaim(i)?'Claim +'+(100+50*i)+' gold':'')).join('');
}
function buildInfo(){
 const r=s.run;
 return stats([['Damage',power()],['Dash',dashTime().toFixed(1)+'s'],['Streak',r.combo]])+
 '<h3>Blessings · '+r.rank+'</h3>'+bar(r.light,lightNeed())+'<p>Earn light from travel, kills and coins to gain blessings for this run.</p>'+
 boons.map(([name,k,d],i)=>B(i)?row(k,name+' '+B(i),d):'').join('')+
 '<h3>Fusions</h3><p>Reach rank II in both blessings to unlock the combined effect.</p>'+fusions.map(([name,a,b,d],i)=>row(boons[a][1],name,d,'',(fused(i)?'Active · ':'')+boons[a][0]+' '+B(a)+' + '+boons[b][0]+' '+B(b))).join('');
}
const guide='<h3>The twilight road</h3><p>Run as far as you can. Tap the left side to hop, hold for a longer jump or tap again in the air. The two diamonds show jumps left. Tap the right side to dash. Use the Burst button when charged.</p><p>Auto Strike swings when an enemy is in range. Switch it off in Settings for manual combat. In manual mode, hold the right side to strike and use the Dash button to dodge. Fight in the air for bonus damage. Dash through enemies and walls for a moment of invulnerability.</p><p>Collect coins and land hits to charge Burst. Tap it when the sun lights up. Follow the arcs of coins to find chests and potions. At a shrine, jump to take the upper reward or stay grounded to heal and recharge.</p><h3>Keepers</h3><p>Your weapon reaches the keeper across the arena. Wait for the Jump or Dash cue. Jump the low sweeps, stay grounded for high shots and dash through the tall red walls.</p><h3>Camp</h3><p>Blessings and fusions last for a single run. Hero levels, gold, crystals, talent points, upgrades and familiars stay with you. Travel to unlocked camps from Worlds. Equip keeper relics in Hero. They gain a rank in each new cycle up to rank 5.</p><p>Keyboard • Space or ↑ jumps, Shift or K dashes, J or Z strikes, L or X casts Burst. Esc pauses.</p>';
function choicePage(){
 const r=s.run;
 return '<p>Choose one power for this run. Reach rank II in both halves of a pair to unlock a fusion.</p>'+r.choice.map(i=>{
  if(i<0)return btn('elixir','Restore 100 HP','gold');
  const [name,k,desc]=boons[i],f=fusions.find(a=>a[1]===i||a[2]===i);
  const extra=f&&!fused(fusions.indexOf(f))?'<em>'+f[0]+' · pair with '+boons[f[1]===i?f[2]:f[1]][0]+'</em>':'';
  return btn('pick-'+i,'<span class="art">'+icon(k)+'</span><span class="info"><small>Rank '+(B(i)+1)+'</small><strong>'+name+'</strong><p>'+desc+'</p>'+extra+'</span>','row pick')
 }).join('')+btn('reroll','Reroll · '+r.rerolls,'secondary',!r.rerolls||r.choice[0]<0);
}
function content(){
 const r=s.run;
 switch(page){
 case 'profile':return profile();
 case 'quests':return quests();
 case 'road':return road();
 case 'forge':return '<p>Permanent upgrades for all three classes. Each purchase adds one rank.</p>'+gear.map(([name,k,d,,max],i)=>row(k,name+' · '+G(i),d,btn('gear-'+i,G(i)>=max?'Max':number(cost(i)),'buy',G(i)>=max||s.gold<cost(i)))).join('');
 case 'choice':return choicePage();
 case 'camp':return '<h1>'+stars(r.lastStars)+'</h1><p class="center">'+realm(r.z-1)[1]+' defeated · '+number(r.pending,'gem')+'</p>'+(r.prize>=0?row(relics[r.prize][1],relics[r.prize][0]+' · Rank '+relicRank(r.prize),'Equip in Hero → Relics at camp.','', 'Permanent relic'):'')+'<h3>Next · '+regionName(r.z)+'</h3><p>Choose a reward. Every path restores 25% of your health and grants a reroll.</p>'+
  [['heart','Rest','Recover another 60% of your health.'],['bolt','Invoke','Choose an extra blessing and fill Burst.'],['coin','Plunder','Take '+(150+r.z*40)+' gold and 3 crystals.']].map(([k,name,d],i)=>btn('camp-'+i,icon(k)+'<span class="info"><strong>'+name+'</strong><p>'+d+'</p></span>','row pick')).join('');
 case 'pause':return '<h3>'+regionName(r.z)+' · '+fmt(r.meters)+' m</h3>'+bar(r.hp,hpMax(),'#ff6384')+btn('resume','Resume','gold')+'<div class="pair">'+btn('info','How to play')+btn('settings','Controls & sound')+'</div>'+btn('confirm','Bank loot and leave')+buildInfo();
 case 'confirm':return '<p>End this run at '+fmt(r.meters)+' m? Your earnings and unlocked camps are saved. Run blessings will expire.</p>'+btn('retire','End run','gold')+btn('pause','Go back');
 case 'report':{
  const a=summary;
  return '<h1>'+fmt(a.meters)+' m</h1><p class="center">'+regionName(a.z)+' · Best '+fmt(record('best'))+' m</p>'+stats([['Gold',fmt(a.gold)],['Crystals',a.gems],['Hero XP',a.xp]])+
  stats([['Kills',a.kills],['Best streak',a.best],['Keepers',a.bosses]])+(a.levels?'<h3>Level '+s.level+' · +'+a.levels+' talent points</h3>':'')+
  '<p>Loot banked. Your next run starts in '+regionName(s.start)+'.</p>'+btn('start','Run again','gold')+'<div class="pair">'+btn('forge','Forge')+btn('profile','Hero')+'</div>'+btn('close','Return to camp');
 }
 case 'settings':return btn('auto','Auto Strike · '+(s.manual?'Off':'On'))+btn('sound','Sound effects · '+(s.mute?'Off':'On'))+btn('motion','Reduced motion · '+(s.still?'On':'Off'))+btn('info','How to play')+'<p>'+(storage?'Saved automatically on this device.':'Storage unavailable.')+' Add to your home screen for offline play. Updates load at camp.</p>';
 case 'info':return guide;
 }
}
function stop(){
 pressed.clear();sync();
 if(s.run){s.run.jumpQueue=s.run.dashQueue=0}
}
function show(id,keep=false){
 stop();const pos=keep?$('sheet').querySelector('article')?.scrollTop||0:0;
 page=id;
 const titles={profile:'Hero',forge:'Forge',road:'Worlds',quests:'Quests',pause:'Paused',choice:'Blessing '+s.run?.rank,camp:'Keeper slain',settings:'Settings',info:'How to play',confirm:'Return to camp?',report:'Run complete'};
 $('sheet').innerHTML='<div class="head"><h2>'+titles[id]+'</h2>'+(['choice','camp'].includes(id)?'':btn('close',icon('close'),'square'))+'</div>'+
  (['forge','profile','quests'].includes(id)?'<div class="wallet">'+wallet()+'</div>':'')+'<article><div class="inner">'+content()+'</div></article>';
 if(!modal.open)modal.showModal();
 $('sheet').querySelector('article').scrollTop=pos;
}
function resume(){
 modal.close();page='';frameTime=performance.now();step=0;hud();resize();save();
 if(s.run?.choice)show('choice');else if(s.run?.pending)show('camp');
}
function finish(){
 summary=end();fx=[];resume();show('report');sound(280,48,.58);
}
function action(id){
 const [op,str]=id.split('-'),i=Number(str);
 if(op==='close'){
  if(page==='choice'||page==='camp')return;
  if(s.run&&page!=='pause')return show('pause');
  return resume()
 }
 if(op==='resume')return resume();
 if(op==='retire')return finish();
 if(op==='start'&&str==null&&!s.run){start();fx=[];resume();sound(140,660,.32);return}
 if(op==='pick'||op==='elixir'){if(choose(op==='elixir'?-1:i)){sound(500,1200);resume()}return}
 if(op==='camp'&&str!=null){if(campChoice(i))resume();return}
 if(op==='reroll'){reroll();save();return show('choice')}
 if(op==='sound'){s.mute=!s.mute;audio();sound(175,440);save();return show(page)}
 if(op==='auto'){s.manual=!s.manual;layout();save();hud();return show(page,true)}
 if(op==='motion'){s.still=!s.still;save();return show(page)}
 if(op==='tab'){section=i;return show(page)}
 if(op==='profile'&&s.run)return show('pause');
 if(['gear','talent','claim','pet','relic','hero','equip','start','reset'].includes(op)){
  if(buy(op,i)){
   sound(340,850);save();hud();if(op==='start')return resume();show(page,true)
  }
  return
 }
 section=0;show(op)
}
const controls=$('controls');
controls.innerHTML=[['jump','Jump','Space'],['dash','Dash','K'],['burst','Burst','L'],['attack','Strike','Hold J']].map(([id,n,k])=>'<button id="'+id+'" aria-label="'+n+'"><i></i>'+icon(id==='burst'?'sun':id==='attack'?'sword':id)+n+'<small>'+k+'</small>'+(id==='jump'?'<span id="jumps" aria-hidden="true"><b></b><b></b></span>':'')+'</button>').join('');
function layout(){
 controls.classList.toggle('auto',!s.manual);
 $('attack').hidden=!s.manual
}
layout();
const pressed=new Map();
let jumpHeld=false;
function sync(){
 const down=new Set(pressed.values());
 hold=down.has('attack');jumpHeld=down.has('jump');
 for(const b of controls.children)b.classList.toggle('pressed',down.has(b.id))
}
function press(source,id){
 if(!s.run||page||pressed.has(source))return;
 pressed.set(source,id);sync();act(id)
}
function release(source){if(pressed.delete(source))sync()}
const fieldRoot=document.querySelector('main');
fieldRoot.addEventListener('pointerdown',e=>{
 if(!s.run||page||e.button!==0||e.target.closest('header'))return;
 let id=e.target.closest('#controls button')?.id;
 if(!id){
  // The playfield extends the two outer pads. Allow near misses on inner buttons.
  const x=e.clientX,y=e.clientY;
  const box=fieldRoot.getBoundingClientRect();
  const left=x<box.left+box.width/2;
  id=left?'jump':s.manual?'attack':'dash';
  for(const key of s.manual?['dash','burst']:['burst']){
   const b=$(key).getBoundingClientRect();
   if(x>b.left-6&&x<b.right+6&&y>b.top-12&&y<b.bottom+12)id=key
  }
 }
 e.preventDefault();fieldRoot.setPointerCapture(e.pointerId);press(e.pointerId,id)
});
fieldRoot.addEventListener('pointermove',e=>{
 const id=pressed.get(e.pointerId);
 if(!id||page)return;
 // Roll from a held action to another pad. Require a deliberate slide inside.
 const next=document.elementFromPoint(e.clientX,e.clientY)?.closest('#controls button');
 if(!next||next.id===id)return;
 const a=next.getBoundingClientRect();
 if(e.clientX<a.left+9||e.clientX>a.right-9||e.clientY<a.top+9)return;
 release(e.pointerId);press(e.pointerId,next.id)
});
for(const type of ['pointercancel','pointerup','lostpointercapture']){
 fieldRoot.addEventListener(type,e=>release(e.pointerId))
}
const keys={Space:'jump',ArrowUp:'jump',KeyW:'jump',KeyK:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyJ:'attack',KeyZ:'attack',KeyX:'burst',KeyL:'burst'};
document.addEventListener('keydown',e=>{
 if(page)return;
 if(!s.run){if((e.code==='Enter'||e.code==='Space')&&!e.repeat&&e.target===document.body){audio();action('start')}return}
 if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();show('pause');save();return}
 if(keys[e.code]){e.preventDefault();if(!e.repeat){audio();press(e.code,keys[e.code])}}
});
document.addEventListener('keyup',e=>{if(keys[e.code])release(e.code)});
document.addEventListener('pointerdown',audio,{passive:true});
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-act]');if(el&&!el.disabled)action(el.dataset.act);
 if(e.target===modal){const a=modal.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)action('close')}
});
modal.oncancel=e=>{e.preventDefault();action('close')};
document.oncontextmenu=e=>e.preventDefault();
function suspend(){stop();if(!page&&s.run)show('pause');save()}
document.onvisibilitychange=()=>{if(document.hidden)suspend()};
addEventListener('pagehide',suspend);addEventListener('blur',suspend);
function frame(now){
 requestAnimationFrame(frame);
 if(page||document.hidden){frameTime=now;return}
 const dt=Math.min(.08,(now-frameTime)/1000);
 if(!s.run&&dt<.034)return;
 frameTime=now;clock+=dt;
 if(s.run){
  step+=dt;
  while(step>=1/90){tick(1/90,hold,jumpHeld,!s.manual);step-=1/90}
  if(s.run.hp<=0){finish();return}
  hud();
  if(s.run.choice||s.run.pending){save();show(s.run.choice?'choice':'camp')}
  if(now-lastSave>1400){lastSave=now;save()}
 }
 paint(s.still&&!s.run?1:clock,dt);
}
wordmark();hud();resize();paint(0,0);
if(s.run)show(s.run.choice?'choice':s.run.pending?'camp':'pause');
function rescale(){resize();paint(clock,0)}
const dimensions=new ResizeObserver(rescale);
dimensions.observe(field);dimensions.observe($('foot'));addEventListener('resize',rescale);
if(!storage)note('Saving unavailable');
requestAnimationFrame(frame);
