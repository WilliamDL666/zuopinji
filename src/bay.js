
import {T,PI,TAU,group,box,cyl,bar,bead,hoop,art,flat,sign} from './primitives.js';
import {random,instance,lit,ice,amber,white,black,shell,alloy,edge,down,upright,pipe,glow,ao,wood,point} from './materials.js';
import {plant} from './collection.js';
import {cameraProp} from './station.js';
import {rear} from './navigation.js';
const seaLevel=-1.245;
const mainSky=()=>{
 const rand=random(411);
 return art(2048,1024,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  for(const [f,t] of [[0,'#020717'],[.35,'#0b2759'],[.427,'#134995'],[.464,'#426dbc'],[.489,'#a983a2'],[.505,'#fc8660'],[.523,'#33436a'],[1,'#05162c']])g.addColorStop(f,t);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<1850;i++){
   c.fillStyle='rgba(200,232,255,'+rand()*.71+')';let r=rand()*.98;
   c.fillRect(rand()*w,rand()*424,r,r)
  }
  for(let i=0;i<600;i++){
   const x=rand()*w,y=rand()*167+328;
   c.fillStyle=rand()<.7?'#01163918':'#8ab7ef0d';
   c.beginPath();c.ellipse(x,y,rand()*130,rand()*(500-y)*.074,0,0,TAU);c.fill()
  }
  for(let j=0;j<5;j++){
   c.fillStyle=['#525680','#364e7c','#303d64','#1e3558','#162e50'][j];
   c.beginPath();c.moveTo(0,585);
   for(let i=0;i<=w;i+=2)c.lineTo(i,492+6*j+6*Math.sin(i/55+j)+2*Math.cos(i/12+j)+rand()*2.6);
   c.lineTo(w,585);c.fill()
  }
 })
};
function windows(seed){
 const rnd=random(seed);
 const tex=art(256,512,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#284979');grad.addColorStop(.45,'#122951');grad.addColorStop(1,'#081a35');
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(let j=0;j<44;j++){
   const chance=rnd()*.92;
   c.fillStyle='#122340';c.fillRect(0,j*11.63+9,w,3);
   for(let k=0;k<16;k++){
    const v=rnd();
    c.fillStyle=v<chance*.4?(rnd()<.46?'#ffe6b3':'#fcad5e'):v<chance*.78?(rnd()<.36?'#bfeaff':'#6084aa'):rnd()<.5?'#122747':'#244171';
    c.fillRect(k*16+1,j*11.63+1,13,7);
    c.fillStyle='#c6daff2c';c.fillRect(k*16,j*11.63,1,12)
   }
  }
  c.fillStyle='#ffc983';c.fillRect(0,0,w,2);c.fillRect(0,h-5,w,3)
 });const m=new T.MeshBasicMaterial({map:tex});m.userData.repeated=true;return m
}
export function sail(p,x,z,scale,facade){
 const tower=group(p,[x,0,z],-.14);tower.scale.setScalar(scale);
 const rings=23,n=20,points=[],uv=[],idx=[],left=[],right=[];
 for(let j=0;j<=rings;j++){
  const t=j/rings,r=.154*Math.sqrt(1.002-t*t)*(.94+t*.268);
  const cx=.009+.1*t*t;
  left.push([cx-r,t,0]);right.push([cx+r*.94,t,0]);
  for(let i=0;i<=n;i++){
   let a=i*TAU/n;
   points.push(cx+Math.cos(a)*r,t,Math.sin(a)*r*.56);
   uv.push(i/n,j/rings);
   if(i<n&&j<rings){const k=j*(n+1)+i;idx.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const building=new T.Mesh(geo,facade);tower.add(building);
 for(const side of [left,right])pipe(tower,side,.0036,lit(0xffc18a));
 for(let v of [-1,1])pipe(tower,left.map(([x,y],k)=>[x+(right[k][0]-x)*(.18+y*.7),y,(right[k][0]-x)*v*.264]),.0028,lit(0xffbd70));
 cyl(tower,lit(0xf3b47b),.176,.012,[0,.014,0],null,.17,44);
 cyl(tower,lit(0x273854),.17,.017,[0,.023,0],null,.168,44)
}
function bridge(p){
 const g=group(p,[0,0,0]),rail=lit(0xffc576),red=lit(0xff8252),night=lit(0x142845);
 const path=(t,dy=0,offset=0)=>[-26+52*t,1.08+.13*Math.sin(t*PI)+dy,17.5+1.34*Math.sin(5*t)+offset];
 for(let k of [-.18,.18]){pipe(g,Array.from({length:90},(_,i)=>path(i/89,.059,k)),.022,rail);pipe(g,Array.from({length:90},(_,i)=>path(i/89,-.114,k)),.025,red)}
 for(let i=0;i<78;i++){
  const a=path(i/78),b=path((i+1)/78);
  box(g,night,[.681,.111,.4],[(a[0]+b[0])/2,a[1],(a[2]+b[2])/2],0,[0,-Math.atan2(b[2]-a[2],.672),0]);
  if(i%4===0){cyl(g,night,.104,a[1],[a[0],a[1]/2,a[2]],null,.104,10);bar(g,rail,a,[a[0],a[1]+.19,a[2]],.009)}
 }
 for(let span=0;span<4;span++){
   const pts=[];for(let i=0;i<=28;i++){
     const t=span/4+i/112,y=1.33*Math.sin(PI*i/28),v=path(t,y,-.187);
     pts.push(v);if(i%2===1)bar(g,rail,path(t,0,-.187),v,.0095)
   }
   pipe(g,pts,.027,rail)
 }
}
function ocean(){
 const r=random(210),g=art(1536,1536,(c,w,h)=>{
  c.fillStyle='#0c2345';c.fillRect(0,0,w,h);
  for(let j=0;j<110000;j++){
   c.fillStyle=r()<.51?'#0316347d':'#3c699c45';c.fillRect(r()*w,r()*h,2+r()*16,.4+r()*1.4)
  }
  for(let i=0;i<112;i++){
   const x=r()*w,y=r()*h,col=r()>.48?'#ffad57':'#7cddff',width=r()*12+1;
   for(let k=0;k<55;k++){
    c.globalAlpha=r()**3*.69;c.fillStyle=col;
    c.fillRect(x+(r()-.5)*width,y+r()*124,width*r(),r()*1.7)
   }
  }
  c.globalAlpha=1;
 });g.wrapS=g.wrapT=T.RepeatWrapping;g.repeat.set(2,2);return g
}
export function bay(scene){
 const base=group(scene,[0,seaLevel,0]);base.name='Xiamen Bay';
 const skyDome=new T.SphereGeometry(92,64,32);
 const idx=skyDome.index.array;
 for(let i=0;i<idx.length;i+=3){const t=idx[i+1];idx[i+1]=idx[i+2];idx[i+2]=t}
 const sky=new T.Mesh(skyDome,new T.MeshBasicMaterial({map:mainSky(),side:T.FrontSide,depthWrite:false}));
 sky.name='Night sky';sky.renderOrder=90;scene.add(sky);
 const water=flat(base,ocean(),[133,133],[0,0,0],down);
 const rng=random(322),mats=[windows(413),windows(204),windows(140),windows(435),windows(924)];
 for(let i=0;i<228;i++){
   const a=TAU*(i+.36*rng())/228,r=31.3+rng()*10.5;
   const x=Math.cos(a)*r,z=Math.sin(a)*r,h=rng()**2*4.73+1.56,b=.86+1.51*rng();
   const m=group(base,[x,0,z],.3+rng()*.4);
   const building=box(m,mats[i%5],[b,h,b*.93],[0,h/2,0]);
   building.castShadow=false;
   box(m,lit(0x152c51),[b*.75,.17,b*.72],[0,h,0]);
   if(i%4===0)cyl(m,lit(0xff6f5b),.028,.11,[0,h+.139,0],null,.028,6)
 }
 for(const side of [-1,1]){
  const g=group(scene,[0,seaLevel,0],side<0?0:PI);
  const pos=side<0?-10.44:-7.1;
  sail(g,pos,22.1,8.98,mats[0]);sail(g,pos+3.272,22.443,8.01,mats[1]);
  for(let i=0;i<29;i++){
   const h=.17+rng()*.36;
   box(g,lit(0x172442),[1.04,h,.68],[-14+i,h/2,21.166]);
   box(g,lit(0xffaf60),[1.04,.037,.699],[-14+i,h,21.166])
  }
  bridge(g);instance(g);
 }
 const boats=[];
 for(let j=0;j<5;j++){
   const boat=group(scene,[2,seaLevel,10]);boat.name='Ferry '+j;
   box(boat,lit(0x11213e),[1.05,.134,.358],[0,.062,0],.047);
   box(boat,lit(0xffb257),[.876,.119,.29],[0,.157,0],.021);
   for(let i=-4;i<=4;i++)box(boat,black,[.022,.135,.304],[i*.091,.168,0]);
   box(boat,lit(0xffeed6),[.88,.037,.347],[0,.232,0],.012);box(boat,lit(0x5d8fbc),[.252,.094,.256],[.189,.293,0]);
   glow(boat,[0,.013,0],[1.076,2.491],'#ffb763',.71,down);instance(boat);boats.push(boat)
 }
 instance(base);
 return t=>{
  water.material.map.offset.y=t*.00147;
  boats.forEach((b,i)=>{
   b.position.x=18*Math.sin(.012*t+i*9.234);b.position.z=(i%2===0?-1:1)*(8.45+i*1.39);
   b.position.y=seaLevel+.017*Math.sin(t*2.04+i)
  })
 }
}
export function deck(p){
 const g=group(p,[0,0,rear]);g.name='Sea terrace';
 const t=wood(true),tile=alloy(0x383638,46,0x444449),bronze=alloy(0xab8153);
 box(g,tile,[6.83,.193,3.218],[0,-.105,1.514]);
 for(let j=0;j<26;j++)box(g,t,[6.741,.034,.114],[0,-.014,.077+j*.12],.006);
 for(let j=0;j<=12;j++){
  const x=-3.348+j*.558;
  cyl(g,edge,.019,.964,[x,.481,3.117]);
  if(j%3===0){
   cyl(g,black,.064,.089,[x,.047,3.117]);
   cyl(g,amber,.033,.107,[x,.891,3.117])
  }
 }
 for(const s of [-1,1]){
  bar(g,edge,[s*3.342,.953,.008],[s*3.342,.953,3.138],.033);
  for(let k=1;k<=4;k++)cyl(g,edge,.019,.953,[s*3.348,.48,.62*k]);
  for(let j=0;j<4;j++)bar(g,edge,[s*3.342,.17+j*.193,.008],[s*3.342,.17+j*.193,3.14],.006)
 }
 bar(g,edge,[-3.369,.963,3.115],[3.369,.963,3.115],.029);
 bar(g,amber,[-3.363,.925,3.115],[3.363,.925,3.115],.006);
 for(let k=0;k<4;k++)bar(g,edge,[-3.35,.17+.193*k,3.119],[3.35,.17+.193*k,3.119],.006);
 const camera=group(g,[-.548,.01,2.207],PI+.262);
 for(let i=0;i<3;i++){
  const leg=group(camera,[0,0,0],TAU*i/3);
  bar(leg,shell,[0,1.08,0],[.294,.018,0],.024);
  bar(leg,bronze,[.141,.558,0],[.162,.48,0],.029);bar(leg,edge,[0,.521,0],[.18,.421,0],.009)
 }
 cyl(camera,shell,.044,.626,[0,.846,0]);cyl(camera,edge,.073,.087,[0,1.16,0]);cameraProp(camera,[0,1.214,0],1.083);
 ao(camera,0,.003,0,1.181,.857);
 for(let s of [-1,1]){plant(g,[s*2.969,0,s<0?.875:2.52],1.74);glow(g,[s*2.96,.014,s<0?.875:2.52],[1.231,1.386],'#ffaa54',.29,down)}
 const bench=group(g,[-2.181,0,1.107],PI/2-.3);
 for(let k of [-.466,.466])box(bench,black,[.087,.45,.473],[k,.225,0],.018);
 for(let k=-2;k<=2;k++)box(bench,bronze,[1.367,.056,.113],[0,.473,k*.118],.012);
 for(let k of [-1,1])box(bench,shell,[.626,.073,.559],[k*.313,.536,0],.03);
 ao(bench,0,.01,0,2.682,1.868);
 point(g,0xffac65,1.4,1.714,2.247,.577,3.2);
}
