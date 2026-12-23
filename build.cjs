const fs=require("fs"),path=require("path"),esbuild=require("esbuild");
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8');
(async()=>{
 const pics=[];
 for(const file of fs.readdirSync("assets").filter(f=>f.endsWith(".webp")).sort()){
  pics.push("data:image/webp;base64,"+fs.readFileSync("assets/"+file).toString("base64"));
 }
 const cv={reader:read('assets/cv.html'),pdf:'data:application/pdf;base64,'+fs.readFileSync('assets/Xiaolin-CV.pdf').toString('base64'),img:'data:image/jpeg;base64,'+fs.readFileSync('assets/cv.jpg').toString('base64')};
 const {outputFiles}=await esbuild.build({absWorkingDir:__dirname,entryPoints:['src/main.js'],bundle:true,write:false,format:'iife',target:'es2020',charset:'utf8',minify:true,legalComments:'inline'});
 const html=read('src/index.html').replace('/*KITCSS*/',()=>read('kit.css')).replace('/*LOCALCSS*/',()=>read('src/room.css')+'\n'+read('src/showcase.css')+'\n'+read('src/brief.css')).replace('/*FOYER*/',()=>'data:image/webp;base64,'+fs.readFileSync('assets/foyer.preview').toString('base64')).replace('/*PICTURES*/',()=>'window.PICTURES='+JSON.stringify(pics)+';window.HERO="data:image/webp;base64,'+fs.readFileSync('assets/foyer.preview').toString('base64')+'";').replace('/*RESUME*/',()=>'window.CV='+JSON.stringify(cv)+';').replace('/*KITJS*/',()=>read('kit.js')).replace('/*LOCALJS*/',()=>outputFiles[0].text.replaceAll('</script','<\\/script'));
 fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);
 console.log('Built',html.length,pics.length);
})();
