// The road is measured from the runner's feet in logical pixels. Ten pixels = one metre.
const realms=[
 ['Emberwood','Briar King',0],['Moonfen','Lady of Moths',1],['Sunken Reach','Salt Knight',2],
 ['Cinder Vale','The Coalheart',3],['Frostgate','Winter Warden',4],['Wyrm Hollow','Vesper Fang',5],
 ['Golden Wilds','Harrow Prince',6],['Ghostwater','The Drowned',2],['Red Cathedral','Seraph of Ash',3],
 ['Starfall Pass','Hollow Moon',4],['Thornspire','Fell Regent',1],['Eclipse Keep','The Last Sun',5]
];
const heroes=[
 ['Vanguard','A sweeping blade. Every third strike deals double damage. Burst cleaves all foes three times.',1,1,0,'sword'],
 ['Ranger','Fast arrows that seek flying prey. Burst rains twelve arrows on nearby foes.',.86,.73,4,'bow'],
 ['Arcanist','Long-range piercing bolts. Burst stops enemy attacks and sets the road ablaze.',.8,1.42,9,'wand']
];
const gear=[
 ['Sunsteel','sword','+12% weapon power',24,60],['Mail','shield','+10 base health',28,50],
 ['Fleet boots','boot','−4% dash cooldown',65,12],['Ruby edge','ruby','+2% critical chance',80,15],
 ['Pilgrim’s ring','coin','+8% gold from runs',40,20],['Focus','bolt','+6% burst charge',60,18],
 ['Field flask','heart','+4 health per potion',45,18],['Quiver','star','+4% attack speed',90,20]
];
const talents=[
 ['Valor','sword','+6% damage'],['Resolve','heart','+7 health'],['Greed','coin','+5% gold'],
 ['Acrobat','boot','+10% air damage'],['Witchfire','bolt','+12% burst damage'],['Slayer','skull','+8% boss damage']
];
const pets=[
 ['Wisp','wisp','Fires a bolt every 2 seconds.',5,2],['Hatchling','dragon','Breathes fire on each dash.',12,4],
 ['Sun sprite','sun','Heals you every 100 m.',20,6],['Shade','bat','Echoes every fourth strike.',32,8]
];
// Each blessing has a weighted draft pool through its rank limit.
const boons=[
 ['Blood oath','sword','+25% damage',8],['Tailwind','boot','+14% attack speed',5],['Ironbark','shield','+24 max HP and heal 24',6],
 ['Lucky star','star','+8% critical chance',5],['Emberlash','fire','Hits ignite foes for 30% extra damage over time',5],
 ['Stormcall','bolt','Every 4th strike shocks all foes for 60% damage',5],['Night feast','heart','Every 5 kills restore 4 HP',5],
 ['Midas touch','coin','+20% run gold',5],['Quickstep','boot','−12% dash cooldown',4],
 ['Frostbite','ice','Chill on hit. Slow shots and charges by 10%',4],['Ruin','skull','+40% boss damage',5],
 ['Wild surge','sun','+25% burst damage and +15% charge',5],['Execution','ruby','+50% critical damage',5],
 ['Aegis','shield','Ignore a hit every 220 m ÷ rank',3],['Starfall','star','Landing a double jump shocks nearby foes for 80% damage',5],
 ['Thunderstep','bolt','Dash strikes every foe for 85% damage',5],['Seeker','gem','+25 pickup reach and +15% light',4],
 ['Second wind','heart','Revive once at 45% health',1]
];
const fusions=[
 ['Firestorm',4,5,'Stormcall also erupts on every burning foe.'],
 ['Ghostwalk',8,15,'Dash leaves a shield for one second.'],
 ['Night harvest',3,6,'Critical hits restore 2 HP once per second.'],
 ['Supernova',11,14,'Double-jump landings charge Burst by 15.'],
 ['Shatter',9,12,'Critical hits deal another 100% damage to chilled foes.']
];
const relics=[
 ['Briar heart','heart','Heal 2 HP every fifth kill'],
 ['Moth silk','boot','+0.05 seconds of dash protection'],
 ['Sea glass','gem','+10% hero XP'],
 ['Coalheart','fire','+10% damage against keepers'],
 ['Ice crown','ice','+15 maximum health'],
 ['Fang','sword','+4 weapon reach'],
 ['Amber seed','coin','+12% run gold'],
 ['Drowned bell','bolt','Start each region with 20 extra Burst'],
 ['Ash plume','star','+3% critical chance'],
 ['Moon mirror','wand','+5% attack speed'],
 ['Thorn mark','skull','+8% weapon damage'],
 ['Eclipse','sun','+20% Burst damage']
];
const relicSlots=()=>1+Number(s.high>=4)+Number(s.high>=8)+Number(s.high>=12);
const relicRank=i=>clamp(Math.ceil((s.high-i)/12),0,5);
const R=i=>s.equipped.includes(i)?relicRank(i):0;
const startCharge=()=>Math.min(100,25+20*R(7));
const deeds=[
 ['First steps','Travel 500 m','boot','meters',500],['Gravekeeper','Slay 100 foes','skull','kills',100],
 ['Kingsbane','Defeat a keeper','sword','bosses',1],['Undaunted','Win a keeper fight untouched','shield','perfect',1],
 ['Treasure hunter','Open 30 chests','coin','chests',30],['Wild magic','Trigger 50 bursts','bolt','bursts',50],
 ['Sky dancer','Land 75 airborne kills','star','air',75],['Alchemist','Form 10 fusions','fire','fused',10],
 ['Wayfarer','Reach 3,000 m in one run','boot','best',3000],['Sunbreaker','Clear Eclipse Keep','sun','high',12],
 ['Soulkeeper','Defeat 100 keepers','skull','bosses',100],['Daybreak','Complete three cycles','gem','high',36]
];
const tasks=[['meters','Travel',550,' m'],['kills','Slay',25,' foes'],['coins','Collect',35,' coins'],['bursts','Cast',4,' bursts'],['air','Slay',7,' foes in the air'],['chests','Open',5,' chests'],['dash','Dash',22,' times']];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),range=n=>Array.from({length:n},(_,i)=>i);
const fresh=()=>({level:1,xp:0,gold:0,gems:0,points:0,hero:0,pet:-1,equipped:[],gear:gear.map(()=>0),talents:talents.map(()=>0),pets:pets.map(()=>0),
 start:0,high:0,stars:{},record:{},claimed:[],tasks:0,progress:0,runs:0,mute:false,still:false,run:null});
let s=fresh(),emit=()=>{};
const realm=z=>realms[z%12],cycle=z=>Math.floor(z/12),lengthOf=z=>540+60*(z%3)+Math.min(300,30*cycle(z));
const need=()=>70+30*s.level+Math.floor(s.level*s.level*.45);
const cost=i=>Math.ceil(gear[i][3]*1.19**s.gear[i]),petCost=i=>pets[i][3]*(1+s.pets[i]);
const G=i=>s.gear[i],T=i=>s.talents[i],B=i=>s.run?.boons[i]||0,P=i=>s.pet===i?s.pets[i]:0;
const fused=i=>B(fusions[i][1])>=2&&B(fusions[i][2])>=2;
const hpMax=()=>Math.ceil((100+15*R(4)+10*G(1)+7*T(1)+3*(s.level-1))*heroes[s.hero][2])+24*B(2);
const power=()=>Math.round(14*(1+.08*R(10))*heroes[s.hero][3]*(1+.12*G(0))*(1+.06*T(0))*(1+.035*(s.level-1))*(1+.25*B(0)));
const dashTime=()=>2.1*(1-.04*G(2))*(1-.12*B(8));
const attackTime=()=>[.32,.255,.47][s.hero]/(1+.05*R(9)+.04*G(7)+.14*B(1));
const task=()=>{const [key,name,n,suffix]=tasks[s.tasks%tasks.length],tier=Math.floor(s.tasks/tasks.length);
 return {key,label:name+' '+Math.ceil(n*(1+.18*tier))+suffix,n:Math.ceil(n*(1+.18*tier)),pay:60+25*tier}};
function buy(type,i){
 if(s.run||type!=='reset'&&(!Number.isInteger(i)||i<0))return false;
 if(type==='gear'&&gear[i]&&G(i)<gear[i][4]&&s.gold>=cost(i)){s.gold-=cost(i);s.gear[i]++}
 else if(type==='talent'&&talents[i]&&s.points&&T(i)<20){s.points--;s.talents[i]++}
 else if(type==='pet'&&pets[i]&&s.level>=pets[i][4]&&s.gems>=petCost(i)&&s.pets[i]<8){s.gems-=petCost(i);s.pets[i]++;s.pet=i}
 else if(type==='equip'&&s.pets[i])s.pet=i;
 else if(type==='relic'&&relics[i]&&relicRank(i)){
  if(R(i))s.equipped=s.equipped.filter(j=>j!==i);
  else if(s.equipped.length<relicSlots())s.equipped.push(i);else return false;
 }
 else if(type==='hero'&&heroes[i]&&s.level>=heroes[i][4])s.hero=i;
 else if(type==='start'&&i<=s.high)s.start=i;
 else if(type==='claim'&&deeds[i]&&!s.claimed.includes(i)&&record(deeds[i][3])>=deeds[i][4]){s.claimed.push(i);s.gems+=5+i;s.gold+=100+50*i}
 else if(type==='reset'&&s.talents.some(Boolean)){s.points+=s.talents.reduce((a,b)=>a+b);s.talents.fill(0)}
 else return false;
 return true;
}
const record=k=>k==='high'?s.high:s.record[k]||0;
function count(k,n=1){
 s.record[k]=record(k)+n;
 if(task().key!==k)return;
 s.progress+=n;
 if(s.progress>=task().n){
  s.gold+=task().pay;s.run.gold+=task().pay;s.run.gems+=2;s.gems+=2;s.progress=0;s.tasks++;
  emit('note','Bounty complete · +2 crystals');
 }
}
function xp(n){
 const r=s.run;
 const scaled=(r.xpPart||0)+n*R(2);
 n+=Math.floor(scaled/10);r.xpPart=scaled%10;
 r.xp+=n;s.xp+=n;
 while(s.xp>=need()){
  s.xp-=need();s.level++;s.points++;s.gems++;r.gems++;r.hp=Math.min(hpMax(),r.hp+8);
  emit('note','Hero level '+s.level+' · +1 talent point');
 }
}
function loot(n){const r=s.run; r.coins+=n*(1+.12*R(6)+.08*G(4)+.05*T(2)+.2*B(7));const q=Math.floor(r.coins);s.gold+=q;r.gold+=q;r.coins-=q}
function rand(){const r=s.run;r.seed=(Math.imul(r.seed,1664525)+1013904223)>>>0;return r.seed/4294967296}
function start(seed=Math.floor(Math.random()*4294967296)){
 if(s.run)return;
 const z=s.start;
 s.runs++;
 s.run={z,origin:z,seed,meters:0,road:0,scroll:0,time:0,next:24,objects:[],hp:hpMax(),y:0,v:0,jumps:0,
  hit:0,dash:0,cool:0,swing:0,cd:0,shots:0,charge:startCharge(),burst:0,blast:0,pet:1,ward:0,drain:0,
  boons:boons.map(()=>0),rank:1,light:0,choice:null,rerolls:2,revived:false,combo:0,best:0,coins:0,
  kills:0,bosses:0,xp:0,gold:0,gems:0,level:s.level,hurt:0,perfect:true,boss:null,healAt:100,pending:0};
}
function end(){
 const r=s.run;if(!r)return;
 const out={...r,meters:Math.floor(r.meters),levels:s.level-r.level};
 s.run=null;s.start=s.high;return out;
}
const lightNeed=()=>48+Math.min(175,(s.run.rank-1)*12);
function light(n){s.run.light+=n*(1+B(16)*.15)}
function draft(){
 const r=s.run,bag=range(boons.length).filter(i=>B(i)<boons[i][3]),pick=[];
 // Occasionally offer the missing half of a fusion alongside random picks.
 const pairs=fusions.filter(([,a,b])=>B(a)+B(b)>=2&&(B(a)<2||B(b)<2));
 if(pairs.length&&rand()<.35){
  const [,a,b]=pairs[Math.floor(rand()*pairs.length)],i=B(a)<2?a:b;
  pick.push(bag.splice(bag.indexOf(i),1)[0]);
 }
 while(pick.length<3&&bag.length)pick.push(bag.splice(Math.floor(rand()*bag.length),1)[0]);
 r.choice=pick.length?pick:[-1];
}
function reroll(){
 const r=s.run;if(!r?.choice||!r.rerolls||r.choice[0]<0)return;
 const last=r.choice;r.rerolls--;
 for(let i=0;i<6;i++){draft();if(r.choice.some(j=>!last.includes(j)))break}
}
function choose(i){
 const r=s.run;if(!r?.choice?.includes(i))return false;
 const before=fusions.map((_,j)=>fused(j));r.choice=null;
 if(i<0)heal(100);else r.boons[i]++;
 if(i===2)heal(24);
 fusions.forEach(([name],j)=>{if(!before[j]&&fused(j)){count('fused');emit('note',name+' awakened!')}});
 return true;
}
function heal(n){
 const r=s.run,q=Math.min(hpMax()-r.hp,n);
 if(q>0){r.hp+=q;emit('text',0,40,'+'+q,'#9dff99')}
}
function charge(n){const r=s.run;r.charge=Math.min(100,r.charge+n*(1+.06*G(5)+B(11)*.15))}
function hurt(d){
 const r=s.run;if(r.hp<=0||r.hit>0||r.dash>0)return;
 if(B(13)&&r.ward<=0){r.ward=220/B(13);r.hit=.9;emit('text',0,36,'WARD','#9ffaff');return}
 r.hp=Math.max(0,r.hp-d);r.hit=1.16;r.combo=0;r.hurt++;if(r.boss)r.perfect=false;
 emit('hurt',d);
 if(!r.hp&&B(17)&&!r.revived){r.hp=Math.ceil(hpMax()*.45);r.revived=true;r.hit=2;emit('note','Second wind!')}
}
const damage=()=>Math.round(16+6*s.run.z+.13*s.run.z**2);
function deal(o,n,canCrit=true){
 const r=s.run;if(o.dead)return;
 const crit=canCrit&&rand()<.08+.03*R(8)+G(3)*.02+B(3)*.08;
 n*=o===r.boss?1+.10*R(3)+.08*T(5)+B(10)*.4:1;
 if(crit)n*=2+.5*B(12)+(fused(4)&&o.chill?1:0);
 if(r.y>3)n*=1.18+.10*T(3);
 n=Math.ceil(n);o.hp-=n;
 if(canCrit){
  o.flash=.09;emit('impact',o.x,o.y+12,n,crit);
  if(crit&&fused(2)&&!r.drain){heal(2);r.drain=1}
  if(B(4)){o.burn=2;o.fire=power()*.15*B(4)}
  if(B(9))o.chill=1.5;
 }
 if(o.hp<=0){
  o.dead=true;if(o===r.boss)return;
  r.kills++;r.combo++;r.best=Math.max(r.best,r.combo);
  count('kills');if(r.y>3)count('air');
  loot((o.kind==='brute'?9:4)*(1+r.z*.07)*(1+.05*Math.min(r.combo,10)));
  xp(5+r.z);light(7);charge(6);
  if(r.kills%5===0)heal(4*B(6)+2*R(0));
  emit('kill',o.x,o.y+10);
 }
}
function targets(){const r=s.run;return r.boss?[r.boss]:r.objects.filter(o=>o.hp&&!o.dead&&o.x>-13&&o.x<170).sort((a,b)=>a.x-b.x)}
function pulse(mult,reach=170){
 for(const o of targets())if(o.x<=reach)deal(o,power()*mult);
 emit('wave',reach);
}
const weaponRange=()=>s.run.boss?180:[49,154,119][s.hero]+4*R(5);
const inReach=o=>o.x<=weaponRange()&&(s.run.boss||s.hero||Math.abs(o.y-s.run.y)<30);
function act(key){
 const r=s.run;if(!r||r.choice||r.pending||r.hp<=0)return;
 if(key==='jump'){
  if(r.jumps>=2){
   if(r.v<0)r.jumpQueue=.14;
   return
  }
  // The first tap clears a spike bed. Even a quick double tap can clear a spire.
  const second=r.jumps===1;
  r.jumpQueue=0;
  r.v=second&&r.v>120?Math.min(292,r.v+101):210;
  r.canCut=true;
  r.jumps++;emit('jump',r.y)
 }
 if(key==='dash'&&r.cool>0&&r.cool<=.14)r.dashQueue=.15;
 if(key==='dash'&&r.cool<=0){
  r.dashQueue=0;r.dash=.36;r.cool=dashTime();r.hit=Math.max(r.hit,fused(1)?1.36:.4+.05*R(1));count('dash');emit('dash');
  if(B(15))pulse(B(15)*.85);
  if(P(1))pulse(1+P(1)*.55,125);
  if(!r.boss){for(const o of targets())if(o.x<52)deal(o,power()*.8)}
  else deal(r.boss,power());
 }
 if(key==='burst'&&r.charge>=100){
  r.charge=0;r.burst=[1.05,1.7,3.2][s.hero];r.blast=0;r.hit=Math.max(r.hit,1.05);
  emit('burst');count('bursts');
 }
 if(key==='attack'&&!r.cd){
  r.shots++;r.swing=.19;r.cd=attackTime();
  const strong=s.hero===0&&r.shots%3===0,foes=targets();
  const reach=weaponRange();let landed=false;
  for(const o of foes)if(inReach(o)){
   deal(o,power()*(strong?2:1));landed=true;
   if(P(3)&&r.shots%4===0)deal(o,power()*(.4+P(3)*.2));
   if(s.hero===1)break;
  }
  if(landed)charge(3);
  if(B(5)&&r.shots%4===0){
   for(const o of foes)deal(o,power()*B(5)*.6*(fused(0)&&o.burn?2:1));
   emit('lightning');
  }
  emit('attack',strong,foes.find(o=>o.x<=reach));
 }
}
// Encounter templates are spaced for the maximum road speed and two jumps.
function add(kind,x,y=0,w=10,more={}){
 const o={kind,x,y,w,...more};s.run.objects.push(o);return o;
}
function enemy(kind,x,y=0){
 const r=s.run,h={slime:13,bone:23,bat:15,brute:46,witch:24,wolf:21}[kind];
 const hp=Math.round(h*(1+.6*r.z+.15*r.z*r.z)*(1+.1*Math.floor(r.road/220)));
 add(kind,x,y,kind==='brute'?14:9,{hp,max:hp,base:y,age:rand()*4});
}
function spawn(){
 const r=s.run,z=r.z,x=(r.next-r.road)*10;
 // A split shrine has two rewards. The runner's height selects only one.
 const stride=lengthOf(z)/3;
 if(r.next>stride*((r.shrines||0)+1)&&r.shrines!==2){
  add('shrine',x+55,0,16,{treasure:!!r.shrines});
  r.shrines=(r.shrines||0)+1;r.next+=22;return;
 }
 const id=r.road<70&&r.meters<80&&r.origin===0?[0,1,2,3,4,6,7,5][r.intro||0]:Math.floor(rand()*Math.min(14,9+z*2));
 const coins=(count,y=16,arch=0)=>{for(let j=0;j<count;j++)add('coin',x+j*14,y+arch*Math.sin(Math.PI*j/(count-1)))};
 let gap=160+rand()*36;
 if(id===0){coins(5);add('slime',x+92,0,9,{hp:12,max:12})}
 else if(id===1||id===8){add('spikes',x+30,0,22+z%3*5);coins(6,19,28)}
 else if(id===2){enemy('bone',x);enemy('slime',x+56)}
 else if(id===3||id===10){add('pit',x+42,0,45+Math.min(z*2,15));coins(7,19,30)}
 else if(id===4){coins(6,9,48);enemy('bat',x+45,42)}
 else if(id===5){enemy('brute',x+30);add('coin',x+62,13)}
 else if(id===6){enemy('bat',x,25);enemy('bat',x+49,43);coins(5,8)}
 else if(id===7){coins(4,34,25);add(rand()<.52?'chest':'potion',x+56,50)}
 else if(id===9){enemy('witch',x+48);coins(4)}
 else if(id===11){enemy('wolf',x);enemy('bone',x+80)}
 else if(id===12){enemy('brute',x);enemy('bat',x+42,34);enemy('slime',x+86);gap+=30}
 else{add('spikes',x+12,0,20);enemy('wolf',x+98);gap+=20}
 r.next+=gap/10;r.intro=(r.intro||0)+1;
 if(r.intro%7===0){add(r.intro%14?'potion':'chest',x+gap-32,15)}
}
function shot(x,y,speed,kind='orb'){add(kind,x,y,9,{speed})}
function summon(){
 const r=s.run;const hp=Math.ceil(580*(1+.73*r.z+.14*r.z*r.z));
 r.objects=[];r.boss={kind:'keeper',x:123,y:0,hp,max:hp,wait:1.7,turn:0,pattern:0,age:0};
 r.perfect=true;emit('boss');
}
const warnings=['Low sweep','Flame wall','High shot','Rising spikes','Twin sweep'];
function fight(dt){
 const r=s.run,b=r.boss;
 b.age+=dt;
 if(s.hero===2&&r.burst>0)return;
 b.wait-=dt*(b.chill?1-.1*B(9):1);
 b.x=118+Math.sin(b.age*2)*5;
 if(b.wait>0)return;
 if(!b.warn){
  const options=r.z===0?[0,1,2,0]:r.z%3===1?[1,0,4,2,3]:r.z%3===2?[3,0,2,4,1]:[4,3,1,0,2];
  b.pattern=options[b.turn%options.length];b.warn=true;b.wait=.74;emit('warn');
 }else{
  const v=155+Math.min(r.z*5,75);
  if(b.pattern===0)shot(b.x,10,v,'sweep');
  if(b.pattern===1)shot(b.x,45,v,'wall');
  if(b.pattern===2)shot(b.x,42,v,'high');
  if(b.pattern===3)shot(b.x,23,v,'spire');
  if(b.pattern===4){shot(b.x,10,v,'sweep');shot(b.x+32,10,v,'sweep')}
  b.warn=false;b.turn++;b.wait=Math.max(.8,1.4-r.z*.06);
 }
}
function advance(){
 const r=s.run,z=r.z;
 const stars=1+Number(!r.hurt)+Number(r.perfect);
 s.stars[z]=Math.max(s.stars[z]||0,stars);
 const first=z>=s.high;const prize=first?6+stars:2;
 s.high=Math.max(s.high,z+1);
 r.prize=first&&cycle(z)<5?z%12:-1;
 r.gems+=prize;s.gems+=prize;
 loot(85+z*30);xp(75+z*25);count('bosses');if(r.perfect)count('perfect');
 r.bosses++;r.objects=[];r.boss=null;r.z++;r.road=0;r.shrines=0;r.next=17;r.charge=Math.min(100,r.charge+20*R(7));r.hurt=0;
 r.pending=prize;r.lastStars=stars;r.rerolls++;r.hit=.7;
 emit('victory');
}
function campChoice(i){
 const r=s.run;if(!r?.pending||![0,1,2].includes(i))return false;
 r.pending=0;heal(Math.ceil(hpMax()*(i===0?.85:.25)));
 if(i===1){light(lightNeed());r.charge=100}
 if(i===2){loot(150+r.z*40);r.gems+=3;s.gems+=3}
 return true;
}
function tick(dt,holding,jumpHeld=true,auto=false){
 const r=s.run;if(!r||r.choice||r.pending||r.hp<=0)return;
 const z=r.z;
 r.time+=dt;
 for(const k of ['hit','dash','cool','swing','cd','burst','blast','drain'])r[k]=Math.max(0,r[k]-dt);
 if(r.dashQueue>0){
  if(!r.cool)act('dash');
  else r.dashQueue-=dt
 }
 if(!r.cd&&(holding||auto&&targets().some(inReach)))act('attack');
 if(r.burst&&!r.blast){
  r.blast=[.36,.145,.4][s.hero];
  pulse([2.4,.95,1][s.hero]*(1+.20*R(11)+.12*T(4)+.25*B(11)));
 }
 if(P(0)&&(r.pet-=dt)<=0){
  const o=targets()[0];
  if(o){deal(o,power()*(.5+P(0)*.42));emit('bolt',o.x,o.y+10);r.pet=2}
 }
 // Releasing during the rise shortens the arc once. Falling speed is unchanged.
 if(!jumpHeld&&r.canCut&&r.v>0){
  const minimum=r.jumps===2?Math.sqrt(1060*Math.max(0,50-r.y)):0;
  r.v=Math.min(r.v,Math.max(minimum,r.v*.765));r.canCut=false
 }
 r.v-=530*dt;r.y+=r.v*dt;
 if(r.y<=0){
  if(r.jumps===2&&B(14)){pulse(B(14)*.8,78);if(fused(3))charge(15)}
  r.y=r.v=r.jumps=0;r.canCut=false;
  if(r.jumpQueue>0){act('jump');r.y=r.v*dt}
 }
 if(r.jumpQueue>0)r.jumpQueue-=dt;
 const speed=(106+Math.min(52,z*4+r.road/62))*(r.dash?2.05:1),dx=r.boss?0:speed*dt;
 r.scroll+=dx;
 if(!r.boss){
  const old=Math.floor(r.meters),d=Math.min(lengthOf(z)-r.road,dx/10);
  r.road+=d;r.meters+=d;r.ward=Math.max(0,r.ward-d);
  if(Math.floor(r.meters)>old){
   count('meters');s.record.best=Math.max(record('best'),Math.floor(r.meters));
   light(.19);if(Math.floor(r.meters)%5===0)xp(1);
   if(r.meters>=r.healAt){if(P(2))heal(P(2)*4);r.healAt+=100}
  }
  while(r.next<lengthOf(z)-17&&r.next<r.road+55)spawn();
  if(r.road>=lengthOf(z))summon();
 }else fight(dt);
 for(const o of r.boss?[r.boss,...r.objects]:r.objects){
  if(o.dead)continue;
  if(o.hp){
   if(o!==r.boss)o.age=(o.age||0)+dt;
   o.flash=Math.max(0,(o.flash||0)-dt);
   if(o.chill)o.chill=Math.max(0,o.chill-dt);
   if(o.burn>0){o.burn-=dt;o.hp-=dt*o.fire;if(o.hp<=0)deal(o,0,false)}
   if(o.dead||o===r.boss)continue;
  }
  if(o.kind==='bat')o.y=o.base+Math.sin(o.age*5)*6;
  if(o.kind==='witch'&&o.x<123&&!o.fired){o.fired=true;shot(o.x,12,175)}
  const slow=s.hero===2&&r.burst?0:1-.10*B(9);
  o.x-=o.speed?o.speed*slow*dt:dx+(o.kind==='wolf'&&o.x<110?dt*slow*42:0);
  const x=Math.abs(o.x),dy=Math.abs(r.y+13-o.y);
  if(o.kind==='shrine'){
   if(o.x<=0){
    if(r.y>=23){
     if(o.treasure){s.gems+=2;r.gems+=2;emit('note','Shrine · +2 crystals')}
     else{light(60);emit('note','Shrine · +60 light')}
    }else{heal(24);charge(40);emit('note','Shrine · healing and Burst')}
    o.dead=true;emit('collect','shrine');
   }
  }else if(['coin','chest','potion'].includes(o.kind)){
   if(x>16+25*B(16)||dy>19+25*B(16))continue;
   if(o.kind==='coin'){loot(2+z*.22);charge(2);light(1);count('coins')}
   if(o.kind==='chest'){loot(28+z*6);light(22);count('chests');s.gems++;r.gems++;emit('text',o.x,o.y,'+1 crystal','#7ffffc')}
   if(o.kind==='potion')heal(16+G(6)*4);
   emit('collect',o.kind);o.dead=true;
  }else if(o.kind==='pit'){
   if(x<o.w/2&&r.y<=1&&!r.dash){hurt(damage()+7);r.y=2;r.v=147;r.jumps=1;o.dead=true}
  }else if(o.kind==='spikes'){
   if(x<o.w/2+5&&r.y<12)hurt(damage());
  }else if(o.speed){
   if(x<11&&(o.kind==='wall'||(o.kind==='spire'?r.y<43:dy<(o.kind==='sweep'?21:17)))){hurt(damage()+5);o.dead=true}
  }else if(x<o.w+5&&Math.abs(r.y-o.y)<(o.kind==='brute'?30:22))hurt(damage()+(o.kind==='brute'?6:0));
 }
 r.objects=r.objects.filter(o=>!o.dead&&o.x>-70);
 if(r.hp<=0)return;
 if(r.boss?.dead)advance();
 else if(r.light>=lightNeed()){r.light-=lightNeed();r.rank++;draft()}
}
