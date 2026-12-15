import * as T from './assets/three.js'

export const cloth={
 id:113,title:'밸런스 랩',icon:'CircleDot',mins:2,
 desc:'노란 천의 네 모서리를 기울여 구슬을 결승점까지 굴려요.',
 rules:[
 '두 사람이 가로와 세로를 하나씩 맡아요. 각자 손을 떼면 천이 수평으로 돌아와요. 혼자서는 방향키, WASD 또는 휴대폰 기울기로도 조종할 수 있어요.',
 '불이 켜진 네 지점을 순서대로 통과하고 체크무늬 결승점에 도착하세요. 멈추려면 가운데 브레이크나 스페이스 바를 누르세요.',
 '구멍에 빠지면 4점을 잃고 최근 통과 지점에서 다시 출발해요. 45초를 넘으면 3초마다 1점씩 줄어요. 완주하면 최소 25점이에요.'
 ]
}
// Distances and velocities are expressed in fractions of the fabric side.
const stops=[[.16,.84],[.84,.84],[.84,.5],[.16,.5],[.16,.16],[.84,.16]]
const pits=[
 [.34,.699,.052],[.57,.925,.047],[.725,.686,.056],[.93,.59,.041],
 [.55,.595,.048],[.355,.395,.050],[.274,.292,.044],[.075,.393,.043],
 [.492,.254,.053],[.665,.074,.043],[.736,.316,.052]
]
const radius=.033,tau=Math.PI*2
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
const rgba=(r,g,b,a)=>'rgba('+r+','+g+','+b+','+a+')'
function paper(width,height=width){
 const c=document.createElement('canvas');c.width=width;c.height=height
 return c
}
function disk(g,x,y,r,fill,stroke,size=1){
 g.beginPath();g.arc(x,y,r,0,tau)
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.lineWidth=size;g.strokeStyle=stroke;g.stroke()}
}
function grad(g,x,y,a,b,stops){
 const f=g.createRadialGradient(x,y,a,x,y,b)
 for(const [p,c] of stops)f.addColorStop(p,c)
 return f
}
function line(g,pts,color,size){
 g.beginPath()
 pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
 g.strokeStyle=color;g.lineWidth=size;g.stroke()
}
const grips=[.22,.78]
function createFabric(){
 const tex=paper(1280),g=tex.getContext('2d')
 const base=g.createLinearGradient(0,0,1220,1280)
 ;[[0,'#ffce36'],[.23,'#ffdf52'],[.54,'#fbca29'],[.8,'#f9c127'],[1,'#dc8b15']].forEach(([p,v])=>base.addColorStop(p,v))
 g.fillStyle=base;g.fillRect(0,0,1280,1280)
 // Woven threads and long folds converge at the eight handles.
 let seed=648
 const random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 const image=g.getImageData?.(0,0,1280,1280)
 if(image?.data){
  const p=image.data
  for(let y=0,i=0;y<1280;y++){
   let row=Math.sin(y*1.71)*3+Math.sin(y*.136)*1.9
   for(let x=0;x<1280;x++,i+=4){
    const weave=((x%4)+(y%4)*2)%5
    const step=(weave===1?9:weave===4?-7:1)+row+(random()-.5)*15
    p[i]+=step*.68;p[i+1]+=step;p[i+2]+=step*.82
   }
  }
  g.putImageData(image,0,0)
 }
 g.save();g.scale(1.28,1.28)
 for(let edge=0;edge<4;edge++){
  for(let position of grips){
   for(let j=0;j<11;j++){
    g.save();g.translate(position*1000,0);g.rotate(-.95+j*.19+random()*.12)
    g.scale(1,8+random()*9)
    const w=9+random()*18
    disk(g,0,1,w,grad(g,0,1,0,w,[[0,'#7040042d'],[.4,'#a2730419'],[.64,'#fffcb72a'],[1,'#fff8dc00']]))
    g.restore()
   }
  }
  const seam=g.createLinearGradient(0,0,0,42)
  ;[[0,'#924904a1'],[.05,'#fff3ac9e'],[.37,'#d78b0a51'],[.52,'#8c4c044e'],[.59,'#fffa9c91'],[1,'#fffa9c00']].forEach(([a,v])=>seam.addColorStop(a,v))
  g.fillStyle=seam;g.fillRect(0,0,1000,42)
  g.setLineDash([7,4]);line(g,[[9,15],[991,15]],'#855310b0',2.7);line(g,[[9,14],[991,14]],'#ffed9c',1.3);g.setLineDash([])
  g.translate(1000,0);g.rotate(Math.PI*.5)
 }
 // An embossed herringbone weave, with fine lines disappearing below the course.
 g.save();g.globalAlpha=.17
 for(let row=0;row<23;row++)for(let col=0;col<23;col++){
  const x=col*41+49,y=row*41+49
  line(g,[[x-15,y-6],[x,y+5],[x+15,y-6]],'#f9f1bc',4)
  line(g,[[x-15,y],[x,y+11],[x+15,y]],'#b5760d',2)
 }
 g.restore()
 const route=stops.map(([x,y])=>[x*1000,y*1000])
 g.lineJoin='round';g.lineCap='round'
 line(g,route,'#57330332',122)
 line(g,route,'#fff0ada3',112)
 line(g,route,'#d9991245',85)
 g.lineCap='butt';g.setLineDash([13,11]);line(g,route,'#5b4019c4',5);g.setLineDash([])
 for(let i=1;i<route.length;i++){
  const [a,b]=route[i-1],[x,y]=route[i]
  g.save();g.translate((x+a)/2,(y+b)/2);g.rotate(Math.atan2(y-b,x-a))
  g.fillStyle='#483e27'
  for(let d of [-1,1]){
   g.beginPath();g.moveTo(d*11-7,-14);g.lineTo(d*11+7,0);g.lineTo(d*11-7,14);g.lineTo(d*11-15,14);g.lineTo(d*11-2,0);g.lineTo(d*11-15,-14);g.fill()
  }
  g.restore()
 }
 for(let i=0;i<route.length;i++){
  const [x,y]=route[i]
  disk(g,x,y+4,68,'#98501688')
  disk(g,x,y,66,'#08162a','#ffe8a0',4)
  disk(g,x,y,61,grad(g,x,y-12,5,75,[[0,'#3864a8'],[.8,'#0f1d38'],[1,'#080e1e']]),'#fcf8d2',4)
  disk(g,x,y,53,null,i===0?'#84e5d3':'#e5edf5',2)
  g.save();g.translate(x,y)
  if(i===5){
   g.beginPath();g.arc(0,0,48,0,tau);g.clip()
   for(let j=-3;j<3;j++)for(let k=-3;k<3;k++){
    g.fillStyle=(j+k)%2?'#faf5ea':'#10192e';g.fillRect(j*16,k*16,16,16)
   }
  }else{
   g.textAlign='center';g.textBaseline='middle'
   g.font='900 '+(i?67:22)+'px Arial, sans-serif'
   g.fillStyle=i?'#fff6d5':'#8affd9';g.fillText(i?String(i):'START',0,3)
  }
  g.restore()
 }
 for(const [u,v,d] of pits){
  const x=u*1000,y=v*1000,r=d*1000
  disk(g,x,y+3,r+7,'#7d430787','#ffe384',3)
  disk(g,x,y,r+5,'#452e1b')
  disk(g,x,y,r+3,'#a0671e','#f8eb9d',2)
  g.setLineDash([3.5,4]);disk(g,x,y,r+3,null,'#2e2821',2.4);g.setLineDash([])
  g.save();g.globalCompositeOperation='destination-out';disk(g,x,y,r,'#000');g.restore()
 }
 for(let i=0;i<4;i++){
  for(let x of grips){
   disk(g,x*1000,28,18,'#a05f19','#ffe8ad',3)
   disk(g,x*1000,28,14,'#293447','#dcddde',5)
  }
  g.translate(1000,0);g.rotate(Math.PI/2)
 }
 g.restore()
 return tex
}
function circleBoard(g,x,y,d,tone){
 g.save();g.translate(x,y);g.rotate(tone)
 disk(g,0,0,d,'#bc1230')
 g.beginPath();g.ellipse(0,0,d*.38,d,0,0,tau)
 g.fillStyle='#faeee0';g.fill()
 g.beginPath();g.ellipse(0,0,d*.22,d,0,0,tau);g.fillStyle='#fb5a33';g.fill()
 g.restore()
}
function flat(canvas,tex){
 const g=canvas.getContext('2d')
 let w=1
 return {
  resize(px){w=px;canvas.width=px;canvas.height=px;g.setTransform(px,0,0,px,0,0)},
  frame({u,v,rx,ry,roll,at,t,scale,spin}){
   g.clearRect(0,0,1,1)
   g.save();g.translate(.5,.5)
   const s=.885
   g.transform(s*(1-Math.abs(rx)*.042),s*rx*.035,s*ry*-.031,s*(.964-Math.abs(ry)*.045),0,0);g.translate(-.5,-.5)
   for(let i=0;i<4;i++){
    for(const x of grips){
     g.fillStyle='#142033';g.fillRect(x-.056,-.062,.112,.08)
     g.fillStyle='#365478';g.fillRect(x-.048,-.059,.096,.064)
     for(let j=-2;j<3;j++){g.fillStyle='#142336';g.fillRect(x+j*.017-.003,-.056,.006,.048)}
    }
    g.translate(1,0);g.rotate(Math.PI/2)
   }
   g.fillStyle='#7e4a0e';g.fillRect(0,.008,1,1)
   g.fillStyle='#040816';g.fillRect(0,0,1,1)
   for(const [x,y,d] of pits)disk(g,x,y,d+.002,grad(g,x,y,0,d,[[0,'#01040c'],[.8,'#0c1220'],[1,'#322922']]))
   g.drawImage(tex,0,0,1,1)
   const shift=g.createLinearGradient(0,0,1,1)
   shift.addColorStop(0,rgba(255,254,191,.08+.08*ry));shift.addColorStop(1,rgba(100,54,12,.1+.1*rx))
   g.fillStyle=shift;g.fillRect(0,0,1,1)
   for(let side=0;side<4;side++){
    for(let pos of grips){
     g.save();g.translate(pos,.02);g.rotate(.36*Math.sin(t*1.4+side)+.42*rx);g.scale(.13,.44)
     disk(g,0,0,1,grad(g,0,0,0,1,[[0,'#66480029'],[.46,'#fff9ac30'],[1,'#fff9ac00']]))
     g.restore()
    }
    g.translate(1,0);g.rotate(Math.PI/2)
   }
   for(let i=1;i<=at;i++){
    let [x,y]=stops[i]
    disk(g,x,y,.060,null,i===at?'#44ffdd':'#16ba9c',.008)
    if(i===at){
     disk(g,x,y,.072+.007*Math.sin(t*4),null,'#fff',.005)
     disk(g,x,y,.095,grad(g,x,y,0,.095,[[0,'#2efed500'],[.60,'#22eaca22'],[.75,'#47fff35a'],[1,'#28ddde00']]))
    }else{
     disk(g,x,y,.047,'#007a6c')
     line(g,[[x-.024,y],[x-.008,y+.017],[x+.025,y-.018]],'#fff',.011)
    }
   }
   const d=radius*scale
   if(d>.0001){
    const x=u,y=v-.008*scale
    disk(g,u+.013,v+.012,d*1.65,grad(g,u+.013,v+.012,0,d*1.65,[[0,'#17141a9e'],[.47,'#42210e66'],[1,'#57331200']]))
    circleBoard(g,x,y,d,spin+roll)
    disk(g,x,y,d,grad(g,x-d*.3,y-d*.4,d*.03,d*1.48,[[0,'#fff6ce6c'],[.45,'#e71e0000'],[.77,'#5603206b'],[.94,'#19021ece'],[1,'#ffd89e77']]))
    disk(g,x-d*.26,y-d*.44,d*.18,'#fff8eaee')
    disk(g,x+d*.33,y-d*.57,d*.067,'#fff8ea')
    disk(g,x,y,d,null,'#ffced18c',.002)
   }
   g.restore()
  },
  dispose(){}
 }
}
function stage(canvas,gl,tex){
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const scene=new T.Scene(),group=new T.Group()
 const camera=new T.OrthographicCamera(-1.145,1.145,1.145,-1.145,.1,20)
 camera.position.set(0,-.84,5);camera.lookAt(0,0,0);scene.add(group)
 const photo=paper(512,256),sky=photo.getContext('2d')
 const fill=sky.createLinearGradient(0,0,0,256)
 ;[[0,'#6ca3ec'],[.2,'#f5f6ff'],[.43,'#535d6c'],[.55,'#14213c'],[.65,'#c48820'],[.8,'#ffdb51'],[1,'#8c610e']].forEach(([p,c])=>fill.addColorStop(p,c))
 sky.fillStyle=fill;sky.fillRect(0,0,512,256)
 for(let i=0;i<10;i++){sky.fillStyle=i%3?'#f6f9ff':'#b5d7ff';sky.fillRect(8+50*i,33,34,44)}
 const environment=new T.CanvasTexture(photo)
 environment.colorSpace=T.SRGBColorSpace;environment.mapping=T.EquirectangularReflectionMapping
 const clothMap=new T.CanvasTexture(tex);clothMap.colorSpace=T.SRGBColorSpace;clothMap.anisotropy=Math.min(4,renderer.capabilities?.getMaxAnisotropy?.()||1)
 const make=(geo,mat,x=0,y=0,z=0,parent=group)=>{
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m
 }
 const surface=new T.PlaneGeometry(2,2,60,60)
 const layer=new T.MeshStandardMaterial({map:clothMap,roughness:.94,alphaTest:.55})
 make(surface,layer)
 const navy=new T.MeshStandardMaterial({color:0x263558,roughness:.65})
 const black=new T.MeshStandardMaterial({color:0x080e18,side:T.DoubleSide})
 const metal=new T.MeshStandardMaterial({color:0xdab86a,metalness:.54,roughness:.28})
 const chassis=new T.Group();group.add(chassis)
 const chrome=new T.MeshStandardMaterial({color:0x7591bb,metalness:.47,roughness:.3,envMap:environment,envMapIntensity:.52})
 const trim=new T.MeshStandardMaterial({color:0x334367,metalness:.46,roughness:.44})
 const pulse=new T.MeshBasicMaterial({color:0x6cfcff}),grape=new T.MeshBasicMaterial({color:0xba93ff})
 const rimLight=new T.MeshBasicMaterial({color:0xffd358})
 const parts=new Map()
 function piece(kind,mat,geometry){
  const key=kind+'-'+mat.id
  if(!parts.has(key))parts.set(key,{geo:geometry(),mat,items:[]})
  const node=new T.Object3D()
  parts.get(key).items.push(node)
  return node
 }
 function component(mat,x,y,z,w,d,h,rotation=0){
  const a=Math.cos(rotation),b=Math.sin(rotation)
  const p=piece('box',mat,()=>new T.BoxGeometry())
  p.position.set(x*a-y*b,x*b+y*a,z);p.rotation.z=rotation;p.scale.set(w,d,h);return p
 }
 function bezel(mat,x,y,z,r,tube){
  const ring=piece('rim'+tube,mat,()=>new T.TorusGeometry(1,tube,6,36))
  ring.position.set(x,y,z);ring.scale.setScalar(r)
 }
 // Neon tread lamps and graphite rail grips float just below the cloth.
 for(let edge=0;edge<4;edge++){
  const a=edge*Math.PI*.5,lamp=edge%2?pulse:grape
  component(navy,0,1.019,-.065,2.084,.117,.105,a)
  component(trim,0,1.023,-.013,2.09,.083,.026,a)
  component(chrome,0,1.006,.003,2.012,.011,.012,a)
  component(lamp,0,1.034,.009,1.985,.008,.014,a)
  for(let j=-3;j<=3;j++){
   component(chrome,j*.116,1.051,.005,.092,.021,.023,a)
   component(lamp,j*.116,1.051,.019,.067,.012,.004,a)
  }
  for(const pos of grips){
   const x=pos*2-1
   component(black,x,1.054,.01,.208,.136,.05,a)
   component(trim,x,1.052,.037,.19,.114,.012,a)
   for(let i=-2;i<=2;i++)component(chrome,x+i*.033,1.053,.05,.011,.084,.014,a)
   component(lamp,x,1.095,.06,.174,.012,.012,a)
   bezel(metal,x*Math.cos(a)-.944*Math.sin(a),x*Math.sin(a)+.944*Math.cos(a),.006,.028,.205)
  }
  for(let j=0;j<5;j++)component(lamp,.73+j*.056,1.051,.035,.027,.012,.007,a)
  for(let j=0;j<5;j++)component(lamp,-.73-j*.056,1.051,.035,.027,.012,.007,a)
  component(chrome,.997,.997,.014,.116,.116,.052,a)
  component(black,.997,.997,.046,.082,.082,.027,a)
  component(rimLight,.997,.997,.068,.049,.049,.018,a)
 }
 for(let [u,v,d] of pits){
  const x=u*2-1,y=1-v*2
  const throat=piece('tube',black,()=>new T.CylinderGeometry(1.05,.80,1,32,1,true))
  throat.scale.set(d*2,.26,d*2);throat.position.set(x,y,-.125);throat.rotation.x=Math.PI/2
  const base=piece('circle',black,()=>new T.CircleGeometry(1,32))
  base.scale.setScalar(d*1.82);base.position.set(x,y,-.248)
  bezel(metal,x,y,-.053,d*2,.046)
  bezel(grape,x,y,-.103,d*1.82,.052)
  bezel(trim,x,y,-.157,d*1.71,.038)
 }
 for(const {geo,mat,items} of parts.values()){
  const model=new T.InstancedMesh(geo,mat,items.length)
  items.forEach((node,i)=>{node.updateMatrix();model.setMatrixAt(i,node.matrix)})
  chassis.add(model)
 }
 const dial=new T.Group();group.add(dial)
 const dashes=new T.InstancedMesh(new T.BoxGeometry(.009,.027,.009),pulse,24)
 for(let i=0;i<24;i++){
  const a=i*tau/24,segment=new T.Object3D()
  segment.position.set(Math.cos(a)*.151,Math.sin(a)*.151,.003)
  segment.scale.set(i%3===0?1.75:1,i%3===0?1:.43,1)
  segment.rotation.z=a-Math.PI*.5;segment.updateMatrix();dashes.setMatrixAt(i,segment.matrix)
 }
 dial.add(dashes)
 const beacon=new T.PointLight(0x18ffe6,.033,.48,1.8)
 dial.add(beacon);beacon.position.z=.14
 const sparkMat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0xfffaf1})
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(.012),sparkMat,24)
 const part=new T.Object3D();sparks.frustumCulled=false
 group.add(sparks)
 for(let i=0;i<24;i++)sparks.setColorAt(i,new T.Color([0x64fff7,0xffe45a,0xa5b6ff,0xffffff][i%4]))
 let oldAt=1,popTime=-1,wasCelebrating=false
 const spinAxis=new T.Vector3(),increment=new T.Quaternion()
 let prevU=stops[0][0],prevV=stops[0][1]
 const markers=stops.map(([u,v])=>make(new T.TorusGeometry(.126,.008,8,56),new T.MeshBasicMaterial({color:0x81fff0}),2*u-1,1-2*v,.018))
 const halo=make(new T.TorusGeometry(.143,.0045,8,72),new T.MeshBasicMaterial({color:0xffffff}))
 const ballMap=paper(512,256),bctx=ballMap.getContext('2d')
 bctx.fillStyle='#eb122a';bctx.fillRect(0,0,512,256)
 for(const offset of [-1,1]){
  bctx.fillStyle='#fff8dc';bctx.fillRect(0,124+offset*21,512,8)
  bctx.fillStyle='#ff7d2e';bctx.fillRect(0,126+offset*14,512,4)
 }
 // Four little starbursts remain visible as the ball rolls between checkpoints.
 for(const cx of [64,192,320,448]){
  for(const cy of [72,184]){
   bctx.beginPath()
   for(let i=0;i<10;i++){
    const a=i*(tau/10)-tau/4,k=i%2?9:19
    bctx.lineTo(cx+Math.cos(a)*k*1.2,cy+Math.sin(a)*k)
   }
   bctx.closePath();bctx.fillStyle='#fff6b0';bctx.fill()
  }
 }
 const lacquer=new T.CanvasTexture(ballMap);lacquer.colorSpace=T.SRGBColorSpace
 const marble=make(new T.SphereGeometry(radius*2,44,32),new T.MeshPhysicalMaterial({map:lacquer,roughness:.19,metalness:.28,clearcoat:1,clearcoatRoughness:.11,envMap:environment,envMapIntensity:1.22}))
 const shade=paper(128),sh=shade.getContext('2d')
 disk(sh,64,64,64,grad(sh,64,64,0,64,[[0,'#341402bc'],[.43,'#3c1e058b'],[1,'#462a0c00']]))
 const shadowMap=new T.CanvasTexture(shade)
 const shadow=make(new T.PlaneGeometry(.26,.25),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
 scene.add(new T.HemisphereLight(0xffffff,0x7a88bb,1.53))
 const key=new T.DirectionalLight(0xfff6e9,1.46);key.position.set(-2.85,3.2,4.5);scene.add(key)
 const rim=new T.DirectionalLight(0xc8dbff,.73);rim.position.set(3.2,2.2,2);scene.add(rim)
 const vert=surface.attributes.position
 const folds=[]
 for(let i=0;i<vert.count;i++){
  const x=vert.getX(i),y=vert.getY(i)
  folds.push((.012*Math.sin(x*12+y*4)+.007*Math.cos(y*21+x*6))*(1-Math.abs(x))*(1-Math.abs(y)))
 }
 const sag=(x,y)=>-.048*(1-x*x)*(1-y*y)
 return {
  resize(size){renderer.setSize(size,size,false)},
  frame({u,v,rx,ry,roll,spin,t,scale,at,celebrate}){
   const x=u*2-1,y=1-v*2
   group.rotation.set(ry*.114,rx*.119,0)
   for(let i=0;i<vert.count;i++){
    const a=vert.getX(i),b=vert.getY(i),d=(a-x)**2+(b-y)**2
    vert.setZ(i,sag(a,b)+folds[i]*Math.sin(1.5*t+a*5+b*2)-.019*scale*Math.exp(-35*d))
   }
   vert.needsUpdate=true;surface.computeVertexNormals()
   const z=sag(x,y)
   marble.position.set(x,y,z+.059*scale-.011);marble.scale.setScalar(scale)
   const run=Math.hypot(u-prevU,v-prevV)
   if(run>.000001&&run<.10){
    spinAxis.set((v-prevV)/run,(u-prevU)/run,0)
    increment.setFromAxisAngle(spinAxis,run/radius)
    marble.quaternion.premultiply(increment).normalize()
   }
   prevU=u;prevV=v
   shadow.position.set(x+.021,y-.022,z+.019)
   shadow.scale.setScalar(scale)
   markers.forEach((m,i)=>{
    m.visible=i>0&&i<=at
    m.material.color.set(i===at?0x6affeb:0x339d85)
    m.position.z=sag(m.position.x,m.position.y)+.019
   })
   halo.position.copy(markers[at].position)
   halo.scale.setScalar(1+.052*Math.sin(t*4))
   dial.position.copy(halo.position)
   dial.rotation.z=t*.75;beacon.intensity=.033+.012*Math.cos(t*4)
   if(at!==oldAt||celebrate>0&&!wasCelebrating){
    if(t>0){sparks.position.copy(markers[oldAt].position);popTime=t}
    oldAt=at;wasCelebrating=celebrate>0
   }
   const age=t-popTime
   sparks.visible=age<.55
   if(sparks.visible){
    sparkMat.opacity=Math.max(0,1-age/.55)
    for(let i=0;i<24;i++){
     const a=i*2.4,d=.1+age*(.23+.08*(i%5))
     part.position.set(d*Math.cos(a),d*Math.sin(a),.02+age*(.87-.068*(i%3)-1.43*age))
     part.rotation.set(a,age*7,a);part.scale.setScalar(1.28-age)
     part.updateMatrix();sparks.setMatrixAt(i,part.matrix)
    }
    sparks.instanceMatrix.needsUpdate=true
   }
   renderer.render(scene,camera)
  },
  dispose(){
   const resources=new Set([clothMap,environment,lacquer,shadowMap])
   scene.traverse(o=>{if(o.isInstancedMesh)resources.add(o);if(o.geometry)resources.add(o.geometry);if(o.material)resources.add(o.material)})
   resources.forEach(item=>item.dispose());renderer.dispose();if(!gl.isContextLost())renderer.forceContextLoss()
  }
 }
}
const arrows={
 left:'M17 5L10 12L17 19M10 12H22',right:'M7 5L14 12L7 19M2 12H14',
 up:'M5 11L12 4L19 11M12 4V21',down:'M5 13L12 20L19 13M12 20V3',
 brake:'M8 6V18M16 6V18'
}
function control(dir,name){
 return `<button type="button" class="cl-key cl-${dir}" aria-label="${name}" data-cl="${dir}"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${arrows[dir]}"/></svg><span>${name}</span></button>`
}
export function mount({root,signal,finish,progress,sound,sensors,team}){
 root.innerHTML=`<section class="cl-wrap">
  <div class="cl-hud">
   <div><small>경과 시간</small><b class="cl-time">00:00</b></div>
   <div class="cl-gates">${[1,2,3,4,'도착'].map(n=>'<b>'+n+'</b>').join('')}</div>
   <div><small>구멍에 빠진 횟수</small><b class="cl-falls">0회</b></div>
  </div>
  <div class="cl-stage">
   <div class="cl-role cl-role-x"><strong><i>A</i>가로</strong><div>${control('left','왼쪽')}${control('right','오른쪽')}</div></div>
   <div class="cl-table"><canvas aria-label="노란 천의 출발점에서 1번부터 4번까지 차례로 지나 체크무늬에 도착하세요."></canvas><div class="cl-alert" hidden></div></div>
   <div class="cl-role cl-role-y"><strong><i>B</i>세로</strong><div>${control('up','위')}${control('down','아래')}</div></div>
   <div class="cl-brakes">${control('brake','브레이크')}</div>
  </div>
  <div class="cl-guide" aria-live="polite"></div>
 </section>`
 const find=selector=>root.querySelector(selector),table=find('.cl-table'),hud=find('.cl-gates'),guide=find('.cl-guide'),alert=find('.cl-alert')
 const clock=find('.cl-time'),loss=find('.cl-falls'),buttons=[...root.querySelectorAll('[data-cl]')]
 const board=find('.cl-stage')
 board.style.backgroundImage='radial-gradient(circle at 50% 50%,#14274e00 32%,#09112a26 61%,#020d2300 79%),radial-gradient(ellipse at 22% 44%,#1669b030,transparent 47%),radial-gradient(ellipse at 82% 47%,#994adb35,transparent 48%),radial-gradient(#9ec6ff1f .9px,transparent 1.1px)'
 board.style.backgroundSize='cover,cover,cover,20px 20px'
 const tex=createFabric()
 let canvas=find('canvas'),engine,side=700,using2d=false,stopped=false,raf,old=performance.now()
 function fallback(){
  if(engine)engine.dispose()
  using2d=true
  const alt=document.createElement('canvas');alt.setAttribute('aria-label',canvas.getAttribute('aria-label'));canvas.replaceWith(alt);canvas=alt
  engine=flat(canvas,tex);engine.resize(side)
 }
 try{
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!gl)throw Error('webgl2')
  engine=stage(canvas,gl,tex)
  canvas.addEventListener('webglcontextlost',e=>{if(!stopped){e.preventDefault();fallback()}},{signal})
 }catch{fallback()}
 function resize(){
  if(stopped)return
  const bounds=table.getBoundingClientRect()
  side=Math.round(clamp(Math.max(bounds.width,bounds.height)*Math.min(2,window.devicePixelRatio||1),360,1360))
  engine.resize(side)
 }
 const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null
 ro?.observe(table);window.addEventListener('resize',resize,{signal});resize()
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const pointers=new Map(),keys=new Set()
 const keyMap={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',Space:'brake'}
 const paused=()=>stopped||signal.aborted||document.hidden||!!document.querySelector('dialog[open]')
 let [u,v]=stops[0],vx=0,vy=0,rx=0,ry=0,spin=.46,roll=.32,t=0,elapsed=0,started=false,at=1,falls=0,drop=0,pit=null,celebrate=0
 let sx=0,sy=0,lastHint='',blink=0,sensorWait=false,wasPressed=false
 const blocked=()=>paused()||drop>0||celebrate>0
 // Radial dead zone avoids an abrupt axis change on the diagonal.
 const shape=(x,y)=>{
  const raw=Math.hypot(x,y)
  if(raw<=.09)return [0,0]
  const factor=Math.pow(clamp((raw-.09)/.91,0,1),1.15)/raw
  return [x*factor,y*factor]
 }
 const off=sensors?.on?.(e=>{
  if(blocked()||!sensors?.enabled?.()||!Number.isFinite(e.x)||!Number.isFinite(e.y))return
  ;[sx,sy]=shape(e.x,e.y)
  if(!sx&&!sy)sensorWait=false
 })
 function clear(){
  pointers.clear();keys.clear();sx=0;sy=0
  buttons.forEach(b=>b.classList.remove('cl-downkey'))
 }
 function dispose(){
  if(stopped)return
  stopped=true;cancelAnimationFrame(raf);clear();off?.();ro?.disconnect();engine.dispose()
 }
 signal.addEventListener('abort',dispose,{once:true})
 window.addEventListener('blur',clear,{signal})
 window.addEventListener('keydown',e=>{
  if(!keyMap[e.code]||e.metaKey||e.ctrlKey||e.altKey||blocked())return
  e.preventDefault()
  if(!e.repeat)keys.add(e.code)
 },{signal})
 window.addEventListener('keyup',e=>keys.delete(e.code),{signal})
 for(let button of buttons){
  button.addEventListener('pointerdown',e=>{
   if(blocked()||e.button!==0)return
   e.preventDefault();pointers.set(e.pointerId,button.dataset.cl)
   button.setPointerCapture?.(e.pointerId)
  },{signal})
  for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,e=>pointers.delete(e.pointerId),{signal})
  button.addEventListener('contextmenu',e=>e.preventDefault(),{signal})
  button.addEventListener('click',e=>{
   if(e.detail||blocked())return
   // A keyboard or assistive-technology activation gives a short controlled push.
   const dir=button.dataset.cl
   if(dir==='brake'){vx=vy=rx=ry=0;return}
   started=true
   vx+=dir==='left'?-.105:dir==='right'?.105:0
   vy+=dir==='up'?-.105:dir==='down'?.105:0
  },{signal})
 }
 function advance(){
  if(at===5){celebrate=.78;clear();sound('win');return}
  sound('hit');at++;blink=.55;vx*=.39;vy*=.39
 }
 // Spread completion credit over the four markers and the finish line.
 const stageScore=passed=>Math.max(5*passed,20*passed-4*falls-Math.floor(Math.max(0,elapsed-45)/3))
 let reported=0
 function fall(hole){
  sound('lose');falls++;pit=hole;drop=.89;clear();sensorWait=true
  loss.textContent=falls+'회'
 }
 function step(dt,a,b,brake){
  if(celebrate>0){
   celebrate-=dt
   if(celebrate<=0){
    const score=stageScore(5)
    dispose();finish(score,'완주 '+elapsed.toFixed(1)+'초 · 구멍 '+falls+'회 · 네 지점 모두 통과')
   }
   return
  }
  if(drop>0){
   drop=Math.max(0,drop-dt);u+=(pit[0]-u)*dt*14;v+=(pit[1]-v)*dt*14
   if(!drop){
    ;[u,v]=stops[at-1];vx=vy=rx=ry=0;clear()
   }
   return
  }
  if(!started){if(Math.abs(a)+Math.abs(b)>.035)started=true;else return}
  elapsed+=dt
  blink=Math.max(0,blink-dt)
  rx+=((brake?0:a)-rx)*(1-Math.exp(-dt*(brake?28:12)))
  ry+=((brake?0:b)-ry)*(1-Math.exp(-dt*(brake?28:12)))
  const friction=Math.exp(-(brake?26:4.9)*dt)
  vx=(vx+(brake?0:1.62*rx)*dt)*friction
  vy=(vy+(brake?0:1.62*ry)*dt)*friction
  // Shallow fabric bowls gently deflect the marble near a hole.
  for(let h of pits){
   const dx=h[0]-u,dy=h[1]-v,d=Math.hypot(dx,dy),rim=h[2]+.017
   if(d<h[2]*.81){fall(h);return}
   if(d<rim&&!brake){
    const f=(rim-d)*dt*14/d;vx+=dx*f;vy+=dy*f
   }
  }
  const speed=Math.hypot(vx,vy)
  if(speed>.395){vx*=.395/speed;vy*=.395/speed}
  u+=vx*dt;v+=vy*dt
  roll+=vy*dt/radius;spin+=vx*dt/radius
  if(u<.048||u>.952){u=clamp(u,.048,.952);vx*=-.28}
  if(v<.048||v>.952){v=clamp(v,.048,.952);vy*=-.28}
  const [gx,gy]=stops[at]
  if(Math.hypot(gx-u,gy-v)<.057)advance()
 }
 function hudUpdate(brake){
  const live=stageScore(celebrate>0?5:at-1)
  if(live!==reported){reported=live;progress?.(live)}
  const label=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(Math.floor(elapsed%60)).padStart(2,'0')
  if(clock.textContent!==label)clock.textContent=label
  ;[...hud.children].forEach((node,i)=>{
   node.classList.toggle('cl-pass',i<at-1||celebrate>0)
   node.classList.toggle('cl-target',i===at-1&&!celebrate)
  })
  const note=celebrate?'결승점 도착!':drop?'구멍에 빠졌어요. 최근 지점에서 다시 출발해요.':!started?(sensors?.enabled?.()?'가볍게 기울이거나 방향 버튼을 누르세요.':'한 명은 가로, 다른 한 명은 세로를 맡아 버튼을 길게 누르세요.'):brake?'브레이크 작동 중 · 손을 떼면 다시 움직여요.':sensorWait&&sensors?.enabled?.()?'기기를 수평으로 두고 다시 기울이세요.':at===5?'체크무늬 결승점까지 이동하세요.':at+'번 원으로 이동하세요. 멈추려면 브레이크를 누르세요.'
  if(note!==lastHint){guide.textContent=note;lastHint=note}
  const message=celebrate?'완주 성공':drop?'−4점':blink?(at-1)+'번 통과':''
  if(alert.textContent!==message){alert.textContent=message;alert.hidden=!message}
 }
 function frame(now){
  if(stopped)return
  const dt=clamp((now-old)/1000,0,.1);old=now
  if(paused()){clear();raf=requestAnimationFrame(frame);return}
  t+=dt
  const active=new Set([...pointers.values(),...[...keys].map(k=>keyMap[k])])
  const brake=active.has('brake')
  if(!sensors?.enabled?.()){sx=sy=0;sensorWait=false}
  if(active.size&&!wasPressed)sound('tap')
  wasPressed=active.size>0
  buttons.forEach(btn=>btn.classList.toggle('cl-downkey',active.has(btn.dataset.cl)))
  const axis=(lo,hi,val)=>active.has(lo)||active.has(hi)?Number(active.has(hi))-Number(active.has(lo)):sensorWait?0:val
  const ax=axis('left','right',sx),ay=axis('up','down',sy)
  const count=Math.ceil(dt*125)
  for(let i=0;i<count&&!stopped;i++)step(dt/count,ax,ay,brake)
  if(stopped)return
  const state={u,v,rx,ry,spin,roll,t:reduced?0:t,at,celebrate,scale:drop?clamp((drop-.46)/.43,0,1):1}
  try{engine.frame(state)}catch(error){if(using2d)throw error;fallback();engine.frame(state)}
  hudUpdate(brake);raf=requestAnimationFrame(frame)
 }
 hudUpdate(false);raf=requestAnimationFrame(frame)
}
