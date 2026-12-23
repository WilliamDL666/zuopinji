import data from './profile.json';
import {T} from './primitives.js';
import {asset} from './performance.js';

// The presentation remains usable before WebGL is ready. No clock drives the chapters.
const chapters=['介绍','厦门','3v3','产品','实习','方法'];
const labels=['自我介绍','厦门玩具城市','美食卡通 FPS','AI 私人管家','实习经历','工作方法'];
const line={book:'M3 3h7l2 2 2-2h7v16h-7l-2 2-2-2H3z M12 5v16',folder:'M3 5h7l2 2h9v13H3z M3 10h18',back:'M19 12H5m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',enter:'M5 4h14v16H5zM8 8h8v8H8z',world:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5M12 12v10',cam:'M2 7h5l2-3h6l2 3h5v14H2z M16.5 14a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0',ship:'M5 18l-3-7 10-3 10 3-3 7 M6 9V5h12v4m-8-4V2h4v3 M12 8v9 M2 21q2-2 5 0t5 0 5 0 5 0',close:'M4 4l16 16M20 4 4 20',play:'M6 3l14 9-14 9z',note:'M5 2h10l4 4v16H5zM14 2v6h5M9 13h6m-6 4h4',swap:'M4 8h16l-4-4M20 16H4l4 4',arrow:'M6 18 18 6M7 6h11v11',down:'M5 9l7 7 7-7',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',pin:'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0'};
const ic=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+line[k]+'"/></svg>';
const B=(code,text,cl='',alt='',pressed=null)=>'<button type="button" class="'+cl+'" data-tour="'+code+'"'+(alt?' aria-label="'+alt+'" title="'+alt+'"':'')+(pressed!==null?' aria-pressed="'+pressed+'"':'')+'>'+text+'</button>';
const pic=(n,alt)=>'<img src="'+window.PICTURES[n]+'" alt="'+alt+'" draggable="false">';
const word=(k,val)=>'<div class="talk-kicker"><i></i>'+k+'<span>/</span>'+val+'</div>';

const toggles=(list,selected,name)=>'<div class="pickrow">'+list.map((t,i)=>B(name+i,t,'','',i===selected)).join('')+'</div>';
const explainer=(title,text)=>'<div class="explain"><b>'+title+'</b><p>'+text+'</p></div>';
const cards=[
 ['技能','技能在什么时机被使用？','看使用频率，再回看当时的情境，区分“没看懂”和“没有合适的机会”。'],
 ['路线','六个人都选中路，先看什么？','回看玩家做选择的那一刻。是中路更快，还是侧路入口太难发现？下一轮只改入口提示。'],
 ['节奏','对局为什么会停下来？','标出交战停滞的时段，回看前后的角色分工和地图动线，再决定先验证哪一个改动。']
];
const planner=[
 ['16:00','出发前','检查电量和存储卡','提前半小时，把还来得及处理的事放在最前面。'],
 ['16:30','到现场','留下一张远景和一个细节','站在海边，只读一句与拍摄有关的提示。'],
 ['18:00','回家后','今天哪一刻的光最好看？','用一个问题收尾，留下自己写的回忆。']
];
const meeting=[
 ['01','选岗位','游戏策划','选一段你根据试玩反馈改过规则的经历。'],
 ['02','写经历','你具体改了哪一步？','把情境、目标、个人行动和结果分开讲。'],
 ['03','再复述','用一分钟讲清这次改动','复述后，补上面试官可能追问的一个细节。']
];
const flow=[
 ['01','问题定义','先写下玩家在哪一步停了下来。'],
 ['02','方案比较','对照多种方案，排除不符合玩法约束的建议。'],
 ['03','原型验证','在 Unity 里验证最值得尝试的一处改动。'],
 ['04','反馈迭代','记录试玩现象，再决定保留、修改或撤回。']
];
const shots=[
 [[-.74,1.49,1.31],[.14,1.441,-2.35],55],
 [[-.188,1.624,1.619],[-1.37,.904,.31],49],
 [[1.227,1.458,1.954],[2.98,1.34,1.27],48],
 [[-1.343,1.294,-1.08],[-2.12,1.076,-2.102],47],
 [[-.189,1.623,1.676],[-3.106,1.66,.119],61],
 [[1.54,1.589,5.385],[.034,1.545,12.63],57],
 [[1.423,1.583,3.194],[3.065,1.541,3.46],58]
];

export function createBrief({enterStudio,openDemo,enterTalk,closePanel,fullCV,prefs}){
 const root=document.getElementById('talk'),app=document.getElementById('app');
 const get=q=>root.querySelector(q);
 let short=false;
 const route=()=>short?[0,1,2,5]:[0,1,2,3,4,5];
 let active=true,chapter=0,product=0,cv=false,choice='',price=25,card=1,split=false,cycle=0,started=0,rendered=-1,stamp=0;
 const current=()=>chapter===3&&product?6:chapter;
 const name=i=>i===3&&product?'面试辅助器':labels[i];
 const turn=()=>name(chapter);
 let from,to,needPose=true,lastDims='',painted=false;
 root.innerHTML='<div class="talk-back"></div><header class="talktop"><div class="wordmark">'+
   B('start','<svg viewBox="0 0 56 40" aria-hidden="true"><path d="M5 17 13 5h11L15 17M51 17 43 5H32l9 12M4 16h19l-1 11-4 4H9l-4-4L4 16zm29 0h19l-1 11-4 4h-9l-4-4-1-11zM23 20h10"/><path d="m11 25 4-5m26 5 4-5"/></svg><b>STUDIO <span>10</span></b>','','回到开场')+
   '<span class="idname">温东霖</span></div><nav aria-label="演示操作">'+B('cv',ic('note')+'<span>对照简历</span>','t-cv','对照简历 C',false)+
   B('room',ic('world')+'<span>自由探索</span>','t-room','进入工作室')+B('fullscreen',ic('full'),'t-full','全屏 F')+'</nav></header>'+
   '<div class="story"><div id="narrative"></div><section id="support" aria-label="讲解展示"></section></div>'+
   '<footer class="talkfooter"><div class="travelinfo"></div><nav id="spine" aria-label="自我介绍章节"></nav><div class="paging"></div></footer>'+
   '<div id="livechapter" role="status" aria-live="polite"></div>';
 const titlebox=get('#narrative'),support=get('#support');
 function body(){
  const quick=chapter<4&&chapter>0?B('demo',ic('play')+['','走进厦门沙盘','体验玩具道具反馈',product?'打开练习台':'体验日程流程'][chapter],'explore'):'';
  const flip=chapter===3?B('product',ic('swap')+(product?'换讲私人管家':'换讲面试辅助器'),'alternate'):'';
  if(chapter===0)return '<div class="lead-name"><div class="roman">WEN DONGLIN</div><h1>温东霖<span>.</span></h1>'+
   '<div class="lead-role">游戏策划 <i></i> <span>Game AI</span> · 关卡 · 战斗</div></div>'+
   '<div class="school"><div><b>南洋理工大学</b><span>GDAT 硕士在读　·　Game AI 方向</span></div>'+
   '<div><b>厦门大学</b><span>数字媒体技术学士</span></div></div>';
  const content=[
  null,
  ['开放世界','模拟经营','厦门玩具城市','再接一单，还是去看海？','目标是 1∶1 复刻厦门，让玩家在城市里自由安排生活。','时间有限。有人愿意多赚一笔钱，也有人愿意为一次夜航放下手里的工作。'],
  ['竞技玩法','系统与战斗策划','美食卡通 FPS','3v3 里，六个角色如何分工？','我设计了六名差异化角色和主动技能，用角色定位表、技能规则和地图动线把分工落到原型里。','试玩时，我会回看玩家做了什么，再调整角色职责和地图节奏。'],
  product?['产品探索','求职工具','面试辅助器','团队做了很多，我做了什么？','一段项目经历里，求职者最容易漏掉个人做过的决定。','用岗位问题串起经历梳理、复述与追问。']:['产品设计','生活工具','AI 私人管家','提醒结束后，日程还能留下什么？','从计划一天，到记住一天。用一次海边拍摄，串起行前准备、现场提醒和回忆留存。','我的出发点是让提醒贴近当下，也让人愿意回来翻看。'],
  ['内容运营','用户反馈','实习经历','把模糊的反馈，变成可检查的问题。','在红果短剧，我结合点击、完播和用户反馈分析内容节奏，把高频质检问题整理成统一检查项。','这段经验也影响着我看试玩的方式。我会先找出玩家停顿的那一步。'],
  ['游戏策划','工作方法','我的策划方法','从一次停顿，找到下一次改动。','我用 AI 比较多套方案，自己筛选，再用 Unity 原型和试玩反馈验证。','可以继续看厦门的经济循环，或聊聊 3v3 角色设计。']
  ][chapter];
  const [tag,role,title,focus,lead,desc]=content;
  return word(tag,role)+'<h1>'+title+'</h1><h2>'+focus+'</h2><p>'+lead+'</p><p>'+desc+'</p>'+
    (chapter===5?'<div class="jump-end">'+B('chapter1','厦门经济循环 '+ic('arrow'),'explore')+B('chapter2','3v3 角色设计 '+ic('arrow'),'explore')+'</div>':'<div class="jump-end">'+quick+flip+'</div>')
 }
 function island(){
   if(!choice)return '<div class="example city-example"><div class="photohero">'+pic(9,'工作室里的厦门沙盘')+'<span>站内经济循环示意</span></div>'+
    '<div class="example-pad"><div class="timebar">夜间　/　最后一次行动</div><h3>你有 40 枚城市币</h3><div class="choices-tour">'+
     B('photo',ic('cam')+'<span>接旅拍<small>收入 35 币</small></span>')+B('boat',ic('ship')+'<span>坐末班船<small>票价 25 币</small></span>')+
    '</div></div></div>';
   if(choice==='flip')return '<div class="example lab"><div class="example-pad"><div class="timebar">规则示意　/　时间的机会成本</div><h3 id="eq"></h3><p id="explanation"></p>'+
    '<label for="fare">船票价格 <output for="fare" id="fee"></output></label><input type="range" min="0" max="50" step="5" id="fare" value="'+price+'">'+
    '<div class="tickmarks"><span>免费</span><span>原价 25</span><span>50 币</span></div><div class="context" id="hypothesis"></div>'+B('again','←　按原价重新选','textonly')+'</div></div>';
   const boat=choice==='boat';
   return '<div class="paper-ticket '+(boat?'':'warm')+'"><div class="stub">厦门玩具城市 <span>XM　/　04</span></div><div class="punched"><h3>'+(boat?'末班渡轮票':'旅拍回执')+'</h3><b>'+(boat?'已登船':'已交片')+'</b></div><p>'+(boat?'你坐在船尾，看着双子塔一层层亮起来。':'你替游客拍下了晚霞，错过了最后一班船。')+'</p>'+
    '<div class="perfs"></div><div class="money"><div>剩余城市币 <strong>'+(boat?'15':'75')+'</strong></div><div>本次心情 <strong>'+(boat?'+32':'+0')+'</strong></div></div>'+
    B('flip',(boat?'翻看票背':'翻看背面')+' <span>两种结局差多少？ ↻</span>','flip')+B('again','←　换一个选择','textonly')+'</div>'
 }
 function updateFare(){
   const yes=price<=40;
   get('#eq').textContent=yes?'两种结局相差 '+(price+35)+' 枚币':'钱包里只有 40 枚币';
   get('#explanation').textContent=yes?(price?'票价是 '+price+' 币，':'即使免费，')+'坐船还会错过 35 币的收入。作为交换，玩家多得 32 点心情。':'票价超出预算，玩家失去了坐船的选项。';
   get('#fee').textContent=price+' 币';
   get('#hypothesis').textContent=yes?'想验证的问题　票价变化后，买得起票的玩家里有多少人愿意坐船？':'观察时要把“买不起”和“不想买”分开，否则会低估夜航的吸引力。'
 }
 function routeMap(){
   const edge=(side,colour)=>{
     const lines=[-1,0,1].map(i=>{
       const y=90+24*i,ey=90+(split?62:16)*i;
       const path=split&&i?'M38 '+y+' H74 Q86 '+y+' 104 '+(y+19*i)+' T141 '+ey+' H245':
                   'M38 '+y+' H75 C120 '+y+' 121 '+ey+' 165 '+ey+' H245';
       return '<path d="'+path+'" pathLength="1"/><circle cx="38" cy="'+y+'" r="6" fill="#11202d"/><circle cx="245" cy="'+ey+'" r="6" fill="currentColor" class="arrived"/>'
     }).join('');
     return '<g transform="'+(side?'translate(540 0) scale(-1 1)':'translate(0 0)')+'" color="'+colour+'" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round">'+lines+'</g>'
   };
   const label=split?'双方各有三名角色，分别走上、中、下三路':'双方六名角色集中走中路';
   return '<div class="photohero routes"><div class="route-top"><b>3v3　/　路线假设示意</b>'+B('split',ic('swap')+(split?'看集中':'看分路'),'','',split)+'</div>'+
    '<svg class="routes-plot" role="img" aria-label="'+label+'" viewBox="0 0 540 180">'+
    '<path d="M24 90H516 M40 68H74Q85 68 105 48T141 28H399Q415 28 435 48T466 68H500 M40 112H74Q85 112 105 132T141 152H399Q415 152 435 132T466 112H500" fill="none" stroke="#324c60" stroke-width="26" stroke-linecap="round"/>'+
    '<rect x="16" y="49" width="508" height="82" rx="21" fill="#284055"/><rect x="96" y="61" width="348" height="58" rx="14" fill="#304b5e"/>'+
    '<path d="M270 6V174M146 28H394M146 152H394M146 90H394" stroke-dasharray="4 5" stroke="#91aabd" opacity=".67" stroke-width="2"/>'+
    edge(0,'#6de9f9')+edge(1,'#ffb16b')+'</svg></div>';
 }
 function food(){
   const [,t,d]=card===1&&split?['路线','分开走，就能证明分工有效吗？','要把路线和技能使用放在一起看。换了路线之后，角色是否获得了更合适的技能使用时机？']:cards[card];
   return '<div class="example bite">'+(card===1?routeMap():'<div class="photohero">'+pic(11,'工作室内的玩具汉堡街机')+'<span>站内道具示意</span><div class="vs"><b>3<em>v</em>3</b><span>6 名角色　/　竞技原型</span></div></div>')+'<div class="example-pad">'+
    toggles(cards.map(v=>v[0]),card,'food')+explainer(t,d)+'<div class="fine">站内小游戏演示食材反馈，不含 3v3 对局。</div></div></div>'
 }
 function assistant(){
   const seq=product?meeting:planner,[clock,,title,text]=seq[cycle];
   return '<div class="example"><div class="photohero">'+pic(product?13:10,turn()+'的工作室展品')+'<span>交互流程示意</span></div><div class="example-pad">'+
    toggles(seq.map(v=>v[1]),cycle,'phase')+'<div class="promptline"><b>'+clock+'</b><span>'+title+'</span></div><p>'+text+'</p></div></div>'
 }
 function experience(){
  return '<div class="experience"><div class="where"><strong>字节跳动 · 红果短剧</strong><span>2025.08 – 09</span></div>'+
   '<div class="figures"><div><b>2,000<sup>+</sup></b><span>部短剧</span></div><div><b>200<sup>+</sup></b><span>名艺人</span></div><div><b><small>约</small>50<small>%</small></b><span>整体质检效率提升</span></div></div>'+
   '<div class="pathline">问题归类 <i>→</i> 统一检查项 <i>→</i> 批量评估</div>'+
   '<div class="where tv"><strong>福建广播电视台</strong><span>2024.08 – 09</span></div><p>1 个月完成 10+ 条旅游宣传视频及图文内容，练习用镜头节奏和信息层级讲清故事。</p></div>'
 }
 function method(){
  return '<div class="workflow">'+flow.map(([n,h,t])=>'<div><em>'+n+'</em><section><b>'+h+'</b><p>'+t+'</p></section></div>').join('')+'</div>'
 }
 const matching=()=>[['edu'],['city'],['food'],[product?'prep':'life'],['intern','tv'],['method','tools']][chapter];
 function excerpt(){
   const tags=matching();
   return '<div class="cv-paper"><div class="cv-title"><b>温东霖　/　游戏策划</b><span>简历节选</span></div>'+
   tags.map(k=>k==='edu'?'<h3>教育背景</h3>'+data.degree.map(([place,major,status])=>'<div class="uni"><b>'+place+'</b><p>'+major+'　'+status+'</p></div>').join(''):k==='tools'?'<p class="skills">'+data.tools+'</p>':'<h3>'+data[k].title+'</h3><div class="branch">'+data[k].tag+'　'+(data[k].time||'')+'</div>'+data[k].lines.map(v=>'<p>'+v+'</p>').join('')).join('')+
   '<div class="cv-links">'+B('page','完整简历 '+ic('arrow'))+B('cv','返回展示 '+ic('swap'))+'</div></div>'
 }
 function renderExample(){
   support.hidden=!cv&&chapter===0;
   support.innerHTML=cv?excerpt():[()=>'',island,food,assistant,experience,method][chapter]();
   if(get('#fare'))updateFare()
 }
 function render(){
   root.dataset.at=chapter;root.classList.toggle('compare',cv);
   get('.t-cv').setAttribute('aria-pressed',String(cv));get('.t-cv span').textContent=cv?'返回展示':'对照简历';
   titlebox.innerHTML=body();
   renderExample();
   get('.travelinfo').innerHTML='<div class="talk-speed">'+B('long','完整','','完整介绍 · 6 段',!short)+B('short','1 分钟','','精简介绍 · 4 段',short)+'</div><small>← →　翻页</small>';
   get('#spine').innerHTML=route().map(i=>B('chapter'+i,chapters[i],'','前往'+name(i)+'　'+(i+1),chapter===i)).join('');
   get('.paging').innerHTML=(chapter?B('prev',ic('back'),'prior','上一段'):'')+B(chapter===5?'room':'next',(chapter===0?'开始介绍':chapter===5?'探索工作室':'下一段')+ic('next'),'advance');
   get('#livechapter').textContent='第 '+(route().indexOf(chapter)+1)+' 段，'+turn()+(cv?'，简历对照':'');
   get('.story').scrollTop=0;
   if(rendered!==current())needPose=true;
 }
 function step(i){
  if(!Number.isInteger(i)||i<0||i>=6)return;
  if(!route().includes(i))short=false;
  if(i===1&&chapter!==1){choice='';price=25}
  if(i===2&&chapter!==2){card=1;split=false}
  if(i===3&&chapter!==3)cycle=0;
  chapter=i;render()
 }
 function exit(demo){
  if(!active)return;
  active=false;root.hidden=true;app.inert=false;document.body.classList.remove('presenting');
  if(demo)openDemo(demo);else enterStudio(chapter,product)
 }
 function enter(){
  if(active)return;
  enterTalk();active=true;root.hidden=false;app.inert=true;document.body.classList.add('presenting');
  needPose=true;rendered=-1;lastDims='';render()
 }
 async function fullscreen(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await document.documentElement.requestFullscreen()
  }catch{get('.t-full').textContent='F11'}
 }
 function act(k){
  if(k.startsWith('chapter'))return step(+k.slice(7));
  if(k==='short'||k==='long'||k==='speed'){
   short=k==='short'||k==='speed'&&!short;
   if(!route().includes(chapter))chapter=0;
   return render()
  }
  if(k==='next')return step(route()[route().indexOf(chapter)+1]);
  if(k==='prev')return step(route()[route().indexOf(chapter)-1]);
  if(k==='start'){cv=false;return step(0)}
  if(k==='room')return exit();
  if(k==='demo')return exit(['','city','food',product?'practice':'plan'][chapter]);
  if(k==='page')return fullCV(matching()[0]);
  if(k==='fullscreen')return fullscreen();
  if(k==='cv'){cv=!cv;return render()}
  if(k==='product'){product=1-product;cycle=0;return render()}
  if(['boat','photo','flip','again'].includes(k)){choice=k==='again'?'':k;price=25}
  if(k==='split')split=!split;
  if(k.startsWith('food'))card=+k.slice(-1);
  if(k.startsWith('phase'))cycle=+k.slice(-1);
  renderExample()
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-tour]');if(!el)return;
  const action=el.dataset.tour;el.blur();act(action);
  if(e.detail===0&&active&&['food','phase','split'].some(k=>action.startsWith(k)))get('[data-tour="'+action+'"]')?.focus({preventScroll:true})
 });
 root.addEventListener('input',e=>{if(e.target.id==='fare'){price=e.target.valueAsNumber;updateFare()}});
 document.addEventListener('fullscreenchange',()=>{get('.t-full').setAttribute('aria-pressed',String(!!document.fullscreenElement))});
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
  const k=e.key.toLowerCase();
  if(!active){if(k==='t'&&!e.repeat&&!e.target.matches('input,textarea,select,[contenteditable=true]')){e.preventDefault();e.stopImmediatePropagation();closePanel();enter()}return}
  if(document.querySelector('#panel[open]'))return;
  if(e.target.matches('input')&&['arrowright','arrowleft','home','end','arrowup','arrowdown'].includes(k))return;
  if(e.target.closest('button')&&k==='enter')return;
  const op=({'arrowright':'next','arrowdown':'next','pagedown':'next',' ':'next','enter':'next','arrowleft':'prev','arrowup':'prev','pageup':'prev','home':'start','end':'chapter5','c':'cv','f':'fullscreen','s':'speed','backspace':'prev'})[k];
  if(!op&&!/^[1-6]$/.test(k))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  act(op||'chapter'+(+k-1))
 },true);
 function frame(cam,room,renderer,time,w,h,motion){
   if(!active)return;
   const dims=w+'x'+h;
   if(needPose||dims!==lastDims){
    const [position,aim,fovy]=shots[current()],first=rendered<0||lastDims!==dims;
    lastDims=dims;
    const v=cam.clone();v.position.set(...position);v.lookAt(...aim);v.fov=fovy;
    from={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov};
    to={p:v.position,q:v.quaternion,f:v.fov};
    started=first||prefs.reduce?time-900:time;rendered=current();needPose=false;
    room.select([0,0,2,product?4:1,0,0][chapter],['厦门玩具城市','厦门玩具城市','美食卡通 FPS',product?'面试辅助器':'AI 私人管家','厦门玩具城市','厦门玩具城市'][chapter]);
   }
   const u=Math.max(0,Math.min(1,(time-started)/720)),t=u*u*(3-2*u);
   if(u===1&&time-stamp<(prefs.reduce?198:40)&&!needPose)return;
   stamp=time;
   cam.position.lerpVectors(from.p,to.p,t);cam.quaternion.slerpQuaternions(from.q,to.q,t);
   cam.fov=from.f+(to.f-from.f)*t;
   const ratio=w/h;cam.clearViewOffset();cam.aspect=ratio;
   if(chapter===0){
     if(ratio<1){cam.fov=80;cam.setViewOffset(w,h,0,h*.245,w,h)}
     else cam.setViewOffset(w,h,-w*.178,0,w,h)
   }
   cam.updateProjectionMatrix();room.update(prefs.reduce?0:motion,cam);renderer.render(room.scene,cam);
   if(!painted){painted=true;root.classList.add('live3d')}
 }
 const fallback=asset(window.HERO);
 get('.talk-back').style.backgroundImage='url("'+fallback+'")';window.HERO=null;
 function unavailable(){root.classList.remove('live3d');painted=false}
 app.inert=true;render();
 return {get active(){return active},enter,frame,unavailable}
}
