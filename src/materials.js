import {T,art,flat,group,box,cyl,PI,TAU} from './primitives.js';
const tex=new Map(), mats=new Map(), loader=new T.TextureLoader();
export function loadPhotos(){
 return Promise.all([2,4,5,6,8,9].map(i=>{
  const t=photo(i);
  if(t.image?.complete)return Promise.resolve();
  return new Promise(resolve=>{
   let left=150;
   const poll=()=>{if(t.image?.complete||!--left)resolve();else setTimeout(poll,24)};
   poll();
  })
 }))
}
export function photo(i,cut){
 const key=i+':'+(cut||'');
 if(!tex.has(key)){
  let t;
  if(!cut){t=loader.load(i===8?window.CV.img:window.PICTURES[i===9?8:i]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;}
  else{t=photo(i).clone();let [x,y,w,h]=cut;t.repeat.set(w,h);t.offset.set(x,1-y-h);t.needsUpdate=true}
  tex.set(key,t);
 }
 return tex.get(key)
}
export function lit(color){if(!mats.has(color))mats.set(color,new T.MeshBasicMaterial({color}));return mats.get(color)}
// Procedural studio softboxes, sampled only by polished finishes.
let reflections;
function lighting(){
 if(reflections)return reflections;
 const canvases=Array.from({length:6},(_,i)=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),g=c.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'#25313e');g.addColorStop(.4,'#738497');g.addColorStop(.5,'#263140');g.addColorStop(1,'#121924');
  c.fillStyle=g;c.fillRect(0,0,128,128);
  if(i===2){c.fillStyle='#f7eddf';c.fillRect(22,10,17,109);c.fillRect(82,10,17,109)}
  else if(i!==3){
    c.fillStyle=i%2?'#ffda95':'#89cbff';c.fillRect(35,23,4,64);c.fillRect(42,23,2,64);
    c.fillStyle='#f4f9ff';c.fillRect(72,2,15,60);c.fillRect(90,2,17,60);c.fillRect(0,86,128,2)
  }
  return canvas
 });
 reflections=new T.CubeTexture(canvases);reflections.colorSpace=T.SRGBColorSpace;reflections.needsUpdate=true;return reflections
}
export function alloy(color,s=58,spec=0x777c88){
 const id=color+'-'+s+'-'+spec;if(!mats.has(id)){
  const p=new T.MeshPhongMaterial({color,shininess:s,specular:spec});
  if(s>=80||color===0xee9f27||color===0x596373||color===0xaf855e){
    p.envMap=lighting();p.combine=T.MultiplyOperation;p.reflectivity=color===0xee9f27?.69:.47;
    if(color===0x091827||color===0x596373){p.combine=T.MixOperation;p.reflectivity=.22}
  }
  mats.set(id,p)
 }
 return mats.get(id)
}
export function random(seed=10){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
export const shell=alloy(0x232831,60,0x414756), edge=alloy(0x596373),black=alloy(0x10131a,32,0x212433),gold=alloy(0xee9f27,64,0xffe2ac),ice=lit(0x73e7ff),white=lit(0xf8fcff),amber=lit(0xffb768),orange=alloy(0xff5b19,45,0x96632d);
export const upright=[PI/2,0,0],down=[-PI/2,0,0],across=[0,0,PI/2];
const radials=new Map();
export function glow(p,pos,size,hex='#55deff',a=.5,rot,add=true){
 if(!radials.has(hex))radials.set(hex,art(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);[0,.23,.51,1].forEach((t,i)=>g.addColorStop(t,hex+['ff','9a','3a','00'][i]));c.fillStyle=g;c.fillRect(0,0,128,128)}));
 const o=flat(p,radials.get(hex),size,pos,rot);
 Object.assign(o.material,{transparent:true,opacity:a,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});return o
}
export const ao=(p,x,y,z,w,h,a=.9)=>glow(p,[x,y,z],[w,h],'#01020a',a,down,false);
export function led(p,pos,w,col=ice,hex='#42caff',rotation){
 const g=group(p,pos);
 if(rotation)g.rotation.set(...rotation);
 box(g,black,[w+.025,.034,.034],[0,0,-.014]);box(g,col,[w,.013,.012],[0,0,.011]);
 glow(g,[0,0,.021],[w*1.4,.24],hex,.45);
}
export function point(p,col,pow,x,y,z,r){
 const o=new T.PointLight(col,pow,r,1.5);o.position.set(x,y,z);p.add(o);return o
}
export function pipe(p,points,r,material){
 const geo=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(i=>new T.Vector3(...i))),Math.min(points.length*(r<.005?4:7),r<.005?32:54),r,r<.005?5:7,false);
 const m=new T.Mesh(geo,material);p.add(m);return m
}
export function print(p,tex,w,h,x,y,z,rim=.025){
 const f=group(p,[x,y,z]);box(f,black,[w+rim*2,h+rim*2,.052],[0,0,0],.009);
 box(f,edge,[w+.007,h+.007,.02],[0,0,.021]);flat(f,tex,[w,h],[0,0,.033]);return f;
}
export function wood(floor=false){
 const w=1536,h=1024,r=random(14);
 const t=art(w,h,c=>{
   c.fillStyle='#241c1c';c.fillRect(0,0,w,h);
   for(let j=0;j<16;j++){
     const y=64*j;let x=-r()*460;
     while(x<w){
      const width=320+Math.floor(r()*400);
      c.fillStyle='hsl('+(floor?19:24)+', '+(floor?18:39)+'%,'+((floor?27:33)+r()*9)+'%)';c.fillRect(x,y,width-1,63);
      for(let k=0;k<145;k++){
       const yy=y+r()*62;
       c.fillStyle=r()<.5?'#ffc99c16':'#160a0933';c.fillRect(x+r()*(width-150),yy,r()*196,.2+r()*.9);
      }
      if(floor){c.fillStyle='#9a796477';c.fillRect(x,y,width,1)}
      x+=width;
     }
   }
   if(floor){
    const g=c.createRadialGradient(w*.51,h*.51,w*.16,w*.51,h*.51,w*.58);g.addColorStop(0,'#0c0e1600');g.addColorStop(1,'#01040ef2');c.fillStyle=g;c.fillRect(0,0,w,h);
   }
 });
 t.wrapS=t.wrapT=T.RepeatWrapping;
 if(!floor)t.repeat.set(.45,.18);
 return new T.MeshPhongMaterial({color:0xffffff,map:t,shininess:26,specular:0x353344,bumpMap:t,bumpScale:.002});
}
// Repeated components share draw calls per static assembly.
export function instance(root){
 root.updateWorldMatrix(true,true);
 const inv=root.matrixWorld.clone().invert(),batches=new Map();
 root.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.isInstancedMesh||(o.material.map&&!o.material.userData.repeated)||o.parent.userData.rotor||o.parent.userData.dynamic||o.parent.parent?.userData.dynamic)return;
  const id=o.geometry.id+'-'+o.material.id;
  if(!batches.has(id))batches.set(id,[]);batches.get(id).push(o)
 });
 for(const objects of batches.values()){
   if(objects.length<3)continue;
   const a=objects[0],b=new T.InstancedMesh(a.geometry,a.material,objects.length);
   objects.forEach((o,i)=>{b.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));o.removeFromParent()});
   b.castShadow=b.receiveShadow=true;b.computeBoundingSphere();root.add(b)
 }
}
