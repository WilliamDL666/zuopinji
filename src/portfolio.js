import {projects,A,row,action,pic} from './content.js';

const flow=[
 ['旅拍赚取收入','安排城市消费','收获一天心情'],
 ['确定一件事','预览时间提醒','留下回忆'],
 ['读取订单','选对食材','连续交付三单'],
 ['读奏报','权衡三项资源','回看年度得失'],
 ['选岗位抽题','分步写回答','复述与导出']
];
const areas=[2,1,3,6,7],areaNames=['厦门沙盘','电竞桌面','美食街机','皇城御案','面试练习台'];
const colors=['#87e7fb','#70f4d6','#ffb37a','#ffd38a','#90efdc'];
const kinds=['城市模拟','生活工具','玩具街机','帝王模拟','求职工具'];
const badge=i=>i>2?'交互示意':'站内原型';
function cover(i){
 return '<div class="slugshot">'+pic(i+9,projects[i].name+'的 3D 展品')+'<span>'+badge(i)+'</span></div>'
}
function process(i){
 return '<ol class="process">'+flow[i].map((v,j)=>'<li><em>0'+(j+1)+'</em>'+v+'</li>').join('')+'</ol>'
}
function walk(i,state){return state.mode==='roam'?A('go:'+areas[i],'走到'+areaNames[i]+'　↗','walkto'):''}
export function projectShelf(state){
 const i=state.work||0,p=projects[i],catalog=projects.map((v,j)=>{
  return '<button class="entry" data-a="pickwork:'+j+'" aria-pressed="'+(j===i)+'">'+
    pic(j+9,'')+'<span><small>0'+(j+1)+'　'+kinds[j]+'</small><b>'+v.name+'</b></span></button>'
 }).join('');
 return ['STUDIO 10　 /　 SELECTED WORKS','作品集',
   '<div class="catalog" style="--tone:'+colors[i]+'"><div class="shelf">'+catalog+'<button class="mobile-profile" data-a="bio">关于小霖　↗</button></div>'+
   '<div class="spotlight">'+cover(i)+'<div class="spotbody"><div class="category"><b>0'+(i+1)+'　/　05</b>　'+p.type+'</div>'+
   '<h3>'+p.name+'</h3><p>'+p.detail+'</p>'+process(i)+
   row(action(i),A('project:'+i,'设计拆解'),walk(i,state))+'</div></div></div>'+
   '<div class="shelfend"><span>温东霖　/　游戏策划 · Game AI</span><button data-a="resume">查看简历　↗</button></div>', 'collection']
}
const experiments=[
 {name:'同样四段时间，两种生活',paths:[
   ['旅拍优先','四次旅拍','结余 160 币 · 心情 0','20 枚起始资金加上四次 35 枚的收入，钱留在钱包里了。'],
   ['沿海一日','旅拍 → 渡轮 → 夜市 → 散步','结余 15 币 · 心情 65','一次旅拍覆盖大部分开销，渡轮和夜市花掉 40 枚。最后一段时间留给免费散步。'],
   ['慢慢逛','散步 → 夜市 → 散步 → 散步','结余 5 币 · 心情 45','第一次散步带来 12 点心情，后两次各得 6 点。同样的风景，第二次开始收益减半。']
 ]},
 {name:'同一次拍摄，三种提醒',paths:[
   ['出发前','16:00 · 准备','检查相机电量和存储卡','提醒还来得及补救的事。到了海边再发现没有带卡就晚了。'],
   ['到达时','16:30 · 现场','找一处远景，再靠近一个细节','提醒聚焦当前动作，减少停下来读屏的时间。'],
   ['回到家','18:00 · 回想','今天哪一刻的光最好看？','这时适合把清单换成一句问题。写下的回答可以在“我的回忆”里查看。']
 ]},
 {name:'一张订单的反馈顺序',paths:[
   ['读单','目标顺序','生菜 → 芝士 → 番茄','颜色和外形一起编码。即使分不清红绿，也能对照名称、数字和形状。'],
   ['点错','第一步先点了芝士','连击清零，目标仍是生菜','把失误的影响控制在当下。玩家保留已经放好的食材，能立刻纠正。'],
   ['交付','最后一步点中番茄','三件玩具组合成一个汉堡','完成后给出完整造型。最后一单结束时，还可以查看回合用时、最高连击和失误数。']
 ]},
 {name:'追踪春季决策',paths:[
   ['修水渠','春季拨出 22 两','夏季粮仓增加 14 石','水渠疏通来水，夏季奏报会提到这次投资。'],
   ['发种粮','春季拨出 12 石','夏季涨水仍需支出 8 石','民心先增加 16，夏天可调配的粮食随之变少。'],
   ['开集市','春季收入 20 两','夏季涨水仍需支出 8 石','国库储备增加，需考虑之后如何弥补民心损耗。']
 ]},
 {name:'同一个项目，三个岗位怎么问',paths:[
   ['游戏策划','关注机制','你改过哪条规则？','比较改动前后的行为，说明怎样兼顾新手和熟练玩家。'],
   ['产品经理','关注用户','最先解决的是谁的问题？','把一段用户反馈、一项取舍和一次验证串成一条线。'],
   ['游戏运营','关注参与','活动结束后，玩家为什么回来？','说清活动面向谁、在哪一步流失，以及下一次如何复盘。']
 ]}
];
export function experiment(i,j=0){
 const {name,paths}=experiments[i],a=paths[j];
 return '<div class="category">试一试　 /　 '+name+'</div>'+row(...paths.map(([t],k)=>A('example:'+k,t,j===k?'selected':'')))+
 '<div class="ex-result" aria-live="polite"><small>'+a[1]+'</small><b>'+a[2]+'</b><p>'+a[3]+'</p></div>'
}
export function caseStudy(i,state){
 const p=projects[i];
 return ['0'+(i+1)+' 　 / 　 '+p.type,p.name,
  '<div class="casehero" style="--tone:'+colors[i]+'">'+cover(i)+'<div><p>'+p.idea+'</p>'+row(action(i),A('list','全部作品'))+'</div></div>'+
  '<p class="scope">'+p.note+'</p><h3>'+p.question+'</h3>'+
  '<section class="experiment" data-work="'+i+'">'+experiment(i)+'</section>'+
  '<div class="reasoning">'+p.steps.map(([title,line],j)=>'<div><h4><em>0'+(j+1)+'</em>'+title+'</h4><p>'+line+'</p></div>').join('')+'</div>'+
  row(action(i),walk(i,state),A('project:'+((i+1)%5),'下一项　→'),A('resume','简历')),'wide study']
}
