import {palace,booth} from './showcase.js';

import {T,group,cyl,hoop,PI} from './primitives.js';
import {instance,point,ao,edge,down,ice,black} from './materials.js';
import {mascot,jersey,comic} from './exhibits.js';
import {machine,cameraProp} from './station.js';
import {arcade,trophy} from './collection.js';
import {city} from './island.js';
function exhibit(model,create){
 create(model);const mounted=model.children[0];
 mounted.position.set(0,0,0);mounted.rotation.set(0,0,0)
}
export const items={
 emperor:['四季朝议 · 宫殿模型',p=>exhibit(p,palace)],
 interview:['面试辅助器 · 练习台',p=>exhibit(p,booth)],
 pilot:['旅行机器人 XL 10',p=>mascot(p)],rig:['水冷主机',p=>machine(group(p,[-2.03,-.021,.04]))],
 marvel:['银河主题漫画',p=>comic(p,[0,0,0])],
 camera:['旅行相机',p=>cameraProp(p,[0,0,0])],
 food:['汉堡街机',p=>arcade(p,[0,0,0])],
 arg:['阿根廷 10 号球衣',p=>jersey(p,[0,0,0])],
 cup:['吉祥金杯',p=>trophy(p,0)],
 city:['厦门玩具城市',p=>city(p,[0,0,0],true)]
};
const built=new Map();
let current,zoom=1,yaw=0,pitch=0;
export function prepareItem(id){
 if(!built.has(id)){
  const scene=new T.Scene(),model=group(scene);scene.background=new T.Color(0x0c1625);
  const animate=items[id][1](model);
  model.updateWorldMatrix(true,true);
  const b=new T.Box3();
  model.traverse(o=>{
   if(!o.isMesh||o.material.transparent)return;
   if(o.isInstancedMesh){o.computeBoundingBox();b.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld));return}
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))
  });
  const size=b.getSize(new T.Vector3()),mid=b.getCenter(new T.Vector3()),factor=1.59/Math.max(size.x,size.y,size.z);
  model.scale.setScalar(factor);model.position.copy(mid).multiplyScalar(-factor);instance(model);
  const base=group(scene,[0,b.min.y*factor+model.position.y-.019,0]);
  cyl(base,black,1.082,.047,[0,-.026,0],null,1.041,96);
  hoop(base,ice,1.023,.0034,[0,-.002,0],down);ao(base,0,.001,0,1.86,1.38);
  scene.add(new T.HemisphereLight(0xebefff,0xb1a698,1.476));
  point(scene,0x83eaff,6.09,1.437,1.425,-.884,4);point(scene,0xffbf7f,5.95,-1.464,.849,.892,5);
  const soft=new T.DirectionalLight(0xffeedb,1.253);soft.position.set(2,2,4);scene.add(soft);
  built.set(id,{scene,animate})
 }
 current=built.get(id);yaw=id==='pilot'?.09:id==='rig'?.24:-.27;pitch=id==='city'?.71:.189;zoom=1;
}
export function orbit(dx,dy){yaw-=dx*.008;pitch=T.MathUtils.clamp(pitch+dy*.007,-.092,1.469)}
export function dolly(factor){zoom=T.MathUtils.clamp(zoom*factor,.54,1.81)}
export function drawItem(renderer,cam,t){
 if(!current)return;const dist=(cam.aspect<.84?2.125/cam.aspect:2.82)*zoom,co=Math.cos(pitch);
 cam.fov=46;cam.position.set(Math.sin(yaw)*co*dist,Math.sin(pitch)*dist,Math.cos(yaw)*co*dist);
 cam.lookAt(0,0,0);cam.updateProjectionMatrix();
 if(Array.isArray(current.animate))current.animate.forEach(f=>f.rotation.z=t*2.25);
 else if(current.animate?.update)current.animate.update(t);
 renderer.render(current.scene,cam)
}
