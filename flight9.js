import * as THREE from './assets/three.js'

export const games=[{
 id:75,title:'오비탈 도킹',icon:'Orbit',mins:2,
 desc:'우주선을 조종해 세 개의 관문을 통과하고 정거장에 도킹하세요.',
 rules:['화면을 누르거나 방향키로 원의 중심을 향해 이동하세요. 센서를 켜면 휴대폰을 기울여 조종할 수 있어요.','＋와 − 또는 W와 S로 목표 속도를 맞추세요. ‘정밀’ 모드에서는 관문이 움직여요.','초록색이면 통과 버튼이나 스페이스 바를 누르세요. 관문마다 10초부터 1초에 1점씩 잃어요. 별 하나로 5점을 만회해요.']
}]
const tau=Math.PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const fov=52,span=2*Math.tan(fov*Math.PI/360)
const colors={glow:'#67f9ff',lock:'#86ffc2'}
function background(c,w,h){
 const g=c.getContext('2d')
 c.width=w;c.height=h
 let seed=3201
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 const haze=(x,y,r,a,b)=>{
  let grad=g.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,a);grad.addColorStop(1,b);g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.fillStyle='#020618';g.fillRect(0,0,w,h)
 haze(w*.79,h*.19,w*.72,'#182356','#07092700')
 haze(w*.15,h*.90,w*.61,'#193448','#02102000')
 for(let i=0;i<128;i++){
  let x=rand()*w,y=h*(.83-.68*x/w+.34*(rand()-.5))
  haze(x,y,(rand()*.17+.02)*w,i%3?'#7a5fee0a':'#80bbff09','#432fc800')
 }
 for(let i=0;i<Math.min(w*h/320,2400);i++){
  let x=rand()*w,y=rand()*h,r=.3+Math.pow(rand(),6)*1.6
  g.fillStyle=['#fff','#c9dcff','#aaaaff','#ffe6b9'][i%4]
  g.globalAlpha=.24+rand()*.76
  g.beginPath();g.arc(x,y,r*.74,0,tau);g.fill()
  if(r>1.78){
   haze(x,y,r*7,'#759dff61','#679bff00')
   g.fillStyle='#d7eeffb5';g.fillRect(x-.4,y-4,.8,8);g.fillRect(x-3,y-.4,6,.8)
  }
 }
 g.globalAlpha=1
 // Distant atmosphere beneath the powered approach corridor.
 const r=Math.max(w,h)*1.32,cx=w*.025,cy=h*.49+r
 let earth=g.createRadialGradient(cx,cy,r*.6,cx,cy,r*1.07)
 ;[[0,'#04091c'],[.65,'#091434'],[.78,'#0d2658'],[.83,'#194c83'],[.846,'#4dbffa'],[.85,'#c3f4ff'],[.855,'#529cff99'],[.87,'#2864cc41'],[1,'#213abb00']].forEach(([at,color])=>earth.addColorStop(at,color))
 g.fillStyle=earth;g.fillRect(0,0,w,h)
 g.save();g.translate(cx,cy);g.beginPath();g.arc(0,0,r*.997,0,tau);g.clip()
 for(let i=0;i<3300;i++){
  let a=rand()*.95-.04,d=r*(.70+rand()*.3)
  g.save();g.rotate(a);g.translate(0,-d)
  g.fillStyle=i%3?'#b5e3ff0a':'#9edcff13'
  g.beginPath();g.ellipse(0,0,rand()*r*.027,rand()*r*.003+.24,rand()*.42,0,tau);g.fill();g.restore()
 }
 // Night-side city clusters, compressed toward the planetary limb.
 const flecks=Math.min(200,Math.ceil(w*h/2200)+48)
 for(let i=0;i<flecks;i++){
  const a=rand()*Math.min(w/r*1.4,.97),d=r*(.66+.32*rand()),amount=.28+.84*rand()
  const x=cx+d*Math.sin(a),y=cy-d*Math.cos(a)
  if(x>w+40||y>h+40)continue
  haze(x,y,17*amount,'#ffc98022','#ff9c3d00')
  g.save();g.translate(x,y);g.rotate(a-.4+rand()*.5);g.scale(1,.28)
  let ox=0,oy=0
  for(let j=0;j<25;j++){
   ox+=(rand()-.49)*14;oy+=(rand()-.52)*9
   g.globalAlpha=.18+rand()*.74
   g.fillStyle=j%7?'#ffc57c':'#fff6e9'
   g.fillRect(ox,oy,amount*(rand()*1.6+.3),amount*(rand()*3.7+.5))
  }
  g.restore()
 }
 // Backlit banded moon, with the far and near halves of its ring drawn separately.
 const rad=Math.min(w*.096,h*.109)
 g.save()
 g.translate(w*.651,h*.173)
 g.rotate(-.29)
 haze(0,0,rad*2.6,'#ce77ffd0','#511a9f00')
 const orbit=(from,to)=>{
  for(let i=0;i<22;i++){
   let d=rad*(1.28+i*.037)
   g.beginPath();g.ellipse(0,0,d,d*.215,0,from,to)
   g.lineWidth=.022*rad;g.globalAlpha=i===8||i===15?.9:.2+rand()*.33
   g.strokeStyle=i<14?'#a2a6fd':'#ffc795';g.stroke()
  }
  g.globalAlpha=1
 }
 orbit(Math.PI,tau)
 g.save();g.beginPath();g.arc(0,0,rad,0,tau);g.clip()
 const surface=g.createLinearGradient(0,-rad,0,rad)
 ;['#fff3a1','#ff926a','#da739e','#c870be','#a66cda','#743eb3','#5953b2','#5b8ce0'].forEach((c,i)=>surface.addColorStop(i/7,c))
 g.fillStyle=surface;g.fillRect(-rad,-rad,2*rad,2*rad)
 for(let i=0;i<65;i++){
  const y=(2*rand()-1)*rad
  g.beginPath();g.moveTo(-rad,y);g.quadraticCurveTo(0,y+rad*.34,rad,y)
  g.lineWidth=(.014+rand()*.045)*rad;g.strokeStyle=i%2?'#fff9bc28':'#4612622c';g.stroke()
 }
 const shadow=g.createRadialGradient(rad*.43,rad*.59,0,rad*.4,rad*.56,rad*1.5)
 ;['#0b0c2efa','#161532e3','#261348a6','#50145828','#fdba8600'].forEach((c,i)=>shadow.addColorStop(i/4,c))
 g.fillStyle=shadow;g.fillRect(-rad,-rad,2*rad,2*rad)
 g.restore()
 g.beginPath();g.arc(0,0,rad,-Math.PI,-1.07);g.strokeStyle='#ffdfcaaa';g.lineWidth=rad*.043;g.stroke()
 orbit(0,Math.PI)
 g.restore()

 g.restore()
 haze(w*.12,h*.495,h*.18,'#c6edffb3','#55c2ff00')
}
function scene3d(canvas,gl){
 const T=THREE
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1))
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(fov,1,.1,140)
 const hull=new T.Group(),port=new T.Group(),spin=new T.Group(),fans=[]
 const glowCanvas=document.createElement('canvas')
 glowCanvas.width=glowCanvas.height=96
 const gc=glowCanvas.getContext('2d'),glow=gc.createRadialGradient(48,48,0,48,48,48)
 ;[[0,'#ffffff'],[.18,'#94f8ffb8'],[.5,'#56bbff38'],[1,'#238fff00']].forEach(([at,col])=>glow.addColorStop(at,col))
 gc.fillStyle=glow;gc.fillRect(0,0,96,96)
 const flare=new T.CanvasTexture(glowCanvas),flareMat=new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false})
 function lamp(parent,x,y,z,size){
  let star=new T.Sprite(flareMat);star.scale.setScalar(size);star.position.set(x,y,z);parent.add(star)
 }
 scene.add(hull,port);port.add(spin)
 const steel=(color,metalness=.46,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const luminous=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const ivory=steel(0xd6e2f1,.31),silver=steel(0x8199b9),dark=steel(0x1d2a4d),blue=steel(0x334db7),black=steel(0x080e22,.6,.16)
 const neon=luminous(0x57f5ff),gold=luminous(0xffbb68),hot=luminous(0xeaffff),orange=steel(0xff742a,.31)
 const boxGeometry=new T.BoxGeometry(1,1,1)
 function mesh(parent,geometry,material,x=0,y=0,z=0){
  let obj=new T.Mesh(geometry,material)
  obj.position.set(x,y,z);parent.add(obj);return obj
 }
 function box(group,mat,x,y,z,w,h,d){
  const m=mesh(group,boxGeometry,mat,x,y,z);m.scale.set(w,h,d);return m
 }
 function tube(group,mat,x,y,z,front,back,length){
  const m=mesh(group,new T.CylinderGeometry(back,front,length,24,1),mat,x,y,z)
  m.rotation.x=Math.PI/2;return m
 }
 function hoop(group,mat,x,y,z,r,thickness){
  return mesh(group,new T.TorusGeometry(r,thickness,10,64),mat,x,y,z)
 }
 // Docking tunnel, striped collar and independently rotating optical guidance assembly.
 hoop(port,ivory,0,0,0,3.22,.29)
 hoop(port,dark,0,0,.12,3.02,.095)
 hoop(port,neon,0,0,.21,2.98,.043)
 hoop(port,silver,0,0,-1.45,3.14,.19)
 hoop(port,neon,0,0,-1.32,2.99,.035)
 hoop(spin,dark,0,0,0,3.83,.13)
 for(let i=0;i<24;i++){
  const a=i*tau/24,x=Math.cos(a),y=Math.sin(a)
  box(port,i%3?dark:orange,x*3.29,y*3.29,-.68,.39,.34,1.7).rotation.z=a
  box(spin,i%3?silver:ivory,x*3.61,y*3.61,.12,i%3 ? .56 : 1,.46,.56).rotation.z=a
  if(i%3===1)lamp(spin,x*3.62,y*3.62,.56,1.45)
  box(spin,i%3?neon:gold,x*3.62,y*3.62,.42,.104,.33,.04).rotation.z=a
 }
 for(let sign of [-1,1]){
  box(port,silver,sign*7,0,-1.7,7,.42,.43)
  box(port,ivory,sign*4.7,0,-1.45,1.72,1.05,1.32)
  box(port,dark,sign*4.7,.12,-.75,1.3,.44,.09)
  for(let j=0;j<5;j++)box(port,neon,sign*(4.19+j*.245),.15,-.69,.14,.12,.034)
  for(let i=0;i<4;i++){
   let x=sign*(6.45+i*1.76)
   box(port,dark,x,0,-1.95,1.56,4.9,.17)
   box(port,blue,x,0,-1.82,1.43,4.75,.08)
   for(let j=-3;j<=3;j++)box(port,silver,x,j*.63,-1.76,1.45,.027,.04)
   box(port,silver,x,0,-1.72,.045,4.8,.025)
   box(port,gold,x,2.5,-1.92,.16,.12,.13)
  }
 }
 // Swept wings and a glazed canopy on a tapered shuttle body.
 tube(hull,ivory,0,0,0,.19,.49,2.45).scale.x=1.25
 tube(hull,dark,0,0,.98,.46,.42,.64).scale.x=1.37
 const dome=mesh(hull,new T.SphereGeometry(.51,24,12),black,0,.24,-.28)
 dome.scale.set(.77,.57,1.75)
 box(hull,neon,0,.51,-.20,.048,.052,.75)
 for(const sign of [-1,1]){
  const wing=new T.Shape()
  wing.moveTo(sign*.25,-.88);wing.lineTo(sign*2,1.05);wing.lineTo(sign*1.87,1.38);wing.lineTo(sign*.27,1.02);wing.closePath()
  const feather=mesh(hull,new T.ExtrudeGeometry(wing,{depth:.105,bevelEnabled:true,bevelSize:.042,bevelThickness:.04,bevelSegments:2}),ivory)
  feather.rotation.x=Math.PI/2
  box(hull,blue,sign*1.4,.052,.65,.23,.09,1.22).rotation.y=sign*.71
  box(hull,neon,sign*1.71,.014,1.31,.36,.062,.07).rotation.y=-sign*.22
  box(hull,dark,sign*.64,.4,.80,.105,.95,.76).rotation.z=-sign*.28
  box(hull,orange,sign*.74,.82,.83,.115,.10,.70).rotation.z=-sign*.28
  const x=sign*.94
  tube(hull,blue,x,.05,.74,.20,.33,1.19)
  tube(hull,ivory,x,.05,.91,.33,.31,.43)
  tube(hull,black,x,.05,1.24,.31,.25,.42)
  lamp(hull,x,.05,1.52,1.32);hoop(hull,neon,x,.05,1.45,.24,.043)
  tube(hull,hot,x,.05,1.46,.18,.18,.03)
  const jet=mesh(hull,new T.ConeGeometry(.21,1.52,16),new T.MeshBasicMaterial({color:0x4cceff,transparent:true,opacity:.64,blending:T.AdditiveBlending,depthWrite:false}),x,.05,2.14)
  jet.rotation.x=Math.PI/2;fans.push(jet)
 }
 tube(hull,black,0,0,1.26,.39,.32,.21);hoop(hull,gold,0,0,1.38,.28,.043)
 tube(hull,neon,0,0,1.38,.20,.20,.02)
 // Reflective solar cells with filaments and cyan energy buses.
 const glass=document.createElement('canvas');glass.width=96;glass.height=256
 const pv=glass.getContext('2d'),blueprint=pv.createLinearGradient(0,0,96,256)
 ;['#345989','#273e80','#3872bf','#0b2672','#1b3361'].forEach((c,i)=>blueprint.addColorStop(i/4,c))
 pv.fillStyle=blueprint;pv.fillRect(0,0,96,256)
 for(let x=0;x<96;x+=6){
  pv.fillStyle=x%24?'#ebfbff38':'#ffffff86';pv.fillRect(x,0,1,256)
 }
 for(let y=0;y<256;y+=16){
  pv.fillStyle='#061536';pv.fillRect(0,y,96,1)
  pv.fillStyle='#ffffff52';pv.fillRect(0,y+1,96,1)
 }
 const cellMap=new T.CanvasTexture(glass);cellMap.colorSpace=T.SRGBColorSpace
 blue.map=cellMap;blue.color.setHex(0xc3ddff);blue.metalness=.12;blue.roughness=.27
 blue.emissive.setHex(0x121c57)
 const sapphire=steel(0x2049a8,.21,.3)
 const guidance=new T.Group();port.add(guidance)
 for(let i=0;i<8;i++){
  const a=(i+.5)*tau/8,x=Math.cos(a),y=Math.sin(a)
  box(guidance,black,4.16*x,4.16*y,-.32,.85,.47,.63).rotation.z=a
  box(guidance,silver,4.25*x,4.25*y,.04,.56,.39,.09).rotation.z=a
  for(let j=-1;j<=1;j++)box(guidance,j?gold:hot,4.4*x-y*j*.13,4.4*y+x*j*.13,.1,.08,.052,.05).rotation.z=a
  box(guidance,ivory,4.5*x,4.5*y,-.05,.12,.53,.34).rotation.z=a
 }
 const green=luminous(0x52fff3)
 hoop(guidance,silver,0,0,-.63,4.25,.084)
 hoop(guidance,green,0,0,-.5,4.21,.029)
 hoop(port,gold,0,0,-2.4,3.12,.045)
 for(let sign of [-1,1]){
  box(port,ivory,sign*8.92,0,-1.62,6.86,.18,.18)
  box(port,gold,sign*8.92,.042,-1.52,6.86,.043,.04)
  for(let i=0;i<4;i++){
   let x=sign*(6.45+1.76*i)
   for(let side of [-1,1]){
    box(port,silver,x,side*2.48,-1.92,1.64,.092,.2)
    box(port,green,x,side*2.48,-1.806,1.19,.035,.038)
    box(port,silver,x+sign*.76,side*1.25,-1.8,.059,2.53,.06)
    box(port,dark,x,side*.21,-1.59,.2,.4,.16)
   }
  }
  // Leading-edge plates, rudder bands, wing strobes and engine vents.
  box(hull,sapphire,sign*.87,.05,.18,.108,.131,1.69).rotation.y=sign*.72
  box(hull,orange,sign*1.5,.064,.99,.31,.06,.12).rotation.y=sign*.72
  box(hull,hot,sign*.694,.65,.78,.094,.046,.61).rotation.z=-sign*.28
  box(hull,neon,sign*1.87,0,1.25,.251,.105,.17)
  lamp(hull,sign*1.91,.09,1.36,.56)
  for(let i=0;i<5;i++)box(hull,dark,sign*.94,.334,.72+i*.075,.27,.062,.028)
  for(let i=0;i<4;i++)box(hull,silver,sign*.27,.414,.31+i*.12,.24,.07,.07)
 }
 const glowJet=mesh(hull,new T.ConeGeometry(.17,1,16),new T.MeshBasicMaterial({color:0xffbc65,transparent:true,opacity:.61,blending:T.AdditiveBlending,depthWrite:false}),0,0,1.9)
 glowJet.rotation.x=Math.PI/2
 const wispsGeometry=new T.BufferGeometry(),flightLines=[]
 for(let i=0;i<68;i++){
  const a=i*tau/68,d=4+Math.random()*9,z=-Math.random()*28-4
  const x=Math.cos(a)*d,y=Math.sin(a)*d
  flightLines.push(x,y,z,x,y,z-2-Math.random()*5)
 }
 wispsGeometry.setAttribute('position',new T.Float32BufferAttribute(flightLines,3))
 const wisps=new T.LineSegments(wispsGeometry,new T.LineBasicMaterial({color:0x98e2ff,transparent:true,depthWrite:false,opacity:0,blending:T.AdditiveBlending}))
 scene.add(wisps)

 // Repeated panel and frame components share a single draw call per finish.
 for(const group of [hull,port,spin,guidance]){
  const buckets=new Map()
  for(const item of group.children){
   if(item.geometry!==boxGeometry)continue
   if(!buckets.has(item.material))buckets.set(item.material,[])
   buckets.get(item.material).push(item)
  }
  for(const [material,parts] of buckets){
   if(parts.length<2)continue
   const batch=new T.InstancedMesh(boxGeometry,material,parts.length)
   parts.forEach((part,i)=>{part.updateMatrix();batch.setMatrixAt(i,part.matrix);group.remove(part)})
   batch.instanceMatrix.needsUpdate=true
   group.add(batch)
  }
 }
 const motes=new Float32Array(240*3)
 for(let i=0;i<motes.length;i+=3){
  motes[i]=(Math.random()-.5)*45;motes[i+1]=(Math.random()-.5)*30;motes[i+2]=-Math.random()*45
 }
 const trailGeometry=new T.BufferGeometry()
 trailGeometry.setAttribute('position',new T.BufferAttribute(motes,3))
 const particles=new T.Points(trailGeometry,new T.PointsMaterial({color:0xaddbff,size:.045,transparent:true,opacity:.62,depthWrite:false,blending:T.AdditiveBlending}))
 particles.frustumCulled=false
 scene.add(particles)
 let priorT=0,banked=0,elevator=0,governor=4
 scene.add(new T.HemisphereLight(0xdceaff,0x6e85e7,1.35))
 for(let [color,intensity,x,y,z] of [[0xfff2e0,3,-4,6,4],[0x62ccff,4,3,1,-5],[0xb095ff,1,4,-3,2]]){
  let lamp=new T.DirectionalLight(color,intensity);lamp.position.set(x,y,z);scene.add(lamp)
 }
 const light=new T.PointLight(0x21dfff,1.35,4);light.position.set(0,.62,1.96);hull.add(light)
 return {
  resize(w,h){renderer.setPixelRatio(Math.min(1.75,window.devicePixelRatio||1,Math.sqrt(1380000/Math.max(1,w*h))));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()},
  draw({w,h,x,y,tx,ty,r,t,move,bank,pitch,locked,speed}){
   const depth=8+move*17,portZ=23
   const place=(obj,z,u,v,scale)=>{const unit=span*z/h;obj.position.set((u-w*.5)*unit,(h*.5-v)*unit,-z);obj.scale.setScalar(scale*unit)}
   place(port,portZ,tx,ty,r/3)
   place(hull,depth,x,y,r*.376*8/depth)
   spin.rotation.z=t*.19;port.rotation.z=Math.sin(t*.16)*.12
   const dt=clamp(t-priorT,0,.1),speedUp=1-Math.exp(-dt*12)
   banked+=(bank-banked)*speedUp;elevator+=(pitch-elevator)*speedUp
   governor+=(speed-governor)*(1-Math.exp(-dt*6))
   guidance.rotation.z=-t*.095
   hull.rotation.z=-banked*.42;hull.rotation.x=.39+elevator*.25+Math.sin(t*2)*.018
   hull.rotation.y=-banked*.23
   glowJet.scale.y=.24+governor*.041+move*1.3
   glowJet.position.z=1.4+glowJet.scale.y*.5
   const warp=t>0?Math.sin(Math.PI*move):0
   wisps.visible=warp>0;wisps.material.opacity=.54*warp
   wisps.position.z=move*16
   light.intensity=1.42+move*1.78+.17*Math.sin(t*13)
   const tilt=Math.sin(t*.28)
   port.rotation.y=.084*tilt
   port.rotation.x=.055*Math.sin(t*.36)
   neon.color.set(locked?0x72ffbe:0x57f5ff)
   fans.forEach((m,i)=>{m.scale.y=.2+governor*.085+Math.sin(t*17+i)*.055+move;m.position.z=1.48+m.scale.y*.74})
   const travel=clamp(t-priorT,0,.08)*(.32+speed*.27+move*14)
   priorT=t
   if(travel>0){
    for(let i=2;i<motes.length;i+=3){motes[i]+=travel;if(motes[i]>-1.8)motes[i]-=45}
    trailGeometry.attributes.position.needsUpdate=true
   }
   renderer.render(scene,camera)
  },
  dispose(){
   const dispose=new Set()
   scene.traverse(o=>{if(o.isInstancedMesh)dispose.add(o);if(o.geometry)dispose.add(o.geometry);if(o.material)dispose.add(o.material)})
   dispose.forEach(m=>m.dispose());cellMap.dispose();flare.dispose();renderer.dispose();if(!gl.isContextLost())renderer.forceContextLoss()
  }
 }
}
function scene2d(canvas){
 const g=canvas.getContext('2d')
 function ring(r,w,color){
  g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=w;g.strokeStyle=color;g.stroke()
 }
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function shape(points,color){
  g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()
 }
 const metallic=(x,y,u,v,stops)=>{
  let grad=g.createLinearGradient(x,y,u,v);stops.forEach((c,i)=>grad.addColorStop(i/(stops.length-1),c));return grad
 }
 return {
  resize(w,h){const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=w*ratio;canvas.height=h*ratio;g.setTransform(ratio,0,0,ratio,0,0)},
  draw({w,h,x,y,tx,ty,r,t,move,bank,locked,speed}){
   const bright=locked?colors.lock:colors.glow
   g.clearRect(0,0,w,h)
   g.save();g.lineWidth=.9
   for(let i=0;i<96;i++){
    const f=(i*.618+t*(.045+speed*.006))%1, a=i*5.59
    let c=Math.cos(a)*w*.68,s=Math.sin(a)*h*.68
    g.strokeStyle='rgba(181,219,255,'+(.46*f)+')'
    g.beginPath();g.moveTo(w*.5+c*f,h*.5+s*f);g.lineTo(w*.5+c*(f+.004+move*.025),h*.5+s*(f+.004+move*.025));g.stroke()
   }
   g.restore()
   g.save();g.translate(tx,ty);g.scale(r/100,r/100);g.rotate(Math.sin(t*.16)*.12)
   const metal=metallic(-70,-110,75,110,['#fff','#8497b3','#25325a','#96a3b4','#f1f4ff'])
   for(let sign of [-1,1]){
    g.save();g.scale(sign,1)
    rect('#8d9dbf',100,-7,300,14);rect(metal,122,-15,55,30)
    rect('#0c1530',128,-9,38,14)
    for(let i=0;i<4;i++){
     rect(bright,131+i*9,-5,5,5)
     rect(metal,194+55*i,-74,50,148)
     for(let j=0;j<8;j++)rect('#263879',196+55*i,-71+j*18,46,16)
     rect('#8598bb',216+55*i,-70,2,140)
    }
    g.restore()
   }
   ring(99,20,'#1a264a');ring(106,17,metal);ring(99,3,bright)
   g.shadowColor=bright;g.shadowBlur=12;ring(99,2,bright);g.shadowBlur=0
   for(let n=0;n<24;n++){g.rotate(tau/24);rect('#24375b',-2,101,4,14)}
   g.rotate(t*.19)
   ring(124,6,'#596782')
   for(let i=0;i<24;i++){
    g.rotate(tau/24);rect(i%3?'#718198':'#eeeaf6',-9,111,18,i%3?17:25)
    rect(i%3?bright:'#ffbc68',-6,117,12,4)
   }
   g.restore()
   g.save();g.translate(x,y);g.rotate(bank*.42)
   const s=r*.0059*8/(8+17*move)
   g.scale(s,s)
   const silver=metallic(-30,0,30,0,['#3b5171','#bdd1ee','#fff','#93a1c7','#263355'])
   for(let d of [-1,1]){
    g.save();g.scale(d,1)
    shape([[7,-47],[100,25],[97,39],[0,24]],metallic(0,-25,0,38,['#e4f3ff','#a3bada','#4a5e8e']))
    shape([[29,-22],[86,20],[75,21],[18,-17]],'#304ca8')
    rect(bright,77,30,17,4);rect('#e99c52',86,22,10,4)
    shape([[18,16],[33,-37],[37,-34],[45,26]],'#334570')
    rect('#f49144',32,-32,5,11)
    const grad=metallic(49,33,49,50+speed*4,['#fff','#60dcff','#269bff00'])
    shape([[32,29],[45,62+speed*5+Math.sin(t*17)*4],[57,30]],grad)
    rect(metallic(32,0,57,0,['#192843','#b6dbf8','#526581']),31,1,27,29)
    rect('#1d2841',31,22,27,10);g.shadowBlur=12;g.shadowColor=bright;rect(bright,33,29,23,4)
    g.restore()
   }
   shape([[0,-64],[-10,-51],[-28,18],[-17,35],[17,35],[28,18],[10,-51]],silver)
   shape([[0,-43],[-12,-16],[-11,2],[11,2],[12,-16]],'#0a1733')
   rect('#69dfff',-7,-7,14,2);rect('#203151',-17,18,34,15);rect(bright,-10,27,20,5)
   g.restore()
  },dispose(){}
 }
}
export function mount({root,finish,progress,sound,signal,sensors}){
 const reverse=Math.random()<.5
 const phases=[[reverse ? .72 : .28,.38,6,'외곽 궤도'],[reverse ? .27 : .73,.65,3,'접근 통로'],[.5,.45,1,'도킹 포트']]
 root.innerHTML=`<section class="fl-bridge">
  <div class="fl-sky" tabindex="0" role="application" aria-label="우주선 조종 구역. 원하는 곳을 누르거나 방향키로 조종하세요.">
   <canvas class="fl-back"></canvas><canvas class="fl-view"></canvas>
   <div class="fl-hud"><span class="fl-phase"></span><span class="fl-clock"></span></div>
   <div class="fl-subhud"><button type="button" class="fl-level" aria-pressed="false">정밀 모드</button><span class="fl-total">★ 0 / 3</span></div>
   <div class="fl-pickup" aria-hidden="true"><svg viewBox="0 0 40 40"><defs><linearGradient id="fl-metal" x1="0" y1="0" x2=".75" y2="1"><stop stop-color="#fffdeb"/><stop offset=".5" stop-color="#ffe583"/><stop offset="1" stop-color="#fc9107"/></linearGradient></defs><path d="M20 1L26 13 39 15 29 25 32 38 20 31 8 38 11 25 1 15 14 13Z" fill="url(#fl-metal)" stroke="#fff2b7" stroke-width="1.6"/><path d="M20 1V21L1 15 14 13Z" fill="#fff6d4" opacity=".75"/><path d="M20 21L29 25 32 38Z" fill="#cf6800" opacity=".52"/></svg></div>
   <div class="fl-levelmark" aria-hidden="true" hidden><b></b></div>
   <div class="fl-scope"><i></i><i></i><i></i><i></i><b></b></div>
   <div class="fl-aim"></div>
   <div class="fl-caption"></div>
  </div>
  <div class="fl-controls">
   <div class="fl-status"><span>정렬 오차</span><strong class="fl-distance"></strong></div>
   <div class="fl-throttle"><button type="button" data-fl="-1" aria-label="감속">−</button>
     <div class="fl-status"><span class="fl-target"></span><strong class="fl-speed"></strong></div>
     <button type="button" data-fl="1" aria-label="가속">＋</button></div>
   <button type="button" class="fl-dock" disabled>관문 통과</button>
  </div>
 </section>`
 const q=s=>root.querySelector('.fl-'+s)
 const pickup=q('pickup'),level=q('level'),starTotal=q('total'),angleMark=q('levelmark'),angles=angleMark.firstElementChild
 const sky=q('sky'),bg=q('back'),scope=q('scope'),aim=q('aim'),caption=q('caption'),phase=q('phase'),clock=q('clock'),dist=q('distance'),target=q('target'),speedText=q('speed'),dock=q('dock')
 const plus=root.querySelector('[data-fl="1"]'),minus=root.querySelector('[data-fl="-1"]')
 let canvas=q('view'),engine,disposed=false,finished=false,using2d=false,raf
 const keys=new Set(),opts={signal},gates=phases.map(item=>item.slice())
 const bonuses=[[reverse ? .38:.62,.52],[.5,.29],[reverse ? .68:.32,.56]]
 let driftX=0,driftY=0,advanced=false,precisionPass=0,stars=0,picked=false,tiltX=0,tiltY=0,tiltWait=false,tiltOn=false,hasOrientation=false
 const dead=n=>Math.sign(n)*Math.pow(clamp((Math.abs(n)-.075)/.925,0,1),1.28)
 const sense=()=>!!sensors?.enabled?.()
 const stopSensor=sensors?.on?.(reading=>{
  if(disposed||signal.aborted||!sense()||!Number.isFinite(reading.x)||!Number.isFinite(reading.y))return
  hasOrientation=true;tiltX=dead(reading.x);tiltY=dead(reading.y)
  if(!tiltX&&!tiltY)tiltWait=false
 })
 function switchLevel(){
  if(blocked()||transit)return
  advanced=!advanced;level.setAttribute('aria-pressed',String(advanced))
  level.textContent=advanced?'정밀 켜짐':'정밀 모드';sound('tap')
  updateGate();sync()
 }
 function updateGate(){
  const [u,v]=gates[index]
  phases[index][0]=u+(advanced?Math.sin(elapsed*1.4)*r*.54/w:0)
  phases[index][1]=v+(advanced?Math.sin(elapsed*1.83)*r*.42/h:0)
  scope.style.left=phases[index][0]*100+'%';scope.style.top=phases[index][1]*100+'%'
  scope.style.setProperty('--aperture',advanced?'39%':'33%')
 }
 level.addEventListener('pointerdown',e=>e.stopPropagation(),opts)
 level.addEventListener('click',switchLevel,opts)
 let index=0,speed=4,x=.5,y=.73,dx=x,dy=y,w=1,h=1,r=1
 let elapsed=0,total=0,penalty=0,t=0,move=0,transit=false,ready=false,drag=null,previous=performance.now()
 const gateScore=passed=>Math.min(100,Math.round(100*passed/phases.length-penalty+stars*5))
 const lowMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const blocked=()=>disposed||finished||signal.aborted||!!document.querySelector('dialog[open]')||document.hidden
 function fallback(){
  using2d=true
  if(engine)engine.dispose()
  const replacement=document.createElement('canvas');replacement.className='fl-view'
  canvas.replaceWith(replacement);canvas=replacement;engine=scene2d(canvas)
  engine.resize(w,h)
 }
 try{
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})
  if(!gl)throw new Error('webgl2')
  engine=scene3d(canvas,gl)
  canvas.addEventListener('webglcontextlost',ev=>{if(!disposed){ev.preventDefault();fallback()}},opts)
 }catch{fallback()}
 function resize(){
  if(disposed)return
  const bounds=sky.getBoundingClientRect()
  if(bg.width===Math.round(bounds.width)&&bg.height===Math.round(bounds.height)&&w>1)return
  w=Math.max(1,Math.round(bounds.width));h=Math.max(1,Math.round(bounds.height))
  r=Math.max(1,Math.min(109,Math.min(w,h)*.154))
  engine.resize(w,h);background(bg,w,h)
  scope.style.width=scope.style.height=(r*1.62)+'px'
 }
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(resize):null
 if(observer)observer.observe(sky)
 window.addEventListener('resize',resize,opts);resize()
 function cleanup(){
  if(disposed)return
  disposed=true;stopSensor?.();cancelAnimationFrame(raf);observer?.disconnect();engine.dispose();keys.clear()
 }
 signal.addEventListener('abort',cleanup,{once:true})
 function heading(){
  const [u,v,goal,title]=phases[index]
  phase.textContent=(index+1)+' / 3　'+title
  pickup.classList.remove('fl-caught');picked=false
  pickup.style.left=bonuses[index][0]*100+'%';pickup.style.top=bonuses[index][1]*100+'%'
  updateGate()
  target.textContent='목표 '+goal+' m/s'
  scope.style.left=u*100+'%';scope.style.top=v*100+'%'
  dock.textContent=index===2?'도킹':'관문 통과'
 }
 function throttle(by){
  if(transit||blocked())return
  const next=clamp(speed+by,0,8)
  if(next!==speed){speed=next;sound('tap');sync()}
 }
 function sync(){
  const [u,v,goal]=phases[index]
  const margin=advanced ? .18:.27,delta=Math.hypot((x-u)*w,(y-v)*h)/r,at=delta<=margin,matched=speed===goal
  const enabled=at&&matched&&!transit&&Math.hypot((dx-u)*w,(dy-v)*h)<=r*margin
  if(enabled&&!ready)sound('hit')
  ready=enabled
  const msg=transit?(index===2?'도킹 중':'관문 통과 중'):enabled?(index===2?'정렬 완료 · 도킹하세요':'정렬 완료 · 관문을 통과하세요'):!at?(tiltOn?(tiltWait?'휴대폰을 수평으로 두면 다시 조종할 수 있어요.':'기울여 조종 · 중앙에 맞추면 수평 유지'):advanced?'움직이는 원의 중심에 맞추세요':'원으로 이동하세요 · 별은 보너스예요'):!matched?(speed>goal?'− 버튼으로 감속하세요':'＋ 버튼으로 가속하세요'):'중심에 맞춰 주세요'
  if(caption.textContent!==msg)caption.textContent=msg
  sky.classList.toggle('fl-lock',enabled||transit)
  const err=Math.round(delta*100)+'%'
  if(dist.textContent!==err)dist.textContent=err
  dist.classList.toggle('fl-good',at)
  if(speedText.textContent!==speed+' m/s')speedText.textContent=speed+' m/s'
  speedText.classList.toggle('fl-good',matched)
  level.disabled=transit;dock.disabled=!enabled;plus.disabled=transit||speed===8;minus.disabled=transit||speed===0
 }
 function advance(){
  if(!ready||blocked()||transit)return
  const [u,v]=phases[index]
  transit=true;move=0;dx=u;dy=v;drag=null;keys.clear()
  if(advanced)precisionPass++
  penalty+=Math.min(25,Math.max(0,elapsed-10));total+=elapsed
  progress?.(gateScore(index+1))
  sound('win');sync()
 }
 function setPoint(e){
  if(transit||blocked())return
  const rect=sky.getBoundingClientRect()
  dx=clamp((e.clientX-rect.left)/w,.07,.93);dy=clamp((e.clientY-rect.top)/h,.12,.85)
 }
 sky.addEventListener('pointerdown',e=>{
  if(e.button!==0||transit||blocked())return
  drag=e.pointerId;tiltWait=!!(tiltX||tiltY);sky.setPointerCapture?.(drag);setPoint(e)
 },opts)
 sky.addEventListener('pointermove',e=>{if(drag===e.pointerId)setPoint(e)},opts)
 for(const name of ['pointerup','pointercancel','lostpointercapture'])sky.addEventListener(name,e=>{if(drag===e.pointerId){drag=null;tiltWait=!!(tiltX||tiltY)}},opts)
 plus.addEventListener('click',()=>throttle(1),opts)
 minus.addEventListener('click',()=>throttle(-1),opts)
 dock.addEventListener('click',advance,opts)
 window.addEventListener('keydown',e=>{
  if(blocked()||transit||e.ctrlKey||e.altKey||e.metaKey)return
  if(!['Space','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','KeyW','KeyS','Equal','Minus'].includes(e.code))return
  e.preventDefault()
  if(e.code==='Space'){if(!e.repeat)advance();return}
  if(e.code.startsWith('Arrow')){
   tiltWait=!!(tiltX||tiltY)
   if(!keys.has(e.code)){
    if(e.code==='ArrowLeft'||e.code==='ArrowRight')dx=clamp(dx+(e.code==='ArrowLeft'?-1:1)*r*.13/w,.07,.93)
    else dy=clamp(dy+(e.code==='ArrowUp'?-1:1)*r*.13/h,.12,.85)
   }
   keys.add(e.code)
  }else throttle(['KeyW','Equal'].includes(e.code)?1:-1)
 },opts)
 window.addEventListener('keyup',e=>keys.delete(e.code),opts)
 window.addEventListener('blur',()=>{keys.clear();drag=null},opts)
 function frame(now){
  if(disposed||finished)return
  const dt=clamp((now-previous)/1000,0,.1);previous=now
  if(blocked()){keys.clear();raf=requestAnimationFrame(frame);return}
  t+=dt
  if(transit){
   move+=dt/(lowMotion ? .2 : .9)
   if(move>=1){
    if(index===2){
     finished=true;cleanup()
     finish(gateScore(phases.length),'도킹 성공 · '+total.toFixed(1)+'초 · 별 '+stars+'개'+(precisionPass?' · 정밀 통과 '+precisionPass+'회':''))
     return
    }
    index++;transit=false;elapsed=0;move=0;heading()
   }
  }else{
   elapsed+=dt
   updateGate()
   tiltOn=sense()&&hasOrientation
   angleMark.hidden=!tiltOn
   if(!tiltOn){tiltX=0;tiltY=0;tiltWait=false;hasOrientation=false}
   if(tiltOn&&drag==null&&!tiltWait&&!keys.size){
    // Distance per second stays consistent across screen aspect ratios. Slow
    // down only during a fine correction inside the docking target.
    const len=Math.max(1,Math.hypot(tiltX,tiltY))
    const response=1-Math.exp(-dt*(len>1?20:27))
    driftX+=(tiltX/len-driftX)*response;driftY+=(tiltY/len-driftY)*response
    const distance=Math.hypot((dx-phases[index][0])*w,(dy-phases[index][1])*h)
    const align=(distance<r*.57&&Math.hypot(driftX,driftY)<.5) ? .53 : 1
    const drift=dt*(advanced ? .62 : .78)*Math.min(w,h)*align
    dx+=driftX*drift/w;dy+=driftY*drift/h
    angles.style.transform='translate('+(driftX*12)+'px,'+(driftY*12)+'px)'
   }else{driftX=driftY=0}
   const axis=(p,n)=>Number(keys.has(p))-Number(keys.has(n))
   dx=clamp(dx+axis('ArrowRight','ArrowLeft')*dt*.48,.07,.93)
   dy=clamp(dy+axis('ArrowDown','ArrowUp')*dt*.48,.12,.85)
  }
  const smooth=1-Math.exp(-dt*(tiltOn&&drag==null?13:8.5))
  x+=(dx-x)*smooth;y+=(dy-y)*smooth
  const [u,v]=phases[index],px=x*w,py=y*h
  if(!picked&&!transit&&Math.hypot(px-bonuses[index][0]*w,py-bonuses[index][1]*h)<Math.max(19,r*.39)){
   picked=true;stars++;progress?.(gateScore(index));pickup.classList.add('fl-caught');starTotal.textContent='★ '+stars+' / 3';sound('hit')
  }
  if(!lowMotion)bg.style.transform='scale(1.045) translate('+((.5-x)*2.9)+'%,'+((.5-y)*2.9)+'%)'
  const state={w,h,x:px,y:py,tx:u*w,ty:v*h,r,t:lowMotion?0:t,move:move*move*(3-2*move),bank:clamp((dx-x)*w/r,-1,1),pitch:clamp((dy-y)*h/r,-1,1),locked:ready||transit,speed}
  aim.style.left=dx*100+'%';aim.style.top=dy*100+'%'
  aim.hidden=transit||Math.hypot((x-dx)*w,(y-dy)*h)<r*.22
  if(clock.textContent!==elapsed.toFixed(1)+'초')clock.textContent=elapsed.toFixed(1)+'초'
  sync()
  try{engine.draw(state)}catch(error){if(using2d)throw error;fallback();engine.draw(state)}
  raf=requestAnimationFrame(frame)
 }
 heading();sync();raf=requestAnimationFrame(frame)
}
