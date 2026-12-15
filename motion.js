// All readings live only in memory while an explicitly enabled session is visible.
const clamp = x => Math.max(-1,Math.min(1,x))
const rad=Math.PI/180
export function motionSession(report){
 let subscribed=new Set(),connected=false,requested=false,version=0,watchdog,life
 let baseline=null,latest=null,source='',lastTilt=-Infinity,lastShake=-Infinity,lastMotion=-Infinity,releaseAt=0,lastAngle=0,x=0,y=0,count=0,seen=false,peak=null,mode='both',gravity=null
 const screenAngle=()=>Number(window.screen?.orientation?.angle??window.orientation??0)||0
 const state=(desc='',msg=false)=>report({connected,requested,desc,msg,x,y,count,hasTilt:!!latest,hasMotion:seen})
 function emit(shake=false){
  if(!connected||document.hidden||document.querySelector('#modal[open]'))return
  for(const fn of subscribed)fn({x,y,shake})
 }
 function reset(){
  baseline=null;latest=null;lastTilt=lastShake=lastMotion=-Infinity;source='';x=y=count=0;gravity=peak=null;seen=false;releaseAt=performance.now()+650
 }
 function stop(message='',alert=false){
  version++;requested=connected=false;life?.abort();life=null;clearTimeout(watchdog)
  reset();state(message,alert)
 }
 function calibrate(){
  if(!connected)return
  baseline=latest?latest.slice():null;x=y=0;peak=null;releaseAt=performance.now()+700;state('현재 각도를 기준으로 설정했어요.');emit()
 }
 function signal(kind){
  if(connected)return
  if((mode==='tilt'&&!latest)||(mode==='shake'&&!seen)||(mode==='both'&&!latest&&!seen))return
  connected=true;requested=false;clearTimeout(watchdog);state('동작이 연결됐어요.',true)
 }
 function axes(dx,dy,src){
  if(!Number.isFinite(dx)||!Number.isFinite(dy))return
  const a=screenAngle()
  if(a!==lastAngle||src!==source){baseline=null;lastAngle=a;source=src;x=y=0;releaseAt=performance.now()+400}
  const cs=Math.cos(a*rad),sn=Math.sin(a*rad)
  latest=[dx*cs+dy*sn,dy*cs-dx*sn]
  if(!baseline)baseline=latest.slice()
  function value(delta){let d=(delta+540)%360-180;return clamp(Math.sign(d)*Math.max(Math.abs(d)-1.6,0)/18)}
  x+=.31*(value(latest[0]-baseline[0])-x);y+=.31*(value(latest[1]-baseline[1])-y)
  if(Math.abs(x)<.006)x=0;if(Math.abs(y)<.006)y=0
  signal('tilt');state();emit()
 }
 function orient(e){
  if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma)||document.hidden)return
  lastTilt=performance.now();axes(e.gamma,e.beta,'orientation')
 }
 const vector=o=>o&&[o.x,o.y,o.z].every(Number.isFinite)?[o.x,o.y,o.z]:null
 function motion(e){
  if(document.hidden)return
  const now=performance.now(),acc=vector(e.acceleration),g=vector(e.accelerationIncludingGravity)
  if(!acc&&!g)return
  lastMotion=now
  let magnitude=acc?Math.hypot(...acc):0
  if(g){
   gravity??=[...g]
   const change=Math.hypot(...g.map((v,i)=>v-gravity[i]))
   g.forEach((v,i)=>gravity[i]+=(v-gravity[i])*.15)
   if(!acc)magnitude=change
   if(now-lastTilt>650&&Math.hypot(...gravity)>3){
    const [gx,gy,gz]=gravity,sign=gz<0?-1:1
    axes(Math.atan2(sign*gx,Math.hypot(gy,gz))/rad,-Math.atan2(sign*gy,Math.abs(gz))/rad,'gravity')
   }
  }
  if(!seen){seen=true;signal('shake');state()}
  if(now<releaseAt||now-lastShake<880)return
  if(magnitude>8.8){
   if(peak!==null&&now-peak>=24&&now-peak<300){
    count++;lastShake=now;peak=null;state();emit(true)
   }else if(peak===null||now-peak>=300)peak=now
  }
 }
 async function connect(want='both'){
  stop();mode=want
  const token=version
  if(!window.isSecureContext)return stop('보안 연결에서만 동작을 켤 수 있어요. 화면 버튼으로 진행하세요.',true)
  const ask=kind=>{
   try{return !kind?Promise.resolve(false):typeof kind.requestPermission==='function'?Promise.resolve(kind.requestPermission()).then(v=>v==='granted').catch(()=>false):Promise.resolve(true)}
   catch{return Promise.resolve(false)}
  }
  requested=true;state('휴대폰을 평소 각도로 잡은 뒤 권한을 허용하세요.')
  // Make both permission requests in the same user activation on iOS.
  const [tilt,shake]=await Promise.all([want==='shake'?false:ask(window.DeviceOrientationEvent),ask(window.DeviceMotionEvent)])
  if(token!==version)return
  if(!tilt&&!shake||document.hidden)return stop('동작을 사용할 수 없어요. 권한을 확인하거나 터치로 진행하세요.',true)
  life=new AbortController()
  const opts={signal:life.signal,passive:true}
  if(tilt)window.addEventListener('deviceorientation',orient,opts)
  if(shake)window.addEventListener('devicemotion',motion,opts)
  const leave=()=>stop('화면을 벗어나 동작 연결을 종료했어요.')
  window.addEventListener('pagehide',leave,opts)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()},opts)
  watchdog=setTimeout(()=>{if(token===version&&!connected)stop('감지된 움직임이 없어요. 터치 조작을 사용할 수 있어요.',true)},4500)
  state('휴대폰을 살짝 기울여 연결을 확인하세요.')
 }
 function bind(signal){
  let local=new Set()
  signal.addEventListener('abort',()=>{for(const fn of local)subscribed.delete(fn);local.clear();stop()},{once:true})
  return {enabled:()=>connected&&!signal.aborted,on(fn){
   if(signal.aborted)return ()=>{}
   subscribed.add(fn);local.add(fn)
   return ()=>{subscribed.delete(fn);local.delete(fn)}
  }}
 }
 return {connect,stop,bind,calibrate,refresh:()=>state(),isOn:()=>connected,isPending:()=>requested}
}
