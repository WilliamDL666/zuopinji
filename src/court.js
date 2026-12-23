import {A,row,pic} from './content.js';
const years=[
 ['春','田亩待耕','开春河道淤塞，乡里希望官府帮一把。库银有限，如何安排？',[
  ['疏浚水渠','换取夏季水利',[-22,6,0]],
  ['发放种粮','让更多人下田',[0,16,-12]],
  ['开放春市','收取市租补库',[20,-5,0]]
 ]],
 ['夏','江水上涨','雨势未停。沿江几处堤岸松动，县里呈上三种办法。',[
  ['加固堤岸','保护秋收',[-24,5,0]],
  ['开仓安置','先照顾受困百姓',[0,18,-19]],
  ['临时征役','节省库银，赶筑堤岸',[4,-14,0]]
 ]],
 ['秋','新谷入市','谷价回落。田里的收成来了，朝廷要如何处置这季新粮？',[
  ['平价收粮','充实粮仓',[-18,5,25]],
  ['减免秋赋','百姓留粮过冬',[-9,18,0]],
  ['通商换银','用官粮充实国库',[27,-6,-13]]
 ]],
 ['冬','北地初雪','边郡来报，积雪封路。岁末最后一道旨意，该给谁？',[
  ['送粮入村','保住百姓口粮',[0,22,-24]],
  ['修筑驿道','让货物重新通行',[-23,12,5]],
  ['商队运粮','允许商人收取脚费',[8,-8,13]]
 ]]
];
const res=['国库','民心','粮仓'],unit=['两','','石'],season=['春','夏','秋','冬'];
const delta=(i,x)=>res[i]+(x>0?' +':' ')+x+unit[i];
const impacts=arr=>arr.map((v,i)=>v?delta(i,v):'').filter(Boolean).join('　');
const start=()=>({scores:[60,52,48],picks:[],lines:[],msg:'开局有 60 两库银和 48 石粮。每季批一道奏报，年末三项都达到 35 即可安稳过冬。'});
function outcome(a){
 if(Math.min(...a)>=50)return '百业兴旺';
 if(Math.min(...a)>=35)return '岁时安稳';
 return ['国库告急','民心思变','仓廪见底'][a.indexOf(Math.min(...a))]
}
export function courtAct(which,i,state,remember){
 const g=state.reign;
 if(which==='resetcourt'){state.reign=start();return}
 if(!g||g.picks.length>=4)return;
 const j=g.picks.length,choice=years[j][3][i];
 if(!choice||choice[2].some((v,k)=>g.scores[k]+v<0))return;
 const [name,,change]=choice;
 g.scores=g.scores.map((n,k)=>n+change[k]);g.picks.push(i);
 let after='';
 if(!j){
   const canal=i===0;g.scores[2]+=canal?14:-8;
   after=canal?'水渠引水灌田，夏季粮仓 +14 石。':'江水漫过田埂，夏季粮仓 −8 石。'
 }else if(j===1){
   const harvest=[22,5,12][i];g.scores[2]+=harvest;
   after=['新堤护住良田','部分田亩被淹','赶筑的堤岸起了作用'][i]+'，秋收粮仓 +'+harvest+' 石。'
 }else if(j===2){
   const support=g.scores[1]>=65;
   if(support)g.scores[0]+=9;
   after=support?'民心达到 65，商户主动捐出 9 两修路。':'民心不足 65，冬季驿道仍需朝廷筹款。'
 }
 g.msg=season[j]+' · '+name+'　'+impacts(change)+'。'+after;
 g.lines.push(g.msg);
 if(j===3)remember('court',{title:'皇帝成长计划 · '+outcome(g.scores),line:g.picks.map((n,k)=>years[k][3][n][0]).join(' → ')+'。'+g.scores.map((v,k)=>res[k]+' '+v+unit[k]).join('，')+'。',pic:12})
}
export function courtPage(state){
 const g=state.reign??=start(),j=g.picks.length,done=j===4;
 const report=done?null:years[j];
 const lead='<div class="courtlead">'+pic(12,'御案上的宫殿模型')+'<div><small>元年　/　'+(done?'岁末':season[j]+'季')+'</small><b>'+(done?outcome(g.scores):report[1])+'</b><span>'+season.map((t,i)=>'<i class="'+(j===i?'current':j>i?'past':'')+'">'+t+'</i>').join('')+'</span></div></div>';
 const stats='<div class="stores">'+g.scores.map((v,k)=>'<div class="'+(v<35?'scarce':'')+'"><small>'+res[k]+' '+unit[k]+'</small><b>'+v+'</b><i style="--value:'+Math.min(100,v)+'%"></i></div>').join('')+'</div>';
 let body='';
 if(done){
  body='<h3>起居注</h3><p>'+(Math.min(...g.scores)>=35?'三项储备都达到 35。'+(Math.min(...g.scores)>=50?'每项还都达到 50，百业兴旺。':'下次试试让每项都达到 50。'):'有一项低于 35。再来一年，试试调整春耕或秋收时的选择。')+'</p>'+
  '<ol class="record">'+g.lines.map(a=>'<li>'+a+'</li>').join('')+'</ol>'+row(A('resetcourt','再治一年','primary'),A('journal','查看回忆'),A('project:3','设计拆解'))
 }else{
  body='<p class="edict">'+g.msg+'</p><p>'+report[2]+'</p><div class="decrees">'+report[3].map(([name,info,change],n)=>{
   const deficit=change.findIndex((v,k)=>g.scores[k]+v<0);
   return '<button data-a="decree:'+n+'" '+(deficit>=0?'disabled':'')+'><span><b>'+name+'</b><small>'+info+'</small></span><span>'+impacts(change)+(deficit<0?'':' · '+res[deficit]+'不足')+'</span></button>'
  }).join('')+'</div><div class="courtfoot"><span>岁末目标　每项 ≥ 35</span>'+(j?A('resetcourt','重新开始'):A('project:3','设计拆解'))+'</div>'
 }
 return ['04　 /　 四季朝议　 ·　 交互示意','皇帝成长计划',lead+stats+body,'court wide']
}
