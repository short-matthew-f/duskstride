function wordmark(){
 const letters={
 D:['11110','11011','11001','11001','11001','11011','11110'],
 U:['11001','11001','11001','11001','11001','11011','01110'],
 S:['01111','11000','11000','01110','00011','00011','11110'],
 K:['11001','11011','11110','11100','11110','11011','11001'],
 T:['11111','11111','01110','01100','01100','01100','01100'],
 R:['11110','11011','11011','11110','11100','11011','11001'],
 I:['111','111','010','010','010','111','111'],
 E:['11111','11000','11000','11110','11000','11000','11111']};
 const c=document.getElementById('title');c.width=190;c.height=56;
 g=c.getContext('2d');
 const text='DUSKSTRIDE';
 function stamp(offset,pad,fill){
  let x=10;
  for(const ch of text){
   const rows=letters[ch];
   rows.forEach((row,y)=>[...row].forEach((k,j)=>{
    if(k==='1')box(x+3*j-pad,17+y*3-pad+offset,3+2*pad,3+2*pad,fill)
   }));x+=rows[0].length*3+3;
  }
 }
 for(const d of [-1,1]){
  for(let j=0;j<3;j++){
   const a=33-j*8;
   box(95+(d===1?6:-6-a),5+j*2,a,1,'#ffca67');
  }
  glint(95+45*d,5,'#ffdb83',2);
 }
 glint(95,6,'#ffd474',5);box(94,4,3,5,'#fffcde');box(93,5,5,3,'#fffcde');
 stamp(3,2,'#1c112a');stamp(0,2,'#23112b');stamp(2,0,'#9c3d2a');
 const a=g.createLinearGradient(0,16,0,38);
 [[0,'#ffffff'],[.46,'#ffe8a6'],[.47,'#ffcf60'],[.8,'#ffab40'],[1,'#ff7a38']].forEach(([n,k])=>a.addColorStop(n,k));
 stamp(0,0,a);
 for(const [x,y] of [[12,17],[80,30],[110,17],[161,34]])glint(x,y,'#fffceb',3);
 for(const d of [-1,1]){
  box(95+(d===1?7:-66),49,59,1,'#58253c');box(95+(d===1?7:-66),48,59,1,'#ffe198');
  glint(95+d*70,48,'#ffe295',2);
 }
 poly([[95,44],[100,48],[95,53],[90,48]],'#2a152c');glint(95,48,'#ffca62',3);box(94,47,3,3,'#fff8ba');
 g=ctx;
}
let fx=[],shake=0,clock=0;
function resize(){
 const w=field.clientWidth,h=field.clientHeight;if(!w||!h)return;
 scale=Math.max(w/620,Math.min(w/239,h/324));
 W=Math.round(w/scale);H=Math.round(h/scale);
 if(field.width!==W||field.height!==H){field.width=W;field.height=H;ctx.imageSmoothingEnabled=false}
 Y=s.run?Math.round(H*.69):Math.round((h-document.getElementById('foot').offsetHeight)/scale-13);
}
function campfire(x,y,t,k){
 g.save();g.translate(x,y);g.scale(k,k);glow(0,-10,30,'#ff753ca0');
 for(let j=0;j<9;j++){
  const h=(j*8+t*21)%32;
  box(Math.sin(j+h*.32)*7,-h-6,1,1,'#ffc453');
 }
 box(-8,-4,16,4,dark);box(-7,-4,11,2,'#9e5946');box(3,-3,4,2,'#a67959');
 for(let i=-6;i<7;i++){
  const h=8+Math.round(Math.sin(i+t*9)*3+Math.cos(i*.6+t*4)*2)+5-Math.abs(i);
  box(i,-4-h,1,h,'#ff4f22');box(i,-4-h*.68,1,h*.67,'#ffb431');box(i,-4-h*.31,1,h*.31,'#fff49e');
 }
 g.restore();
}
function camp(t){
 const a=Math.round(W*.42),k=clamp(Math.round(Y/155),1,2),b=Math.round(a+36*k);
 const mult=Y>196?2:1.5;
 const left=Math.round(W*.1),h=Y*.44;
 for(const [x,ht] of [[left-15,h*1.15],[left+10,h*.65],[W-left,h*.86],[W-5,h*1.33]])pine(x,Y,ht,'#17142e','#2e2146');
 const px=a-Math.round(W*.205);
 box(px-2,Y-48*k,3,48*k,dark);box(px-1,Y-47*k,1,47*k,'#98513f');
 box(px-4,Y-46*k,20*k,2,dark);
 poly([[px,Y-51*k],[px+2*k,Y-48*k],[px,Y-46*k],[px-2*k,Y-48*k]],gold);
 for(let i=0;i<13*k;i++){
  const j=Math.floor(Math.sin(t*2+i*.2)*k);
  box(px+2*k+i,Y-45*k,1,(22-Math.abs(i/k-6))*k+j,'#9f2843');
  if(i%8!==0)box(px+2*k+i,Y-45*k,1,(20-Math.abs(i/k-6))*k+j,'#d4413b');
 }
 glint(px+8*k,Y-37*k,'#ffe493',4*k);
 const sx=W*.86;
 box(sx,Y-24,3,24,dark);box(sx+1,Y-22,1,21,'#8c5c45');
 box(sx-10,Y-22,23,10,dark);box(sx-9,Y-21,21,7,'#a96540');box(sx-9,Y-20,21,1,'#e0a15d');
 box(sx-4,Y-18,12,1,snow);poly([[sx+5,Y-21],[sx+9,Y-18],[sx+5,Y-15]],snow);
 ground(0,[]);campfire(b,Y,t,mult);hero(a,Y,t,mult,false);companion(a,Y,t,mult);
}
function companion(x,y,t,k){
 if(s.pet<0)return;
 g.save();g.translate(x-23*k,y-(24+Math.sin(t*4)*3)*k);g.scale(k,k);
 if(s.pet===3)enemyArt('bat',0,0,t,true);
 else{
  const c=[aqua,'#8aea70',gold][s.pet];glow(0,0,11,c+'88');disc(0,0,5,dark);disc(0,0,4,c);
  if(s.pet===1){box(-4,-6,2,4,gold);box(1,-6,2,4,gold)}
  box(0,-1,1,2,dark);box(3,-1,1,2,dark);glint(-2,-3,snow,1)
 }
 g.restore();
}
function object(o,x,t){
 const y=Y-o.y;
 if(o.kind==='shrine'){
  glow(x,Y-27,32,'#9451ffc2');
  for(const i of [-12,12]){
   box(x+i-2,Y-58,5,58,dark);box(x+i-1,Y-58,2,58,'#755b9f');
   box(x+i-3,Y-58,7,4,gold);glint(x+i,Y-60,aqua,3)
  }
  box(x-15,Y-28,30,2,aqua);
  disc(x,Y-12,7,'#cc3d5a');box(x-5,Y-13,11,3,snow);box(x-1,Y-17,3,11,snow);
  if(o.treasure)poly([[x,Y-53],[x+7,Y-43],[x,Y-33],[x-7,Y-43]],'#f688ff');
  else disc(x,Y-43,7,'#407ee3');
  glint(x,Y-43,snow,4);
 }else if(o.hp){
  const keeper=o.kind==='keeper';
  enemyArt(o.kind,x,y,t);
  if(o.flash)glow(x,y-13,19,'#fff9dacc');
  if(o.burn>0)glow(x,y-12,16,'#ff7025aa');
  if(o.chill>0)box(x-6,y-3,14,2,'#86dfff');
  if(!keeper&&o.hp<o.max){box(x-9,y-33,18,3,dark);box(x-8,y-32,16*o.hp/o.max,1,'#ff4e65')}
  if(keeper&&o.warn){glow(x-12,y-32,22,'#ff392ca8');box(x-2,y-61,4,7,gold);box(x-2,y-52,4,3,gold)}
 }else if(o.kind==='spikes'){
  box(x-o.w/2,Y-3,o.w,4,dark);
  for(let i=-o.w/2;i<o.w/2-2;i+=7){
   poly([[x+i,Y],[x+i+3,Y-14],[x+i+7,Y]],'#b42745');poly([[x+i+1,Y-4],[x+i+3,Y-14],[x+i+4,Y-4]],'#ffe3c6');
  }
 }else if(o.kind==='coin'){
  const w=Math.round(2+Math.sin(t*7+o.x*.017)*2);
  glow(x,y,9,'#ffa62994');box(x-w-1,y-5,w*2+3,11,'#6f342a');box(x-w,y-5,w*2+1,10,'#ffc631');
  box(x-w,y-4,1,7,'#fffbb5');box(x,y-3,1,6,'#fa7d16');if(w===4)glint(x+3,y-4,snow,1);
 }else if(o.kind==='chest'){
  glow(x,y,16,'#ffdb6180');box(x-9,y-7,18,14,dark);box(x-8,y-6,16,12,'#ac4632');
  for(let a of [-6,4])box(x+a,y-6,2,12,gold);box(x-8,y-2,16,2,dark);box(x-2,y-2,4,4,gold);glint(x+5,y-6,snow,2)
 }else if(o.kind==='potion'){
  glow(x,y,12,'#ff497ca8');disc(x,y,6,dark);disc(x,y,5,'#ff4257');box(x-2,y-7,4,3,'#ffce84');box(x-1,y-3,2,7,snow);box(x-3,y,6,2,snow)
 }else if(o.speed){
  const tall=o.kind==='wall'?120:o.kind==='spire'?46:0;
  if(tall){box(x-5,Y-tall,11,tall,'#ce2448');box(x-2,Y-tall,5,tall,'#ff8b4e');box(x,Y-tall,1,tall,snow)}
  else{glow(x,y,16,'#ff3451cf');box(x,y-3,20,6,'#e84546');disc(x,y,8,'#a91d47');disc(x,y,6,'#ff7441');disc(x-1,y,4,snow)}
 }
}
function effect(type,x,y,text,color,life=.45){
 fx.push({type,x,y,text,color,life,max:life});
}
function paint(t,dt){
 const r=s.run,X=Math.round(Math.min(W*.235,116)),z=r?.z??s.start;
 skySeed=954;g=ctx;g.save();
 horizon(z,s.still?0:r?.scroll||0,s.still?1:t);
 if(!r){skySeed=872;camp(t);g.restore();return}
 if(shake&&!s.still){g.translate(0,Math.round(Math.cos(t*90)*2));shake=Math.max(0,shake-dt)}
 const y=Y-r.y;
 ground(r.scroll,r.objects.filter(o=>o.kind==='pit').map(o=>[X+o.x,o.w]));
 for(const o of r.objects)if(o.x<W-X+35)object(o,X+o.x,t);
 if(r.boss)object(r.boss,X+r.boss.x,t);
 if(r.dash||r.burst){
  glow(X,y-10,35,r.dash?'#31ffff94':'#ffad3299');
  for(let j=0;j<7;j++)box(X-17-((j*23+t*128)%58),y-3-3*j,13,1,r.dash?aqua:gold);
 }
 if(r.ward<=0&&B(13)){g.strokeStyle=aqua;g.beginPath();g.arc(X,y-13,21,0,7);g.stroke()}
 hero(X,y,t,1,true);companion(X,y,t,1);
 if(!s.hero&&r.swing){
  const a=1-r.swing/.19;
  for(let j=0;j<10;j++){
   const theta=-1.45+a*2.6-j*.065;
   box(X+Math.cos(theta)*31,y-12+Math.sin(theta)*26,6,3,j<3?snow:gold)
  }
 }
 for(const e of fx){
  e.life-=dt;const p=1-e.life/e.max;if(p>=1)continue;
  g.globalAlpha=Math.min(1,(1-p)*2);
  const a=Math.round(X+e.x),b=Math.round(Y-e.y);
  if(e.type==='text'){
   g.font='bold 10px Mono,monospace';g.textAlign='center';g.strokeStyle=dark;g.lineWidth=3;g.strokeText(e.text,a,b-16*p);g.fillStyle=e.color;g.fillText(e.text,a,b-16*p);
  }else if(e.type==='sparks'){
   for(let j=0;j<11;j++)box(a+Math.cos(j*5)*17*p,b+Math.sin(j*5)*15*p+p*p*13,2,2,e.color)
  }else if(e.type==='beam'){
   for(let j=0;j<6;j++)box(X+(a-X)*(p-j*.025),y-13+(b-y+13)*(p-j*.025),3,2,e.color)
  }else if(e.type==='ring'){
   g.strokeStyle=gold;g.lineWidth=3*(1-p);g.beginPath();g.arc(X,y-9,p*e.x,0,Math.PI*2);g.stroke()
  }else if(e.type==='lightning'){
   for(let j=0;j<15;j++)box(a+Math.sin(j)*4,b-j*6,4,9,aqua);
  }
 }
 fx=fx.filter(e=>e.life>0);g.globalAlpha=1;g.restore()
}
