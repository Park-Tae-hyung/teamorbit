// Perspective fireworks, sampled in world space so a missed frame doesn't change the trajectories.
const TAU=Math.PI*2, focal=3.2
const pigments=['#ffc049','#ff436f','#4eb8ff','#a777ff','#51ffd8','#fff6d4','#ff7d35']
const clamp=n=>Math.max(0,Math.min(1,n))
const range=(a,b)=>a+Math.random()*(b-a)

// Time of launch, shell origin on screen, distance, size, outer/inner color and shape.
const cues=[
 [.15,.185,.32,3.2,.93,0,5,0], [.34,.83,.29,3.4,1,2,4,1],
 [1.18,.72,.16,3.9,.91,3,1,0], [1.47,.11,.54,3,.78,1,0,2],
 [2.15,.30,.18,3.8,1.07,2,5,1], [2.33,.91,.49,2.75,.79,0,6,0],
 [3.18,.13,.24,3,1.04,4,2,0], [3.31,.80,.36,2.91,1.04,1,0,2],
 [4.28,.63,.12,3.95,.76,5,0,1], [4.6,.18,.48,3.2,.90,0,5,0],
 [5.63,.73,.23,3.3,1.05,4,5,0], [5.84,.22,.19,3.16,1.05,3,1,1],
 [6.75,.91,.52,2.93,.80,1,6,0], [6.96,.085,.51,2.98,.78,2,3,0],
 [7.38,.37,.12,4.01,.91,0,5,2], [7.61,.80,.24,3.45,1,3,2,1],
 [8.42,.16,.32,3,1.1,1,0,0], [8.62,.84,.42,3.18,1,4,5,0],
 [9.22,.29,.15,3.71,1.08,0,6,1], [9.36,.72,.13,3.64,1.08,0,5,1],
 [9.81,.10,.45,2.91,.87,0,5,0], [9.86,.90,.44,2.91,.87,0,5,0],
 [10.05,.50,.06,3.83,1.18,0,5,2]
]

function sprite(color){
 const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 const glow=make(96,96),g=glow.getContext('2d'),bloom=g.createRadialGradient(48,48,0,48,48,48)
 for(const [p,c] of [[0,'#ffffff'],[.07,'#fffceeff'],[.14,color],[.24,color+'a0'],[.45,color+'38'],[.76,color+'0d'],[1,color+'00']])bloom.addColorStop(p,c)
 g.fillStyle=bloom;g.fillRect(0,0,96,96)
 // Brush with a tapered luminous core, thin white spine and a halo.
 const tail=make(128,24),t=tail.getContext('2d')
 for(const [width,alpha,paint] of [[12,.07,color],[7,.14,color],[4,.4,color],[1.85,.95,color],[.64,.78,'#fff7e2']]){
  const grad=t.createLinearGradient(0,0,128,0)
  grad.addColorStop(0,paint+'00');grad.addColorStop(.55,paint+'77');grad.addColorStop(1,paint)
  t.globalAlpha=alpha;t.fillStyle=grad;t.beginPath();t.moveTo(0,12);t.lineTo(128,12-width);t.lineTo(128,12+width);t.fill()
 }
 return {glow,tail}
}

function burst([launch,x,y,z,power,color,inner,type],density){
 const rise=.49+(1-y)*.52
 const count=Math.round((type===1?139:126)*density*power),points=[]
 const tilt=range(-.85,.85),cs=Math.cos(tilt),sn=Math.sin(tilt)
 const bias=range(.45,1.1),ca=Math.cos(bias),sa=Math.sin(bias)
 const seed=range(0,TAU)
 for(let i=0;i<count;i++){
  let dx,dy,dz,hue=color,speed=.527*power
  if(type===1&&i<count*.60){
   // A tilted circular crown, rotated around two axes.
   const a=i*TAU/Math.ceil(count*.6),b=Math.sin(a)*ca
   dx=Math.cos(a)*cs-b*sn;dy=Math.cos(a)*sn+b*cs;dz=Math.sin(a)*sa
   speed*=range(.97,1.04);if(i%6===0)hue=5
  }else{
   // Fibonacci sphere, with a second, smaller core of stars.
   const f=(type===1?(i-count*.6)/(count*.4):i/count)
   const a=i*2.39996323+seed+range(-.07,.07)
   dz=2*f-1;const radial=Math.sqrt(Math.max(0,1-dz*dz))
   dx=Math.cos(a)*radial;dy=Math.sin(a)*radial
   if(type===1||Math.random()<.24){speed*=range(.28,.63);hue=inner}
   else if(type===2){speed*=range(.78,1.24);dy-=.35;if(i%4===0)hue=inner}
   else{speed*=range(.73,1.10);if(i%8===0)hue=5}
  }
  points.push({vx:speed*dx,vy:speed*dy,vz:speed*dz,hue,life:range(1.05,1.98)*(type===2?1.13:1),size:range(.68,1.36),phase:range(0,TAU)})
 }
 return {launch,x,y,z,power,color,type,rise,yBase:y,when:launch+rise,points,sounded:false}
}

export function fireworks(container,{boom=()=>{},reduced=false}={}){
 if(!container||reduced||document.hidden)return ()=>{}
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
 const ctx=canvas.getContext('2d',{alpha:true})
 if(!ctx)return ()=>{}
 const brushes=pigments.map(sprite)
 const compact=innerWidth<680||navigator.hardwareConcurrency<=2
 const shells=cues.map(c=>burst(c,compact ? .75 : 1))
 const ribbons=Array.from({length:compact?64:121},()=>({
  x:range(-.1,1.1),start:range(1.2,10),z:range(1.45,4.1),speed:range(.18,.41),
  a:range(0,TAU),spin:range(3,7),color:Math.random()<.68?0:Math.floor(range(1,6))
 }))
 let w=0,h=0,unit=0,scale=1,mask,frame=0,ended=false,previous=-1,lastBoom=-1
 container.append(canvas)
 function size(){
  const width=container.clientWidth||innerWidth,height=container.clientHeight||innerHeight
  const dpr=Math.min(devicePixelRatio||1,1.55,Math.sqrt(1580000/(width*height)))
  w=canvas.width=Math.max(1,Math.round(width*dpr));h=canvas.height=Math.max(1,Math.round(height*dpr))
  unit=Math.min(h,w*1.14);scale=Math.max(1,unit/600)
  // On portrait screens frame the title from above and below.
  for(const s of shells)s.y=w<h?(s.yBase>=.44?s.yBase+.21:s.yBase*.85):s.yBase
  mask=ctx.createRadialGradient(0,0,0,0,0,1)
  mask.addColorStop(0,'#000f');mask.addColorStop(.38,'#000d');mask.addColorStop(1,'#0000')
 }
 function stop(){
  if(ended)return
  ended=true;cancelAnimationFrame(frame);window.removeEventListener('resize',size)
  window.removeEventListener('pagehide',stop);document.removeEventListener('visibilitychange',visibility)
  canvas.remove();canvas.width=canvas.height=0
 }
 function visibility(){if(document.hidden)stop()}
 function light(x,y,r,c,opacity){
  if(opacity<=0||r<=0)return
  ctx.globalAlpha=clamp(opacity);ctx.drawImage(brushes[c].glow,x-r,y-r,r*2,r*2)
 }
 function streak(x,y,dx,dy,r,c,opacity){
  const len=Math.hypot(dx,dy)
  if(len<1)return
  ctx.globalAlpha=clamp(opacity)
  ctx.setTransform(dx/len,dy/len,-dy/len,dx/len,x,y)
  ctx.drawImage(brushes[c].tail,-len,-r,len,r*2)
  ctx.resetTransform()
 }
 function rocket(s,t){
  const a=t/s.rise
  const ax=(s.x<.5?1:-1)*.083*unit,ay=((1-s.y)*h+unit*.08)
  const x=s.x*w+ax*(1-a),y=s.y*h+ay*(1-a)*(1-.68*a)
  for(let i=1;i<28;i++){
   const b=Math.min(a,i*.012)
   const px=x+ax*b+Math.sin(i*3.7+s.launch)*unit*b*.036
   const py=y+ay*b*(1.68-1.36*a+.68*b)+unit*b*b*.24
   light(px,py,scale*(4+i*.08),i%3?0:5,(1-i/28)*.95)
  }
  streak(x,y,-ax*.16,-ay*.16*(1.68-1.36*a),scale*8,0,1)
  light(x,y,scale*43,0,.37);light(x,y,scale*14,5,1)
 }
 function drawShell(s,t,eye){
  if(t<0){rocket(s,t+s.rise);return}
  if(!s.sounded){
   s.sounded=true
   if(t<.35&&s.when-lastBoom>.21){
    lastBoom=s.when
    try{boom(clamp(s.power-.08))}catch{}
   }
  }
  const gravity=s.type===2 ? .198 : .126,drag=1.44
  const q=(1-Math.exp(-t*drag))/drag,tail=Math.max(0,t-(s.type===2 ? .56 : .387))
  const q0=(1-Math.exp(-tail*drag))/drag
  const drop=gravity*(t-q),drop0=gravity*(tail-q0)
  const x0=(s.x-.5)*w*s.z,y0=(s.y-.5)*h*s.z
  const centerX=w*.5,centerY=h*.5
  const lens=unit*focal
  if(t<1.4){
   // A soft colored glow behind the expanding shell.
   light(s.x*w,s.y*h,unit*(.24+q*.55),s.color,.22*(1-t/1.4))
  }
  if(t<.62){
   const flash=(1-t/.62)**3
   light(s.x*w,s.y*h,unit*(.22+t*.4),s.color,.74*flash)
   light(s.x*w,s.y*h,unit*.061,5,flash)
  }
  for(const p of s.points){
   if(t>=p.life)continue
   // Pinhole camera tracking the focal plane. Near sparks travel farther in pixels.
   const z=s.z+p.vz*q,z0=s.z+p.vz*q0
   const x=centerX+(x0+lens*(p.vx*q+eye*(z/focal-1)))/z
   const y=centerY+(y0+lens*(p.vy*q+drop))/z
   if(x<0||y<0||x>w||y>h)continue
   const tx=centerX+(x0+lens*(p.vx*q0+eye*(z0/focal-1)))/z0
   const ty=centerY+(y0+lens*(p.vy*q0+drop0))/z0
   const flicker=.79+.21*Math.sin(p.phase+t*23),fade=clamp((p.life-t)*1.45)
   const radius=scale*p.size*focal/z
   streak(x,y,x-tx,y-ty,5.4*radius,p.hue,.91*fade)
   light(x,y,7.6*radius,p.hue,fade*flicker)
   if(p.size>1.08&&t>.20){
    const flick=.5+.5*Math.sin(t*18+p.phase)
    light(x-(x-tx)*.6,y-(y-ty)*.6+unit*.006,radius*4.8,p.hue,flick*fade)
    const f=(t*2.2+p.phase)%1
    light(x-(x-tx)*f,y-(y-ty)*f+f*f*unit*.022,radius*4.5,5,fade*(1-f))
   }
  }
 }
 function drawRibbons(now,eye){
  ctx.globalCompositeOperation='source-over'
  for(const r of ribbons){
   const t=now-r.start
   if(t<0||t*r.speed>1.2)continue
   const a=t*r.spin+r.a
   const x=w*r.x+unit*(Math.sin(a*.52)*.043+eye*(1-focal/r.z))
   const y=(t*r.speed-.08)*h+unit*.02*Math.cos(a)
   const d=scale*focal/r.z,k=Math.cos(a*1.2)
   ctx.globalAlpha=.75*clamp(t*3)
   ctx.fillStyle=k>.56?'#fff8d5':k<-.58?'#bf7928':pigments[r.color]
   ctx.setTransform(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),x,y)
   ctx.fillRect(-d*4.2,-d*2.2*k,d*8.4,d*4.4*k)
  }
  // Keep the central champion announcement legible on both orientations.
  ctx.setTransform(w*(w<h ? .52 : .40),0,0,h*(w<h ? .39 : .50),w*.50,h*.45)
  ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';ctx.fillStyle=mask
  ctx.fillRect(-1,-1,2,2);ctx.resetTransform()
 }
 const started=performance.now()
 function draw(stamp){
  const t=(stamp-started)/1000
  if(t>=13||!container.isConnected){stop();return}
  frame=requestAnimationFrame(draw)
  if(t-previous<1/40)return
  previous=t
  const eye=Math.sin(t*.84)*.097
  ctx.clearRect(0,0,w,h)
  ctx.globalCompositeOperation='lighter'
  for(const s of shells)if(t>=s.launch&&t<s.when+2.28)drawShell(s,t-s.when,eye)
  drawRibbons(t,eye)
  if(t>12)canvas.style.opacity=String(13-t)
 }
 size()
 window.addEventListener('resize',size);window.addEventListener('pagehide',stop)
 document.addEventListener('visibilitychange',visibility)
 frame=requestAnimationFrame(draw)
 return stop
}
