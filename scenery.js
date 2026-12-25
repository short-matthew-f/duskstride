// Pixel landscape. Paint the distant layers once per biome, then scroll at
// different depths. All geometry is in logical pixels, including the road.
const field=document.getElementById('view');
const ctx=field.getContext('2d',{alpha:false});
let g=ctx,W,H,Y,scale,artKey='',bg,layers=[],pathTile,theme,skySeed=1;
const themes=[
 // night, haze, horizon, light, far, middle, near, forest, grass, leaf
 ['241851','975083','ff905f','ffdb88','c26770','914574','563365','2b234d','e3ae4b','a65c40'],
 ['141644','2f5081','70cab7','fff0ae','518a9a','395887','243763','171d40','85df99','3b8879'],
 ['192959','4d8eba','e39694','ffe0a1','8b7ba5','645f90','423e74','272348','ffc16b','c56856'],
 ['290e35','942944','ff622d','ffc442','b13640','78233b','551d37','281733','ff8238','af3637'],
 ['141946','4569a2','a2ccf2','ffdde8','8f96cb','707cb6','434e8f','202e65','ecffff','84bded'],
 ['1b103c','593288','e364ab','ffe09b','a0509a','713988','492673','241937','f0a6e7','ae61db'],
 ['36204f','aa5565','ffa443','fff3ba','df8248','9c4650','633550','311e40','fff279','e49238']
].map(a=>a.map(c=>'#'+c));
function rng(){skySeed=(Math.imul(1664525,skySeed)+1013904223)>>>0;return skySeed/4294967296}
const roll=n=>Math.floor(rng()*n);
function buffer(w,h,paint){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const prev=g;g=canvas.getContext('2d');g.imageSmoothingEnabled=false;paint();g=prev;return canvas;
}
function box(x,y,w,h,color){
 g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}
function disc(x,y,r,col){
 for(let k=-r;k<=r;k++){const a=Math.round(Math.sqrt(r*r-k*k));box(x-a,y+k,a*2+1,1,col)}
}
function poly(points,col){
 g.fillStyle=col;g.beginPath();for(const [x,y] of points)g.lineTo(Math.round(x),Math.round(y));g.closePath();g.fill();
}
function glow(x,y,r,c){
 const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,r*2,r*2,a);
}
function glint(x,y,c,k=2){box(x-k,y,k*2+1,1,c);box(x,y-k,1,k*2+1,c);box(x,y,1,1,'#fffbea')}
function pine(x,y,h,col,lit){
 h=Math.round(h);
 const trunk=Math.max(1,Math.round(.04*h));
 box(x-trunk/2,y-h*.62,trunk,Math.round(h*.62),col);
 for(let j=0;j<h*.9;j++){
  const spacing=Math.max(4,h*.108),tip=(j%spacing)/spacing;
  const d=j*(.11+.135*tip);
  const l=Math.floor(d*(.85+rng()*.25)),r=Math.floor(d*(.86+rng()*.28));
  box(x-l,y-h+j,l+r+1,1,col);
  if(lit&&tip>.4&&rng()<.7)box(x-l,y-h+j,Math.ceil(d*.33),1,lit);
 }
}
function keep(x,y,u){
 const c=theme[6],hi=theme[5],shadow=theme[7],light=theme[3];
 function block(a,b,w,h,k){box(x+a*u,y+b*u,w*u,h*u,k)}
 function turret(a,b,w,h,spire,flag){
  block(a-w/2,b-h,w,h,c);block(a-w/2,b-h,w*.23,h,hi);block(a+w*.29,b-h,w*.21,h,shadow);
  for(let j=0;j<3;j++)block(a-w/2-1,b-h-1+j*3,w+2,1,shadow);
  const tip=b-h-spire;
  for(let j=0;j<spire;j++){
   const d=(j/ spire)**1.45*(w/2+2);
   block(a-d,tip+j,d*2+1,1.2,shadow);block(a-d,tip+j,d*.62+.5,1.2,c);
  }
  if(flag){block(a,tip-10,.8,13,shadow);block(a,tip-9,8,4,'#e95745');block(a+6,tip-8,7,3,'#fe8c42');block(a+10,tip-7,6,1,'#f84c3f')}
  for(let m=0;m<Math.floor((h-7)/10);m++)for(let j=0;j<(w>=9?2:1);j++){
   const dx=a+(w>=9?j*4-2:0);
   block(dx,b-h+8+m*10,1.5,4,rng()<.5?shadow:light);
  }
 }
 for(let i=0;i<42;i++)block(i-22,-roll(15),1,48,c);
 turret(-18,7,7,26,16,false);turret(16,6,6,34,14,false);
 turret(-6,6,13,52,27,true);turret(5,6,10,41,20,false);
 block(-15,-20,30,28,c);
 for(let i=-15;i<=14;i+=4)block(i,-23,2,4,c);
 turret(-13,4,7,30,17,false);turret(12,4,8,27,15,true);
 block(-4,-6,8,10,shadow);block(-2,-8,4,7,shadow);block(-1,-5,2,6,light);
 for(let j=0;j<8;j++)block(j*4-15,-16,1,3,rng()<.6?shadow:light);
}
function paintSky(z){
 const [night,haze,sunset,light,far,mid,near,forest]=theme;
 const a=g.createLinearGradient(0,0,0,Y);[night,haze,sunset,light,far].forEach((c,i)=>a.addColorStop([0,.39,.59,.73,1][i],c));
 box(0,0,W,H,a);
 for(let j=0;j<W*.53;j++){
  const x=roll(W),y=roll(Y*.46);g.globalAlpha=rng()*.74+.2;
  if(j%18)box(x,y,1,1,light);else glint(x,y,'#ffeab5',1);
 }g.globalAlpha=1;
 const u=Math.min(1.45,Y/266,W/241),sx=W*.36,sy=Y*.588,R=Math.round(23*u);
 glow(sx,sy,R*3.6,'#ffb951bb');glow(sx,sy,R*1.9,'#ffe89ccf');disc(sx,sy,R,'#fff4bc');
 if(z%4===1)disc(sx+7,sy-7,R-3,haze);
 for(let i=0;i<34;i++){
  const y=Y*(.32+rng()*.36),x=roll(W),w=(12+roll(66))*u;
  g.globalAlpha=.2+rng()*.5;
  for(let j=0;j<5;j++){
   const a=x-w/2+roll(w*.6),b=y-j*2,d=w*(1-j*.14);
   box(a,b,d,2,j===0?light:j===1?sunset:haze);
  }
 }g.globalAlpha=1;
 for(let i=0;i<18;i++)box(sx+roll(80)-45,sy+roll(R),roll(50),1,'#fff2ba96');
 // Faceted ridges with jagged, sunlit faces.
 for(let i=0;i<2;i++){
  let x=-20;
  while(x<W+80){
   const h=(27+roll(48))*u,base=Y*(.745+i*.05),c=i?mid:far;
   const peak=base-h;
   for(let j=0;j<h+36;j++){
    const d=j*1.15+roll(4),a=Math.sin(j*.4)*3;
    box(x-d+a,peak+j,d*2+2,2,c);
    const l=x-d+a;
    if(j<h*.75)box(l,peak+j,d*(.86+.22*Math.sin(j*.4))*(1-j/h)+roll(3),1,i?far:light+'80');
   }
   x+=35+roll(59);
  }
 }
 const cx=W*.73,cy=Y*.646;
 keep(cx,cy,u*.78);
 for(let i=0;i<Y*.27;i++){
  const half=20*u+i*.8+roll(4);
  box(cx-half,cy+i,half*2,1,near);box(cx-half,cy+i,roll(7),1,mid);
 }
 for(let i=0;i<24;i++)pine(cx+(rng()-.5)*75*u,cy+16*u,(8+roll(20))*u,near);
 const mist=g.createLinearGradient(0,Y*.64,0,Y*.83);mist.addColorStop(0,sunset+'00');mist.addColorStop(1,sunset);
 box(0,Y*.64,W,Y*.25,mist);box(0,Y*.83,W,Y*.2,mid);
 for(let i=0;i<175;i++)box(roll(W),Y*.83+roll(Y*.12),4+roll(28),1,i%2?far:light+'60');
 for(let i=0;i<34;i++)box(sx+(rng()-.5)*48,Y*.83+roll(Y*.11),roll(20),1,light);
}
function makeArt(z){
 const key=[W,H,Y,z].join();
 if(artKey===key)return;
 artKey=key;theme=themes[realm(z)[2]];skySeed=z*71+77;
 bg=buffer(W,H,()=>paintSky(z));
 layers=[0,1,2].map(i=>buffer(W*2,Y+20,()=>{
  const col=[theme[6],theme[7],'#17152e'][i];
  let x=0;
  while(x<W*2){
   const y=Y*(.86+.06*i)+Math.sin(x*.041+i)*Y*.032;
   box(x,y,9,Y-y+12,col);
   const h=(.04+rng()*.12)*Y*(1+.67*i)*(.32+.68*Math.abs(Math.cos(x/W*Math.PI)));
   pine(x,y+6,h,col,i===2?theme[7]:null);x+=3+roll(i*5+3);
  }
 }));
 pathTile=buffer(256,Math.max(100,H-Y+10),()=>{
  box(0,0,256,H,'#141126');
  for(let row=0;row<6;row++)for(let i=0;i<=16;i++){
   const x=i*16-row%2*8,y=row*9+2;
   box(x,y,15,8,['#382440','#493051','#30203b'][roll(3)]);
   box(x,y,14,1,'#66405c');box(x,y,1,6,'#54304b');
   for(let j=0;j<4;j++)box(x+roll(13),y+roll(7),2,1,'#20182e');
  }
  for(let i=0;i<140;i++){
   const x=roll(256);box(x,0,3+roll(10),5+roll(9),theme[7]);box(x,0,3,4+roll(6),theme[9]);
   if(roll(4)===0)for(let j=0;j<roll(18)+9;j++)box(x+Math.sin(j/4)*2,2+j,1+roll(2),1,theme[9]);
  }
  box(0,0,256,3,theme[8]);box(0,0,256,1,theme[3]);
  for(let i=0;i<100;i++)box(roll(256),roll(4),roll(6),1,theme[9]);
  const fade=g.createLinearGradient(0,6,0,55);fade.addColorStop(0,'#15112700');fade.addColorStop(1,'#151127');box(0,6,256,60,fade);
 });
}
function horizon(z,scroll,t){
 makeArt(z);g.drawImage(bg,0,0);
 for(let i=0;i<7;i++){
  const x=(W*.16+i*9+t*4)%W,y=Y*.49+Math.sin(t*.7+i)*7+i*1.8;
  box(x,y,2,1,theme[6]);box(x+2,y+(Math.sin(t*4+i)>0?-1:1),2,1,theme[6]);
 }
 layers.forEach((layer,i)=>{
  const x=Math.round(scroll*[.062,.16,.33][i])%(W*2);
  g.drawImage(layer,-x,0);if(x>W)g.drawImage(layer,W*2-x,0);
 });
 // Regional landmarks occupy a separate depth plane behind the action.
 const kind=realm(z)[2];
 if(z>0)for(let j=0;j<Math.ceil(W/122)+1;j++){
  const x=j*122-Math.floor(scroll*.47)%122,y=Y-48-j%3*9;
  if(kind===1||kind===5){
   box(x,y-15,2,56,theme[7]);box(x-2,y-13,23,2,theme[7]);box(x+15,y-12,1,12,theme[7]);
   glow(x+16,y,19,theme[8]+'88');box(x+12,y-4,8,11,theme[7]);box(x+13,y-3,5,8,theme[8]);box(x+15,y-2,2,5,theme[3]);
  }else if(kind===4||kind===3){
   poly([[x-10,Y],[x,y],[x+12,Y]],theme[6]);poly([[x+1,y],[x+3,Y-4],[x+10,Y-3]],theme[8]+'98');
   glint(x,y,theme[3],2);
  }else{
   box(x,y,14,90,theme[7]);box(x+2,y,3,80,theme[6]);box(x-3,y,20,6,theme[7]);box(x-1,y+1,17,1,theme[5]);
   box(x-1,y+9,16,2,theme[5]);
  }
 }
 for(let i=0;i<W/5;i++){
  const x=((i*73-scroll*.38+Math.sin(t+i)*6)%W+W)%W,y=Y*(.59+((i*47)%100)/230)+Math.cos(i+t)*4;
  g.globalAlpha=.57+.42*Math.sin(i*43+t*2);
  if(kind===4)box(x,(y+t*18)%Y,1,2,'#f9ffff');
  else box(x,y,1,1,theme[3]);
 }g.globalAlpha=1;
}
function ground(scroll,pits){
 const x=Math.round(scroll)%256;
 for(let j=-x;j<W;j+=256){
  g.drawImage(pathTile,j,Y);
  for(let k=1;k<256;k+=5){
   const h=2+(k*k*97%7);
   if(k%3===1){box(j+k,Y-h,1,h,theme[9]);box(j+k-1,Y-h,2,2,k%4?theme[8]:'#ffe69c')}
   else box(j+k,Y-h/2,2,h/2,theme[9]);
  }
 }
 for(const [p,w] of pits){
  const l=p-w/2;box(l,Y-1,w,H-Y+2,'#150f29');
  for(const i of [l-2,l+w-1]){box(i,Y,3,35,'#71344c');box(i,Y,3,5,'#ff9162')}
  for(let i=0;i<w;i+=6)poly([[l+i,Y+30],[l+i+3,Y+18],[l+i+6,Y+30]],'#b34459');
  box(l,Y+30,w,4,'#ff7148');glow(p,Y+28,w*.7,'#ff542c75');
 }
}
