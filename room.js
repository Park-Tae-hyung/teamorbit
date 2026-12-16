import {openCheck,closeCheck} from './phoneCheck10.js?v=10'
import {reviewPanel} from './review10.js?v=10'
const capacity=160
const practice='<button type="button" class="lrPractice"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="2" width="16" height="28" rx="4"/><path d="M14 26h4M3 10Q0 16 3 22M29 10Q32 16 29 22M16 9l1.6 3.6 3.9.5-2.9 2.6.8 4-3.4-2-3.4 2 .8-4-2.9-2.6 3.9-.5Z"/></svg><span>휴대폰 연습실<small>터치 · 기울기 · 흔들기 · 마이크</small></span><i aria-hidden="true">›</i></button>'
import {race,results,championship} from './stage7.js?v=10'
import {events,methods,template,tally,order,start,finish,report} from './league.js?v=10'
// Host-authoritative rounds. QR keys stay in the URL fragment.
const enc=new TextEncoder(),dec=new TextDecoder()
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll('/','_').replaceAll('+','-').replace(/=+$/,'')
const bytes=s=>Uint8Array.from(atob(s.replaceAll('_','/').replaceAll('-','+')),x=>x.charCodeAt(0))
const rand=n=>crypto.getRandomValues(new Uint8Array(n))
const signAlg={name:'ECDSA',hash:'SHA-256'},ec={name:'ECDSA',namedCurve:'P-256'}
const read=k=>{try{return JSON.parse(sessionStorage.getItem('orbit8:'+k))}catch{return null}}
const write=(k,v)=>{try{sessionStorage.setItem('orbit8:'+k,JSON.stringify(v))}catch{}}
const brokers=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt']
function connect(key,priv,pub,topic,isHost,receive,status){
 let dead=false,channels=new Set(),all=new Set()
 function open(url){
  if(dead)return
  let c=new Paho.Client(url,'o4'+b64(rand(11))),lost=false
  all.add(c)
  const fail=()=>{if(dead||lost)return;lost=true;all.delete(c);channels.delete(c);status(channels.size);try{c.disconnect()}catch{};setTimeout(()=>open(url),3500+Math.random()*1600)}
  c.onConnectionLost=fail
  c.onMessageArrived=async m=>{
   try{
    if(dead||m.retained||m.payloadBytes.length>60000)return
    let packet=new Uint8Array(m.payloadBytes),raw=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:packet.slice(0,12)},key,packet.slice(12)))
    if(!isHost){
     if(!await crypto.subtle.verify(signAlg,pub,raw.slice(0,64),raw.slice(64)))return
     raw=raw.slice(64)
    }
    if(!dead)receive(JSON.parse(dec.decode(raw)))
   }catch{}
  }
  try{c.connect({timeout:9,keepAliveInterval:22,mqttVersion:4,cleanSession:true,onFailure:fail,onSuccess(){
   if(dead||lost){try{c.disconnect()}catch{};return}
   c.subscribe(topic+(isHost?'/in':'/out'),{qos:0,timeout:8,onFailure:fail,onSuccess(){if(!dead&&!lost){channels.add(c);status(channels.size)}}})
  }})}catch{fail()}
 }
 brokers.forEach(open)
 return {async send(o){
  if(!channels.size)return
  let raw=enc.encode(JSON.stringify(o)),iv=rand(12)
  if(isHost)raw=new Uint8Array([...new Uint8Array(await crypto.subtle.sign(signAlg,priv,raw)),...raw])
  const frame=new Uint8Array([...iv,...new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,raw))])
  for(const c of channels)try{c.send(topic+(isHost?'/out':'/in'),frame,0,false)}catch{}
 },close(){dead=true;for(const c of all)try{c.disconnect()}catch{};channels.clear()}}
}
const colors=['#6fb6ff','#ff7986','#52e7bb','#ffd571','#c599ff','#ff995e','#58deff','#ff90ce','#a0ee7d','#919bff','#f6eb8d','#96d5cc']
const channelName='teamorbit/v8/'
function restoreMember(secret){
 let recent=read(secret)
 try{
  const old=JSON.parse(localStorage.getItem('orbit-player-'+secret))
  if(old?.expires>Date.now())recent=old
  for(const k of Object.keys(localStorage).filter(k=>k.startsWith('orbit-player-'))){
   if(JSON.parse(localStorage.getItem(k))?.expires<Date.now())localStorage.removeItem(k)
  }
 }catch{}
 return recent||{id:b64(rand(10)),choice:null,records:{}}
}
function keepMember(secret,me){
 write(secret,me)
 try{localStorage.setItem('orbit-player-'+secret,JSON.stringify({...me,expires:Date.now()+12*3600000}))}catch{}
}
export function rooms({$,esc,byId,games,editions,sync,music,teams,play,stop,phoneInfo,refresh,sound,vocalOffer}){
 const game=id=>byId(id)
 const root=document.createElement('section')
 root.id='liveRoom';root.hidden=true;document.body.append(root)
 const base=location.origin+location.pathname+'?v=10'
 const btn=(id,s,cl='')=>'<button type="button" class="'+cl+'" id="lr'+id+'">'+s+'</button>'
 const art=id=>'<img src="'+game(id).art+'" alt="">'
 const notice='실명 대신 팀 이름과 참가 번호를 사용합니다. EMQX·HiveMQ 공개 중계망에 암호화한 경기 정보를 보냅니다. 초대 링크는 참가자에게만 보여 주세요.'
 const on=(id,fn)=>{const el=$('#lr'+id);if(el)el.onclick=fn}
 const ring=i=>'<i style="background:'+colors[i]+'"></i>'
 let clean=()=>{}
 function hide(){
  closeCheck();clean();clean=()=>{};root.hidden=true;root.replaceChildren();$('#lobby').hidden=false;history.replaceState(null,'',base);window.scrollTo(0,0)
 }
 function show(body){
  root.classList.remove('r7Host','r7Show')
  $('#lobby').hidden=true;root.hidden=false;window.scrollTo(0,0)
  root.innerHTML='<div class="lrWrap"><div class="lrHead"><b><img src="assets/mark.svg" width="34" alt=""> TEAM ORBIT <em>LIVE</em></b><div class="r7Tools"><button type="button" class="audio" data-act="sound"></button><button type="button" class="fs" data-act="full"></button>'+btn('Exit','나가기')+'</div></div>'+body+'</div>'
  sync();on('Exit',hide)
 }
 function error(){clean();show('<h2>방을 열지 못했어요</h2><p>최신 초대 QR을 다시 스캔해 주세요. 인터넷 연결과 브라우저 저장 기능을 확인하세요.</p>')}
 function home(){
  if(!window.Paho||!window.qrcode||!crypto.subtle)return error()
  const preset=read('draft')||{title:'',teams:[...teams()]}
  let names=preset.teams.slice();if(names.length<2)names.push('레드 팀')
  show('<div class="lrIntro"><div class="lrHero"><small>TEACHER</small><h1>교사 방 만들기</h1><p>방을 만들면 참가용 QR이 나와요.<br>학생들이 입장하는 동안 경기 순서를 정하세요.</p></div>'+
   '<form id="lrForm"><label>행사 이름<input id="lrTitle" value="'+esc(preset.title)+'" maxlength="32" placeholder="예) 천안여고 AI 박람회"></label>'+
   '<label>행사별 추천 경기<select id="lrPreset">'+events.map((e,i)=>'<option value="'+i+'">'+e.name+' · '+e.picks.length+'종</option>').join('')+'</select></label>'+
   '<div class="lrow"><b>참가 팀</b><select id="lrCount" aria-label="팀 수">'+Array.from({length:11},(_,i)=>'<option value="'+(i+2)+'">'+(i+2)+'팀</option>').join('')+'</select>'+btn('Class','반 이름')+btn('Group','모둠 이름')+'</div><div id="lrNames"></div>'+
   '<small>팀 이름을 직접 수정할 수 있어요. 학생들은 선생님의 QR을 스캔해 주세요.</small><p id="lrError" role="alert"></p><button id="lrCreate" class="lrMain">방 만들고 QR 띄우기　→</button>'+btn('Preview','점수판 · 음악 · 우승 연출 미리보기')+'<small>'+notice+'</small></form></div>')
  on('Preview',()=>{write('draft',{title:$('#lrTitle').value,teams:names});rehearsal(true)})
  const selectedEvent=$('#topics [aria-pressed="true"]')
  $('#lrPreset').value=selectedEvent?.dataset.topic||'0'
  const count=$('#lrCount')
  count.value=names.length
  function renderNames(){
   $('#lrNames').innerHTML=names.map((v,i)=>'<label>'+ring(i)+'<input maxlength="14" required aria-label="'+(i+1)+'팀 이름" value="'+esc(v)+'"></label>').join('')
   ;[...$('#lrNames').querySelectorAll('input')].forEach((el,i)=>el.oninput=()=>{names[i]=el.value})
  }
  renderNames()
  count.onchange=()=>{names=Array.from({length:+count.value},(_,i)=>names[i]??(i+1)+'팀');renderNames()}
  for(const [id,label] of [['Class','반'],['Group','모둠']])on(id,()=>{names=names.map((_,i)=>(i+1)+label);renderNames()})
  $('#lrForm').onsubmit=async e=>{
   e.preventDefault()
   const group=names.map(v=>v.trim()),title=$('#lrTitle').value.trim()
   if(group.includes('')||new Set(group).size!==group.length){$('#lrError').textContent='팀 이름을 빠짐없이 서로 다르게 입력해 주세요.';return}
   $('#lrCreate').disabled=true
   write('draft',{title,teams:group})
   try{
    const pair=await crypto.subtle.generateKey(ec,true,['sign','verify']),secret=b64(rand(32)),pub=b64(await crypto.subtle.exportKey('raw',pair.publicKey))
    const event=Number($('#lrPreset').value)||0
    const host={secret,pub,priv:await crypto.subtle.exportKey('jwk',pair.privateKey),teams:group,title,event,plan:template(event,5),method:'sum',history:[],round:0,game:401,phase:'wait',members:{},total:group.map(()=>0),seq:0}
    const tag=b64(rand(9));write(tag,host);history.replaceState(null,'',base+'#host='+tag);await run(host,tag)
   }catch(e){console.error(e);error()}
  }
 }
 $('#liveLaunch').onclick=()=>{history.replaceState(null,'',base+'#teacher');home()}
 const invitePattern=/^#join=([\w-]{43})\.([\w-]{87})\.(-1|[0-9]|1[01])$/
 function enterRoom(match){
  run({secret:match[1],pub:match[2]},null,+match[3]).catch(error)
 }
 function guest(){
  show('<section class="lrIntro lrGuest"><div class="lrHero"><small>STUDENT</small><h1>학생 방 입장</h1>'+
    '<p>선생님 화면의 QR을 스캔하세요.<br>초대 링크를 받았다면 바로 열어도 돼요.</p></div>'+
    '<div class="lrGuestBody"><div id="lrLens" hidden><video playsinline muted autoplay aria-label="QR 카메라"></video></div>'+
    '<div class="lrSources">'+btn('Scan','QR 스캔','lrMain')+btn('Photo','QR 사진 선택')+'</div>'+
    '<input hidden type="file" id="lrFile" accept="image/*" aria-label="QR 사진">'+
    '<div role="status" aria-live="polite" id="lrScanNote">QR 사진은 이 기기에서만 읽어요.</div>'+
    practice+'<form id="lrByLink"><label for="lrInviteLink">초대 링크로 입장</label>'+
    '<div><input type="text" id="lrInviteLink" inputmode="url" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="초대 링크를 붙여넣으세요">'+
    '<button type="submit">입장</button></div><div role="alert" id="lrLinkError"></div></form></div></section>')
  const scan=$('#lrScan'),file=$('#lrFile'),lens=$('#lrLens'),note=$('#lrScanNote'),link=$('#lrInviteLink'),warning=$('#lrLinkError')
  const icons=$('#joinLaunch').querySelector('svg').outerHTML
  const picture='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>'
  scan.insertAdjacentHTML('afterbegin',icons)
  $('#lrPhoto').insertAdjacentHTML('afterbegin',picture)
  let stopScan=null,request=0
  const reset=()=>{
   ++request
   stopScan?.();stopScan=null;lens.hidden=true
   scan.innerHTML=icons+'QR 스캔'
   scan.setAttribute('aria-pressed','false')
  }
  const status=(message,bad=false)=>{note.textContent=message;note.classList.toggle('bad',bad)}
  function accept(text,fromLink=false){
   reset()
   let match
   try{
    const url=new URL(text.trim())
    const normalize=path=>path.replace(/\/(?:index\.html)?$/,'')
    if(url.origin===location.origin&&!url.username&&!url.password&&normalize(url.pathname)===normalize(location.pathname))
     match=url.hash.match(invitePattern)
   }catch{}
   if(!match){
    if(fromLink){
     status('QR 사진은 이 기기에서만 읽어요.')
     warning.textContent='선생님이 복사한 팀오빗 초대 링크 전체를 붙여넣으세요.'
     link.focus()
    }else status(text?'팀오빗 입장용 QR이 아니에요. 선생님의 QR을 다시 스캔하세요.':'사진에서 QR을 찾지 못했어요. QR 전체가 보이는 사진을 선택하세요.',true)
    return
   }
   clean();clean=()=>{}
   history.replaceState(null,'',base+match[0])
   show('<h2>대전 방에 연결 중…</h2>')
   $('#lrExit').disabled=true
   enterRoom(match)
  }
  function cancel(){
   reset();status('카메라를 멈췄어요. 다시 스캔할 수 있어요.')
  }
  clean=()=>{closeCheck();reset();window.removeEventListener('pagehide',cancel)}
  window.addEventListener('pagehide',cancel)
  on('Scan',async()=>{
   if(!lens.hidden)return cancel()
   reset();warning.textContent=''
   const token=request
   status('카메라 준비 중…')
   lens.hidden=false;scan.textContent='스캔 중지';scan.setAttribute('aria-pressed','true')
   try{
    const {startScanner}=await import('./scan6.js?v=6')
    if(token!==request)return
    stopScan=startScanner(lens.querySelector('video'),text=>{if(token===request)accept(text)},(message,bad)=>{
     if(token!==request)return
     if(bad)reset()
     status(message,bad)
    })
   }catch{if(token===request){reset();status('카메라를 준비하지 못했어요. 초대 링크로 입장해 주세요.',true)}}
  })
  on('Photo',()=>{
   reset();warning.textContent='';status('QR 사진은 이 기기에서만 읽어요.')
   file.value='';file.click()
  })
  file.onchange=async()=>{
   const image=file.files[0]
   if(!image)return
   reset()
   const token=request
   status('사진에서 QR을 찾고 있어요…')
   try{
    const {decodeFile}=await import('./scan6.js?v=6')
    if(token!==request)return
    const text=await decodeFile(image)
    if(token===request)accept(text)
   }catch{if(token===request)status('사진을 읽지 못했어요. 초대 링크로 입장해 주세요.',true)}
  }
  root.querySelector('.lrPractice').onclick=()=>{cancel();openCheck()}
  link.oninput=()=>{warning.textContent=''}
  $('#lrByLink').onsubmit=e=>{e.preventDefault();accept(link.value,true)}
 }
 $('#joinLaunch').onclick=()=>{history.replaceState(null,'',base+'#student');guest()}
 // A self-contained audiovisual check. No room keys, network traffic or saved results.
 function rehearsal(startNow=false){
  show('<div id="r7Demo"></div>')
  history.replaceState(null,'',base+'#preview')
  const screen=$('#r7Demo')
  const s={teams:['블루 팀','레드 팀','그린 팀','골드 팀'],plan:[401,402],phase:'wait',method:'sum',
   history:[],total:[0,0,0,0],round:0,members:Object.fromEntries([0,1,2,3].map(t=>[t,{t}]))}
  const scores=[[85,75,80,65],[60,95,75,85]]
  let clock,running,clearShow
  const clear=()=>{
   clearInterval(clock);running?.stop();running=null;clearShow?.();clearShow=null;music.stop()
  }
  clean=clear
  function shell(html,racing=false){
   root.classList.toggle('r7Host',racing)
   screen.innerHTML='<div class="r7Label"><strong>미리보기</strong> 예시 점수로 진행합니다.</div>'+html
  }
  function final(){
   clear()
   while(s.round<2||s.phase==='play'){
    if(s.phase!=='play')start(s)
    for(const m of Object.values(s.members))m.score=scores[s.round-1][m.t]
    finish(s)
   }
   root.classList.add('r7Show')
   shell('<div id="lrStage"></div><div class="r7Exports">'+btn('DemoAgain','처음부터 보기')+btn('Again','교사 방 만들기')+'</div>')
   clearShow=championship($('#lrStage'),{s,esc,music,host:true})
   on('DemoAgain',()=>{clear();rehearsal(true)})
   on('Again',()=>{hide();$('#liveLaunch').click()})
   scrollTo(0,0)
  }
  function advance(){
   clear()
   if(!start(s))return
   const g=game(s.game)
   const previews=new Map()
   shell('<div class="lrGrid r7Racing"><article id="lrContent">'+btn('DemoSkip','우승 연출 보기')+btn('Finish','이번 차전 마감','lrMain')+'</article><article id="lrAside"><div id="lrRanks"></div></article></div>',true)
   let n=0
   music.arena(s.round,g.id)
   running=race($('#lrRanks'),{s,g,colors,esc,previews})
   const reveal=()=>{
    clear()
    for(const m of Object.values(s.members))m.score=scores[s.round-1][m.t]
    finish(s)
    if(s.phase==='end')return final()
    music.results(s.round)
    shell('<article>'+results(s,g,colors,esc)+btn('DemoNext','2차전 시작　→','lrMain')+'</article>')
    on('DemoNext',advance)
    scrollTo(0,0)
   }
   on('DemoSkip',final)
   on('Finish',reveal)
   clock=setInterval(()=>{
    n++
    if(n===12)return reveal()
    for(const m of Object.values(s.members)){
     const step=5*Math.floor(scores[s.round-1][m.t]/5*Math.min(1,n/10)**[1.28,.72,.96,1.07][(m.t+s.round-1)%4])
     previews.set(String(m.t),{points:step,time:Date.now(),round:s.round})
    }
    running.update()
   },1000)
   scrollTo(0,0)
  }
  if(startNow)advance()
  else{
   shell('<div class="lrIntro"><div class="lrHero"><small>TEAM ORBIT</small><h1>대결 연출 미리보기</h1><p>네 팀의 레이스와 우승 축하 무대를 확인하세요.<br>상단 스피커 버튼으로 소리를 조절할 수 있어요.</p></div><div class="lrGuestBody">'+btn('DemoBegin','미리보기 시작　→','lrMain')+btn('DemoSkip','우승 연출 바로 보기')+'</div></div>')
   on('DemoBegin',advance);on('DemoSkip',final)
  }
 }

 async function run(config,tag,preferred=-1){
  const {secret,pub}=config,H=!!config.priv
  if(!window.Paho||!window.qrcode)throw Error()
  const key=await crypto.subtle.importKey('raw',bytes(secret),'AES-GCM',false,['encrypt','decrypt'])
  const verify=await crypto.subtle.importKey('raw',bytes(pub),ec,false,['verify'])
  const priv=H?await crypto.subtle.importKey('jwk',config.priv,ec,false,['sign']):null
  const topic=channelName+b64(await crypto.subtle.digest('SHA-256',bytes(secret))).slice(0,26)
  const me=H?null:restoreMember(secret)
  const pid=H?null:b64(await crypto.subtle.digest('SHA-256',enc.encode(me.id))).slice(0,18)
  let s=H?config:null,online=0,seen=0,playing=false,closed=false,net,dirty,qrTeam=-1,last='',tick,seq=-1,invite='',celebrated=false
  const previews=new Map()
  let review,flush,refreshRetry=0
  let meter,track=null,announced=-1,stopCeremony=()=>{},stamp=0
  // Volatile progress is only sent to the host. It cannot acknowledge a
  // submission, enter the history, or override a confirmed result.
  function transmit(round,points){
   if(!net||closed||H||!online)return
   stamp=Math.max(stamp+1,Date.now())
   net.send({id:me.id,choice:me.choice,round,points,stamp})
  }
  const mine=()=>s?.members[pid],players=()=>Object.values(s.members),save=()=>H?write(tag,s):keepMember(secret,me)
  const age=()=>Date.now()-seen
  const send=()=>{
   if(closed||!net)return
   if(H){
    s.seq++;save()
    const {priv,pub,secret,...view}=s
    return net.send(view)
   }
   if(me.choice!==null&&(mine()||!s||s.phase==='wait'&&players().length<capacity))return net.send({id:me.id,choice:me.choice,round:me.round,score:me.score})
  }
  function broadcastSoon(){
   if(!dirty)dirty=setTimeout(()=>{dirty=0;send()},120)
  }
  function publish(immediate=false){
   clearTimeout(flush);flush=null
   save();draw();review?.update()
   if(immediate){clearTimeout(dirty);dirty=null;send()}
   else broadcastSoon()
  }
  // Reduce repeated DOM writes when a whole class joins or submits together.
  // The in-memory roster and confirmed scores always update immediately.
  function batch(){
   if(!flush)flush=setTimeout(()=>{if(!closed)publish()},60)
  }
  function checkpoint(){if(H&&!closed)save()}
  window.addEventListener('pagehide',checkpoint)
  function retry(){
   if(closed||H||!online||!s||s.phase!=='play'||me.round!==s.round||me.score==null||!mine()||mine().score!=null)return
   const now=Date.now()
   if(now-refreshRetry<800)return
   refreshRetry=now;send()
   const b=$('#lrRetry')
   if(b){b.textContent='다시 보냈어요';setTimeout(()=>{if(b.isConnected)b.textContent='점수 다시 보내기'},1200)}
  }
  async function receive(o){
   if(!o||closed)return
   if(H){
    if(s.phase==='end'||typeof o.id!=='string'||!/^[-\w]{14}$/.test(o.id)||!Number.isInteger(o.choice)||o.choice< -1||o.choice>=s.teams.length)return
    const player=b64(await crypto.subtle.digest('SHA-256',enc.encode(o.id))).slice(0,18)
    if(closed||s.phase==='end')return
    let m=s.members[player]
    if(!m){
     if(s.phase!=='wait'||players().length>=capacity)return
     const counts=s.teams.map((_,i)=>players().filter(x=>x.t===i).length)
     m=s.members[player]={n:players().length+1,t:o.choice===-1?counts.indexOf(Math.min(...counts)):o.choice}
     batch()
    }else if(o.stamp==null&&((s.phase==='wait'&&o.round==null)||(s.phase==='play'&&o.round===s.round&&m.score!=null&&o.score===m.score))){
     // A returning player may have missed the most recent confirmation.
     broadcastSoon()
    }
    if(s.phase==='play'&&m.score==null&&o.round===s.round&&Number.isSafeInteger(o.stamp)){
     if(o.stamp<=(previews.get(player)?.stamp??0))return
     if(o.points===null||Number.isInteger(o.points)&&o.points>=0&&o.points<=100)
      previews.set(player,{stamp:o.stamp,time:Date.now(),round:s.round,points:o.points})
     return
    }
    if(s.phase==='play'&&m.score==null&&o.round===s.round&&Number.isInteger(o.score)&&o.score>=0&&o.score<=100){
     m.score=o.score;previews.delete(player);batch()
    }
   }else{
    if(!Number.isSafeInteger(o.seq)||o.seq<=seq)return
    seq=o.seq;seen=Date.now()
    const reset=s?.phase==='play'&&(o.round!==s.round||o.phase!=='play')
    if(o.phase!=='wait')closeCheck()
    s=o
    if(reset||(mine()?.score!=null&&playing))stop()
    if(mine()?.score!=null&&me.round===s.round){me.records[s.game]=Math.max(me.records[s.game]||0,mine().score);save()}
    draw()
   }
  }
  function qr(){
   invite=base+'#join='+secret+'.'+pub+'.'+qrTeam
   const code=qrcode(0,'M');code.addData(invite);code.make()
   $('#lrQR').innerHTML=code.createSvgTag(5,20)
   $('#lrQR svg').setAttribute('viewBox','0 0 '+(code.getModuleCount()*5+40)+' '+(code.getModuleCount()*5+40))
  }
  function status(){
   const el=$('#lrNet')
   if(!el)return
   const ok=online&&(H||age()<15000)
   el.textContent=ok?'● 연결됨':online?'교사 신호 대기 중':'연결 중 · 지연되면 Wi-Fi 또는 데이터 연결을 확인하세요'
   el.style.color=ok?'#6eefd3':'#ffcb85'
   for(let id of ['lrStart','lrPlay','lrJoin','lrFinish','lrRetry'])if($('#'+id))$('#'+id).disabled=!ok||(id==='lrStart'&&(!players().length||!s.plan[s.round]))
  }
  function ranks(){
   const rows=order(s),wait=s.phase==='wait',live=s.phase==='play'
   const sent=players().filter(p=>p.score!=null).length
   const max=Math.max(1,...rows.map(x=>x.total))
   return '<div class="lrow"><h3>'+(wait?'참가 현황':s.phase==='end'?'최종 순위':'누적 순위')+'</h3><small>'+players().length+'명 참가</small></div>'+
    (wait?'':'<p class="lsub">'+s.round+'차전　'+sent+' / '+players().length+'명 제출'+(sent===players().length?' · 전원 완료':'')+'</p>')+
    rows.map(r=>'<div data-place="'+r.rank+'" class="lrRank '+(mine()?.t===r.i?'lrMine':'')+'"><b>'+ring(r.i)+(wait?'':(r.rank?r.rank+'위　':'') )+esc(r.name)+'</b><span>'+(wait?'':r.n+' / ')+r.count+'명</span>'+(wait?'':'<strong>'+(r.rank?r.total+'점':r.count?(live?'대기':'미제출'):'미참가')+'</strong>')+'<u style="--c:'+colors[r.i]+';width:'+(wait?0:r.total/max*100)+'%"></u></div>').join('')+
    '<small>'+methods[s.method][0]+' · '+(wait?'첫 경기 시작 전 모든 팀의 인원을 확인하세요.':live?'제출된 점수 기준입니다.':'미제출은 0점입니다.')+'</small>'
  }
  function records(){
   if(!s.history.length)return ''
   return '<div class="lrTable"><table><caption>차전별 획득 점수</caption><thead><tr><th>종목</th>'+s.teams.map(t=>'<th>'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+s.history.map((r,i)=>'<tr><td>'+(i+1)+'. '+esc(game(r.id).title)+'</td>'+r.points.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'<tr><th>합계</th>'+s.total.map(x=>'<th>'+x+'</th>').join('')+'</tr></tbody></table></div>'
  }
  function agenda(){
   return '<div class="lAgenda">'+s.plan.map((id,i)=>'<span class="'+(i<s.history.length?'past':i===(s.phase==='play'?s.round-1:s.round)?'up':'')+'">'+(i+1)+' · '+esc(game(id).title)+'</span>').join('')+'</div>'
  }
  function hostQR(){
   return '<div class="lrInvite"><h3>학생 입장 QR</h3><select id="lrTeam" aria-label="초대 팀"><option value="-1">공통 QR · 직접 선택 / 자동 배정</option>'+s.teams.map((t,i)=>'<option value="'+i+'">'+esc(t)+' 전용 QR</option>').join('')+'</select><button id="lrQR" aria-label="QR 확대"></button>'+btn('Copy','초대 링크 복사')+'<small>QR을 눌러 확대하세요. 첫 경기부터 신규 입장이 닫힙니다. 교사 화면을 계속 켜 두세요.</small></div>'
  }
  function qrEvents(){
   $('#lrTeam').value=qrTeam;qr()
   on('QR',()=>{const dialog=document.createElement('dialog');dialog.className='lrZoom';dialog.innerHTML='<b>'+esc($('#lrTeam').selectedOptions[0].text)+'</b>'+$('#lrQR').innerHTML+'<span>눌러서 닫기</span>';root.append(dialog);dialog.onclose=()=>dialog.remove();dialog.onclick=()=>dialog.close();dialog.showModal()})
   $('#lrTeam').onchange=e=>{qrTeam=+e.target.value;qr()}
   on('Copy',async e=>{try{await navigator.clipboard.writeText(invite);e.target.textContent='링크 복사 완료';setTimeout(()=>e.target.textContent='초대 링크 복사',1800)}catch{prompt('초대 링크를 복사하세요',invite)}})
  }
  function planEditor(){
   const ev=events[s.event]
   return '<small>경기 편성</small><h2>행사와 종목 선택</h2><div class="lSettings"><label>행사 유형<select id="lrEvent">'+events.map((e,i)=>'<option value="'+i+'" '+(s.event===i?'selected':'')+'>'+e.name+'</option>').join('')+'</select></label><label>득점 방식<select id="lrMethod">'+Object.entries(methods).map(([k,m])=>'<option value="'+k+'" '+(s.method===k?'selected':'')+'>'+m[0]+'</option>').join('')+'</select></label></div>'+
    '<small id="lrHow">'+methods[s.method][1]+'</small><div class="lrow lrRounds"><b>경기 수</b>'+[3,5,7,10].map(n=>'<button data-count="'+n+'" aria-pressed="'+(s.plan.length===n)+'">'+n+'</button>').join('')+'<select id="lrLength" aria-label="경기 수">'+Array.from({length:ev.ids.length},(_,i)=>'<option value="'+(i+1)+'" '+(i+1===s.plan.length?'selected':'')+'>'+(i+1)+'차전</option>').join('')+'</select></div>'+
    '<div class="lrow"><b>'+ev.desc+'</b>'+btn('Shuffle','무작위')+btn('Reset','추천 복원')+'</div>'+slots(0)+btn('Start','1차전 시작　→','lrMain')+'<small>종목을 누르면 교체할 수 있어요. 한 게임을 여러 차전에 지정해도 됩니다.</small>'
  }
  function slots(from){
   return '<div class="lSlots">'+s.plan.slice(from).map((id,j)=>{
    const i=from+j,g=game(id)
    return '<div><button data-slot="'+i+'">'+art(id)+'<span><small>'+(i+1)+'차전 · '+g.control+' · '+(g.dimension?'3D':'2D')+'</small><b>'+esc(g.title)+'</b></span><em>변경</em></button>'+(i>from?'<button data-up="'+i+'" aria-label="'+(i+1)+'차전 위로">↑</button>':'')+'</div>'
   }).join('')+'</div>'
  }
  function picker(i){
   const dialog=document.createElement('dialog');dialog.className='lrPick'
   const idsFor=fn=>games.filter(fn).map(g=>g.id)
   const groups=[['행사 추천',events[s.event].picks],['전체 '+games.length+'종',games.map(g=>g.id)],['3D',idsFor(g=>g.dimension)],['2D',idsFor(g=>!g.dimension)],...editions.map(e=>[e.title,e.list]),...['흔들기','기울기','방향키','불기','함성','터치'].map(c=>[c,idsFor(g=>g.controls.includes(c))])]
   const all=[...new Set(groups.flatMap(x=>x[1]))]
   dialog.innerHTML='<div class="lrow"><h3>'+(i+1)+'차전 종목 선택</h3>'+btn('Close','닫기')+'</div><input id="lrSearch" type="search" placeholder="전체 종목 검색" aria-label="전체 종목 검색"><div id="lrCats">'+groups.map(([n],k)=>'<button data-cat="'+k+'">'+n+'</button>').join('')+'</div><div id="lrChoices"></div>'
   root.append(dialog);dialog.onclose=()=>dialog.remove();on('Close',()=>dialog.close())
   const list=$('#lrChoices'),query=$('#lrSearch')
   let k=0
   function filter(){
    const term=query.value.trim().toLowerCase()
    dialog.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',!term&&+b.dataset.cat===k))
    const ids=term?all.filter(id=>(game(id).title+' '+game(id).controls.join(' ')+' '+(game(id).desc||'')).toLowerCase().includes(term)):groups[k][1]
    list.innerHTML=ids.map(id=>{
     const g=game(id)
     return '<button data-choice="'+id+'">'+art(id)+'<span><b>'+esc(g.title)+(s.plan[i]===id?' ✓':'')+'</b><small>'+g.control+' · '+(g.dimension?'3D':'2D')+' · '+esc(g.desc||g.rules[0])+'</small></span></button>'
    }).join('')||'<p>일치하는 종목이 없습니다.</p>'
    list.scrollTop=0
   }
   dialog.onclick=e=>{
    const t=e.target.closest('button');if(!t)return
    if(t.dataset.cat!=null){k=+t.dataset.cat;query.value='';filter()}
    if(t.dataset.choice){s.plan[i]=+t.dataset.choice;dialog.close();publish()}
   }
   query.oninput=filter;filter();dialog.showModal()
  }
  function planEvents(){
   const n=s.plan.length
   function resize(m){
    const previous=s.plan.slice(0,m),extra=events[s.event].ids.filter(id=>!previous.includes(id))
    s.plan=previous.concat(extra).slice(0,m);publish()
   }
   if($('#lrEvent')){
    $('#lrEvent').onchange=e=>{s.event=+e.target.value;s.plan=template(s.event,n);publish()}
    $('#lrMethod').onchange=e=>{s.method=e.target.value;publish()}
    $('#lrLength').onchange=e=>resize(+e.target.value)
   }
   root.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>resize(+b.dataset.count))
   root.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>picker(+b.dataset.slot))
   root.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{let i=+b.dataset.up;[s.plan[i-1],s.plan[i]]=[s.plan[i],s.plan[i-1]];publish()})
   on('Reset',()=>{s.plan=template(s.event,n);publish()})
   on('Shuffle',()=>{
    const arr=events[s.event].ids.filter(id=>!s.plan.slice(0,s.round).includes(id))
    for(let k=arr.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[arr[j],arr[k]]=[arr[k],arr[j]]}
    s.plan=s.plan.slice(0,s.round).concat(arr.slice(0,n-s.round));publish()
   })
   vocalOffer(game(s.plan[s.round]),$('#lrStart'),$('#lrLength')?$('#lrStart'):$('#lrNext'),true)
   on('Start',()=>{
    if(!online||!players().length)return
    if(s.phase==='wait'&&tally(s).some(x=>!x.count)&&!confirm('빈 팀은 순위에서 제외됩니다. 첫 경기를 시작하면 신규 입장이 닫힙니다. 시작할까요?'))return
    if(start(s)){previews.clear();sound('tap');publish(true);scrollTo(0,0)}
   })
  }
  function student(g){
   if(!mine()){
    if(s.phase!=='wait')return '<h2>신규 입장이 마감됐어요</h2><p>등록한 휴대폰의 같은 브라우저에서 처음 받은 초대 링크를 다시 열어 주세요.</p>'
    if(players().length>=capacity)return '<h2>방 정원이 찼어요</h2><p>이 방에는 '+capacity+'명이 등록되어 있어요. 처음 입장한 기기와 브라우저에서 다시 접속하거나 선생님에게 알려 주세요.</p>'
    if(me.choice!=null)return '<h2>입장 확인 중</h2><p>자동으로 다시 요청하고 있습니다. 최대 '+capacity+'명까지 등록됩니다.</p>'
    if(preferred>=s.teams.length)return '<p>유효하지 않은 팀입니다. QR을 다시 확인하세요.</p>'
    return '<h2>참가할 팀을 선택하세요</h2><select id="lrTeam" aria-label="참가 팀">'+(preferred<0?'<option value="-1">인원이 적은 팀으로 자동 배정</option>':'')+s.teams.map((t,i)=>preferred<0||preferred===i?'<option value="'+i+'">'+esc(t)+'</option>':'').join('')+'</select>'+btn('Join','팀 입장','lrMain')+'<small>'+notice+'</small>'
   }
   let body='<h2>'+ring(mine().t)+esc(s.teams[mine().t])+' · '+mine().n+'번</h2>'
   if(s.phase==='wait')return body+'<p>입장 완료! 선생님이 경기를 열면 시작 버튼이 표시됩니다. 이 탭을 유지하세요.</p>'+practice+agenda()+'<small>'+methods[s.method][1]+'</small>'
   body+='<div class="lrMatch">'+art(g.id)+'<b>'+esc(g.title)+'</b></div>'
   if(mine().score!=null)body+='<h2>'+mine().score+'점 · 제출 완료</h2>'
   else if(s.phase!=='play')body+='<p>이번 차전 미제출</p>'
   else if(me.round===s.round&&me.score!=null)body+='<p role="status">'+me.score+'점 전송 중 · 교사 화면에서 확인될 때까지 자동으로 다시 보냅니다. 이 탭을 유지하세요.</p>'+btn('Retry','점수 다시 보내기')
   else return body+'<ol>'+g.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ol>'+phoneInfo(g.id)+btn('Play','게임 시작','lrMain')
   return body+'<small>다음 경기 안내를 기다려 주세요.</small>'
  }
  function draw(){
   if(closed||playing)return
   status()
   if(!s)return
   const signature=[s.phase,s.round,!!mine(),!H&&!mine()&&players().length>=capacity,me?.choice,mine()?.score,me?.score,s.event,s.method,s.plan.join(',')].join(':')
   if(last===signature){
    if(track){if(players().every(m=>m.score!=null))track.update()}
    else if(s.phase==='wait'||s.phase==='play')$('#lrRanks').innerHTML=ranks()
    status();return
   }
   last=signature
   music.cancelOffer()
   track?.stop();track=null
   const g=game(s.game),waiting=s.phase==='wait',live=s.phase==='play',ended=s.phase==='end',done=s.phase==='done'
   const title=waiting?'참가자 모집 중':ended?'경기 종료':s.round+' / '+s.plan.length+'차전 · '+(live?'진행 중':'마감')
   root.classList.toggle('r7Host',H&&live)
   root.classList.toggle('r7Show',ended)
   $('#lrTop').innerHTML='<b>'+esc(s.title||events[s.event].name)+'</b><span>'+title+'　·　총 '+s.plan.length+'차전</span>'
   $('#lrGrid').className='lrGrid'+(waiting&&H?' planning':live&&H?' r7Racing':done||ended?' r7Post':'')
   let body='',next='',after=''
   if(ended||done){
    body=results(s,g,colors,esc,mine()?.t)
    if(ended){
     if(H)after='<div class="r7Exports">'+btn('Download','결과표 저장 · CSV')+btn('Again','새 대전 만들기')+'</div>'
    }else{
     const nextGame=game(s.plan[s.round])
     next='<div class="r7Next">'+art(nextGame.id)+'<div><small>다음 경기 · '+(s.round+1)+'차전</small><b>'+esc(nextGame.title)+'</b></div>'+
      (H?btn('Start',(s.round+1)+'차전 시작　→','lrMain'):'<span>선생님의 시작 신호를 기다려 주세요.</span>')+'</div>'
     if(H)after='<details class="r7Edit"><summary>남은 경기 편성 변경</summary><div class="lrow"><b>남은 경기</b>'+btn('Shuffle','남은 종목 무작위')+'</div>'+slots(s.round)+'</details>'
    }
    if(!H&&mine()){
     const m=mine()
     const info=m.score==null?(me.round===s.round&&me.score!=null?'마감 전 점수 전송이 완료되지 않았어요. 선생님께 알려 주세요.':'미제출'):'<b>'+m.score+'점 제출 완료</b>'
     body+='<p class="rvMine'+(m.score==null?' missing':'')+'">'+ring(m.t)+esc(s.teams[m.t])+' · '+m.n+'번　'+info+'</p>'
    }
   }else if(H){
    if(waiting)body=planEditor()
    else body='<details><summary>경기 방법</summary><ol>'+g.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ol></details><div class="rvAction">'+btn('Pending','제출 현황')+btn('Finish',s.round===s.plan.length?'마지막 차전 마감 · 우승 발표':'이번 차전 마감 · 순위 공개','lrMain')+'</div>'
   }else body=student(g)
   $('#lrNext').innerHTML=next
   $('#lrContent').innerHTML=body
   $('#lrAside').innerHTML=(waiting&&H?hostQR():'')+'<div id="lrRanks">'+(H&&live?'':ranks())+'</div>'
   $('#lrHistory').innerHTML=after+records()
   if(H&&live){
    track=race($('#lrRanks'),{s,g,colors,esc,previews})
    music.arena(s.round,g.id)
   }
   if(done&&announced!==s.round){
    announced=s.round
    music.results(s.round)
    scrollTo(0,0)
   }
   if(H&&waiting)qrEvents()
   if(H&&!live&&!ended)planEvents()
   function complete(){
    if(!H||!online||closed)return
    if(finish(s)){review?.destroy();review=null;previews.clear();publish(true);scrollTo(0,0)}
   }
   function inspect(){
    if(!H||closed||s.phase!=='play')return
    review?.destroy()
    review=reviewPanel({root,s,previews,colors,esc,complete,online:()=>!!online})
   }
   on('Pending',inspect)
   on('Finish',()=>players().some(m=>m.score==null)?inspect():complete())
   on('Retry',retry)
   const check=root.querySelector('.lrPractice')
   if(check)check.onclick=openCheck
   on('Join',()=>{me.choice=+$('#lrTeam').value;sound();save();send();draw()})
   if($('#lrPlay')){
    if(!H&&!playing){music.prepare(g);vocalOffer(g,$('#lrPlay'))}
    refresh()
    on('Play',()=>{
     const round=s.round
     playing=true;root.hidden=true;sound()
     let points=0,previous=-1,heartbeat=0
     const pulse=()=>{
      if(closed||!playing||s.round!==round||s.phase!=='play')return
      if(points!==previous||Date.now()-heartbeat>=4000){
       transmit(round,points)
       previous=points;heartbeat=Date.now()
      }
     }
     clearInterval(meter);pulse();meter=setInterval(pulse,1000)
     play(g,{team:s.teams[mine().t],teamColor:colors[mine().t],teams:s.teams,records:me.records,
      progress(value){if(Number.isFinite(value))points=Math.round(Math.max(0,Math.min(100,value)))},
      finish(score){
       if(!playing||s.round!==round||s.phase!=='play')return
       clearInterval(meter)
       me.round=round;me.score=score;refreshRetry=0;save();retry();queueMicrotask(()=>{if(playing)stop()})
      }
     },()=>{
      clearInterval(meter)
      if(!closed&&s.phase==='play'&&round===s.round&&me.round!==round)transmit(round,null)
      playing=false;$('#lobby').hidden=true;root.hidden=false;last='';draw();scrollTo(0,0)
     })
    })
   }
   on('Download',()=>{
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([report(s,game)],{type:'text/csv;charset=utf-8'}))
    link.download='팀오빗_'+s.history.length+'차전_결과.csv'
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   })
   on('Again',()=>{hide();$('#liveLaunch').click()})
   if(ended&&!celebrated){
    celebrated=true;scrollTo(0,0)
    stopCeremony=championship($('#lrStage'),{s,esc,music,host:H})
   }
   status()
  }
  show('<div id="lrNet" role="status">연결 중…</div><div id="lrTop"></div><div id="lrStage"></div><div id="lrNext"></div><div id="lrGrid" class="lrGrid"><article id="lrContent"><h2>교사 연결 중</h2><p>방이 열려 있는지 확인하세요. 연결을 자동으로 재시도합니다.</p></article><article id="lrAside"><div id="lrRanks"></div></article></div><div id="lrHistory"></div>')
  on('Exit',async()=>{
   if(!H&&me.choice!=null&&s?.phase!=='end'&&!confirm('대전에서 나갈까요? 같은 브라우저에서 초대 링크를 다시 열면 재접속할 수 있어요.'))return
   if(H&&s.phase!=='end'){
    if(!confirm('방을 닫으면 모든 참가자의 대전이 끝납니다. 종료할까요?'))return
    if(s.phase==='play')finish(s)
    s.phase='end';await send()
   }
   hide()
  })
  const resume=()=>{if(!document.hidden){send();status()}else checkpoint()}
  document.addEventListener('visibilitychange',resume)
  clean=()=>{closed=true;review?.destroy();closeCheck();clearTimeout(flush);window.removeEventListener('pagehide',checkpoint);track?.stop();stopCeremony();music.stop();clearInterval(meter);clearInterval(tick);clearTimeout(dirty);document.removeEventListener('visibilitychange',resume);net?.close();stop()}
  net=connect(key,priv,verify,topic,H,receive,n=>{online=n;status();if(n)send()})
  draw()
  let lastHello=Date.now()
  tick=setInterval(()=>{
   status()
   if(H){send();return}
   if(playing)return
   if(s?.phase==='play'&&mine()?.score==null&&me.round===s.round){retry();return}
   if((!mine()||age()>12000)&&Date.now()-lastHello>=3200){lastHello=Date.now();send()}
  },H?3800:1250)
 }
 window.addEventListener('hashchange',()=>{if(/^#(teacher|student|practice|preview|join=|host=)/.test(location.hash)||!root.hidden)location.reload()})
 const join=location.hash.match(invitePattern)
 const host=location.hash.match(/^#host=([\w-]{12})$/)
 if(join)enterRoom(join)
 else if(host&&read(host[1]))run(read(host[1]),host[1]).catch(error)
 else if(location.hash==='#teacher')home()
 else if(location.hash==='#student')guest()
 else if(location.hash==='#practice'){guest();openCheck()}
 else if(location.hash==='#preview')rehearsal()
 else if(/^#(join|host)=/.test(location.hash))error()
}
