import {T} from './primitives.js';
import {ice} from './materials.js';
// Batch by finish and physical assembly. Preserve normal transforms for scaled pieces.
// The accent LEDs keep a live material so a palette change never rebuilds geometry.
const white=new T.Color(0xffffff);
function family(m){
 if(m===ice)return 'ice';
 if(m.isMeshBasicMaterial)return 'lit';
 if(m.isMeshLambertMaterial)return 'matte';
 if(m.envMap)return 'polish'+m.id;
 if(m.shininess<38)return 'soft';
 return m.specular.r>.42?'brass':'satin'
}
function flatten(objects,root){
 const inv=root.matrixWorld.clone().invert();
 const first=objects[0],m=first.material;
 let n=0,k=0;
 for(const a of objects){
  const count=a.isInstancedMesh?a.count:1,g=a.geometry;
  n+=g.attributes.position.count*count;k+=(g.index?.count||g.attributes.position.count)*count
 }
 const xyz=new Float32Array(n*3),normal=new Float32Array(n*3),color=new Float32Array(n*3);
 const idx=n>65535?new Uint32Array(k):new Uint16Array(k);
 const mat=new T.Matrix4(),temp=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3();
 let offset=0,j=0;
 for(const a of objects){
  const g=a.geometry,p=g.attributes.position,norm=g.attributes.normal,c=a.material.color;
  for(let i=0;i<(a.isInstancedMesh?a.count:1);i++){
   mat.multiplyMatrices(inv,a.matrixWorld);if(a.isInstancedMesh){a.getMatrixAt(i,temp);mat.multiply(temp)}
   nm.getNormalMatrix(mat);
   for(let b=0;b<p.count;b++){
    const q=3*(offset+b);
    v.fromBufferAttribute(p,b).applyMatrix4(mat).toArray(xyz,q);
    v.fromBufferAttribute(norm,b).applyNormalMatrix(nm).toArray(normal,q);
    c.toArray(color,q)
   }
   if(g.index){for(const h of g.index.array)idx[j++]=offset+h}
   else{for(let h=0;h<p.count;h++)idx[j++]=offset+h}
   offset+=p.count
  }
  a.removeFromParent()
 }
 const geo=new T.BufferGeometry();
 for(const [key,val] of [['position',xyz],['normal',normal],['color',color]])geo.setAttribute(key,new T.BufferAttribute(val,3));
 geo.setIndex(new T.BufferAttribute(idx,1));geo.computeBoundingSphere();
 const finish=m===ice?m:m.clone();
 if(finish!==ice){finish.color.copy(white);finish.vertexColors=true}
 const batch=new T.Mesh(geo,finish);batch.castShadow=objects.some(a=>a.castShadow);batch.receiveShadow=objects.some(a=>a.receiveShadow);
 batch.name=root.name+' / '+family(m);root.add(batch)
}
function batch(root){
 const groups=new Map();
 function collect(o){
  if(o!==root&&(o.userData.dynamic||o.userData.rotor)){batch(o);return}
  if(!o.isMesh){for(const child of o.children)collect(child);return}
  const m=o.material;
  if(!m.color||m.transparent||m.map||m.vertexColors||m.side!==T.FrontSide||m.emissive?.getHex()||!o.geometry.attributes.normal||o.isInstancedMesh&&o.count>50)return;
  const name=family(m);
  if(!groups.has(name))groups.set(name,[]);
  groups.get(name).push(o);
 }
 collect(root);
 for(const objects of groups.values())if(objects.length>1)flatten(objects,root)
}
export function optimize(scene){
 scene.updateMatrixWorld(true);
 const moving=o=>o.userData.dynamic||o.userData.rotor||o.name.startsWith('Ferry ');
 for(const g of scene.children)if(g.isGroup)batch(g);
 const statics=[],dynamic=[];
 scene.updateMatrixWorld(true);
 const visit=(o,moves)=>{
   moves=moves||moving(o);
   if(o.isMesh&&!moves){
     if(o.isInstancedMesh){o.computeBoundingBox()}else if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
     const box=(o.isInstancedMesh?o.boundingBox:o.geometry.boundingBox).clone().applyMatrix4(o.matrixWorld);
     statics.push([o,box]);o.frustumCulled=false;
   }
   if(moving(o))dynamic.push(o);
   if(!moves&&o!==scene&& !o.isLight){o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false}
   for(const child of o.children)visit(child,moves)
 };
 visit(scene,false);
 const planes=new T.Frustum(),mat=new T.Matrix4();
 let first=true;
 return cam=>{
  // The one-time shadow map needs the full set of casters.
  if(first){first=false;return}
  cam.updateMatrixWorld();planes.setFromProjectionMatrix(mat.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  for(const [mesh,box] of statics)mesh.visible=planes.intersectsBox(box);
 }
}
