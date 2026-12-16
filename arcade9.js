import * as T from './assets/three.js'
export const games=[{id:113,title:'오빗 러시',cat:'3D 게임',icon:'CarFront',mins:1,desc:'우주 트랙에서 장애물을 피해 푸른 부스터를 모으세요.',rules:['키보드 좌우 방향키나 화면 양쪽 버튼으로 한 차선씩 움직여요.','파란 링을 통과하면 5점과 순간 가속을 얻어요. 붉은 장벽에 부딪히면 실드가 한 칸 줄어요.','세 개의 실드로 16개 구간에 도전해요. 완주하면 20점을 더 받아요.','팀 릴레이를 고르면 5·11구간 뒤 기호를 관찰한 뒤 다음 주자에게 기기를 넘겨요.']}]
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const pattern=[0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0,1]
export function mount({root,signal,finish,progress,sound,muted,sensors}){
 root.innerHTML=`<div class="rush">
 <div class="rushField"></div>
 <div class="rushHUD"><div><small>실드</small><div class="rushShield"><i></i><i></i><i></i></div></div><div class="rushTrack"><small><span>구간</span><b>1 / 16</b></small><div><i></i></div></div><div><small>점수</small><b class="rushScore">0</b></div></div>
 <div class="rushTilt" hidden><small></small><i></i><i></i><i></i></div>
 <div class="rushBoost"></div><div class="rushPrompt"></div>
 <div class="rushCtrl"><button class="rushLeft" aria-label="왼쪽 차선">${window.icon('ChevronLeft',36)}</button><div class="rushVelocity"><b>0</b><small>KM/H</small></div><button class="rushRight" aria-label="오른쪽 차선">${window.icon('ChevronRight',36)}</button></div>
 <div class="rushMenu"><div><small>ORBIT GRAND PRIX</small><h2>트랙 선택</h2><p>팀원들과 순서를 정하고 같은 트랙에서 기록을 겨뤄 보세요.</p><div class="rushOptions"><button aria-pressed="true"><b>루나 서킷</b>표준 · 약 30초</button><button aria-pressed="false"><b>노바 서킷</b>고속 · 약 20초</button></div><label class="rushRelay"><input type="checkbox" class="rushRelayCheck"><span><b>팀 릴레이</b><small>5·11구간 뒤 기호를 맞히고 주자를 교대해요.</small></span></label><p class="rushTiltHelp" hidden>기기를 좌우로 기울여 차선을 바꿔요. 수평을 맞추면 가운데로 돌아와요.</p><button class="primary rushStart">${window.icon('Flag',19)}레이스 출발</button></div></div>
 <div class="rushHandover" role="dialog" aria-modal="true" aria-label="팀 릴레이 주자 교대" hidden></div>
 </div>`
 const $=s=>root.querySelector('.rush'+s),el=$(''),field=$('Field'),menu=$('Menu'),msg=$('Prompt'),boostText=$('Boost')
 let lane=0,pos=0,time=-3,travel=0,hits=0,collected=0,section=0,velocity=0,boost=0,hit=0,started=false,over=false,fast=0,paused=false,frame,last,wait=0,timer=0,ctx
 const gates=pattern.map((x,i)=>({ring:x,red:x===0?(i%4?1:-1):0,z:66+i*45,passed:false}))
 const relayBox=$('Handover'),steer=$('Tilt')
 let relay=false,swaps=0,exchange=null,grace=0,lastTilt=0,manual=false
 const motionEnabled=()=>!!sensors?.on&&(typeof sensors.enabled==='function'?sensors.enabled():true)
 function updateTilt(){
  const active=motionEnabled()
  $('TiltHelp').hidden=!active
  steer.hidden=!active||!started||over||!!exchange
  steer.dataset.lane=lane
  $('Tilt small').textContent=manual?'직접 조향':'기울기 조향'
 }
 function tilt({x,shake}){
  if(!started||paused||over||time<-.7||signal.aborted||document.hidden||document.querySelector('dialog[open]')||!motionEnabled()||!Number.isFinite(x)||shake)return
  // Crossing the outer threshold enters a lane. Only a steady return to neutral recentres it.
  const next=x<-.30?-1:x>.30?1:Math.abs(x)<=.16?0:lastTilt
  if(next===lastTilt)return
  lastTilt=next;manual=false
  if(lane!==next){lane=next;sound('tap')}
  updateTilt()
 }
 const stopTilt=sensors?.on?.(tilt)
 updateTilt()
 const symbols=[
  ['별','M16 2 20 11 30 12 22 19 24 29 16 24 8 29 10 19 2 12 12 11Z','#ffdc72'],
  ['마름모','M16 2 29 16 16 30 3 16Z','#89b2ff'],
  ['초승달','M24 26A13 13 0 1 1 16 3A12 12 0 0 0 24 26Z','#d7a5ff'],
  ['삼각형','M16 3 30 28 2 28Z','#74f5dc']
 ]
 function glyph(i){
  const [name,shape,color]=symbols[i]
  return '<svg role="img" aria-label="'+name+'" viewBox="0 0 32 32" width="32" height="32" style="color:'+color+'"><path d="'+shape+'" fill="currentColor"/></svg>'
 }
 function mix(values){
  const list=values.slice()
  for(let i=list.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
 }
 function openRelay(){
  paused=true;grace=0;wait=0;boostText.textContent='';msg.textContent=''
  if(ctx)ctx.g.gain.value=0
  const order=mix([0,1,2,3]),counts=section===5?[1,2,3,3]:[4,2,2,1]
  exchange={answer:order[0],grid:mix(order.flatMap((id,i)=>Array(counts[i]).fill(id))),step:'observe',mistakes:0}
  relayBox.hidden=false;$('Ctrl').inert=true;field.inert=true;updateTilt()
  presentRelay()
 }
 function presentRelay(){
  const {step,grid}=exchange
  const prompt=section===5?'한 번만 나온 기호': '가장 많이 나온 기호'
  let content
  if(step==='observe'){
   content='<h2>'+prompt+'를 찾으세요</h2><p>현재 주자가 아홉 칸을 살펴본 뒤 다음 주자에게 정답을 말해 주세요.</p><div class="rushSymbols" role="group" aria-label="관찰할 기호 아홉 개">'+grid.map(i=>'<div>'+glyph(i)+'</div>').join('')+'</div><button class="primary" data-hide>기호 숨기고 넘기기</button>'
  }else if(step==='guess'){
   content='<h2>다음 주자에게 전한 기호는?</h2><p>새 주자가 앞 주자의 설명을 듣고 '+prompt+'를 고르세요.</p><div class="rushGuess">'+symbols.map(([name],i)=>'<button data-guess="'+i+'" aria-label="'+name+'">'+glyph(i)+'<strong>'+name+'</strong></button>').join('')+'</div><div class="rushRetry" role="status"></div><button class="rushReview" data-review>기호 다시 보기</button>'
  }else{
   content='<div class="rushSolved">'+glyph(exchange.answer)+'</div><h2>'+symbols[exchange.answer][0]+' 신호, 인계 성공!</h2><p>'+ (swaps+1)+'번째 주자가 '+(section+1)+'구간부터 운전해요. 기기를 잡고 준비되면 출발하세요.</p><button class="primary" data-resume>이어서 달리기</button>'
  }
  relayBox.innerHTML='<section><div class="rushFlag">'+window.icon('Flag',18)+' 팀 릴레이 · '+section+'구간 통과</div>'+content+'</section>'
  relayBox.scrollTop=0
  relayBox.querySelector('button').focus({preventScroll:true})
 }
 relayBox.onclick=e=>{
  const btn=e.target.closest('button')
  if(!exchange||!btn||btn.disabled||signal.aborted)return
  if(btn.hasAttribute('data-hide')||btn.hasAttribute('data-review')){
   exchange.step=btn.hasAttribute('data-hide')?'guess':'observe'
   sound('tap');presentRelay()
  }else if(btn.hasAttribute('data-guess')&&exchange.step==='guess'){
   if(+btn.dataset.guess!==exchange.answer){
    exchange.mistakes++;btn.disabled=true
    $('Retry').textContent='다른 기호예요. 다시 선택하거나 표를 확인하세요.'
    sound('lose')
   }else{
    swaps++;exchange.step='solved';sound('win');presentRelay()
   }
  }else if(btn.hasAttribute('data-resume')&&exchange.step==='solved'){
   relayBox.hidden=true;relayBox.replaceChildren();exchange=null
   $('Ctrl').inert=false;field.inert=false
   paused=false;last=undefined;grace=1.15;lastTilt=lane;manual=false
   updateTilt();draw();sound('tap')
  }
 }
 function draw(){
   $('Track span').textContent=relay?(swaps+1)+'주자':'구간'
   $('Track b').textContent=Math.min(16,section+1)+' / 16'
   $('Track i').style.width=(section/16*100)+'%'
   $('Score').textContent=collected*5
   Array.from($('Shield').children).forEach((n,i)=>n.style.opacity=i<3-hits?'1':'.18')
 }
 function turn(dx){if(started&&time>=-.7&&!paused&&!over){lane=clamp(lane+dx,-1,1);manual=motionEnabled();updateTilt();sound('tap')}}
 $('Left').onclick=()=>turn(-1);$('Right').onclick=()=>turn(1)
 function pause(val){
  if(!started||over||time<0||exchange)return
  paused=val;msg.innerHTML=val?'<button class="primary">계속 달리기</button>':''
  if(val)msg.firstChild.onclick=()=>pause(false)
 }
 window.addEventListener('keydown',e=>{
  if(signal.aborted||e.repeat||document.querySelector('dialog[open]'))return
  if(exchange){
   if(e.key==='Tab'){
    const choices=relayBox.querySelectorAll('button:not(:disabled)'),a=choices[0],b=choices[choices.length-1]
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}
    else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}
   }
   return
  }
  if(e.key==='ArrowLeft'||e.code==='KeyA'){e.preventDefault();turn(-1)}
  if(e.key==='ArrowRight'||e.code==='KeyD'){e.preventDefault();turn(1)}
  if(e.key===' '&&started){e.preventDefault();pause(!paused)}
 },{signal})
 document.addEventListener('visibilitychange',()=>{last=undefined;if(document.hidden){if(ctx)ctx.g.gain.value=0;pause(true)}},{signal})
 let sx=0;field.onpointerdown=e=>{sx=e.clientX;field.setPointerCapture?.(e.pointerId)}
 field.onpointerup=e=>turn(Math.abs(e.clientX-sx)>18?Math.sign(e.clientX-sx):Math.sign(e.clientX-field.clientWidth*.5))
 const opts=[...$('Options').children]
 opts.forEach((b,i)=>b.onclick=()=>{fast=i;opts.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));sound('tap')})
 $('Start').onclick=()=>{
  if(started)return
  relay=$('RelayCheck').checked
  menu.hidden=true;started=true;time=-2.95;last=performance.now();draw();updateTilt();sound('tap')
  if(!muted())try{
   const Audio=window.AudioContext||window.webkitAudioContext
   const ac=new Audio(),o=ac.createOscillator(),g=ac.createGain(),filter=ac.createBiquadFilter()
   filter.frequency.value=240;o.type='sawtooth';o.frequency.value=48;g.gain.value=.015;o.connect(filter).connect(g).connect(ac.destination);o.start();ctx={ac,o,g}
  }catch{}
 }
 let render=renderer(field),slow=0,stalls=0
 // Protect the input rate before the countdown ends. Retain the same
 // world, gates, steering and score if the graphics backend must change.
 function simplify(){
  if(!render.lower)return
  const old=render
  field.replaceChildren()
  render=fallback(field)
  old.dispose()
 }
 function budget(ms){
  if(!render.lower||ms<=0)return
  slow=Math.max(0,slow+(ms>40?(ms>100?3:1):-2))
  stalls=Math.max(0,stalls+(ms>125?1:-1))
  if(stalls>=7){simplify();return}
  if(slow>=10){render.lower();slow=0}
 }

 field.querySelector('canvas')?.addEventListener('webglcontextlost',ev=>{
  if(signal.aborted)return
  ev.preventDefault()
  simplify()
 },{once:true,signal})
 const end=()=>{
  over=true;updateTilt();const won=hits<3;msg.textContent=won?'FINISH':'실드 소진'
  const score=collected*5+(won?20:0)
  progress?.(score)
  sound(won?'win':'lose');timer=setTimeout(()=>{if(!signal.aborted)finish(score,(fast?'노바':'루나')+' 서킷 · '+(won?'완주 성공':section+'구간 통과')+'\n부스터 '+collected+'개 · 충돌 '+hits+'회'+(relay?' · 교대 '+swaps+'회':''))},1100)
 }
 function tick(now){
  if(signal.aborted)return
  if($('TiltHelp').hidden===motionEnabled())updateTilt()
  const delta=last===undefined?0:Math.max(0,now-last)
  last=now
  let dt=Math.min(.18,delta*.001)
  if(document.hidden||document.querySelector('dialog[open]')){if(ctx)ctx.g.gain.value=0;frame=requestAnimationFrame(tick);return}
  if(!paused)budget(delta)
  if(ctx){ctx.g.gain.value=muted()||paused||over?0:.018;ctx.o.frequency.value=46+velocity*2+Math.sin(now*.003)*3}
  if(started&&!paused&&!over&&grace>0){
   grace=Math.max(0,grace-dt);msg.textContent=grace>.36?'준비':'GO!'
   render.update({now,travel,pos,lean:lane-pos,boost:0,hit:0,gates});frame=requestAnimationFrame(tick);return
  }
  if(started&&!paused&&!over){
   const old=time
   if(old<0){
    time=Math.min(.08,time+delta*.001)
    dt=Math.max(0,time)
   }else time+=dt
   if(time<.55){
    msg.textContent=time<0?Math.ceil(-time):'GO!'
    if(Math.ceil(time)!==Math.ceil(old))sound(time>=0?'hit':'tap')
   }else msg.textContent=''
   if(time>=0){
    velocity=(fast?34:22)+Math.min(8,time*.35)+boost*5-hit*5
    travel+=velocity*dt;hit=Math.max(hit-dt*1.7,0);boost=Math.max(boost-dt,0)
    pos+=(lane-pos)*(1-Math.exp(-13*dt))
    for(const gate of gates)if(!gate.passed&&travel>=gate.z){
     gate.passed=true;section++;wait=.83
     if(Math.abs(gate.ring-pos)<.49){collected++;progress?.(collected*5);boost=1;sound('hit');boostText.textContent='BOOST  +5';boostText.style.color='#6cecff'}
     else if(Math.abs(gate.red-pos)<.54){hits++;hit=1;boost=0;sound('lose');boostText.textContent='실드 −1';boostText.style.color='#ff8b91'}
     else boostText.textContent=''
     draw()
     if(hits>=3||section===gates.length)end()
     else if(relay&&(section===5||section===11))openRelay()
    }
    wait-=dt;if(wait<=0)boostText.textContent=''
    el.style.setProperty('--hit',hit*.65);$('Velocity b').textContent=Math.round(velocity*6.9)
   }
  }
  if(!paused)render.update({now,travel,pos,lean:lane-pos,boost,hit,gates})
  if(!over)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
 signal.addEventListener('abort',()=>{if(typeof stopTilt==='function')stopTilt();clearTimeout(timer);cancelAnimationFrame(frame);if(ctx){ctx.o.stop();ctx.ac.close()}render.dispose()},{once:true})
}
function renderer(field){
 const c=document.createElement('canvas')
 let webgl
 try{webgl=c.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})}catch{}
 if(!webgl)return fallback(field)
 try{return trackRenderer(field,c,webgl)}catch(e){c.remove();return fallback(field)}
}
function trackRenderer(field,canvas,context){
 const r=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 field.append(canvas)
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(56,1,.1,250)
 r.outputColorSpace=T.SRGBColorSpace
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.23
 scene.fog=new T.FogExp2(0x7c64cb,.012)
 const hemi=new T.HemisphereLight(0xe5edff,0x303978,1.65);scene.add(hemi)
 const sun=new T.DirectionalLight(0xffe8ce,3.6);sun.position.set(4,9,-3);scene.add(sun)
 const side=new T.DirectionalLight(0x729aff,2.8);side.position.set(-6,3,5);scene.add(side)
 const body=(color,metalness=.35,roughness=.29)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const light=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const white=body(0xf1f4ff,.34,.27),carbon=body(0x111725,.6),glass=body(0x122039,.68,.16),rubber=body(0x0b0914,.06,.52)
 const laser=light(0xfe2543),ice=light(0x58eaff),amber=light(0xfe7423),beam=light(0xc8faff)
 const unit=new T.BoxGeometry(1,1,1)
 function mesh(parent,geo,mat,x,y,z){
   const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m
 }
 function box(parent,mat,x,y,z,w,h,d){
   const m=mesh(parent,unit,mat,x,y,z);m.scale.set(w,h,d);return m
 }
 const car=new T.Group();scene.add(car)
 function loft(rows,mat){
  const pts=[],tri=[]
  rows.forEach(([z,w,lo,hi],i)=>{
   ;[[-.91,lo],[-1,lo+.08],[-1,hi-.095],[-.77,hi],[.77,hi],[1,hi-.095],[1,lo+.08],[.91,lo]].forEach(([x,y],j)=>{
    pts.push(x*w,y,z)
    if(i){let a=(i-1)*8+j,b=(i-1)*8+(j+1)%8;tri.push(a,a+8,b,b,a+8,b+8)}
   })
  })
  ;[0,8*(rows.length-1)].forEach(a=>{for(let i=1;i<7;i++)tri.push(a,a+i,a+i+1)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(tri);g.computeVertexNormals();mat.side=T.DoubleSide
  return mesh(car,g,mat,0,0,0)
 }
 loft([[-2,.88,.19,.45],[-1.3,1.02,.18,.72],[0,.95,.15,.71],[1.15,1.09,.19,.82],[1.91,1.03,.24,.74],[2,.92,.36,.66]],white)
 loft([[-1.14,.87,.55,.69],[-.4,.72,.65,1.12],[.27,.69,.65,1.17],[1.36,.84,.65,.78]],glass)
 box(car,white,0,1.151,-.02,1.2,.065,.56)
 box(car,carbon,0,.47,2.01,1.91,.29,.08)
 box(car,carbon,0,.23,1.94,1.94,.16,.22)
 for(let j=-3;j<=3;j++)box(car,carbon,j*.19,.18,2.06,.038,.24,.23)
 for(let j of [-1,1]){
  for(let z of [-1.24,1.22]){
   const tire=mesh(car,new T.CylinderGeometry(.37,.37,.31,28),rubber,j*.944,.37,z);tire.rotation.z=Math.PI/2
   const rim=mesh(car,new T.TorusGeometry(.255,.022,6,30),ice,j*1.105,.37,z);rim.rotation.y=Math.PI/2
   const hub=mesh(car,new T.CylinderGeometry(.193,.193,.019,24),carbon,j*1.11,.37,z);hub.rotation.z=Math.PI/2
  }
  box(car,amber,.988*j,.255,0,.065,.105,1.89)
  box(car,carbon,.59*j,.92,1.62,.067,.43,.15).rotation.x=.23
  box(car,carbon,1.13*j,1.14,1.71,.045,.215,.46).rotation.x=.1
  box(car,white,.98*j,.82,-.55,.29,.107,.23)
  box(car,laser,.602*j,.58,2.061,.65,.06,.029).rotation.z=j*.06
  for(let k=0;k<4;k++)box(car,laser,(.48+k*.094)*j,.5,2.072,.038,.075,.017).rotation.z=j*.3
  box(car,ice,j*.727,.25,2.062,.31,.07,.12)
  box(car,amber,j*.194,.762,1.69,.076,.018,.54).rotation.x=.086
 }
 box(car,laser,0,.564,2.066,.57,.027,.031)
 box(car,carbon,0,1.16,1.72,2.31,.064,.31).rotation.x=-.1
 box(car,white,0,1.202,1.72,2.327,.037,.31).rotation.x=-.1
 box(car,ice,0,.403,2.075,.36,.062,.024)
 // Radiator vanes, carbon sills and painted side rails follow the rear glass.
 const tint=body(0x284ca4,.42,.3)
 for(const j of [-1,1]){
  const rail=box(car,white,j*.755,.956,.79,.065,.092,1.23)
  rail.rotation.set(.33,j*.12,0)
  const pillar=box(car,tint,j*.641,.898,.91,.071,.039,1.22)
  pillar.rotation.set(.327,j*.115,0)
  box(car,carbon,j*.78,.749,1.59,.24,.05,.38).rotation.x=.11
  box(car,amber,j*.78,.781,1.67,.031,.016,.24).rotation.x=.11
  box(car,white,j*1.035,.337,.01,.057,.103,3.14)
 }
 for(let n=0;n<5;n++)box(car,carbon,0,1.12-n*.064,.467+n*.177,1.16+n*.043,.03,.061).rotation.x=.27
 box(car,carbon,0,.773,1.586,.39,.04,.38).rotation.x=.08
 for(let j=-2;j<=2;j++)box(car,ice,j*.066,.797,1.6,.013,.018,.28).rotation.x=.08
 // Batch static pieces, retaining separate paint and light finishes.
 const pieces=new Map()
 for(const o of car.children){
  if(o.geometry!==unit)continue
  if(!pieces.has(o.material))pieces.set(o.material,[])
  pieces.get(o.material).push(o)
 }
 for(const [mat,items] of pieces){
  if(items.length<2)continue
  const batch=new T.InstancedMesh(unit,mat,items.length)
  items.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);car.remove(o)})
  car.add(batch)
 }
 const glowMap=document.createElement('canvas');glowMap.width=glowMap.height=128
 const gc=glowMap.getContext('2d'),grad=gc.createRadialGradient(64,64,1,64,64,64)
 grad.addColorStop(0,'#fff');grad.addColorStop(.17,'#ffffffa0');grad.addColorStop(.47,'#ffffff33');grad.addColorStop(1,'#ffffff00')
 gc.fillStyle=grad;gc.fillRect(0,0,128,128)
 const flare=new T.CanvasTexture(glowMap)
 function halo(parent,col,x,y,z,w,h,op=.8){
  const s=new T.Sprite(new T.SpriteMaterial({color:col,map:flare,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
  parent.add(s);s.position.set(x,y,z);s.scale.set(w,h,1);return s
 }
 const engines=[]
 for(let x of [-.72,.72]){
  halo(car,0xff132e,x,.58,2.1,1.04,.41)
  engines.push(halo(car,0x168dff,x,.22,2.22,1.34,.62))
 }
 const road=document.createElement('canvas');road.width=road.height=1024
 const ctx=road.getContext('2d');ctx.fillStyle='#151833';ctx.fillRect(0,0,1024,1024)
 for(let j=0;j<48000;j++){
  ctx.fillStyle='rgba(92,120,190,'+(Math.random()*.15)+')';ctx.fillRect(Math.random()*1024,Math.random()*1024,1+Math.random()*8,1+Math.random()*2)
 }
 for(let x of [0,1024]){
  const g=ctx.createLinearGradient(x,0,x?816:208,0);g.addColorStop(0,x?'#9956ffaa':'#0ad9ffaa');g.addColorStop(1,'#1c224000');ctx.fillStyle=g;ctx.fillRect(0,0,1024,1024)
 }
 for(let x of [354,670]){ctx.fillStyle='#9bc2f1';for(let i=0;i<4;i++)ctx.fillRect(x,i*256,5,113)}
 for(let x of [37,987]){ctx.fillStyle='#cbf1ff';ctx.fillRect(x,0,6,1024)}
 // Painted curbs with recessed grid plates and reflected LED streaks.
 for(let sign of [-1,1]){
  ctx.save();ctx.translate(sign<0?0:1024,0);ctx.scale(-sign,1)
  for(let i=0;i<16;i++){
   const y=64*i
   ctx.fillStyle=i%2?(sign<0?'#2e6ed0':'#6030a4'):'#20234b'
   ctx.fillRect(7,y,23,59)
  }
  for(let i=0;i<180;i++){
   const x=Math.random()**2*136+42,y=Math.random()*1024
   ctx.fillStyle=sign<0?'#42ccff29':'#c078ff2e'
   ctx.fillRect(x,y,.6+Math.random()*2.6,4+Math.random()*36)
  }
  ctx.restore()
 }
 for(let y of [0,512]){
  ctx.fillStyle='#8bb4ff29';ctx.fillRect(0,y,1024,3)
  ctx.fillStyle='#02061288';ctx.fillRect(0,y+3,1024,4)
 }
 const asphalt=new T.CanvasTexture(road);asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.repeat.set(1,8);asphalt.colorSpace=T.SRGBColorSpace;asphalt.anisotropy=4
 const plane=mesh(scene,new T.PlaneGeometry(11.4,180),new T.MeshStandardMaterial({map:asphalt,metalness:.24,roughness:.56}),0,0,-80);plane.rotation.x=-Math.PI/2
 const shade=mesh(car,new T.PlaneGeometry(4.5,8.1),new T.MeshBasicMaterial({map:flare,color:0x000010,transparent:true,depthWrite:false,opacity:1}),0,.025,0);shade.rotation.x=-Math.PI/2
 const under=new T.PointLight(0x197dff,6,4,2);car.add(under);under.position.set(0,.48,2.25)
 const violet=light(0xb064ff)
 const matRail=body(0x26264c,.55)
 const rails=new T.Group();scene.add(rails)
 for(let s of [-1,1]){
  box(scene,matRail,5.78*s,.41,-80,.34,.82,180)
  box(scene,s<0?ice:violet,5.61*s,.74,-80,.14,.098,180)
  box(scene,beam,5.61*s,.15,-80,.07,.053,180)
  const posts=new T.InstancedMesh(unit,matRail,36),lum=new T.InstancedMesh(unit,s<0?ice:violet,36);rails.add(posts,lum)
  const o=new T.Object3D()
  for(let i=0;i<36;i++){
   o.position.set(5.96*s,1.13,-i*5+4);o.scale.set(.15,1.8,.27);o.rotation.z=-s*.29;o.updateMatrix();posts.setMatrixAt(i,o.matrix)
   o.position.x-=s*.08;o.scale.set(.06,1.55,.17);o.updateMatrix();lum.setMatrixAt(i,o.matrix)
  }
 }
 const arch=new T.Group();scene.add(arch)
 for(let s of [-1,1]){
  box(arch,carbon,s*5.9,3,0,.54,6,.54);box(arch,ice,s*5.59,3,0,.11,6,.57)
  box(arch,carbon,s*4.52,6.8,0,.54,3.7,.51).rotation.z=s*.82
  box(arch,violet,s*4.45,6.62,.2,.13,3.62,.32).rotation.z=s*.82
 }
 box(arch,carbon,0,7.95,0,6.5,.61,.5);box(arch,beam,0,7.96,.27,5.9,.15,.08)
 // Night city in twenty-four identical-length track segments. Instancing keeps the
 // number of draws independent of the tower count and of the number of windows.
 const cityZ=new Float32Array(96),metropolis=new T.Group();scene.add(metropolis)
 const windows=document.createElement('canvas');windows.width=128;windows.height=256
 const wg=windows.getContext('2d')
 let citySeed=38
 const rand=()=>((citySeed=citySeed*16807%2147483647)/2147483647)
 const paper=wg.createLinearGradient(0,0,128,0)
 ;['#130f32','#253567','#2f3262','#171536','#361957'].forEach((c,i)=>paper.addColorStop(i/4,c))
 wg.fillStyle=paper;wg.fillRect(0,0,128,256)
 for(let y=5;y<249;y+=8){
  const c=['#73d5ff','#b292ff','#feb1ec','#ffca8d'][Math.floor(rand()*4)]
  for(let x=6;x<123;x+=9){
   wg.fillStyle=rand()>.5?c:'#16152d'
   wg.globalAlpha=.3+rand()*.6;wg.fillRect(x,y,5,3)
  }
 }
 wg.globalAlpha=1;wg.fillStyle='#79aaff';wg.fillRect(1,0,2,256);wg.fillRect(1,2,126,2)
 const cityMap=new T.CanvasTexture(windows);cityMap.colorSpace=T.SRGBColorSpace
 const buildings=new T.InstancedMesh(unit,new T.MeshBasicMaterial({map:cityMap,toneMapped:false}),96)
 const beacons=new T.InstancedMesh(unit,light(0xffffff),96),oCity=new T.Object3D()
 for(let k=0;k<96;k++){
  const sign=k%2?1:-1,row=(k>>1)%2,h=9+rand()*9+row*(4+rand()*8),x=sign*(14+row*14+rand()*7)
  oCity.position.set(x,h*.5-9,-Math.floor(k/4)*7.5+8+rand()*4)
  oCity.scale.set(2+rand()*4,h,3+rand()*3);oCity.updateMatrix()
  cityZ[k]=oCity.position.z;buildings.setMatrixAt(k,oCity.matrix);buildings.setColorAt(k,new T.Color().setScalar(row?.61:.78))
  oCity.position.y+=h*.5+.13;oCity.scale.set(.15,.4+rand()*1.26,.15);oCity.updateMatrix()
  beacons.setMatrixAt(k,oCity.matrix);beacons.setColorAt(k,new T.Color(rand()<.5?0x6dfcff:0xff6baa))
 }
 metropolis.add(buildings,beacons)
 const boostGlass=new T.MeshBasicMaterial({map:flare,transparent:true,opacity:.72,color:0x36caff,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})
 const wake=[]
 for(let s of [-1,1]){
  const m=mesh(car,new T.PlaneGeometry(.82,5),boostGlass,s*.72,.11,3.01)
  m.rotation.x=-Math.PI*.5;wake.push(m)
 }
 const speedLines=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xaaddff,transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending}))
 const points=[]
 for(let i=0;i<74;i++){
  const x=(i%2?1:-1)*(3.8+rand()*5),y=.15+rand()*6,z=rand()*60-55
  points.push(x,y,z,x,y,z-1-rand()*4)
 }
 speedLines.geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));scene.add(speedLines)
 // The hot part of the wake bends toward the lane the car just exited.
 const calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches
 let lastTime=0,roll=0,follow=0,kick=0,tilt=0

 const objects=Array.from({length:4},()=>{
   const ring=new T.Group(),bar=new T.Group();scene.add(ring,bar)
   mesh(ring,new T.TorusGeometry(1.28,.093,8,48),ice,0,1.32,0)
   mesh(ring,new T.TorusGeometry(1.12,.021,6,40),beam,0,1.32,0)
   for(const s of [-1,1])box(ring,beam,.235*s,1.12,0,.19,.74,.09).rotation.z=s*.82
   halo(ring,0x008eff,0,1.2,.15,4.7,4.7,.66)
   box(bar,carbon,0,.62,0,2.81,1.24,.6)
   for(let z of [.15,1.15])box(bar,laser,0,z,.316,2.83,.135,.11)
   for(let j=-2;j<=2;j++)box(bar,laser,j*.52,.65,.31,.22,.87,.084).rotation.z=-.49
   halo(bar,0xff1024,0,.5,.4,4.4,2.05,.63)
   for(const [group,col] of [[ring,0x2fbaff],[bar,0xff274a]]){
    const glow=mesh(group,new T.PlaneGeometry(4.5,6.2),new T.MeshBasicMaterial({map:flare,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,opacity:.7}),0,.018,.71)
    glow.rotation.x=-Math.PI/2
   }
   return {ring,bar}
 })
 let w,h,resolution=1
 return {lower(){
  if(resolution>.55){resolution=Math.max(.54,resolution*.73);w=0}
 },update({now,travel,pos,lean,boost,hit,gates}){
  if(w!==field.clientWidth||h!==field.clientHeight){
   w=field.clientWidth||800;h=field.clientHeight||500;r.setPixelRatio(resolution*Math.min(1.5,window.devicePixelRatio||1,1800/w,Math.sqrt(1350000/Math.max(1,w*h))));r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  const shift=Math.max(0,1.18-camera.aspect)*3.8
  const x=pos*3.5
  const dt=Math.min(.085,Math.max(0,(now-lastTime)*.001))
  lastTime=now
  const followRate=1-Math.exp(-dt*17),fx=calm?0:1
  tilt+=(clamp(lean,-1,1)-tilt)*followRate
  roll+=(-tilt*.036-roll)*followRate
  follow+=(x-follow)*(1-Math.exp(-dt*11))
  kick+=(boost-kick)*followRate
  camera.position.set(x*.51+follow*.11+fx*hit*.074*Math.cos(now*.047),3.12+shift*.25,7.35+shift+fx*kick*.45)
  camera.lookAt(x*.5,1.12,-7.4)
  camera.rotateZ(roll*fx)
  car.position.set(x,.009*fx*Math.sin(now*.012),0)
  car.rotation.set(kick*.014*fx,-tilt*.20,-tilt*.062)
  car.rotation.x-=hit*.026*fx
  metropolis.position.z=travel%180
  // The towers wrap individually outside the near and far camera frustum.
  const segment=Math.floor(travel/7.5)%24
  if(metropolis.userData.segment!==segment){
   metropolis.userData.segment=segment
   for(let i=0;i<96;i++){
    const z=cityZ[i]-(Math.floor(i/4)<segment?180:0)
    buildings.instanceMatrix.array[i*16+14]=beacons.instanceMatrix.array[i*16+14]=z
   }
   for(const batch of [buildings,beacons]){batch.instanceMatrix.needsUpdate=true;batch.frustumCulled=false}
  }
  // Recycle each streak behind the camera so there is no visible reset.
  if(kick>.022&&fx){
   const rays=speedLines.geometry.attributes.position
   for(let j=2;j<points.length;j+=6){
    const z=5-((5-points[j]+60-travel%60)%60)
    rays.array[j]=z;rays.array[j+3]=z+points[j+3]-points[j]
   }
   rays.needsUpdate=true
  }
  speedLines.material.opacity=.44*kick*fx
  speedLines.visible=speedLines.material.opacity>.022
  boostGlass.opacity=.22+.64*kick
  for(const m of wake){
   m.scale.y=.32+kick*1.15;m.position.z=2.12+m.scale.y*1.45
   m.rotation.z=-tilt*.14
  }
  under.intensity=5+boost*8
  engines.forEach(s=>{s.scale.x=1.08+boost*1.5;s.scale.y=.45+boost*.81})
  asphalt.offset.y=(travel/22.5)%1
  rails.position.z=travel%5;arch.position.z=travel%60-48
  let idx=0
  for(const g of gates){
   if(g.passed||g.z-travel>153)continue
   const {ring,bar}=objects[idx++];ring.visible=bar.visible=true
   ring.position.set(g.ring*3.5,0,travel-g.z);bar.position.set(g.red*3.5,0,travel-g.z)
  }
  for(;idx<objects.length;idx++)objects[idx].ring.visible=objects[idx].bar.visible=false
  r.render(scene,camera)
 },dispose(){
  const resources=new Set()
  scene.traverse(m=>{if(m.geometry)resources.add(m.geometry);if(m.material)resources.add(m.material);if(m.isInstancedMesh)m.dispose()})
  resources.forEach(x=>x.dispose());flare.dispose();cityMap.dispose();asphalt.dispose();r.dispose();if(!context.isContextLost())r.forceContextLoss()
 }}
}
function fallback(field){
 const c=document.createElement('canvas');field.append(c)
 const vehicle=new Image();vehicle.src='assets/vehicle.webp'
 const g=c.getContext('2d')
 function poly(p,col){g.fillStyle=col;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
 return {update({travel,pos,boost,lean,gates}){
 const w=field.clientWidth||800,h=field.clientHeight||500
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.clearRect(0,0,w,h)
 const horizon=h*.4,span=Math.min(w*.85,h*1.03),siz=z=>8/(8+z),Y=z=>horizon+h*.4*siz(z),X=(x,z)=>w*.5+(x-pos*.52)*span*.34*siz(z)
 const strip=(x,d,a,b,color)=>poly([[X(x,a),Y(a)],[X(x+d,a),Y(a)],[X(x+d,b),Y(b)],[X(x,b),Y(b)]],color)
 const road=g.createLinearGradient(0,horizon,0,h);road.addColorStop(0,'#805699');road.addColorStop(.33,'#252a51');road.addColorStop(1,'#0b0e28')
 strip(-1.63,3.26,-3,160,road)
 for(let n=0;n<74;n++){
   let z=n*.6-travel%.6-2.97
   strip(-1.58,3.16,z,z+.026,'rgba(124,152,255,.11)')
 }
 for(let x of [-1,1]){
  for(let k=0;k<14;k++)strip(x*(1.54-.046*k),.056,-3,145,'rgba('+(x===1?'167,60,255':'11,192,255')+','+(.21*(1-k/14)**3)+')')
  for(let k=0;k<36;k++){
    const d=k*3-travel%3
    const v=(Math.sin(k*10.56)*.35+1.08)*x
    strip(v,.006,d,d+1.6,'rgba(204,215,255,.18)')
  }
  const rail=(a,b,c,d)=>poly([[X(x*1.61,a),Y(a)-c*span*siz(a)],[X(x*1.61,a),Y(a)-d*span*siz(a)],[X(x*1.61,b),Y(b)-d*span*siz(b)],[X(x*1.61,b),Y(b)-c*span*siz(b)]],x<0?'#51eaff':'#cd78ff')
  rail(-3,160,.035,.043);rail(-3,160,.072,.079)
 }
 for(let z=133-travel%48;z>-2;z-=48){
  let base=Y(z),m=span*siz(z),x0=X(0,z)
  const arch=[[-.565,0],[-.565,-.46],[-.34,-.68],[.34,-.68],[.565,-.46],[.565,0]]
  for(let [col,l] of [['#202439',.055],['#6364a8',.039],['#040925',.031],['#85e9ff',.012]]){
   g.lineWidth=l*m;g.strokeStyle=col;g.beginPath();arch.forEach(([x,y])=>g.lineTo(x0+x*m,base+y*m));g.stroke()
  }
 }
 for(let s of [-1,1]){
  strip(s*1.56,.031,-3,160,s===1?'#dca9ff':'#52ebff')
  for(let i=0;i<31;i++){
    let z=i*5-travel%5;strip(s*.5,.022,Math.max(z,-3),Math.max(z+2.55,-3),'#91b5e4')
    if(z< -3)continue
    let a=X(s*1.63,z),b=Y(z);g.fillStyle=s<0?'#35eaff':'#af55ff';g.fillRect(a,b,span*.027*siz(z),-span*.13*siz(z))
  }
 }
 for(let i=gates.length-1;i>=0;i--){
  const {ring,red,z,passed}=gates[i],d=z-travel
  if(passed||d>124)continue
  const q=span*siz(d)*.126,y=Y(d)
  g.shadowBlur=11;g.shadowColor='#4adfff';g.strokeStyle='#69edff';g.lineWidth=Math.max(2,q*.1);g.beginPath();g.arc(X(ring,d),y-q,q,0,2*Math.PI);g.stroke()
  const x=X(red,d);g.shadowColor='#ff2150';g.fillStyle='#3f1029';g.fillRect(x-q,y-q,2*q,q);g.fillStyle='#ff3558'
  for(let j=0;j<4;j++){const a=x-q+j*.5*q;poly([[a,y],[a+q*.25,y],[a+q*.5,y-q],[a+q*.25,y-q]],'#ff375a')}
  g.shadowBlur=0
 }
 g.save();g.translate(X(pos,0),Y(0));g.scale(span*.116,span*.116);g.rotate(lean*.08)
 if(vehicle.naturalWidth){
  g.shadowColor='#03050f';g.shadowBlur=18;g.fillStyle='#07091b';g.beginPath();g.ellipse(0,-.01,1.23,.22,0,0,Math.PI*2);g.fill()
  g.drawImage(vehicle,-1.24,-1.31,2.48,1.394)
  for(let s of [-1,1]){
   const v=s*.653
   g.shadowColor='#189aff';g.shadowBlur=22;const trail=g.createLinearGradient(v,-.18,v,.35+boost*1.28);trail.addColorStop(0,'#e2fcff');trail.addColorStop(.1,'rgba(85,233,255,.8)');trail.addColorStop(1,'#0986ff00')
   poly([[v-.083,-.183],[v+.083,-.183],[v+.19,.34+boost*1.3],[v-.19,.34+boost*1.3]],trail)
  }
  g.restore();return
 }
 g.fillStyle='#030615';g.shadowBlur=16;g.shadowColor='#020513';g.fillRect(-1,-.49,2,.55);g.shadowBlur=0
 poly([[-1,-.54],[-.62,-1.03],[.62,-1.03],[1,-.54],[.95,-.07],[-.95,-.07]],'#dde9ff')
 poly([[-.78,-.61],[-.55,-.98],[.55,-.98],[.78,-.61]],'#121f4d')
 g.fillStyle='#0c142c';g.fillRect(-.96,-.51,1.92,.32);g.fillRect(-1.08,-.76,2.16,.085)
 for(let s of [-1,1]){
  g.fillStyle='#ff2757';g.shadowColor='#ff1c4a';g.shadowBlur=12;g.fillRect(.6*s-.32,-.46,.64,.097)
  g.fillStyle='#5bf0ff';g.shadowColor='#1fbfff';g.fillRect(.65*s-.13,-.15,.26,.09+.48*boost)
 }
 g.restore()
 },dispose(){c.remove()}}
}
