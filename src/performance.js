// Turn embedded assets into reusable object URLs for the lifetime of this tab.
export function asset(url){
 const [head,data]=url.split(','),bytes=atob(data),out=new Uint8Array(bytes.length);
 for(let i=0;i<bytes.length;i++)out[i]=bytes.charCodeAt(i);
 return URL.createObjectURL(new Blob([out],{type:head.slice(5,-7)}))
}
export function scaler(canvas,prefs){
 let width=1,height=1,scale=1,slow=0,fast=0,lastBusy=-1e4,lastAdapt=0,renderer,quality,soft;
 function init(r,gl){
  renderer=r;
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  soft=!!debug&&/SwiftShader|llvmpipe|Software|WARP/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  quality=soft?.63:1
 }
 function apply(full=false){
  if(!renderer)return;
  const px=width*height;
  const high=Math.min(devicePixelRatio,1.65,Math.sqrt(2480000/px));
  const base=Math.min(high,1,Math.sqrt(840000/px));
  const next=full||prefs.quality==='high'?high:prefs.quality==='fast'?base*.78:Math.min(high,quality*Math.min(soft?1:1.35,devicePixelRatio,Math.sqrt((soft?720000:1920000)/px)));
  if(scale!==next||canvas.width!==Math.floor(width*next)||canvas.height!==Math.floor(height*next)){
   scale=next;renderer.setDrawingBufferSize(width,height,next);
  }
 }
 // Hysteresis avoids re-allocating the render buffer on individual slow frames.
 function adapt(now,ms,busy){
  if(!renderer)return;
  if(prefs.quality==='fast'){apply();return}
  if(prefs.quality!=='auto')return;
  if(busy){
   if(now-lastBusy<560&&ms>0){
    slow=ms>26?slow+1:0;fast=ms<19?fast+1:0;
    if(now-lastAdapt>720&&(slow>=5||fast>75)){
     quality=slow?Math.max(.49,quality-.13):Math.min(1,quality+.08);
     slow=fast=0;lastAdapt=now;
    }
   }
   lastBusy=now;apply()
  }else if(now-lastBusy>320)apply(true)
 }
 return {init,apply,adapt,resize(w,h){width=w;height=h;apply(prefs.quality!=='fast')}}
}
