const path=require('path'),{chromium}=require('playwright'),{pathToFileURL}=require('url'),assert=require('assert/strict'),fs=require('fs');
process.chdir(path.resolve(__dirname,'..'));
(async()=>{
 const mobile=process.argv[2]==='mobile',low=process.argv[2]==='low',prefix=mobile?'mobile':low?'lite':'desk';
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:860},hasTouch:mobile,deviceScaleFactor:1});
 const errs=[];
 p.setDefaultTimeout(6800);
 p.on('pageerror',e=>{console.log('ERROR',e.message,e.stack?.slice(0,320));errs.push(e.message)});
 p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&!m.text().includes('GL Driver'))console.log('log',m.text().slice(0,120))});
 p.on('request',r=>{if(/^https?:/.test(r.url()))errs.push('network')});
 if(low)await p.addInitScript(()=>{let g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...args){if(k==='webgl2')return null;return g.call(this,k,...args)}});
 const sleep=t=>p.waitForTimeout(t),jump=x=>p.locator('[data-tour="'+x+'"]:visible').first().click(),click=x=>p.locator('[data-a="'+x+'"]:visible').last().click(),key=k=>p.keyboard.press(k);
 async function shot(f,ms=530){
   await sleep(ms);const status=await p.evaluate(()=>{
    const s=document.querySelector('.story'),r=document.querySelector('#talk');
    const clipped=[...document.querySelectorAll('#talk button,#app #top button,#talk h1,#talk h2')].filter(btn=>{let b=btn.getBoundingClientRect();return b.width>2&&(b.right>innerWidth+.9||b.left<-.9||btn.scrollWidth>btn.clientWidth+2)}).map(btn=>btn.textContent);
    return [r.hidden?'room':r.dataset.at,s.scrollHeight-s.clientHeight,clipped]
   });
   console.log(f,...status);await p.screenshot({path:'checks/'+prefix+'-'+f+'.jpg',quality:93,timeout:22000})
 }
 await p.goto(pathToFileURL(path.resolve(process.argv[3]||'dist/index.html')).href);
 await p.waitForSelector('#talk[data-at="0"]',{timeout:20000});
 if(!low)await p.waitForSelector('#talk.live3d',{timeout:36500});
 await shot('start',810);
 await jump('next');await shot('city',800);await jump('boat');await shot('boat');
 await jump('flip');assert.match(await p.locator('#eq').innerText(),/60/);
 await shot('ticket');await p.locator('#fare').press('End');assert.match(await p.locator('#eq').innerText(),/40/);
 await jump('again');await jump('photo');assert.match(await p.locator('.money').innerText(),/75/);
 await jump('cv');await shot('cv');await jump('page');assert.ok(await p.locator('#paper .matched').count()===1);await shot('full');
 await click('close');await key('PageDown');await shot('cv-food');await key('c');await shot('food',900);await jump('split');assert.match(await p.locator('.routes-plot').getAttribute('aria-label'),/分别走/);await shot('split',800);await jump('food2');await jump('food0');
 await key('Space');await shot('ai');await jump('phase2');await shot('after');await jump('product');await shot('interview');await jump('product');
 await key('5');await shot('intern');await key('ArrowRight');await shot('end',1000);
 await jump('room');await shot('studio');await click('talk');assert.equal(await p.locator('#talk').getAttribute('data-at'),'5');
 await key('Home');await shot('restart',750);
 for(let i of [2,3,4,4]){
   await key(String(i));if(i===4&&await p.locator('#talk').getAttribute('data-last'))await jump('product');
   await jump('demo');await sleep(400);await shot('demo'+i+(i===4&&await p.locator('#talk').getAttribute('data-last')?'B':''));
   if(i<4)await click('quit');else{await click('close');await p.evaluate(()=>document.querySelector('#talk').dataset.last='1')}
   await p.waitForSelector('#talk:visible');assert.equal(await p.locator('#talk').getAttribute('data-at'),String(i-1))
 }
 await key('1');await jump('room');await click('resume');const [d]=await Promise.all([p.waitForEvent('download'),p.locator('#paper a[download]').first().click()]);assert.ok(fs.readFileSync(await d.path()).equals(fs.readFileSync('assets/Xiaolin-CV.pdf')));await click('close');await key('t');
 assert.deepEqual(errs,[]);console.log('Passed',prefix)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
