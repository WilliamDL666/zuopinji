
// World space is measured in metres. All obstacles already include the walker's radius.
export const rear=4.68;
export const views=[
 [[.085,1.595,2.49],[.01,1.36,-1.7]],
 [[-.155,1.475,-.387],[-.125,1.322,-2.17]],
 [[1.24,1.646,.353],[-1.708,1.253,.225]],
 [[.416,1.553,.267],[3.089,1.647,.195]],
 [[.072,1.572,.264],[-.11,1.402,rear]],
 [[1.538,1.589,5.385],[.034,1.545,12.63]],
 [[-1.37,1.563,2.946],[-3.17,1.544,3.113]],
 [[1.423,1.583,3.194],[3.065,1.541,3.46]]
];
const rects=[
 [-4,-2.562,2.15,4.19],[2.56,4,2.474,4.468],
 [-4,.941,rear-.796,rear+.255],
 [2.338,4,rear-.25,rear+.255],
 [-4,-2.62,-2.242,2.279],[2.414,4,-1.926,2.674],
 [-3.7,-1.265,5.318,6.651],
 [2.397,3.7,6.436,7.93]
];
const rounds=[[-1.369,.314,1.063],[.853,-.91,.606],[-.548,6.887,.441]];
export function free(x,z){
 if(!Number.isFinite(x+z)||Math.abs(x)>3.109||z< -1.592||z>7.532)return false;
 for(const [a,b,c,d] of rects)if(x>a&&x<b&&z>c&&z<d)return false;
 for(const [a,b,r] of rounds)if((x-a)**2+(z-b)**2<r*r)return false;
 return true
}
function openLine(a,b){
 const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.037);
 for(let i=0;i<=n;i++){const t=n?i/n:1;if(!free(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t))return false}
 return true
}
export function nearby(x,z,r=.9){
 if(free(x,z))return {x,z};
 for(let d=.032;d<=r;d+=.032)for(let i=0;i<40;i++){
   const a=Math.PI*i/20,px=x+d*Math.sin(a),pz=z+d*Math.cos(a);
   if(free(px,pz))return {x:px,z:pz}
 }
}
export function advance(p,dx,dz){
 if(!free(p.x,p.z)){
   const fix=nearby(p.x,p.z,1.65)||{x:views[0][0][0],z:views[0][0][2]};
   p.x=fix.x;p.z=fix.z;
 }
 const n=Math.ceil(Math.hypot(dx,dz)/.043);
 for(let i=0;i<n;i++){
   let x=p.x+dx/n,z=p.z+dz/n;
   if(free(x,z)){p.x=x;p.z=z;continue}
   for(const [a,b,r] of rounds){
    if((x-a)**2+(z-b)**2>=r*r)continue;
    const d=Math.max(.001,Math.hypot(x-a,z-b));
    x=a+(x-a)*(r+.001)/d;z=b+(z-b)*(r+.001)/d
   }
   if(free(x,p.z))p.x=x;if(free(p.x,z))p.z=z;
 }
}
// Cache edges between neighbouring walkable cells. Query endpoints remain exact.
let grid,edges;
function precalculate(){
 grid=[null,null];edges=[[],[]];
 const index=new Map();
 for(let i=0;i<=32;i++)for(let j=0;j<=47;j++){
  const x=-3+.191*i,z=-1.536+.191*j;
  if(!free(x,z))continue;
  const here=grid.length,key=50*i+j;
  grid.push({x,z});edges.push([]);index.set(key,here);
  for(const d of [1,49,50,51]){
   const there=index.get(key-d);if(!there||!openLine(grid[here],grid[there]))continue;
   edges[here].push(there);edges[there].push(here)
  }
 }
}
export function route(start,goal){
 const end=nearby(goal.x,goal.z);if(!end)return [];
 if(openLine(start,end))return [end];
 // Shortest walk on a visibility graph, with support points at curved furniture and the doorway.
 if(!grid)precalculate();
 const nodes=grid.slice();nodes[0]={x:start.x,z:start.z};nodes[1]=end;
 const first=[];
 for(let j=2;j<nodes.length;j++)if(Math.hypot(start.x-nodes[j].x,start.z-nodes[j].z)<=.405)first.push(j);
 const done=new Set(),cost=new Map([[0,0]]),prev=[],queue=[0];
 const dist=(a,b)=>Math.hypot(nodes[a].x-nodes[b].x,nodes[a].z-nodes[b].z);
 const score=i=>cost.get(i)+dist(i,1);
 while(queue.length){
  let best=0;
  for(let i=1;i<queue.length;i++)if(score(queue[i])<score(queue[best]))best=i;
  const k=queue.splice(best,1)[0];if(k===1)break;done.add(k);
  for(const j of (k?[1,...edges[k]]:first)){
   if(done.has(j))continue;
   const d=dist(k,j);
   if(j===1&&cost.get(k)+d>=(cost.get(1)??Infinity))continue;
   const v=cost.get(k)+d;
   if(v>=(cost.get(j)??Infinity)||(!k||j===1)&&!openLine(nodes[k],nodes[j]))continue;
   prev[j]=k;cost.set(j,v);if(!queue.includes(j))queue.push(j)
  }
 }
 if(!prev[1]&&prev[1]!==0)return [];
 let path=[];for(let k=1;k!==0;k=prev[k])path.unshift(nodes[k]);
 const out=[];let here=start;
 while(path.length){
  let last=path.length-1;
  while(last>0&&!openLine(here,path[last]))last--;
  here=path[last];out.push(here);path=path.slice(last+1)
 }
 return out
}
