import {motionSession} from './motion.js?v=10'
import {icon} from './assets/icons.js'

let dismiss
export function closeCheck(){dismiss?.()}
export function openCheck(){
 if(dismiss||document.hidden)return
 const d=document.createElement('dialog')
 d.id='phoneCheck10'
 d.setAttribute('aria-labelledby','pc10Title')
 const modes=[['터치','Fingerprint'],['동작','SmartphoneNfc'],['마이크','Mic']]
 d.innerHTML=`
  <header><h2 id="pc10Title">휴대폰 연습실</h2><button type="button" class="pcClose" aria-label="연습실 닫기">${icon('X',21)}</button></header>
  <div class="pcModes" role="group" aria-label="연습할 조작">${modes.map(([title,sym],i)=>`<button type="button" aria-pressed="${!i}">${icon(sym,17)}${title}</button>`).join('')}</div>
  <section>
   <p>별이 나타나는 곳을 세 번 눌러 보세요.</p>
   <div class="pcStage pcTouch">
    <button type="button" class="pcStar" aria-label="별 터치">
     <svg viewBox="0 0 64 64" width="47" height="47" aria-hidden="true"><path fill="#ed982c" d="M32 6 42 23 62 27 48 42 51 62 32 53 13 62 16 42 2 27 22 23Z"/><path fill="#ffe37b" d="M32 2 42 21 62 24 48 39 51 58 32 49 13 58 16 39 2 24 22 21Z"/><path fill="#fff6c2" d="M2 24 22 21 32 2 32 32Z"/><path fill="#ffbd3e" d="M32 32 62 24 48 39 51 58Z"/></svg>
    </button>
    <div class="pcWin" hidden>${icon('Check',36)}터치 성공!</div>
   </div>
   <div class="pcActions"><b role="status" class="pcTaps">터치 0 / 3</b><button type="button" class="pcAgain">다시 연습</button></div>
  </section>
  <section hidden>
   <p>단단히 잡고 살짝 기울여 보세요. 짧게 흔들면 횟수가 올라가요.</p>
   <div class="pcStage pcMotion">
    <div class="pcRing"><i></i></div>
    <div class="pcTilt">기울기 대기</div><div class="pcShake">흔들기 0회</div>
   </div>
   <div class="pcActions"><button type="button" class="pcZero" disabled>각도 맞춤</button><button type="button" class="pcEnable">동작 켜기</button></div>
   <small class="pcMessage" role="status">편한 각도로 들고 동작을 켜세요.</small>
  </section>
  <section hidden>
   <p>5초 동안 평소 목소리로 응원해 보세요. 소리에 따라 막대가 올라가요.</p>
   <div class="pcStage pcVoice"><div class="pcBars" aria-hidden="true">${'<i></i>'.repeat(23)}</div><strong>5초</strong></div>
   <div class="pcActions"><button type="button" class="pcSpeak">마이크 확인하기</button></div>
   <small class="pcMicMsg" role="status">음량만 이 기기에서 확인해요. 녹음하거나 전송하지 않아요.</small>
  </section>
  <footer>연습은 경기 점수에 포함되지 않아요.</footer>`
 document.body.append(d)
 const $=q=>d.querySelector(q),tabs=Array.from(d.querySelectorAll('.pcModes button'))
 const life=new AbortController(),opts={signal:life.signal}
 const set=(el,t)=>{if(el.textContent!==t)el.textContent=t}
 let mode=0,taps=0,mic=null
 const moveStar=()=>{
  const [x,y]=[[26,60],[74,32],[58,72]][taps]||[50,50]
  $('.pcStar').style.left=x+'%';$('.pcStar').style.top=y+'%'
  $('.pcStar').hidden=taps>=3;$('.pcWin').hidden=taps<3
  set($('.pcTaps'),'터치 '+taps+' / 3')
 }
 $('.pcStar').onclick=()=>{if(taps<3)++taps;moveStar();if(taps===3)$('.pcAgain').focus({preventScroll:true})}
 $('.pcAgain').onclick=()=>{taps=0;moveStar();$('.pcStar').focus({preventScroll:true})}
 moveStar()

 // This session is independent of the next game's calibration.
 const motion=motionSession(s=>{
  if(life.signal.aborted)return
  const btn=$('.pcEnable')
  set(btn,s.connected?'동작 끄기':s.requested?'연결 취소':'동작 켜기')
  $('.pcZero').disabled=!s.connected||!s.hasTilt
  $('.pcRing i').style.transform='translate('+s.x*145+'%,'+s.y*145+'%)'
  set($('.pcTilt'),s.hasTilt?'기울기 감지':'기울기 대기')
  set($('.pcShake'),s.connected&&!s.hasMotion?'흔들기 대기':'흔들기 '+s.count+'회')
  if(s.desc)set($('.pcMessage'),s.desc)
 })
 $('.pcEnable').onclick=()=>{
  if(motion.isOn()||motion.isPending())motion.stop('동작을 껐어요.')
  else motion.connect('both')
 }
 $('.pcZero').onclick=()=>motion.calibrate()

 const bars=Array.from(d.querySelectorAll('.pcBars i')),micBtn=$('.pcSpeak'),hint=$('.pcMicMsg')
 const stopStream=stream=>stream?.getTracks().forEach(t=>t.stop())
 function stopMic(message='마이크를 껐어요.'){
  if(!mic)return
  const old=mic;mic=null
  clearTimeout(old.timer);cancelAnimationFrame(old.raf)
  stopStream(old.stream)
  old.ac?.close().catch(()=>{})
  bars.forEach(bar=>bar.style.height='')
  set($('.pcVoice strong'),'5초')
  set(micBtn,'마이크 확인하기');set(hint,message)
 }
 micBtn.onclick=async()=>{
  if(mic)return stopMic()
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC||!navigator.mediaDevices?.getUserMedia){set(hint,'마이크를 사용할 수 없어요. 게임에서 터치로 시작하세요.');return}
  const test=mic={}
  set(micBtn,'연결 취소');set(hint,'마이크 권한을 허용하면 시작해요.')
  try{
   const ac=test.ac=new AC()
   const ready=ac.resume().then(()=>true,()=>false)
   test.timer=setTimeout(()=>stopMic('연결 시간이 지났어요. 다시 시도하거나 터치로 참여하세요.'),18000)
   const stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(mic!==test){stopStream(stream);return}
   test.stream=stream
   if(!await ready)throw Error()
   if(mic!==test)return
   const meter=ac.createAnalyser()
   meter.fftSize=1024
   const samples=new Uint8Array(meter.fftSize)
   ac.createMediaStreamSource(stream).connect(meter)
   clearTimeout(test.timer)
   const end=performance.now()+5000
   let peak=0
   set(hint,'소리를 확인하고 있어요. 5초 후 자동으로 꺼져요.')
   set(micBtn,'마이크 끄기')
   test.timer=setTimeout(()=>stopMic(peak>.008?'소리가 감지됐어요. 마이크를 껐어요.':'소리가 작아요. 다시 해 보거나 터치로 참여하세요.'),5000)
   function paint(){
    if(mic!==test)return
    meter.getByteTimeDomainData(samples)
    let power=0
    for(const n of samples)power+=((n-128)/128)**2
    const rms=Math.sqrt(power/samples.length)
    peak=Math.max(peak,rms)
    bars.forEach((bar,i)=>{
     const amp=Math.min(1,Math.sqrt(rms*9))*(1-.052*Math.abs(i-11))
     bar.style.height=(5+90*amp*(.74+.26*Math.sin(i*1.7+performance.now()*.012)))+'%'
    })
    set($('.pcVoice strong'),Math.max(0,Math.ceil((end-performance.now())/1000))+'초')
    test.raf=requestAnimationFrame(paint)
   }
   paint()
  }catch{if(mic===test)stopMic('마이크를 연결하지 못했어요. 권한을 확인하거나 게임에서 터치로 참여하세요.')}
 }
 tabs.forEach((tab,i)=>tab.onclick=()=>{
  if(mode===i)return
  motion.stop('편한 각도로 들고 동작을 켜세요.');stopMic()
  mode=i
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  d.querySelectorAll('section').forEach((p,j)=>p.hidden=i!==j)
 })
 dismiss=()=>{
  if(life.signal.aborted)return
  life.abort();motion.stop();stopMic();dismiss=null
  d.close();d.remove()
 }
 $('.pcClose').onclick=dismiss
 d.addEventListener('cancel',e=>{e.preventDefault();closeCheck()},opts)
 d.addEventListener('close',dismiss,opts)
 window.addEventListener('pagehide',dismiss,opts)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)closeCheck()},opts)
 d.showModal()
}
