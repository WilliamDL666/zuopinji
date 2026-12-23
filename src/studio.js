import {palace,booth} from './showcase.js';
import {optimize} from './fast.js';
import {T,PI,TAU,box,cyl,hoop,art,group,flat} from './primitives.js';
import {photo,alloy,black,edge,shell,ice,amber,wood,lit,random,led,glow,down,point,instance} from './materials.js';
import {bay,deck} from './bay.js';
import {views,rear,free} from './navigation.js';
export {views,free};
import {station} from './station.js';
import {city} from './island.js';
import {travel,cabinet,memories} from './collection.js';

const V=a=>new T.Vector3(...a);
// Coordinates in metres. Viewpoints and clickable volumes are separate from the visible solids.
export const objects=[
 ['emperor',[-3.113,1.684,3.11],[.6,1.926,1.718],[-2.762,1.328,3.104]],
 ['interview',[3.113,1.684,3.46],[.6,1.926,1.718],[2.756,1.451,3.464]],
 ['city',[-1.369,.592,.314],[1.762,1.266,1.762],[-1.336,1.067,.351]],
 ['pc',[-.156,1.519,-2.483],[2.157,.916,.22],[-.176,1.614,-2.339]],
 ['pc',[-1.487,1.514,-2.359],[.637,1.04,.33],null],
 ['ai',[-2.115,1.07,-2.171],[.519,.454,.52],[-2.12,1.071,-2.01]],
 ['rig',[2.021,1.352,-2.361],[1.08,1.052,.912],[2.197,1.55,-2.021]],
 ['phones',[-1.043,1.109,-2.122],[.394,.535,.386],null],
 ['pc',[.053,.862,-2.14],[3.177,.234,.744],null],
 ['seat',[.765,.433,-.959],[.873,.842,.836],null],
 ['seat',[.938,1.121,-.728],[.562,.665,.501],null],
 ['glasses',[-1.52,.912,-1.955],[.407,.146,.258],null],
 ['album',[-3.237,1.981,.01],[.289,1.908,4.111],[-3.06,1.917,.026]],
 ['camera',[-3.028,.991,.006],[.527,.549,3.84],null],
 ['luna',[2.979,2.097,-1.343],[.317,.651,.503],[2.845,2.102,-1.324]],
 ['pilot',[2.926,2.039,-.481],[.682,1.437,1.213],[2.637,1.865,-.392]],
 ['ai',[2.92,1.011,-.623],[.698,.639,2.037],null],
 ['food',[2.898,1.308,1.282],[.753,1.181,.919],[2.592,1.42,1.209]],
 ['cv',[.389,1.801,2.897],[.765,.998,.237],[.401,1.834,2.74]],
 ['arg',[-.611,1.949,2.896],[1.127,1.372,.228],[-.633,1.989,2.732]],
 ['marvel',[-1.623,1.908,2.916],[.732,1.196,.186],[-1.701,1.906,2.746]],
 ['arg',[-1.057,.607,2.649],[.529,1.321,.611],null],
 ['marvel',[-1.498,.998,2.626],[.42,.561,.46],null],
 ['album',[-2.422,.444,2.641],[.573,.971,.455],null],
 ['camera',[-.021,.994,2.661],[.552,.453,.546],null],
 ['door',[1.739,2.715,2.921],[1.464,.355,.164],[1.743,2.47,2.739]],
 ['shutter',[-.548,.751,6.887],[.621,1.501,.663],[-.548,1.38,6.887]],
 ['light',[0,3.125,0],[6.2,.141,5.66],null],
 ['plant',[2.91,1.162,2.094],[.623,.759,.625],null],
 ['plant',[.555,1.061,2.721],[.471,.768,.477],null],
 ['ai',[-.541,.973,2.693],[.353,.183,.293],null],
 ['bay',[0,1.704,-3.022],[6.463,2.826,.048],null]
].map(([key,c,s,a])=>{
 if(c[2]>2.61&&c[2]<3){
   c[2]+=rear-3.02;if(a)a[2]+=rear-3.02
 }
 return {key,volume:new T.Box3().setFromCenterAndSize(V(c),V(s)),anchor:a?V(a):null}
});
function architecture(p){
 const r=random(22);
 box(p,wood(true),[6.88,.116,7.879],[0,-.058,.783]);
 const concrete=art(768,768,(c,w,h)=>{
  c.fillStyle='#4d4a4c';c.fillRect(0,0,w,h);
  for(let i=0;i<72000;i++){
   c.fillStyle=i%2?'#93979a30':'#02010e28';c.fillRect(r()*w,r()*h,r()*2+1,r()*2+1)
  }
  for(let i=0;i<6;i++){c.fillStyle='#100e16';c.fillRect(i*w/6,0,1.4,h)}
  const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#0b0b17a1');grad.addColorStop(.28,'#3c323200');grad.addColorStop(.77,'#0b0b171f');grad.addColorStop(1,'#0b0b17d0');c.fillStyle=grad;c.fillRect(0,0,w,h)
 });
 concrete.wrapS=T.RepeatWrapping;
 const wall=new T.MeshPhongMaterial({map:concrete,specular:0x232127,shininess:11});
 for(let s of [-1,1]){
  box(p,wall,[.105,3.21,7.812],[s*3.44,1.599,.793]);box(p,black,[.055,.122,7.732],[s*3.354,.061,.813]);
  for(let z of [-2.934,4.635])box(p,shell,[.112,3.19,.115],[s*3.342,1.588,z],.015)
 }
 for(const [left,right] of [[-3.429,.984],[2.493,3.429]]){
  box(p,wall,[right-left,3.206,.124],[(left+right)/2,1.598,rear+.092]);
  box(p,black,[right-left,.07,.04],[(left+right)/2,.043,rear]);
 }
 box(p,wall,[1.539,.754,.124],[1.74,2.827,rear+.092]);
 const punched=art(128,128,(c,w,h)=>{
  c.fillStyle='#393942';c.fillRect(0,0,w,h);c.fillStyle='#15151f';
  for(let x=0;x<6;x++)for(let y=0;y<6;y++){c.beginPath();c.arc((x+.5)*128/6,(y+.5)*128/6,5,0,TAU);c.fill()}
 });
 punched.wrapS=punched.wrapT=T.RepeatWrapping;punched.repeat.set(41,38);
 box(p,new T.MeshLambertMaterial({map:punched}),[6.88,.1,7.874],[0,3.23,.804]);
 for(let s of [-1,1]){
  box(p,shell,[.184,.117,7.704],[s*3.292,3.11,.82]);
  box(p,shell,[6.722,.128,.213],[0,3.105,s<0?-2.94:4.579]);
  for(let k=0;k<2;k++){
   const x=s*(1.627+k*.137);
   box(p,black,[.091,.044,7.321],[x,3.149,.818],.007);
   box(p,ice,[.024,.018,7.291],[x,3.122,.818],.006);
   glow(p,[x,3.107,0],[.291,7.92],'#50c9ff',.464,[PI/2,0,0])
  }
  for(let z of [-2.55,-.85,.85,2.55,4.22]){
   cyl(p,shell,.083,.133,[s*2.644,3.109,z]);cyl(p,amber,.061,.016,[s*2.644,3.039,z]);glow(p,[s*2.644,3.024,z],[.569,.569],'#ffb158',.677,[PI/2,0,0])
  }
 }
 const rain=art(1024,512,(c,w,h)=>{
  for(let i=0;i<6162;i++){
   const x=r()*w,y=r()*h,s=.24+r()*.958;
   c.fillStyle='#16315395';c.beginPath();c.ellipse(x,y,s,s*(1+r()*2),0,0,TAU);c.fill();
   c.fillStyle='#9cd7ffa6';c.fillRect(x,y+.36,s*.8,.86);
  }
 });
 rain.wrapS=T.RepeatWrapping;rain.repeat.x=2;
 const glass=flat(p,rain,[6.696,2.772],[0,1.666,-3.028]);glass.material.transparent=true;glass.material.depthWrite=false;
 for(let x of [-3.335,-2.627,-1.316,1.291,2.633,3.335])box(p,shell,[.062,3.174,.094],[x,1.599,-2.986],.01);
 box(p,black,[6.76,.441,.134],[0,.219,-2.983]);box(p,edge,[6.732,.063,.215],[0,.446,-2.963],.01);
 glow(p,[0,.006,-1.797],[6.779,3.239],'#2479c0',.444,down);
 for(let x of [-2,1.825])glow(p,[x,.007,-.484],[.884,4.513],'#5badff',.158,down);
 const carpet=art(768,768,(c,w,h)=>{
  c.fillStyle='#28272e';c.fillRect(0,0,w,h);c.lineWidth=1.7;
  for(let i=0;i<184;i++){
   c.strokeStyle=i%5?'#14151d':'#595152';c.beginPath();c.arc(384,384,2.081*i,0,TAU);c.stroke()
  }
  for(let j=0;j<42031;j++){c.fillStyle='#bdafa423';c.fillRect(r()*w,r()*h,2,2)}
 });
 const rug=new T.Mesh(new T.CircleGeometry(1.213,95),new T.MeshLambertMaterial({map:carpet}));
 rug.position.set(.915,.013,.902);rug.rotation.x=-PI/2;p.add(rug);hoop(p,shell,1.213,.009,[.915,.012,.902],down);
}
export function studio(fast=true){
 const scene=new T.Scene(),p=group(scene);scene.background=new T.Color(0x112541);
 function area(name,build){const g=group(scene);g.name=name;const anim=build(g);instance(g);return anim}
 p.name='Interior';architecture(p);const {fans,select}=area('Desk',station);area('Gallery',travel);area('Memory',memories);area('Arcade',cabinet);area('Seaside',deck);area('Court',palace);area('Practice',booth);
 const cityBase=group(scene,[-1.369,.814,.314]);cityBase.scale.setScalar(.855);
 cityBase.name="Miniature";const map=city(cityBase,[0,0,0]);
 glow(p,[-1.369,.021,.314],[2.282,2.285],'#168bd8',.34,down);
 instance(p);
 const coast=bay(scene);
 const sky=new T.HemisphereLight(0xddebff,0xb19795,1.114);
 const moon=new T.DirectionalLight(0x80baff,1.576);moon.position.set(.3,2,-4);
 const sun=new T.DirectionalLight(0xffddc8,1.452);sun.position.set(-2,3,1.5);
 scene.add(sky,moon,sun);
 point(p,0xe9d5cc,2.391,-.355,2.824,.345,4.04);
 const accent=new T.SpotLight(0xffdab4,13.1,7,1.22,.697,1.679);
 accent.position.set(.28,3.023,-.337);accent.target.position.set(-.87,0,.371);scene.add(accent,accent.target);
 accent.castShadow=true;accent.shadow.mapSize.set(1536,1536);accent.shadow.bias=-.00038;accent.shadow.normalBias=.009;accent.shadow.radius=4;
 accent.shadow.autoUpdate=false;accent.shadow.needsUpdate=true;
 const cull=fast?optimize(scene):null;
 return {scene,map,select,update(t,cam){if(cam)cull?.(cam);map.update(t);coast(t);if(fans)for(let f of fans)f.rotation.z=t*2.35}};

}
