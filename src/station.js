import {T,PI,TAU,group,bar,box,cyl,bead,hoop,flat,sign,art} from './primitives.js';
import {photo,alloy,lit,edge,shell,black,ice,white,amber,orange,pipe,ao,glow,led,upright,down,across,point,print,wood} from './materials.js';
const rubber=alloy(0x161921,24,0x202126),seam=alloy(0xda632e,58,0x463726);
export function machine(desk){
 const fans=[];
 const pc=group(desk,[2.03,.021,-.04],-.29);
 const steel=alloy(0xced2d7,65,0x8294a4);
 for(let y of [.069,.934]){
  box(pc,steel,[.894,.099,.639],[0,y,0],.032);
  box(pc,shell,[.852,.028,.624],[0,y+.049,0],.009);
 }
 for(let x of [-.396,.39])for(let z of [-.265,.26])box(pc,black,[.088,.061,.076],[x,.03,z],.009);
 for(let x of [-.415,.416]){
  box(pc,edge,[.041,.813,.047],[x,.5,-.283],.008);
  box(pc,steel,[.026,.813,.029],[x,.5,.297],.006)
 }
 box(pc,shell,[.834,.779,.031],[0,.49,-.269],.01);
 // Motherboard, memory, heat sinks, cooling fins and cable combs have measurable depth.
 box(pc,alloy(0x162738),[.517,.714,.036],[-.14,.486,-.22],.008);
 for(let m=0;m<4;m++){
  const x=-.119+m*.045;
  box(pc,shell,[.029,.289,.124],[x,.587,-.144],.009);
  box(pc,m%2?ice:white,[.014,.266,.011],[x,.587,-.077],.005)
 }
 for(let j=0;j<18;j++){
  box(pc,edge,[.009,.262,.064],[-.376+j*.01,.552,-.159]);
  box(pc,shell,[.009,.047,.43],[-.314+j*.039,.84,-.003]);
  box(pc,steel,[.019,.003,.009],[-.337+j*.021,.324,-.189])
 }
 for(let side of [-1,1]){
  for(let k=0;k<3;k++){
   const q=side*.107,dy=k*.025;
   pipe(pc,[[-.312,.122+dy,q],[.05,.121+dy,q],[.115,.174+dy,q],[.114,.781-dy,q],[.173,.845-dy,q],[.37,.846-dy,q]],.009,k===1?steel:edge)
  }
 }
 for(let i=0;i<7;i++){
  const h=group(pc,[-.383+i*.069,.806,-.157]);
  cyl(h,shell,.019,.043,[0,0,0],upright);cyl(h,steel,.014,.008,[0,0,.021],upright)
 }
 for(let z of [-.225,.289])for(let x of [-.416,.416])box(pc,edge,[.026,.82,.027],[x,.512,z],.004);
 for(let y of [.134,.86])box(pc,ice,[.8,.004,.006],[0,y,.254]);
 for(let i=0;i<3;i++){
   const f=group(pc,[.249,.25+i*.241,.132]);
   cyl(f,black,.12,.053,[0,0,0],upright,.12,40);cyl(f,lit(0x197db2),.111,.019,[0,0,.029],upright);
   hoop(f,ice,.109,.006,[0,0,.041]);hoop(f,white,.094,.0016,[0,0,.044]);
   const rotor=group(f);rotor.userData.rotor=true;fans.push(rotor);
   for(let j=0;j<9;j++){
    const a=TAU*j/9;
    bead(rotor,lit(j%3?0x39bde9:0x8ae8fa),[.021,.052,.006],[.061*Math.sin(a),.061*Math.cos(a),.041],[0,0,-a+.47])
   }
   cyl(f,edge,.034,.044,[0,0,.049],upright);hoop(f,ice,.032,.003,[0,0,.071]);
   glow(f,[0,0,.09],[.55,.55],'#3ec9ff',.47);
 }
 for(let k=0;k<2;k++){
  box(pc,black,[.441,.091,.19],[-.142,.237+k*.12,-.029],.009);
  box(pc,ice,[.393,.008,.012],[-.142,.265+k*.12,.07]);
  for(let j=0;j<9;j++)box(pc,edge,[.014,.05,.02],[-.32+j*.036,.22+k*.12,.071]);
  const x=.031+k*.047;
  let coords=[[-.343,.75-k*.05,.06],[x-.055,.75-k*.05,.064],[x,.689-k*.05,.091],[x,.257-k*.04,.132],[x-.052,.203-k*.037,.157],[-.277,.203-k*.037,.157],[-.312,.201-k*.037,.068]];
  pipe(pc,coords,.017,edge);pipe(pc,coords.map(([a,b,c])=>[a,b,c+.013]),.006,ice);
 }
 cyl(pc,shell,.096,.11,[-.214,.516,.039],upright);
 hoop(pc,ice,.081,.006,[-.214,.516,.095]);
 for(let a of [-.9,.9])box(pc,ice,[.007,.105,.012],[-.214,.516,.098],0,[0,0,a]);
 const glass=new T.MeshPhongMaterial({color:0x50bcf1,transparent:true,opacity:.085,depthWrite:false,specular:0xb1dcff,shininess:55});
 box(pc,glass,[.866,.828,.614],[0,.5,0],.014);
 for(let y of [.098,.9])for(let x of [-.415,.415])cyl(pc,black,.014,.015,[x,y,.32],upright);
 glow(pc,[0,.51,.338],[1.28,1.094],'#54b9ff',.12);
 glow(pc,[0,.005,.157],[1.8,1.08],'#41b6ff',.34,down);
 ao(pc,0,.003,0,1.23,.847);return fans
}
function seat(p){
 const c=group(p,[.777,.008,-.943],.682);c.scale.setScalar(.921);
 ao(c,0,0,0,1.64,1.46);
 for(let i=0;i<5;i++){
  const g=group(c,[0,0,0],i*TAU/5);
  bar(g,edge,[0,.181,0],[0,.113,.39],.027);cyl(g,black,.056,.086,[0,.057,.394],across);
  for(let s of [-.038,.038])cyl(g,edge,.024,.011,[s,.057,.394],across)
 }
 cyl(c,shell,.059,.41,[0,.289,0]);cyl(c,edge,.036,.134,[0,.383,0]);
 box(c,black,[.614,.11,.55],[0,.478,0],.053);
 box(c,rubber,[.629,.134,.574],[0,.576,0],.061);
 for(let s of [-1,1]){
  box(c,shell,[.105,.156,.559],[s*.302,.608,0],.051,[0,0,-s*.21]);
  box(c,seam,[.017,.026,.454],[s*.35,.604,-.03],.008);
  bar(c,edge,[s*.251,.445,0],[s*.392,.589,0],.028);
  box(c,black,[.06,.305,.083],[s*.395,.717,0],.012);
  box(c,rubber,[.134,.062,.344],[s*.394,.869,-.02],.029)
 }
 const back=group(c,[0,.603,.228]);back.rotation.x=.136;
 box(back,black,[.616,.853,.152],[0,.373,.031],.072);
 box(back,shell,[.517,.702,.109],[0,.398,.09],.05);
 for(let j=0;j<27;j++)box(back,black,[.364-.003*j,.009,.016],[0,.17+j*.018,.144],.004);
 for(let s of [-1,1]){
  box(back,rubber,[.157,.827,.244],[s*.273,.374,-.028],.067,[0,s*.4,-s*.065]);
  pipe(back,[[s*.279,.054,.111],[s*.274,.524,.127],[s*.266,.73,.114],[s*.159,.831,.049]],.006,seam);
  box(back,edge,[.045,.55,.052],[s*.218,.257,.153],.017,[0,0,-s*.075])
 }
 box(back,rubber,[.495,.307,.191],[0,.817,.014],.086);
 sign(back,'XL   /   10',[.216,.056],[0,.84,.112],'#f4c09d','#17181e');
}
export function cameraProp(p,pos,scale=1,yaw=0){
 const g=group(p,pos,yaw);g.scale.setScalar(scale);
 box(g,black,[.328,.187,.107],[0,.1,0],.024);box(g,edge,[.303,.042,.112],[0,.186,0],.009);
 box(g,shell,[.084,.054,.103],[.023,.211,0],.012);
 for(let k=0;k<6;k++)cyl(g,k===1?edge:k===3?rubber:black,.091-.002*k,.043,[.029,.103,.048+k*.028],upright);
 cyl(g,lit(0x113048),.064,.013,[.029,.103,.211],upright);hoop(g,edge,.063,.003,[.029,.103,.219]);bead(g,lit(0x76a7b8),[.012,.015,.006],[.008,.13,.218]);
 cyl(g,edge,.032,.023,[-.107,.216,0])
}
export function station(p){
 const d=group(p,[-.035,.85,-2.352]),timber=wood();
 box(d,timber,[5.27,.099,1.095],[0,-.049,0],.029);
 box(d,edge,[5.229,.028,1.064],[0,-.103,0],.009);
 for(let s of [-1,1]){
  box(d,shell,[.59,.725,.929],[s*2.183,-.472,0],.035);
  for(let j=0;j<3;j++){
   box(d,black,[.543,.203,.023],[s*2.183,-.24-j*.215,.467],.009);
   box(d,edge,[.144,.014,.012],[s*2.183,-.211-j*.215,.482])
  }
  ao(d,s*2,-.841,0,2,2)
 }
 led(d,[0,-.733,-.454],4.94,amber,'#ff7e1a');glow(d,[0,-.844,-.278],[6.2,1.87],'#ff8a36',.47,down);
 const screen=group(d,[-.094,0,-.13]);
 cyl(screen,black,.047,.71,[0,.36,-.191]);
 box(screen,black,[.601,.031,.327],[0,.023,-.175],.013);
 box(screen,black,[2.139,.854,.081],[0,.725,-.01],.032);
 let current=0;
 function paintScreen(c,w,h,img,index=0,name='厦门玩具城市'){
  c.fillStyle='#071f35';c.fillRect(0,0,w,h);
  if(img?.width){
   const cut=Math.min(img.height,img.width*h/w);
   c.drawImage(img,0,(img.height-cut)/2,img.width,cut,0,0,w,h);
  }
  const g=c.createLinearGradient(0,0,964,0);g.addColorStop(0,'#031729ee');g.addColorStop(.33,'#001325ae');g.addColorStop(1,'#14284800');
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#a1f5ff';c.font='600 19px Arial';c.fillText('XL     /     PLAYROOM            0'+(index+1)+'  —  05',70,78);
  c.fillStyle='#fff';c.font='700 74px "Microsoft YaHei"';c.fillText(name,67,276,820);
  c.font='600 21px Arial';c.fillText(['X I A M E N    T O Y    C I T Y','M E M O R Y    /    A S S I S T A N T','S N A C K    P O P','F O U R    S E A S O N S','I N T E R V I E W    L A B'][index],72,332);
  c.fillStyle='#93eafe';c.beginPath();c.roundRect(71,399,202,65,9);c.fill();
  c.fillStyle='#041525';c.font='bold 26px "Microsoft YaHei"';c.fillText('▶   作品目录',92,441);
 }
 const wallpaper=art(1536,586,(c,w,h)=>paintScreen(c,w,h,photo(6).image));
 flat(screen,wallpaper,[2.089,.797],[0,.725,.033]);
 box(screen,ice,[.095,.005,.013],[0,.311,.034]);
 const vertical=group(d,[-1.466,0,-.011],.271);
 box(vertical,black,[.373,.033,.22],[0,.018,0],.012);cyl(vertical,shell,.029,.4,[0,.213,-.046]);
 const portrait=art(480,960,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#214f69');grad.addColorStop(.67,'#081b2f');grad.addColorStop(1,'#101927');c.fillStyle=grad;c.fillRect(0,0,w,h);
  c.fillStyle='#9befff';c.font='bold 23px Arial';c.fillText('STUDIO   /   10',38,67);
  c.fillStyle='white';c.font='bold 68px "Microsoft YaHei"';c.fillText('温东霖',37,218);
  c.font='26px Arial';c.fillText('W E N   D O N G L I N',40,265);
  for(let i=0;i<35;i++){c.fillStyle='hsl('+(181+i*.57)+',67%,66%)';c.fillRect(i*11+42,515,6,-Math.abs(Math.sin(i*.256)+Math.cos(i*.34))*61-14)}
  c.font='28px "Microsoft YaHei"';['Game AI','关卡策划','战斗策划'].forEach((t,i)=>{c.fillStyle='#558399';c.fillRect(39,608+80*i,387,1.7);c.fillStyle='white';c.fillText(t,41,659+80*i);c.fillStyle='#95deff';c.fillText('0'+(i+1),375,659+80*i)});
  c.font='16px Arial';c.fillText('P O R T F O L I O',43,922)
 });
 print(vertical,portrait,.477,.957,0,.648,0,.019);
 const fans=machine(d);
 const mat=group(d,[-.076,.012,.314]);
 box(mat,rubber,[1.75,.021,.444],[0,0,0],.009);
 box(mat,edge,[.967,.032,.331],[-.134,.022,0],.013);
 box(mat,lit(0x2b9aac),[.942,.016,.306],[-.134,.038,0],.007);
 for(let y=0;y<6;y++)for(let x=0;x<18;x++){
   if(y===5&&x>3&&x<11)continue;
   const wide=y===5&&x===3;
   const xx=-.566+x*.051+(wide?.178:0),zz=-.127+y*.051;
   box(mat,x===0&&y===0?orange:shell,[wide?.398:.046,.027,.046],[xx,.059,zz],.006);
   box(mat,ice,[.012,.002,.003],[xx,.073,zz-.01])
 }
 const legends=art(1280,420,(c,w,h)=>{
   c.font='bold 22px Arial';c.fillStyle='#c5f5ff';c.textAlign='center';
   const lines=['⎋1234567890-= 789',' TABQWERTYUIOP 456','  ASDFGHJKL    123','  ZXCVBNM    ↑  0','  ⌘        ← ↓ →  ','   '];
   lines.forEach((str,y)=>Array.from(str).forEach((ch,x)=>c.fillText(ch,35+x*71,42+y*70)))
 });
 const labels=flat(mat,legends,[.918,.306],[-.133,.075,0],down);labels.material.transparent=true;labels.material.depthWrite=false;
 bead(mat,black,[.084,.06,.134],[.595,.033,.011]);hoop(mat,ice,.076,.002,[.595,.052,0],down).scale.y=1.58;
 const ai=group(d,[-2.089,.161,.172],.36);
 box(ai,edge,[.327,.311,.256],[0,0,0],.063);
 box(ai,lit(0x1b939e),[.31,.296,.08],[0,0,.097],.038);
 box(ai,black,[.299,.287,.079],[0,0,.106],.036);
 hoop(ai,ice,.063,.007,[0,0,.148]);glow(ai,[0,0,.153],[.322,.322],'#53efff',.36);
 box(ai,shell,[.221,.031,.211],[0,-.149,0],.014);
 const stand=group(d,[-.989,.006,.23],.214);
 cyl(stand,black,.159,.028,[0,.016,0]);cyl(stand,edge,.014,.306,[0,.17,0]);
 hoop(stand,black,.153,.027,[0,.232,0]);hoop(stand,edge,.16,.006,[0,.235,.021]);
 for(let s of [-1,1]){
  cyl(stand,rubber,.104,.089,[s*.122,.144,0],across);
  hoop(stand,amber,.078,.004,[s*.17,.144,0],[0,PI/2,0]);
 }
 const mic=group(d,[-1.73,.006,.38]);
 cyl(mic,shell,.072,.04,[0,.025,0]);
 for(const z of [0,.023]){
  bar(mic,black,[0,.025,z],[.364,.638,z],.014);bar(mic,shell,[.364,.638,z],[.701,.504,z],.013)
 }
 cyl(mic,rubber,.061,.201,[.716,.428,0],[0,0,.35]);hoop(mic,edge,.063,.005,[.743,.36,0],[PI/2,.35,0]);
 for(let s of [-1,1]){hoop(d,edge,.059,.005,[s*.067-1.5,.047,.449],[.29,0,0]);bar(d,edge,[-1.5+s*.123,.052,.449],[-1.5+s*.132,.014,.209],.004)}
 bar(d,edge,[-1.52,.057,.449],[-1.48,.057,.449],.005);
 glow(d,[0,.008,.162],[3,1.25],'#47aeff',.21,down);point(d,0x6dcfff,1.52,0,.684,.36,2.58);
 ao(d,0,.005,.219,2.706,.696,.69);ao(d,-1.483,.006,0,.643,.507);ao(d,-.982,.006,.209,.501,.418);
 for(let i=0;i<2;i++)pipe(d,[[.651,-.14,-.369],[.662,-.417,-.321],[.188,-.54+i*.025,-.473],[-.241,-.381,-.454],[-.144,-.132,-.417]],.007,black);
 seat(p);
 function select(index,name){
  if(index===current)return;
  current=index;const img=new Image();
  img.onload=()=>{if(current!==index)return;const el=wallpaper.image;paintScreen(el.getContext('2d'),el.width,el.height,img,index,name);wallpaper.needsUpdate=true};
  img.src=window.PICTURES[index===0?6:index+9];
 }
 return {fans,select}
}
