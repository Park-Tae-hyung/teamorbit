import * as T from './assets/three.js'

// Four original one-screen events. Rendering and scoring share a metre-based playing field.
export const games=[
 [511,'네온 링 토스','빛나는 기둥을 향해 고리를 던지는 야간 축제예요.','Target','터치',100,[
 '좌우로 움직이는 고리의 점선이 노란 기둥과 겹칠 때 화면을 한 번 눌러요.',
 '기회마다 한 번만 던질 수 있어요. 기다리면 다음 기회로 넘어가요.',
 '10번 중 기둥에 걸리면 10점, 바로 옆에 닿으면 5점이에요.']],
 [512,'핀볼 슬라럼','굴러가는 은빛 공을 조종해 아치 사이를 질주해요.','Disc3','기울기',83,[
 '휴대폰을 살짝 기울이거나 화면을 좌우로 밀어 공을 움직여요.',
 '아치의 두 기둥 사이로 지나가세요. 중앙의 밝은 표시를 따라가면 쉬워요.',
 '아치 20개를 통과할 때마다 5점씩 받아요. 놓쳐도 바로 이어집니다.']],
 [513,'스타 골키퍼','날아오는 공을 두 손으로 막는 스타디움 승부예요.','Goal','터치',108,[
 '빛나는 원으로 슛이 날아옵니다. 원을 터치하거나 드래그해 장갑을 옮겨요.',
 '공이 닿을 때까지 그 위치를 지켜 세이브하세요.',
 '총 20번의 슛을 막을 때마다 5점씩 받아요.']],
 [514,'아이스 리바운드','패들을 움직여 퍽을 튕기고 별을 깨뜨려요.','Snowflake','터치',120,[
 '터치해 퍽을 출발시키고 화면을 좌우로 밀어 패들을 움직여요.',
 '패들의 가장자리로 맞히면 비스듬히 튕겨요. 놓치면 탭으로 다시 출발하세요.',
 '34초 동안 별 하나당 5점이에요. 별 10개를 모두 깨면 두 번째 세트가 열립니다.']]
].map(([id,title,desc,icon,control,art,rules])=>({id,title,desc,icon,control,art:'assets/cards/'+art+'.webp',rules,mins:1,dimension:true}))
const style=`
.fx8{height:100%;width:100%;isolation:isolate;position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;overflow:hidden;background:#071330;display:grid;grid-template-rows:auto 1fr auto;font-variant-numeric:tabular-nums;color:white;line-height:1.24}
.fx8>header,.fx8>footer{background:linear-gradient(110deg,#101b39,#0c1230);padding:12px max(14px,calc((100% - 760px)/2));text-align:center;z-index:1}
.fx8>header{border-bottom:1px solid #ffffff29}
.fx8Stats,.fx8>footer{display:flex;align-items:center;justify-content:space-between;gap:9px}
.fx8Stats b{font-size:clamp(24px,3.5vh,36px);letter-spacing:-.045em;color:var(--accent)}
.fx8Stats em,.fx8Stats span,.fx8>footer span{font-size:clamp(14px,2.1vh,18px);font-style:normal;font-weight:730}
.fx8Stats span,.fx8>footer span{color:#c8d5f3}
.fx8Timer{width:100%;background:#ffffff20;border-radius:8px;height:6px;margin:7px auto 0}
.fx8Timer i{display:block;width:100%;height:100%;transform-origin:left center;border-radius:8px;background:var(--accent)}
.fx8Play{position:relative;min-width:0;min-height:0;touch-action:none;overflow:hidden;cursor:crosshair}
.fx8Play canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fx8Hint{position:absolute;left:50%;top:3%;transform:translateX(-50%);width:max-content;max-width:94%;padding:9px 14px;font-size:clamp(13px,2vh,17px);font-weight:730;border:1px solid #fff3;border-radius:22px;background:#05132edf;color:#faffff;text-align:center;pointer-events:none}
.fx8Count{position:absolute;inset:0;display:grid;place-content:center;background:#08132c77;color:white;pointer-events:none;text-align:center;font-weight:900;font-size:clamp(54px,12vh,135px);text-shadow:0 0 44px var(--accent)}
.fx8>footer span{font-family:inherit;margin:0;letter-spacing:inherit}
.fx8>footer{margin:0;padding-block:12px max(13px,env(safe-area-inset-bottom));border-top:1px solid #ffffff24}
.fx8>footer b{font-size:clamp(17px,2.4vh,22px);color:var(--accent)}
@media(max-height:540px){.fx8>header,.fx8>footer span{font-family:inherit;margin:0;letter-spacing:inherit}
.fx8>footer{margin:0;padding-block:5px}.fx8Timer{margin-top:2px;height:4px}.fx8Hint{top:1%;font-size:12px;padding:3px 9px}.fx8Stats b{font-size:19px}.fx8>footer b{font-size:15px}}
`
const PI=Math.PI,tau=2*PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,v)=>a+(b-a)*v
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const accents=['#ffdf5c','#64fff2','#84ffae','#63e6ff']
function bitmap(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c
}
function gradient(c,h,colors){
 const g=c.createLinearGradient(0,0,0,h);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
}
function star(c,x,y,r,fill){
 c.beginPath()
 for(let i=0;i<10;i++){const t=i*PI/5-PI/2,l=i%2?r*.48:r;c.lineTo(x+l*Math.cos(t),y+l*Math.sin(t))}
 c.closePath();c.fillStyle=fill;c.fill()
}
function atmosphere(mode){
 return bitmap(1200,960,(c,w,h)=>{
  const col=[['#130f44','#651875','#fb5788'],['#081534','#373491','#47cbfb'],['#021b48','#1354a4','#77f8ff'],['#102362','#2c88ab','#baeaff']][mode]
  c.fillStyle=gradient(c,720,col);c.fillRect(0,0,w,h)
  for(let i=0;i<540;i++){
   const x=Math.random()*w,y=Math.random()*460
   c.fillStyle='rgba(255,255,255,'+Math.random()+')';c.fillRect(x,y,Math.random()*3,2)
  }
  if(mode!==2){
   const s=mode===0?'#ffe9a4':'#e2ffff'
   c.shadowBlur=96;c.shadowColor=s;c.fillStyle=s;c.beginPath();c.arc(w*.59,245,110,0,tau);c.fill();c.shadowBlur=0
   if(mode===0)for(let i=0;i<10;i++){c.fillStyle='#9e3381';c.fillRect(555,240+i*12,300,i*.96)}
  }
  for(let layer=0;layer<2;layer++){
   for(let i=0;i<58;i++){
    const x=i*w/58,y=300+Math.cos(i*.42)*28+Math.random()*85+layer*58
    c.fillStyle=layer?'#0b193a':'#302857'
    c.fillRect(x,y,26,660)
    for(let b=y+7;b<680;b+=11)if(Math.random()>.25){c.fillStyle=Math.random()>.6?'#ffbf7388':'#69daff66';c.fillRect(x+6,b,6,4)}
   }
  }
  if(mode===2)for(let k=0;k<3;k++){
   const y=235+k*86
   c.fillStyle='#0b2446';c.fillRect(0,y,w,87)
   for(let i=0;i<3000;i++){
    c.fillStyle=['#b2fff6','#ffb497','#497ce0','#fdfffb'][i%4];c.globalAlpha=Math.random()
    c.fillRect(Math.random()*w,y+Math.random()*72,3,4)
   }
   c.globalAlpha=1;c.fillStyle='#7efff3';c.fillRect(0,y+73,w,5)
  }
  for(let x of [130,1070]){
   c.save();c.translate(x,210);c.rotate(x>600?-.21:.21)
   c.fillStyle='#234474';c.fillRect(-6,0,12,230);c.fillRect(-64,-30,128,59)
   c.shadowColor='#ccfaff';c.shadowBlur=28;c.fillStyle='#fcffff'
   for(let k=0;k<14;k++)c.fillRect((k%7)*17-58,Math.floor(k/7)*25-22,14,19)
   c.restore()
  }
 })
}
function field(mode){
 return bitmap(768,1024,(c,w,h)=>{
  c.fillStyle=gradient(c,h,[['#401458','#161246','#522877'],['#16376c','#0e1c4c','#0f305a'],['#15775d','#1eab70','#166754'],['#5ba2d4','#efffff','#79ceea']][mode]);c.fillRect(0,0,w,h)
  const line=(x,y,d,b,col)=>{c.fillStyle=col;c.fillRect(x,y,d,b)}
  if(mode===2){
   for(let i=0;i<14;i++)if(i%2)line(0,i*h/14,w,h/14,'#063e2c35')
   c.strokeStyle='#d6fff3bb';c.lineWidth=6;c.strokeRect(145,390,478,540)
   c.beginPath();c.arc(w/2,370,94,0,tau);c.stroke();line(0,369,w,5,'#d6fff3')
   for(let i=0;i<28000;i++)line(Math.random()*w,Math.random()*h,.9,Math.random()*4,'#99ffdb44')
  }else if(mode===3){
   c.fillStyle='#1082b4aa'
   for(let x=9;x<w;x+=16)for(let y=9;y<h;y+=16)c.fillRect(x,y,2.5,2.5)
   c.lineWidth=7;c.strokeStyle='#2089b5';c.strokeRect(14,14,w-28,h-28)
   c.beginPath();c.arc(w*.5,h*.5,134,0,tau);c.stroke()
   line(0,h/2,w,6,'#3e8ebd');line(0,h*.84,w,5,'#1091b9')
   c.fillStyle='#267cac70';c.font='italic 900 65px sans-serif';c.textAlign='center';c.fillText('ORBIT',w/2,h/2-20)
  }else{
   for(let i=0;i<12;i++)line(i*w/12,0,2,h,'#6ab4ff38')
   for(let i=0;i<18;i++)line(0,i*h/18,w,2,'#a194ff40')
   for(let x of [30,w-30])line(x,0,7,h,mode===0?'#de4afb':'#74deff')
   for(let x of [88,w-88])for(let i=0;i<18;i++){c.fillStyle='#e6f9ffb0';const y=i*h/18;c.beginPath();c.moveTo(x-17,y+16);c.lineTo(x,y);c.lineTo(x+17,y+16);c.lineTo(x,y+23);c.fill()}
  }
 })
}
function environment(){
 return bitmap(512,256,(c,w,h)=>{
  c.fillStyle=gradient(c,h,['#2966ba','#eefaff','#7b98cc','#0c234c','#667da4']);c.fillRect(0,0,w,h)
  for(let x of [47,129,270,364]){c.fillStyle='#fff';c.fillRect(x,18,x===47?77:24,x===270?230:106)}
  c.fillStyle='#101529';c.fillRect(120,84,224,30)
  c.fillStyle='#fff';c.fillRect(0,124,w,12)
 })
}


const layouts=[
 // eye, look, field span at origin, playable width at closest action
 [[0,5.5,8.7],[0,1,.65],6.2,8.45],
 [[0,4.1,6.4],[0,.2,-3.3],5.2,7.2],
 [[0,2,7.4],[0,1.74,0],5.4,8.5],
 [[0,11,2.9],[0,0,0],11.4,7.25]
]
function world(host,m){
 const sky=atmosphere(m),tile=field(m)
 let canvas=document.createElement('canvas'),renderer,ctx,w,h,alt=false
 const over=document.createElement('canvas'),hud=over.getContext('2d')
 host.prepend(canvas,over)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.08,110)
 const [eye,look,span,width]=layouts[m]
 cam.position.set(...eye);cam.lookAt(...look);cam.updateMatrixWorld()
 const base=V(0,m===2?1.7:0,m===1?1.1:0).applyMatrix4(cam.matrixWorldInverse)
 const materials=new Map(),geometries=new Map(),maps=[]
 const texture=im=>{const t=new T.CanvasTexture(im);t.colorSpace=T.SRGBColorSpace;maps.push(t);return t}
 const group=(parent=scene)=>{const obj=new T.Group();parent.add(obj);return obj}
 function mesh(parent,key,geom,col,props={}){
  if(!geometries.has(key))geometries.set(key,geom())
  const tag=col+JSON.stringify(props)
  if(!materials.has(tag))materials.set(tag,props.flat?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,...props}))
  const o=new T.Mesh(geometries.get(key),materials.get(tag));parent.add(o);return o
 }
 const flat={flat:true},shine={metalness:.56,roughness:.24}
 function box(parent,x,y,z,a,b,d,color,opt){
  const o=mesh(parent,'box',()=>new T.BoxGeometry(),color,opt)
  o.position.set(x,y,z);o.scale.set(a,b,d);return o
 }
 function cyl(parent,x,y,z,r,b,color,opt){
  const o=mesh(parent,'cyl',()=>new T.CylinderGeometry(1,1,1,32),color,opt)
  o.position.set(x,y,z);o.scale.set(r,b,r);return o
 }
 function orb(parent,x,y,z,r,color,opt){
  const o=mesh(parent,'sphere',()=>new T.SphereGeometry(1,28,16),color,opt)
  o.position.set(x,y,z);o.scale.setScalar(r);return o
 }
 function ring(parent,x,y,z,r,b,color,opt){
  const o=mesh(parent,'ring'+b/r,()=>new T.TorusGeometry(1,b/r,9,42),color,opt)
  o.position.set(x,y,z);o.rotation.x=-PI/2;o.scale.setScalar(r);return o
 }
 function badge(parent,x,y,z,r,col){
  const o=mesh(parent,'star',()=>{
   const s=new T.Shape()
   for(let i=0;i<10;i++){const a=i*PI/5,d=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.sin(a)*d,Math.cos(a)*d)}
   s.closePath();return new T.ExtrudeGeometry(s,{depth:.07,bevelSize:.04,bevelThickness:.04,bevelSegments:2})
  },col,shine)
  o.position.set(x,y,z);o.rotation.x=-PI/2;o.scale.setScalar(r);return o
 }
 const ground=[[11,14,0],[7.2,72,-29],[40,32,-10],[6.4,8.8,0]][m]
 const pointer=new T.Raycaster()
 function hit(x,y,z=0){
  pointer.setFromCamera({x:x/w*2-1,y:1-y/h*2},cam)
  return pointer.ray.intersectPlane(new T.Plane(V(0,0,1),-z),V())||V()
 }
 function project(x,y,z){
  const p=V(x,y,z).project(cam);return [(p.x+1)*.5*w,(1-p.y)*.5*h]
 }
 const size=(r,y=0,z=0)=>Math.abs(project(r,y,z)[0]-w/2)
 const quality=()=>Math.min(1.65,window.devicePixelRatio||1,Math.sqrt(1250000/(w*h)))
 function resize(){
  w=Math.max(2,host.clientWidth);h=Math.max(2,host.clientHeight)
  const ratio=quality()
  cam.aspect=w/h;cam.fov=2*Math.atan(Math.max(span,width/cam.aspect)/(-2*base.z))*180/PI;cam.updateProjectionMatrix()
  over.width=w*ratio;over.height=h*ratio;hud.setTransform(ratio,0,0,ratio,0,0)
  if(!alt){renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)}
  else{canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)}
 }
 function fallback(){
  alt=true
  const old=canvas
  canvas=document.createElement('canvas');old.replaceWith(canvas);ctx=canvas.getContext('2d');resize()
 }
 let floor,update=()=>{},gone=false
 try{
  const context=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
  if(!context)throw Error()
  renderer=new T.WebGLRenderer({canvas,context,antialias:true})
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!gone&&!alt)fallback()})
  scene.background=texture(sky)
  scene.fog=new T.Fog(m===2?0x136e96:0x1e245b,15,58)
  const env=texture(environment());env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=.54
  scene.add(new T.HemisphereLight(0xf5fbff,0x8a77da,1.38))
  const sun=new T.DirectionalLight(0xffebdc,2.1);sun.position.set(-4,8,4);scene.add(sun)
  const rim=new T.DirectionalLight(0x67baff,2.9);rim.position.set(4,4,-6);scene.add(rim)
  floor=box(scene,0,-.07,ground[2],ground[0],.14,ground[1],'#ffffff',{roughness:.68})
  const pattern=texture(tile);pattern.wrapT=T.RepeatWrapping;pattern.repeat.y=m===1?5:1;pattern.anisotropy=4;floor.material.map=pattern
  if(m!==2)for(let side of [-1,1]){
   const x=side*ground[0]*.5
   box(scene,x,.055,ground[2],.18,.16,ground[1],m===3?'#1064ae':'#164877',shine)
   box(scene,x,.15,ground[2],.115,.045,ground[1],m===0?'#fd87ff':'#67ffff',flat)
  }
  update=build({scene,group,mesh,box,orb,cyl,ring,badge,flat,shine,pattern},m)
  resize()
 }catch{fallback()}
 const watcher=new ResizeObserver(()=>{if(!gone&&(w!==Math.max(2,host.clientWidth)||h!==Math.max(2,host.clientHeight)))resize()});watcher.observe(host)
 function draw(s,t){
  if(!alt){
   try{update(s,t);renderer.render(scene,cam)}catch{fallback()}
  }
  if(alt)paint(ctx,w,h,m,s,t,sky,tile,project,size)
  hud.clearRect(0,0,w,h)
  return hud
 }
 function cleanup(){
  gone=true;watcher.disconnect()
  materials.forEach(o=>o.dispose());geometries.forEach(o=>o.dispose());maps.forEach(o=>o.dispose())
  renderer?.dispose();renderer?.forceContextLoss()
 }
 return {draw,project,size,hit,cleanup,get w(){return w},get h(){return h}}
}
const xs=[-2.58,-1.29,0,1.29,2.58]
const lanes=[-2,1.5,.5,-1.5,2,1,-2,1.2,-1,-2.1,1.4,2.1,-.8,-2.1,1,2.05,-1.8,-.85,2,-1.8]
const spots=[[-2,2.7],[1.8,1.1],[.3,2.5],[-2.8,1.1],[2.75,2.75],[-.85,.65],[2.2,1.5],[-1.3,2.85],[.65,.78],[-2.25,1.8],[2.8,.75],[.65,2.7],[-2.75,1.2],[2.05,2.6],[.5,.45],[-2,2.6],[2.5,.7],[-1,.64],[2.5,2.7],[-2.5,.9]]
function build({scene,group,mesh,box,orb,cyl,ring,badge,flat,shine,pattern},m){
 const ao=(p,r)=>cyl(p,0,.014,0,r,.009,'#03132b',{transparent:true,opacity:.44})
 const dots=['#37e5ff','#fb56bb','#9f74ff','#6bfdbf','#f5b63d']
 if(m===0){
  box(scene,0,.06,0,7.35,.19,1.72,'#42156a',shine)
  for(let side of [-1,1])box(scene,0,.144,side*.854,7.3,.052,.042,'#ff9de6',flat)
  for(let i=0;i<4;i++){
   const hoop=ring(scene,0,.5,-3.1,3.1+i*.5,.052,i%2?'#6f7fff':'#fd6de0',flat);hoop.rotation.x=0
  }
  const targets=xs.map((x,i)=>{
   const p=group();p.position.x=x
   cyl(p,0,.23,0,.55,.16,'#1a2050',shine)
   cyl(p,0,.32,0,.48,.05,dots[i],flat)
   cyl(p,0,.91,0,.113,1.22,dots[i],shine)
   for(let j=0;j<3;j++)cyl(p,0,.54+j*.35,0,.118,.082,'#fff')
   orb(p,0,1.53,0,.145,dots[i],shine)
   const glow=group(p)
   const crown=badge(glow,0,2.13,0,.41,'#ffbc16');crown.rotation.x=-.2
   ring(glow,0,.37,0,.57,.05,'#ffe861',flat)
   const halo=ring(glow,0,1.99,0,.56,.025,'#fff7ac',flat);halo.rotation.x=-.2
   return glow
  })
  const hoop=group(),shadow=ring(scene,0,.21,0,.57,.075,'#321544')
  ring(hoop,0,0,0,.58,.107,'#ff9109',shine)
  ring(hoop,0,.09,0,.58,.03,'#ffffae',flat)
  for(let j=0;j<8;j++){const a=j*PI/4;orb(hoop,.58*Math.cos(a),0,.58*Math.sin(a),.113,'#ffdd51',shine)}
  return (s,t)=>{
   targets.forEach((p,i)=>{p.visible=s.pick===i;p.children[0].rotation.y=t*2.9;p.children[0].position.y=1.99+Math.sin(t*4)*.07})
   hoop.position.set(s.x,s.y,s.z);hoop.rotation.y=t*3;hoop.rotation.x=s.roll
   shadow.position.x=s.x;shadow.position.z=s.z;shadow.visible=s.z>1.1
  }
 }
 if(m===1){
  const ball=group();orb(ball,0,0,0,.414,'#d0edff',{metalness:.91,roughness:.16})
  for(let d of [-.114,.114])ring(ball,0,d,0,.4,.022,'#2f45c5')
  const shadow=ao(scene,.47)
  const arches=Array.from({length:6},(_,i)=>{
   const p=group()
   for(let j of [-1,1]){
    box(p,j*1.26,.84,0,.22,1.7,.35,'#216bbe',shine)
    box(p,j*1.26,.84,.19,.106,1.64,.04,'#8dffed',flat)
    box(p,j*1.26,.14,0,.43,.26,.47,'#192d66')
   }
   box(p,0,1.76,0,2.74,.24,.36,'#117990',shine)
   box(p,0,1.76,.19,2.74,.09,.03,'#afffff',flat)
   box(p,0,.01,0,2.37,.025,.4,'#5dffe0',flat)
   const gem=badge(p,0,.87,.06,.38,'#ffbd26');gem.rotation.x=-.1
   return {p,gem}
  })
  for(let j=0;j<15;j++)for(let side of [-1,1]){
   const x=side*(5+Math.sin(j*.75)),height=1.8+Math.sin(j*8.1)*1.4
   box(scene,x,height,-j*3.44,.43,height*2,.53,'#281b63',shine)
   box(scene,x,height,-j*3.44+.28,.09,height*1.97,.04,j%2?'#ff91f4':'#73dcff',flat)
  }
  return (s,t)=>{
   ball.position.set(s.x,.43+s.hop,1.1);ball.rotation.z=s.x*.8;ball.rotation.x=-t*16;shadow.position.set(s.x,.017,1.1)
   pattern.offset.y=-t*8/14.4
   arches.forEach(({p,gem},j)=>{
    const next=s.index+j
    p.visible=next<20
    if(p.visible){p.position.set(lanes[next],0,1.1-(gateTime(next)-t)*8);gem.rotation.y=Math.sin(t*3+next)*1.05}
   })
  }
 }


 if(m===2){
  // White goal posts, two striped terraces and floodlights behind the penalty spot.
  for(let side of [-1,1]){
   cyl(scene,side*3.4,1.82,.06,.086,3.64,'#fff')
   box(scene,side*3.4,1.84,1.05,.06,3.68,2,'#d4ecff',{transparent:true,opacity:.17})
   for(let i=0;i<3;i++)box(scene,side*3.4,1.82,.54+i*.62,.031,3.63,.032,'#c6e6ee')
   for(let i=0;i<3;i++)box(scene,0,3.62,.5+i*.62,6.8,.031,.033,'#b9dbea')
   cyl(scene,side*7,2.55,-15,.08,5.12,'#1a2443')
   box(scene,side*7,5.12,-15,2.4,1.2,.12,'#214884')
   for(let i=0;i<8;i++)box(scene,side*7-.85+i%4*.56,4.87+Math.floor(i/4)*.5,-14.86,.44,.37,.12,'#fff',flat)
  }
  box(scene,0,3.64,.06,6.92,.16,.15,'#fff')
  box(scene,0,.025,.02,6.9,.03,.09,'#fafafa',flat)
  box(scene,0,.32,-16.5,40,.64,.2,'#125883')
  box(scene,0,.64,-16.3,40,.07,.2,'#92ffe1',flat)
  const ball=group(),shadow=ao(scene,.34)
  orb(ball,0,0,0,.315,'#fffefe',{roughness:.37})
  const pent=()=>new T.CylinderGeometry(.106,.106,.020,5)
  const ico=new T.IcosahedronGeometry(1,0).getAttribute('position')
  const seen=new Set()
  for(let j=0;j<ico.count;j++){
   const dir=new T.Vector3().fromBufferAttribute(ico,j),key=dir.toArray().join(',')
   if(seen.has(key))continue
   seen.add(key);const panel=mesh(ball,'pentagon',pent,'#122043')
   panel.position.copy(dir).multiplyScalar(.307);panel.quaternion.setFromUnitVectors(V(0,1,0),dir)
  }
  const gloves=group()
  for(let side of [-1,1]){
   const glove=group(gloves);glove.position.x=.38*side;glove.rotation.z=-side*.31
   const palm=orb(glove,0,0,.07,.31,'#ffffff');palm.scale.set(.302,.335,.18)
   box(glove,0,-.31,.09,.48,.2,.21,'#062461',shine)
   box(glove,0,-.36,.205,.5,.055,.025,'#3dffd6',flat)
   for(let j=0;j<4;j++){
    const x=(j-1.5)*.129*side,length=[.241,.277,.241,.191][j]
    const finger=orb(glove,x,.243,.063,.12,'#faffff');finger.scale.set(.082,length,.099)
    const tip=orb(glove,x,.205+length,.072,.08,'#1790ee');tip.scale.set(.082,.095,.106)
   }
   const thumb=orb(glove,-side*.265,.015,.073,.12,'#ecffff');thumb.scale.set(.103,.206,.132);thumb.rotation.z=side*.5
   const crest=badge(glove,0,-.012,.248,.154,'#144ea8');crest.rotation.x=0
  }
  return (s,t)=>{
   ball.position.set(s.bx,s.by,s.bz);ball.rotation.set(t*4,t*1.64,.2)
   shadow.position.set(s.bx,.016,s.bz)
   gloves.position.set(s.x,s.y,.38-s.save*.21)
   gloves.rotation.z=-s.x*.062
  }
 }
 const striker=group(),puck=group()
 cyl(striker,0,.16,0,.74,.27,'#1852cb',shine)
 ring(striker,0,.31,0,.68,.045,'#5bf9ff',flat)
 cyl(striker,0,.36,0,.44,.14,'#285eda',shine)
 orb(striker,0,.49,0,.36,'#3e82ea',shine)
 cyl(puck,0,.16,0,.24,.18,'#131835',shine)
 ring(puck,0,.237,0,.202,.034,'#ff3684',flat)
 cyl(puck,0,.26,0,.138,.026,'#ec0d51')
 for(const z of [-4.4,4.4])box(scene,0,.08,z,6.5,.23,.09,'#2d73b0')
 const blocks=Array.from({length:10},(_,i)=>{
  const p=group(),color=i<5?'#ec2479':'#5833da'
  cyl(p,0,.16,0,.482,.24,color,shine)
  ring(p,0,.293,0,.428,.025,'#fff8fa',flat)
  badge(p,0,.298,0,.324,'#ffcb31')
  return p
 })
 return (s,t)=>{
  striker.position.set(s.x,0,3.5);puck.position.set(s.bx,0,s.bz)
  blocks.forEach((p,i)=>{
   const b=s.blocks[i];p.visible=b.active;p.position.set(b.x,0,b.z);p.rotation.y=t*.75
  })
 }
}
const gateTime=i=>1.5+i*1.4
// Software renderer uses exactly the same projection, poses and collision state.
function paint(c,w,h,m,s,t,sky,tile,project,size){
 c.drawImage(sky,0,0,w,h)
 const line=(x1,y1,x2,y2,color,width=2)=>{
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 }
 const path=(pts,fill)=>{
  c.fillStyle=fill;c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fill()
 }
 const ellipse=(x,y,a,b,col,stroke=0)=>{
  c.beginPath();c.ellipse(x,y,a,b,0,0,tau)
  if(stroke){c.lineWidth=stroke;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 const ball=(x,y,r,col)=>{
  const g=c.createRadialGradient(x-r*.34,y-r*.44,.01,x-r*.1,y-r*.14,r*1.15)
  g.addColorStop(0,'#fff');g.addColorStop(.45,col);g.addColorStop(1,'#122457')
  ellipse(x,y,r,r,g)
 }
 const d=[5.4,3.6,20,3.2][m],a=[-7,-43,-23,-4.4][m],b=[6,3.4,5,4.4][m]
 const l1=project(-d,0,a),r1=project(d,0,a),l2=project(-d,0,b),r2=project(d,0,b)
 path([l1,r1,r2,l2],['#44205c','#172958','#187455','#7ab4d9'][m])
 const stop=m===1?66:48
 for(let i=0;i<stop;i++){
  const x=i/stop,y=(i+1)/stop
  const [u,v]=project(-d,0,mix(a,b,x)),[u2,v2]=project(-d,0,mix(a,b,y))
  if(v>h||v2<0)continue
  const tw=Math.max(1,w-u-u2)
  c.drawImage(tile,0,(i*(m===1?5:1)/stop%1)*1024,768,1024/stop*(m===1?5:1),u,v,tw,Math.max(1,v2-v+1))
 }
 for(let side of [-1,1])line(...project(d*side,0,a),...project(d*side,0,b),'#43dbff',4)
 if(m===0){
  for(const [i,x] of xs.entries()){
   const [px,py]=project(x,0,0),[ox,oy]=project(x,1.53,0),r=size(.43),color=['#6deaff','#ff83e6','#ae83ff','#59fecb','#ffce57'][i]
   ellipse(px,py,r,r*.4,'#151243');ellipse(px,py-r*.2,r,r*.4,color)
   line(px,py-r*.2,ox,oy,color,r*.51);ball(ox,oy,r*.39,color)
   if(i===s.pick){const [sx,sy]=project(x,2.25,0);star(c,sx,sy,r,'#ffdb55');ellipse(px,py-r*.2,r*1.38,r*.62,'#ffdd63',3)}
  }
  const [px,py]=project(s.x,s.y,s.z),r=size(.58,s.y,s.z);ellipse(px,py,r,r*.44,'#fa8e00',r*.38);ellipse(px,py-r*.06,r,r*.44,'#ffef91',r*.15)
 }else if(m===1){
  for(let i=Math.min(s.index+5,19);i>=s.index;i--){
   const z=1.1-(gateTime(i)-t)*8,l=project(lanes[i]-1.2,0,z),r=project(lanes[i]+1.2,0,z)
   const top=project(lanes[i],1.7,z)[1],th=size(.17,0,z)
   line(...l,l[0],top,'#3dcee6',th);line(...r,r[0],top,'#3dcee6',th)
   line(l[0],top,r[0],top,'#a8fff1',th);line(...l,...r,'#5effcd',th*.64)
   star(c,...project(lanes[i],.76,z),th*2.14,'#ffe783')
  }
  const [x,y]=project(s.x,.43+s.hop,1.1),r=size(.41,.43,1.1)
  ellipse(x,y+r,r*1.1,r*.33,'#07142caa');ball(x,y,r,'#a0c1ff')
  ellipse(x,y,r*.65,r*.85,'#2358b3',r*.09)
 }else if(m===2){
  const [l,top]=project(-3.4,3.6,0),[r,bt]=project(3.4,0,0)
  line(l,top,l,bt,'#fff',5);line(l,top,r,top,'#fff',5);line(r,top,r,bt,'#fff',5);line(l,bt,r,bt,'#fff')
  const [x,y]=project(s.bx,s.by,s.bz),u=size(.32,s.by,s.bz)
  ball(x,y,u,'#f6fcff')
  for(let i=0;i<5;i++){const a=i*tau/5+t*2;ellipse(x+Math.sin(a)*u*.72,y+Math.cos(a)*u*.72,u*.21,u*.2,'#112144')}
  ellipse(x,y,u*.29,u*.29,'#122145')
  for(const side of [-1,1]){
   const [ox,oy]=project(s.x+side*.36,s.y,0),v=size(.33)
   for(let j=0;j<4;j++)ellipse(ox+(j-1.5)*v*.4,oy-v*.73,v*.23,v*.69,'#edf8ff')
   ball(ox,oy,v,'#e6f5ff');star(c,ox,oy,v*.57,'#327dda')
  }
 }else{
  for(const [i,o] of s.blocks.entries())if(o.active){
   const [x,y]=project(o.x,.18,o.z),r=size(.48,.18,o.z)
   ball(x,y,r,i<5?'#f71e69':'#7a45ed');star(c,x,y,r*.73,'#ffde75')
  }
  ball(...project(s.x,.24,3.5),size(.74,.24,3.5),'#368bf6')
  const u=size(.24,.15,s.bz),[ox,oy]=project(s.bx,.15,s.bz)
  ellipse(ox,oy,u,u,'#101741');ellipse(ox,oy,u*.67,u*.67,'#ff2c77')
 }
}


function newSet(wave){
 return Array.from({length:10},(_,i)=>({active:true,x:(i%5-2)*(wave?1.13:1.17),z:-3.19+Math.floor(i/5)*1.44+(wave&&i%2?.62:0)}))
}
// 120 Hz, independent of presentation rate. The turnaround angle is determined
// by the point of contact on the striker, avoiding near-horizontal deadlocks.
function rebound(s,dt,award){
 const disk=.24
 if(!s.free){s.bx=s.x;s.bz=2.53;return}
 s.bx+=s.vx*dt;s.bz+=s.vz*dt
 if(Math.abs(s.bx)>=3.18-disk){s.vx=-Math.sign(s.bx)*Math.abs(s.vx);s.bx=Math.sign(s.bx)*(3.18-disk)}
 if(s.bz< -4.15){s.bz=-4.15;s.vz=Math.abs(s.vz)}
 if(s.bz>4.57){
  s.free=false;s.bx=s.x;s.bz=2.53
  award(0,s.x,.2,3.5,'다시 탭!')
  return
 }
 if(s.vz>0&&s.bz<=3.6&&Math.hypot(s.bx-s.x,s.bz-3.5)<.985){
  const a=clamp((s.bx-s.x)*1.26,-1.16,1.16)
  s.vx=Math.sin(a)*s.speed;s.vz=-Math.cos(a)*s.speed;s.bz=3.49-Math.sqrt(Math.max(.012,.985**2-(s.bx-s.x)**2))
 }
 for(const block of s.blocks){
  if(!block.active)continue
  let x=s.bx-block.x,z=s.bz-block.z,d=Math.hypot(x,z)
  if(d>.72||d===0)continue
  x/=d;z/=d
  const dot=s.vx*x+s.vz*z
  if(dot>=0)continue
  s.bx=block.x+x*.721;s.bz=block.z+z*.721
  let dx=s.vx-2*dot*x,dz=s.vz-2*dot*z
  if(Math.abs(dz)<3)dz=dz<0?-3:3
  s.speed=Math.min(10.8,s.speed+.12)
  const factor=s.speed/Math.hypot(dx,dz)
  s.vx=dx*factor;s.vz=dz*factor
  block.active=false;award(5,block.x,.22,block.z,'별을 깼어요')
  if(!s.blocks.some(b=>b.active)&&!s.wave){
   s.wave=1;s.blocks=newSet(true);s.free=false;s.bx=s.x;s.bz=2.53
  }
  break
 }
}
const ringPicks=[1,4,0,3,2,0,2,4,1,3]
const ringX=(i,t)=>3.1*Math.sin(3.44*t+i*2.31)
export function mount({root,game,sound=()=>{},sensors,signal,finish,progress}){
 const m=game.id-511,limit=[28,28.6,30,34][m]
 const cue=['점선과 노란 기둥이 겹치면 탭!','좌우로 기울이거나 밀어 아치를 통과해요','빛나는 원을 터치해 슛을 막아요','화면을 탭해 퍽을 출발시켜요'][m]
 root.innerHTML=`<style>${style}</style><div class="fx8" style="--accent:${accents[m]}"><header><div class="fx8Stats"><b>0점</b><span></span><em>${Math.ceil(limit)}초</em></div><div class="fx8Timer"><i></i></div></header><div class="fx8Play" role="application" aria-label="${game.title} 경기장"><div class="fx8Hint">${cue}</div><div class="fx8Count">3</div></div><footer><b aria-live="polite">준비!</b><span>연속 성공 0</span></footer></div>`
 const $=sel=>root.querySelector('.fx8 '+sel)
 const host=$('.fx8Play'),w=world(host,m)
 const scoreEl=$('.fx8Stats b'),timeEl=$('.fx8Stats em'),countEl=$('.fx8Stats span'),meter=$('.fx8Timer i'),hint=$('.fx8Hint'),feedback=$('footer b'),chain=$('footer span'),countdown=$('.fx8Count')
 const s={x:0,y:1.65,z:0,tx:0,ty:1.52,free:false,bx:0,by:0,bz:2.53,vx:0,vz:0,wave:0,speed:8.8,blocks:newSet(false),pick:1,roll:0,index:0,hop:0,save:0,active:false}
 const sparks=[],keys=new Set()
 let frameId=0,over=false,score=0,hits=0,streak=0,ptr=null,prev=0,ballTime=0,age=0,turn=-1,launch=-1,landed=false,tilt=0,tiltAt=-Infinity,touchAt=-Infinity
 const start=performance.now()+2280
 const put=(el,value)=>{if(el.textContent!==value)el.textContent=value}
 function award(n,x,y,z,text){
  score=Math.min(100,score+n);hits+=n>0?1:0;streak=n?streak+1:0
  progress?.(score);scoreEl.textContent=score+'점'
  feedback.style.color=n?accents[m]:'#ffd3de'
  feedback.textContent=text+(n?'  +'+n:'');chain.textContent='연속 성공 '+streak
  sound(n?'hit':'lose')
  const [a,b]=w.project(x,y,z)
  if(n)for(let i=0;i<16;i++){const r=Math.random()*tau,l=38+Math.random()*97;sparks.push({a,b,dx:Math.cos(r)*l,dy:Math.sin(r)*l,time:age})}
 }
 function task(t,dt){
  if(m===0){
   const i=Math.min(9,Math.floor(t/2.8)),u=t-i*2.8
   if(i!==turn){
    if(turn>=0&&!landed)award(0,s.x,0,0,'시간 초과')
    turn=i;launch=-1;landed=false;s.pick=ringPicks[i]
   }
   put(countEl,(i+1)+' / 10회')
   if(launch<0){
    s.x=ringX(i,u);s.z=2.92;s.y=.67;s.roll=.15
    if(u>1.98&&!landed){landed=true;award(0,s.x,0,0,'다음 기회에!')}
   }else{
    const p=clamp((u-launch)/.75,0,1),d=Math.abs(s.x-xs[s.pick])
    s.z=mix(2.92,0,p);s.y=.67-.17*p+2.26*4*p*(1-p);s.roll=.4*Math.sin(p*PI)
    if(p===1&&!landed){
     landed=true
     const pts=d<=.38?10:d<=.78?5:0
     award(pts,s.x,.5,0,pts===10?'정중앙!':pts?'아슬아슬!':'조금 더 가까이')
    }
   }
   put(hint,landed?'다음 기둥을 노려요':launch>=0?'날아가는 중!':cue)
  }else if(m===1){
   if(tiltAt>touchAt+600&&ptr===null&&sensors?.enabled?.())s.tx=tilt*2.92
   s.x+=clamp(s.tx-s.x,-8.3*dt,8.3*dt)
   s.hop=Math.max(0,s.hop-dt*1.05)
   while(s.index<20&&t>=gateTime(s.index)){
    const x=lanes[s.index++],good=s.active&&Math.abs(s.x-x)<=.9
    award(good?5:0,s.x,.45,1.1,good?'통과!':'아치 이탈')
    if(!good)s.hop=.34
   }
   put(countEl,s.index+' / 20개')
  }else if(m===2){
   const i=Math.min(19,Math.floor(t/1.5)),p=(t-i*1.5)/1.18
   if(i!==turn){turn=i;landed=false;s.save=0}
   const [x,y]=spots[i],travel=Math.hypot(s.x-s.tx,s.y-s.ty),f=travel?Math.min(1,dt*16/travel):1
   s.x=mix(s.x,s.tx,f);s.y=mix(s.y,s.ty,f)
   if(p>=1&&!landed){
    landed=true;s.save=s.active&&Math.hypot(s.x-x,s.y-y)<.86?1:0
    award(s.save*5,x,y,0,s.save?'슈퍼 세이브!':'골인')
   }
   const a=Math.min(1,p),delay=Math.max(p-1,0)
   s.bx=x*a+Math.sin(a*PI)*.84*(i%2?1:-1);s.by=.32*(1-a)+y*a+3.4*a*(1-a)+delay*(s.save?5:-2);s.bz=14*(a-1)+delay*(s.save?-18:12)
   put(countEl,(i+1)+' / 20회')
  }else{
   const maxTime=Math.min(t,ballTime+.56)
   while(ballTime<maxTime){
    const a=Math.min(1/120,maxTime-ballTime)
    s.x+=clamp(s.tx-s.x,-a*13,a*13)
    rebound(s,a,award)
    ballTime+=a
   }
   ballTime=t
   put(countEl,(s.wave+1)+'세트 · '+hits+'/20')
   put(hint,score===100?'모든 별을 모았어요!':s.free?'좌우로 밀어 퍽을 받아요':s.wave?'2세트 · 다시 탭해요':cue)
  }
 }
 function overlay(c,t){
  if(m===0&&launch<0&&!landed){
   const [x,y]=w.project(s.x,0,0),[u,v]=w.project(s.x,s.y,s.z)
   const r=w.size(.49),col=Math.abs(s.x-xs[s.pick])<=.38?'#89fff1':'#fff7be'
   c.save();c.strokeStyle=col;c.lineWidth=2.5;c.setLineDash([7,6]);c.beginPath();c.moveTo(u,v);c.lineTo(x,y);c.stroke();c.setLineDash([])
   c.beginPath();c.ellipse(x,y,r,r*.48,0,0,tau);c.stroke();c.restore()
  }else if(m===2&&!landed){
   const [x,y]=spots[turn],[a,b]=w.project(x,y,0),r=w.size(.53,y)
   c.save();c.strokeStyle='#fff78d';c.shadowBlur=8;c.shadowColor='#ff7341';c.lineWidth=3.6
   c.beginPath();c.arc(a,b,r,0,tau);c.stroke()
   c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(a,b,r*1.31,-PI/2,tau*(1-clamp((t-1.5*turn)/1.18,0,1))-PI/2);c.stroke();c.restore()
  }
  for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i],dt=age-p.time
   if(dt>.7){sparks.splice(i,1);continue}
   c.globalAlpha=1-dt/.7
   star(c,p.a+dt*p.dx,p.b+dt*p.dy+130*dt*dt,4.8,i%2?'#fff0ac':'#79fff8')
  }
  c.globalAlpha=1
 }
 const updatePos=(x,y)=>{
  if(m===0)return
  s.active=true;touchAt=performance.now()
  const limit=m===1?2.93:m===2?3:2.43
  const p=w.hit(x,m===2?y:w.h/2,m===1?1.1:m===2?0:3.5)
  s.tx=clamp(p.x,-limit,limit)
  if(m===2)s.ty=clamp(p.y,.35,3.22)
 }
 const trigger=()=>{
  const t=(performance.now()-start)/1000
  if(t<0||over||t>=limit)return
  if(m===0&&launch<0&&!landed){
   const u=t-turn*2.8
   if(u<0||u>1.98)return
   launch=u;s.x=ringX(turn,u);sound('tap')
  }else if(m===3&&!s.free&&score<100){
   const dir=s.x<-.1?.38:-.38
   s.free=true;s.vx=s.speed*Math.sin(dir);s.vz=-s.speed*Math.cos(dir);sound('tap')
  }
 }
 const set=e=>{const r=host.getBoundingClientRect();updatePos(e.clientX-r.left,e.clientY-r.top)}
 host.addEventListener('pointerdown',e=>{
  if(ptr!=null||e.button>0||over)return
  ptr=e.pointerId;try{host.setPointerCapture(ptr)}catch{}
  set(e);trigger()
 },{signal})
 host.addEventListener('pointermove',e=>{if(e.pointerId===ptr)set(e)},{signal})
 for(const event of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(event,e=>{if(e.pointerId===ptr)ptr=null},{signal})
 const key=e=>{
  if(document.querySelector('#modal[open]')||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))return
  e.preventDefault()
  if(e.type==='keyup'){keys.delete(e.code);return}
  if(e.code==='Space'){if(!e.repeat)trigger();return}
  keys.add(e.code);s.active=true;touchAt=performance.now()
 }
 window.addEventListener('keydown',key,{signal});window.addEventListener('keyup',key,{signal})
 if(m===1)sensors?.on?.(({x})=>{
  if(!Number.isFinite(x))return
  tilt=x;tiltAt=performance.now();if(Math.abs(x)>.045)s.active=true
 })
 function loop(now){
  if(signal.aborted||over)return
  const raw=(now-start)/1000,t=Math.max(0,Math.min(raw,limit)),dt=Math.min(.14,t-prev)
  prev=t;age=t
  if(keys.size){
   const dir=key=>+keys.has('Arrow'+key)
   const max=m===3?2.43:2.92
   s.tx=clamp(s.tx+dt*5*(dir('Right')-dir('Left')),-max,max)
   s.ty=clamp(s.ty+dt*5*(dir('Up')-dir('Down')),.35,3.22)
  }
  task(t,dt)
  overlay(w.draw(s,t),t)
  meter.style.transform='scaleX('+(1-t/limit)+')'
  put(timeEl,Math.ceil(limit-t)+'초')
  if(raw<0)put(countdown,String(Math.ceil(-raw/.76)))
  else if(!countdown.hidden){countdown.hidden=true;feedback.textContent='시작!';sound('tap')}
  if(raw>=limit||score===100){
   over=true
   countdown.hidden=false;countdown.textContent=score+'점'
   sound(score>=60?'win':'tap')
   const stop=setTimeout(()=>{if(!signal.aborted)finish(score,hits+'회 성공')},660)
   signal.addEventListener('abort',()=>clearTimeout(stop),{once:true})
  }else frameId=requestAnimationFrame(loop)
 }
 frameId=requestAnimationFrame(loop)
 signal.addEventListener('abort',()=>{over=true;cancelAnimationFrame(frameId);w.cleanup()},{once:true})
}

