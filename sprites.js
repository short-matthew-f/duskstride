// Original pixel ornaments and creatures. Coordinates are anchored at the feet.
const symbols={
 sword:'b77745 M1 13h2v-2h2v2H3v2H1z|d6efff M5 9l7-7h3v3l-7 7z|679cda M6 10l9-8v3l-7 7z|ffd661 M2 8h3l4 4v3H7v-2l-5-4z|ff7748 M4 10h2v2H4z',
 shield:'ffe184 M1 3l7-2 7 2v7l-7 6-7-6z|905338 M8 2l7 1v7l-7 6z|5dded9 M3 5l5-2 5 2v4l-5 4-5-4z|3756a2 M8 3l5 2v4l-5 4z|ffffba M7 5h2v6H7zM5 7h6v2H5z',
 heart:'a32e50 M1 4h2V2h4v2h2V2h4v2h2v6l-7 6-7-6z|fa4f68 M1 4h2V2h4v2h2V2h4v2h1v4l-6 6-7-6z|ffbd96 M3 4h3v2H3z',
 coin:'b7662a M4 1h8v2h2v2h1v7h-2v2h-2v1H5v-1H3v-2H1V5h1V3h2z|ffcf38 M4 1h7v2h2v2h1v6h-2v2H4v-1H2V4h2z|e38b26 M5 4h6v7H5z|fff3a1 M4 2h7v1H4zM2 4h2v3H2zM7 4h2v6H7z',
 gem:'5431b3 M8 0l6 6v4l-6 6-6-6V6z|ae69ff M8 0l6 6-6 8-6-8z|ebadff M8 0v6H2z|f6e1ff M8 2l3 4H6z|794ade M9 7h4l-5 7z',
 star:'f7ac3f M8 0l2 5 6 1-4 4 1 5-5-3-5 3 1-5-4-4 6-1z|fff6a4 M8 0v8L0 6l6-1zm0 8l8-2-4 4 1 5z',
 sun:'ff9b34 M6 0h4v3h3v3h3v4h-3v3h-3v3H6v-3H3v-3H0V6h3V3h3z|fff59d M5 4h6v2h1v5H4V6h1z',
 fire:'f24937 M1 13V6l3 2L8 0l3 7 3-3v9l-3 2H5z|ffb235 M4 13V9l2 1 2-5 4 6v3l-4 2z|fff4ac M6 15l2-5 2 5z',
 bolt:'e87721 M8 1h6L9 7h5L4 16l2-6H2z|fff27b M8 0h6L8 6h5L4 15l3-7H2z',
 ice:'73e1ff M7 0h2v6l5-4v3l-4 3 4 3v3l-5-4v6H7v-6l-5 4v-3l4-3-4-3V2l5 4z|ffffff M6 6h4v4H6z',
 skull:'ebe4df M5 1h6v1h2v2h2v7h-3v4H4v-4H1V4h2V2h2z|33243f M3 6h4v4H3zm6 0h4v4H9zM6 13h1v2H6zm3 0h1v2H9z',
 boot:'a85443 M6 1h8v5h-2v7h-2v2H1v-4h4V8h1z|ffbd5e M5 2h10v3H5zM1 12h11v2H1z|ffefbe M1 4h6v5L3 7z',
 bow:'f3a647 M1 2l6-1 6 3 2 6-1 5-2-1V8L8 4H2z|fff2c8 M2 2l12 12-1 1L1 3zM3 12L13 1l2 2L4 13z',
 wand:'f9bd5a M1 14L11 4l2 2L3 16z|b375fc M7 2h3V0h4v2h2v5h-3v2H9V7H7z|ffe6ff M10 2h3v3h-3z',
 hero:'708bad M3 4h2V2h7v2h2v10H3z|c9e2ec M2 6h13v2H2zM5 3h5v2H5zm2 4h2v6H7z|18213d M2 8h5v2H2zm7 0h6v2H9z|ff5c45 M4 0h6v2H4v1H1V1h3zM2 13h12v3H2z|79fff2 M4 8h2v1H4zm6 0h2v1h-2z',
 map:'ffde97 M1 3l5-2 5 2 4-2v12l-4 2-5-2-5 2z|bc805d M6 1l5 2v12l-5-2z|9a4141 M3 5h2v2H3zm3 3h2v2H6zm5-3h2v6h-2zM9 7h6v2H9z',
 book:'c96b43 M2 1h12v14H2z|ffdf89 M1 1h3v14H1zm4 2h8v7H5z|793050 M6 4h6v5H6z|fff3c0 M5 12h9v2H5z',
 hammer:'b16b41 M2 14L10 5l2 2-8 9z|a2bcd5 M2 4l4-4 10 9-5 5z|f8e6bc M2 4l4-4 2 2-4 4zm7 7l5-5 2 3-5 5z',
 wisp:'2fb9d8 M3 9l1-4L9 0v4l4-1v8l-4 4H5z|97ffff M5 8l5-3 1 5-3 3H5z',
 dragon:'75cb87 M3 1l5 4 6-3-1 4 2 6-6 3-7-4z|ffc353 M1 2l4 2-1 3zM4 10h8v3H4z|15203a M5 7h2v2H5zm5 0h2v2h-2z',
 bat:'ba86ff M0 2l5 4 1-3 2 3 2-3 1 3 5-4v10l-4-2-4 4-4-4-4 2z|ffe597 M6 8h1v2H6zm3 0h1v2H9z',
 jump:'fff0c3 M1 8l7-7 7 7v4L8 6l-7 6zM6 9h4v6H6z',
 dash:'89f1ff M1 3h4l5 5-5 5H1l5-5zm6 0h4l5 5-5 5H7l5-5z',
 pause:'ffe9bb M3 2h4v12H3zm6 0h4v12H9z',
 gear:'e6d8c5 M6 0h4v3h3V2h1v4h2v4h-2v4h-2v-1h-2v3H6v-3H3v1H2v-4H0V6h2V2h2v1h2z|30233a M5 5h6v6H5z',
 arrow:'5b2d26 M0 6h9V2l7 6-7 6v-4H0z',
 close:'ffe4b6 M2 4l2-2 4 4 4-4 2 2-4 4 4 4-2 2-4-4-4 4-2-2 4-4z'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+(symbols[k]||symbols.star).split('|').map(v=>'<path fill="#'+v.slice(0,6)+'" d="'+v.slice(7)+'"/>').join('')+'</svg>'}
const dark='#130f26',snow='#fff5dc',gold='#ffbd4f',aqua='#86fff6';
const helm=[
 '   ddddddd    ',
 '  drrroooord  ',
 ' drroddddord  ',
 'drdddbwwwwbdd ',
 'dd ddbwlllwlbd',
 '   dbblglgglbd',
 '  dblwwwwwwwld',
 '  dggggggggggd',
 '  dbdddaaddddd',
 '  dblddddddld ',
 '  dbllblblbld ',
 '   dbbblblbd  ',
 '    ddddddd   '
];
function pixels(rows,x,y,pal){
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]!==' ')box(x+i,y+j,1,1,pal[row[i]])});
}
function hero(x,y,t,size,run){
 const h=s.hero,r=run?s.run:null,walking=!!r&&!r.boss&&!r.y;
 const beat=Math.floor(t*13)%4,bob=walking?beat%2:Math.sin(t*3)>.56?1:0;
 const color=['#ff4136','#68ec9c','#cf78ff'][h],deep=['#9f2345','#228678','#7326ab'][h];
 const pal={d:dark,b:'#4a567c',l:'#92acc8',w:'#f6f8ed',g:gold,a:aqua,r:deep,o:color};
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(size,size);
 if(r?.hit&&(s.still||Math.floor(t*14)%2))g.globalAlpha=.6;
 if(!r?.y)box(-10,-1,21,2,'#180f22a8');
 // jointed boots
 for(let i=0;i<2;i++){
  const dir=i?1:-1,a=walking?[4,1,-4,0][beat]*dir:dir*2,b=r?.y?(i?4:1):walking&&beat===(i?3:1)?2:0;
  box(a-3,-7-bob,6,5,dark);box(a-2,-6-bob,4,4,i?'#754044':'#422740');
  box(a-2,-4-b,6,4,dark);box(a-1,-4-b,4,3,pal.b);box(a,-3-b,3,1,pal.l);
 }
 g.translate(0,-bob);
 const len=walking||r?.dash?22:16;
 for(let j=0;j<len;j++){
  const yy=-13+Math.sin(j*.32-t*6)*1.4+j*(walking?.02:.26);
  box(-4-j,yy,1,6-j/5,deep);box(-4-j,yy,1,3-j/8,color);
 }
 box(-5,-15,11,10,dark);box(-3,-14,8,6,pal.b);box(0,-14,5,5,pal.l);box(2,-14,3,3,snow);
 box(-4,-8,9,2,'#7c413c');box(0,-8,3,2,gold);
 box(-7,-14,6,7,dark);box(-6,-14,4,4,pal.l);box(-6,-14,4,1,snow);box(-6,-11,4,1,gold);box(-5,-9,3,2,'#824748');
 if(!h)pixels(helm,-7,-27,pal);
 else{
  disc(0,-20,7,dark);disc(0,-20,6,deep);box(-1,-22,8,6,dark);box(2,-21,2,2,aqua);box(6,-21,1,2,aqua);
  if(h===2){poly([[-8,-23],[-3,-34],[5,-23]],deep);box(-10,-24,19,2,color);box(-5,-26,8,2,gold)}
  else{box(-6,-26,8,2,color);box(-4,-25,9,2,'#3eac78');box(-2,-27,6,1,color)}
 }
 box(-6,-16,12,3,deep);box(-5,-16,10,2,color);box(-1,-15,5,1,'#ffc475');
 const swing=r?.swing?1-r.swing/.19:0;
 g.save();g.translate(6,-9);g.rotate(swing?-.41+swing*2.64:walking?.96:.38);
 if(!h){
  box(-1,-17,4,21,dark);box(0,-18,2,2,snow);box(0,-16,2,13,'#a0dceb');box(1,-16,1,12,snow);
  box(-2,-4,6,2,gold);box(0,2,2,2,gold);
 }else if(h===1){
  box(2,-7,2,13,gold);box(0,-9,3,3,gold);box(0,5,3,3,gold);box(-1,-10,1,18,snow);
 }else{box(0,-12,2,18,gold);disc(1,-13,4,deep);disc(1,-13,2,'#ffbbff');glint(1,-14,snow,1)}
 g.restore();box(4,-11,5,4,dark);box(5,-11,3,3,pal.b);box(5,-11,3,1,snow);
 g.restore();
}
function enemyArt(kind,x,y,t,face=false){
 const keeper=kind==='keeper',bat=kind==='bat',big=kind==='brute'||keeper;
 const skin=keeper?theme[8]:kind==='witch'?'#bd69ff':big?'#ed623f':bat?'#bc78ec':'#e4daaf';
 const form=keeper?s.run.z%4:0;
 g.save();g.translate(Math.round(x),Math.round(y));if(face)g.scale(-1,1);
 const f=Math.floor(t*9)%2;
 if(kind==='slime'){
  const h=10+f*2;box(-9,-h+3,18,h-3,dark);box(-6,-h,12,5,dark);box(-8,-h+4,16,h-5,'#318873');box(-5,-h+1,10,h-4,'#71ee94');box(-7,-h+4,14,h-7,'#71ee94');
  box(-5,-h+2,4,1,snow);box(-6,-6,2,3,dark);box(0,-6,2,3,dark);
 }else if(bat){
  for(let i of [-1,1]){
   g.save();g.scale(i,1);poly([[1,-8],[6,f?-18:-9],[14,f?-20:2],[9,-7],[6,-4],[2,-3]],skin);g.restore();
  }
  box(-5,-13,2,4,skin);box(3,-13,2,4,skin);disc(0,-7,5,'#461f66');box(-4,-8,3,2,'#ff475b');box(1,-8,2,2,'#ff475b');box(-3,-3,2,2,snow);
 }else if(kind==='wolf'){
  box(-11,-12,21,8,dark);box(-9,-13,18,5,'#8c6594');box(-12,-16,9,11,'#422648');box(-14,-10,13,4,dark);
  box(-10,-12,3,2,'#ff6923');box(-5,-20,3,5,dark);box(-11+3*f,-5,3,5,dark);box(6-3*f,-6,4,6,dark);box(8,-16,6,6,'#684473');
 }else{
  if(keeper){
   glow(0,-20,33,theme[8]+'90');
   for(let i of [-1,1]){
    g.save();g.scale(i,1);
    if(form===0){
     box(12,-40,3,35,'#8c4539');box(16,-48,3,19,skin);box(11,-33,9,3,skin);
     for(let a of [0,5,11]){box(19,-36-a,4,2,skin);box(22,-39-a,2,5,skin)}
     disc(11,-18,7,theme[7]);disc(12,-18,4,skin);
    }else if(form===1){
     poly([[4,-15],[19,-42-f*5],[34,-46-f*5],[29,-27],[15,-15],[26,-12],[29,-2],[12,-6]],'#9354be');
     disc(23,-33-f*5,5,dark);disc(23,-33-f*5,3,aqua);
    }else if(form===2){
     box(13,-47,2,47,gold);poly([[9,-43],[14,-60],[19,-43]],snow);box(10,-31,7,3,skin);
    }else{
    poly([[4,-26],[16,-36],[29,-39-3*f],[24,-33],[31,-25],[21,-26],[25,-15],[12,-19],[11,-7]],theme[6]);
    poly([[6,-24],[14,-38],[31,-42-3*f],[17,-34],[23,-24],[15,-29],[11,-17]],dark);
    box(15,-32,2,10,skin);
    }g.restore();
   }
  }
  if(big)g.scale(1.65,1.65);
  box(-6+f,-6,4,6,dark);box(2-f,-6,4,6,dark);g.translate(0,-f);
  box(-6,-15,13,11,dark);box(-4,-14,8,8,big?'#563351':skin);
  for(let j=0;j<3;j++)box(-4,-12+j*2,6,1,big?skin:dark);
  box(-7,-23,13,10,dark);box(-6,-22,11,8,skin);box(-5,-16,7,3,skin);
  box(-7,-20,3,3,dark);box(-2,-20,4,3,dark);box(-6,-19,2,1,'#ff4326');box(-2,-19,3,1,'#ff4326');
  if(big){
   box(-8,-26,2,6,skin);box(5,-26,2,6,skin);box(-9,-29,2,4,snow);box(6,-29,2,4,snow);
   box(4,-15,5,6,'#a86259');box(-12,-15,6,5,'#9f4153');
  }
  if(keeper&&form===2){box(-7,-24,13,5,'#91b5dc');box(-7,-18,13,6,'#7892b2');box(-7,-19,10,1,aqua);box(-5,-22,9,1,snow)}
  if(keeper&&form===1){poly([[-9,-21],[-2,-31],[10,-22]],'#b67aff');box(-6,-20,10,4,dark);box(-5,-19,2,2,aqua);box(0,-19,2,2,aqua)}
  if(keeper&&form===3)for(let j=-5;j<=4;j+=2)box(j,-26-Math.sin(j+t*7)*3,2,5,'#ff7432');
  if(kind==='witch'){poly([[-9,-22],[3,-31],[8,-22]],'#7f3da8');box(-10,-23,18,2,skin);disc(-10,-15,3,'#ff617f')}
  else{box(-11,-15,2,11,'#955043');box(-12,-19,4,8,big?skin:'#c6d6d3');box(-11,-21,2,7,snow)}
 }
 g.restore();
}
