import {projectShelf,caseStudy} from './portfolio.js';
import {courtPage} from './court.js';
import {practicePage} from './practice.js';
export const additions=[
 {name:'皇帝成长计划',type:'游戏策划  /  帝王模拟',run:'court',
  detail:'做一年的君主。批阅四份奏报，看看春天拨下的银两，到了秋天会有什么回报。',
  idea:'以皇帝模拟为主题。作品集把一段治理过程浓缩成四季朝议。每次选择都会改变国库、民心和粮仓，有些回报要等到下个季节才兑现。',
  question:'如何让春天的一道旨意，在下一次决策中仍然有分量？',
  steps:[['先把代价摆上桌','春耕时，拨款修渠会占用国库，夏季来水时却能减少损失。批阅前可以直接比较三种办法的即时成本。'],['让后果回到剧情','夏天的奏报会重提春天的决定。修堤的代价会在秋收时兑现，粮仓的余量又影响冬季能做哪些选择。'],['允许玩家回看与重来','年终的起居注会列出四季选择与得失。下一局只改一道旨意，就能看出它是否真的改变了治理方向。']],
  note:'四季事件、数值和结局均为站内演示设计。可以重玩一次，只改春天的决定，再比较两份起居注。'},
 {name:'面试辅助器',type:'产品设计  /  求职工具',run:'practice',
  detail:'选一个目标岗位，抽一道面试题。跟着提示把一段项目经历整理成能讲清楚的回答。',
  idea:'面试时容易把“团队做了什么”和“我做了什么”混在一起。这里用一次模拟练习，把背景、目标、行动和结果拆成四个小问题，再把内容串成一段回答。',
  question:'如何帮助求职者说清自己的贡献，并留出继续追问的空间？',
  steps:[['按岗位转换视角','针对同一段经历，游戏策划关注规则，产品经理关注用户选择，游戏运营关注参与和回访。先选一个方向，减少找题的成本。'],['让空白变成具体问题','四个提示依次追问场景、目标、个人行动与结果。可以只写有依据的部分。缺少数据时，记录真实反馈或还需要验证的假设。'],['让回答可以带走','练习结束后看到整理稿和一道追问，可以返回改写、计时复述或导出文本。草稿只在这个页面打开期间临时保留。']],
  note:'此处为面试辅助场景的站内交互示意。题库、STAR 练习和复述流程为网站演示设计，未接入招聘系统或评分模型。'}
];

export const projects=[
 {name:'厦门玩具城市',type:'游戏策划  /  模拟经营',run:'play:city',detail:'走进海湾街区，在照相馆接单，再用今天的收入乘渡轮、逛夜市。',idea:'我想以 1∶1 复刻厦门为目标，让玩家能在这座线上城市里过自己的生活。经济循环要给人选择的余地，海边的散步和晚上的渡轮也应该值得专程去一趟。',question:'一天结束时，钱包最鼓的玩家会最开心吗？',steps:[['先给时间定价','试玩里，每天只有四段时间。接一单旅拍能拿到 35 枚城市币，代价是少一次闲逛或乘船的机会。'],['让钱回到城市','走近码头坐渡轮，或在夜市摊花掉今天的报酬，都能增加心情值。免费散步能让手头拮据的玩家继续探索。当天的路线会生成一张日记。'],['下一轮想验证','如果把连续工作的收入调高，玩家还愿意为看海留出时间吗？可以比较不同定价下选择体验的次数与结局分布。']],note:'站内体验只呈现一天的收支和心情变化。岛屿是示意沙盘，完整城市比例和长期经济系统属于项目目标。'},
 {name:'AI 私人管家',type:'产品设计  /  生活工具',run:'plan',detail:'把一句日常安排，变成一条提醒和一段可以找回的记忆。',idea:'我常常记得一趟旅行里拍过什么，却想不起当时为什么停下脚步。想让这个助手同时照顾出发前的准备和回来后的回忆。',question:'一次提醒完成后，这条日程还能做什么？',steps:[['出发前','选择一个意图，确认时间。管家整理准备事项、当天安排和回顾时机，允许用户再调整。'],['在现场','只保留与当下有关的一句提示。试玩里的提醒可以提前预览，避免要求访客开启通知权限。'],['回来后','留下一句感受，放进本地回忆。之后可以检查有多少人愿意主动翻看，或在哪一步选择放弃。']],note:'演示使用本地规则生成计划。没有接入云端模型、日历或系统推送，文字只保存在当前浏览器。'},
 {name:'美食卡通 FPS',type:'游戏设计  /  玩具街机',run:'play:food',detail:'读懂订单，按顺序点中三种玩具食材，完成一个汉堡。',idea:'这是一个设计了六名角色的 3v3 竞技玩法原型。站内选取道具反馈做一段独立示意，把食材、按钮和道具都做成玩具。玩家只看形状和颜色，也应该能在很短的时间里决定下一步。',question:'在快节奏画面里，玩家能一眼认出下一件道具吗？',steps:[['先读轮廓','波浪生菜、方形芝士、圆片番茄。三个物件的剪影不同，数字和名称给不便辨色的玩家第二条线索。'],['再读反馈','试玩里按订单顺序点中目标，正确的食材离开展台。点错不会整单重来，只重置连击。'],['让完成看得见','集齐配料后，整只玩具汉堡登场。下一轮可以观察点错最多的食材，调整颜色、轮廓和动效。']],note:'这里是为作品集制作的短回合反应游戏，展示第一人称视角与玩具道具反馈，不含 3v3 对局。'},...additions];
export const names=['工作室全景','电竞桌面','沙盘与旅行','手办与街机','个人收藏墙','海景露台','皇城御案','面试练习台'];
export const titles={emperor:'皇帝成长计划',interview:'面试辅助器',city:'厦门玩具城市',pc:'电竞电脑',rig:'水冷主机',ai:'AI 管家',food:'美食街机',album:'旅行照片墙',camera:'摄影与旅行',luna:'露娜 · 天际线',seat:'电竞椅',glasses:'小霖的眼镜',phones:'耳机与麦克风',bay:'窗外的厦门',cv:'个人简历',arg:'梅西 · 阿根廷',marvel:'漫威收藏',light:'电竞灯带',plant:'窗边绿植',door:'前往露台',pilot:'小霖的旅行机器人',shutter:'露台相机'};
export const A=(a,t,type='')=>'<button data-a="'+a+'" class="action '+type+'">'+t+'</button>';
export const row=(...args)=>'<div class="buttons">'+args.join('')+'</div>';
export const pic=(i,desc='',cls='')=>'<img draggable="false" class="cover '+cls+'" src="'+window.PICTURES[i]+'" alt="'+desc+'">';
export const action=i=>A(projects[i].run,['▶　直接游玩','体验管家　↗','▶　直接游玩','▶　四季朝议','开始练习　↗'][i],'primary');
const para=t=>'<p>'+t+'</p>';
export const snip=(i,x,y,w,h,desc)=>'<div class="cut" style="--ar:'+((i===5?.8:1.7778)*w/h)+'"><img src="'+window.PICTURES[i]+'" alt="'+desc+'" style="width:'+100/w+'%;left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%"></div>';
const snaps=[
 ['山谷的第一束光',.215,.11,.23,.118,'把远山压成一层层深浅不同的蓝，画面里就能看见清晨的空气。'],
 ['海边的白浪',.477,.12,.142,.093,'拿浪花当分界线，等白色刚好把海水和沙滩分开。'],
 ['红瓦屋顶',.337,.247,.272,.105,'一眼就能认出一座城的，有时只是一小片屋顶的颜色。'],
 ['夜幕前的球场',.632,.271,.093,.104,'比起赛场中央，我也想拍下人群从四面八方汇到一起的样子。'],
 ['日落航线',.448,.37,.196,.095,'让夕阳留在画面中央，等一艘船划过它的倒影。'],
 ['棕榈与天空',.658,.118,.144,.133,'用叶子给天空围出一个取景框。']
];
const label=s=>'<p class="note">'+s+'</p>';
function snapshot(j){const [title,...v]=snaps[j];return snip(2,...v.slice(0,4),title)}
const inspect=i=>A('shot:'+i,'放大查看');
export function menu(k,prefs){
 const id=['city','ai','food','emperor','interview'].indexOf(k);
 const take=i=>A('go:'+i,'切换到'+names[i]);
 if(id>=0){
  const p=projects[id];return [p.type+(id>=3?'　·　交互示意':''),p.name,pic(id+9,p.name+'的房间展品')+para(p.detail)+row(action(id),A('project:'+id,'查看设计'),id===1?A('journal','我的回忆'):A('list','全部作品'))+label(p.note)]
 }
 const about=A('bio','关于小霖'),index=A('list','作品集');
 if(k==='light')return ['LIGHTING　 /　 3D','工作室灯光',pic(0,'工作室灯带','strip')+para('切换灯带、电脑灯环和沙盘边缘的发光色。选好以后会进入 3D 漫游。')+row(A('tint:0','冰川蓝',prefs.tint===0?'primary':''),A('tint:1','日落橙',prefs.tint===1?'primary':''),A('tint:2','电光紫',prefs.tint===2?'primary':''))];
 if(k==='plant')return ['STUDIO　 /　 BREAK','休息一下',snip(2,.121,.321,.208,.283,'相机旁的绿植')+para('放下手里的事，给眼睛放个假。要不要挑一张旅行照，或者去海边散个步？')+row(A('gallery','翻看旅行照','primary'),A('play:city','去厦门散步'))];
 if(k==='pc')return ['DESKTOP　 /　 01','选择一款体验',pic(1,'电竞桌面','strip')+projects.map((p,j)=>'<div class="game-row"><div><b>'+p.name+'</b><small>'+(j>=3?'交互示意  /  ':'' )+p.type+'</small></div>'+action(j)+'</div>').join('')+row(index,take(1))];
 if(k==='rig'||k==='seat'||k==='glasses'||k==='phones'){
  const desc={rig:'我把这台带三圈冷光的水冷主机摆在窗边。想先体验哪个项目？',seat:'拉近镜头，坐到我的工作台前。',glasses:'眼镜和经常换色的头发，是两个很容易认出我的特征。',phones:'我常在《三角洲行动》里听队友报点，也喜欢研究模拟经营里慢慢积累的成就感。'};
  return ['STUDIO　 /　 10',titles[k],(k==='rig'?snip(1,.719,.165,.281,.616,'水冷主机'):k==='glasses'?snip(1,.046,.65,.222,.236,'眼镜与相机'):k==='phones'?snip(1,.157,.28,.199,.481,'耳机与麦克风'):pic(0,'电竞椅','strip'))+para(desc[k])+row(k==='seat'?A('go:1','坐到桌前','primary'):A('item:pc','选择游戏','primary'),about,k==='glasses'?A('resume','查看简历'):index)]
 }
 if(k==='luna')return ['COLLECTION　 /　 01','露娜 · 黑「天际线」',pic(5,'天际线主题的静态收藏手办','figure')+para('我喜欢《三角洲行动》。把这张角色收藏画放进暖光展柜，刚好能看清银灰发束、披风和蓝紫色涂装。')+row(A('shot:5','查看手办特写','primary'),A('item:food','旁边的美食街机'))+label('纸本收藏画 · AI 辅助创作的静态示意图')];
 if(k==='arg')return ['COLLECTION　 /　 10','阿根廷 · 梅西',snip(4,.544,.239,.146,.36,'阿根廷 10 号球衣与金杯')+para('这件蓝白 10 号留给梅西。桌下的足球、架上的金杯，还有照片墙里的球场，都和我喜欢的阿根廷队有关。')+row(A('snap:3','去看球场','primary'),A('matchPlan','安排一次看球'),about)];
 if(k==='marvel')return ['COLLECTION　 /　 03','漫威宇宙',snip(4,.665,.26,.12,.348,'漫威漫画与收藏摆件')+para('如果一件道具能把不同的故事串起来，我就会想再把它找出来看一遍。我的漫威收藏里放了一张宇宙主题封面和一只宝石手套。')+row(A('shot:4','查看收藏墙','primary'),A('item:arg','另一件收藏'))];
 if(k==='cv')return ['PROFILE　 /　 CV','温东霖的简历',para('厦门大学数字媒体技术学士，南洋理工大学 GDAT 硕士在读，Game AI 方向。')+row(A('resume','在线阅读','primary'),download(),about)];
 if(k==='bay')return ['XIAMEN　 /　 BLUE HOUR','窗外的厦门',pic(6,'厦门蓝调海湾')+row(action(0),inspect(6),A('gallery','旅行相册'))];
 if(k==='door')return ['TERRACE　 /　 06','去露台吹吹风',para('门是开着的。你可以自己走过去，或让我带你到海边的机位。')+row(A('go:5','走到露台','primary'),A('go:0','回到工作室'))];
 if(k==='shutter')return ['CAMERA　 /　 06','拍下这一刻',para('调整朝向后，按 P 拍下眼前的实景。照片会隐藏所有界面和标记，可直接保存到本机。')+row(A('shutter','拍摄当前画面','primary'),A('gallery','看旅行相册'))];
 if(k==='pilot')return ['COLLECTION　 /　 XL 10','小霖的旅行机器人',para('它随身带了一台相机，脚下是闪着蓝光的里程刻度。转到背面可以看到散热格栅和双肩背带。')+row(A('inspect:pilot','拿起来看','primary'),A('item:luna','看看旁边的露娜'),A('go:5','去露台拍照'))];
 return ['PHOTO　 /　 WALL',titles[k]||'旅行照片墙',snip(2,.163,.057,.68,.491,'旅行照片墙')+para('我把旅行照片、球场和随身相机放在一起。选一张照片，看看取景时可以留下什么。')+row(A('gallery','翻看相册','primary'),A('plan','安排一次拍摄'),A('journal','我的回忆'))+label('墙上的照片为场景示意，未使用私人相片。')]
}
function download(){return '<a class="action" href="'+window.CV.pdf+'" download="温东霖-游戏策划-展示版.pdf">下载展示版 PDF ↓</a>'}
export function page(route,state){
 const [kind,raw]=route.split(':'),i=Number(raw),{prefs,mem,esc}=state;
 if(kind==='item')return menu(raw,prefs);
 if(kind==='list')return projectShelf(state);
 if(kind==='project')return caseStudy(i,state);
 if(kind==='court')return courtPage(state);
 if(kind==='practice'||kind==='recite')return practicePage(state,kind==='recite');
 if(kind==='bio')return ['PROFILE　 /　 XL','你好，我是温东霖。',pic(4,'个人收藏墙','strip')+para('大家叫我小霖。我本科就读于厦门大学数字媒体技术专业，目前在南洋理工大学读游戏设计、艺术与科技硕士，方向是 Game AI。我希望从事游戏策划，尤其是关卡和战斗玩法设计。')+para('我喜欢在《三角洲行动》里做几秒钟的决定，也能花很长时间经营一座城市。做作品时，我常想，是什么让玩家明天还愿意回来？')+para('离开电脑，我会带着相机旅行、看足球。我的主队是阿根廷，喜欢梅西，也追漫威。眼镜和染过的头发，是认出我的两个线索。')+row(A('resume','查看简历','primary'),A('list','五个项目'),A('go:4','看看收藏墙'),A('journal','我的回忆'))];
 if(kind==='resume')return ['PROFILE　 /　 CV','个人简历',row(download(),A('talk','回到讲解'),A('bio','关于我'))+'<div class="resume">'+window.CV.reader+'</div>'+row(download(),A('close','返回')),'wide'];
 if(kind==='shot')return ['STUDIO　 /　 概念图',i<5?names[i]:['手办特写','海湾夜色','环岛沙盘'][i-5],pic(i,'静态场景特写','full')+row(A('prev','返回'),i<5?A('go:'+i,'前往这个视角'):A('list','作品集')),'lightbox'];
 if(kind==='gallery')return ['PHOTO　 /　 06','墙上的六张照片','<div class="photos">'+snaps.map(([t],j)=>'<button data-a="snap:'+j+'"><div class="photo-box">'+snapshot(j)+'</div><span>'+t+'</span></button>').join('')+'</div>'+label('旅行与摄影主题概念照，非本人实拍。')+row(A('shot:2','查看照片墙'),A('journal','我的回忆'))];
 if(kind==='snap')return ['PHOTO　 /　 0'+(i+1),snaps[i][0],snapshot(i)+para(snaps[i][5])+row(A('snap:'+(i+5)%6,'← 上一张'),A('saveSnap:'+i,mem['snap'+i]?'已收藏 · 看回忆':'收藏到回忆','primary'),A('snap:'+(i+1)%6,'下一张 →'))+label('示意照片 · '+(i+1)+' / 6')];
 if(kind==='journal'){
  const entries=Object.entries(mem).reverse();
  return ['LOCAL　 /　 MEMORIES','我的回忆',entries.map(([key,it])=>'<div class="memory">'+(key.startsWith('snap')?snapshot(+key.slice(4)):pic(it.pic,'纪念图'))+'<div><h4>'+esc(it.title)+'</h4>'+para(esc(it.line))+'</div></div>').join('')+(entries.length?'':para('相册还没有内容。体验一天厦门生活、做一个汉堡，或请管家记下今天。'))+label('只保存在当前设备的浏览器里。')+row(A('plan','打开管家','primary'),A('gallery','去照片墙'),entries.length?A('erase?','清空回忆'):'')];
 }
 if(kind==='erase?')return ['LOCAL　 /　 MEMORIES','确定清空回忆吗？',para('只会删除此作品集在当前浏览器保存的回忆，清空后无法恢复。')+row(A('prev','先保留','primary'),A('erase','清空回忆'))];
 if(kind==='settings')return ['CONTROLS　 /　 VIEW','显示与操作','<h4>自由漫游</h4>'+para('按住 W A S D 或前后左右方向键走动。按 Shift 加速。拖动画面环视，J L 左右转头，I K 上下看。F 切换鼠标环视，Esc 释放鼠标。')+para('也可以按住屏幕左下角的方向键，或在手机上拖动摇杆。点击地面自动走过去，按 1 到 8 走到指定地点，手动移动随时停止导航。')+'<h4>检查与留影</h4>'+para('点击物品或按 E 互动。T 回到面试讲解，M 打开作品集，P 拍摄当前实景，H 隐藏标记，R 复位。无法使用 WebGL 2 时提供定点预览和项目入口。')+'<h4>渲染画质</h4>'+row(...[['auto','自动'],['high','高清'],['fast','流畅']].map(([k,v])=>A('quality:'+k,v,prefs.quality===k?'selected':'')))+label('自动模式在走动或转头时调整渲染分辨率，停下后恢复清晰。拍照一直使用高清。')+row(A('reduce','减少动效 · '+(prefs.reduce?'开':'关')),A('tags','标记 · '+(prefs.tags?'显示':'隐藏')))+row(A('journal','我的回忆'),A('item:light','3D 灯光'),A('credits','图像与制作'))];
 if(kind==='credits')return ['STUDIO　 /　 10','图像与制作',para('基于小霖的项目描述和收藏偏好，用 Three.js 建立房间。定点画面、旅行示意照与收藏画面由 AI 辅助创作。露娜展品是静态图，不含游戏模型。')+para('《三角洲行动》、漫威和阿根廷队相关元素仅展示个人爱好。五项站内体验均为作品集演示。封面取景于工作室内的 3D 展品。')+row(A('go:0','工作室全景'),A('shot:5','手办特写'))];
 if(kind==='rules')return ['PLAY　 /　 0'+(state.game==='city'?1:3),'玩法',para(state.game==='city'?'按 WASD 或使用摇杆进入街区。走近照相馆、海滨步道、码头和夜市摊，按 E 或点按钮体验。拖动环视，R 复位。一天有四段时间，初始资金 20。接旅拍赚 35，坐渡轮花 25，夜市花 15，散步免费。同一种体验重复选择，心情收益会递减。拖动可以旋转沙盘。':'按 WASD 或使用摇杆移动，拖动画面调整视角，按 R 复位。按照下方订单从左到右点中三件食材，或按数字 1、2、3 选择对应的展台。点错会中断连击。连续完成三单，看看自己用了多久。打开此面板时计时暂停。')+row(A('close','继续试玩','primary'),A('quit','回房间'))];
}
export function photoMemory(i){return {title:snaps[i][0],line:snaps[i][5],pic:2}}
