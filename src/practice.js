import {A,row} from './content.js';
const roles=['游戏策划','产品经理','游戏运营'];
const topics=[
 [
  ['讲一次你为了改变玩家的行为，调整游戏规则的经历。','哪个行为与你的预期不同？','希望玩家在哪一步改变选择？','你改动了什么规则，为什么选它？','试玩时出现了什么变化？','如果只能改一个数值，你会选哪个？'],
  ['你如何让第一次上手的玩家学会一个机制？','第一次卡住发生在哪个操作？','玩家先要学会什么？','你如何安排提示和反馈？','后来哪一步仍然有人停下来？','去掉文字提示，玩法还成立吗？'],
  ['举例说明你怎样平衡短期奖励和长期目标。','玩家原先更愿意做什么？','你想改善哪段体验？','你如何设计奖励、成本或冷却？','短期与长期分别有什么反馈？','如果频繁参与会让玩家疲劳，如何调整？']
 ],[
  ['讲一个你从用户反馈中发现需求，并决定优先级的例子。','谁在什么情况下遇到了困难？','需要优先解决什么？','你保留了哪些功能，又舍弃了什么？','用户如何评价新的流程？','怎样辨别这是普遍问题还是个别偏好？'],
  ['你怎样缩短用户第一次完成任务的路径？','原先哪一步阻力最大？','最重要的完成动作是什么？','你删去了哪一步，如何保障用户理解？','用户能独立走完全程吗？','有哪些功能必须保留？'],
  ['团队意见不一致时，你怎样推动产品决定？','谁的目标产生了冲突？','当时有哪些硬性限制？','你拿出了哪些证据或原型？','最后如何达成共识？','时间缩短一半，你会如何做？']
 ],[
  ['如果要让玩家愿意再回来，讲一次活动设计或改进经历。','玩家通常在哪里离开？','希望哪类人何时回来？','你如何安排入口、节奏与反馈？','记录了哪些参与或回访迹象？','怎样区分奖励驱动和对内容的兴趣？'],
  ['说说一次你处理玩家负面反馈的过程。','在哪个渠道收到什么反馈？','最需要先澄清什么？','你怎样分级、沟通和跟进？','玩家后续如何回应？','下次怎样更早发现问题？'],
  ['你会如何复盘一场没有达到预期的活动？','活动针对哪些人，在哪一步流失？','原定目标是什么？','你怎样排查入口、规则与奖励？','发现了什么，下一步如何验证？','如何判断这次调整是否有效？']
 ]
];
const fields=['情境','目标','行动','结果'],counter=['S','T','A','R'];
const init=()=>({role:0,q:[0,0,0],notes:{}});
const now=p=>[p.role,p.q[p.role]];
function draft(p){
 const [r,q]=now(p);
 return p.notes[r+'-'+q]??=['','','','']
}
function prompt(p){const [r,q]=now(p);return topics[r][q]}
export function practicePage(state,review=false){
 const p=state.practice??=init(),e=state.esc,d=draft(p),q=prompt(p),r=p.role;
 const format='05　 /　 模拟面试　 ·　 交互示意';
 if(review){
  const lines=d.map(s=>s.trim()).filter(Boolean),count=lines.length;
  const body='<div class="prompt"><small>'+roles[r]+'　/　已整理 '+count+' 项</small><b>'+q[0]+'</b></div>'+
  '<div class="recital"><span id="practice-time">01:00</span>'+A('clock','开始复述','primary')+A('rewind','重置计时')+'</div>'+
  '<div class="answer">'+d.map((t,i)=>'<div><b>'+fields[i]+'</b><p class="'+(t.trim()?'':'blank')+'">'+(t.trim()?e(t):'待补充 · '+q[i+1])+'</p></div>').join('')+'</div>'+
  '<div class="followup">可能的追问　'+q[5]+'</div>'+
  row(A('editnote','返回编辑'),A('exportnote','保存为 TXT　↓','primary'),A('nextq','换一道题'))+
  '<small>计时只供自己复述，不开启麦克风。导出文件仅包含本题和你写下的文字。</small>';
  return [format,'复述你的回答',body,'wide practice']
 }
 const roleTabs=row(...roles.map((v,i)=>A('role:'+i,v,r===i?'selected':'')));
 const question='<div class="prompt"><div><small>第 '+(p.q[r]+1)+' 题　/　共 3 题</small>'+A('nextq','换一题　↻')+'</div><b>'+q[0]+'</b></div>';
 const answers='<div class="answers">'+fields.map((v,i)=>'<label><span><em>'+counter[i]+'</em>'+v+'</span><textarea data-note="'+i+'" maxlength="450" placeholder="'+q[i+1]+'">'+e(d[i])+'</textarea></label>').join('')+'</div>';
 return [format,'面试辅助器',roleTabs+question+answers+row(A('reviewnote','整理回答　→','primary'),A('project:4','设计拆解'))+
  '<small>按真实经历填写，可以留空。每题的草稿仅在当前页面临时保留，刷新后清除。</small>','wide practice']
}
let interval=0,remain=60,until=0;
export function stopClock(){
 clearInterval(interval);interval=0;remain=60
}
function drawTime(){
 const clock=document.querySelector('#practice-time');
 if(!clock)return stopClock();
 clock.textContent=(remain===60?'01':'00')+':'+String(remain%60).padStart(2,'0');
 if(remain===0){clearInterval(interval);interval=0;document.querySelector('[data-a=clock]').textContent='再练一次'}
}
export function practiceAct(id,i,state,show,notice){
 const p=state.practice;
 if(id==='role'){p.role=i;return show('practice',true)}
 if(id==='nextq'){p.q[p.role]=(p.q[p.role]+1)%3;return show('practice',true)}
 if(id==='editnote')return show('practice',true);
 if(id==='reviewnote'){
   if(!draft(p).some(t=>t.trim())){
    const first=document.querySelector('[data-note]');first.setCustomValidity('先写下一条经历，再整理回答。');first.reportValidity();return
   }
   return show('recite',true)
 }
 if(id==='clock'||id==='rewind'){
  const button=document.querySelector('[data-a=clock]');
  if(id==='rewind'){stopClock();button.textContent='开始复述';drawTime();return}
  if(interval){clearInterval(interval);interval=0;button.textContent='继续复述';return}
  if(!remain)remain=60;
  until=performance.now()+1000*remain;button.textContent='暂停';drawTime();
  interval=setInterval(()=>{remain=Math.max(0,Math.ceil((until-performance.now())/1000));drawTime()},150);return
 }
 if(id==='exportnote'){
   const q=prompt(p),content=[roles[p.role]+' · 面试练习',q[0],...draft(p).map((t,i)=>t.trim()?fields[i]+'　'+t.trim():'').filter(Boolean),'追问　'+q[5]].join('\r\n\r\n');
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/plain;charset=utf-8'}));
   a.download=roles[p.role]+'-面试练习.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2200)
 }
}
export function noteInput(target,state){
 if(!target.matches('[data-note]'))return;
 document.querySelector('[data-note]').setCustomValidity('');
 draft(state.practice)[+target.dataset.note]=target.value
}
