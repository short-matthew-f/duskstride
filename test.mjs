import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
new Function('assert',readFileSync(new URL('./road.js',import.meta.url),'utf8')+'\n('+test.toString()+')(assert)')(assert);
function test(assert){
 const dt=1/90;
 const simulate=(n,hold=false)=>{for(let i=0;i<n;i++)tick(dt,hold)};
 const reload=()=>{s=JSON.parse(JSON.stringify(s))};
 // A short tap clears the widest obstacle of each region at its starting speed.
 function arc(held,second=false){
  s=fresh();start(22);act('jump');
  if(second)act('jump');
  let peak=0,n=0;
  do{tick(dt,false,n++<held);peak=Math.max(peak,s.run.y)}while(s.run.jumps&&n<180);
  return peak
 }
 const low=arc(0),mid=arc(10),full=arc(40);
 assert.ok(low>22&&low<26&&low<mid&&mid<full&&full>39);
 assert.ok(arc(0,true)>46);
 for(let z=0;z<12;z++)for(const kind of ['pit','spikes']){
  s=fresh();s.start=z;start(23);s.run.next=100;
  const speed=106+z*4;
  add(kind,speed*.3,0,kind==='pit'?45+Math.min(z*2,15):22+z%3*5);
  act('jump');for(let i=0;i<70;i++)tick(dt,false,false);
  assert.equal(s.run.hp,hpMax(),kind+' in '+z)
 }
 s=fresh();start(22);
 act('jump');act('jump');s.run.y=7;s.run.v=-135;act('jump');simulate(7);
 assert.equal(s.run.jumps,1);assert.ok(s.run.v>0);
 s.run.cool=.08;act('dash');simulate(10);assert.ok(s.run.dash>0);
 s=fresh();start(22);enemy('slime',60);tick(dt,false,true,true);assert.equal(s.run.shots,0);
 for(let n=0;n<14;n++)tick(dt,false,true,true);
 assert.equal(s.run.shots,1);
 s=fresh();start(22);
 act('jump');simulate(30);assert.ok(s.run.y>36);act('jump');simulate(30);assert.ok(s.run.y>70);act('jump');assert.equal(s.run.jumps,2);
 simulate(80);assert.equal(s.run.y,0);act('dash');hurt(50);assert.equal(s.run.hp,100);assert.ok(s.run.cool>0);
 assert.equal(buy('gear',0),false);
 s.run.charge=100;enemy('brute',29);act('burst');simulate(3);assert.equal(s.run.kills,1);assert.ok(s.run.charge<100);
 s.run.hit=0;s.run.dash=0;hurt(150);assert.equal(s.run.hp,0);const results=end();assert.equal(results.gold,s.gold);
 assert.equal(buy('hero',1),false);s.gold=500;s.points=2;
 assert.ok(buy('gear',0));assert.ok(power()>14);assert.ok(buy('talent',0));assert.ok(buy('reset'));assert.equal(s.points,2);
 assert.ok(!buy('start',1));assert.ok(!buy('claim',0));assert.ok(!buy('pet',1));
 s.level=10;s.gems=20;assert.ok(buy('hero',1));assert.ok(buy('pet',0));assert.ok(buy('equip',0));assert.ok(buy('hero',2));start(207);
 const arena=s.run;
 for(const i of [4,4,5,5,8,8,15,15,3,3,6,6,11,11,14,14,9,9,12,12]){
  arena.choice=[i];assert.ok(choose(i));
 }
 assert.equal(record('fused'),5);assert.ok(fusions.every((_,i)=>fused(i)));
 draft();assert.equal(arena.choice.length,3);assert.equal(new Set(arena.choice).size,3);
 assert.ok(!choose(-1));reroll();assert.equal(arena.rerolls,1);
 const state=JSON.stringify(arena);tick(dt,true);assert.equal(JSON.stringify(arena),state);reload();
 assert.ok(choose(s.run.choice[0]));s.run.boons[17]=1;hurt(10000);assert.ok(s.run.revived&&s.run.hp>0);
 const levels=s.level;xp(20000);assert.ok(s.level>levels&&s.points>2);
 // Bank a flawless boss fight after taking road damage, resume its reward, and avoid duplicate rewards.
 summon();s.run.boss.hp=1;act('attack');tick(dt,false);assert.ok(s.run.pending);
 assert.equal(s.high,1);assert.equal(s.stars[0],2);reload();assert.ok(campChoice(2));assert.ok(!campChoice(2));end();
 assert.equal(s.start,1);assert.ok(buy('relic',0));assert.equal(R(0),1);assert.ok(buy('start',0));
 assert.ok(buy('claim',2));assert.ok(!buy('claim',2));
 // An unattended run must fail and keep its earnings.
 s=fresh();start(355);for(let j=0;j<100;j++){simulate(90);if(s.run.choice)choose(s.run.choice[0])}assert.equal(s.run.hp,0);assert.ok(end().meters>10);
 // Play a deterministic campaign by reacting to obstacles, drafting and investing at camp.
 s=fresh();let attempts=0,meters=0;
 while(s.high<13&&attempts++<75){
  start(495+attempts);let i=0;
  while(s.run.hp>0&&s.high<13&&i++<90*1100){
   const r=s.run;
   if(r.pending)campChoice(r.hp<hpMax()*.65?0:1);
   if(r.choice){
    const order=[0,1,3,6,2,10,17,4,5,7,14,9,11,16,12,8,13,15];
    assert.ok(choose(r.choice.slice().sort((a,b)=>order.indexOf(a)-order.indexOf(b))[0]));
   }
   if(r.charge>=100&&(r.boss||targets().length>1))act('burst');
   const threat=r.objects.find(o=>!o.dead&&o.x>0&&o.x<(o.speed?40:36)&&['spikes','pit','sweep','orb','wall','spire'].includes(o.kind));
   if(threat&&!r.jumps&&threat.kind!=='wall')act('jump');
   if(threat?.kind==='wall'&&threat.x<33)act('dash');
   if(threat?.kind==='spire'&&r.y>17&&r.jumps===1)act('jump');
   tick(dt,true);
   if(i%350===0){
    assert.ok(r.hp>=0&&r.hp<=hpMax()&&r.charge>=0&&r.charge<=100);
    assert.ok(r.objects.length<100);assert.ok(Number.isFinite(r.meters));reload();
   }
  }
  meters+=end().meters;
  for(let j=0;j<6;j++)for(const k of [0,1,7,4,6,3])buy('gear',k);
  while(s.points)if(!buy('talent',0)&&!buy('talent',1))break;
  if(!R(0))buy('relic',0);
  buy('pet',0);assert.ok(s.gold>=0&&s.gems>=0);
 }
 assert.equal(s.high,13);assert.equal(relicRank(0),2);assert.ok(s.tasks>0);assert.equal(relicSlots(),4);
 console.log('Combat, progression, resume, boss and campaign checks passed.',attempts,'runs,',meters,'m to the second cycle.');
}
