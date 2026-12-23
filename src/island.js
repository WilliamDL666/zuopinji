
import {T,PI,TAU,group,box,cyl,bead,hoop,bar,art,sign} from './primitives.js';
import {lit,alloy,random,edge,black,ice,amber,white,orange,down,pipe,ao,instance,glow} from './materials.js';
import {sail} from './bay.js';
function downtown(){
 const rng=random(100);
 const m=new T.MeshPhongMaterial({map:art(240,480,(c,w,h)=>{
  c.fillStyle='#163457';c.fillRect(0,0,w,h);
  for(let i=0;i<20;i++)for(let j=0;j<39;j++){
   c.fillStyle=rng()>.53?(rng()>.4?'#eeb269':'#ffde9a'):'#295890';c.fillRect(12*i,12*j,10,9)
  }
 }),specular:0x395170,emissive:0x11182a,shininess:86});m.userData.repeated=true;return m
}
function shore(a){return .515+.064*Math.sin(6*a)+.039*Math.cos(a*10)-.174*Math.exp(-((a-1.65)**2)*3)}
function terrain(g){
 const pts=[],colors=[],idx=[],nr=72,nc=16;
 const c=new T.Color();
 for(let i=0;i<=nr;i++){
  const t=i/nr,a=-.081+t*4.084;
  const inner=shore(a);
  for(let j=0;j<=nc;j++){
   const v=j/nc;
   let r=inner+(.992-inner)*v, y=.017+.087*Math.sin(v*PI)*(.358+.453*Math.sin(4*a)**2);
   if(j===0||i===0||i===nr||j===nc)y=-.002;
   pts.push(-Math.sin(a)*r,y,Math.cos(a)*r);
   c.setHex(j<3||i<3||i>nr-3?0x8c7662:((i+j)%5?0x254931:0x325536));colors.push(c.r,c.g,c.b);
   const k=i*(nc+1)+j;
   if(i<nr&&j<nc)idx.push(k,k+nc+1,k+1,k+1,k+nc+1,k+nc+2)
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
 const piece=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));piece.receiveShadow=true;g.add(piece);
 for(let r of [.635,.82]){
  const path=[];for(let j=0;j<87;j++){
   const a=.076+3.713*j/86,R=r+.027*Math.sin(6*a);
   const p=[-Math.sin(a)*R,.076,Math.cos(a)*R];path.push(p);
   if(j%2===0)cyl(g,lit(0xffd894),.003,.006,[-Math.sin(a)*(R+.012),.086,Math.cos(a)*(R+.012)],null,.003,6)
  }
  pipe(g,path,.012,alloy(0x51443c));pipe(g,path.map(([x,y,z])=>[x,y+.012,z]),.0013,amber)
 }
}
export function city(parent,pos,mini=false){
 const root=group(parent,pos),base=group(root),r=random(758);
 root.name='Island · Xiamen';base.name='Districts and bridges';
 const charcoal=alloy(0x242832);
 if(!mini){
  cyl(base,black,.613,.74,[0,-.55,0],null,.581,96);
  for(let i=0;i<86;i++){let a=TAU*i/86;box(base,charcoal,[.018,.76,.034],[.604*Math.sin(a),-.55,.604*Math.cos(a)],0,[0,a,0])}
  cyl(base,edge,.69,.045,[0,-.916,0],null,.69,80);
  hoop(base,ice,.666,.005,[0,-.89,0],down);ao(base,0,-.943,0,2.4,2.4);
 }
 cyl(base,charcoal,.942,.18,[0,-.10,0],null,1,96);
 cyl(base,edge,1,.028,[0,-.018,0],null,1,96);
 hoop(base,ice,1,.008,[0,-.006,0],down);hoop(base,black,.963,.008,[0,-.13,0],down);
 box(base,orange,[.092,.208,.045],[0,-.117,.999],.016,[.12,0,0]);cyl(base,black,.016,.018,[0,-.062,1.024],[PI/2,0,0]);
 for(let j=1;j<36;j++){
  const a=TAU*j/36,b=group(base,[0,0,0],a);cyl(b,j%3?edge:amber,.009,.016,[0,-.078,.981],[PI/2,0,0],.009,8)
 }
 const surface=art(512,512,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#0e7690');grad.addColorStop(.5,'#174568');grad.addColorStop(1,'#061e46');
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(let i=0;i<13000;i++){c.fillStyle=i%3===0?'#a0f1eb39':'#001a253c';c.fillRect(r()*w,r()*h,r()*8,r()*.8)}
 });
 const disc=new T.Mesh(new T.CircleGeometry(1,112),new T.MeshPhongMaterial({map:surface,bumpMap:surface,bumpScale:.002,specular:0x6288ab,shininess:57}));
 disc.receiveShadow=true;disc.rotation.x=-PI/2;base.add(disc);
 terrain(base);
 const ochre=alloy(0xc84125),clay=alloy(0x984329),chalk=alloy(0xbda791),cream=alloy(0xe7c58b),lamp=lit(0xffc488),roof=alloy(0xdf6934);
 const crowns=new T.IcosahedronGeometry(1,0),forest=[0x72a04e,0x356d40,0x284b31,0x225848].map(c=>new T.MeshLambertMaterial({color:c}));
 for(let i=0;i<189;i++){
  const a=(i%63)/63*3.787+.023+(r()-.5)*.031, band=Math.floor(i/63),rr=[.707,.887,.551][band]+.058*(r()-.5);
  const x=-Math.sin(a)*rr,z=Math.cos(a)*rr;
  if(band===2&&!(a>1.022&&a<2.23)||r()<.145)continue;
  if(Math.hypot(x+.218,z-.678)<.108)continue;
  const house=group(base,[x,.021,z],-a+PI+.209*r());
  const h=[.075,.066,.082][band]+r()**2*.072,w=.038+r()*.021;
  box(house,i%3?chalk:cream,[w,h,.052],[0,h/2,0]);
  for(const s of [-1,1]){
   box(house,[ochre,clay,roof][i%3],[.036,.005,.061],[s*.014,h+.006,0],0,[0,0,-s*.44]);
   for(let j=0;j<2;j++)box(house,j===0&&i%3===0?edge:lamp,[.008,.009,.054],[s*.012,h-.012-j*.017,0])
  }
  if(i%5===0)box(house,cream,[.006,.021,.009],[.014,h+.012,-.018])
 }
 for(let i=0;i<362;i++){
  const a=r()*3.88-.023;let rr=[.945,.769,.595,.5][i%4]+(r()-.5)*.032;
  if(rr<.61&&!(a>1.09&&a<2.225))rr=.947;
  const x=-Math.sin(a)*rr,z=Math.cos(a)*rr,h=.023+r()*.024;
  const tree=new T.Mesh(crowns,forest[i%4]);tree.position.set(x,rr>.929?.064:.086,z);tree.scale.set(h*.63,h,h*.639);tree.rotation.y=r()*6;tree.castShadow=true;base.add(tree)
 }
 // Low shoreline, gardens, lookout trees, pier and ferry terminal.
 const rock=new T.IcosahedronGeometry(1,1);
 const stone=[0x716156,0x937760,0x6b5d55,0xa18e76].map(color=>new T.MeshLambertMaterial({color}));
 for(let j=0;j<237;j++){
  const a=-.072+j*4.041/237,rr=shore(a)+.025*r(),xx=-Math.sin(a)*rr,zz=Math.cos(a)*rr;
  const m=new T.Mesh(rock,stone[j%4]);m.position.set(xx,.01,zz);m.scale.set(.019+r()*.013,.014+r()*.016,.02+r()*.016);m.rotation.set(.42*r(),a+.33*r(),r()*.34);base.add(m);
  if(j%4===1){
    const v=rr+.051;
    const crown=new T.Mesh(crowns,forest[j%3]);crown.position.set(-Math.sin(a)*v,.07,Math.cos(a)*v);crown.scale.set(.018,.033,.018);base.add(crown);
    cyl(base,ochre,.003,.056,[crown.position.x,.042,crown.position.z],null,.003,6)
  }
  if(j%3===0)cyl(base,lamp,.003,.031,[xx,.035,zz],null,.003,6);
 }
 for(let i=0;i<69;i++){
  const a=-.064+r()*.224,rr=.54+r()*.4;
  const piece=new T.Mesh(i%3?rock:crowns,i%3?stone[i%4]:forest[i%4]);
  piece.position.set(-Math.sin(a)*rr,.025+r()*.022,Math.cos(a)*rr);
  piece.scale.set(.023+r()*.025,.021+r()*.039,.02+r()*.031);base.add(piece)
 }
 const pier=group(base,[.014,.025,.634],1.765);
 box(pier,alloy(0x9b6951),[.238,.029,.062],[.093,0,0]);
 for(let i=0;i<14;i++){
  box(pier,cream,[.012,.008,.068],[i*.017-.017,.016,0]);
  if(i%3===0)for(let side of [-1,1])cyl(pier,black,.003,.052,[.017*i,.002,side*.028],null,.003,6)
 }
 box(pier,cream,[.067,.058,.06],[.019,.041,0]);box(pier,ochre,[.072,.008,.073],[.019,.076,0]);box(pier,lamp,[.047,.012,.063],[.019,.054,0]);
 for(let i=0;i<4;i++){
  const v=group(base,[.24+i*.084,.008,.511+.027*Math.cos(i*2)],.92);
  box(v,white,[.021,.01,.058],[0,0,0],.004);
  cyl(v,edge,.001,.068,[0,.037,0],null,.001,6);
  const sail=new T.BufferGeometry().setFromPoints([new T.Vector3(0,.011,.001),new T.Vector3(0,.063,.001),new T.Vector3(0,.011,.023)]);
  v.add(new T.Mesh(sail,new T.MeshBasicMaterial({color:i%2?0xff7c49:0xffedd3,side:T.DoubleSide})))
 }
 const bridge=t=>[-.491+t*.998,.029+.041*Math.sin(t*PI),-.299-.081*Math.sin(t*PI)];
 pipe(base,Array.from({length:22},(_,i)=>bridge(i/21)),.014,edge);
 for(let k of [-1,1]){
  const path=[];for(let i=0;i<=36;i++){
   const [x,y,z]=bridge(i/36);
   if(i%6===0&&k>0)cyl(base,edge,.008,y,[x,y/2,z]);
   const top=y+.008+.057*Math.abs(Math.sin(PI*3*i/36));
   bar(base,amber,[x,y,z+k*.011],[x,top,z+k*.011],.0019);path.push([x,top,z+k*.011])
  }
  pipe(base,path,.0022,amber)
 }
 const quay=group(base,[.57,0,-.32],.431),glass=downtown();
 cyl(quay,edge,.252,.026,[0,.009,0],null,.247,48);
 hoop(quay,amber,.235,.003,[0,.022,0],down);
 for(let i=0;i<13;i++){
  const x=.169*Math.sin(i*.49),z=.161*Math.cos(i*.49),h=.043+r()*.052;
  box(quay,i%3===0?cream:glass,[.049,h,.042],[x,.019+h*.5,z]);box(quay,lamp,[.049,.003,.046],[x,h+.013,z])
 }
 sail(quay,-.082,.015,.443,glass);sail(quay,.063,-.021,.396,glass);
 const light=group(base,[-.218,.059,.679]);
 cyl(light,cream,.037,.155,[0,.077,0],null,.02);
 for(let i=0;i<2;i++)cyl(light,ochre,.034-.006*i,.023,[0,.047+i*.061,0],null,.033-.006*i);
 cyl(light,black,.047,.009,[0,.156,0]);cyl(light,lamp,.023,.035,[0,.177,0]);cyl(light,ochre,.039,.033,[0,.211,0],null,.002);
 glow(light,[0,.175,.026],[.177,.158],'#ffba47',.6);
 const boat=group(root,[.04,.014,.18]);boat.userData.dynamic=true;
 box(boat,black,[.126,.015,.039],[0,0,0],.006);box(boat,cream,[.11,.016,.036],[0,.012,0],.004);
 box(boat,lamp,[.099,.013,.032],[0,.022,0]);box(boat,white,[.093,.007,.038],[0,.031,0]);box(boat,cream,[.04,.012,.025],[0,.039,0]);
 for(let k=0;k<9;k++)box(boat,charcoal,[.002,.014,.033],[(k-4)*.0105,.022,0]);
 instance(base);
 return {root,boat,update(t){
   const a=t*.29;
   boat.position.set(.157+.377*Math.sin(a),.012+.002*Math.sin(10*a),.18+.18*Math.cos(a));
   boat.rotation.y=Math.atan2(.18*Math.sin(a),.377*Math.cos(a));
 }};
}
export function islandScene(){
 const scene=new T.Scene(),rim=new T.DirectionalLight(0xffe6be,2.2);rim.position.set(-2,2,1);
 scene.add(rim,new T.HemisphereLight(0xffeedb,0x506490,1.69));
 scene.background=new T.Color(0x081320);const map=city(scene,[0,0,0],true);
 return {scene,map}
}
