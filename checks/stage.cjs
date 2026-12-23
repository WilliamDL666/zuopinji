const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),assert=require("node:assert/strict");
process.chdir(path.resolve(__dirname,'..'));
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1366,height:768}}),errors=[];
  p.setDefaultTimeout(6500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(/https?:/.test(r.url().slice(0,6)))errors.push('network')});
  const go=sel=>p.locator(sel+':visible').first().click(),tour=k=>go('[data-tour="'+k+'"]'),use=k=>go('[data-a="'+k+'"]'),key=k=>p.keyboard.press(k),pause=t=>p.waitForTimeout(t);
  const at=i=>p.waitForSelector('#talk[data-at="'+i+'"]:visible'),status=()=>p.locator('#talk').getAttribute('data-at');
  await p.goto(pathToFileURL(path.resolve(process.argv[2]||'dist/index.html')).href);
  await at(0);await tour('short');
  assert.equal(await p.locator('#spine button').count(),4);
  for(let i of [1,2,5]){await key('PageDown');await at(i)}
  await key('PageUp');await at(2);await key('Home');await at(0);await key('s');
  await p.waitForSelector('#talk.live3d',{timeout:30000});
  await tour('fullscreen');await pause(240);console.log('fullscreen',await p.evaluate(()=>!!document.fullscreenElement));if(await p.evaluate(()=>!!document.fullscreenElement))await key('f');
  await key('c');
  for(let i=0;i<6;i++){
   await key(String(i+1));await at(i);await tour('page');assert.ok(await p.locator('#paper .matched').count()===1);await use('talk');await at(i);assert.equal(await p.locator('#panel[open]').count(),0);
  }
  await key('c');await key('2');await tour('demo');await use('trip:0');await use('trip:3');await use('trip:1');await use('trip:2');await use('quit');await at(1);
  await key('3');await tour('demo');await key('1');await key('Escape');await at(2);
  await key('4');await tour('demo');await use('schedule');await use('preview');await key('Escape');await at(3);
  await tour('product');await tour('demo');await p.locator('[data-note="0"]').fill('体验 T');await key('t');assert.equal(await p.locator('#panel[open]').count(),1);await use('close');await at(3);
  await tour('product');await tour('room');await use('list');await use('pickwork:3');await use('court');await use('decree:0');await use('close');await key('t');await at(3);
  await key('Home');
  for(const [width,height] of [[1920,1080],[1366,768],[1280,720],[1024,768],[931,700],[845,390],[768,1024],[360,800],[320,653]]){
   await p.setViewportSize({width,height});await pause(140);let h=[];
   for(let j=1;j<=6;j++){
    await key(String(j));
    let dim=await p.evaluate(()=>{
     const wrap=document.querySelector('.story');
     const els=[...document.querySelectorAll('#talk button,#talk h1,#talk h2,#talk p,#talk strong,#talk .where,#talk .pathline,#talk .vs')];
     return [wrap.scrollWidth-wrap.clientWidth,wrap.scrollHeight-wrap.clientHeight,els.filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.left<-.9||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)}).map(x=>x.textContent.trim().slice(0,15))]
    });
    if(dim[0]||dim[2].length)console.log('CLIP',width,j,dim);h.push(dim[1]);
    if((width===845&&j===2)||(width===320&&j===4)||(width===931&&j===5)||(width===1280&&j===2)||(width===1366&&j===1)){
     await pause(810);await p.screenshot({path:'checks/width'+width+'.jpg',quality:93});
    }
   }console.log(width,h.join(','))
  }
  assert.deepEqual(errors,[]);console.log('Presentation controls and six linked chapters passed.')
 } finally{await b.close()}
})().catch(e=>{console.log(e);process.exitCode=1})
