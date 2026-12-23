
import {T,PI} from './primitives.js';
import {views,advance,route,free,nearby} from './navigation.js';
const clip=T.MathUtils.clamp;
const heldCodes={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyD:'d',ArrowRight:'d',KeyS:'s',ArrowDown:'s',KeyJ:'j',KeyL:'l',KeyI:'i',KeyK:'k',ShiftLeft:'fast',ShiftRight:'fast'};
export function motion(cam,app,buttons,available,onArrive){
 const held=new Map(),padKeys=Array.from(buttons.querySelectorAll('[data-step]'));
 let trip=null,phase=0,step=0,eye=1.595,last=performance.now();
 const report=()=>app.dataset.position=cam.position.toArray().map(n=>n.toFixed(4)).join(',');
 let lateral=0,longitudinal=0,spin=0,tilt=0;
 const values=new Set();
 // Integrate the damped velocity analytically so a short tap works between frames.
 function keyStep(now){
  const dt=Math.max(0,Math.min(.145,(now-last)/1000));
  last=Math.max(last,now);if(!dt)return;
  const v=k=>+values.has(k),x=v('d')-v('a'),z=v('s')-v('w');
  if(!x&&!z&&!lateral&&!longitudinal)return;
  const k=x||z?14:24,f=1-Math.exp(-k*dt),speed=(v('fast')?3.49:2.075)/Math.max(1,Math.hypot(x,z));
  const tx=x*speed,tz=z*speed;
  const dx=tx*dt+(lateral-tx)*f/k,dz=tz*dt+(longitudinal-tz)*f/k;
  lateral+=(tx-lateral)*f;longitudinal+=(tz-longitudinal)*f;
  if(!x&&!z&&Math.abs(lateral)+Math.abs(longitudinal)<.006)lateral=longitudinal=0;
  const a=cam.rotation.y;
  advance(cam.position,Math.cos(a)*dx+Math.sin(a)*dz,Math.cos(a)*dz-Math.sin(a)*dx);report();
 }
 function cancel(){trip=null;app.removeAttribute('data-walking')}
 function sync(){
  values.clear();for(const k of held.values())values.add(k);
  for(const b of padKeys)b.classList.toggle('lit',values.has(b.dataset.step))
 }
 function reset(){
  cancel();held.clear();sync();last=performance.now();lateral=longitudinal=spin=tilt=step=0;eye=cam.position.y||1.595;
 }
 // Integrate at input boundaries too. A down/up pair can occur entirely between two slow frames.
 function press(id,key){
  cancel();const now=performance.now();keyStep(now);
  held.set(id,key);sync()
 }
 function release(id){if(!held.has(id))return;keyStep(performance.now());held.delete(id);sync()}
 function setKey(e,down){
  const k=heldCodes[e.code]||({'w':'w','s':'s','a':'a','d':'d','arrowup':'w','arrowdown':'s','arrowleft':'a','arrowright':'d'})[e.key.toLowerCase()];
  if(!k)return false;
  const id=e.code||e.key;
  if(down){if(!held.has(id))press(id,k)}else release(id);
  return true
 }
 for(const b of padKeys){
  b.addEventListener('pointerdown',e=>{
   if(!available())return;
   e.preventDefault();b.setPointerCapture(e.pointerId);press(e.pointerId,b.dataset.step)
  });
  for(const ev of ['lostpointercapture','pointerup','pointercancel'])b.addEventListener(ev,e=>release(e.pointerId));
  b.onclick=e=>{if(e.detail===0&&available()&&!held.size){press('nav',b.dataset.step);setTimeout(()=>release('nav'),165)}}
 }
 function travel(x,z,aim,index=0,height=1.595){
  const path=route(cam.position,{x,z});if(!path.length)return false;
  reset();trip={path,aim,eye:height,index,velocity:0};app.dataset.walking='1';return true
 }
 function waypoint(i){
   const [p,target]=views[i];return travel(p[0],p[2],target,i,p[1])
 }
 function inView(dt,destination,easing){
  const v=new T.Vector3(...destination).sub(cam.position);
  const yaw=Math.atan2(-v.x,-v.z),pitch=Math.atan2(v.y,Math.hypot(v.x,v.z));
  const angle=yaw-cam.rotation.y;
  const f=1-Math.exp(-dt*easing);
  cam.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*f;cam.rotation.x+=(pitch-cam.rotation.x)*f;
  return Math.abs(Math.sin(angle*.5))+Math.abs(pitch-cam.rotation.x)
 }
 function tick(dt,stick,reduce){
  const pos=cam.position,oldX=pos.x,oldZ=pos.z;
  const v=k=>Number(values.has(k));
  const vx=stick?.x||0,vz=stick?.z||0;
  if(stick)cancel();
  const yaw=v('j')-v('l'),pitch=v('i')-v('k');
  const ease=reduce?1:-Math.expm1(-dt*21);
  spin+=(yaw-spin)*ease;tilt+=(pitch-tilt)*ease;
  if(Math.abs(spin)<.002)spin=0;if(Math.abs(tilt)<.002)tilt=0;
  if(spin||tilt){cam.rotation.y+=spin*dt*1.89;cam.rotation.x=clip(cam.rotation.x+tilt*dt*1.5,-1.28,1.14)}
  const stride=dt*(v('fast')?3.49:2.075);
  keyStep(performance.now());let speed=Math.min(1,Math.hypot(lateral,longitudinal)/2.075);
  if(trip){
   const goal=trip.path[0],isLast=trip.path.length===1;
   const dx=goal.x-pos.x,dz=goal.z-pos.z,d=Math.hypot(dx,dz);
   const desired=isLast?Math.min(3.15,.26+3.7*d):Math.min(3.15,1.57+2.9*d);
   trip.velocity+=(desired-trip.velocity)*(1-Math.exp(-dt*10));
   const factor=Math.min(1,dt*trip.velocity/Math.max(d,1e-6));
   if(d>.001){advance(pos,dx*factor,dz*factor);speed=1}
   const toward=trip.aim||null;
   const diff=toward?inView(dt,toward,4.9):0;
   eye+=(trip.eye-eye)*(1-Math.exp(-dt*7));
   if(d<=.015||factor===1||d>.001&&Math.hypot(oldX-pos.x,oldZ-pos.z)<.00004){
    if(!isLast)trip.path.shift();
    else if(diff<.018||d>.04){const id=trip.index;cancel();onArrive(id)}
   }
  }else if(vx||vz){
   const a=cam.rotation.y,den=Math.max(Math.hypot(vx,vz),1);
   advance(pos,(Math.cos(a)*vx+Math.sin(a)*vz)*stride/den,(Math.cos(a)*vz-Math.sin(a)*vx)*stride/den);
   eye+=(1.595-eye)*(1-Math.exp(-dt*7));speed=Math.min(1,Math.hypot(vx,vz))
  }
  if(speed&&!trip)eye+=(1.595-eye)*(1-Math.exp(-dt*7));
  const moved=Math.hypot(pos.x-oldX,pos.z-oldZ);phase+=moved*5.6;
  step+=((moved>.0001?speed:0)-step)*(1-Math.exp(-dt*19));
  pos.y=eye+(reduce?0:Math.sin(phase*1.84)*step*.008);cam.rotation.z=reduce?0:Math.sin(phase)*step*.0015;
  return moved>0||spin||tilt
 }
 function floor(ray){
  if(ray.direction.y>-.13)return false;
  const k=-ray.origin.y/ray.direction.y,x=ray.origin.x+ray.direction.x*k,z=ray.origin.z+ray.direction.z*k;
  const fix=nearby(x,z,.373);
  return !!fix&&travel(fix.x,fix.z,null,-1)
 }
 return {reset,cancel,tick,setKey,travel,waypoint,floor,get active(){return held.size||trip||step>.008||lateral||longitudinal||spin||tilt},get routing(){return !!trip}}
}
