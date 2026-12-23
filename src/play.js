import {streetScene,canStroll,stops} from './street.js';
import {T,TAU} from './primitives.js';
import {makeSnack} from './snack.js';
import {islandScene} from './island.js';
import {A,row,pic} from './content.js';
const {$,setText,esc}=window.GameUI;
export const plans=[
 ['海边拍照','16:30','擦好镜头，检查电量和存储卡。','到海边，等光线变柔，拍一张远景和一张近景。','今天哪一刻的光最好看？',6],
 ['和朋友看球','20:00','问问朋友几点到，准备好球衣。','放下手机，给喜欢的球队加油。','最想回放哪个瞬间？',4],
 ['面试复盘','10:00','选一段能体现个人贡献的项目经历。','按情境、目标、行动与结果复述一次。','哪一个追问最难回答？',13],
 ['做一次试玩','14:00','选一个最想验证的设计问题。','记录玩家第一次停顿的地方。','哪个决定和预想中不一样？',1]
];
export function planner(kind,s){
 const j=s.plan,[title,time,prep,task,ask,img]=plans[j];
 const toClock=delta=>{const [a,b]=s.hour.split(':').map(Number);let t=(a*60+b+1440+delta)%1440;return [Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')};
 const intro='<p class="note">本地交互原型 · 提醒只在这里预览</p>';
 if(kind==='plan')return ['AI ASSISTANT　 /　 01','今天想做什么？',pic(10,'桌面管家','strip')+row(...plans.map(([name],i)=>A('choose:'+i,name,i===j?'selected':'')))+'<label class="time">开始时间 <input id="hour" type="time" value="'+s.hour+'" required></label>'+intro+row(A('schedule','生成日程','primary'),A('journal','我的回忆'),j===2?A('practice','去练面试'):'')];
 if(kind==='schedule')return ['AI ASSISTANT　 /　 02',title,'<div class="timeline">'+[[toClock(-30),prep],[s.hour,task],[toClock(90),ask]].map(([h,t])=>'<div><strong>'+h+'</strong><span>'+t+'</span></div>').join('')+'</div>'+intro+row(A('preview','预览提醒','primary'),A('plan','调整计划'))];
 return ['AI ASSISTANT　 /　 03','留下今天的记忆','<div class="remind"><small>提前 30 分钟　·　'+toClock(-30)+'</small><h3>'+s.hour+'　'+title+'</h3><p>'+prep+'</p></div><label class="memo">'+ask+'<textarea maxlength="100" id="memo" placeholder="写一句话，也可以直接存下日程。">'+esc(s.memo||'')+'</textarea></label>'+row(A('write','存进回忆','primary'),A('plan','调整计划'))+intro];
}
const foods=['生菜','芝士','番茄'],itinerary=[
 ['旅拍接单',35,0],['海边散步',0,12],['坐渡轮',-25,32],['逛夜市',-15,21]
],times=['早晨','午后','傍晚','夜间'];
let game,model,kitchen,street,app,cam,remember,message,finishAt=0;
const motionKeys=new Map(), heldAt=new Map();
export function pausePlay(){motionKeys.clear();heldAt.clear()}
function resetPose(){
 game.walk={x:0,y:0,z:app.game==='food'?Math.max(3.65,5.85/cam.aspect-1.077):4.83,pitch:app.game==='food'?-.198:-.05,yaw:0};
}
function streetHUD(force=false){
 let n=-1,best=2.354;
 const {x,z}=game.walk;
 for(const [i,[ax,az]] of stops.entries()){
  const d=Math.hypot(ax-x,az-z);
  if(d<best){best=d;n=i}
 }
 if(!force&&game.near===n)return;game.near=n;
 const t=itinerary[n],ok=n>=0&&game.cash+t[1]>=0;
 const action=n<0?'靠近商铺或码头，选择一项活动':ok?t[0]+'　'+(t[1]>0?'+':'')+(t[1]||'免费')+(t[1]?' 币':''):'城市币不足，先去照相馆接单';
 gamePage(times[game.day.length]+'　·　海湾街区',action,row(ok?A('trip:'+n,'E　'+t[0],'primary'):'',A('tabletop','回到沙盘')));
}
function stroll(){
 if(!app.webgl||game.over||app.game!=='city')return;
 if(!street)street=streetScene();game.street=true;resetPose();
 $('#app').dataset.street='true';streetHUD(true)
}
function shift(x,z,dt){
 const w=game.walk;
 const speed=(app.game==='food'?2.4:3.899)*dt/Math.max(1,Math.hypot(x,z));
 const dx=(Math.cos(w.yaw)*x+Math.sin(w.yaw)*z)*speed,dz=(Math.cos(w.yaw)*z-Math.sin(w.yaw)*x)*speed;
 if(game.street){
  if(canStroll(w.x+dx,w.z))w.x+=dx;if(canStroll(w.x,w.z+dz))w.z+=dz;
  streetHUD();
 }else if(app.game==='food'){
  w.x=T.MathUtils.clamp(w.x+dx,-3.16,3.16);w.z=T.MathUtils.clamp(w.z+dz,.816,Math.max(6.42,5.85/cam.aspect+1.08))
 }
}
const controlCodes={KeyW:[0,-1],KeyA:[-1,0],KeyS:[0,1],KeyD:[1,0],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowRight:[1,0]};
export function playKey(e,isDown){
 if(!app?.game||!app.webgl||!game||game.over)return false;
 if(e.code==='KeyE'&&isDown&&!e.repeat&&game.street&&game.near>=0){travel(game.near);return true}
 if(e.code==='KeyR'&&isDown){resetPose();if(game.street)streetHUD(true);return true}
 const v=controlCodes[e.code];if(!v)return false;
 if(isDown){
  if(!motionKeys.has(e.code)){
   if(app.game==='city'&&!game.street)stroll();
   shift(...v,.054);motionKeys.set(e.code,v);heldAt.set(e.code,performance.now())
  }
 }else{motionKeys.delete(e.code);heldAt.delete(e.code)}
 return true
}
function movePlay(dt,stick){
 let x=stick?.x||0,z=stick?.z||0;
 if(!app.webgl||game.over)return;
 if(app.game==='city'&&!game.street&&stick)stroll();
 for(const [a,b] of motionKeys.values()){x+=a;z+=b}
 if(x||z)shift(x,z,dt);
 $('#game').dataset.position=[game.walk.x,game.walk.z].map(v=>v.toFixed(3)).join(',');
}
const $a=()=>$('#actions'),$s=()=>$('#stats');
function gamePage(head,story,buttons){
 $a().innerHTML='<h3>'+head+'</h3><p aria-live="polite">'+story+'</p>'+buttons;
}
export function begin(mode,s,c,save,notify){
 app=s;cam=c;remember=save;message=notify;finishAt=0;pausePlay();delete $('#app').dataset.street;
 setText($('#game-name'),mode==='city'?'厦门玩具城市':'美食卡通 FPS');
 $s().innerHTML='';$('#fallback').innerHTML='';
 if(mode==='city'){
  if(s.webgl&&!model)model=islandScene();
  game={day:[],cash:20,joy:0,angle:0,zoom:.823,phase:0,over:false};
  if(!s.webgl)$('#fallback').innerHTML=pic(7,'厦门沙盘');
  resetPose();cityPanel(s.webgl?(matchMedia('(pointer:coarse)').matches?'推动摇杆走进街区，或直接安排这一天。':'按 WASD 走进街区，或直接安排这一天。'):'带着 20 枚城市币过一天，你会怎么安排？')
 }else{
  if(s.webgl&&!kitchen)kitchen=makeSnack();
  game={round:0,step:0,combo:0,best:0,wrong:0,elapsed:0,phase:0,over:false,ready:false,finished:false};
  if(!s.webgl)$('#fallback').innerHTML='<section id="foodalt">'+foods.map((f,i)=>A('hit:'+i,['🥬','🧀','🍅'][i]+' '+f)).join('')+'</section>';
  resetPose();nextOrder();
 }
}
function cityPanel(line){
 const {cash,day,joy}=game;
 $s().innerHTML='<span>城市币 <b>'+cash+'</b></span><span>心情 <b>'+joy+'</b></span><span>剩余 <b>'+(4-day.length)+'</b> 段</span>';
 if(game.street&&!game.over){streetHUD(true);return}
 if(game.over){
   if(game.street){game.street=false;delete $('#app').dataset.street}
   const ending=joy>=70?'把这座城逛了个够':cash>=100?'今天是旅拍摄影师':joy>35?'海风里的好日子':'留一点期待给明天';
   const earned=day.filter(i=>i===0).length*35;
   const paid=20+earned-cash;
   const receipt='收入 '+earned+' 币　支出 '+paid+' 币　结余 '+cash+' 币　心情 '+joy;
   remember('city',{pic:9,title:'厦门 · '+ending,line:day.map(i=>itinerary[i][0]).join(' → ')+'。'+receipt});
   gamePage(ending,receipt+'　·　已存入日记',row(A('play:city','再过一天','primary'),A('journal','查看日记'),A('quit','回房间')));
   return
 }
 gamePage('0'+(day.length+1)+' / 04　'+times[day.length]+(app.webgl?A('stroll','步行逛岛 ↗','small-step'):''),line,'<div class="choices">'+itinerary.map(([title,price,mood],j)=>{
   const plus=day.includes(j)?Math.round(mood*.5):mood;
   return '<button data-a="trip:'+j+'" '+(cash+price<0?'disabled':'')+'>'+title+'<small>'+(price>0?'+':'')+(price||'免费')+(price?' 币':'')+(mood?'　心情 +'+plus:'')+'</small></button>'
 }).join('')+'</div>')
}
function travel(j){
 if(app.game!=='city'||game.over)return;
 const [title,money,mood]=itinerary[j];
 if(game.cash+money<0)return;
 const gain=game.day.includes(j)?Math.round(mood*.5):mood;
 game.joy+=gain;game.cash+=money;game.day.push(j);
 game.angle+=[.773,1.419,-1.032,-.737][j];
 game.over=game.day.length===4;
 cityPanel(['接到一组旅拍，赚了 35 枚城市币。','顺着灯塔走了一段，海风正好。','坐在船尾，看双子塔慢慢亮起。','买了一碗热气腾腾的沙茶面。'][j])
}
function nextOrder(){
 game.step=0;game.finished=false;
 const f=game.round===0?0:Math.floor(Math.random()*3);
 game.order=game.round===0?[0,1,2]:[f,(f+2)%3,(f+1)%3];
 if(kitchen){kitchen.finished.visible=false;kitchen.items.forEach(o=>o.visible=true)}
 if(!app.webgl)$('#foodalt').querySelectorAll('button').forEach(b=>b.disabled=false);
 foodPanel(matchMedia('(pointer:coarse)').matches?'按顺序点食材，摇杆移动，拖动环视。':'按顺序点食材或按数字键。WASD 移动，R 复位。')
}
function foodPanel(text){
 $s().innerHTML='<span>订单 <b>'+(game.round+1)+' / 3</b></span><span>连击 <b>'+game.combo+'</b></span><span>用时 <b id="elapsed">'+(game.elapsed/1000).toFixed(1)+'</b> 秒</span>';
 const order=game.order.map((n,j)=>'<em class="'+(game.step===j?'target':game.step>j?'done':'')+'">'+(game.step>j?'✓　':'')+(n+1)+' '+foods[n]+'</em>').join(' › ');
 gamePage(order,text,row(...foods.map((f,i)=>'<button class="action" data-a="hit:'+i+'" '+(game.order.indexOf(i)<game.step?'disabled':'')+'>'+(i+1)+'　'+f+'</button>')))
}
function hit(i){
 if(app.game!=='food'||game.finished||game.over||game.order.indexOf(i)<game.step)return;
 game.ready=true;
 if(game.order[game.step]!==i){
   game.combo=0;game.wrong++;foodPanel('下一件是'+foods[game.order[game.step]]+'，再试一次。');return
 }
 if(kitchen)kitchen.items[i].visible=false;
 else $('#foodalt').querySelectorAll('button')[i].disabled=true;
 game.combo++;game.best=Math.max(game.best,game.combo);game.step++;
 foodPanel(game.step===3?'做好了！':foods[i]+'到手，接下来是'+foods[game.order[game.step]]+'。');
 if(game.step<3)return;
 if(kitchen)kitchen.finished.visible=true;game.finished=true;
 if(game.round<2){finishAt=game.phase+.76;gamePage('汉堡完成！','准备下一单…','');return}
 game.over=true;
 const result='用时 '+(game.elapsed/1000).toFixed(1)+' 秒，最高连击 '+game.best+' 次，点错 '+game.wrong+' 次。';
 remember('food',{pic:11,title:'美食街机 · 三单完成',line:result});
 gamePage('三份汉堡，出餐！',result,row(A('play:food','再玩一次','primary'),A('journal','查看回忆'),A('quit','回房间')))
}
export function gameAction(route){
 const [k,i]=route.split(':');if(k==='stroll')return stroll();if(k==='tabletop'){pausePlay();game.street=false;delete $('#app').dataset.street;return cityPanel('再次步行可按 WASD。')}if(k==='trip')travel(+i);if(k==='hit')hit(+i)
}
export function gesture(dx,dy){
 if(!app.webgl)return;
 if(game.street||app.game==='food'){
  const w=game.walk;
  w.yaw-=dx*.0045;w.pitch=T.MathUtils.clamp(w.pitch-dy*.004,-1.234,1.09);
  if(app.game==='food'){w.yaw=T.MathUtils.clamp(w.yaw,-.896,.896);w.pitch=T.MathUtils.clamp(w.pitch,-.772,.188)}
  return
 }
 if(app.game!=='city')return;game.angle-=dx*.007;game.zoom=T.MathUtils.clamp(game.zoom+dy*.004,.28,1.327)
}
export function pickGame(ray){
 if(game.street){if(game.near>=0)travel(game.near);return}
 if(app.game!=='food'||!kitchen)return;
 let best=Infinity,choice=-1;
 kitchen.items.forEach((item,i)=>{
  if(!item.visible)return;
  const b=new T.Box3().setFromObject(item).expandByScalar(.147);
  const p=ray.intersectBox(b,new T.Vector3());
  if(p&&p.distanceTo(ray.origin)<best){best=p.distanceTo(ray.origin);choice=i}
 });
 if(choice>=0)hit(choice)
}
export function updateGame(dt,aspect,reduced,stick){
 if(!game)return;
 game.phase+=dt;movePlay(dt,stick);
 if(game.street){
  const w=game.walk;
  cam.fov=aspect<.77?81:66;cam.position.set(w.x,1.655,w.z);cam.rotation.set(w.pitch,w.yaw,0,'YXZ');cam.updateProjectionMatrix();street.coast(reduced?0:game.phase);
  return street.scene
 }
 if(app.game==='food'){
  if(finishAt&&game.phase>=finishAt){game.round++;finishAt=0;nextOrder()}
  if(!game.over&&!game.finished&&game.ready){
   game.elapsed+=dt*1000;setText($('#elapsed'),(game.elapsed/1000).toFixed(1))
  }
  if(!kitchen)return;
  const t=reduced?0:game.phase;
  kitchen.items.forEach((m,i)=>{m.rotation.y=.42*Math.sin(t+i);m.rotation.x=.27+.11*Math.cos(t*1.6+i);m.position.y=1.223+.125*Math.sin(t*2+i)});
  kitchen.finished.rotation.y=t*.675;kitchen.signboard.visible=aspect<.87;
  const w=game.walk;
  cam.fov=46;cam.position.set(w.x,2.049,w.z);cam.rotation.set(w.pitch+(aspect<.84?.101:-.043),w.yaw,0,'YXZ');cam.updateProjectionMatrix();
  return kitchen.scene
 }
 if(!model)return;
 let a=game.angle,h=game.zoom,dist=Math.max(3.06,2.197/aspect+.522);
 cam.fov=47;cam.position.set(Math.sin(a)*dist*Math.cos(h),dist*Math.sin(h),Math.cos(a)*dist*Math.cos(h));
 cam.lookAt(0,aspect<.7?-.209:-.159,0);cam.updateProjectionMatrix();
 model.map.update(reduced?0:game.phase);
 return model.scene
}
