import {createBrief} from './brief.js';
import {experiment} from './portfolio.js';
import {courtAct} from './court.js';
import {practiceAct,noteInput,stopClock} from './practice.js';
/* 小霖的 STUDIO 10 | 第一人称求职作品集
 * 初始进入可步行的 3D 室内和露台。仅在不支持 WebGL 2 时提供静态导览。
 * 视觉取自海湾冷光和收藏柜的暖光。简历、项目与游玩同层可达。
 * 桌面键鼠与触屏共用物品菜单。所有体验在本地运行，无外部字体、分析或网络请求。
 */
import {motion} from './motion.js';
import {items,prepareItem,orbit,dolly,drawItem} from './inspect.js';
import {T,PI} from './primitives.js';
import {studio,views,objects,free} from './studio.js';
import {loadPhotos,ice} from './materials.js';
import {spots,spotAt} from './hotspots.js';
import {A,page,names,titles,photoMemory,projects} from './content.js';
import {begin,gameAction,pickGame,gesture,updateGame,planner,plans,playKey,pausePlay} from './play.js';
import {asset,scaler} from './performance.js';
window.PICTURES=window.PICTURES.map(asset);
window.CV.img=asset(window.CV.img);window.CV.pdf=asset(window.CV.pdf);
const ui=window.GameUI,{$,esc,setText,store}=ui;
ui.init({id:'xiaolin.studio10',layout:'auto',style:'neon-arcade',sound:false,haptics:false,fonts:false,sky:false});
const prefs={tint:store.get('tint',0),quality:store.get('performance','auto'),reduce:store.get('reduce',matchMedia('(prefers-reduced-motion:reduce)').matches),tags:store.get('tags',true)};
const s={mode:'roam',stop:0,game:'',inspect:'',webgl:null,mem:store.get('mem',{}),prefs,esc,hour:'16:30',plan:0,memo:''};
const app=$('#app'),panel=$('#panel'),stage=$('#stage'),still=$('#still'),canvas=$('#view'),markers=$('#markers'),walk=$('#walk'),paper=$('#paper'),pad=$('#pad');
const vec=a=>new T.Vector3(...a),temp=new T.Vector3(),cam=new T.PerspectiveCamera(64,1,.026,156),cast=new T.Raycaster(),clamp=T.MathUtils.clamp;
cam.rotation.order='YXZ';
const fine=matchMedia('(pointer:fine)'),hist=[];
let renderer,room,pan,drag,stick,restore,loading=false,tipTimer,focusKey,clock=performance.now(),seconds=0,lastFrame=0;
const stamps=new Map(),photos=window.PICTURES;
const input=motion(cam,app,$('#arrows'),()=>!loading&&!panel.open&&!s.inspect&&!s.game&&s.mode==='roam',i=>{if(i>=0){s.stop=i;updateBar()}});
let snapShot='',locked=false;
const grounded=()=>!loading&&!panel.open&&!s.game&&!s.inspect&&s.mode==='roam';
function unlock(){if(document.pointerLockElement)document.exitPointerLock?.()}
function fingersOff(){stick=null;walk.firstElementChild.style.transform=''}
function snap(){
 if(!room||s.game||s.mode!=='roam')return;
 close();unlock();
 scaling.apply(true);room.update(prefs.reduce?0:seconds,cam);renderer.render(room.scene,cam);snapShot=canvas.toDataURL('image/jpeg',.956);show('postcard')
}
const icons={box:'<path d="M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5m-9 5v10m4.5-12.5-9-5"/>',cam:'<path d="M3 6h4l2-2h6l2 2h4v14H3z"/><circle cx="12" cy="13" r="4"/>',show:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',hide:'<path d="m3 3 18 18M9 5.6c5.5-2.6 11 2.3 13 6.4l-3 4M6 8l-4 4c3 5 8 9 15 6"/>'};
const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg>';
const desc=['窗边电竞桌、厦门沙盘与展示柜','海湾窗景和水冷电脑','旅行照片墙和城市模型','露娜静态展品和美食街机','阿根廷球衣、漫威漫画与简历'];
const short=['全景','电脑','沙盘','展柜','收藏','露台','皇城','面试'];
$('#views').innerHTML=names.map((v,i)=>'<button title="走到'+v+'" aria-label="'+v+'" data-a="go:'+i+'"><b>0'+(i+1)+'</b><span>'+short[i]+'</span></button>').join('');
function notice(t){
 setText($('#notice'),t);$('#notice').hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('#notice').hidden=true,2700)
}
function remember(k,obj){
 s.mem[k]=obj;
 const a=Object.keys(s.mem);if(a.length>60)delete s.mem[a[0]];
 store.set('mem',s.mem);
}
function clearInput(){
 input.reset();pausePlay();drag=null;stick=null;
 walk.firstElementChild.style.transform='';stage.classList.remove('dragging');
}
function close(){
 if(panel.open){paper.replaceChildren()}
 stopClock();
 if(panel.open)panel.close();hist.length=0;clearInput()
}
function show(route,replace=false){
 stopClock();
 if(route.startsWith('project:'))s.work=Number(route.split(':')[1]);
 if(route.startsWith('item:')){
   const n=['city','ai','food','emperor','interview'].indexOf(route.split(':')[1]);
   if(n>=0)s.work=n
 }
 if(room&&s.work!=null)room.select(s.work,projects[s.work].name);
 if(route==='list'&&hist.at(-2)==='list'){hist.pop();replace=false}
 unlock();clearInput();if(replace)hist.pop();if(hist.at(-1)!==route)hist.push(route);
 const data=route==='postcard'?['STUDIO 10　 /　 SHOOT','我的取景','<img class="cover full" alt="本次拍摄" src="'+snapShot+'"><div class="buttons"><a class="action primary" href="'+snapShot+'" download="小霖的海景工作室.jpg">保存照片 ↓</a>'+A('close','继续探索')+'</div>','lightbox']:['plan','schedule','preview'].includes(route)?planner(route,s):page(route,s);
 if(!data){hist.pop();return}
 const [flag,title,body,layout]=data;
 panel.className=layout||'';$('#prev').hidden=hist.length<2;
 setText($('#flag'),flag);paper.innerHTML='<h2 id="title">'+esc(title)+(route==='list'?'<i>05</i>':'')+'</h2>'+body;
 if(route.startsWith('item:')&&s.mode==='roam'&&!s.game){
  const id=route.slice(5);
  if(items[id]&&id!=='pilot'){
   const extra='<div class="inspect-actions">'+A('inspect:'+id,'↻　旋转查看'+(id==='arg'?'球衣':'模型'))+(id==='arg'?A('inspect:cup','查看金杯'):'')+'</div>';
   const start=paper.querySelector('.buttons');
   if(start)start.insertAdjacentHTML('afterend',extra);else paper.insertAdjacentHTML('beforeend',extra)
  }
 }
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;paper.scrollTop=0;$('#close').focus({preventScroll:true})
}
function undo(){hist.pop();if(!hist.length)return close();show(hist.pop())}
function updateBar(){
 dirty=true;
 const is3=s.mode==='roam';
 setText($('#section'),'0'+(s.stop+1)+(is3?' / 08':' / 05'));setText($('#viewkind'),is3?'自由漫游':'图片预览');
 setText($('#viewname'),names[s.stop]);
 setText($('#tips'),is3?(fine.matches?'WASD 移动　拖动环视　E 互动':'左侧摇杆移动 · 滑动环视'):'当前浏览器不支持 WebGL 2');
 $('#toggle').innerHTML=is3?'<svg viewBox="0 0 24 24"><path d="m3 19 6-14 4 10 8 4M9 5l12 14-9 1Z"/></svg>走到露台':icon('box')+'尝试 3D 漫游';
 if(is3&&s.stop===5)$('#toggle').innerHTML=icon('box')+'返回室内';
 $('#hide').innerHTML=icon(prefs.tags?'show':'hide');$('#hide').setAttribute('aria-pressed',String(prefs.tags));
 $('#views').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',String(s.stop===i)));
 app.classList.toggle('motionless',prefs.reduce);app.dataset.mode=s.inspect?'inspect':s.game?'game':s.mode;
 $('#viewer').hidden=!s.inspect;$('#use').hidden=true;
 Array.from($('#views').children).forEach((b,i)=>b.hidden=!is3&&i>4);
 $('#top').hidden=$('#dock').hidden=!!s.game||!!s.inspect;
 $('#game').hidden=!s.game;pad.hidden=!is3||!!s.inspect;
 canvas.hidden=s.game?!s.webgl:!is3;still.hidden=!!s.game||is3;
 $('#fallback').hidden=!s.game||!!s.webgl;
 markers.hidden=!!s.game||!!s.inspect||!prefs.tags;
 if(s.game)app.dataset.game=s.game;else{delete app.dataset.game;delete app.dataset.street}
}
function placePhoto(fraction){
 const h=stage.clientHeight,w=stage.clientWidth,iw=Math.max(w,h*1672/941),ih=iw*941/1672;
 const aim=[.49,.477,.453,.535,.618][s.stop];
 const max=iw-w;
 pan={w:iw,h:ih,y:(h-ih)/2,max,x:clamp(fraction==null?w*.5-iw*aim:-max*fraction,-max,0)};
 still.style.width=iw+'px';still.style.height=ih+'px';still.style.left=pan.x+'px';still.style.top=pan.y+'px';
}
const scaling=scaler(canvas,prefs);
let width=1,height=1,dirty=true,lastPose='';
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;
 cam.aspect=w/h;
 if(!s.game&&!s.inspect){cam.fov=cam.aspect<.75?80:cam.aspect>2.05?55:64;cam.updateProjectionMatrix()}
 width=w;height=h;dirty=true;if(renderer)scaling.resize(w,h);
 placePhoto();
 updateBar();if(!s.game&&!s.inspect)moveTags()
}
function newTags(){
 markers.innerHTML='';stamps.clear();
 const list=s.mode==='photo'?spots[s.stop].filter(o=>o.length>5).map(([key,,,,,x,y])=>[key,x,y]):objects.filter(o=>o.anchor).map(obj=>[obj.key,obj.anchor]);
 for(const [k,x,y] of list){
  const el=document.createElement('button');
  el.className='pin'+(['city','food','emperor','interview'].includes(k)?' play':'');el.dataset.a='item:'+k;
  el.setAttribute('aria-label',titles[k]);el.innerHTML='<i></i><span>'+titles[k]+'</span>';markers.appendChild(el);
  stamps.set(k,{el,x,y});
 }
}
function moveTags(){
 if(s.game||s.inspect||!prefs.tags)return;
 const w=width,h=height,is3=s.mode==='roam';
 const placed=[],small=w<650,low=h<510;
 if(is3)cam.updateMatrixWorld();
 for(const [k,item] of stamps){
  let x,y,z=0;const {el}=item;
  if(is3){
   temp.copy(item.x).project(cam);
   x=(temp.x*.5+.5)*w;y=(.5-temp.y*.5)*h;z=temp.z
  }else{x=pan.x+item.x*pan.w/100;y=pan.y+item.y*pan.h/100}
  let off=z>1||z<0||x<13||x>w-13||y<(low?60:small?78:86)||y>h-(low?82:small?131:106);
  if(is3&&(cam.position.distanceTo(item.x)<.19||cam.position.z>4.74&&k!=='shutter'&&k!=='door'||cam.position.z<3.89&&k==='shutter'||k==='door'&&cam.position.z>3.63))off=true;
  if(el.hidden!==off)el.hidden=off;if(off)continue;
  const tx=clamp(x,70,w-70),pos=y>(h*.506)?-1:1;
  let dir=pos;
  function overlaps(d){const yy=y+36*d;return placed.some(q=>Math.abs(q[0]-tx)<120&&Math.abs(q[1]-yy)<39||Math.abs(q[2]-tx)<86&&Math.abs(q[3]-yy)<27)}
  if(overlaps(dir))dir=-pos;
  const only=(is3&&k!==focusKey&&(small||!['pc','city','food','pilot','cv','arg','emperor','interview'].includes(k)))||overlaps(dir)||placed.some(q=>Math.abs(q[2]-x)<40&&Math.abs(q[3]-y)<36)||low&&is3&&k!==focusKey;
  el.classList.toggle('only',only);el.classList.toggle('over',dir<0);
  el.classList.toggle('focused',is3&&k===focusKey);
  el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,-50%)';el.style.setProperty('--dx',(tx-x).toFixed(1)+'px');
  placed.push([only?-999:tx,y+dir*36,x,y])
 }
}
function pose(i){
 const [p,target]=views[i];cam.position.set(...p);cam.lookAt(...target);cam.rotation.z=0;
}
function go(i,mode=s.mode){
 close();s.game='';s.inspect='';s.mode=mode;s.stop=i;
 if(mode==='photo'){still.src=photos[i];still.alt=desc[i];}
 if(mode==='roam'){pose(i);ice.color.setHex([0x73e7ff,0xff964f,0xc390ff][prefs.tint])}
 newTags();resize();clearInput();
}
function visit(i){
 if(s.mode==='photo')return i>5?show('project:'+(i-3)):go(Math.min(i,4),'photo');
 close();unlock();
 if(prefs.reduce){go(i,'roam');return}
 if(!input.waypoint(i))go(i,'roam')
}
function rayAt(x,y){
 cam.updateMatrixWorld();cast.setFromCamera({x:x/width*2-1,y:1-y/height*2},cam);return cast.ray
}
function find(x,y){
 if(s.mode==='photo')return spotAt(s.stop,(x-pan.x)*100/pan.w,(y-pan.y)*100/pan.h);
 const ray=rayAt(x,y);let k,dist=Infinity;
 for(const obj of objects){
  if(cam.position.z>4.74&&obj.key!=='shutter')continue;
  const p=ray.intersectBox(obj.volume,temp);
  if(!p)continue;
  const d=p.distanceTo(cam.position);
  if(d<dist){dist=d;k=obj.key}
 }
 return k
}
async function ensure3D(model){
 if(s.webgl===false)return false;
 if(renderer&&(!model||room))return true;
 loading=true;$('#loading').hidden=false;
 try{
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   if(!renderer){
    const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,failIfMajorPerformanceCaveat:true,powerPreference:'high-performance'})||
     canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
    if(!gl)throw new Error('WebGL 2 unavailable');
    renderer=new T.WebGLRenderer({canvas,context:gl});scaling.init(renderer,gl);renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
   }
   await loadPhotos();if(model&&!room)room=studio();
   s.webgl=true;return true
 }catch(e){console.warn('3D',e.message);s.webgl=false;return false}
 finally{loading=false;$('#loading').hidden=true}
}
async function change(){
 if(s.mode==='roam')return visit(s.stop===5?0:5);
 close();s.webgl=null;if(await ensure3D(true))go(s.stop,'roam');
 else notice('WebGL 2 无法使用，已保留图片预览、项目与简历。')
}
function saveView(){return {position:cam.position.clone(),rotation:cam.rotation.clone()}}
function putBack(){
 s.inspect='';s.game='';cam.position.copy(restore.position);cam.rotation.copy(restore.rotation);input.reset();resize()
}
function inspect(id){
 if(!room||s.mode!=='roam')return;
 close();restore=saveView();s.inspect=id;setText($('#object-name'),items[id][0]);prepareItem(id);resize()
}
async function launch(game){
 close();clearInput();if(!s.game)restore=saveView();
 await ensure3D(false);s.game=game;resize();begin(game,s,cam,remember,notice);
}
function quit(){
 close();if(!s.game)return;putBack()
}
async function doIt(a){
 if(a==='talk'){close();return tour.enter()}
 if(loading&&!tour.active)return;
 const [id,arg]=a.split(':'),i=Number(arg);
 if(id==='pickwork'){
   s.work=i;show('list',true);
   paper.querySelector('[data-a="pickwork:'+i+'"]').focus({preventScroll:true});return
 }
 if(id==='example'){
   const div=paper.querySelector('.experiment');div.innerHTML=experiment(+div.dataset.work,i);return
 }
 if(id==='decree'||id==='resetcourt'){courtAct(id,i,s,remember);return show('court',true)}
 if(['role','nextq','reviewnote','editnote','clock','rewind','exportnote'].includes(id))return practiceAct(id,i,s,show,notice);
 if(id==='go')return visit(i);
 if(id==='home')return go(0);
 if(id==='abort'){input.cancel();return}
 if(id==='inspect')return inspect(arg);
 if(id==='back3')return putBack();
 if(id==='closer')return dolly(.82);
 if(id==='away')return dolly(1.22);
 if(id==='lock')return pointerMode();
 if(id==='shutter')return snap();
 if(id==='use'&&focusKey)return show('item:'+focusKey);
 if(id==='close')return backFromOverlay();
 if(id==='prev')return undo();
 if(id==='toggle')return change();
 if(id==='tint'){
   prefs.tint=i;store.set('tint',i);close();
   if(s.mode==='roam'){ice.color.setHex([0x73e7ff,0xff964f,0xc390ff][i]);return}
   return change()
 }
 if(['practice','court','play:city','play:food','plan'].includes(a)){
  s.work=projects.findIndex(p=>p.run===a);if(room&&s.work>=0)room.select(s.work,projects[s.work].name)
 }
 if(id==='play')return launch(arg);
 if(id==='quit'){if(cameFromTalk)return tour.enter();return quit()}
 if(id==='hit'||id==='trip'||id==='stroll'||id==='tabletop')return gameAction(a);
 if(id==='quality'){prefs.quality=arg;store.set('performance',arg);resize();return show('settings',true)}
 if(['tags','reduce'].includes(id)){
   const key=id;prefs[key]=!prefs[key];store.set(key,prefs[key]);
   resize();if(panel.open)show('settings',true);
   return
 }
 if(id==='matchPlan'){s.plan=1;s.hour=plans[1][1];return show('plan')}
 if(id==='choose'){s.plan=i;s.hour=plans[i][1];s.memo='';return show('plan',true)}
 if(id==='schedule'){
  if(!$('#hour').reportValidity())return;s.hour=$('#hour').value.slice(0,5);
 }
 if(id==='write'){
   const rec=plans[s.plan];s.memo=$('#memo').value.trim();remember('plan'+Date.now(),{title:s.hour+' · '+rec[0],line:s.memo||rec[3],pic:rec[5]});s.memo='';
   hist.splice(0);return show('journal')
 }
 if(id==='saveSnap'){remember('snap'+i,photoMemory(i));return show('journal')}
 if(id==='erase'){s.mem={};store.set('mem',{});hist.splice(0);return show('journal')}
 if(id==='snap'&&hist.at(-1)?.startsWith('snap:'))return show(a,true);
 return show(a)
}
paper.addEventListener('input',e=>noteInput(e.target,s));
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 if(e.detail&&b.tagName==='BUTTON')b.blur();
 doIt(b.dataset.a)
});
panel.addEventListener('cancel',e=>{e.preventDefault();backFromOverlay()});
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)backFromOverlay()}});
function look(dx,dy){
 dirty=true;
 cam.rotation.y-=dx*.00425;cam.rotation.x=clamp(cam.rotation.x-dy*.0037,-1.139,1.022);cam.rotation.z=0;
}
stage.addEventListener('pointerdown',e=>{
 if(loading||e.button!==0||drag)return;
 const pin=e.target.closest('.pin');
 if(e.target.closest('button')&&!pin)return;
 if(locked){useHere();return}
 stage.setPointerCapture(e.pointerId);drag={hotspot:pin?.dataset.a,id:e.pointerId,x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,moved:false};
});
stage.addEventListener('pointermove',e=>{
 const x=e.clientX,y=e.clientY;
 if(locked)return;
 if(!drag){
  stage.classList.toggle('object',!s.game&&!s.inspect&&!!find(x,y));return
 }
 if(drag.id!==e.pointerId)return;
 const dx=x-drag.x,dy=y-drag.y;
 if(Math.hypot(x-drag.ox,y-drag.oy)>5)drag.moved=true;
 if(drag.moved){
   stage.classList.add('dragging');
   if(s.inspect){dirty=true;orbit(dx,dy);}else if(s.game)gesture(dx,dy);else if(s.mode==='roam'){input.cancel();look(dx,dy);}else if(pan.max>8){
     pan.x=clamp(pan.x+dx,-pan.max,0);still.style.left=pan.x+'px';moveTags()
   }
 }
 drag.x=x;drag.y=y
});
stage.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const {moved,ox,oy,hotspot}=drag;drag=null;stage.classList.remove('dragging');
 if(s.inspect)return;
 if(!moved){
  if(hotspot){show(hotspot);return}
  if(s.game){pickGame(rayAt(e.clientX,e.clientY));return}
  const key=find(e.clientX,e.clientY);
  if(key)show('item:'+key);
  else if(s.mode==='roam')input.floor(rayAt(e.clientX,e.clientY));
  else if(s.mode==='photo')notice('点击发光圆点，或选择底部的五个视角。')
 }else if(!s.game&&s.mode==='photo'&&pan.max<9&&Math.abs(e.clientX-ox)>68&&Math.abs(e.clientX-ox)>Math.abs(e.clientY-oy)){
  const order=[2,0,1,3,4];go(order[(order.indexOf(s.stop)+(e.clientX<ox?1:4))%5])
 }
});
stage.addEventListener('pointercancel',()=>{drag=null;stage.classList.remove('dragging')});
function moveStick(e){
 const b=walk.getBoundingClientRect(),dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2;
 const mag=Math.hypot(dx,dy),limit=mag<4?Infinity:mag/Math.min(33,(mag-4)*1.14);
 stick={x:dx/limit/33,z:dy/limit/33,id:e.pointerId};walk.firstElementChild.style.transform='translate('+stick.x*33+'px,'+stick.z*33+'px)'
}
walk.addEventListener('pointerdown',e=>{walk.setPointerCapture(e.pointerId);moveStick(e)});
walk.addEventListener('pointermove',e=>{if(stick?.id===e.pointerId)moveStick(e)});
walk.addEventListener('lostpointercapture',()=>{stick=null;walk.firstElementChild.style.transform=''});

function useHere(){
 if(focusKey)show('item:'+focusKey);else if(!input.floor(rayAt(innerWidth/2,innerHeight/2)))notice('对准物品按 E，或点击地面行走。')
}
async function pointerMode(){
 if(!grounded())return;
 if(locked){unlock();return}
 if(!canvas.requestPointerLock)return notice('此浏览器可按住鼠标拖动环视。');
 try{await canvas.requestPointerLock()}catch{notice('鼠标锁定不可用，请按住拖动环视。')}
}
document.addEventListener('pointerlockchange',()=>{
 locked=document.pointerLockElement===canvas;app.classList.toggle('locked',locked);
 $('#lock').innerHTML=locked?'释放鼠标 <b>Esc</b>':'鼠标环视 <b>F</b>';
 if(locked)notice('移动鼠标环视，点击或 E 互动，Esc 释放鼠标。')
});
document.addEventListener('mousemove',e=>{if(locked&&grounded()){input.cancel();look(e.movementX*.64,e.movementY*.64)}});
stage.addEventListener('wheel',e=>{if(s.inspect){e.preventDefault();dolly(Math.exp(e.deltaY*.0011))}},{passive:false});
window.addEventListener('keydown',e=>{
 if(tour.active||panel.open||e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key.toLowerCase(),code=e.code;
 if(k==='escape'){
  if(s.inspect)putBack();else if(s.game&&cameFromTalk)tour.enter();else if(s.game)quit();else input.cancel();
  return
 }
 if(loading||s.inspect)return;
 if(s.game){if(playKey(e,true)){e.preventDefault();return}if(s.game==='food'&&/^[123]$/.test(k)&&!e.repeat)gameAction('hit:'+(+k-1));return}
 if(s.mode==='roam'&&input.setKey(e,true)){e.preventDefault();return}
 if(e.repeat)return;
 if(code==='KeyM'||k==='m')return show('list');
 if(/^[1-8]$/.test(k))return visit(+k-1);
 if(code==='KeyR'||k==='r')return go(0);
 if(code==='KeyH'||k==='h')return doIt('tags');
 if(!grounded())return;
 if(code==='KeyF'||k==='f')return pointerMode();
 if(code==='KeyP'||k==='p')return snap();
 if(code==='KeyE'||k==='e')return useHere()
});
window.addEventListener('keyup',e=>{if(s.game)playKey(e,false);else input.setKey(e,false)});
window.addEventListener('blur',clearInput);window.addEventListener('resize',resize);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();s.webgl=false;room=null;renderer=null;tour.unavailable();go(Math.min(4,s.stop),'photo');notice('显卡资源不足，已切换到图片预览。')});
canvas.addEventListener('webglcontextrestored',()=>{s.webgl=null});
function walkRoom(dt){
 const changed=input.tick(dt,stick,prefs.reduce),pos=cam.position;
 if(!input.routing&&(changed||drag||locked||dirty)){
  const a=Math.round(cam.rotation.y/(PI/2));
  let n=[pos.z<.05?1:0,2,4,3][((a%4)+4)%4];if(pos.z>4.68)n=5;else if(pos.z>2.62&&n===2)n=6;else if(pos.z>2.77&&n===3)n=7;
  if(n!==s.stop){s.stop=n;updateBar()}
 }
 const signature=[pos.x,pos.y,pos.z,cam.rotation.y,cam.rotation.x,cam.rotation.z].map(n=>n.toFixed(5)).join(',');
 if(signature!==lastPose||dirty){
 lastPose=signature;dirty=false;
 app.dataset.position=[pos.x,pos.y,pos.z].map(a=>a.toFixed(4)).join(',');app.dataset.yaw=cam.rotation.y.toFixed(4);
 const prev=focusKey;
 focusKey=find(width/2,height/2);
 if(prev!==focusKey||$('#use').hidden&&focusKey){
  $('#use').hidden=!focusKey||!prefs.tags;$('#use').innerHTML=focusKey?'<b>E</b>'+titles[focusKey]:''
 }
 moveTags()}
 room.update(prefs.reduce?0:seconds,cam);renderer.render(room.scene,cam)
}
function frame(now){
 requestAnimationFrame(frame);
 if(tour.active){
   const dt=Math.max(0,Math.min(.09,(now-clock)/1000));clock=now;
   if(!loading&&!panel.open&&!document.hidden&&room&&s.webgl&&renderer&&pan){
    seconds+=dt;tour.frame(cam,room,renderer,now,width,height,seconds)
   }
   return
 }
 if(loading||panel.open||document.hidden||!s.game&&s.mode==='photo'||!pan){clock=now;return}
 const busy=!!(s.game||drag||stick||input.active||locked);
 if(!dirty&&!busy&&now-lastFrame<(prefs.reduce?160:31))return;
 if(!s.inspect)scaling.adapt(now,now-lastFrame,busy);else dirty=false;
 const dt=Math.min(.14,Math.max(0,(now-clock)/1000));clock=now;lastFrame=now;seconds+=dt;
 if(s.inspect)return drawItem(renderer,cam,prefs.reduce?0:seconds);
 if(s.game){
  const scene=updateGame(dt,cam.aspect,prefs.reduce,stick);
  if(scene&&s.webgl)renderer.render(scene,cam)
 }else if(room)walkRoom(dt)
}
let cameFromTalk=false,queued=null;
function roomReady(fn){if(!pan||loading)queued=fn;else fn()}
function startScene(n){
 cam.clearViewOffset();go(s.mode==='roam'?n:Math.min(4,n),s.mode);
}
const tour=createBrief({prefs,closePanel:close,
 enterTalk(){
  queued=null;unlock();close();s.inspect='';s.game='';cameFromTalk=false;
  $('#game [data-a=quit]').textContent='←　回到房间';
  if(pan){resize();clearInput()}$('#close').setAttribute('aria-label','关闭面板')
 },
 enterStudio(i,alt){
   cameFromTalk=false;roomReady(()=>startScene([0,2,3,alt?7:1,4,0][i]));
 },
 openDemo(name){
   cameFromTalk=true;
   roomReady(()=>{
    startScene(name==='city'?2:name==='food'?3:name==='practice'?7:1);
    if(name==='practice'||name==='plan'){
      $('#close').setAttribute('aria-label','回到讲解');
      show(name);return
    }
    $('#game [data-a=quit]').textContent='←　回到讲解';launch(name)
   })
 },
 fullCV(key){
   show('resume');paper.querySelector('[data-a="bio"]')?.remove();const found=paper.querySelector('[data-row="'+key+'"]');
   if(found){found.classList.add('matched');paper.scrollTop=Math.max(0,found.getBoundingClientRect().top-paper.getBoundingClientRect().top-95)}
 }
});
function backFromOverlay(){
 if(cameFromTalk&&!s.game){$('#close').setAttribute('aria-label','关闭面板');return tour.enter()}
 close()
}
async function boot(){
 const ok=await ensure3D(true);
 go(0,ok?'roam':'photo');requestAnimationFrame(frame);
 if(queued){const run=queued;queued=null;run()}
 if(!ok)notice('无法启动 WebGL 2，当前为图片预览。建议用 Edge 或 Chrome 打开。')
}
boot();
