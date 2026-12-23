import {T,PI,TAU,box,bar,group,bead,cyl,hoop,flat,art,sign} from './primitives.js';
import {black,edge,amber,lit,alloy,shell,led,glow,gold,across,down,upright,pipe,ao,random} from './materials.js';

const jade=lit(0x74ffdb),brass=alloy(0xb97434,66,0xe9ab72),vermilion=alloy(0xad241e),ivory=alloy(0xffebd1),tile=alloy(0x214454,65),paper=lit(0xf9e7b5);
function display(parent,royal){
 const g=group(parent,[royal?-3.36:3.36,0,royal?3.11:3.46],royal?PI/2:-PI/2);
 const base=royal?alloy(0x461817):shell,trim=royal?brass:edge,light=royal?amber:jade;
 box(g,black,[1.675,1.864,.096],[0,1.706,.037],.055);
 box(g,trim,[1.646,1.824,.047],[0,1.709,.081],.036);
 box(g,base,[1.617,1.794,.046],[0,1.71,.093],.034);
 for(const s of [-1,1]){
  box(g,trim,[.032,1.741,.035],[s*.759,1.712,.127],.009);
  box(g,light,[.005,1.656,.008],[s*.746,1.712,.144]);
  for(const y of [1.152,2.496])cyl(g,trim,.014,.015,[s*.781,y,.126],upright);
  box(g,black,[.059,.249,.438],[s*.574,.841,.226],.019,[.22,0,0])
 }
 box(g,base,[1.723,.127,.567],[0,1.001,.251],.022);
 box(g,trim,[1.727,.012,.543],[0,1.059,.259],.008);
 led(g,[0,.972,.534],1.546,light,royal?'#e78632':'#3fc7ff');
 glow(g,[0,.789,.106],[2.43,1.482],royal?'#ff914a':'#1ecfb9',.49);
 sign(g,royal?'04    /    皇 帝 成 长 计 划':'05    /    面 试 辅 助 器',[1.004,.103],[0,2.412,.161],royal?'#ffe4ab':'#85fce5',royal?'#451917':'#101e2e');
 return g
}
// A layered relief. Pitched roofs and lanterns stand clear of the painted backing.
function roof(g,y,w,d){
 const xyz=[],idx=[];
 function profile(x,t){return y+.152*(1-t)**1.8+.069*x**6*(.5+.5*t)}
 for(const side of [-1,1]){
  const offset=xyz.length/3;
  for(let i=0;i<=24;i++){
   const x=(i-12)/12;const rib=[];
   for(let j=0;j<=5;j++){
    const t=j/5,p=[w*x*(.738+t*.262),profile(x,t),d*t*side];
    xyz.push(...p);rib.push(p);
    if(i&&j){const h=offset+i*6+j;idx.push(h-7,h-1,h,h-7,h,h-6)}
   }
   if(side===1){
    for(let j=1;j<=5;j++)bar(g,i%6?tile:brass,rib[j-1],rib[j],.0057);
    if(i%2===0)bead(g,amber,.0059,rib[5])
   }
  }
  const pts=Array.from({length:17},(_,i)=>{const x=(i-8)/8;return [x*w,profile(x,1),d*side]});
  pipe(g,pts,.009,gold);pipe(g,pts.map(([x,y,z])=>[x,y-.018,z-.004]),.006,amber)
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setIndex(idx);geom.computeVertexNormals();
 const mat=alloy(0x17606a).clone();mat.side=T.DoubleSide;const surface=new T.Mesh(geom,mat);surface.castShadow=true;g.add(surface);
 const crest=Array.from({length:17},(_,j)=>{let x=(j-8)/8;return [x*w*.755,profile(x,0)+.004,0]});
 pipe(g,crest,.013,brass);
 for(let s of [-1,1]){
  cyl(g,gold,.013,.044,[s*w*.746,y+.194,0]);bead(g,amber,.015,[s*w*.746,y+.221,0]);
 }
}
export function palace(parent){
 const g=display(parent,true),r=random(30);
 const landscape=art(1024,820,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,0,h);
  gradient.addColorStop(0,'#411423');gradient.addColorStop(.46,'#b9472a');gradient.addColorStop(1,'#f1a357');
  c.fillStyle=gradient;c.fillRect(0,0,w,h);
  for(let i=0;i<250;i++){c.fillStyle='#ffd08888';c.fillRect(r()*w,r()*h,1+r()*2,r()*2)}
  for(let i=0;i<4;i++){
   c.fillStyle=['#e2975d','#b55a40','#832939','#40162b'][i];
   c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w;x++)c.lineTo(x,410+i*103+87*Math.sin(x/112+i*1.42)+23*Math.sin(x/27)+8*Math.cos(x/13)+r()*9);
   c.lineTo(w,h);c.fill();
  }
  for(const [x,y] of [[168,210],[709,304],[43,358]]){
   c.strokeStyle='#ffbf7777';c.lineWidth=2;
   for(let i=0;i<4;i++){c.beginPath();c.moveTo(x-63,y+i*8);c.lineTo(x+108,y+i*8);c.arc(x+108,y-18,18+i*8,PI/2,-PI/2,true);c.stroke()}
  }
 });
 flat(g,landscape,[1.445,1.175],[0,1.722,.133]);
 cyl(g,lit(0xffda86),.281,.016,[0,1.919,.149],upright);hoop(g,amber,.322,.003,[0,1.919,.159]);
 glow(g,[0,1.915,.163],[1.033,1.037],'#ffb33d',.37);
 const core=group(g,[0,1.069,.335]);
 ao(core,0,.001,0,1.44,.42);
 for(let j=0;j<3;j++)box(core,j===1?brass:ivory,[1.294-j*.072,.042,.348-j*.031],[0,.021+j*.042,0],.006);
 for(let level=0;level<2;level++){
  const lower=level===0,y=lower?.129:.51,h=lower?.255:.174,w=lower?.482:.3;
  box(core,vermilion,[w*2,h,.136],[0,y+h/2,0],.006);
  for(let j=-2;j<=2;j++){
   const x=j*w*.379;
   box(core,amber,[w*.24,h*.64,.009],[x,y+h*.495,.071]);
   for(const z of [-1,0,1])box(core,brass,[.006,h*.674,.011],[x+z*w*.06,y+h*.495,.077]);
   box(core,vermilion,[w*.275,.012,.009],[x,y+h*.589,.08]);
  }
  for(let k=0;k<6;k++){
   let x=(k-2.5)*w*.387;
   cyl(core,vermilion,.018,h,[x,y+h*.5,.116]);
   for(let y1 of [y+.013,y+h-.025])cyl(core,gold,.024,.021,[x,y1,.116]);
  }
  box(core,vermilion,[2.19*w,.048,.28],[0,y+h-.014,0],.005);
  box(core,brass,[2.2*w,.012,.28],[0,y+h-.023,0],.003);
  roof(core,y+h+.01,w*1.25,lower?.163:.129)
 }
 for(const s of [-1,1]){
  let x=s*.574;
  bar(core,gold,[x,.463,.159],[x,.312,.159],.003);
  bead(core,lit(0xfa4527),[.031,.039,.031],[x,.325,.159]);
  for(let u of [-1,1])cyl(core,amber,.016,.009,[x,.324+u*.038,.159]);
  glow(core,[x,.326,.194],[.21,.21],'#ff8a22',.74);
 }
 for(let i=0;i<6;i++)box(core,ivory,[.355,.019,.016],[0,.015+.017*i,.203-i*.011]);
 sign(g,'四 季 朝 议',[.28,.06],[0,1.039,.538],'#fee2a1','#64192a');
}
export function booth(parent){
 const g=display(parent,false);
 const displayMap=art(1000,780,(c,w,h)=>{
  let gl=c.createLinearGradient(0,0,w,h);gl.addColorStop(0,'#092739');gl.addColorStop(.6,'#103243');gl.addColorStop(1,'#101829');
  c.fillStyle=gl;c.fillRect(0,0,w,h);
  for(let x=9;x<w;x+=21)for(let y=7;y<h;y+=21){c.fillStyle='#7bc1cb66';c.fillRect(x,y,2.25,2.25)}
  c.font='700 23px Arial';c.fillStyle='#93ffee';c.fillText('XL    /    REHEARSAL',55,83);c.fillText('01   ·   03',809,83);
  c.fillStyle='#d4fffc';c.font='bold 42px Microsoft YaHei';c.fillText('说说你做过的项目',55,171);
  c.fillStyle='#92cbda';c.font='23px Arial';c.fillText('SITUATION      TASK      ACTION      RESULT',56,225);
  const data=['游戏策划','产品经理','游戏运营'];c.font='700 23px Microsoft YaHei';
  data.forEach((v,i)=>{c.fillStyle='#54ebd3';c.fillRect(59,597+54*i,7,23);c.fillStyle='#d4fffb';c.fillText(v,88,616+54*i)})
 });
 flat(g,displayMap,[1.437,1.171],[0,1.717,.134]);
 const bars=group(g,[0,1.687,.154]);
 for(let i=-36;i<=36;i++){
   const v=i/36,x=v*.67,scale=(.44+.56*Math.cos(v*7.2)**2)*(.39+.61*Math.cos(16*v)**2)*(1-v*v);
   box(bars,i%6?jade:lit(0xd8fcff),[.009,.015+scale*.293,.023],[x,0,0],.004)
 }
 glow(g,[-.05,1.669,.195],[1.529,.562],'#31f7ef',.352);
 const mic=group(g,[.306,1.073,.319],-.215);
 ao(mic,0,.002,0,.6,.49);
 cyl(mic,black,.19,.032,[0,.016,0]);cyl(mic,edge,.161,.015,[0,.035,0]);
 hoop(mic,jade,.163,.004,[0,.033,0],down);cyl(mic,black,.03,.242,[0,.14,0]);
 const head=group(mic,[0,.493,0]);head.rotation.x=-.192;
 const metal=alloy(0x445464,84),chrome=alloy(0xb5c8d8,81);
 cyl(head,black,.116,.363,[0,0,0]);cyl(head,edge,.118,.178,[0,-.093,0]);
 bead(head,black,[.115,.075,.115],[0,.173,0]);
 for(let j=0;j<15;j++)hoop(head,metal,j<12?.117:.116-Math.pow(j-11,2)*.004,.0053,[0,j*.0155,0],down);
 for(let x of [-1,1]){
  box(head,chrome,[.017,.396,.033],[x*.113,0,0],.006);
  cyl(head,metal,.042,.086,[x*.14,-.053,0],across);
  cyl(head,jade,.032,.008,[x*.18,-.053,0],across);
 }
 pipe(mic,[[-.155,.512,0],[-.155,.303,0],[-.096,.226,0],[.098,.226,0],[.155,.303,0],[.155,.512,0]],.014,chrome);
 hoop(head,jade,.118,.006,[0,-.014,0],down);cyl(head,black,.033,.022,[0,-.088,.12],upright);
 cyl(head,chrome,.025,.023,[0,-.088,.126],upright);
 for(let i=0;i<5;i++)box(head,i===4?amber:jade,[.009,.014,.008],[(i-2)*.015,-.149,.119],.003);
 const pad=group(g,[-.318,1.096,.379],.109);
 box(pad,edge,[.48,.061,.287],[0,0,0],.017);
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  box(pad,(j===5?jade:i===0?ivory:black),[.065,.032,.061],[j*.073-.182,.043,i*.072-.07],.008);
 }
 sign(g,'STAR    /    04',[.255,.047],[0,1.036,.538],'#a5fbea','#092837')
}
