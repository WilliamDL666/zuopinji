
import {T,PI,TAU,group,box,cyl,bead,hoop,bar,sign,art,flat} from './primitives.js';
import {lit,alloy,random,edge,black,ice,amber,white,orange,down,pipe,ao,instance,glow,point} from './materials.js';
import {bay} from './bay.js';
import {cameraProp} from './station.js';
import {burger} from './snack.js';
export const stops=[[-4.45,.316],[-3.37,-5.11],[3.424,-5.11],[4.45,.316]];
const chalk=alloy(0xf3d39a),wood=alloy(0x804733),terracotta=alloy(0xb24322),cyan=lit(0x88f5ff),cream=lit(0xffd198),graphite=alloy(0x163146);
function arch(g,x,y,z,r){
 const pts=Array.from({length:17},(_,i)=>[x+r*Math.cos(i*PI/16),y+r*Math.sin(i*PI/16),z]);
 pipe(g,pts,.104,chalk);pipe(g,pts.map(([a,b,c])=>[a,b,c+.086]),.011,cream);
 for(let s of [-1,1])bar(g,chalk,[x+s*r,0,z],[x+s*r,y,z],.093)
}
function arcadeBlock(root,sgn,i){
 const x=sgn*6.879,z=(i-1)*4.48+.321,g=group(root,[x,.025,z],-sgn*PI/2),high=i===1?5.39:i===0?6.7:4.86;
 const paint=[alloy(0x9e513b),alloy(0xdbc399),alloy(0xb28660)][i];
 box(g,paint,[4.46,high,2.35],[0,high/2,-.075],.05);
 for(let s of [-1,1]){
  box(g,chalk,[.133,high,.164],[s*2.12,high/2,1.159],.018);
  box(g,wood,[.423,.149,.429],[s*2.101,.082,1.942],.011);
  box(g,chalk,[.261,3,.282],[s*2.101,1.52,1.942],.031);
  box(g,chalk,[.4,.179,.419],[s*2.101,2.614,1.938],.02)
 }
 arch(g,0,1.783,2.018,1.049);
 for(let j=0;j<3;j++){
  const xp=(j-1)*1.221;
  box(g,wood,[.89,1.191,.12],[xp,high-1.141,1.135],.011);
  box(g,j%2===i%2?cream:lit(0x4382ab),[.783,1.074,.131],[xp,high-1.141,1.16]);
  box(g,wood,[.041,1.141,.153],[xp,high-1.141,1.17]);box(g,wood,[.837,.051,.153],[xp,high-1.141,1.17]);
  box(g,chalk,[1.013,.113,.252],[xp,high-1.779,1.186],.022)
 }
 box(g,terracotta,[4.614,.183,2.821],[0,high+.045,.063],.03);
 for(let s of [-1,1])box(g,terracotta,[4.444,.094,1.626],[0,high+.396,.074+s*.693],.023,[s*.425,0,0]);
 box(g,chalk,[4.496,.194,1.296],[0,3.13,1.477],.022);box(g,amber,[4.398,.017,.039],[0,3.005,2.13]);
 box(g,graphite,[3.71,2.682,.117],[0,1.353,1.166]);
 for(let j=-2;j<=2;j++){
   box(g,lit(i===1?0x895432:0x1b415a),[.602,1.632,.103],[j*.683,1.335,1.241]);
   box(g,wood,[.648,.067,.133],[j*.683,1.521,1.279])
 }
 for(let j=-6;j<=6;j++){
   const material=j%2?chalk:sgn>0?terracotta:alloy(0x226d7b);
   box(g,material,[.302,.116,.846],[j*.302,2.564,1.622],.02,[.292,0,0]);
   box(g,material,[.301,.247,.107],[j*.302,2.347,2.018],.051)
 }
 if(i===1){
   const shop=sgn>0?'沙 茶 面  ·  夜 市':'海 岛  ·  照 相 馆';
   sign(g,shop,[3.139,.438],[0,3.172,2.173],'#fff2ca',sgn>0?'#922f1b':'#134b5e');
   box(g,wood,[2.958,.909,.789],[0,.465,1.772],.047);
   box(g,chalk,[3.128,.081,.891],[0,.954,1.813],.019);
   if(sgn<0){
    cameraProp(g,[-.183,.996,1.977],2.29,.165);
    for(let k=0;k<3;k++)cyl(g,black,.124,.266+k*.056,[.428+k*.25,1.128+k*.028,1.949])
   }else for(let j=-1;j<=1;j++){
    cyl(g,cream,.154,.195,[j*.653,1.087,1.944],null,.249);
    cyl(g,terracotta,.221,.012,[j*.653,1.191,1.944]);
    for(let k=0;k<6;k++)bead(g,k%2?0x769340:0xffc979,[.043,.025,.037],[j*.653+.123*Math.sin(k),1.208,1.944+.129*Math.cos(k)]);
    for(let m=0;m<2;m++)bar(g,wood,[j*.653+.13+m*.029,1.18,1.929],[j*.653+.239+m*.061,1.563,1.967],.011)
   }
   for(const side of [-1,1]){
    cyl(g,wood,.016,.396,[side*1.418,2.225,2.069]);
    bead(g,lit(sgn>0?0xff6929:0x7ed3e5),[.18,.213,.18],[side*1.418,1.853,2.097]);
    cyl(g,graphite,.117,.064,[side*1.418,1.646,2.097]);glow(g,[side*1.418,1.85,2.243],[1.248,1.085],sgn>0?'#fe7238':'#6fe5ff',.42)
   }
   point(g,0xffb45d,3.608,.15,2.284,2.631,3.94)
 }
 ao(g,0,.02,1.94,6.641,2.64)
}
function quay(p,s){
 const g=group(p,[3.416*s,0,-5.61],-.284*s);
 for(let side of [-1,1]){
  cyl(g,edge,.073,2.656,[side*1.142,1.324,0]);
  cyl(g,black,.166,.26,[side*1.142,.141,0]);
  glow(g,[side*1.142,2.19,.073],[1.122,.979],'#ffaf55',.46);
  bead(g,amber,.085,[side*1.142,2.192,0])
 }
 box(g,graphite,[2.631,.628,.168],[0,2.739,0],.067);
 sign(g,s>0?'03   渡 轮 码 头':'02   海 滨 步 道',[2.435,.446],[0,2.739,.09],'#f5f6db','#132e41');
 hoop(g,s<0?cyan:amber,.717,.019,[0,.054,.594],down);
 glow(g,[0,.052,.594],[2.244,2.244],s>0?'#ffb060':'#54d6f8',.399,down)
}
export function streetScene(){
 const scene=new T.Scene(),p=group(scene),coast=bay(scene),r=random(10);
 const flagstone=[0x76675c,0x827064,0x6c625d,0x665953];
 box(p,graphite,[18.02,1.37,15.02],[0,-.684,0]);
 for(let i=-8;i<=8;i++)for(let j=-9;j<=9;j++)box(p,flagstone[Math.floor(r()*4)],[.692,.045,.784],[i*.702,.013,j*.791]);
 for(let s of [-1,1]){
  quay(p,s);
  for(let j=0;j<3;j++)arcadeBlock(p,s,j);
  for(let z of [-3.256,3.725]){
   const x=s*3.898;
   cyl(p,black,.067,2.99,[x,1.5,z],null,.038);
   cyl(p,black,.139,.33,[x,.182,z]);
   cyl(p,amber,.119,.399,[x,3.091,z],null,.167);
   cyl(p,graphite,.226,.192,[x,3.393,z],null,.025);
   glow(p,[x,3.074,z+.111],[1.61,1.673],'#ffbe70',.563);
   glow(p,[x,.049,z],[3.86,3.67],'#ffbd56',.234,down)
  }
  for(let k=-7;k<=7;k++)cyl(p,edge,.038,.87,[k*.695,.462,s*6.941]);
  bar(p,edge,[-5.02,.918,s*6.941],[5.02,.918,s*6.941],.041);
  for(let h of [.371,.66])bar(p,edge,[-5.02,h,s*6.941],[5.02,h,s*6.941],.012)
 }
 for(let z of [-3.315,2.713]){
  const curve=[];
  for(let i=0;i<=24;i++){
   const x=i*.403-4.839,y=3.621+.0253*x*x;curve.push([x,y,z]);
   if(i%2===0){bar(p,black,[x,y,z],[x,y-.137,z],.01);bead(p,amber,.054,[x,y-.172,z])}
  }
  pipe(p,curve,.009,black)
 }
 const key=new T.DirectionalLight(0xffdc9b,1.402);key.position.set(-1,4,3);
 scene.add(new T.HemisphereLight(0xbde2ff,0x657380,1.546),key);
 instance(p);return {scene,coast}
}
export function canStroll(x,z){
 return Math.abs(x)<4.322&&Math.abs(z)<6.563&&!(Math.abs(x)>3.54&&Math.abs(Math.abs(z)-3.47)<.621)
}
