import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
export const P={milk:0xfff4d9, cream:0xffe7b4, navy:0x172651, blue:0x1652bc, sky:0x55bcda, sea:0x13b6c6, leaf:0x448049, lime:0x98c542, pine:0x207665, orange:0xff5725, red:0xd33819, sun:0xffba26, oak:0xe4a262, teak:0xa95929, dark:0x422830, mint:0x66e3c3, butter:0xffdc8a, silver:0xb5c9da};
export const PI=Math.PI,TAU=2*PI;
const geometries=new Map(),paints=new Map();
const mono=new T.MeshLambertMaterial({vertexColors:true,side:T.FrontSide});
function cached(key,build){
  if(!geometries.has(key))geometries.set(key,build());
  return geometries.get(key);
}
function paint(color){
 if(color?.isMaterial)return color;
 if(!paints.has(color))paints.set(color,new T.MeshLambertMaterial({color}));
 return paints.get(color);
}
export function group(parent,pos=[0,0,0],yaw=0){
 const g=new T.Group();g.position.set(...pos);g.rotation.y=yaw;parent.add(g);return g;
}
function mesh(parent,geo,shade,pos,angles){
 const m=new T.Mesh(geo,paint(shade));m.position.set(...pos);
 if(angles)m.rotation.set(...angles);
 m.castShadow=m.receiveShadow=true;
 parent.add(m);return m;
}
export function box(p,col,size,pos,r=0,rot){
 const geo=r?cached('r'+size+','+r,()=>new RoundedBoxGeometry(...size,1,r)):cached('cube',()=>new T.BoxGeometry());
 const m=mesh(p,geo,col,pos,rot);if(!r)m.scale.set(...size);return m;
}
export function cyl(p,col,r,h,pos,rot,top=r,n=r<.016?10:r<.043?18:r<.088?24:32){
 const geometry=cached(['c',top/r,n].join(),()=>new T.CylinderGeometry(top/r,1,1,n));
 const m=mesh(p,geometry,col,pos,rot);m.scale.set(r,h,r);return m;
}
export function bead(p,col,size,pos,rot){
 const radius=Array.isArray(size)?Math.max(...size):size;
 const n=radius<.026?10:radius<.074?14:20;
 const m=mesh(p,cached('ball'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.65))),col,pos,rot);
 if(Array.isArray(size))m.scale.set(...size);else m.scale.setScalar(size);return m;
}
export function hoop(p,col,r,w,pos,rot){
 return mesh(p,cached('h'+[r,w],()=>new T.TorusGeometry(r,w,w<.005?5:8,r<.045?22:r<.124?32:52)),col,pos,rot);
}
export function bar(p,col,a,b,r){
 const delta=new T.Vector3(...b).sub(new T.Vector3(...a));
 const m=cyl(p,col,r,delta.length(),a,null,r,r<.011?6:10);
 m.position.addScaledVector(delta,.5);
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return m;
}
export function art(width,height,draw){
 const c=document.createElement('canvas');c.width=width;c.height=height;
 draw(c.getContext('2d'),width,height);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return map;
}
export function flat(p,map,size,pos,rot,lit=false){
 const options={map,side:T.DoubleSide};
 const mat=lit?new T.MeshLambertMaterial(options):new T.MeshBasicMaterial(options);
 const m=mesh(p,new T.PlaneGeometry(...size),mat,pos,rot);m.castShadow=false;m.receiveShadow=lit;return m;
}
export function sign(p,label,size,pos,ink='#fff9df',bg='#133578',rot){
 const h=180,w=Math.round(h*size[0]/size[1]);
 const map=art(w,h,ctx=>{
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  ctx.font='900 '+Math.min(h*.67,w/(label.length*.72))+'px "Arial","Microsoft YaHei",sans-serif';
  ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,w/2,h*.54,w*.91);
 });
 return flat(p,map,size,pos,rot);
}
let contact;
export function shade(p,pos,size,alpha=.45){
 if(!contact)contact=art(128,128,ctx=>{
   const g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#44190cff');g.addColorStop(.52,'#5428147d');g.addColorStop(1,'#56210a00');
   ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
 });
 const m=flat(p,contact,size,pos,[-PI/2,0,0]);
 m.material.transparent=true;m.material.depthWrite=false;m.material.opacity=alpha;
 return m;
}
// Bake constant geometry per moving assembly. Keeping textured faces separate preserves their UVs.
export function bake(root){
 root.updateWorldMatrix(true,true);
 const local=root.matrixWorld.clone().invert();
 const chunks=[],remove=[];
 root.traverse(m=>{
  if(!m.isMesh||!m.material.isMeshLambertMaterial||m.material.map||m.material.vertexColors||!m.castShadow)return;
  const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
  g.deleteAttribute('uv');g.applyMatrix4(new T.Matrix4().multiplyMatrices(local,m.matrixWorld));
  const c=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<c.length;i+=3)m.material.color.toArray(c,i);
  g.setAttribute('color',new T.BufferAttribute(c,3));
  chunks.push(g);remove.push(m);
 });
 if(!chunks.length)return root;
 remove.forEach(m=>m.removeFromParent());
 const batch=new T.Mesh(mergeGeometries(chunks),mono);batch.castShadow=batch.receiveShadow=true;root.add(batch);
 chunks.forEach(g=>g.dispose());return root;
}
export function photo(p,url,size,pos,tilt=0){
 const g=group(p,pos);g.rotation.z=tilt;
 const [w,h]=size;box(g,P.milk,[w+.052,h+.09,.018],[0,-.015,0],.007);
 const t=new T.TextureLoader().load(url);t.colorSpace=T.SRGBColorSpace;
 flat(g,t,size,[0,0,.011]);cyl(g,P.orange,.02,.03,[0,h*.5+.023,.023],[PI/2,0,0]);return g;
}
export function lamp(scene){
 const sky=new T.HemisphereLight(0xfff9eb,0xffddc7,1.95);scene.add(sky);
 const sun=new T.DirectionalLight(0xffecd1,2.15);sun.position.set(4,6,-4.2);scene.add(sun);
 sun.castShadow=true;
 sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:19});
 sun.shadow.normalBias=.009;sun.shadow.bias=-.00015;sun.shadow.radius=3;
 const fill=new T.DirectionalLight(0xd1ebff,1.1);fill.position.set(-3,3,5);scene.add(fill);return sun;
}
