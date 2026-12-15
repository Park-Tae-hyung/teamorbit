const esc=v=>String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
const seq=n=>Array.from({length:n},(_,i)=>i)
const each=(n,fn)=>seq(n).map(fn).join('')
const tag=(s,g='')=>`<span class="cr-tag ${g}">${s}</span>`
const btn=(a,s,k='',d=false)=>`<button type="button" data-a="${a}" class="cr-btn ${k}" ${d?'disabled':''}>${s}</button>`
const cta=(a,s,d=false)=>btn(a,s,'cr-go',d)
const row=(...s)=>'<div class="cr-row">'+s.join('')+'</div>'
const deck=(...s)=>'<div class="cr-deck">'+s.join('')+'</div>'
const group=(items,p,k,cl='')=>'<div class="cr-picks '+cl+'">'+items.map((s,i)=>btn(p+i,s,Array.isArray(k)?k.includes(i)?'is-cr-on':'':k===i?'is-cr-on':'')).join('')+'</div>'
const field=(key,label,value,n=24,p='')=>`<label class="cr-field">${label}<input data-k="${key}" value="${esc(value)}" maxlength="${n}" placeholder="${esc(p)}" autocomplete="off"></label>`
const note=(s)=>'<p class="cr-note">'+s+'</p>'
const focus=(s)=>'<div class="cr-focus">'+s+'</div>'
const svg=(w,h,body,cl='')=>`<svg class="${cl}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="font-family:Pretendard,system-ui,sans-serif">${body}</svg>`
const grad=(a,b,id='sky')=>`<linearGradient id="${id}" x2="0.65" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const caption=(x,y,c,s,col='#fff',wt='800')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${col}" font-size="${s}" font-weight="${wt}">${esc(c)}</text>`
const save=(name,body,type='image/svg+xml;charset=utf-8')=>{
 const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a')
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
const themes=[['#191346','#b52578','#feaf34'],['#071c4a','#166dd0','#4de8df'],['#140932','#6040d0','#f5cbff']]
const sparks=(w,h,n=30)=>each(n,i=>`<path fill="white" opacity="${0.25+(i%8)/12}" transform="translate(${i*93.871%w} ${(i*273.77+19)%h}) scale(${0.4+(i%4)*0.17})" d="M0 -9Q.5 -.5 8 0Q.5 .5 0 9Q-.5 .5 -8 0Q-.5 -.5 0 -9"/>`)
const palette=['#ffbc41','#fe6378','#9654f8','#46c4fa','#05c992','#f7f9fe']
const swatches=(k,extra='')=>`<div class="cr-row cr-colors">${palette.map((c,i)=>`<button type="button" data-a="c${i}" style="--ink:${c}" class="${i===k?'is-cr-on':''}" aria-label="${['주황','분홍','보라','하늘','초록','흰색'][i]}" aria-pressed="${i===k}"></button>`).join('')}${extra}</div>`

export const games=[
 [42,'데뷔 믹스 스튜디오','앨범 아트를 꾸미고 첫 곡의 비트를 찍어 보세요.',4,'Disc3','그룹과 곡 이름을 짓고 캐릭터나 직접 찍은 사진으로 커버를 꾸며요.','칸을 눌러 음을 넣고 반복 재생해 보세요.','후렴을 적고 음을 4개 이상 넣어 쇼케이스를 열어요.'],
 [48,'픽셀 설계실','도안을 읽고 같은 색으로 블록을 맞춰 보세요.',3,'Grid3X3','기본 도안을 고르거나 카메라로 물건을 찍어 도안을 만들어요.','색상을 고른 뒤 빈 판에 블록을 놓아요.','한 칸씩 확인해 도안과 같아지면 성공해요.'],
 [55,'앱 빌더','버튼과 기능을 조합해 작은 웹앱을 만드세요.',4,'AppWindow','앱이 해결할 문제를 고르세요.','제목과 버튼 이름을 쓰고 색을 정하세요.','미리 보기 화면에서 직접 작동시켜 보세요.'],
 [57,'강점 탐험대','세 명의 강점을 연결해 팀 역할 지도를 그리세요.',4,'Radar','세 명이 차례로 참여해요. 혼자서 세 역할을 맡아도 돼요.','각자 자신 있는 행동 두 가지를 골라요.','강점에 따라 재킷을 꾸미고 함께할 과제를 정해요.'],
 [64,'시네마 릴레이','세 장면을 잇고 대사를 써서 단편 영화를 상영하세요.',5,'Clapperboard','장면마다 배경과 주인공을 골라요.','대사를 붙이고 다음 팀원에게 넘겨요.','세 장면을 상영한 뒤 엔딩을 확인해요.'],
 [66,'한마디 번역소','상대를 탓하는 말을 구체적인 부탁으로 바꿔 보세요.',3,'MessagesSquare','갈등 상황 속 한마디를 읽어요.','관찰과 감정, 부탁을 차례로 조합해요.','피드백을 확인하고 내 문장을 입력해 표현을 점검해요.'],
 [69,'프롬프트 제작소','AI에게 일을 맡길 때 필요한 조건을 모아 보세요.',3,'WandSparkles','문서나 이미지 분야를 선택하고 의뢰 조건을 살펴보세요.','목적과 맥락, 형식과 검증을 각각 고르세요.','완성한 요청문과 빠진 조건을 확인하세요.'],
 [82,'취향 빙고','두 사람이 같은 취향을 찾아 빙고를 완성하세요.',3,'HeartHandshake','먼저 한 명이 좋아하는 것을 다섯 개 골라요.','화면을 넘기고 두 번째 사람도 다섯 개 골라요.','겹친 칸과 빙고를 확인하고 경험을 나눠요.'],
 [87,'공감 파장','상대가 어떤 응원을 원할지 예측하고 대화해 보세요.',3,'AudioLines','마음 전하기와 세대 공감 중 골라 상대의 답을 예상해요.','상대가 예측을 보지 않고 직접 골라요.','세 장면에서 두 사람의 차이를 이야기해요.'],
 [93,'자정의 라디오','사연을 소개하고 음악과 효과음으로 답장을 들려주세요.',4,'Radio','사연을 직접 쓰거나 고른 뒤 답장을 적어요.','대본을 읽고 청취자 퀴즈와 효과음을 섞으세요.','마무리 인사를 한 뒤 방송을 끝내요.'],
 [101,'AI 오류 탐정','AI 답변 예시 속에서 잘못 바뀐 정보를 찾아내세요.',3,'ScanSearch','탐정단 로고를 꾸미고 원본과 모의 AI 답변을 비교하세요.','자료와 맞지 않는 문장 하나를 선택하세요.','근거를 확인하고 다음 자료를 검토하세요.'],
 [102,'우리 팀 시상식','고마운 순간을 기억하며 팀원에게 상장을 건네세요.',3,'Award','주인공의 별명과 상 이름을 정해요.','기억에 남은 행동을 직접 적어요.','상장을 공개하고 박수와 함께 전달해요.'],
 [106,'웹툰 릴레이','키워드를 풀고 3·4·6컷 웹툰을 함께 완성하세요.',5,'PenTool','컷 수를 정하고 퀴즈나 사진 미션으로 키워드를 얻어요.','직접 그리거나 촬영한 배경에 덧그린 뒤 대사를 적어요.','완성한 웹툰을 저장하고 최고의 장면에 투표해요.'],
 [111,'브릭 조각가','색깔 블록을 쌓고 돌려서 입체 조각을 만드세요.',4,'Boxes','제작 목표와 블록 색을 골라요.','칸을 눌러 5층까지 쌓거나 한 층씩 지워요.','자유 제작은 8개, 도전 과제는 표시된 목표를 채워요.'],
 [119,'가면 듀엣','두 명의 가면 가수가 짧은 가사로 즉석 대결을 펼쳐요.',4,'MicVocal','두 가수는 관객에게 얼굴이 보이지 않게 자리해요.','각자 가사에 멜로디를 붙여 라이브로 들려줘요.','직접 투표하거나 선택적으로 마이크로 박수 크기를 비교해요.']
].map(([id,title,desc,mins,icon,...rules])=>({id,title,desc,mins,icon,rules}))

const split=(l,r)=>`<div class="cr-split"><section>${l}</section><section>${r}</section></div>`
function setup(ctx){
 const {root,signal}=ctx
 root.innerHTML='<div class="cr-stage"><div class="cr-card"></div></div>'
 const $=s=>root.querySelector(s), card=$('.cr-card')
 let audio,ctrl,beat,prev,locked=false
 const ping=(f,d=.18,k='sine',v=.08)=>{
  if(ctx.muted?.()||signal.aborted)return
  try{
   audio??=new (window.AudioContext||window.webkitAudioContext)()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
   const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime
   osc.type=k;osc.frequency.value=f;osc.connect(vol);vol.connect(audio.destination)
   vol.gain.setValueAtTime(0,t);vol.gain.linearRampToValueAtTime(v,t+.008);vol.gain.exponentialRampToValueAtTime(.0001,t+d);osc.start(t);osc.stop(t+d+.01)
  }catch{}
 }
 const stop=()=>{clearInterval(beat);beat=undefined}
 const loop=(f,ms)=>{stop();f();beat=setInterval(f,ms)}
 const cleanup=()=>{stop();audio?.close().catch(()=>{});audio=null}
 signal.addEventListener('abort',cleanup,{once:true})
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled||locked)return
  const a=b.dataset.a,fromKeyboard=e.detail===0&&document.activeElement===b
  ctrl?.click?.(a,Number(a.slice(1)),b)
  if(fromKeyboard&&!signal.aborted&&!locked&&!b.isConnected){
   const next=card.querySelector('[data-a="'+a+'"]:not(:disabled)')||card.querySelector('button:not(:disabled)')
   next?.focus()
  }
 },{signal})
 root.addEventListener('input',e=>{if(e.target.dataset.k)ctrl?.input?.(e.target.dataset.k,e.target.value)},{signal})
 const show=(title,sub,body,badge='')=>{
  card.innerHTML=`<div class="cr-head"><div><h2>${title}</h2>${note(sub)}</div>${badge?tag(badge):''}</div>${body}`
  for(const el of card.querySelectorAll('.cr-picks [data-a]')){
   if(el.parentElement.querySelector('.is-cr-on'))el.setAttribute('aria-pressed',String(el.classList.contains('is-cr-on')))
  }
  if(title!==prev)root.scrollTop=0
  prev=title
 }
 // Activities scored on completion preview the fraction of required steps finished.
 // Only a numeric value leaves the game. Never send photos, text, choices or votes.
 let previousScore
 const progress=(steps,required=1,max=100)=>{
  if(!ctx.progress||locked||signal.aborted)return
  const value=Math.round(max*Math.min(1,Math.max(0,steps/required)))
  if(value!==previousScore){previousScore=value;ctx.progress(value)}
 }
 const end=(n,s)=>{if(locked)return;locked=true;cleanup();ctx.finish(Math.round(Math.max(0,Math.min(n,100))),s)}
 return {bind(fn){ctrl=fn},show,$,card,ctx,ping,loop,stop,end,progress}
}


function renderTrack(sequencer,ms){
 // 8 bars of the same oscillator pattern as the live synth, mono PCM.
 const rate=24000,step=Math.round(rate*ms/1000),steps=64
 const buffer=new Float32Array(step*steps+Math.round(rate*.45))
 for(let i=0;i<steps;i++)sequencer(i%8,(f,d=.18,k='sine',v=.08)=>{
  for(let n=0;n<d*rate;n++){
   const t=n/rate,wave=Math.sin(t*f*Math.PI*2)
   const vol=t<.008?v*t/.008:v*Math.pow(.0001/v,(t-.008)/(d-.008))
   buffer[i*step+n]+=(k==='sine'?wave:Math.asin(wave)*2/Math.PI)*vol
  }
 })
 const wav=new DataView(new ArrayBuffer(44+buffer.length*2))
 const ascii=(start,s)=>Array.from(s,(v,i)=>wav.setUint8(start+i,v.charCodeAt(0)))
 const word=(i,n)=>wav.setUint16(i,n,true),dword=(i,n)=>wav.setUint32(i,n,true)
 ascii(0,'RIFF');dword(4,wav.byteLength-8);ascii(8,'WAVEfmt ')
 dword(16,16);word(20,1);word(22,1);dword(24,rate);dword(28,rate*2);word(32,2);word(34,16)
 ascii(36,'data');dword(40,buffer.length*2)
 for(let i=0;i<buffer.length;i++)wav.setInt16(44+i*2,Math.round(32000*Math.tanh(buffer[i]*1.5)),true)
 save('데뷔믹스.wav',wav.buffer,'audio/wav')
}



// A device session owns exactly one permission request and its resources.
function captureSession({ctx,show,$},back){
 const {signal}=ctx
 let stream,media,video,mic,source,analyser,timer,idle,key=0,active=false,handler
 function release(){
  ++key;active=false
  clearTimeout(idle);clearInterval(timer)
  if(video){video.onerror=null;video.srcObject=null;video=null}
  if(stream){stream.getTracks().forEach(t=>{t.onended=null;t.stop()});stream=null}
  source?.disconnect();analyser?.disconnect()
  if(mic)mic.close().catch(()=>{})
  source=analyser=mic=media=handler=null
 }
 const live=serial=>active&&!signal.aborted&&key===serial
 function cancel(){release();if(!signal.aborted)back()}
 function issue(text){
  const fallback=media==='mic'?'화면에서 직접 투표할 수 있어요.':'사진 없이도 제작할 수 있어요.'
  release()
  if(!signal.aborted){back();$('.cr-head').insertAdjacentHTML('afterend',`<div class="cr-advice" role="status">${text} ${fallback}</div>`)}
 }
 function hidden(){if(active)issue('장치 사용을 중단했어요.')}
 window.addEventListener('pagehide',hidden,{signal})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hidden()},{signal})
 signal.addEventListener('abort',release,{once:true})
 function reset(kind){
  release();active=true;media=kind
  const serial=key
  idle=setTimeout(()=>{if(live(serial))issue('대기 시간이 지나 장치를 껐어요.')},90000)
  return serial
 }
 async function acquire(options,serial){
  if(!live(serial)||!window.navigator.mediaDevices?.getUserMedia||document.visibilityState==='hidden')throw Error()
  const s=await window.navigator.mediaDevices.getUserMedia(options)
  if(!live(serial)){s.getTracks().forEach(t=>t.stop());return false}
  stream=s
  stream.getTracks().forEach(t=>{t.onended=()=>{if(live(serial))issue('장치 연결이 끊어졌어요.')}})
  return true
 }
 function route(action){
  if(!active)return false
  if(action==='stopcam'||action==='stopmic')cancel()
  else handler?.(action)
  return true
 }
 async function photo(label,accept,cw=840,ch=600,facing='user'){
  const serial=reset('photo')
  const error=()=>{if(live(serial))issue('카메라에 연결하지 못했어요. 브라우저의 카메라 권한을 확인해 주세요.')}
  show(label,'사진은 이 기기에서만 처리돼요. 사진에 나오는 사람의 동의를 받고 촬영하세요.',
   `<div class="cr-lens" style="--ratio:${cw}/${ch}"><video autoplay muted playsinline aria-label="카메라 미리 보기" class="${facing==='user'?'cr-front':''}"></video><i></i></div><p class="cr-note cr-device" role="status">카메라 연결 중</p>`+
   row(btn('stopcam','취소'),btn('flipcam','카메라 전환','',true),cta('shutter','촬영 후 적용',true)))
  try{
   if(!await acquire({video:{facingMode:{ideal:facing},width:{ideal:1280}},audio:false},serial))return
   video=$('.cr-lens video')
   video.muted=true;video.playsInline=true;video.onerror=error;video.srcObject=stream
   const mirror=(stream.getVideoTracks?.()[0]?.getSettings?.().facingMode||facing)==='user'
   video.classList.toggle('cr-front',mirror)
   await video.play()
   if(!live(serial))return
   $('[data-a="shutter"]').disabled=false;$('[data-a="flipcam"]').disabled=false
   $('.cr-device').textContent='촬영하면 즉시 카메라를 끕니다.'
   handler=a=>{
    if(a==='flipcam')return photo(label,accept,cw,ch,facing==='user'?'environment':'user')
    if(a!=='shutter')return
    try{
     const {videoWidth:w,videoHeight:h}=video
     if(!w||!h)throw Error()
     const canvas=document.createElement('canvas');canvas.width=cw;canvas.height=ch
     const g=canvas.getContext('2d',{willReadFrequently:true}),scale=Math.max(cw/w,ch/h)
     if(mirror){g.translate(cw,0);g.scale(-1,1)}
     g.drawImage(video,(w-cw/scale)/2,(h-ch/scale)/2,cw/scale,ch/scale,0,0,cw,ch)
     release()
     accept(canvas);back()
    }catch{issue('이 기기에서 사진을 적용하지 못했어요.')}
   }
  }catch{error()}
 }
 async function applause(label,accept){
  const serial=reset('mic')
  const error=()=>{if(live(serial))issue('마이크에 연결하지 못했어요. 브라우저의 마이크 권한을 확인해 주세요.')}
  show(label+' 응원 측정','모두 같은 자리에서, 평소처럼 손뼉을 쳐 주세요. 소리 크기만 이 기기에서 재며 녹음하거나 전송하지 않아요.',
   `<div class="cr-clap"><strong role="status">마이크 연결 중</strong><div class="cr-gauge">${each(32,i=>`<i style="--u:${i}"></i>`)}</div><output>0 / 100</output></div>`+
   row(btn('stopmic','측정 취소'),cta('goClap','3초 측정 시작',true)))
  try{
   mic=new (window.AudioContext||window.webkitAudioContext)()
   if(mic.state==='suspended')mic.resume().catch(error)
   if(!await acquire({video:false,audio:{autoGainControl:false,noiseSuppression:false,echoCancellation:false}},serial))return
   source=mic.createMediaStreamSource(stream);analyser=mic.createAnalyser()
   analyser.fftSize=2048;source.connect(analyser)
   const buf=new Uint8Array(analyser.fftSize),start=$('[data-a="goClap"]'),mark=$('.cr-clap strong'),output=$('.cr-clap output'),bars=$('.cr-gauge').children
   start.disabled=false;mark.textContent='손뼉을 칠 준비가 되셨나요?'
   handler=async a=>{
    if(a!=='goClap'||start.disabled)return
    start.disabled=true
    try{
     if(mic.state==='suspended')await mic.resume()
     if(!live(serial))return
     const t0=performance.now()
     let sum=0,n=0
     timer=setInterval(()=>{
      if(!live(serial))return
      try{
       const dt=performance.now()-t0
       analyser.getByteTimeDomainData(buf)
       let power=0
       for(let j=0;j<buf.length;j++)power+=((buf[j]-128)/128)**2
       const level=Math.max(0,Math.min(100,Math.round(100+16*Math.log10(Math.max(.000001,power/buf.length)))))
       for(let j=0;j<bars.length;j++)bars[j].classList.toggle('on',j<level*.32)
       if(dt<1000){mark.textContent='잠시 뒤 시작해요';return}
       mark.textContent='박수! '+Math.max(0,(4000-dt)/1000).toFixed(1)+'초'
       sum+=level;n++;output.textContent=level+' / 100'
       if(dt>=4000){release();accept(Math.round(sum/n))}
      }catch{error()}
     },50)
    }catch{error()}
   }
  }catch{error()}
 }
 return {route,photo,applause}
}
const photoControls=(label,has=false,design=false)=>`<div class="cr-photo-options">${row(btn('lens',label),has?btn('unphoto','사진 빼기'):'')}${note(design?'선택 사항 · 사진에서 색만 추출해요. 새 도안을 적용하면 판이 비워져요.':'선택 사항 · 모두의 동의를 받고 촬영해 주세요. 사진은 기기에서만 처리하며 직접 저장한 작품에만 남아요.')}</div>`


function album({progress,show,$,ping,loop,stop,end,ctx}){
 const camera=captureSession({ctx,show,$},()=>render())
 let photo='',hook='우리만의 빛을 켜',song='첫 번째 궤도',stage=false,bar=0

 const labels=['리드','코드','베이스','킥']
 const presets=[['10100101','10001000','10010100','10101010'],['10010110','10101010','10001011','10010010'],['10111010','10010001','10010010','10101001']]
 let name='ORBIT',mode=0,pattern,play=false,pos=-1,heard=false
 const set=()=>pattern=presets[mode].join('').split('').map(Number)
 set()
 function portrait(x,y,c,head,k){
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-63 88Q-61 40 -22 33L0 25L22 33Q61 40 63 88Z" fill="${c}"/><path d="M-19 30L0 73L19 30" fill="#fff"/><circle r="44" fill="${head}"/><ellipse cy="1" rx="35" ry="39" fill="#f9b798"/><path d="M-42 4Q-43 -58 1 -46Q46 -46 42 1L14 -20L22 -6L-1 -14L-4 -3L-14 -11Z" fill="${head}"/><path d="M-39 -2H39L31 14H6L0 1L-6 14H-31Z" fill="#171033"/><path d="M-20 -1L-25 8M17 -1L12 8" stroke="#fff" stroke-width="2"/><path d="M-6 23Q0 26 6 23" fill="none" stroke="#611d52" stroke-width="3"/></g>`
 }
 function art(){
  const [a,b,c]=themes[mode],t=name.trim()||'ORBIT'
  return svg(400,400,`<defs>${grad(a,b)}</defs><rect width="400" height="400" fill="url(#sky)"/><circle cx="200" cy="178" r="138" fill="${c}"/>${each(6,i=>`<path d="M40 ${160+i*20}h320" stroke="${b}" stroke-width="${3+i*2}"/>`)}${sparks(400,320)}${photo?`<image x="0" y="36" width="400" height="281" preserveAspectRatio="xMidYMid slice" href="${photo}"/><rect x="8" y="44" width="384" height="265" fill="none" stroke="white" stroke-opacity=".6"/>`:portrait(96,211,b,'#25182c',1.2)+portrait(304,211,a,'#9e468c',1.2)+portrait(200,192,a,'#513439',1.5)}<rect y="317" width="400" height="83" fill="${a}"/>${caption(200,371,t,Math.min(46,342/t.length))}${caption(200,25,song.trim()||'D E B U T    /    S I N G L E',16,c)}`,'cr-cover')
 }
 const count=()=>pattern.reduce((a,b)=>a+b,0)
 const tempo=()=>[172,125,150][mode]
 const playChord=(pos,ping)=>{
  const f=[392,494,587,659,587,494,440,330][pos]*(1+mode/10)
  if(pattern[pos])ping(f,.32,'triangle',.15)
  if(pattern[8+pos]){ping(f*.75,.4);ping(f*.5,.38)}
  if(pattern[16+pos])ping(f/4,.25,'triangle',.2)
  if(pattern[24+pos])ping(65,.15,'sine',.28)
 }
 const tick=()=>{
  pos=(pos+1)%8
  playChord(pos,ping)
  if($('.cr-seq'))$('.cr-seq').style.setProperty('--step',pos)
  if(stage&&$('.cr-debut')){
   if(!pos)bar++
   const lighting=$('.cr-debut')
   lighting.style.setProperty('--light',(pos*4-14)+'deg')
   $('.cr-beats').children[pos].classList.add('now')
   $('.cr-beats').children[(pos+7)%8].classList.remove('now')
   $('.cr-debut strong').textContent=bar%2?hook.trim()||'라 라 라 라':(name.trim()||'ORBIT')+'!'
  }
 }
 const render=()=>stage?show(esc(song.trim()||'우리의 첫 무대'),'박자에 맞춰 다 함께 후렴을 불러요. 패드를 눌러 즉흥 연주도 해 보세요.',
  `<div class="cr-debut"><div>${art()}</div><strong>${esc(hook||'라 라 라 라')}</strong><div class="cr-beats">${each(8,()=>'<i></i>')}</div></div>`+
  group(['도','미','솔','시','높은 도'],'live',-1,'cr-keys')+row(btn('edit','스튜디오 복귀'),btn('save','커버 저장'),btn('wav','곡 저장 · WAV'),cta('done','앨범 완성'))+note('WAV에는 스튜디오에서 구성한 비트가 담겨요.')):show('우리 팀의 첫 싱글','그룹 이름과 장르를 정하고, 칸을 켜거나 꺼서 리듬을 바꿔 보세요.',split(
  '<div class="cr-art">'+art()+'</div>'+field('name','그룹 이름',name,10)+photoControls('단체 사진 촬영',!!photo),
  field('song','곡 이름',song,18)+field('hook','후렴 한 줄',hook,28)+group(['시티 팝','딥 하우스','신스 팝'],'g',mode)+note('장르를 바꾸면 기본 비트도 바뀌어요.')+
  `<div class="cr-seq ${play?'cr-playing':''}">${each(4,r=>`<div><span>${labels[r]}</span>${each(8,i=>`<button type="button" aria-pressed="${!!pattern[8*r+i]}" data-a="p${8*r+i}" aria-label="${labels[r]} ${i+1}박"></button>`)}</div>`)}<i></i></div>`+
  row(cta('play',play?'재생 정지':'비트 재생'),btn('reset','비트 초기화'),btn('save','커버 저장'))+
  row(btn('wav','곡 저장 · WAV','',!count()),btn('debut','쇼케이스','',count()<4),cta('done','앨범 완성',count()<4))+note('음 4개 이상을 넣어 완성하세요. 기기의 소리와 효과음 설정을 확인하세요.')
 ))
 render()
 return {input(k,v){if(k==='name')name=v;else if(k==='song')song=v;else hook=v;$('.cr-art').innerHTML=art()},click(a,i,b){
  if(camera.route(a))return
  if(a==='lens'){stop();play=false;return camera.photo('우리의 데뷔 화보',canvas=>{photo=canvas.toDataURL('image/jpeg',.9)},960,674)}
  if(a==='unphoto')photo=''
  if(a==='debut'){progress(1);stage=true;play=heard=true;bar=0;pos=-1;render();return loop(tick,tempo())}
  if(a==='edit'){stage=play=false;stop();progress(1,1,10)}
  if(a.startsWith('live'))return ping([261,330,392,494,523][Number(a.slice(4))]*(1+mode/10),.48,'triangle',.24)
  if(a[0]==='p'&&a!=='play'){
   pattern[i]^=1;b.setAttribute('aria-pressed',String(!!pattern[i]));$('[data-a="done"]').disabled=count()<4;$('[data-a="wav"]').disabled=!count();$('[data-a="debut"]').disabled=count()<4
   if(pattern[i]&&!play)ping([500,330,160,65][i>>3]);return
  }
  if(a[0]==='g'&&mode!==i){mode=i;set();pos=-1;if(play)loop(tick,tempo())}
  if(a==='reset'){set();pos=-1}
  if(a==='play'){play=!play;if(play){heard=true;progress(1,1,10);pos=-1;loop(tick,tempo())}else stop()}
  if(a==='save')return save('앨범커버.svg',art())
  if(a==='wav')return renderTrack(playChord,tempo())
  if(a==='done')return end(heard?100:90,`${name.trim()||'ORBIT'}의 데뷔 앨범 완성 · 8박에 음 ${count()}개`)
  render()
 }}
}


function bricks({progress,show,$,ctx,end,ping}){
 const puzzle=ctx.game.id===48
 const camera=captureSession({ctx,show,$},()=>render())
 function pixelate(canvas){
  const samples=document.createElement('canvas');samples.width=samples.height=5
  const g=samples.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(canvas,0,0,5,5)
  const data=g.getImageData(0,0,5,5).data
  const sw=palette.map(s=>s.slice(1).match(/../g).map(n=>parseInt(n,16)))
  const light=seq(25).map(j=>.2126*data[4*j]+.7152*data[4*j+1]+.0722*data[4*j+2])
  const lo=Math.min(...light),range=Math.max(...light)-lo
  let out=each(25,j=>{
   const t=(light[j]-lo)/Math.max(1,range)
   if(range>45&&t<.21)return '.'
   let best=Infinity,c=0
   sw.forEach((rgb,k)=>{
    const err=rgb.reduce((sum,v,ch)=>sum+(v-data[4*j+ch])**2,0)
    if(err<best){best=err;c=k}
   })
   return c
  })
  if(out.replaceAll('.','').length<4)out=each(25,j=>out[j]==='.'?'2':out[j])
  layouts[4]=out;title[4]='촬영 도안';selected=4;ink=Number(out.replaceAll('.','')[0]);history=[];blocks=seq(25).map(()=>[]);hints=0
 }
 const layouts=['.1.1.1111111111.111...1..','..0...000.00000.0.0.0...0','..3...333.33333.333...3..']
 const title=['하트','별','다이아몬드','랜덤 패턴']
 function design(){
  // Five mirrored rows with a connected centre and up to three colours.
  const start=Math.floor(Math.random()*6)
  return each(5,()=>{
   const draw=()=>String((start+2*Math.floor(Math.random()*3))%6)
   const a=Math.random()<.36?'.':draw(),b=draw()
   return a+b+draw()+b+a
  })
 }
 layouts.push(design())
 let selected=0,ink=puzzle?1:0,blocks=seq(25).map(()=>[]),history=[],hints=0
 let task=0
 const tasks=['자유 제작','쌍둥이 탑','색동 계단','무지개 길']
 const goals=['8개 이상 쌓아 보세요.','서로 떨어진 두 칸에 각각 4층 이상 탑을 세워요.','한 행에 1층, 2층, 3층, 4층, 5층 순으로 쌓아요.','같은 높이의 한 행에 5가지 색을 차례로 놓아요. 위에서 볼 때 다섯 색이 모두 보여야 해요.']
 const achieved=()=>{
  if(task===0)return size()>=8
  if(task===1){
   const high=seq(25).filter(i=>blocks[i].length>=4)
   return high.some(i=>high.some(j=>Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5))>=2))
  }
  return seq(5).some(r=>{
   const line=blocks.slice(5*r,5*r+5)
   return task===2?line.every((p,k)=>p.length===k+1):line[0].length>0&&line.every(p=>p.length===line[0].length)&&new Set(line.map(p=>p.at(-1))).size===5&&size()>=8
  })
 }
 const expected=i=>layouts[selected][i]==='.'?-1:Number(layouts[selected][i])
 const value=i=>blocks[i].at(-1)??-1
 const errors=()=>seq(25).filter(i=>expected(i)!==value(i))
 const size=()=>blocks.reduce((n,p)=>n+p.length,0)
 const available=()=>Math.max(60,100-hints*3)
 function reportBlocks(){
  if(!ctx.progress)return
  if(puzzle){
   const required=layouts[selected].replaceAll('.','').length
   return progress(required-errors().length,required,available())
  }
  if(task===0)return progress(size(),8)
  if(task===1)return progress(achieved()?2:Number(blocks.some(p=>p.length>=4)),2)
  let best=0
  for(let r=0;r<5;r++){
   const line=blocks.slice(5*r,5*r+5)
   if(task===2)best=Math.max(best,line.filter((p,i)=>p.length===i+1).length)
   else for(let h=1;h<=5;h++)best=Math.max(best,new Set(line.filter(p=>p.length===h).map(p=>p.at(-1))).size)
  }
  progress(task===3?Math.min(best/5,size()/8):best/5)
 }
 const plane=(x,y,d,c)=>`<path transform="translate(${x} ${y})" d="${d}" fill="${c}" stroke="#071329" stroke-opacity=".3" stroke-width=".7"/>`
 const top='M0 -16L30 0L0 16L-30 0Z',right='M30 0L30 19L0 35L0 16Z',left='M-30 0L0 16L0 35L-30 19Z'
 function scene(){
  let out=''
  for(let n=0;n<9;n++)for(let i=0;i<5;i++){
   const j=n-i;if(j<0||j>4)continue
   const x=180+(i-j)*30,y=127+n*16
   out+=plane(x,y,left,'#324363')+plane(x,y,right,'#1a2742')+plane(x,y,top,'#6e81a4')
   blocks[j*5+i].forEach((color,k)=>{
    const dy=y-19*(1+k),c=palette[color]
    out+=plane(x,dy,left,c)+plane(x,dy,left,'#14152e28')+plane(x,dy,right,c)+plane(x,dy,right,'#110c344f')+plane(x,dy,top,c)+plane(x,dy,top,'#ffffff19')+`<ellipse cx="${x}" cy="${dy}" rx="10" ry="5" fill="#090d2344"/><ellipse cx="${x}" cy="${dy-4}" rx="10" ry="5" fill="${c}" stroke="white" stroke-opacity=".46"/>`
   })
  }
  return svg(360,318,`<defs>${grad('#253663','#0b1023')}</defs><rect width="360" height="318" fill="url(#sky)" rx="20"/>${sparks(350,230,15)}${out}`)
 }
 const grid=guide=>`<div class="cr-brick ${guide?'cr-small':''}">${each(25,i=>{
  const c=guide?expected(i):value(i)
  return `<${guide?'span':'button type="button" data-a="b'+i+'" aria-label="'+(1+Math.floor(i/5))+'행 '+(1+i%5)+'열 '+blocks[i].length+'층"'} style="--tile:${palette[c]||'#2b3651'}">${guide||puzzle?'':blocks[i].length||''}</${guide?'span':'button'}>`
 })}</div>`
 function render(){
  reportBlocks()
  show(puzzle?'도안을 따라 놓아요':'한 칸씩, 한 층 더',puzzle?'제시된 도안과 똑같이 만들면 성공해요. 도안을 바꾸면 판도 비워져요.':'앞에서 본 조각과 위에서 본 설계도예요. 왼쪽 위 칸은 조각의 가장 뒤쪽이에요.',split(
   puzzle?group(title,'g',selected)+grid(true)+(selected===3?row(btn('remix','새 패턴으로 다시 시작')):note('도안 · '+title[selected]))+photoControls('물건 찍어 도안 만들기',false,true)+(errors().length?'':row(btn('save','입체 작품 저장'))):group(tasks,'t',task)+scene()+row(btn('turn','90° 회전'),btn('save','작품 저장')),
   swatches(ink,btn('erase','지우개',ink===-1?'is-cr-on':''))+grid(false)+row(btn('undo','되돌리기','',!history.length),puzzle?btn('hint','다음 칸 힌트','',!errors().length):tag(size()+' / 125개'),cta('done',puzzle?'도안 완성':'조각 완성',puzzle?!!errors().length:!achieved()))+
   note(puzzle?(errors().length?'남은 칸 '+errors().length+'개 · 힌트당 3점 차감, 최대 40점':'모든 칸이 일치해요!'):(achieved()?'목표 달성! ':'')+goals[task]+(task===3?' 전체 블록은 8개 이상이어야 해요.':''))
  ))
 }
 render()
 return {click(a,i){
  if(camera.route(a))return
  if(a==='lens')return camera.photo('색이 선명한 물건을 찍어 보세요',pixelate,500,500,'environment')
  if(a==='done')return end(puzzle?available():100,puzzle?(selected===4?'촬영한':title[selected])+' 도안 완성 · 힌트 '+hints+'회':size()+'개의 블록으로 만든 '+Math.max(...blocks.map(p=>p.length))+'층 조각')
  if(/^t[0-3]$/.test(a))task=i
  if(a==='save')return save('브릭조각.svg',scene())
  if(a==='hint'){
   const first=errors()[0],target=$('[data-a="b'+first+'"]')
   if(!target.classList.contains('cr-hint'))hints++
   reportBlocks();target.classList.add('cr-hint');return
  }
  if(a==='undo'&&history.length)blocks=history.pop()
  if(a==='remix'){layouts[3]=design();i=3;selected=-1;a='g3'}
  if(a[0]==='g'&&selected!==i){selected=i;ink=Number(layouts[i].replaceAll('.','')[0]);history=[];blocks=seq(25).map(()=>[]);hints=0}
  if(a==='erase')ink=-1
  if(a[0]==='c')ink=i
  if(a==='turn'||a[0]==='b'){
   history.push(blocks.map(p=>[...p]));if(history.length>150)history.shift()
   if(a==='turn')blocks=blocks.map((_,i)=>blocks[(4-(i%5))*5+Math.floor(i/5)])
   else {
    if(ink<0)blocks[i].pop()
    else if(puzzle)blocks[i]=[ink]
    else if(blocks[i].length<5)blocks[i].push(ink)
    ping(260+blocks[i].length*80,.1)
   }
  }
  render()
 }}
}

function builder({progress,show,$,end,ping}){
 const ideas=[['우리 반 투표','찬성','반대'],['팀 득점판','달 팀','별 팀'],['습관 카운터','완료','내일 도전'],['점심 메뉴 추첨','볶음밥','파스타']]
 let mode=0,ink=3,by=1,fields=[...ideas[0]],votes=[0,0],tested=[false,false]
 const names=i=>fields[i].trim()||ideas[mode][i]
 let choice=false
 const brief=()=>`‘${names(0)}’ 웹앱을 만들어 줘. ${mode===3?'추첨하기를 누르면 두 후보 중 하나를 같은 확률로 골라서 해당 후보의 횟수에 '+by+'씩 더해 줘.':'각 버튼을 누르면 해당 숫자에 '+by+'씩 더해 줘.'} 두 항목은 ‘${names(1)}’과 ‘${names(2)}’야. 초기화 버튼으로 두 수를 모두 0으로 돌릴 수 있어야 해. 강조색은 ${palette[ink]}로 하고, 휴대폰에서 터치하기 쉬운 크기로 만들어 줘. 파일 한 개로 저장해 인터넷 없이 동작하게 해 줘.`
 const preview=()=>`<div class="cr-phone" style="--accent:${palette[ink]}"><i></i><h3>${esc(names(0))}</h3><small>한 번에 +${by}</small><div>${each(2,i=>`<b>${votes[i]}</b>`)}</div><div>${each(2,i=>mode===3?'<span style="flex:1">'+esc(names(i+1))+'</span>':btn('v'+i,esc(names(i+1))))}</div>${mode===3?'<output style="display:block;margin:16px auto;color:var(--accent)">'+(choice===false?'둘 중 하나를 뽑아요.':esc(names(choice+1))+' 당첨!')+'</output><div>'+btn('lucky','추첨하기')+'</div>':''}<div>${btn('zero','집계 초기화')}</div></div>`
 function render(){
  progress(tested.filter(Boolean).length,2)
  show('작은 앱을 만들어요',mode===3?'추첨하기와 집계 초기화 버튼을 모두 눌러 테스트하세요.':'앱의 쓰임새를 정한 뒤 두 버튼을 모두 눌러 테스트하세요.',split(
   group(['의견 모으기','점수 세기','습관 기록','랜덤 추첨'],'g',mode)+note('용도를 바꾸면 내용이 초기화돼요.')+field(0,'앱 이름',fields[0],16)+field(1,mode===3?'첫 번째 후보':'첫 번째 버튼',fields[1],8)+field(2,mode===3?'두 번째 후보':'두 번째 버튼',fields[2],8)+group(['한 번에 +1','+2','+3'],'d',by-1)+swatches(ink),
   '<div class="cr-preview">'+preview()+'</div><div class="cr-apptools">'+tools()+'</div>'
  ))
 }
 function tools(){return row(btn('brief','설계 요청문 저장'),btn('save','앱 파일 저장','',!tested.every(Boolean)),cta('done','제작 완료',!tested.every(Boolean)))+note('버튼 테스트 '+tested.filter(Boolean).length+' / 2 · 저장한 HTML 파일을 브라우저로 열어 보세요.')}
 const update=()=>{$('.cr-preview').innerHTML=preview();$('.cr-apptools').innerHTML=tools()}
 function download(){
  const fresh=choice;choice=false
  const html=preview();choice=fresh
  const body=`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(names(0))}</title><style>body{background:#101735;color:white;text-align:center;font:20px system-ui;margin:12vh auto;width:min(92%,500px)}div div{display:flex;gap:12px;justify-content:center}button,b{font:700 22px system-ui;border:0;background:var(--accent);border-radius:16px;padding:14px;flex:1;margin-bottom:20px;overflow-wrap:anywhere;cursor:pointer;color:#080c18}b{background:none;color:white;font-size:70px}button:last-child{filter:brightness(.88)}</style>${html.replaceAll('<b>'+votes[0]+'</b>','<b>0</b>').replaceAll('<b>'+votes[1]+'</b>','<b>0</b>')}<script>const score=document.querySelectorAll('b'),out=document.querySelector('output');document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(b.dataset.a==='zero'){score.forEach(s=>s.textContent=0);if(out)out.textContent='둘 중 하나를 뽑아요.'}else{const k=out?Math.floor(Math.random()*2):i;score[k].textContent=Number(score[k].textContent)+${by};if(out)out.textContent=document.querySelectorAll('span')[k].textContent+' 당첨!'}})</script></html>`
  save('나의작은앱.html',body,'text/html;charset=utf-8')
 }
 render()
 return {input(k,v){fields[k]=v;update()},click(a,i){
  if(a==='done')return end(100,names(0)+' · 두 버튼의 동작을 모두 확인했어요.')
  if(a==='save')return download()
  if(a==='brief')return save('앱설계요청문.txt',brief(),'text/plain;charset=utf-8')
  if(a==='lucky'){choice=Math.random()<.5?0:1;votes[choice]+=by;tested[0]=true;ping(choice?523:784)}
  if(a==='zero'){votes=[0,0];choice=false;if(mode===3)tested[1]=true}
  if((a[0]==='g'&&mode!==i)||(a[0]==='d'&&by!==i+1))choice=false
  if(a[0]==='c')ink=i
  if(a[0]==='d'&&by!==i+1){by=i+1;votes=[0,0];tested=[false,false]}
  if(a[0]==='g'&&mode!==i){mode=i;by=1;fields=[...ideas[i]];votes=[0,0];tested=[false,false]}
  if(a[0]==='v'){votes[i]+=by;tested[i]=true;ping(i?660:520)}
  render()
 }}
}

function strengths({progress,show,end,ctx}){
 const labels=['발상','조율','실행','분석','표현','경청'],tasks=['새로운 놀이 고안하기','의견을 모아 일정 짜기','행사 준비물 배치하기','설문 결과 비교하기','팀 소개 포스터 그리기','동료의 고민 듣기']
 const roles=['기획자','조정자','실행가','분석가','표현가','경청자']
 let data=[],pick=[],review=false
 const counts=()=>seq(6).map(i=>data.filter(set=>set.includes(i)).length+Number(pick.includes(i)))
 const polar=(i,r)=>[160+Math.sin(i*Math.PI/3)*r,136-Math.cos(i*Math.PI/3)*r]
 function radar(){
  return svg(320,276,each(3,k=>`<polygon points="${seq(6).map(i=>polar(i,34*(k+1)).join(',')).join(' ')}" fill="#50e3ff0a" stroke="#649bd0" stroke-opacity=".6"/>`)+
   each(6,i=>`<path d="M160 136L${polar(i,102)}" stroke="#5c7795"/>${caption(...polar(i,123),labels[i]+' '+counts()[i],14)}`)+
   `<polygon points="${counts().map((v,i)=>polar(i,v*34+1).join(',')).join(' ')}" fill="#31d5f462" stroke="#58e5fa" stroke-width="2"/>`+each(6,i=>`<circle cx="${polar(i,counts()[i]*34)[0]}" cy="${polar(i,counts()[i]*34)[1]}" r="4" fill="#6af6ff"/>`))
 }
 let uniform=0
 function suit(){
  const [a,b,c]=themes[uniform]
  const avatar=(pair,j)=>`<g transform="translate(${100+160*j} 86)">
   <ellipse cx="0" cy="151" rx="64" ry="11" fill="#05071966"/><path d="M-24 2L-63 26L-73 91L-47 95L-35 47L-31 125L31 125L35 47L47 95L73 91L63 26L24 2Z" fill="url(#jacket)" stroke="${c}" stroke-width="2"/>
   <path d="M-24 2Q0 42 24 2L16 0Q0 22 -16 0Z" fill="${c}"/>
   <path d="M0 22V125M-31 117H31M-67 84L-45 88M67 84L45 88" fill="none" stroke="#e7e9ff" stroke-width="3"/>
   <path d="M-63 27L-34 40L-30 75L-45 52L-51 66L-67 60ZM63 27L34 40L30 75L45 52L51 66L67 60Z" fill="${palette[pair[1]]}"/>
   <circle cx="18" cy="40" r="10" fill="${palette[pair[0]]}"/>
   ${caption(18,44,String(j+1),11,'#111839')}${caption(0,191,roles[pair[0]],21)}${caption(0,218,labels[pair[0]]+' + '+labels[pair[1]],15,c)}</g>`
  return svg(520,340,`<defs>${grad(a,'#0d112c')}${grad(b,'#13153a','jacket')}</defs><rect width="520" height="340" rx="18" fill="url(#sky)"/>${sparks(500,300)}${caption(260,48,ctx.team+' · 강점 탐험대',20,c)}${data.map(avatar).join('')}`,'cr-uniform')
 }
 const top=()=>counts().indexOf(Math.max(...counts()))
 function render(){
  show(review?'우리 팀 강점 지도':(data.length+1)+'번째 탐험가',review?'개인의 선택을 모은 지도예요. 어떤 과제에 힘을 합칠지 골라 보세요.':'내가 가장 잘할 수 있는 일 두 가지를 골라요. 먼저 고른 항목이 내 주 역할이 돼요.',split(
   radar()+data.map((p,i)=>note((i+1)+'번 · '+roles[p[0]]+' + '+roles[p[1]])).join(''),
   review?suit()+group(['노을','바다','우주'],'u',uniform)+row(btn('save','팀 재킷 저장'))+focus('가장 많이 고른 강점 중 하나는 <b>'+labels[top()]+'</b>예요.')+group(['작은 축제 열기','여행 일정 짜기','라디오 방송 만들기'],'f',-1,'cr-vertical'):group(tasks,'p',pick,'cr-vertical')+row(cta('next',data.length===2?'지도 완성':'다음 탐험가',pick.length!==2))
  ))
 }
 render()
 return {click(a,i){
  if(a==='save')return save('강점탐험대.svg',suit())
  if(a[0]==='u')uniform=i
  if(a[0]==='f')return end(100,['작은 축제','여행 일정','라디오 방송'][i]+'에 도전! '+data.map((p,k)=>(k+1)+'번 '+roles[p[0]]).join(' · '))
  if(a==='next'){data.push([...pick]);pick=[];review=data.length===3;progress(data.length,4)}
  if(a[0]==='p'){if(pick.includes(i))pick=pick.filter(v=>v!==i);else{if(pick.length===2)pick.shift();pick.push(i)}}
  render()
 }}
}


function cinema({progress,show,$,ping,end,loop,stop}){
 const names=['노을 항구','유리 도시','달의 계곡'],heroes=['종이비행기','달 탐사선','꼬마 유령']
 const scenes=[{b:0,h:0,line:'우리는 바람의 끝을 찾아 떠났다.'},{b:1,h:1,line:'빛나는 탑 너머로 신호가 들렸다.'},{b:2,h:2,line:'저 달에도 누군가 살고 있었다!'}]
 let k=0,playing=false,viewed=false,cut=0
 const moves=[0,1,2],shots=['천천히 이동','다가오기','하늘로 상승']
 const ideas=[['내 이름이 적힌 초대장이 도착했다.','사라진 목소리를 찾기 위해 나섰다.','시간이 거꾸로 흐르기 시작했다.'],['그런데 앞에는 또 다른 내가 서 있었다.','지도가 갑자기 말을 걸었다.','마지막 힌트는 우리 팀의 노래였다.'],['다음 모험은 바로 여기서 시작된다.','돌아오는 길에는 둘이 함께였다.','우리가 찾던 건 모두의 웃음이었다.']]
 const cursors=[0,0,0]

 function frame(i){
  const {b,h,line}=scenes[i],[a,mid,c]=themes[b]
  const subj=[
   '<path d="M-73 -39L79 -4L-43 36L-25 0Z" fill="#f7f4ff"/><path d="M-25 0L79 -4L-43 36L-5 7Z" fill="#919ac5"/><path d="M-73 -39L79 -4L-25 0Z" fill="#d3edf8"/>',
   '<path d="M-25 0Q-22 -39 0 -39Q22 -39 25 0" fill="#afe4ff" stroke="#7386d9" stroke-width="6"/><ellipse rx="57" ry="16" fill="#c6d0ff"/><path d="M-57 0Q0 30 57 0Q36 36 0 34Q-36 36 -57 0" fill="#48406d"/><path d="M-25 24L-42 66L42 66L25 24Z" fill="#6cfff675"/>',
   '<path d="M-39 37V-7C-39 -65 39 -65 39 -7V37L21 24L0 41L-21 24Z" fill="#f4f5ff"/><ellipse cx="-9" cy="-13" rx="5" ry="8" fill="#2b2051"/><ellipse cx="14" cy="-13" rx="5" ry="8" fill="#2b2051"/><path d="M-2 3Q4 9 9 2" stroke="#241a3f" stroke-width="4" fill="none"/>'
  ][h]
  const back=[
   `<path d="M0 175L96 141L180 180L235 160L354 195L534 148L640 178V250H0Z" fill="${a}"/><rect y="211" width="640" height="130" fill="${mid}"/>${each(24,i=>`<rect y="${213+i*4}" x="${380+42*Math.sin(i*3)}" width="${130-i*4}" height="2" fill="${c}" opacity=".8"/>`)}<path d="M48 125H60L69 215H38Z M39 123V106L54 96L70 106V123Z" fill="#261536"/><rect x="44" y="110" width="20" height="10" fill="${c}"/>`,
   each(17,i=>`<g transform="translate(${i*40-12},${Math.round(80+98*(1+Math.sin(i*2.34)))})"><rect width="42" height="300" fill="${i%2?a:'#0e2850'}"/>${each(5,j=>`<rect x="6" width="${(i+j)%2?15:25}" height="4" y="${9+j*13}" fill="${c}" opacity="${.2+((i*j)%3)*.25}"/>`)}</g>`),
   `<path d="M0 119L75 170L107 140L204 246L331 164L372 184L440 119L555 182L640 76V330H0" fill="#4e3b79"/><path d="M0 158L180 240L286 218L352 248L439 210L488 218L640 130V330H0" fill="${a}"/><path d="M-50 324Q260 170 715 324" fill="#574791"/>${each(6,i=>`<ellipse cx="${i*99+50}" cy="${285-i%4*8}" rx="24" ry="6" fill="${a}"/>`)}`
  ][b]
  return svg(640,360,`<defs>${grad(a,mid)}</defs><rect width="640" height="360" fill="url(#sky)"/>${sparks(640,184)}<circle cx="${[433,302,518][b]}" cy="115" r="${b===1?68:81}" fill="${c}"/>${back}<g transform="translate(${[185,360,234][b]} 135)"><g class="cr-fly cr-shot${moves[i]}">${subj}</g></g><rect width="640" height="20" fill="#060610"/><rect y="306" width="640" height="54" fill="#060610"/>${caption(320,340,line,Math.min(24,580/Math.max(line.length,1)))}`,'cr-scene')
 }

 const frames=()=>scenes.map((_,i)=>frame(i).replace('id="sky"','id="sky'+i+'"').replace('url(#sky)','url(#sky'+i+')')).join('')
 let title=''
 function saveFilm(){
  const movie=`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title.trim()||'우리 팀의 단편 영화')}</title>
<style>body{margin:auto;background:#090b16;color:#f3f4ff;text-align:center;font-family:system-ui}h1{font-size:clamp(18px,3vw,32px);overflow-wrap:anywhere}main{margin:0 auto;display:grid;width:min(100%,1240px)}svg{grid-area:1/1;width:100%;max-height:80svh;opacity:0;animation:reel 9.9s linear infinite}svg:nth-child(2){animation-delay:3.3s}svg:nth-child(3){animation-delay:6.6s}.cr-fly{animation:float 3.3s ease-in-out infinite alternate}.cr-shot1{animation-name:closer}.cr-shot2{animation-name:up}@keyframes closer{from{transform:scale(.4)}to{transform:scale(1.8)}}@keyframes up{from{transform:translate(0,95px) rotate(8deg)}to{transform:translate(25px,-52px) rotate(-10deg)}}button{font:700 16px system-ui;margin:1em;padding:.8em 2em;background:#8271ed;color:white;border:0;border-radius:14px}.pause *{animation-play-state:paused}@keyframes reel{0%,31%{opacity:1}33.3333%,100%{opacity:0}}@keyframes float{from{transform:translate(-35px,-20px) rotate(-8deg)}to{transform:translate(53px,16px) rotate(9deg)}}@media(prefers-reduced-motion:reduce){.cr-fly{animation:none}}</style>
<h1>${esc(title.trim()||'우리 팀의 단편 영화')}</h1><main>${frames()}</main><button type="button">일시 정지</button><script>const b=document.querySelector('button');b.onclick=()=>{b.textContent=document.body.classList.toggle('pause')?'계속 보기':'일시 정지'}</script></html>`
  save('세장면영화.html',movie,'text/html;charset=utf-8')
 }


 const screening=()=>{
  progress(3+cut,6)
  show('우리 팀 단편 상영회','장면은 약 3초마다 전환돼요. 원할 때 직접 넘길 수도 있어요.',`<div class="cr-screen">${frame(cut)}</div>`+row(btn('edit','다시 편집'),cta('next',cut===2?'엔딩 보기':'다음 장면')),`${cut+1} / 3`)
  ping([330,494,659][cut],.7)
 }
 const advance=()=>{if(cut<2){cut++;screening()}else{stop();playing=false;viewed=true;render()}}
 function render(){
  progress(viewed?6:k,6)
  if(viewed)return show('마지막 장면이 끝났어요','우리 영화에 가장 어울리는 제목을 함께 정해 보세요.',`<div class="cr-strips">${frames()}</div>`+field('title','영화 제목',title,22,'우리 팀의 단편 영화')+row(btn('edit','다시 편집'),btn('play','다시 상영'),btn('film','영화 저장 · HTML'),cta('done','상영 완료')))
  const scene=scenes[k]
  show(['첫 장면을 열어요','이야기를 뒤집어요','결말을 정해요'][k],'배경과 주인공, 움직임을 고르세요. 자막을 직접 쓰거나 아이디어를 골라 보세요.',`<div class="cr-screen">${frame(k)}</div>`+group(names,'b',scene.b)+group(heroes,'h',scene.h)+group(shots,'m',moves[k])+field('line','장면 자막',scene.line,32)+row(btn('idea','자막 아이디어'),btn('prev','이전 장면','',!k),cta(k<2?'next':'play',k<2?'다음 장면':'상영 시작')),`${k+1} / 3`)
 }
 render()
 return {input(key,v){if(key==='title'){title=v;return}scenes[k].line=v;$('.cr-screen text').textContent=v;$('.cr-screen text').setAttribute('font-size',Math.min(24,580/Math.max(v.length,1)))},click(a,i){
  if(a==='film')return saveFilm()
  if(a==='done')return end(100,'세 장면으로 이어진 단편 영화를 끝까지 상영했어요.')
  if(a==='edit'){stop();k=0;viewed=false;playing=false}
  if(a==='play'||(a==='next'&&playing)){
   if(a==='play'){cut=0;playing=true;screening()}
   else advance()
   if(!playing)return
   let first=true
   return loop(()=>{if(!first)advance();first=false},3300)
  }
  if(a==='next')k++
  if(a==='prev')k--
  if(a[0]==='b')scenes[k].b=i
  if(a[0]==='h')scenes[k].h=i
  if(a[0]==='m')moves[k]=i
  if(a==='idea'){scenes[k].line=ideas[k][cursors[k]];cursors[k]=(cursors[k]+1)%3}
  render()
 }}
}

function comic({progress,show,$,ctx,end}){
 let k=0,ink=4,width=5,review=false,stroke=null
 const camera=captureSession({ctx,show,$},()=>render())
 const strips=seq(6).map(()=>({text:'',lines:[],keyword:'',miss:false}))
 let amount=3,voting=false,votes=[],winner=''
 const clues=[
  ['잠긴 문을 열려면?','ㅇ ㅅ','작은 문 손잡이나 필통의 잠금 부분을 찍어 보세요.',['구슬','열쇠','조각'],1],
  ['시간을 거꾸로 돌린다면?','ㅅ ㄱ','숫자가 적힌 물건을 찍어 보세요.',['시계','우산','터널'],0],
  ['어두운 곳에서 길을 비춰 줘요.','ㄷ ㅂ','밝은 물건과 그림자가 함께 보이게 찍어 보세요.',['나무','구름','달빛'],2],
  ['낯선 곳에서 방향을 알려 줘요.','ㄴ ㅊ ㅂ','길이나 화살표가 보이도록 찍어 보세요.',['나침반','복숭아','빛깔'],0],
  ['시간을 건너 마음을 보내요.','ㅍ ㅈ','종이나 봉투를 화면에 담아 보세요.',['바람','편지','노트'],1],
  ['우리 이야기의 첫 독자예요.','ㅊ ㄱ','친구와 함께 만든 물건을 찍어 보세요.',['무대','마법','친구'],2]
 ]
 function mission(){
  const [hint,initials,photo,opts]=clues[k],s=strips[k]
  if(s.keyword)return tag('키워드 · '+s.keyword)+note('이 단어를 그림이나 대사의 소재로 써 보세요.')
  return `<details class="cr-mission" ${s.miss?'open':''}><summary>키워드 미션 · 퀴즈 또는 사진</summary>${note(hint+'  '+initials)}${group(opts,'q',-1)}${s.miss?note('다시 도전해 보세요. 초성과 뜻을 함께 살펴보세요.'):''}${note('사진 미션 · '+photo+' 촬영하면 키워드가 열려요. 물건은 직접 확인해 주세요.')}</details>`
 }
 function tally(){
  const result=seq(amount).map(i=>votes.filter(v=>i===v).length),best=Math.max(...result)
  winner=seq(amount).filter(i=>result[i]===best).map(i=>(i+1)+'컷').join(', ')
  return focus('최고의 장면 · '+winner)+note(result.map((v,i)=>`${i+1}컷 ${v}표`).join(' · '))
 }
 function ballot(){
  if(!voting)return row(btn('vote','관객 투표 시작'))
  if(voting==='ended')return tally()+row(btn('vote','다시 투표'))
  return tag(votes.length+'명 참여')+note('한 명씩 가장 마음에 든 장면을 눌러 주세요. 많은 표를 받은 컷이 최고의 장면이 됩니다.')+group(seq(amount).map(i=>(i+1)+'컷'),'v',-1)+row(btn('revert','마지막 표 취소','',!votes.length),btn('count','집계하기','',!votes.length))
 }
 const lead=i=>i===amount-1?'그래서 우리는…':['사물함을 열었더니…','그 순간 갑자기…','저 멀리 나타난 건…','길을 따라 걸어가니…','그때 도착한 건…'][i]
 const drawPath=({c,w,points})=>`<polyline points="${points}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
 const strip=(i,editing=false)=>{
  const s=strips[i];return svg(360,310,`<rect width="360" height="310" rx="10" fill="#fff"/>${s.photo?`<image href="${s.photo}" width="360" height="258" preserveAspectRatio="xMidYMid slice" opacity=".87"/>`:''}${s.lines.map(drawPath).join('')}<rect y="258" width="360" height="52" fill="#e8ebff"/>${caption(180,290,s.text||lead(i),Math.min(17,325/Math.max(1,s.text.length)),'#171631')}`,editing?'cr-draw':'')
 }
 const all=()=>{
  const cols=amount===4?2:3,w=cols*370+10,h=amount/cols*320+10
  return svg(w,h,`<rect width="${w}" height="${h}" fill="#151d36"/>${each(amount,i=>`<g transform="translate(${10+(i%cols)*370} ${10+Math.floor(i/cols)*320})">${strip(i).replace('<svg ','<svg width="360" height="310" ')}</g>`)}`)
 }
 function listen(){
  const pad=$('.cr-draw')
  const point=e=>{
   const r=pad.getBoundingClientRect(),x=Math.round((e.clientX-r.left)*360/r.width),y=Math.round((e.clientY-r.top)*310/r.height)
   return Math.min(360,Math.max(0,x))+','+Math.min(257,Math.max(0,y))
  }
  pad.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   const p=point(e)
   if(Number(p.split(',')[1])>=257)return
   pad.setPointerCapture(e.pointerId)
   stroke={c:ink===6?'#192036':palette[ink],w:width,points:p+' '+p}
   strips[k].lines.push(stroke)
   pad.querySelector('rect').insertAdjacentHTML('afterend',drawPath(stroke))
   const line=pad.querySelector('polyline');pad.querySelectorAll('rect')[1].before(line)
   $('[data-a="next"]').disabled=false;$('[data-a="undo"]').disabled=false
  }
  pad.onpointermove=e=>{if(!stroke||!e.isPrimary)return;stroke.points+=' '+point(e);pad.querySelector('polyline:last-of-type').setAttribute('points',stroke.points)}
  pad.onpointercancel=pad.onlostpointercapture=pad.onpointerup=()=>stroke=null
 }
 function render(){
  stroke=null
  progress(review?amount:k,amount)
  if(review)return show('우리의 '+amount+'컷 이야기','작품을 저장하고 최고의 장면을 골라 보세요. 편집하면 투표가 초기화돼요.',`<div class="cr-strips cr-count${amount}">${each(amount,i=>'<div>'+strip(i)+tag((i+1)+'컷')+'</div>')}</div>`+ballot()+row(btn('edit','다시 편집'),btn('save','만화 저장'),cta('done','발행 완료')))
  const s=strips[k]
  show(lead(k),'화면에 직접 그린 뒤 다음 사람에게 넘겨요. 사진 위에 그릴 때는 한 획 취소로 지워요.',split(
   '<div>'+strip(k,true)+photoControls('이 컷 배경 촬영',!!s.photo)+'</div>',
   (k===0?group(['3컷','4컷','6컷'],'n',[3,4,6].indexOf(amount)):'')+mission()+swatches(ink,`<button aria-label="검정" data-a="c6" type="button" style="--ink:#192036" class="${ink===6?'is-cr-on':''}"></button>`)+group(['가는 펜','붓','굵은 붓'],'w',[2,5,12].indexOf(width))+field('words','대사',s.text,22,lead(k))+row(btn('undo','한 획 취소','',!s.lines.length),btn('prev','이전 컷','',k===0),cta('next',k===amount-1?'모아 보기':'다음 컷',!s.lines.length))
  ),(k+1)+' / '+amount)
  listen()
 }
 ink=6;render()
 return {input(key,v){strips[k].text=v;const text=$('.cr-draw text');text.textContent=v||lead(k);text.setAttribute('font-size',Math.min(17,325/Math.max(1,v.length)))},click(a,i){
  if(camera.route(a))return
  if(a==='lens')return camera.photo('웹툰 배경 촬영',canvas=>{strips[k].keyword=clues[k][3][clues[k][4]];strips[k].photo=canvas.toDataURL('image/jpeg',.86)},720,516,'environment')
  if(a==='unphoto')strips[k].photo=''
  if(/^n[012]$/.test(a))amount=[3,4,6][i]
  if(a[0]==='q'){if(i===clues[k][4]){strips[k].keyword=clues[k][3][i];ctx.sound('hit')}else strips[k].miss=true}
  if(a==='vote'){voting=true;votes=[];winner=''}
  if(/^v[0-5]$/.test(a)){votes.push(i);ctx.sound('tap')}
  if(a==='revert')votes.pop()
  if(a==='count')voting='ended'
  if(a==='done')return end(100,amount+'컷 웹툰 완성 · 함께 그린 '+strips.slice(0,amount).reduce((n,s)=>n+s.lines.length,0)+'개의 선'+(winner?' · 최고의 장면 '+winner:''))
  if(a==='save')return save(amount+'컷웹툰.svg',all())
  if(a==='next'){if(k===amount-1)review=true;else k++}
  if(a==='prev')k--
  if(a==='undo')strips[k].lines.pop()
  if(a==='edit'){k=0;review=false;voting=false;votes=[];winner=''}
  if(/^c[0-6]$/.test(a))ink=i
  if(/^w\d/.test(a))width=[2,5,12][i]
  render()
 }}
}

function awards({progress,show,$,ping,end}){
 let recipient='',reason='',award=0,opened=false,special=''
 const awardName=()=>special.trim()||names[award]
 const names=['함께 빛난 상','든든한 지원군 상','분위기 메이커 상','발견의 달인 상']
 const certificate=()=>{
  const color=['#8b69fe','#197baf','#c65283','#ad6f29'][award]
  return svg(620,444,`<defs>${grad('#0e1939',color)}${grad('#ffefb1','#f3a636','gold')}</defs><rect width="620" height="444" fill="url(#sky)" rx="16"/>${sparks(620,430,42)}<rect x="16" y="16" width="588" height="412" rx="8" fill="none" stroke="url(#gold)" stroke-width="3"/><rect x="23" y="23" width="574" height="398" rx="6" fill="none" stroke="#fde797"/><g transform="translate(310 83)" fill="url(#gold)"><path d="M-20 14L-34 58L-15 53L-4 66L4 19L21 65L27 50L43 56L25 12Z" fill="#ec7c62"/><circle r="37"/><circle r="30" fill="${color}"/><path d="M0 -25L7 -8L25 -7L12 5L15 21L0 13L-15 21L-12 5L-25 -7L-7 -8Z"/></g>${caption(310,191,awardName(),Math.min(37,540/awardName().length),'#ffeab0')}${caption(310,252,recipient.trim()||'오늘의 주인공',44)}<path d="M142 278H478" stroke="#fce9b8"/>${caption(310,321,reason.trim()||'함께해 줘서 고마워요.',Math.min(22,535/Math.max(1,reason.length)))}${caption(310,388,'T E A M   O R B I T   •   A W A R D S',15,'#ffeab0')}`,'cr-cert')
 }
 const valid=()=>recipient.trim()&&reason.trim()
 const reportForm=()=>progress(Number(!!recipient.trim())+Number(!!reason.trim())+Number(opened),3)
 function render(){
  reportForm()
  if(opened)return show('수상을 축하합니다!','다 같이 큰 박수로 축하해 주세요.',`<div class="cr-carpet"><div class="cr-shine">${each(36,i=>`<i style="--lag:-${i*.19}s;left:${(31.6*i)%100}%;--ink:${palette[i%6]}"></i>`)}</div><div class="cr-award">${certificate()}</div></div>`+row(btn('edit','다시 편집'),btn('save','상장 저장'),cta('done','시상 완료')))
  show('오늘의 주인공은?','상 이름을 고르고, 고마웠던 순간을 한 문장으로 남겨 보세요.',split(
   '<div class="cr-certview">'+certificate()+'</div>',group(names,'g',special?-1:award)+field('special','직접 만든 상 이름 · 선택',special,18,'예) 끝까지 함께한 상')+field('recipient','받는 사람의 별명',recipient,10,'예) 햇살')+field('reason','전하고 싶은 말',reason,32,'예) 일이 늦어져도 끝까지 도와줘서 고마워!')+row(cta('open','상장 공개',!valid()))
  ))
 }
 render()
 return {input(k,v){if(k==='recipient')recipient=v;else if(k==='special'){special=v;$('.cr-picks').querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(!special&&i===award));b.classList.toggle('is-cr-on',!special&&i===award)})}else reason=v;reportForm();$('.cr-certview').innerHTML=certificate();$('[data-a="open"]').disabled=!valid()},click(a,i){
  if(a==='save')return save('우리팀상장.svg',certificate())
  if(a==='done')return end(100,awardName()+' 시상을 마쳤어요. 축하합니다!')
  if(a==='open'){opened=true;[330,415,494,664].forEach(f=>ping(f,.65))}
  if(a==='edit')opened=false
  if(a[0]==='g'){award=i;special=''}
  render()
 }}
}


function translate({progress,show,end,ctx,$}){
 const cases=[
  ['자료를 보내 주기로 한 날','너는 왜 항상 약속을 안 지켜?',[
   ['어제까지 받기로 한 자료가 아직 안 왔어.','네가 이번에도 게으름을 피웠어.'],
   ['내가 무시당하는 것 같아.','발표를 준비할 시간이 줄어 걱정돼.'],
   ['다음부터는 그러지 마.','오늘 5시까지 초안을 보내 줄 수 있을까?']
  ],[0,1,1]],
  ['모둠 회의 시간','넌 네 생각만 중요하지?',[
   ['너는 내 의견을 싫어하잖아.','내가 말하는 동안 두 번 다른 이야기가 나왔어.'],
   ['내 생각을 다 전하지 못해 아쉬워.','너 때문에 회의가 엉망이야.'],
   ['내가 1분 동안 먼저 마저 이야기해도 될까?','이제 좀 조용히 해 줄래?']
  ],[1,0,0]],
  ['행사 준비를 마친 뒤','너만 편하려는 거야?',[
   ['정리할 상자가 세 개 남았는데 내가 혼자 있어.','넌 항상 일하기 싫으면 사라져.'],
   ['내 힘만으로 끝내기 힘들어 막막해.','네가 책임감이 없다는 생각이 들어.'],
   ['알아서 좀 해.','한 상자를 같이 옮겨 줄 수 있을까?']
  ],[0,0,1]]
 ]
 const parts=['관찰','감정','부탁'],tips=['상대의 의도를 짐작하는 대신 눈으로 본 일을 짚어요.','지금 내가 어떤 마음인지 말해요.','언제 무엇을 해 줄지 상대가 선택할 수 있게 물어요.']
 let k=0,step=0,picks=[],score=0,custom=''
 function coach(){
  if(!custom.trim())return note('선택 활동 · 내가 실제로 할 말을 써 보면 시간, 감정, 부탁 표현을 찾아 줘요.')
  const checks=[
   [/[0-9]|한 번|두 번|아까|어제|오늘|내일|방금|아침|마감|이번|지금/,'언제 일어났는지, 몇 번이었는지 적어 볼까요?','시간이나 횟수 표현을 찾았어요.'],
   [/슬프|슬퍼|걱정|초조|두렵|기뻐|속상|답답|무서|아쉽|아쉬|막막|불편|서운|힘들|곤란|고마|어려|불안|당황|긴장/,'내가 어떤 기분이었는지 적어 볼까요?','마음을 나타내는 단어를 찾았어요.'],
   [/줄래|줄 수|해 줄|해줄|해도|해 보|할까|될까|어때|줄까요|괜찮|부탁/,'함께 할 행동을 물어보는 문장을 써 볼까요?','부탁이나 제안으로 보이는 표현이 있어요.']
  ]
  return note('정해진 단어로만 확인해요. 문맥에 맞는지 짝과 함께 읽어 보세요.')+checks.map(([pattern,miss,hit])=>pattern.test(custom)?'<p class="cr-good">'+hit+'</p>':'<p class="cr-warn">'+miss+'</p>').join('')+(/맨날|늘 그래|항상|너 때문에|너는 왜/.test(custom)?note('상대를 단정하는 부분을 관찰한 사실로 바꿔 보세요.'):'')
 }
 function render(){
  const [place,base,opts,correct]=cases[k]
  const review=step===3
  if(review)progress(score+picks.filter((v,i)=>v===correct[i]).length,9)
  const lines=picks.map((v,i)=>`<div class="cr-chat ${review?(v===correct[i]?'cr-good':'cr-warn'):''}"><strong>${parts[i]}</strong> ${opts[i][v]}</div>`).join('')
  show(place,review?'선택한 문장과 추천 표현을 비교해 보세요.':parts[step]+' 표현을 골라 보세요.',split(
   `<div class="cr-bubble">“${base}”</div>${lines||note('상황을 설명하는 문장부터 만들어 볼까요?')}`+(review?field('practice','내 말로 다시 쓰기',custom,120,'예) 오늘 회의가 늦어져서 걱정돼. 같이 정리할까?')+'<div class="cr-coach" aria-live="polite">'+coach()+'</div>':''),
   review?deck(...tips.map((tip,i)=>note((correct[i]===picks[i]?'잘했어요 · ':'추천 · ')+tip)+'<b>'+opts[i][correct[i]]+'</b>'))+row(cta('next',k===2?'마무리':'다음 상황')):
   tag(parts[step]) + group(opts[step],'p',-1,'cr-vertical')+row(btn('back','한 단계 전','',!step))
  ),(k+1)+' / 3')
 }
 render()
 return {input(key,v){custom=v;$('.cr-coach').innerHTML=coach()},click(a,i){
  if(a==='back'){picks.pop();step--}
  if(a[0]==='p'){picks.push(i);step++;if(step===3)ctx.sound('hit')}
  if(a==='next'){
   score+=picks.filter((v,j)=>v===cases[k][3][j]).length
   if(++k===3)return end(score/9*100,`세 가지 대화에서 협력 표현 ${score}개를 찾았어요. 전체 9개`)
   picks=[];step=0;custom=''
  }
  render()
 }}
}

function promptLab({progress,show,$,end,ctx,card}){
 const briefs=[
  ['독서 모임 초대','신입생에게 보낼 공지예요. 5월 3일 오후 4시 도서관에서 열리고, 3줄 이내로 작성해야 해요.',[
   ['독서 모임 공지를 작성해 줘.','기막힌 글을 하나 써 줘.'],
   ['누구나 읽어. 모임은 다음에 열려.','대상은 신입생이고 5월 3일 오후 4시 도서관에서 모여.'],
   ['세 줄 이내로 다정하게 써 줘.','알아서 다 넣어 줘.'],
   ['빈 정보는 네가 채워 줘.','주어진 정보만 쓰고 날짜와 장소를 다시 확인해 줘.']
  ],[0,1,0,1]],
  ['축제 부스 회의','두 명이 5만 원 안에서 운영할 재활용 체험 부스 후보 3개와 각각의 비용을 비교해야 해요.',[
   ['축제 준비를 부탁해.','재활용 체험 부스 아이디어 세 가지를 제안해 줘.'],
   ['운영자는 두 명, 총예산은 5만 원이야.','좋은 아이디어면 비용은 괜찮아.'],
   ['아이디어마다 슬로건을 길게 써 줘.','부스명, 운영 방법, 비용을 표로 비교해 줘.'],
   ['추정 가격을 표시하고 예산을 넘는지 점검해 줘.','모르는 가격도 확정된 가격으로 표시해 줘.']
  ],[1,0,1,0]]
 ]
 let medium=0
 const visuals=[
  ['도서관 포스터','신입생용 독서 모임 포스터를 만들 거예요. 세로 비율에 제목을 넣을 빈 공간이 필요해요. 사진 대신 따뜻한 수채화 느낌으로 그려야 해요.',[
    ['신입생 독서 모임용 포스터 그림을 만들어 줘.','신입생에 관한 글을 써 줘.'],
    ['어두운 경기장을 사실적으로 보여 줘.','책을 나누는 따뜻한 분위기를 수채화로 표현해 줘.'],
    ['세로 4 대 5에 위쪽은 제목을 넣을 공간으로 남겨 줘.','정사각형 가득 책을 꽉 채워 줘.'],
    ['제목과 학교 로고는 임의로 넣어 줘.','그림에 글자나 로고가 없는지 확인해 줘.']
  ],[0,1,0,1]],
  ['재활용 부스 아이콘','나뭇잎과 유리병이 결합된 팀 아이콘이 필요해요. 초록과 흰색 두 색으로만 그린 정사각형 그림이어야 해요.',[
    ['쓰레기통 사진을 찍어 줘.','재활용 부스를 대표할 아이콘을 그려 줘.'],
    ['나뭇잎과 유리병을 한 모양으로 만들어 줘.','나뭇잎을 여러 개 그려 줘.'],
    ['세로로 긴 형태로 알록달록하게 꾸며 줘.','정사각형에 초록과 흰색만 사용해 줘.'],
    ['작게 줄여도 병과 잎이 모두 보이는지 확인해 줘.','작은 글씨로 부스를 소개해 줘.']
  ],[1,0,1,0]]
 ]
 const tasks=()=>medium?visuals:briefs
 const labels=['목적','맥락','출력 형식','검증']
 card.classList.add('cr-prompt')
 let k=0,selected=[0,0,0,0].map(()=>-1),review=false,total=0
 const text=()=>selected.map((v,i)=>tasks()[k][2][i][v]).filter(Boolean).join(' ')
 function render(){
  const [title,req,opts,correct]=tasks()[k]
  const count=selected.filter((v,i)=>v===correct[i]).length
  if(review)progress(total+count,8)
  show(title,review?'요구 조건과 일치하는지 정해진 기준으로 확인했어요.':'각 항목에서 의뢰 내용에 맞는 문장을 하나씩 고르세요.',split(
   (k===0&&!review?group(['문서 작성','이미지 제작'],'m',medium):'')+focus(req)+tag('내가 만든 요청문')+note(esc(text())||'고른 문장이 여기에 이어져요.')+
   (review?focus('조건 '+count+' / 4 충족')+row(btn('copy','요청문 파일 저장'),cta('next',k?'결과 보기':'다음 의뢰')):row(cta('inspect','조건 대조하기',selected.includes(-1)))),
   deck(...opts.map((pair,i)=>`<div><b>${labels[i]}</b>${review?'<p class="'+(selected[i]===correct[i]?'cr-good':'cr-warn')+'">'+(selected[i]===correct[i]?'일치 · ':'수정 제안 · ')+pair[correct[i]]+'</p>':group(pair,'p'+(i+1),selected[i],'cr-vertical cr-flat')}</div>`))
  ),(k+1)+' / 2')
 }
 render()
 return {click(a){
  if(a[0]==='m'&&Number(a[1])!==medium){medium=Number(a[1]);selected=selected.map(()=>-1)}
  if(a[0]==='p')selected[Number(a[1])-1]=Number(a[2])
  if(a==='copy')return save('요청문.txt',text(),'text/plain;charset=utf-8')
  if(a==='inspect'){review=true;ctx.root.scrollTop=0;ctx.sound('hit')}
  if(a==='next'){
   total+=selected.filter((v,i)=>v===tasks()[k][3][i]).length
   if(++k===2)return end(total/8*100,`두 요청문에 필요한 8가지 조건 중 ${total}가지를 충족했어요.`)
   selected=selected.map(()=>-1);review=false
  }
  render()
 }}
}

function detect({progress,show,end,ctx,$}){
 const examples=[
  ['체험실 일정','3교시는 10시 20분에 시작합니다. 사진 촬영 15분, 작품 소개 20분, 정리 10분 순서로 진행합니다.',['사진 촬영은 10시 35분까지예요.','작품 소개는 10시 55분에 끝나요.','정리까지 마치면 11시 15분이에요.'],2,'총 45분이므로 10시 20분부터 11시 5분까지예요.'],
  ['간식 주문','주스 8개를 개당 1,500원에, 쿠키 10개를 개당 800원에 샀어요. 사용 가능한 돈은 22,000원이에요.',['간식을 모두 사고 3,000원이 남아요.','쿠키 값은 총 8,000원이에요.','주스를 사는 데 12,000원을 썼어요.'],0,'주스와 쿠키 합계가 20,000원이니 2,000원이 남아요.'],
  ['포스터 출품','한 팀은 2~4명입니다. 한 팀당 한 작품만 출품할 수 있으며 제출은 온라인으로만 받습니다.',['둘이서 한 팀으로 나갈 수 있어요.','작품을 교무실에 직접 제출해도 돼요.','한 팀이 두 작품을 내면 안 돼요.'],1,'제출 방법이 온라인으로 제한돼 있어요.'],
  ['도서관 통계','지난달 대출은 소설 60권, 과학 50권이었어요. 이번 달에는 소설 70권, 과학 55권을 빌렸어요.',['이달 두 분야 대출 합계는 125권이에요.','소설 대출은 전달보다 10권 늘었어요.','과학 대출은 전달보다 5% 늘었어요.'],2,'과학 대출은 5권 늘었어요. 증가율은 5 ÷ 50 × 100 = 10%예요.']
 ]
 let k=0,selected=-1,points=0,logo=false,motif=0,shade=3,title=ctx.team
 const symbols=[
  '<path d="M0 -72L19 -23L75 -15L34 20L48 72L0 42L-48 72L-34 20L-75 -15L-19 -23Z"/>',
  '<path d="M-67 61L-22 -52L-2 -18L21 -67L76 61H34L18 17L0 49L-22 18L-32 61Z"/>',
  '<path fill-rule="evenodd" d="M0 -69A69 69 0 1 0 .01 -69 M0 -31A31 31 0 1 0 .01 -31"/><ellipse rx="101" ry="27" transform="rotate(-30)" stroke="currentColor" stroke-width="9" fill="none"/>'
 ]
 function badge(){
  return svg(400,340,`<defs>${grad('#1f2346','#0b1026')}${grad('#fff',palette[shade],'gem')}</defs><rect width="400" height="340" fill="url(#sky)" rx="20"/>${sparks(400,320,18)}<g transform="translate(200 135)" color="${palette[shade]}" fill="url(#gem)"><circle r="104" fill="none" stroke="currentColor" stroke-dasharray="2 9" stroke-width="5"/>${symbols[motif]}</g>${caption(200,290,title.trim()||ctx.team,Math.min(32,344/Math.max((title.trim()||ctx.team).length,1)))}${caption(200,320,'F A C T   C H E C K   T E A M',13,palette[shade])}`)
 }
 function render(){
  if(logo)return show('탐정단 로고 만들기','팀의 강점을 상징하는 모양과 색을 고르세요. 로고를 저장해 보고 어떤 뜻인지 설명해 보세요.',split('<div class="cr-badge">'+badge()+'</div>',field('name','탐정단 이름',title,14)+group(['별','산','궤도'],'m',motif)+swatches(shade)+row(btn('save','로고 저장'),cta('return','수사로 돌아가기'))))
  const [caseTitle,source,items,correct,tips]=examples[k]
  show(caseTitle,'모의 AI 답변에서 원본과 맞지 않는 문장 하나를 선택하세요.',split(
   '<div class="cr-source">'+tag('원본 자료')+focus(source)+'</div>'+row(btn('logo','탐정단 로고 만들기'))+note(['한 명은 시작 시각을 읽고, 다른 한 명은 소요 시간을 더하세요.','팀원이 품목별 비용을 각각 구하고 합쳐 보세요.','참가 자격과 제출 규칙을 나눠 읽어 보세요.','증가량과 증가율을 나눠 계산해 보세요.'][k]),
   tag('모의 답변')+(selected<0?group(items,'p',-1,'cr-vertical'):deck(...items.map((v,i)=>`<p class="${i===correct?'cr-warn':'cr-note'}">${i===selected?'내 선택 · ':''}${v}</p>`))+
   focus((selected===correct?'찾았어요! ':'다시 확인해요. ')+tips)+row(cta('next',k===3?'수사 종료':'다음 자료')))
  ),(k+1)+' / 4')
 }
 render()
 return {input(key,v){title=v;$('.cr-badge').innerHTML=badge()},click(a,i){
  if(a==='logo')logo=true
  if(a==='return')logo=false
  if(a==='save')return save('탐정단로고.svg',badge())
  if(a[0]==='m')motif=i
  if(a[0]==='c')shade=i
  if(a[0]==='p'){selected=i;const ok=i===examples[k][3];if(ok)points++;progress(points,4);ctx.sound(ok?'hit':'lose')}
  if(a==='next'){selected=-1;if(++k===4)return end(points*25,'4개 자료에서 잘못된 정보 '+points+'개를 찾아냈어요.')}
  render()
 }}
}

function bingo({progress,show,end,ctx}){
 const groups=[
  ['매운 음식','추리 영화','아침 산책','놀이공원','노래방','비 오는 날','고양이','단체 여행','보드게임'],
  ['종이책','영상 편집','하늘 사진','악기 연주','일기 쓰기','방 꾸미기','라이브 공연','웹툰','댄스 챌린지'],
  ['농구','딸기 우유','피자','자전거','초콜릿','산책','수영','떡볶이','공원 피크닉']
 ]
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
 let first=[],picks=[],phase=0,topic=0,topicIndex=0
 const hits=()=>picks.filter(i=>first.includes(i))
 const wins=()=>lines.filter(line=>line.every(i=>hits().includes(i)))
 const points=()=>50+hits().length*7+Math.min(15,wins().length*10)
 function render(){
  if(phase===1)return show('짝에게 화면을 넘겨주세요','선택한 칸은 가려졌어요.',focus('두 번째 참가자만 화면을 봐 주세요.')+row(cta('reveal','준비됐어요')))
  const final=phase===3,shared=hits()
  show(final?'우리의 취향 지도':phase===0?'첫 번째 사람의 취향':'두 번째 사람의 취향',final?'둘 다 선택한 칸은 하늘색, 빙고가 된 칸은 금색이에요.':'아홉 칸 중 더 좋아하는 다섯 칸을 골라요.',
   (phase===0?group(['일상','취미','간식과 운동'],'g',topic):'')+
   `<div class="cr-nine">${groups[topic].map((label,i)=>btn('p'+i,label,final?wins().some(line=>line.includes(i))?'cr-gold':shared.includes(i)?'is-cr-on':'':picks.includes(i)?'is-cr-on':'',final)).join('')}</div>`+
   (final?focus('공통 취향 '+shared.length+'개 · 빙고 '+wins().length+'줄<br>“'+groups[topic][shared[topicIndex]]+'”에 관한 최근 기억을 한 가지씩 들려주세요.')+(shared.length>1?row(btn('swap','다른 공통점 이야기하기')):''):note(picks.length+' / 5개 선택 · 다시 누르면 선택이 취소돼요.'))+
   row(cta('next',final?'대화 완료':phase===0?'선택 숨기기':'공통 취향 공개',picks.length!==5))
  )
 }
 render()
 return {click(a,i){
  if(a[0]==='g'&&topic!==i){topic=i;picks=[]}
  if(a[0]==='p'){if(picks.includes(i))picks=picks.filter(v=>v!==i);else if(picks.length<5)picks.push(i)}
  if(a==='swap')topicIndex=(topicIndex+1)%hits().length
  if(a==='reveal')phase=2
  if(a==='next'){
   if(phase===3)return end(points(),hits().length+'개의 공통 취향과 빙고 '+wins().length+'줄을 찾았어요.')
   if(phase===0){first=[...picks];picks=[];phase=1;progress(1,2,50)}else{phase=3;progress(points(),100);ctx.sound('hit')}
  }
  render()
 }}
}

function empathy({progress,show,end}){
 const scenes=[
  ['준비한 발표가 뜻대로 되지 않았어요.',['조용히 옆에 있어 주기','같이 개선할 점 찾아보기','맛있는 간식 사 주기'],'속상할 때 먼저 듣고 싶은 말이 있나요?'],
  ['오랫동안 준비한 일에 드디어 성공했어요.',['모두 앞에서 축하하기','따로 보내는 축하 메시지','작은 선물 건네기'],'가장 기억에 남은 축하는 어떤 거였나요?'],
  ['팀 행사 준비로 바쁜 오후예요.',['역할 하나를 대신 맡아 주기','지금 필요한 일을 물어보기','잠깐 쉴 시간을 만들어 주기'],'도움이 필요할 때 보통 어떤 신호를 보내나요?']
 ]
 const generation=[
  ['다른 세대의 동료에게 처음으로 연락을 드려요.',['먼저 전화하기','짧은 문자 보내기','직접 만나 인사하기'],'처음 쓰던 연락 수단은 무엇이었나요? 지금 가장 편한 방식과 비교해 보세요.'],
  ['세대가 다른 팀원들과 여행 사진을 함께 모아요.',['인화해서 앨범 만들기','공유 폴더에 담기','사진을 묶어 영상 만들기'],'가장 오래 간직한 사진과 보관 방법을 이야기해 보세요.'],
  ['추억의 노래를 함께 들어요.',['가족이 즐겨 듣던 노래','학교 축제에서 불렀던 곡','처음 직접 골랐던 노래'],'처음 음악을 들은 기기는 무엇이었나요? 한 곡씩 추천해 보세요.']
 ]
 let k=0,phase=0,pred=-1,answer=-1,match=0,theme=0
 function render(){
  const [q,opts,talk]=(theme?generation:scenes)[k]
  show(['상대의 마음 예측하기','화면을 넘겨주세요','내가 고른 답은?','둘의 생각 비교하기'][phase],['첫 번째 사람이 상대의 선택을 예상해요.','아직 선택을 이야기하지 마세요.','두 번째 사람이 자신의 생각을 골라요.','둘의 생각이 다르더라도 서로 이유를 들어 봐요.'][phase],
   (k===0&&!phase?group(['마음 전하기','세대 공감'],'g',theme):'')+focus(q)+(phase===1?row(cta('pass','두 번째 사람 준비 완료')):phase===3?split('<div class="cr-bubble">예측 · '+opts[pred]+'</div><div class="cr-chat">선택 · '+opts[answer]+'</div>',tag(pred===answer?'통했어요!':'새로운 발견')+focus(talk)+row(cta('next',k===2?'대화 완료':'다음 상황'))):group(opts,'p',-1,'cr-vertical')),
   (k+1)+' / 3')
 }
 render()
 return {click(a,i){
  if(a[0]==='p'){if(!phase){pred=i;phase=1}else{answer=i;match+=Number(answer===pred);phase=3;progress(k+1,3)}}
  if(a[0]==='g')theme=i
  if(a==='pass')phase=2
  if(a==='next'){phase=0;if(++k===3)return end(100,'세 상황 중 '+match+'번 마음이 통했어요. 서로의 차이도 기억해 주세요.')}
  render()
 }}
}


function radio({progress,show,$,loop,ping,stop,end}){
 const messages=[
  ['달빛','처음으로 진행을 맡았어요. 떨리는 마음을 어떻게 다스릴까요?','긴장되는 건 그만큼 열심히 준비했다는 뜻이에요.'],
  ['단추','늘 말없이 준비물을 챙겨 주는 친구에게 고맙다고 전하고 싶어요.','그 마음을 직접 들으면 친구도 오래 기억할 거예요.'],
  ['소나기','모둠에서 의견이 서로 달라 자꾸 회의가 길어져요. 좋은 방법이 있을까요?','먼저 모두가 동의하는 한 가지부터 찾아보면 어때요?']
 ]
 messages.push(['직접 쓰기','',''])
 let listener='',quiz=-1
 const question=[['라디오 진행자를 뜻하는 두 글자는?','DJ'],['일주일을 분으로 바꾸면 몇 분일까요?','10,080분'],['한 음에서 같은 이름의 다음 높은 음까지를 뭐라고 할까요?','한 옥타브'],['오전 11시 45분에 30분짜리 방송을 시작하면 끝나는 시각은?','낮 12시 15분']]
 const aliasName=()=>k===3?listener.trim()||'익명':messages[k][0]
 const ready=()=>!!(answer.trim()&&messages[k][1].trim())
 const themes=['밤 산책','별빛 파티','무음']
 const song=[[196,294,392,330,220,330,440,494,165,247,330,392,196,294,247,220],[330,392,494,588,440,0,392,294,330,392,494,660,588,494,440,392]]
 let k=0,music=0,answer=messages[0][2],mode=0,pos=0,fx=new Set()
 function tune(){
  stop()
  if(mode!==1||music===2)return
  loop(()=>{
   const f=song[music][pos]
   if(f)ping(f,music ? .22 : .46,'sine',.055)
   if(pos%4===0)ping([98,110,82,98][pos/4],.7,'triangle',.09)
   pos=(pos+1)%16
  },music?180:312)
 }
 const equalizer=()=>`<div class="cr-eq ${mode===1?'cr-air':''}">${each(36,i=>`<i style="--lag:-${i*0.153}s;--h:${20+Math.round(Math.abs(Math.sin(i*2.56))*70)}%"></i>`)}</div>`
 function render(){
  progress(mode===2?3:mode===1?1+Number(fx.size>0):0,3)
  const alias=aliasName(),story=messages[k][1]
  const mixer=equalizer()+tag(mode===0?'방송 준비':mode===1?'ON AIR':'방송 종료')+'<div class="cr-sender">'+note('오늘의 사연 · '+esc(alias))+focus(esc(story)||'사연을 적어 주세요.')+'</div>'+(mode===1?row(btn('quiz',quiz===-1?'청취자 퀴즈 열기':quiz===0?'정답 공개':'퀴즈 닫기'))+(quiz===-1?'':focus(question[k][0]+(quiz===1?'<br>'+question[k][1]:''))):'')
  if(mode===2)return show('방송을 마쳤어요','오늘 전한 답장을 기억해 주세요.',split(mixer,focus(esc(answer))+row(btn('save','대본 저장'),cta('done','진행 완료'))))
  show(mode===1?'지금부터 생방송!':'자정의 라디오',mode===1?'사연과 답장을 소리 내어 읽고 효과음을 하나 이상 넣어 주세요.':'사연을 고르고 답장을 다듬으세요. 마이크 녹음이나 실제 송출 없이 진행하는 역할극이에요.',split(
   mixer,mode===0?group(messages.map(m=>m[0]),'s',k)+(k===3?field('listener','청취자 별명',listener,12,'익명')+field('story','오늘의 사연',story,110,'다른 사람의 개인정보는 적지 마세요.'):'')+field('reply','나의 답장',answer,64)+group(themes,'g',music)+row(cta('air','방송 시작',!ready())):
   tag('DJ의 답장')+focus(esc(answer))+group(themes,'g',music)+note('효과음')+group(['반짝','정답','깜짝'],'f',[...fx])+row(cta('off','마무리 인사 완료',!fx.size))
  ))
 }
 render()
 return {input(key,v){
  if(key==='story')messages[3][1]=v
  else if(key==='listener')listener=v
  else {answer=v;if(k===3)messages[3][2]=v}
  $('.cr-sender').innerHTML=note('오늘의 사연 · '+esc(aliasName()))+focus(esc(messages[k][1])||'사연을 적어 주세요.')
  $('[data-a="air"]').disabled=!ready()
 },click(a,i){
  if(a==='quiz')quiz=quiz===1?-1:quiz+1
  if(a==='done')return end(100,aliasName()+' 님의 사연과 '+fx.size+'가지 효과음으로 방송을 완성했어요.')
  if(a==='save')return save('라디오대본.txt',aliasName()+' 님의 사연\n'+messages[k][1]+'\n\nDJ의 답장\n'+answer,'text/plain;charset=utf-8')
  if(/^s\d/.test(a)&&k!==i){k=i;answer=messages[k][2]}
  if(a[0]==='g'){music=i;pos=0;tune()}
  if(a==='air'){mode=1;tune()}
  if(a==='off'){mode=2;stop()}
  if(a[0]==='f'){
   fx.add(i)
   ;[[660,988,1319],[392,494,587,784],[147,165,247]][i].forEach((f,j)=>ping(f,.3+j*.15,'triangle',.14))
  }
  render()
 }}
}
function duet({progress,show,loop,stop,ping,end,$,ctx}){
 let reactions=[],useClap=false,guess=['',''],revealed=false
 const mic=captureSession({ctx,show,$},()=>render())
 const cheerCard=()=>`<div class="cr-cheer">${tag('선택 활동')}${note('관객이 두 가수에게 차례로 박수를 보내요. 마이크로 3초씩 소리 크기만 비교하며 녹음이나 전송은 하지 않아요. 주변 소음의 영향을 받을 수 있어요.')}${reactions.map((v,i)=>`<p>${masks[i]} · ${v}점</p>`).join('')}${reactions.length<2?row(btn('clap','마이크로 '+masks[reactions.length]+' 응원 측정')):reactions[0]===reactions[1]?note('동점이에요. 직접 투표로 결정해 주세요.'):row(cta('clapwin','박수 점수로 우승 결정'))}</div>`

 const verse=[['오늘 밤 별을 따라','우리의 노랠 찾아','작은 마음을 모아','더 높이 날아올라'],['저 멀리 바다 너머','기다린 아침이 와','손뼉을 마주치고','우리의 길을 열어']]
 const masks=['달빛 여우','새벽 부엉이'],counts=[1,3,5,7,9]
 let mode=0,max=1,votes=[0,0],turn=0,t=0,active=false
 const face=i=>{
  const [a,b,c]=themes[i]
  const shape=i?'M-115 -72Q-55 -60 0 -37Q55 -60 115 -72L99 9Q70 59 0 72Q-70 59 -99 9Z':'M-110 -95L-44 -57L0 -66L44 -57L110 -95L91 16L0 83L-91 16Z'
  return svg(300,226,`<defs>${grad(a,b,'mask'+i)}</defs><rect width="300" height="226" fill="url(#mask${i})" rx="20"/>${sparks(300,220,25)}<g transform="translate(150 114)"><path d="${shape}" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M0 -37L70 -37L90 12L0 72Z" fill="${a}" opacity=".18"/>${each(2,j=>`<g transform="scale(${j?-1:1} 1)">${i?`<circle cx="49" cy="-5" r="38" fill="#fff9f0"/><circle cx="49" cy="-5" r="23" fill="${a}"/><circle cx="43" cy="-12" r="7" fill="#fff"/>`:`<path d="M8 1Q44 31 93 -35Q34 -30 8 1" fill="${a}"/><path d="M65 -54L99 -78L89 -54Z" fill="${b}"/>`}</g>`)}<path d="M-18 33H18L0 ${i?69:56}Z" fill="${a}"/></g>`)
 }
 const cards=()=>`<div class="cr-duet">${each(2,i=>`<section>${face(i)}${mode===3?cta('v'+i,masks[i]+' 선택'):tag(masks[i]+(mode===5?' · '+votes[i]+(useClap?'점':'표'):''))}</section>`)}</div>`
 const winner=()=>masks[votes.indexOf(Math.max(...votes))]
 function render(){
  if(mode===5)progress(1)
  else if(mode>=3)progress(2+(turn/counts[max]),3)
  else if(mode===2)progress(1,3)
  if(mode===0)return show('두 가수와 심사단','가수는 가면 이름을 하나씩 맡아요. 관객 앞에서 각자 부를 즉석 멜로디를 준비하세요.',cards()+note('심사할 관객 수')+group(counts.map(n=>n+'명'),'g',max)+row(cta('start','공연 시작')))
  if(mode===1||mode===2)return show(masks[mode-1]+'의 무대','한 줄에 네 박씩, 자유롭게 멜로디를 붙여 불러 주세요. 화면을 보면서 함께 박수를 쳐도 좋아요.',split(face(mode-1),`<div class="cr-verse">${verse[mode-1].map(s=>'<p>'+s+'</p>').join('')}</div>`+row(btn('beat',active?'반주 정지':'반주 재생'),cta('next',mode===1?'다음 가수':'관객 투표'))))
  if(mode===3)return show('심사단 '+(turn+1)+'번','더 인상 깊었던 가면을 선택하세요. 한 표를 누르면 바로 저장돼요.',cards()+(turn===0?cheerCard():''),(turn+1)+' / '+counts[max])
  if(mode===4)return show('한 표를 받았어요','선택 내용은 가려져 있어요.',focus('다음 심사자에게 기기를 건네주세요.')+row(cta('ready','다음 심사자 준비 완료')))
  const mystery=revealed?
    focus('달빛 여우는 '+esc(guess[0]||'누구')+'? 새벽 부엉이는 '+esc(guess[1]||'누구')+'?<br>두 가수는 이제 정체를 밝히고, 관객은 예상과 비교해 보세요!'):
    field('a0','달빛 여우로 추측한 별명 · 선택',guess[0],12)+field('a1','새벽 부엉이로 추측한 별명 · 선택',guess[1],12)
  show('오늘의 우승 · '+winner(),'관객은 목소리만으로 가수를 맞혀 보세요.',split(cards(),mystery+row(btn('guess',revealed?'다시 쓰기':'추측 공개'),cta('done','공연 종료'))))
 }
 function perform(){
  active=!active;t=0;render()
  if(!active)return stop()
  loop(()=>{
   const notes=[196,294,392,294,220,330,440,330,165,247,330,247,196,294,392,494]
   ping(notes[t]*(mode===1?1:1.25),.4,'triangle',.2)
   if(t%2===0)ping(78,.17,'sine',.18)
   $('.cr-verse').querySelectorAll('p').forEach((p,i)=>p.classList.toggle('cr-now',i===Math.floor(t/4)))
   t=(t+1)%16
  },500)
 }
 render()
 return {input(key,v){guess[Number(key[1])]=v},click(a,i){
  if(mic.route(a))return
  if(a==='guess'){revealed=!revealed;return render()}
  if(a==='clap')return mic.applause(masks[reactions.length],n=>{reactions.push(n);render()})
  if(a==='clapwin'){useClap=true;votes=[...reactions];mode=5;return render()}
  if(a==='done')return end(100,winner()+' 우승 · '+votes[0]+' 대 '+votes[1]+(useClap?' · 박수 점수':' · 관객 투표'))
  if(a==='beat')return perform()
  if(/^g[0-4]$/.test(a))max=i
  if(a==='start')mode=1
  if(a==='next'){mode++;stop();active=false}
  if(a[0]==='v'){votes[i]++;turn++;mode=turn===counts[max]?5:4}
  if(a==='ready')mode=3
  render()
 }}
}
const studio={42:album,48:bricks,55:builder,57:strengths,64:cinema,66:translate,69:promptLab,82:bingo,87:empathy,93:radio,101:detect,102:awards,106:comic,111:bricks,119:duet}
export function mount(ctx){
 const api=setup(ctx)
 api.bind(studio[ctx.game.id](api))
}

