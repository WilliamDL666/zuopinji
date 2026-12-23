const { chromium }=require('playwright'),fs=require('fs'),path=require('path');
process.chdir(__dirname);
const p=require('./src/profile.json');
const section=(title,t)=>'<div class="heading"><b>'+title+'</b><span>'+t+'</span></div>';
const school=p.degree.map(a=>'<div class="degree"><strong>'+a[0]+'</strong><span>'+a[1]+'</span><em>'+a[2]+'</em></div>').join('');
function block(key){
 const a=p[key];
 return '<section data-row="'+key+'"><div class="line"><strong>'+a.title+'</strong><span>'+a.tag+'</span><em>'+(a.time||'')+'</em></div>'+a.lines.map(t=>'<p>'+t+'</p>').join('')+'</section>'
}
const base='<div class="cvbase">'+section('教育背景','EDUCATION')+'<div data-row="edu">'+school+'</div>'+section('代表项目','PROJECTS')+['city','food','life','prep','vr'].map(block).join('')+section('实习经历','EXPERIENCE')+['intern','tv'].map(block).join('')+section('策划能力','WORKFLOW')+block('method')+'<div class="tech" data-row="tools">'+p.tools+'</div></div>';
fs.writeFileSync('assets/cv.html','<h3>温东霖　/　游戏策划</h3><p>'+p.focus+'</p>'+base);
const css=`
@page{size:A4;margin:0}*{box-sizing:border-box}body{font-family:"Microsoft YaHei","Microsoft YaHei UI",sans-serif;margin:0;color:#13293c;font-size:13.2px;line-height:1.53;background:#fff;-webkit-print-color-adjust:exact}
.page{width:210mm;height:296.8mm;padding:36px 46px 30px;border-top:6px solid #0b435b;position:relative}
.page:before{content:"";position:absolute;top:-6px;left:0;width:135px;height:6px;background:#16a6a9}
main{display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;gap:8px}
h1{margin:0;font-size:32px;letter-spacing:2px;line-height:1.35}h1 span{display:inline-block;vertical-align:middle;margin-left:12px;font-weight:550;font-family:Arial;font-size:13px;color:#076770;letter-spacing:.134em}
header>b{font-size:13px;font-weight:bold;color:#105266}
.contact{color:#34566a;padding:6px 0 7px;font-size:12.7px;letter-spacing:.025em;border-bottom:1px solid #aac6cd}
.heading{display:flex;align-items:center;gap:12px;margin:13px 0 6px}
.heading b{font-size:16px;font-weight:700;color:#0b4b60;letter-spacing:.1em;line-height:1.42;padding-left:10px;border-left:4px solid #169999}
.heading span{font:bold 10.5px Arial;letter-spacing:.16em;color:#167982}
.line,.degree{display:flex;align-items:baseline;gap:14px}
.line strong,.degree strong{font-size:14.4px;line-height:1.5}
.degree strong{min-width:160px}.degree{margin:2px 0}
.line span{color:#0d646e;font-size:12.65px}
.line em,.degree em{margin-left:auto;font-size:12px;color:#4b6678;white-space:nowrap;font-variant-numeric:tabular-nums;font-style:normal}
section+section{margin-top:9px}p{margin:3px 0 0;line-height:1.55;color:#253d50}
section p{padding-left:13px;position:relative}section p:before{content:"";position:absolute;background:#17888c;top:.68em;left:1px;width:4px;height:4px;border-radius:50%}
.tech{margin-top:10px;background:#eef6f6;color:#175061;padding:6px 10px;font-size:12.3px;font-weight:600}
.foot{position:absolute;bottom:21px;left:46px;right:46px;border-top:1px solid #c3d5db;display:flex;align-items:center;justify-content:space-between;padding-top:9px;font:600 10px Arial;letter-spacing:.13em;color:#446878}
`;
const html=(main,title)=>'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>'+title+'</title><style>'+css+'</style><body>'+main+'</body></html>';
const cv='<div class="page"><main><header><h1>温东霖<span>WEN DONGLIN</span></h1><b>'+p.focus+'</b></header><div class="contact">'+'南洋理工大学 GDAT 硕士在读　　/　　Game AI 方向　　/　　游戏设计作品集'+'</div>'+base+'</main><div class="foot"><span>WEN DONGLIN　　 /　　 GAME DESIGN</span><span>01　/　01</span></div></div>';
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const page=await b.newPage({viewport:{width:794,height:1123}});
  const file='assets/Xiaolin-CV.pdf',text=cv,title='温东霖 · 作品集简历';
   await page.setContent(html(text,title));
   const stat=await page.evaluate(async()=>{
    await document.fonts.ready;
    return [...document.querySelectorAll('.page')].map(e=>{
     const main=e.querySelector('main'),gap=()=>e.querySelector('.foot').getBoundingClientRect().top-main.getBoundingClientRect().bottom;
     let size=1;
     while(gap()<16&&size>.82){size-=.01;main.style.zoom=size}
     if(!e.classList.contains('script')){
       let margin=9;
       while(gap()>38&&margin<20){
        margin+=1;
        main.querySelectorAll('section + section').forEach(el=>el.style.marginTop=margin+'px')
       }
     }
     return [gap(),size]
    })
   });
   console.log(path.basename(file),stat);if(stat.some(([g])=>g<10))throw Error('overflow');
   await page.pdf({path:file,printBackground:true,preferCSSPageSize:true});
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
