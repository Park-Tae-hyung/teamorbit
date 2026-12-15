// Host-authoritative rounds. QR keys stay in the URL fragment.
const enc=new TextEncoder(),dec=new TextDecoder()
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll('/','_').replaceAll('+','-').replace(/=+$/,'')
const bytes=s=>Uint8Array.from(atob(s.replaceAll('_','/').replaceAll('-','+')),x=>x.charCodeAt(0))
const rand=n=>crypto.getRandomValues(new Uint8Array(n))
const signAlg={name:'ECDSA',hash:'SHA-256'},ec={name:'ECDSA',namedCurve:'P-256'}
const read=k=>{try{return JSON.parse(sessionStorage.getItem('orbit4:'+k))}catch{return null}}
const write=(k,v)=>{try{sessionStorage.setItem('orbit4:'+k,JSON.stringify(v))}catch{}}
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
export function rooms({$,esc,byId,games,editions,teams,setup,play,stop,phoneInfo,refresh,sound}){
 const root=document.createElement('section')
 root.id='liveRoom';root.hidden=true;document.body.append(root)
 const base=location.origin+location.pathname+'?v=41',btn=(id,s,cl='')=>'<button class="'+cl+'" id="lr'+id+'">'+s+'</button>'
 const notice='실명 없이 참가 번호만 사용합니다. 공개 중계 서비스 EMQX·HiveMQ로 팀과 점수를 암호화해 전송합니다. 실제 이름 대신 별칭을 사용하세요. 초대 링크는 참가자끼리만 공유하세요.'
 const launch=$('#liveLaunch')
 let clean=()=>{}
 function hide(){clean();clean=()=>{};root.hidden=true;root.replaceChildren();$('#lobby').hidden=false;history.replaceState(null,'',base);window.scrollTo(0,0)}
 function show(body){
  $('#lobby').hidden=true;root.hidden=false;window.scrollTo(0,0)
  root.innerHTML='<div class="lrWrap"><div class="lrHead"><b>TEAM ORBIT　/　LIVE</b>'+btn('Exit','나가기')+'</div>'+body+'</div>'
  $('#lrExit').onclick=hide
 }
 function home(){
  if(!window.Paho||!window.qrcode||!crypto.subtle)return show('<h2>연결 모듈을 불러올 수 없습니다.</h2><p>HTTPS 주소를 Safari 또는 Chrome에서 새로 열어 주세요.</p>')
  show('<div class="lrIntro"><small>LIVE SESSION</small><h1>QR 팀 대전</h1><p>진행자는 이 화면을 띄워 두세요. 참가자는 휴대폰 카메라로 QR을 스캔하고 각자 게임에 도전합니다.</p><article><h3>'+teams().length+'개 팀</h3><p>'+teams().map(esc).join(' · ')+'</p>'+btn('Setup','팀 이름 · 개수 변경')+'</article>'+btn('Create','진행자 방 만들기','lrMain')+'<p>참가자는 진행자가 보여 주는 QR 또는 초대 링크로 입장하세요.</p><small>'+notice+'</small></div>')
  $('#lrSetup').onclick=()=>{setup();$('#modal').addEventListener('close',home,{once:true})}
  $('#lrCreate').onclick=async e=>{
   e.target.disabled=true
   try{
    const pair=await crypto.subtle.generateKey(ec,true,['sign','verify']),secret=b64(rand(32)),pub=b64(await crypto.subtle.exportKey('raw',pair.publicKey))
    const host={secret,pub,priv:await crypto.subtle.exportKey('jwk',pair.privateKey),teams:[...teams()],round:0,game:230,phase:'wait',members:{},total:teams().map(()=>0),seq:0}
    const tag=b64(rand(9));write(tag,host);history.replaceState(null,'',base+'#host='+tag);await run(host,tag)
   }catch(e){console.error(e.stack);error()}
  }
 }
 function error(){clean();show('<h2>방을 열지 못했습니다</h2><p>진행자 탭을 유지하고 최신 초대 QR을 다시 스캔해 주세요. 브라우저의 저장 기능과 인터넷 연결을 확인하세요.</p>')}
 launch.onclick=home
 async function run(config,tag,preferred=-1){
  const {secret,pub}=config,H=!!config.priv
  if(!window.Paho||!window.qrcode)throw Error()
  const key=await crypto.subtle.importKey('raw',bytes(secret),'AES-GCM',false,['encrypt','decrypt'])
  const verify=await crypto.subtle.importKey('raw',bytes(pub),ec,false,['verify'])
  const priv=H?await crypto.subtle.importKey('jwk',config.priv,ec,false,['sign']):null
  const topic='teamorbit/v4/'+b64(await crypto.subtle.digest('SHA-256',bytes(secret))).slice(0,26)
  const me=H?null:read(secret)||{id:b64(rand(10)),choice:null,records:{}}
  const pid=H?null:b64(await crypto.subtle.digest('SHA-256',enc.encode(me.id))).slice(0,18)
  let s=H?config:null,online=0,seen=0,playing=false,closed=false,net,dirty,qrTeam=-1,last='',tick,seq=-1,invite=''
  let selected=H?s.game:230
  const mine=()=>s?.members[pid],players=()=>Object.values(s.members),save=()=>H?write(tag,s):write(secret,me)
  const age=()=>Date.now()-seen
  const send=()=>{
   if(closed||!net)return
   if(H){
    s.seq++;save()
    const {priv,pub,secret,...view}=s
    return net.send(view)
   }
   if(me.choice!==null)return net.send({id:me.id,choice:me.choice,round:me.round,score:me.score})
  }
  function publish(){save();draw();clearTimeout(dirty);dirty=setTimeout(send,150)}
  async function receive(o){
   if(!o||closed)return
   if(H){
    if(s.phase==='end'||!/^[-\w]{14}$/.test(o.id)||!Number.isInteger(o.choice)||o.choice< -1||o.choice>=s.teams.length)return
    const player=b64(await crypto.subtle.digest('SHA-256',enc.encode(o.id))).slice(0,18)
    if(closed||s.phase==='end')return
    let m=s.members[player]
    if(!m){
     if(s.phase!=='wait'||players().length>=160)return
     const counts=s.teams.map((_,i)=>players().filter(x=>x.t===i).length)
     m=s.members[player]={n:players().length+1,t:o.choice===-1?counts.indexOf(Math.min(...counts)):o.choice}
     publish()
    }
    if(s.phase==='play'&&m.score==null&&o.round===s.round&&Number.isInteger(o.score)&&o.score>=0&&o.score<=100){
     m.score=o.score;publish()
    }
   }else{
    if(o.seq<=seq)return
    seq=o.seq;seen=Date.now()
    const reset=s&&(o.round!==s.round||o.phase!=='play')
    s=o
    if(reset&&playing)stop()
    if(mine()&&mine().score!=null&&me.round===s.round){me.records[s.game]=Math.max(me.records[s.game]||0,mine().score);save()}
    draw()
   }
  }
  const stats=()=>s.teams.map((name,i)=>{
   const a=players().filter(m=>m.t===i),b=a.filter(m=>m.score!=null)
   const avg=a.length?Math.round(b.reduce((v,m)=>v+m.score,0)/a.length*10)/10:0
   return {name,i,count:a.length,n:b.length,avg,total:Math.round((s.total[i]+(s.phase==='play'?avg:0))*10)/10}
  })
  function ranks(){
   return '<h3>팀 순위 <small>　'+players().length+'명 참가</small></h3>'+stats().sort((a,b)=>b.total-a.total).map((r,i)=>'<div class="lrRank '+(mine()?.t===r.i?'lrMine':'')+'"><b>'+esc(r.name)+'</b><span>'+r.n+' / '+r.count+'명 제출</span><strong>'+r.total+'점</strong></div>').join('')+'<small>라운드별 팀 평균을 합산합니다. 미제출은 0점이며 한 사람당 첫 결과만 반영합니다.</small>'
  }
  const options=(list)=>list.map(g=>'<option value="'+g.id+'">'+esc(g.title)+'</option>').join('')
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
   el.textContent=ok?'● 연결됨':online?'진행자 신호 대기 중':'연결 중 · 지연되면 다른 네트워크로 전환하세요'
   el.style.color=ok?'#6eefd3':'#ffcb85'
   for(let id of ['lrStart','lrPlay','lrJoin'])if($('#'+id))$('#'+id).disabled=!ok||(id==='lrStart'&&!players().length)
  }
  function draw(){
   if(closed||playing)return
   status()
   if(!s)return
   const signature=[s.phase,s.round,!!mine(),me?.choice,mine()?.score,me?.score].join(':')
   if(last===signature){
    $('#lrRanks').innerHTML=ranks();status();return
   }
   last=signature
   const g=byId(s.game),waiting=s.phase==='wait',live=s.phase==='play',ended=s.phase==='end'
   const title=waiting?'참가자 모집 중':ended?'최종 순위':s.round+'라운드 · '+(live?'진행 중':'마감')
   let body='<small>'+title+'</small>'
   if(H){
    if(waiting){
     body+='<h2>QR로 입장하세요</h2><select id="lrTeam" aria-label="초대 팀"><option value="-1">공통 QR · 직접 선택 / 자동 배정</option>'+s.teams.map((t,i)=>'<option value="'+i+'">'+esc(t)+' 전용 QR</option>').join('')+'</select><div id="lrQR"></div>'+btn('Copy','초대 링크 복사')+'<p>QR을 누르면 확대됩니다. 진행자 탭을 열어 두세요. 첫 라운드 시작 시 명단이 잠깁니다.</p>'
    }else body+='<h2>'+esc(g.title)+'</h2><p>'+esc(g.desc||g.rules[0])+'</p>'
    if(!ended&&!live){
     body+='<label>다음 종목<select id="lrGame">'+editions.map(e=>'<optgroup label="'+esc(e.title)+'">'+options(e.list.map(byId))+'</optgroup>').join('')+'<optgroup label="전체 게임">'+options(games)+'</optgroup></select></label>'+btn('Start','라운드 시작','lrMain')
    }
    if(live)body+=btn('Finish','라운드 마감','lrMain')
    if(!ended&&!waiting&&!live)body+=btn('End','대전 종료')
   }else if(!mine()&&!ended){
    if(!waiting)body+='<h2>입장이 마감됐습니다</h2><p>이미 참가했다면 원래 참가한 탭으로 돌아가세요.</p>'
    else if(me.choice!=null)body+='<h2>입장 확인 중</h2><p>자동 재시도 중입니다. 최대 160명까지 등록됩니다.</p>'
    else body+='<h2>참가할 팀을 선택하세요</h2><select id="lrTeam" aria-label="참가 팀">'+(preferred<0?'<option value="-1">인원이 적은 팀으로 자동 배정</option>':'')+s.teams.map((t,i)=>preferred<0||preferred===i?'<option value="'+i+'">'+esc(t)+'</option>':'').join('')+'</select>'+btn('Join','팀 입장','lrMain')+'<small>'+notice+'</small>'
   }else if(mine()){
    body+='<h2>'+esc(s.teams[mine().t])+' · '+mine().n+'번</h2>'
    if(waiting)body+='<p>입장 완료! 진행자가 라운드를 열면 게임이 표시됩니다. 이 탭을 유지하세요.</p>'
    else{
     body+='<h3>'+esc(g.title)+'</h3>'
     if(mine().score!=null)body+='<h2>'+mine().score+'점 · 제출 완료</h2>'
     else if(!live)body+='<p>이번 라운드 미제출</p>'
     else if(me.round===s.round&&me.score!=null)body+='<p>'+me.score+'점 전송 중 · 연결되면 자동으로 다시 보냅니다.</p>'
     else body+='<ol>'+g.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ol>'+phoneInfo(g.id)+btn('Play','게임 시작','lrMain')
    }
   }
   $('#lrContent').innerHTML=body
   $('#lrRanks').innerHTML=ranks()
   if(H&&waiting){
    $('#lrTeam').value=qrTeam;qr()
    $('#lrQR').onclick=()=>{const dialog=document.createElement('dialog');dialog.className='lrZoom';dialog.innerHTML='<b>'+esc($('#lrTeam').selectedOptions[0].text)+'</b>'+$('#lrQR').innerHTML+'<span>눌러서 닫기</span>';root.append(dialog);dialog.onclose=()=>dialog.remove();dialog.onclick=()=>dialog.close();dialog.showModal()}
    $('#lrTeam').onchange=e=>{qrTeam=+e.target.value;qr()}
    $('#lrCopy').onclick=async e=>{try{await navigator.clipboard.writeText(invite);e.target.textContent='링크 복사 완료';setTimeout(()=>e.target.textContent='초대 링크 복사',1800)}catch{prompt('초대 링크를 복사하세요',invite)}}
   }
   if($('#lrGame')){
    $('#lrGame').value=selected
    $('#lrGame').onchange=e=>{selected=+e.target.value}
    $('#lrStart').onclick=()=>{if(!players().length||!byId(selected))return;s.game=selected;s.round++;s.phase='play';for(const m of players())delete m.score;publish()}
   }
   if($('#lrFinish'))$('#lrFinish').onclick=()=>{
    if(players().some(m=>m.score==null)&&!confirm('아직 제출하지 않은 참가자는 0점으로 처리합니다. 마감할까요?'))return
    s.total=stats().sort((a,b)=>a.i-b.i).map(r=>r.total);s.phase='done';publish()
   }
   if($('#lrEnd'))$('#lrEnd').onclick=()=>{if(confirm('대전을 종료하고 최종 순위를 표시할까요?')){s.phase='end';publish()}}
   if($('#lrJoin'))$('#lrJoin').onclick=()=>{me.choice=+$('#lrTeam').value;save();send();draw()}
   if($('#lrPlay')){
    refresh()
    $('#lrPlay').onclick=()=>{
     const round=s.round
     playing=true;root.hidden=true;sound()
     play(g,{team:s.teams[mine().t],teams:s.teams,records:me.records,finish(score){
      if(!playing||s.round!==round||s.phase!=='play')return
      me.round=round;me.score=score;save();send();queueMicrotask(()=>{if(playing)stop()})
     }},()=>{playing=false;$('#lobby').hidden=true;root.hidden=false;last='';draw();scrollTo(0,0)})
    }
   }
   status()
  }
  show('<div id="lrNet" role="status">연결 중…</div><div class="lrGrid"><article id="lrContent"><h2>진행자 연결 중</h2><p>방이 열려 있는지 확인하세요. 연결을 자동으로 재시도합니다.</p></article><article id="lrRanks"></article></div>')
  $('#lrExit').onclick=async()=>{
   if(!H&&me.choice!=null&&s?.phase!=='end'&&!confirm('이 탭에서 나갈까요? 같은 탭에서 초대 링크를 다시 열면 재접속할 수 있어요.'))return
   if(H&&s.phase!=='end'){
    if(!confirm('진행자 방을 닫으면 모든 참가자의 대전이 끝납니다. 종료할까요?'))return
    if(s.phase==='play')s.total=stats().sort((a,b)=>a.i-b.i).map(r=>r.total)
    s.phase='end';draw();await send()
   }
   hide()
  }
  const resume=()=>{if(!document.hidden){send();status()}}
  document.addEventListener('visibilitychange',resume)
  clean=()=>{closed=true;clearInterval(tick);clearTimeout(dirty);document.removeEventListener('visibilitychange',resume);net?.close();stop()}
  net=connect(key,priv,verify,topic,H,receive,n=>{online=n;status();if(n)send()})
  draw()
  tick=setInterval(()=>{status();if(H||!mine()||age()>12000||(s.phase==='play'&&me.round===s.round&&mine()?.score==null))send()},H?4000:3200)
 }
 window.addEventListener('hashchange',()=>{if(/^#(join|host)=/.test(location.hash))location.reload()})
 const join=location.hash.match(/^#join=([\w-]{43})\.([\w-]{87})\.(-1|[0-7])$/)
 const host=location.hash.match(/^#host=([\w-]{12})$/)
 if(join)run({secret:join[1],pub:join[2]},null,+join[3]).catch(error)
 else if(host&&read(host[1]))run(read(host[1]),host[1]).catch(error)
 else if(/^#(join|host)=/.test(location.hash))error()
}
