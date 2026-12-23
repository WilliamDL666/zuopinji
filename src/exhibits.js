
import {T,PI,TAU,group,box,cyl,bead,hoop,bar,art,flat,sign} from './primitives.js';
import {photo,alloy,lit,edge,shell,black,gold,ice,white,amber,orange,pipe,ao,glow,led,upright,down,across,point,print,wood,random} from './materials.js';
import {cameraProp} from './station.js';
const bone=alloy(0xe9e7d9,94,0x828ea7),glass=alloy(0x091827,135,0x98ceff),al=alloy(0x97a2ac),brass=alloy(0xca7940);
export function mascot(p,pos=[0,0,0],scale=1){
 const g=group(p,pos,-.27);g.name='XL10 · Harbor photographer';g.scale.setScalar(scale);
 // Independent rings form the milled display base.
 for(const [r,y,h,m] of [[.283,.013,.024,black],[.273,.029,.008,brass],[.271,.045,.025,shell],[.257,.063,.008,ice],[.251,.071,.014,black]]){
  cyl(g,m,r,h,[0,y,0],null,r,68)
 }
 for(let i=0;i<44;i++){
  const t=TAU*i/44;box(g,i%4?edge:amber,[.003,.002,i%4?.008:.021],[.236*Math.sin(t),.08,.236*Math.cos(t)],0,[0,t,0]);
 }
 const body=group(g,[0,.078,0]);
 for(let s of [-1,1]){
  const foot=group(body,[s*.095,0,s>0?-.038:.07],s*.18);
  box(foot,black,[.139,.048,.19],[0,.025,.014],.018);box(foot,bone,[.137,.08,.177],[0,.073,.016],.031);
  for(let k=-2;k<=2;k++)box(foot,edge,[.015,.018,.009],[k*.022,.041,.107],.003);
  cyl(foot,shell,.062,.159,[0,.17,0]);
  for(let j=0;j<6;j++)cyl(foot,j===0?orange:edge,.065,.009,[0,.115+j*.018,0]);
  bead(foot,bone,[.067,.078,.05],[0,.238,.026]);
  bead(foot,black,[.039,.042,.016],[0,.242,.073]);
  cyl(foot,orange,.022,.015,[0,.241,.09],upright);
  bar(body,shell,[s*.095,.26,s>0?-.031:.068],[s*.067,.398,0],.059)
 }
 const chest=group(body,[0,.381,0]);chest.rotation.z=-.093;
 box(chest,black,[.29,.184,.198],[0,.003,0],.057);
 box(chest,bone,[.322,.234,.219],[0,.121,.008],.071);
 box(chest,orange,[.295,.062,.231],[0,.045,0],.024);
 box(chest,shell,[.274,.322,.127],[0,.156,-.129],.039);
 for(let i=0;i<6;i++)box(chest,edge,[.174,.01,.017],[0,.101+.024*i,-.199]);
 for(let s of [-1,1]){
  const arm=group(chest,[s*.17,.167,0]);
  bead(arm,shell,.069,[0,0,0]);cyl(arm,bone,.073,.081,[s*.037,0,0],across);
  cyl(arm,orange,.053,.009,[s*.081,0,0],across);cyl(arm,black,.031,.013,[s*.086,0,0],across);
  const elbow=[s*.053,-.131,.092],palm=[-s*.036,-.103,.207];
  bar(arm,edge,[s*.017,-.024,.012],elbow,.044);bead(arm,black,.053,elbow);
  bar(arm,bone,elbow,palm,.05);bead(arm,shell,.05,palm);
  for(let i=-1;i<2;i++)box(arm,bone,[.052,.015,.04],[-s*.038,-.103+i*.021,.246],.006);
  pipe(chest,[[s*.102,.203,-.139],[s*.094,.266,.03],[s*.107,.194,.128],[s*.11,.039,.17]],.013,black);
 }
 cameraProp(chest,[-.012,-.005,.167],.679);
 cyl(chest,shell,.087,.098,[0,.245,0]);hoop(chest,brass,.094,.012,[0,.252,0],down);
 const head=group(chest,[0,.434,.017],.215);head.rotation.z=.13;
 bead(head,bone,[.242,.221,.212],[0,0,0]);
 for(let s of [-1,1]){
  cyl(head,black,.094,.057,[s*.22,-.02,0],across);
  cyl(head,bone,.084,.047,[s*.251,-.02,0],across);
  cyl(head,orange,.067,.02,[s*.275,-.02,0],across);
  cyl(head,shell,.045,.023,[s*.283,-.02,0],across);
  hoop(head,ice,.031,.0027,[s*.298,-.02,0],[0,PI/2,0]);
 }
 bead(head,shell,[.224,.166,.154],[0,-.018,.09]);
 bead(head,glass,[.211,.153,.148],[0,-.018,.108]);
 for(let s of [-1,1]){
  const e=group(head,[s*.079,-.013,.242],s*.28);
  box(e,ice,[.031,.073,.012],[0,0,0],.006);bead(e,ice,[.0155,.013,.006],[0,.036,0]);bead(e,ice,[.0155,.013,.006],[0,-.036,0]);
  glow(e,[0,0,.013],[.156,.202],'#41f3ff',.41)
 }
 pipe(head,[[-.03,-.082,.239],[0,-.092,.236],[.03,-.082,.239]],.0045,ice);
 pipe(head,[[-.152,.05,.203],[-.116,.076,.204],[-.06,.093,.205]],.005,lit(0x7297a9));
 bar(head,edge,[-.139,.15,-.037],[-.169,.274,-.054],.009);
 bead(head,orange,.024,[-.169,.274,-.054]);bead(head,amber,.013,[-.173,.282,-.043]);
 sign(g,'XL  /  10',[.128,.029],[0,.038,.282],'#fff0cc','#191e25');
 return g
}
function knitted(front=false){
 const r=random(19);
 const cloth=art(768,1024,(c,w,h)=>{
  for(let j=0;j<5;j++){c.fillStyle=j%2===0?'#83c8ed':'#f7f6ed';c.fillRect(j*w/5,0,w/5+.5,h)}
  c.fillStyle='#0a1625';c.textAlign='center';c.font='bold 102px Arial';if(!front)c.fillText('MESSI',w*.5,264,492);
  c.save();c.scale(1,1.28);c.font='900 467px Arial';if(front){c.font='900 265px Arial';c.fillText('10',384,493,396)}else c.fillText('10',384,583,543);c.restore();
  c.fillStyle='#0c1728';
  for(let s of [0,1])for(let j=0;j<3;j++)c.fillRect(s?547:0,28+j*16,221,9);
  for(let y=0;y<h;y+=4){
   c.fillStyle='#203b4921';c.fillRect(0,y,w,.9);
   for(let x=0;x<w;x+=4){c.fillStyle=r()>.5?'#49668021':'#ffffff3b';c.fillRect(x,y,1.1,2.1)}
  }
 });
 return new T.MeshPhongMaterial({map:cloth,bumpMap:cloth,bumpScale:.001,shininess:9,specular:0x222324,side:T.DoubleSide})
}
function patch(p,mat,u,v,point){
 const coords=[],uv=[],idx=[];
 for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
   coords.push(...point(i/u,j/v));uv.push(i/u,j/v);
   const a=j*(u+1)+i;
   if(i<u&&j<v)idx.push(a,a+1,a+u+1,a+1,a+u+2,a+u+1)
 }
 const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(coords,3));m.setAttribute('uv',new T.Float32BufferAttribute(uv,2));m.setIndex(idx);m.computeVertexNormals();
 const o=new T.Mesh(m,mat);o.castShadow=o.receiveShadow=true;p.add(o);return o
}
export function jersey(p,pos=[0,0,0]){
 const g=group(p,pos);g.name='10 / Argentina · cloth and seams';
 const fabric=knitted();
 const shape=(u,v)=>{
   const s=u*2-1,t=Math.abs(s),pow=.948-.072*Math.sin(v*PI)+.09*v;
   return [.33*s*pow,(v-.5)*1.064+(.014*Math.cos(s*4)-.009*Math.sin(s*8))*(1-v)-(.103*t*t+.061*Math.exp(-t*t*24))*v*v,.054+.017*Math.sin(s*12+v*1.1)*(.41+.77*t)+.007*Math.cos(s*24-v*2)-.023*t*t+.007*Math.sin(11*v+2*s)]
 };
 patch(g,fabric,54,44,shape);
 const rearFace=(u,v)=>{
  const [x,y,z]=shape(u,v);return [x,y-(.044*Math.exp(-((u-.5)**2)*102))*v*v,-.021-z*.21]
 };
 patch(g,knitted(true),54,44,(u,v)=>rearFace(1-u,v));
 const side=new T.MeshPhongMaterial({color:0x87b4ca,side:T.DoubleSide});
 function between(r,s,t){return r.map((x,i)=>x+(s[i]-x)*t)}
 for(let u of [0,1])patch(g,side,16,34,(t,v)=>between(shape(u,v),rearFace(u,v),t));
 for(let p0 of [0,.661])patch(g,side,20,8,(t,v)=>between(shape(p0+t*.339,1),rearFace(p0+t*.339,1),v));
 pipe(g,Array.from({length:33},(_,i)=>shape(i/32,0)),.004,bone);pipe(g,Array.from({length:33},(_,i)=>rearFace(i/32,0)),.004,bone);
 for(const d of [0,1])pipe(g,Array.from({length:23},(_,i)=>shape(d,i/22)),.003,edge);
 for(const s of [-1,1]){
  const sl=group(g,[s*.347,.332,.01]);sl.rotation.z=-s*.612;
  const cotton=new T.MeshPhongMaterial({color:0xe4ecf0,side:T.DoubleSide});
  function sleeve(u,v){
   const a=u*TAU;
   return [Math.cos(a)*(.112+.008*Math.sin(v*PI))-s*v*.017,(v-.5)*.287+.014*Math.cos(a),Math.sin(a)*.065*(1+.08*Math.cos(4*a))]
  }
  patch(sl,cotton,36,12,sleeve);
  for(let j=0;j<3;j++)pipe(sl,Array.from({length:14},(_,i)=>sleeve((s===1?.009:.491)+s*j*.024,i/13)),.005,black);
  pipe(sl,Array.from({length:31},(_,i)=>sleeve(i/30,.026)),.009,black);
  pipe(sl,Array.from({length:31},(_,i)=>sleeve(i/30,.081)),.004,brass)
 }
 const rack=group(g,[0,.512,-.013]);
 for(let s of [-1,1])bar(rack,brass,[0,.009,0],[s*.317,-.121,0],.009);
 hoop(rack,gold,.039,.005,[0,.054,-.024]);
 const line=[];for(let i=0;i<=32;i++){const u=i/32;line.push([.239*(u-.5),-.002-.053*Math.sin(u*PI),.081])}
 pipe(rack,line.slice().reverse().map(([x,y,z])=>[x,y-.036,-.033]),.013,black);
 for(let s of [-1,1])bar(rack,black,[s*.119,-.005,.081],[s*.119,-.036,-.033],.011);
 pipe(rack,line,.015,black);pipe(rack,line.map(([x,y,z])=>[x,y-.019,z]),.005,brass);
 for(let j=-1;j<=1;j++){
  const pts=[];for(let i=0;i<10;i++){const r=i%2===0?.022:.01;pts.push(new T.Vector2(r*Math.sin(i*PI/5),r*Math.cos(i*PI/5)))}
  const star=new T.Mesh(new T.ExtrudeGeometry(new T.Shape(pts),{depth:.007,bevelEnabled:false}),gold);
  star.position.set(.064*j,.377+(j===0?.016:0),.081);g.add(star)
 }
 return g
}
export function comic(p,pos){
 const g=group(p,pos);g.name='Galaxy collector book';
 const ink=alloy(0x8f241a),paper=alloy(0xc0ae8c);
 box(g,paper,[.505,.813,.064],[0,0,.042],.007);
 for(let i=0;i<12;i++)box(g,alloy(0x675747),[.506,.799,.0011],[0,0,.013+i*.005]);
 for(let z of [.007,.079])box(g,ink,[.535,.837,.011],[0,0,z],.004);
 cyl(g,ink,.046,.831,[-.251,0,.043]);
 flat(g,photo(4,[.701,.305,.065,.183]),[.51,.826],[.007,0,.085]);
 for(let s of [-1,1])box(g,brass,[.044,.041,.118],[s*.162,-.425,.064],.008);
 return g
}
