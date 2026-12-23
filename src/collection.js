import {T,PI,TAU,group,bar,box,cyl,bead,hoop,flat,sign,art} from './primitives.js';
import {photo,alloy,lit,edge,shell,black,gold,ice,white,amber,orange,pipe,ao,glow,led,upright,down,across,point,print,wood,random} from './materials.js';
import {cameraProp} from './station.js';
import {mascot,jersey,comic} from './exhibits.js';
import {rear} from './navigation.js';
import {burger} from './snack.js';
const brown=alloy(0x71462c),brass=alloy(0xaf855e),china=alloy(0xe9e5d7);
// Folded leaves with a curved spine and tapered ends.
let blade;
function leaf(b,tint,pos,rot){
 if(!blade){
   const xyz=[],idx=[];
   for(let i=0;i<=6;i++){
     const u=i/6,r=.047*Math.sin(Math.PI*u)**.74;
     for(const s of [-1,0,1])xyz.push((u-.5)*.212,.022*Math.sin(u*PI)-.022*u*u-Math.abs(s)*r*.29,r*s);
     if(i)for(let s=0;s<2;s++){const j=3*i+s;idx.push(j-3,j-2,j,j,j-2,j+1)}
   }
   blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute(xyz,3));blade.setIndex(idx);blade.computeVertexNormals();
 }
 const mesh=new T.Mesh(blade,tint);mesh.position.set(...pos);mesh.rotation.set(...rot);mesh.receiveShadow=true;b.add(mesh)
}
const foliage=[0x356532,0x508436,0x709c44,0x214735].map(color=>new T.MeshLambertMaterial({color,side:T.DoubleSide}));
export function plant(p,pos,s){
 const g=group(p,pos);g.scale.setScalar(s);
 cyl(g,china,.126,.231,[0,.116,0],null,.152);cyl(g,brown,.148,.013,[0,.235,0]);
 const leaves=foliage;const r=random(32);
 for(let j=0;j<9;j++){
  const a=j*2.42,h=r()*.38+.18,b=group(g,[0,.232,0],a);
  const long=j%3===1;
  const route=[[0,0,0],[.049,h*.51,0],[.174,h*.653,0],[.239,h*.51,0],[.256,long?-.34:.03,.027]];
  pipe(b,route,.004,lit(0x475822));
  for(let k=1;k<8;k++){
    const t=k/8,x=.254*(1-Math.pow(1-t,2)),y=t<.6?Math.sin(t*4)*h*.66:h*.45-(t-.6)*(long?1.24:.386);
    leaf(b,leaves[(j+k)%4],[x,y,(k%2-.5)*.091],[.45,(k%2?1:-1)*.77,.7-1.77*t])
  }
 }
}
export function arcade(p,pos){
 const game=group(p,pos,-.19);
 box(game,black,[.698,.071,.571],[0,.046,0],.025);
 box(game,orange,[.703,.255,.62],[0,.186,0],.042);
 box(game,orange,[.699,.711,.284],[0,.588,-.126],.047,[-.18,0,0]);
 const screen=print(game,photo(9),.54,.515,0,.616,.032,.031);
 screen.rotation.x=-.18;
 const stick=group(game,[0,.31,.188]);stick.rotation.x=-.122;
 box(stick,orange,[.693,.079,.259],[0,0,0],.025);
 cyl(stick,shell,.067,.03,[-.184,.059,0]);cyl(stick,edge,.023,.14,[-.184,.112,0]);bead(stick,0xda2715,.059,[-.184,.2,0]);
 for(let i=0;i<3;i++)cyl(stick,lit(0xffc01c),.043,.033,[.035+i*.092,.054,i%2?.047:-.028]);
 box(game,black,[.15,.046,.011],[0,.153,.314],.004);box(game,amber,[.079,.013,.017],[0,.153,.319]);
 burger(game,[0,.921,-.18],.372);
 glow(game,[0,.526,.135],[.715,.613],'#ff7d2d',.225);ao(game,0,.004,0,1.312,1.1)
}
function robot(p,pos,s){
 const b=group(p,pos,-.32);b.scale.setScalar(s);
 for(let k of [-1,1]){
   bead(b,shell,[.074,.046,.106],[k*.082,.048,.029]);
   cyl(b,china,.052,.119,[k*.082,.121,0]);
   bar(b,edge,[k*.129,.218,0],[k*.208,.142,.067],.033);
   bead(b,china,.051,[k*.204,.152,.066]);
 }
 bead(b,china,[.143,.139,.123],[0,.216,0]);box(b,china,[.356,.222,.234],[0,.406,0],.096);
 box(b,black,[.314,.179,.15],[0,.403,.061],.073);
 for(let k of [-1,1])bead(b,ice,[.016,.031,.012],[k*.056,.409,.14]);
}
export function cabinet(p){
 const g=group(p,[3.359,0,0],-PI/2);
 box(g,shell,[4.12,.658,.722],[.379,.388,.371],.017);
 for(let i=0;i<6;i++){
  const x=-1.333+.685*i;
  box(g,black,[.672,.604,.036],[x,.378,.737],.009);
  cyl(g,edge,.023,.015,[x,.573,.763],upright)
 }
 box(g,edge,[4.168,.052,.773],[.38,.726,.385],.01);
 led(g,[.38,.057,.718],4.08,amber,'#ff7722');glow(g,[.4,.01,.783],[5.4,1.075],'#ff7e2c',.54,down);
 const caseG=group(g,[-.615,.752,0]);
 box(caseG,black,[2.09,2.341,.068],[0,1.17,.043]);
 box(caseG,brown,[1.191,2.258,.014],[.142,1.13,.088]);
 const deck=group(caseG,[.148,.624,.377]);
 mascot(deck,[0,.001,0],1.122);
 ao(deck,0,.002,0,.891,.8);
 const mount=group(caseG,[-.732,1.366,.294],.095);
 print(mount,photo(5),.445,.563,0,0,0,.012);
 for(let y of [-.34,.337])box(mount,brass,[.496,.016,.323],[0,y,.01],.004);
 sign(caseG,'SKYLINE',[.357,.051],[-.737,.958,.442],'#f2d2a4','#34241d');
 sign(caseG,'XL  10     /     ISLAND    EXPLORER',[.779,.048],[.146,.577,.723],'#efcd8d','#16171b');
 for(let x of [-1.02,-.479,.769,1.019]){
  for(let z of [.113,.684])box(caseG,brass,[.023,2.309,.023],[x,1.154,z],.006);
  led(caseG,[x,1.168,.134],2.177,amber,'#ff9826',[0,0,PI/2])
 }
 for(let y of [.011,.601,2.248]){
   box(caseG,shell,[2.078,.036,.658],[0,y,.377],.007);box(caseG,brass,[2.068,.009,.018],[0,y,.71]);
   glow(caseG,[0,y+.017,.67],[2.68,.15],'#ffaa55',.27)
 }
 for(let x of [-.733,.169,.872]){
  cyl(caseG,amber,.071,.018,[x,2.218,.412]);glow(caseG,[x,2.16,.589],[.601,.345],'#ffaa65',.72);
 }
 const pane=new T.MeshPhongMaterial({transparent:true,color:0x91b8ce,opacity:.066,depthWrite:false,shininess:90,specular:0xdacbbb});
 box(caseG,pane,[2.063,2.265,.626],[0,1.139,.385]);

 robot(caseG,[-.181,.045,.453],.946);robot(caseG,[.334,.045,.419],.746);
 plant(caseG,[-.764,.04,.39],.67);
 point(caseG,0xffbd7c,1.276,.062,1.625,.733,2.17);
 arcade(g,[1.29,.755,.422]);plant(g,[2.092,.752,.39],1.054);
 glow(g,[1.37,1.482,.06],[2.07,2.71],'#ff902e',.27);point(g,0xff9d49,1.02,1.217,1.77,.868,1.93);
}
export function travel(p){
 const g=group(p,[-3.351,0,0],PI/2);
 box(g,shell,[4.018,.904,.49],[0,.479,.234],.017);
 box(g,wood(),[4.077,.06,.57],[0,.944,.269],.013);
 for(let i=-2;i<=2;i++)box(g,black,[.78,.846,.027],[i*.797,.477,.489],.008);
 box(g,black,[4.221,1.991,.044],[0,1.955,.036],.012);
 const panelTex=art(384,192,(c,w,h)=>{
  c.fillStyle='#30313a';c.fillRect(0,0,w,h);
  for(let i=0;i<w;i+=12)for(let j=0;j<h;j+=12){
   c.fillStyle='#080a0e';c.beginPath();c.arc(i+6,j+6,2.52,0,TAU);c.fill()
  }
 });
 panelTex.wrapS=panelTex.wrapT=T.RepeatWrapping;panelTex.repeat.set(4,4);
 flat(g,panelTex,[4.099,1.876],[0,1.923,.065],null,true);
  // Mounted prints sit at separate depths over a perforated backing.
 const cuts=[[.213,.105,.233,.126],[.475,.116,.146,.101],[.655,.114,.149,.142],[.334,.241,.278,.114],[.205,.252,.1,.126],[.444,.366,.205,.104],[.63,.269,.096,.103]];
 cuts.push([.746,.273,.069,.077],[.369,.396,.044,.034],[.368,.469,.055,.029],[.435,.444,.017,.018]);
 cuts.forEach(([x,y,w,h],i)=>{
  const tw=w*6.04,th=h*3.792;
  const frame=group(g,[(x+w/2-.5)*6.243,1.921-(y+h/2-.286)*3.94,.087+(i%3)*.009]);
  box(frame,brown,[tw+.058,th+.062,.056],[0,0,0],.006);
  box(frame,china,[tw+.032,th+.032,.017],[0,0,.027],.004);
  flat(frame,photo(2,[x,y,w,h]),[tw,th],[0,0,.037]);
  for(let s of [-1,1])cyl(frame,brass,.008,.017,[s*(tw/2+.018),th/2+.017,.036],upright);
  if(i===5||i===3||i===0)frame.rotation.z=.011*(i%2?1:-1);
 });
  led(g,[0,2.932,.294],3.768,amber,'#ffc37e');glow(g,[0,2.86,.219],[4.09,1.11],'#ffab50',.38);
 plant(g,[-1.725,.979,.279],1.13);
 cameraProp(g,[-.942,.978,.231],1.103,.306);cameraProp(g,[.556,.978,.225],.838,-.343);
 for(let i=0;i<3;i++){
  const x=-.211+i*.158;
  cyl(g,black,.066,.16+i*.039,[x,1.058+i*.019,.253]);
  for(let k=0;k<6;k++)cyl(g,k===2?brass:edge,.067,.006,[x,1.012+k*.016,.253])
 }
 for(let x of [-1.731,-.941,0,.569,1.481])ao(g,x,.979,.282,.712,.42,.83);
 for(let side of [-1,1]){
  for(let i=0;i<12;i++){
   const x=side*(2.216+.048*i);
   box(g,shell,[.027,2.708,.066],[x,1.632,.049],.006)
  }
  led(g,[side*2.371,1.667,.084],2.487,amber,'#ff8544',[0,0,PI/2]);
 }
 print(g,photo(6),.325,.231,1.512,1.137,.219,.022).rotation.x=-.144;
 point(g,0xffcc89,1.876,0,2.399,.641,2.55);
}
export function trophy(g,x){
 const o=group(g,[x,.905,.337]);o.name='Gold cup';
 cyl(o,black,.11,.042,[0,.021,0]);cyl(o,gold,.094,.045,[0,.061,0],null,.073);
 cyl(o,0x114127,.089,.017,[0,.056,0]);
 cyl(o,gold,.069,.145,[0,.147,0],null,.038);
 for(let i=0;i<5;i++){
  let h=group(o,[0,0,0],i*TAU/5);
  pipe(h,[[.068,.07,.003],[.033,.169,.017],[.045,.239,.04],[.072,.293,.044]],.015,gold)
 }
 bead(o,gold,.082,[0,.304,0]);hoop(o,gold,.083,.003,[0,.306,0],[.46,0,0]);
 for(let k=0;k<4;k++){
  const rib=group(o,[0,0,0],PI*k*.5);
  pipe(rib,[[.061,.07,.02],[.032,.138,.037],[.022,.196,.042],[-.008,.242,.061],[-.052,.289,.062]],.009,brass);
  bead(rib,gold,.015,[-.052,.298,.064])
 }
 for(let i=0;i<4;i++)hoop(o,i%2?brass:gold,.097-i*.004,.003,[0,.041+.011*i,0],down);
 for(let j=0;j<22;j++){
  const a=j*2.422,b=j*.073-.64;bead(o,brass,[.019,.013,.006],[Math.sin(a)*Math.cos(b)*.079,.303+.078*Math.sin(b),Math.cos(a)*Math.cos(b)*.079],[-b,a,0,'YXZ'])
 }
 ao(o,0,.001,0,.39,.334)
}
function gauntlet(g){
 const o=group(g,[1.487,.905,.37],-.358);cyl(o,black,.106,.045,[0,.026,0]);cyl(o,brass,.078,.102,[0,.099,0],null,.054);
 box(o,gold,[.14,.144,.082],[0,.185,0],.028);
 for(let k=0;k<4;k++){
  const x=k*.035-.053;box(o,gold,[.032,.108,.041],[x,.255+Math.sin(k)*.014,0],.014);
  bead(o,lit([0xe35413,0xff3a76,0x6d77ff,0x0ed9be][k]),.013,[x,.251,.024])
 }
 bar(o,brass,[-.046,.146,0],[-.1,.244,.027],.021);bead(o,lit(0xffcc33),.025,[0,.191,.043]);hoop(o,brass,.029,.004,[0,.191,.049]);
 for(let i=0;i<4;i++){
  const x=i*.035-.053;
  for(let j=0;j<2;j++)box(o,brass,[.033,.009,.044],[x,.267+j*.022+Math.sin(i)*.012,0],.003)
 }
 for(let i=0;i<4;i++)cyl(o,i%2?brass:gold,.074-i*.004,.011,[0,.063+.02*i,0]);
 ao(o,0,.001,0,.34,.318);
}
export function memories(p){
 const g=group(p,[0,0,rear],PI);
 // The open passage leads to a walkable terrace.
 for(const x of [-2.49,-.99]){
  box(g,edge,[.091,2.54,.29],[x,1.237,-.012],.014);
  box(g,amber,[.008,2.456,.016],[x,1.218,.14],.003);
 }
 box(g,edge,[1.59,.112,.291],[-1.74,2.47,-.011],.013);
 box(g,black,[1.542,.062,.328],[-1.74,.008,-.005],.011);
 box(g,amber,[1.425,.007,.026],[-1.74,.042,.097]);
 sign(g,'06   /   TERRACE    ↗',[.967,.103],[-1.74,2.691,.085],'#89e3ff','#161d29');
 const panel=group(g,[-2.504,0,.096],-1.398);
 // Door folded open against the outer side of the entrance.
 panel.rotation.y=1.826;
 box(panel,shell,[1.358,2.348,.074],[.669,1.21,0],.018);
 for(let side of [-1,1]){
  box(panel,edge,[.164,.032,.051],[1.193,1.059,side*.069],.009);
  box(panel,brass,[.052,.209,.023],[1.25,1.047,side*.053],.006)
 }
 print(g,photo(8),.653,.924,-.397,1.807,.088,.039);
 box(g,orange,[.231,.069,.067],[-.397,2.262,.137],.017);
 led(g,[-.397,2.467,.255],.695,amber,'#ffc288');glow(g,[-.397,2.315,.154],[1.225,1.238],'#ffa53d',.336);
 box(g,black,[1.076,1.292,.042],[.619,1.912,.091],.01);
 for(let x of [-.531,.531])box(g,brass,[.014,1.284,.108],[.619+x,1.912,.136],.006);
 for(let y of [-.639,.639])box(g,brass,[1.067,.015,.108],[.619,1.912+y,.136],.006);
 jersey(g,[.619,1.894,.19]);
 box(g,black,[.691,1.019,.047],[1.643,1.919,.074],.016);
 comic(g,[1.643,1.927,.123]);
 box(g,black,[2.207,.037,.028],[1,2.723,.182],.008);
 for(let x of [.184,1.004,1.761]){
  cyl(g,black,.038,.108,[x,2.662,.186]);cyl(g,amber,.034,.011,[x,2.602,.186]);glow(g,[x,2.522,.169],[.766,.688],'#ff962e',.517)
 }
 const timber=wood();box(g,timber,[2.725,.439,.502],[.575,.676,.294],.024);
 for(let j=0;j<68;j++)box(g,brown,[.029,.371,.037],[-.745+j*.0394,.674,.543],.003);
 for(let x of [-.667,1.814])for(let z of [.163,.457])cyl(g,black,.032,.558,[x,.289,z]);
 ao(g,.572,.009,.327,3.588,1.81);
 plant(g,[-.542,.896,.301],.711);cameraProp(g,[.069,.904,.298],.952,.187);
 box(g,black,[.314,.14,.204],[.538,.966,.321],.029);sign(g,'20:47',[.279,.099],[.538,.967,.426],'#ffbe4b','#10151b');
 trophy(g,.999);gauntlet(g);
 ao(g,1.134,.005,.47,.712,.667);ao(g,2.41,.005,.364,.917,.761);
 const ball=group(g,[1.134,.198,.47]);
 bead(ball,china,.194,[0,0,0]);const geo=new T.IcosahedronGeometry(.194,0);
 const dirs=new Set();
 for(let j=0;j<geo.attributes.position.count;j++){
  let v=new T.Vector3().fromBufferAttribute(geo.attributes.position,j);
  if(dirs.has(v.toArray().join()))continue;dirs.add(v.toArray().join());
  const f=cyl(ball,black,.071,.019,v.multiplyScalar(.962).toArray(),null,.064,5);
  f.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
 }
 const bag=group(g,[2.394,0,.361],-.38);
 box(bag,orange,[.522,.805,.319],[0,.485,0],.069);
 for(let i=-3;i<=3;i++)box(bag,alloy(0xc44c13),[.023,.672,.026],[i*.059,.484,.16],.009);
 for(let s of [-1,1])cyl(bag,black,.063,.081,[s*.196,.067,.067],across);
 pipe(bag,[[-.107,.884,0],[-.092,.944,0],[.098,.944,0],[.111,.884,0]],.017,black);
 for(let s of [-1,1]){
  for(let i=0;i<4;i++)box(bag,edge,[.055,.029,.178],[s*.251,.191+i*.179,-.034],.007);
  for(let u of [-1,1]){
   box(bag,black,[.081,.085,.067],[s*.206,.079,u*.118],.021);
   cyl(bag,shell,.051,.057,[s*.21,.053,u*.124],across)
  }
 }
 box(bag,brass,[.159,.067,.028],[0,.519,.168],.008);
 sign(bag,'XMN',[.133,.05],[0,.518,.189],'#1d0f06','#e4ac7a');
 for(let x of [-.611,.056,.534,1.021,1.466])ao(g,x,.905,.311,.591,.437);
 point(g,0xffb675,3.296,.734,2.585,.862,2.789);
 glow(g,[.636,2.632,.133],[3.58,.871],'#ff9145',.16);
 glow(g,[1.203,.124,.036],[4.063,.498],'#ff9735',.243)
}
