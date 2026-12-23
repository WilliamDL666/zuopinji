import {T,P,group,box,cyl,bead,bar,hoop,shade,bake,PI,TAU,lamp,sign} from './primitives.js';
function part(g,i){
 if(i===0){
  for(let k=0;k<10;k++)bead(g,k%2?P.lime:0x67b541,[.147,.057,.149],[.316*Math.sin(k*TAU/10),0,.316*Math.cos(k*TAU/10)]);
  cyl(g,P.leaf,.33,.079,[0,0,0]);
 }else if(i===1){
  box(g,P.sun,[.722,.083,.712],[0,0,0],.034,[0,.39,0]);
  for(const a of [-.207,.137])cyl(g,P.butter,.077,.087,[a,0,a]);
 }else{
  cyl(g,P.red,.413,.104,[0,0,0],null,.419,48);
  cyl(g,P.orange,.368,.112,[0,0,0]);
  for(let j=0;j<8;j++)bead(g,P.cream,[.018,.009,.044],[.264*Math.sin(j*PI/4),.059,.264*Math.cos(j*PI/4)],[0,j*PI/4,0]);
 }
}
export function burger(p,pos,scale){
 const bun=group(p,pos);bun.scale.setScalar(scale);
 box(bun,0xf8a138,[.8,.141,.8],[0,.091,0],.065);
 cyl(bun,0xef932a,.437,.103,[0,.102,0]);
 cyl(bun,P.teak,.431,.129,[0,.237,0]);
 for(let i=0;i<3;i++)part(group(bun,[0,[.17,.321,.402][i],0]),i);
 bead(bun,0xfaa331,[.456,.243,.458],[0,.491,0]);
 for(let i=0;i<19;i++){
  const a=i*2.4,r=Math.sqrt(i/19)*.419;
  bead(bun,P.cream,[.012,.013,.026],[r*Math.sin(a),.49+.245*Math.sqrt(1-(r/.456)**2),r*Math.cos(a)],[0,a,0]);
 }
 return bun;
}
export function makeSnack(){
 const scene=new T.Scene();scene.background=new T.Color(0xffccc1);lamp(scene);
 const base=group(scene);
 for(let i=-9;i<=9;i++)for(let j=-4;j<=9;j++)box(base,(i+j)%2?0xffb090:P.milk,[.991,.112,.997],[i,-.062,j]);
 box(base,0xff8956,[22,12,.109],[0,5.68,-3.68]);
 for(let i=-15;i<=15;i++)box(base,i%2?P.orange:P.cream,[.612,.425,.717],[i*.61,3.589,-3.367],.077);
 const signboard=group(scene);
 box(signboard,P.navy,[5.311,.789,.154],[0,2.842,-3.536],.067);
 sign(signboard,'SNACK    POP !',[4.753,.633],[0,2.841,-3.44],'#ffe095','#152a55');
 for(let k=-9;k<=9;k++)for(let side of [-1,1])bead(base,0xffad69,[.07,.07,.037],[side*(.44+k*.77),.46+((k+9)%4)*.49,-3.606]);
 for(const s of [-1,1]){
  const g=group(base,[s*3.15,0,-2.839]);
  cyl(g,P.orange,.349,1.395,[0,.697,0],null,.485);
  cyl(g,P.cream,.491,.133,[0,1.358,0]);
  for(let j=-2;j<=2;j++)box(g,P.sun,[.154,1.178,.172],[j*.162,1.673+j%2*.116,.092*j],.032,[0,0,-j*.109]);
 }
 const items=[];
 for(let i=0;i<3;i++){
  const x=(i-1)*1.489,z=i===1?-.779:-1.22;
  cyl(base,P.blue,.521,.402,[x,.204,z],null,.497,48);
  cyl(base,P.cream,.534,.094,[x,.448,z]);
  cyl(base,P.orange,.483,.044,[x,.492,z]);
  sign(base,'0'+(i+1),[.308,.212],[x,.22,z+.521]);
  shade(base,[x,.004,z],[1.856,1.676]);
  const piece=group(scene,[x,1.197,z]);
  part(piece,i);piece.scale.setScalar(1.234);
  items.push(bake(piece));
 }
 bake(base);
 const finished=burger(scene,[0,.509,-.779],1.783);bake(finished);finished.visible=false;
 return {scene,items,finished,signboard};
}
