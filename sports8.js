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
.fx8>header,.fx8>footer{position:relative;background:radial-gradient(ellipse at 8% 140%,#284774 0,transparent 58%),linear-gradient(100deg,#071426 0,#0d1a3c 64%,#182957 100%);box-shadow:0 0 13px #03031a85}
.fx8>header{padding-block:9px 10px}
.fx8Stats{display:grid;grid-template-columns:1fr auto 1fr;min-width:0}
.fx8Stats b{justify-self:start;display:flex;align-items:center;gap:7px;font-weight:900;font-feature-settings:'tnum';white-space:nowrap}
.fx8Stats b:before{content:'';width:4px;height:.9em;border-radius:3px;background:var(--accent);box-shadow:0 0 15px var(--accent);transform:skew(-9deg)}
.fx8Stats span{color:#f7fcff;font-weight:820;letter-spacing:.015em}
.fx8Stats em{justify-self:end;font-weight:800;font-style:normal;white-space:nowrap;display:flex;align-items:center;gap:5px}
.fx8Stats em:before{content:'';display:inline-block;width:13px;height:13px;border-radius:100%;background:conic-gradient(var(--accent) 0 72%,#ffffff38 72%)}
.fx8Stats em.urgent{color:#ff9c98}
.fx8Timer{height:5px;margin-top:5px;overflow:hidden}
.fx8Timer i{background:linear-gradient(90deg,#f3fcff,var(--accent) 43%);box-shadow:0 0 13px var(--accent)}
.fx8Play:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,#06031900 42%,#06072224 77%,#03082066)}
.fx8Hint{z-index:1;border:1px solid #91daf961;background:linear-gradient(90deg,#07142de6,#17345ad9);padding:8px 14px;box-shadow:0 6px 20px #00153744;letter-spacing:-.01em}
.fx8Count{z-index:2;font-weight:950;font-style:italic;line-height:1;letter-spacing:-.06em}
.fx8Count[hidden]{display:none}
.fx8>footer{font-weight:800}
.fx8>footer b{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fx8>footer span{font-size:clamp(12px,1.9vh,16px);padding:4px 10px;background:#0b1228ab;border:1px solid #9abaff44;border-radius:8px;color:#e5f3ff;white-space:nowrap}
.fx8>footer span.combo{color:var(--accent);border-color:var(--accent)}
@media(max-height:540px){.fx8>header,.fx8>footer{padding-block:4px}.fx8>footer span{padding:2px 7px}.fx8Timer{margin-top:3px;height:4px}.fx8Hint{font-size:12px;top:1%;padding:3px 8px}}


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
// Stadium and course textures are baked once per game. No per-frame pixel readback.
function haze(c,x,y,rx,ry,from,to){
 c.save();c.translate(x,y);c.scale(rx,ry)
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,from);g.addColorStop(1,to)
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function atmosphere(mode){
 return bitmap(1280,1024,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,590)
  const colors=[['#06072c','#562080','#ff5d79'],['#030920','#113486','#7dfdff'],['#010719','#143570','#4463a9'],['#050f2b','#0e2475','#327ecd']][mode]
  g.addColorStop(0,colors[0]);g.addColorStop(.69,colors[1]);g.addColorStop(1,colors[2]);c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<620;i++){
   const x=Math.random()*w,y=Math.random()*440,d=Math.random()
   c.fillStyle='rgba(218,245,255,'+d+')';c.fillRect(x,y,2*d,2*d)
   if(i%28===0)haze(c,x,y,8,8,'#b1dfff9a','#8caaff00')
  }
  if(mode<=1){
   const sunset=!mode
   const x=sunset?660:562,y=sunset?283:199,r=sunset?103:91
   haze(c,x,y,420,310,sunset?'#ff406fda':'#6b80ffbf','#da2fff00')
   if(!sunset){
    c.save();c.translate(x,y);c.rotate(-.35)
    for(let i=0;i<8;i++){c.strokeStyle=i%2?'#77fcffaa':'#bfc5ff80';c.lineWidth=i%3+1;c.beginPath();c.ellipse(0,0,r*(1.41+.08*i),r*(.24+.013*i),0,0,tau);c.stroke()}
    c.restore()
   }
   c.save()
   const disk=c.createLinearGradient(x,y-r,x+(sunset?0:r),y+r)
   disk.addColorStop(0,sunset?'#fffccf':'#acffff');disk.addColorStop(.37,sunset?'#ffd76f':'#365ec2');disk.addColorStop(1,sunset?'#ff407c':'#17164d')
   c.fillStyle=disk;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
   if(sunset){
    c.clip()
    for(let i=0;i<10;i++){c.fillStyle='#c73f89';c.fillRect(x-r,y-10+i*12,r*2,i*.83)}
   }
   c.restore()
   for(let i=0;i<2;i++){
    c.fillStyle=i?'#180e49':'#442666'
    const floor=mode?346:412
    c.beginPath();c.moveTo(0,h)
    for(let u=0;u<=w;u+=16)c.lineTo(u,floor+30*i-118*Math.abs(u/w-.5)-Math.random()*33+15*Math.cos(u*.016))
    c.lineTo(w,h);c.fill()
   }
   for(let layer=0;layer<2;layer++){
    for(let i=0;i<54;i++){
     const x=i*24,y=(mode?310:385)+Math.cos(i*.58)*28+Math.random()*80+layer*70-160*Math.abs(x/w-.5)
     c.fillStyle=layer?'#070d29':'#141541'
     c.fillRect(x,y,27,800)
     if(i%4===0){c.fillRect(x+12,y-35,2,35);c.fillStyle='#ff5f86';c.fillRect(x+11,y-36,4,5)}
     for(let b=y+5;b<785;b+=9)for(let j=0;j<3;j++)if(Math.random()>.45){
      c.fillStyle=Math.random()>.7?'#ffb478a6':layer?'#52dbffc0':'#986df59a';c.fillRect(x+4+6*j,b,4,3.4)
     }
    }
   }
   if(sunset){
    for(const xx of [221,1059]){
     c.save();c.translate(xx,300)
     for(let j=0;j<20;j++){
      c.rotate(tau/20);c.fillStyle='#ff90ea9f';c.fillRect(0,-131,1.6,132)
      c.fillStyle='#ffe995';c.fillRect(-8,-140,16,12)
     }
     for(let j=0;j<2;j++){c.strokeStyle=j?'#ffc7ff':'#ff6eaf';c.lineWidth=5;c.beginPath();c.arc(0,0,130-j*28,0,tau);c.stroke()}
     c.restore()
    }
    c.fillStyle='#101236'
    for(let x=0;x<w;x+=39){c.beginPath();c.moveTo(x-15,430);c.lineTo(x+19,355);c.lineTo(x+51,430);c.fill()}
   }
  }else{
   // Curved stands, lit railings and a segmented cantilevered roof.
   c.fillStyle='#030f28';c.fillRect(0,206,w,h)
   for(let i=-42;i<42;i++){
    const x=i*16+w/2,arc=124*(1-Math.cos(i*.047)),y=246-arc
    c.fillStyle=i%2?'#0c2141':'#153265'
    c.beginPath();c.moveTo(x,y);c.lineTo(x-12*i,y-93);c.lineTo(x-12*i+31,y-93);c.lineTo(x+19,y);c.fill()
    c.fillStyle='#6feaff';c.fillRect(x,y,17,5)
    c.fillStyle='#e5ffff';c.fillRect(x,y+6,13,3)
   }
   for(let k=0;k<9;k++){
    for(let i=-80;i<=80;i++){
     const x=640+i*8,y=290+k*72-(125-k*8)*(1-Math.cos(i*.025))
     c.fillStyle='#24395d';c.fillRect(x,y,8,60)
     for(let b=1;b<8;b++)for(let j=0;j<2;j++){
      c.fillStyle=['#e2fff6','#759af0','#0b143d','#ff879c','#093571','#f6fcff','#62baff'][Math.floor(Math.random()*7)]
      c.globalAlpha=.2+Math.random()*.7;c.fillRect(x+j*4,y+b*7+Math.random()*3,3,4)
     }
     c.globalAlpha=1;c.fillStyle=i%11?'#39d4ff':'#d6ffff';c.fillRect(x,y+60,8,4)
    }
   }
   for(const x of [90,395,885,1190]){
    const y=234-.00027*(x-640)**2
    c.save();c.translate(x,y);c.rotate((640-x)*.00066)
    c.fillStyle='#e8ffff'
    for(let j=0;j<30;j++)c.fillRect(j%10*9-45,Math.floor(j/10)*9-13,8,7)
    haze(c,0,0,182,128,'#81cfffed','#598fff00')
    haze(c,0,0,260,19,'#f8ffffee','#91ddff00')
    haze(c,0,0,65,42,'#ffffff','#81cfff00')
    c.restore()
   }
   for(let i=0;i<70;i++)haze(c,Math.random()*w,290+Math.random()*130,4,5,'#fff','#7eefff00')
  }
 })
}
function field(mode){
 return bitmap(768,1024,(c,w,h)=>{
  c.fillStyle=gradient(c,h,[['#21113f','#101033','#360e47'],['#102355','#07152e','#102355'],['#125e40','#219458','#13654a'],['#3b7eaa','#bde2f0','#3887bf']][mode]);c.fillRect(0,0,w,h)
  const line=(x,y,d,b,col)=>{c.fillStyle=col;c.fillRect(x,y,d,b)}
  const circle=(x,y,r,color,b)=>{c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=b;c.strokeStyle=color;c.stroke()}
  if(mode===2){
   for(let i=0;i<21;i++)if(i%2)line(0,i*h/21,w,h/21,'#001b2335')
   for(let i=0;i<15000;i++)line(Math.random()*w,Math.random()*h,.8,Math.random()*3,'#8effb844')
   // Penalty area faces the field. The goal centre is 26/32 along the pitch texture.
   c.strokeStyle='#d6fff3ce';c.lineWidth=1.7;c.strokeRect(206,530,356,302)
   c.strokeRect(265,702,238,130)
   c.beginPath();c.arc(w/2,605,102,PI*1.27,PI*1.73);c.stroke()
   circle(w/2,605,2,'#fff',1.8)
   line(0,831,w,2,'#dddfff');line(0,57,w,3,'#d6fff3')
   for(const x of [286,482])haze(c,x,750,150,370,'#96ffd42a','#3cd09900')
   for(const x of [320,450])haze(c,x,840,33,60,'#06123078','#12265400')
  }else if(mode===3){
   // Brushed ice, face-off marks, edge shading and reflected floodlights.
   for(let i=0;i<4800;i++){
    const x=Math.random()*w,y=Math.random()*h;line(x,y,1+Math.random()*32,.75,'#e5fcff30')
   }
   for(let i=0;i<540;i++){
    c.strokeStyle=i%2?'#06437917':'#fbffff66';c.lineWidth=Math.random()*.9
    c.beginPath();c.arc(Math.random()*w,Math.random()*h,75+Math.random()*400,Math.random()*tau,Math.random()*tau);c.stroke()
   }
   c.lineWidth=6;c.strokeStyle='#216c9c';c.strokeRect(14,14,w-28,h-28)
   line(0,h/2,w,5,'#d6366b9e');line(0,h*.7,w,9,'#116aa9af')
   for(const x of [150,w-150])for(const y of [308,h-308]){
    circle(x,y,68,'#c429576e',5);circle(x,y,7,'#9a1f517e',5)
    line(x-24,y-28,46,3,'#c429576e');line(x-24,y+28,46,3,'#c429576e')
   }
   circle(w*.5,h*.5,124,'#23629690',6);circle(w*.5,h*.5,112,'#4286a885',2)
   c.save();c.translate(w/2,h/2);c.rotate(-.32)
   circle(0,0,80,'#18690219',25)
   c.strokeStyle='#28749ac9';c.lineWidth=7;c.beginPath();c.ellipse(0,0,136,34,0,0,tau);c.stroke()
   c.restore()
   line(w/2-112,h/2-34,224,68,'#1e5482')
   c.fillStyle='#bcf5ff';c.font='italic 900 45px sans-serif';c.textAlign='center';c.fillText('ORBIT',w/2,h/2+16)
   for(const x of [0,w]){
    haze(c,x,h/2,80,h,'#083577cd','#21567700')
    for(let j=0;j<6;j++)haze(c,x?w-90:90,j*173,120,100,'#ffffff60','#8dfaff00')
   }
  }else{
   const hue=mode?'#51faff':'#ff3fc1'
   for(let i=0;i<12;i++)line(i*w/12,0,2,h,'#6ab4ff29')
   for(let i=0;i<18;i++)line(0,i*h/18,w,1.5,'#a194ff57')
   for(const side of [-1,1]){
    const wall=side<0?0:w-76
    line(wall,0,76,h,'#070c22')
    line(wall+38,0,5,h,hue)
    line(wall+21,0,2,h,'#9ceaff')
    for(let i=0;i<16;i++){
     line(wall+8,i*h/16+5,3,45,i%4===0?'#fff':hue)
     line(wall+27,i*h/16+5,8,22,'#32548c')
     const x=side>0?w-114:114,y=i*h/16
     c.fillStyle=i%4?'#93cefb73':'#c3ffff';c.beginPath();c.moveTo(x-16,y+16);c.lineTo(x,y);c.lineTo(x+16,y+16);c.lineTo(x,y+23);c.fill()
     haze(c,x,y,87,62,mode?'#19cdff20':'#ff65ce30','#635cff00')
    }
    for(let i=0;i<120;i++)line(76+Math.random()*(w-152),Math.random()*h,.8,Math.random()*60,'#8ee5ff1e')
   }
   if(!mode){
    for(let j=0;j<5;j++)haze(c,384+(j-2)*90,575,56,162,['#25c9ff68','#fd45c861','#9966ff78','#62ffdb63','#ffac3468'][j],'#21144400')
    for(let j=0;j<3;j++)circle(384,713,109+j*6,'#fb95ff51',2)
    c.font='italic 900 21px sans-serif';c.fillStyle='#fbdeffda';c.textAlign='center';c.fillText('TEAM ORBIT',384,752)
   }else{
    for(let x of [240,528])line(x,0,5,h,'#47b1ff41')
    for(let i=0;i<4;i++)line(w/2-2,i*h/4,4,130,'#9ac7fb40')
   }
  }
 })
}

function reflection(m){
 const image=Array.from({length:6},(_,side)=>bitmap(128,128,(c,w,h)=>{
  c.fillStyle=gradient(c,h,['#263779','#dae6ff','#86b6f9','#0e1a38','#4360a0']);c.fillRect(0,0,w,h)
  if(side===2||side===3){c.fillStyle=side===2?'#f2fcff':'#0b1737';c.fillRect(0,0,w,h);return}
  c.fillStyle='#fbffff';c.fillRect(0,60,128,6)
  for(let x of [18,67,97])c.fillRect(x,6,x===67?14:6,40)
  c.fillStyle=['#ff83d5','#88ffef','#6dffd0','#80edff'][m]
  c.fillRect(0,92,128,12)
 }))
 const map=new T.CubeTexture(image);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return map
}

const layouts=[
 // eye, look, field span at origin, playable width at closest action
 [[0,6.8,11],[0,1.15,.65],6.4,9.55],
 [[0,4.1,6.4],[0,.2,-3.3],5.6,7.7],
 [[0,2,7.4],[0,1.74,0],5.4,8.12],
 [[0,11,2.9],[0,0,0],11.4,7.76]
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
 let gloss
 const materials=new Map(),geometries=new Map(),maps=[]
 const texture=im=>{const t=new T.CanvasTexture(im);t.colorSpace=T.SRGBColorSpace;maps.push(t);return t}
 const group=(parent=scene)=>{const obj=new T.Group();parent.add(obj);return obj}
 function mesh(parent,key,geom,col,props={}){
  if(!geometries.has(key))geometries.set(key,geom())
  const tag=col+JSON.stringify(props)
  if(!materials.has(tag))materials.set(tag,props.flat?new T.MeshBasicMaterial({color:col}):new T.MeshPhongMaterial({
   color:col,specular:props.metalness?'#d8f7ff':props.roughness>.6?'#101c27':'#6687c6',
   shininess:props.metalness?67:29,...(props.metalness?{envMap:gloss,reflectivity:props.metalness*.72,combine:T.MixOperation}:{}),
   transparent:!!props.transparent,opacity:props.opacity??1}))
  const o=new T.Mesh(geometries.get(key),materials.get(tag));parent.add(o);return o
 }
 const flat={flat:true},shine={metalness:.44,roughness:.21}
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
 // Alpha-falloff shadow and glow cards replace full scene shadow maps on phones.
 const blendMap=texture(bitmap(128,128,c=>{haze(c,64,64,64,64,'#ffffff','#ffffff00')}))
 const card=(parent,x,y,z,a,b,map,tag,props)=>{
  const key='card:'+tag
  if(!materials.has(key))materials.set(key,new T.MeshBasicMaterial({map,...props}))
  if(!geometries.has('plate'))geometries.set('plate',new T.PlaneGeometry())
  const plane=new T.Mesh(geometries.get('plate'),materials.get(key))
  plane.position.set(x,y,z);plane.scale.set(a,b,1);parent.add(plane);return plane
 }
 const pool=(parent,x,y,z,r,color='#00031f',shine=false)=>{
  const q=card(parent,x,y,z,r*2,r*2,blendMap,'glow'+color+shine,{color,transparent:true,depthWrite:false,opacity:shine?.8:.89,blending:shine?T.AdditiveBlending:T.NormalBlending})
  q.rotation.x=-PI/2
  return q
 }
 const screen=(parent,x,y,z,a,b,map,tag,opts={})=>card(parent,x,y,z,a,b,map,tag,opts)
 function neon(parent,x,y,z,r,color){
  return card(parent,x,y,z,r,r,blendMap,'neon'+color,{color,transparent:true,depthWrite:false,opacity:.7,blending:T.AdditiveBlending})
 }
 // Repeated architectural details are instanced at one draw call per color.
 function batch(color,panels,reflective=false){
  if(!panels.length)return
  const sample=box(scene,0,0,0,1,1,1,color,reflective?shine:flat)
  scene.remove(sample)
  const inst=new T.InstancedMesh(sample.geometry,sample.material,panels.length)
  panels.forEach(([x,y,z,a,b,d,angle=0],i)=>{
   sample.position.set(x,y,z);sample.scale.set(a,b,d);sample.rotation.z=angle;sample.updateMatrix()
   inst.setMatrixAt(i,sample.matrix)
  })
  scene.add(inst);return inst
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
  if(!alt){
   renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
   const scale=clamp(cam.aspect/1.25,.38,1)
   const scaleY=clamp(1.25/cam.aspect,.38,1);scene.background.repeat.set(scale,scaleY);scene.background.offset.set((1-scale)*.5,(1-scaleY)*.63)
  }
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
  scene.fog=new T.Fog(m===2?0x136e96:0x15366d,19,62)
  const env=reflection(m);maps.push(env);gloss=env
  scene.add(new T.HemisphereLight(0xf5fbff,0x8a77da,1.09))
  const sun=new T.DirectionalLight(0xffecd8,1.95);sun.position.set(-4,8,4);scene.add(sun)
  const rim=new T.DirectionalLight(0x92ccff,2.25);rim.position.set(4,4,-6);scene.add(rim)
  floor=box(scene,0,-.07,ground[2],ground[0],.14,ground[1],m===3?'#ceddf7':'#f8fbff',{roughness:.86})
  const pattern=texture(tile);pattern.wrapT=T.RepeatWrapping;pattern.repeat.y=m===1?5:1;pattern.anisotropy=4;floor.material.map=pattern
  if(m!==2)for(let side of [-1,1]){
   const x=side*ground[0]*.5
   box(scene,x,.055,ground[2],.18,.16,ground[1],m===3?'#1064ae':'#164877',shine)
   box(scene,x,.15,ground[2],.115,.045,ground[1],m===0?'#fd87ff':'#67ffff',flat)
  }
  update=build({scene,group,mesh,box,orb,cyl,ring,badge,flat,shine,pattern,texture,screen,batch,pool,neon},m)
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
  scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()});materials.forEach(o=>o.dispose());geometries.forEach(o=>o.dispose());maps.forEach(o=>o.dispose())
  renderer?.dispose();renderer?.forceContextLoss()
 }
 return {draw,project,size,hit,cleanup,get w(){return w},get h(){return h}}
}
const xs=[-2.58,-1.29,0,1.29,2.58]
const lanes=[-2,1.5,.5,-1.5,2,1,-2,1.2,-1,-2.1,1.4,2.1,-.8,-2.1,1,2.05,-1.8,-.85,2,-1.8]
const spots=[[-2,2.7],[1.8,1.1],[.3,2.5],[-2.8,1.1],[2.75,2.75],[-.85,.65],[2.2,1.5],[-1.3,2.85],[.65,.78],[-2.25,1.8],[2.8,.75],[.65,2.7],[-2.75,1.2],[2.05,2.6],[.5,.45],[-2,2.6],[2.5,.7],[-1,.64],[2.5,2.7],[-2.5,.9]]
function build({scene,group,mesh,box,orb,cyl,ring,badge,flat,shine,pattern,texture,screen,batch,pool,neon},m){
 const ao=(p,r)=>pool(p,0,.014,0,r*1.95)
 const dots=['#29d0ff','#ff408b','#9658ff','#2affb7','#ff9823']
 // Dot-matrix fascia spans each arena. Animated objects remain independent.
 function fascia(label,tint){
  return texture(bitmap(1024,64,(c,w,h)=>{
   c.fillStyle=gradient(c,h,['#122046','#040819','#182147']);c.fillRect(0,0,w,h)
   c.fillStyle=tint;c.fillRect(0,0,w,3);c.fillRect(0,61,w,3)
   c.textAlign='center';c.fillStyle='#f1ffff';c.font='italic 900 34px sans-serif'
   c.fillText(label,w/2,44)
   for(let s of [-1,1]){
    for(let i=0;i<7;i++){
     let x=w/2+s*(245+40*i)
     c.strokeStyle=i%2===0?tint:'#fff';c.lineWidth=8
     c.beginPath();c.moveTo(x+s*14,17);c.lineTo(x,32);c.lineTo(x+s*14,47);c.stroke()
    }
   }
   c.fillStyle='#04092161';for(let y=0;y<64;y+=3)c.fillRect(0,y,w,1)
  }))
 }
 if(m===0){
  box(scene,0,.045,0,7.35,.2,1.72,'#190c32',shine)
  screen(scene,0,.052,.87,7.30,.166,fascia('NIGHT CARNIVAL','#ff68ae'),'carnival')
  for(let side of [-1,1])box(scene,0,.144,side*.854,7.3,.052,.042,'#ff9de6',flat)
  const structure=[],bulbs=[]
  for(let i=0;i<3;i++){
   const z=-3.45-i*1.55,r=3.36+i*.74
   const hoop=ring(scene,0,.23,z,r,.076,'#191b4b',shine);hoop.rotation.x=0
   const band=ring(scene,0,.23,z+.071,r,.032,i%2?'#6b9dff':'#ff50ba',flat);band.rotation.x=0
   for(let j=0;j<34;j++){
    const a=PI*j/33;bulbs.push([(r+.028)*Math.cos(a),.23+(r+.028)*Math.sin(a),z+.11,.075,.074,.047,a])
   }
  }
  for(let d of [-1,1]){
   for(let j=0;j<6;j++){
    structure.push([d*4.52,.42,2.7-j*1.68,.145,.84,.18])
    bulbs.push([d*4.52,.85,2.7-j*1.68,.2,.08,.19])
   }
   box(scene,d*4.52,.67,-1.43,.044,.032,8.45,d>0?'#ff73e5':'#65ecff',flat)
  }
  batch('#32124e',structure,true);batch('#fffbc7',bulbs)
  const targets=xs.map((x,i)=>{
   const p=group();p.position.x=x
   pool(p,0,.162,0,1,dots[i],true)
   cyl(p,0,.23,0,.55,.16,'#171225',shine)
   cyl(p,0,.32,0,.48,.05,dots[i],flat)
   cyl(p,0,.35,0,.32,.04,'#272248',shine)
   cyl(p,0,.91,0,.13,1.22,dots[i],shine)
   for(let j=0;j<3;j++)cyl(p,0,.53+j*.384,0,.132,.075,'#fff')
   orb(p,0,1.53,0,.17,dots[i],shine)
   const glow=group(p)
   cyl(glow,0,.955,0,.14,1.25,'#ffca10',flat)
   orb(glow,0,1.53,0,.18,'#fff6a4',flat)
   const crown=badge(glow,0,2.15,0,.41,'#ffd831');crown.rotation.x=-.33
   ring(glow,0,.37,0,.58,.043,'#ffdb19',flat)
   const halo=ring(glow,0,2.15,0,.52,.023,'#fff7ce',flat);halo.rotation.x=-.33
   const aura=neon(glow,0,2.12,-.14,1.85,'#ffaa11')
   return {glow,crown,halo,aura}
  })
  const hoop=group(),shadow=ao(scene,.51)
  ring(hoop,0,0,0,.58,.105,'#ff950f',shine)
  ring(hoop,0,.095,0,.58,.029,'#fffee0',flat)
  for(let j=0;j<8;j++){const a=j*PI/4;orb(hoop,.58*Math.cos(a),0,.58*Math.sin(a),.115,'#ffe26a',shine)}
  return (s,t)=>{
   targets.forEach(({glow,crown,halo,aura},i)=>{
    glow.visible=s.pick===i
    if(!glow.visible)return
    // Restrict yaw to keep the thin star face readable from the front.
    crown.rotation.y=.44*Math.sin(t*3.3);crown.rotation.z=.17*Math.sin(t*3)
    crown.position.y=halo.position.y=aura.position.y=2.14+Math.sin(t*4)*.065
    halo.scale.setScalar(.56+.035*Math.sin(t*7))
   })
   hoop.position.set(s.x,s.y,s.z);hoop.rotation.order='XZY';hoop.rotation.y=t*2.95+s.roll*4.5;hoop.rotation.x=s.roll
   shadow.position.set(s.x,s.z<.88?.152:.012,s.z)
   shadow.scale.setScalar(1.7+s.y*.24)
  }
 }
 if(m===1){
  const ball=group();orb(ball,0,0,0,.414,'#d0edff',{metalness:.94,roughness:.12})
  for(let d of [-.12,.12])ring(ball,0,d,0,.398,.022,'#183fc5')
  ring(ball,0,0,0,.406,.014,'#83ffff',flat)
  for(const sign of [-1,1])orb(ball,0,.378*sign,0,.083,'#fdca57',shine)
  const shadow=ao(scene,.48),shineBall=pool(scene,0,.019,1.1,.9,'#2bc6ed',true)
  const arches=Array.from({length:5},(_,i)=>{
   const p=group()
   for(let j of [-1,1]){
    box(p,j*1.26,.84,0,.21,1.7,.31,'#214b93',shine)
    box(p,j*1.26,.84,.182,.10,1.64,.04,'#9affe6',flat)
    box(p,j*1.26,.14,0,.44,.26,.43,'#192d66')
    pool(p,j*1.26,.014,0,.93,'#27d4ff',true)
   }
   box(p,0,1.76,0,2.74,.23,.36,'#12365f',shine)
   box(p,0,1.77,.19,2.74,.079,.03,'#bdfff1',flat)
   box(p,0,.015,0,2.37,.025,.42,'#51ffbd',flat)
   const gem=badge(p,0,.87,.07,.35,'#ffbd26');gem.rotation.x=-.1
   const halo=neon(p,0,.84,-.06,1.38,'#ffb30d')
   return {p,gem,halo}
  })
  const frame=[],tubes=[],bars=[]
  for(let side of [-1,1])for(let j=0;j<10;j++){
   let z=7-6*j
   const x=side*(4.7+Math.sin(j*.75)*.32),height=2.8+Math.sin(j*8.1)*2.1
   frame.push([x,height/2,z,.98,height,1.66],[side*3.68,.12,z,.31,.29,5.9])
   tubes.push([x-side*.25,height/2,z+.856,.045,height,.04],[side*3.53,.28,z,.048,.04,4.7])
   for(let k=0;k<4;k++)bars.push([x,height-k*.28,z+.86,.69,.059,.046],[side*3.54,.28,z-k*.18,.092,.13,.085])
  }
  const city=[batch('#141638',frame,true),batch('#ff52c6',tubes),batch('#53eaff',bars)]
  for(let d of [-1,1])box(scene,d*3.65,.29,-25,.042,.03,60,'#57f6ff',flat)
  let last=0,prevX=0
  const axis=V()
  return (s,t)=>{
   const dt=t-last,dx=s.x-prevX
   // Roll about the velocity tangent, preserving visual continuity through steering.
   axis.set(-dt*8,0,-dx)
   const travel=axis.length()
   if(travel)ball.rotateOnWorldAxis(axis.normalize(),travel/.414)
   prevX=s.x;last=t
   ball.position.set(s.x,.43+s.hop,1.1)
   shadow.position.set(s.x,.017,1.1);shineBall.position.x=s.x;shadow.scale.setScalar(1.72+s.hop)
   pattern.offset.y=t*8/14.4
   city.forEach(o=>o.position.z=(t*8)%6)
   arches.forEach(({p,gem,halo},j)=>{
    // Let gates pass the camera after crossing instead of popping out of existence.
    const next=s.index-1+j
    const z=1.1-(gateTime(next)-t)*8
    p.visible=next>=0&&next<20&&z<5.75
    if(p.visible){
     p.position.set(lanes[next],0,z)
     gem.visible=halo.visible=next>=s.index;gem.rotation.y=Math.sin(t*3+next)*.74
     gem.position.y=halo.position.y=.86+Math.sin(t*5+next)*.091
    }
   })
  }
 }


 if(m===2){
  const net=texture(bitmap(256,256,(c,w,h)=>{
   c.strokeStyle='#e8ffffbb';c.lineWidth=1.8;c.beginPath()
   for(let j=0;j<=8;j++){
    const y=j*32
    c.moveTo(0,y);c.lineTo(w,y);c.moveTo(y,0);c.lineTo(y,h)
   }
   c.stroke()
  }))
  const rail=fascia('ORBIT   ★   CUP','#74ffb6')
  for(let side of [-1,1]){
   cyl(scene,side*3.4,1.82,.06,.086,3.64,'#fff')
   screen(scene,side*3.4,1.82,1.05,2,3.64,net,'net',{transparent:true,side:T.DoubleSide,opacity:.58,depthWrite:false}).rotation.y=PI/2
   if(side<0)for(let j=0;j<4;j++)screen(scene,(j-1.5)*1.70,3.64,1.04,1.7,2,net,'net').rotation.x=PI/2
   for(let i=0;i<3;i++)cyl(scene,side*3.4,1.82,.54+i*.62,.014,3.63,'#c6e6ee')
   box(scene,side*3.4,3.64,1.05,.04,.05,2,'#fff')
   for(let i=0;i<3;i++)cyl(scene,side*3.4,i*.11+.072,.06,.093,.059,'#0459d8',shine)
   pool(scene,side*3.4,.019,.06,.42)
   box(scene,side*7,.46,-15,10,.92,.1,'#072143')
   screen(scene,side*8,.46,-14.907,14,.90,rail,'ad')
  }
  for(let i=0;i<3;i++)box(scene,0,3.62,.5+i*.62,6.8,.031,.033,'#b9dbea')
  box(scene,0,3.64,.06,6.92,.16,.15,'#fff')
  box(scene,0,.025,.02,6.9,.03,.09,'#fafafa',flat)
  box(scene,0,.32,-15.2,40,.64,.2,'#125883')
  box(scene,0,.92,-14.91,40,.045,.1,'#92ffe1',flat)
  const ball=group(),shadow=ao(scene,.36)
  orb(ball,0,0,0,.315,'#fffefe',{roughness:.37})
  const pent=()=>new T.CylinderGeometry(.106,.106,.020,5)
  const geo=new T.IcosahedronGeometry(1,0),ico=geo.getAttribute('position')
  const seen=new Set()
  for(let j=0;j<ico.count;j++){
   const dir=new T.Vector3().fromBufferAttribute(ico,j),key=dir.toArray().join(',')
   if(seen.has(key))continue
   seen.add(key);const panel=mesh(ball,'pentagon',pent,'#101b3e')
   panel.position.copy(dir).multiplyScalar(.307);panel.quaternion.setFromUnitVectors(V(0,1,0),dir)
  }
  geo.dispose()
  const gloves=group(),hands=[]
  for(let side of [-1,1]){
   const glove=group(gloves);glove.position.x=.38*side;glove.rotation.z=-side*.31
   hands.push(glove)
   const palm=orb(glove,0,0,.07,.31,'#ffffff');palm.scale.set(.302,.335,.18)
   box(glove,0,-.31,.09,.48,.2,.21,'#05265e',shine)
   box(glove,0,-.36,.205,.5,.055,.025,'#3dffd6',flat)
   for(let j=0;j<4;j++){
    const x=(j-1.5)*.129*side,length=[.241,.277,.241,.191][j]
    const finger=orb(glove,x,.243,.063,.12,'#faffff');finger.scale.set(.082,length,.099)
    const tip=orb(glove,x,.205+length,.072,.08,'#1790ee');tip.scale.set(.082,.095,.106)
   }
   const thumb=orb(glove,-side*.265,.015,.073,.12,'#ecffff');thumb.scale.set(.103,.206,.132);thumb.rotation.z=side*.55
   const crest=badge(glove,0,-.012,.248,.154,'#144ea8');crest.rotation.x=0
  }
  const spot=pool(scene,0,.015,0,.61,'#b7edff',true)
  return (s,t)=>{
   const kick=clamp((t%1.5-1.18)/.32,0,1),push=Math.sin(PI*kick)*s.save
   ball.position.set(s.bx,s.by,s.bz);ball.rotation.set(t*6,t*1.64,.2)
   shadow.position.set(s.bx,.016,s.bz);shadow.scale.setScalar(1.02+s.by*.16)
   spot.position.set(s.bx,.019,s.bz)
   gloves.position.set(s.x*.95,1.74+(s.y-1.74)*.95,.38+push*.32)
   gloves.rotation.z=-s.x*.08
   hands.forEach((hand,i)=>{
    const d=i?1:-1
    hand.position.x=d*(.38-.08*push)
    hand.rotation.y=d*(.17+.3*push)
    hand.rotation.x=-.24*push
    hand.rotation.z=-d*(.29-.11*push)
   })
  }
 }
 const striker=group(),puck=group()
 const aoPaddle=pool(scene,0,.013,3.59,1.19),aoPuck=pool(scene,0,.01,2.6,.51)
 cyl(striker,0,.16,0,.74,.27,'#03216b',shine)
 ring(striker,0,.31,0,.68,.045,'#5bf9ff',flat)
 cyl(striker,0,.36,0,.49,.14,'#1146b2',shine)
 orb(striker,0,.47,0,.36,'#0647de',shine)
 ring(striker,0,.47,0,.425,.018,'#88f4ff',flat)
 const chevron=badge(striker,0,.834,0,.186,'#e1f4ff')
 cyl(puck,0,.16,0,.24,.18,'#0b1034',shine)
 ring(puck,0,.237,0,.202,.034,'#ff3684',flat)
 cyl(puck,0,.26,0,.138,.026,'#ec0d51')
 const bolts=[],diodes=[]
 for(const side of [-1,1]){
  const z=side*4.4
  box(scene,0,-.08,z,6.76,.39,.23,'#073062',shine)
  box(scene,0,.13,z,6.67,.074,.052,'#8cefff',flat)
  box(scene,side*3.315,-.013,0,.22,.29,8.9,'#0c2351',shine)
  for(let j=0;j<9;j++){
   bolts.push([side*3.31,.148,j-4,.16,.06,.32])
   diodes.push([side*3.31,.148,j-3.62,.053,.056,.35])
  }
 }
 batch('#28639d',bolts,true);batch('#90f3ff',diodes)
 const blocks=Array.from({length:10},(_,i)=>{
  const p=group(),color=i<5?'#ee2160':'#7432ee'
  pool(p,0,.017,.1,.775)
  cyl(p,0,.11,0,.5,.17,'#1c1648',shine)
  cyl(p,0,.213,0,.472,.2,color,shine)
  ring(p,0,.313,0,.428,.025,'#fff8fa',flat)
  const face=badge(p,0,.344,0,.32,'#ffc437')
  return {p,face}
 })
 return (s,t)=>{
  striker.position.set(s.x,0,3.5);puck.position.set(s.bx,0,s.bz)
  aoPaddle.position.x=s.x;aoPuck.position.set(s.bx,.015,s.bz+.04)
  chevron.rotation.z=.11*Math.sin(t*3)
  blocks.forEach(({p,face},i)=>{
   const b=s.blocks[i];p.visible=b.active;p.position.set(b.x,0,b.z)
   face.rotation.z=Math.sin(t*2+i*.6)*.28
   face.position.y=.34+.04*Math.sin(t*4+i*.64)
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
 const sparks=[],keys=new Set(),trail=[]
 const reduced=window.matchMedia?.('(prefers-reduced-motion:reduce)').matches
 let result=null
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
  chain.classList.toggle('combo',streak>=2)
  result=n?{at:age,n,x:a,y:b,chain:streak}:null
  if(n&&!reduced)for(let i=0;i<16;i++){const r=Math.random()*tau,l=38+Math.random()*97;sparks.push({a,b,dx:Math.cos(r)*l,dy:Math.sin(r)*l,time:age})}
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
    s.x=ringX(i,u);s.z=2.45;s.y=.67;s.roll=.12
    if(u>1.98&&!landed){landed=true;award(0,s.x,0,0,'다음 기회에!')}
   }else{
    const p=clamp((u-launch)/.75,0,1),d=Math.abs(s.x-xs[s.pick])
    s.z=mix(2.45,0,p);s.y=.67-.17*p+2.02*4*p*(1-p);s.roll=.12*(1-p)+.28*Math.sin(p*PI)
    if(p===1&&!landed){
     landed=true
     const pts=d<=.38?10:d<=.78?5:0
     award(pts,s.x,.5,0,pts===10?'정중앙!':pts?'아슬아슬!':'조금 더 가까이')
    }
   }
   put(hint,landed?'다음 기둥을 노려요':launch>=0?'날아가는 중!':cue)
  }else if(m===1){
   if(!keys.size&&tiltAt>touchAt+600&&ptr===null&&sensors?.enabled?.())s.tx=clamp(tilt,-1,1)*2.92
   s.x+=clamp((s.tx-s.x)*(-Math.expm1(-dt*24)),-8.3*dt,8.3*dt)
   s.hop=Math.max(0,(s.hopV||0)*dt+s.hop-4.9*dt*dt);s.hopV=s.hop>0?s.hopV-9.8*dt:0
   while(s.index<20&&t>=gateTime(s.index)){
    const x=lanes[s.index++],good=s.active&&Math.abs(s.x-x)<=.9
    award(good?5:0,s.x,.45,1.1,good?'통과!':'아치 이탈')
    if(!good)s.hopV=2.1
   }
   put(countEl,s.index+' / 20개')
  }else if(m===2){
   const i=Math.min(19,Math.floor(t/1.5)),p=(t-i*1.5)/1.18
   if(i!==turn){turn=i;landed=false;s.save=0}
   const [x,y]=spots[i],travel=Math.hypot(s.x-s.tx,s.y-s.ty),f=travel?Math.min(-Math.expm1(-dt*34),dt*16/travel):1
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
  // The path is sampled in the same coordinates as the actual throw and shot.
  const high=Math.min(1.3,Math.max(.76,w.w/430))
  if((m===1||m===3||m===2&&s.bz<-.84)&&!reduced){
   const point=m===1?w.project(s.x,.33+s.hop,1.1):m===2?w.project(s.bx,s.by,s.bz):w.project(s.bx,.26,s.bz)
   const r=m===1?w.size(.26,.36,1.1):m===2?w.size(.145,s.by,s.bz):w.size(.14,.25,s.bz)
   const last=trail.at(-1)
   if(!last||Math.hypot(point[0]-last.x,point[1]-last.y)<w.w*.38){
    if(!last||t-last.t>.009)trail.push({x:point[0],y:point[1],r,t})
   }else trail.length=0
   const delay=m===2?.16:.14
   while(trail.length&&t-trail[0].t>delay)trail.shift()
   c.save();c.lineCap='round'
   for(let j=1;j<trail.length;j++){
    const l=trail[j-1],q=trail[j],p=1-(t-q.t)/delay
    c.strokeStyle=m===1?'#affbff':m===2?'#f5ffee':'#ff1d56';c.globalAlpha=.68*p
    if(m===1&&Math.abs(q.x-l.x)<.2)continue
    if(j>trail.length-(m===1?3:2))continue
    c.lineWidth=Math.max(.5,r*p*1.5)
    c.beginPath();c.moveTo(l.x,l.y);c.lineTo(q.x,q.y);c.stroke()
   }
   c.restore()
  }else trail.length=0
  if(m===0&&launch<0&&!landed){
   const [x,y]=w.project(s.x,.33,0),[u,v]=w.project(s.x,s.y,s.z)
   const r=w.size(.49),ready=Math.abs(s.x-xs[s.pick])<=.38,col=ready?'#8dffde':'#fff7b1'
   c.save();c.strokeStyle=col;c.lineWidth=2.5*high;c.setLineDash([5*high,5*high]);c.beginPath();c.moveTo(u,v);c.lineTo(x,y);c.stroke();c.setLineDash([])
   c.fillStyle=ready?'#a8fff949':'#fff39329';c.beginPath();c.ellipse(x,y,r,r*.48,0,0,tau);c.fill();c.stroke()
   for(let j=1;j<11;j++){
    const p=j/11,[sx,sy]=w.project(s.x,.67-.17*p+2.02*4*p*(1-p),2.45*(1-p))
    c.fillStyle=col;c.globalAlpha=.44+(ready?.35:0)
    c.beginPath();c.arc(sx,sy,high*(ready?2.6:1.6),0,tau);c.fill()
   }
   c.restore()
  }else if(m===2&&!landed){
   const [x,y]=spots[turn],[a,b]=w.project(x,y,0),r=w.size(.53,y)
   const have=s.active&&Math.hypot(s.x-x,s.y-y)<.86
   c.save();c.strokeStyle=have?'#73ffe4':'#fff78d';c.shadowBlur=5;c.shadowColor=have?'#25a7ff':'#d46a14';c.lineWidth=3.6
   c.beginPath();c.arc(a,b,r,0,tau);c.stroke()
   c.strokeStyle='#fff';c.lineWidth=2.7;c.beginPath();c.arc(a,b,r*1.31,-PI/2,tau*(1-clamp((t-1.5*turn)/1.18,0,1))-PI/2);c.stroke()
   for(let j=0;j<4;j++){
    const dx=Math.cos(j*PI/2),dy=Math.sin(j*PI/2)
    c.beginPath();c.moveTo(a+dx*r*.82,b+dy*r*.82);c.lineTo(a+dx*r*1.16,b+dy*r*1.16);c.stroke()
   }
   c.restore()
  }else if(m===3&&!s.free&&score<100){
   const [x,y]=w.project(s.bx,.24,s.bz),a=s.x<-.1?.38:-.38
   c.save();c.fillStyle='#002761'
   for(let j=1;j<6;j++){
    const [xx,yy]=w.project(s.bx+Math.sin(a)*j*.32,.24,s.bz-Math.cos(a)*j*.32)
    c.globalAlpha=.93-j*.115;c.beginPath();c.arc(xx,yy,high*2.8,0,tau);c.fill()
   }
   c.restore()
  }
  if(result&&t-result.at<.67){
   const p=(t-result.at)/.67,{x,y,n,chain}=result
   c.save();c.globalAlpha=clamp((1-p)*3,0,1)
   const ox=clamp(x,42,w.w-42),oy=clamp(y-26-(reduced?0:p*46),44,w.h-28)
   c.textAlign='center';c.lineJoin='round';c.font='italic 900 '+Math.round(30*high)+'px Mont,sans-serif'
   c.strokeStyle='#060b2c';c.lineWidth=6;c.strokeText('+'+n,ox,oy)
   c.fillStyle='#fff58b';c.fillText('+'+n,ox,oy)
   if(chain>=2){
    c.font='italic 900 '+Math.round(14*high)+'px Mont,sans-serif';c.lineWidth=4
    c.strokeText(chain+' COMBO',ox,oy+17);c.fillStyle='#a1fff4';c.fillText(chain+' COMBO',ox,oy+17)
   }
   c.restore()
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
  const p=m===2?w.hit(x,y,0):{x:(x-w.w/2)/w.size(1,m===1?.43:.35,m===1?1.1:3.5)}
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
  timeEl.classList.toggle('urgent',limit-t<=5)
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

