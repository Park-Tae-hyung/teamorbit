import {createMusic} from './music7.js?v=7'
import {editions,buildGames,keysFor,keySymbols} from './episodes.js?v=7'
import {programs} from './programs.js'
import {devices,extra,deviceLabel,phone,phoneInfo} from './devices.js'
import {cloth,mount as clothRun} from './games/cloth.js?v=7'
import {icon} from './assets/icons.js'
import * as sports from './games/sports.js?v=7'
import * as brain from './games/brain.js?v=7'
import * as strategy from './games/strategy.js?v=7'
import * as creative from './games/creative.js?v=7'
import * as mystery from './games/mystery.js?v=7'
import * as party from './games/party.js?v=7'
import * as arcade from './games/arcade.js?v=7'
import * as retro from './games/retro.js?v=7'
import * as flight from './games/flight.js?v=7'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const esc=t=>String(t??'').replace(/[<>&"']/g,v=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[v]))
const modules=[sports,brain,strategy,creative,mystery,party,arcade,retro,flight]
const categories=['전체','3D 게임','2D 게임','휴대폰 센서','영상 자료','스포츠','두뇌·퀴즈','추리·탐험','전략','파티·리듬','창작·소통']
const cats=['스포츠','두뇌·퀴즈','전략','창작·소통','추리·탐험','파티·리듬','3D 게임','두뇌·퀴즈','3D 게임']
const first=[120,126,40,92,114,37,110,113,43,108,62,42,100,80,38,123,97,75,89,44,63,118,106,59,124,55,103,71,48,96,91,83,52,111,99,74,102]
const highlights=[113,120,40,92,114]
const tagline=['장애물을 피해 부스터를 모으고, 우주 트랙을 질주하세요.','얼음을 쓸고 회전을 조절해 스톤을 정중앙에 붙여 보세요.','주사위를 굴리고, 퀴즈를 풀어 별들의 길을 탐험하세요.','섬 곳곳에 숨은 단서를 이어 보물 상자를 열어 보세요.','비트에 맞춰 손끝으로 나만의 무대를 완성하세요.']
const subtype=['3D 레이싱','3D 스포츠','보드 퀴즈','보물찾기','리듬 게임']
const games=modules.flatMap((m,n)=>m.games.map(g=>({...g,run:m.mount,cat:g.id===71?'파티·리듬':cats[n],dimension:m===sports||[113,75,53,62,70,97,123,40].includes(g.id),art:'assets/cards/'+g.id+'.webp'})))
const altGame={...cloth,id:126,run:clothRun,cat:'협동 미션',dimension:true,art:'assets/cards/126.webp'}
games.push(altGame)
const byId = id=>games.find(g=>g.id===Number(id))||custom.get(+id)
const order=id=>first.includes(id)?first.indexOf(id):first.length+((id*67)%89)
games.sort((a,b)=>order(a.id)-order(b.id))
const tags={120:'겨울 운동회',40:'주사위 보드게임 마블',37:'사건 추리',114:'디제이 음악',110:'농구',108:'축구',113:'자동차 레이싱 경주 스피드',42:'음악 작곡 아이돌 프로젝트',48:'블록',55:'해커톤 웹앱',64:'영화 제작',69:'AI',92:'보물찾기',125:'보물찾기',56:'요원',103:'방탈출',81:'방탈출',104:'숨은 그림 찾기',61:'여행',62:'잠수함',60:'영웅',76:'주식 투자',46:'투자',50:'경영',106:'웹툰',124:'댄스',119:'노래',71:'우주선',38:'미니게임',75:'우주 비행',59:'시장 경영',73:'소통',89:'땅따먹기',99:'20',45:'운동회',88:'올림픽',111:'블록',84:'흑백운동회',83:'장애물 운동회',91:'반응속도',90:'볼링',87:'소통',118:'투표',116:'시간',70:'생존',101:'인공지능',43:'AI 인공지능',82:'친해지기'}
const themes={37:'프로파일링 수사 추리',38:'팀 만남 연말 모임 파티',39:'두뇌 부활',41:'서바이벌',43:'사람 대 인공지능 human vs ai',44:'운칠기삼 운 실력',47:'커스텀 퀴즈쇼',49:'브레인 색상 기억',52:'두뇌 기억력',53:'코드네임 비콘 미션',54:'두뇌 사고력',56:'에이전트',57:'능력 팀원',58:'극한도전 회로',59:'9개 마켓 시장 경영',61:'미션 트립',62:'잠수정 구조 시그널',63:'사건 추리 크라임',65:'흑백팀 미션',66:'소통 협력 언어',67:'여행 미션 트립',68:'레크리에이션 짝 만들기',69:'인공지능 활용 교육',70:'좀비 안개 탈출',73:'빌런 소통',74:'서바이벌 신호등',75:'오락실 도킹',77:'집단지성 팀원',78:'랜덤 게임',79:'리더십 딜레마',80:'구슬 모으기',81:'대탈출',83:'체육대회',85:'운동회 피지컬',86:'퀴즈 초성',87:'공감 퀴즈',89:'영토',90:'레트로 챌린지',91:'스코어 도전',93:'라디오쇼 사연',94:'애드립 퀴즈',95:'인생 시뮬레이션',96:'타임 미션',97:'메타버스',98:'범인 추리',99:'두뇌 문제',100:'운동회',101:'가짜 뉴스',102:'어워드 시상',103:'엑시트 탈출',104:'찾아라 숨은 로봇',105:'가치 약속',107:'브레인 퀴즈',108:'챔피언스리그',109:'핑거게임',110:'스타 선수권',111:'브릭',112:'운동회 초이스 챌린지',113:'커스텀 레이스',115:'시그널',116:'시간 전략',117:'퀴즈 팀플',118:'팀버튼',119:'복면 가수',121:'카운트다운',122:'브레인 100점 퀴즈',124:'스트릿 댄스',125:'좌표 보물찾기'}
const saved=()=>{try{return JSON.parse(localStorage.getItem('teamorbit-1'))||{}}catch{return {}}}
const state={teams:['블루 팀','레드 팀'],scores:[],favorites:[],muted:false,...saved()}
const save=()=>{try{localStorage.setItem('teamorbit-1',JSON.stringify(state))}catch{toast('이 브라우저에서는 이번 세션에만 기록됩니다.')}}
let notice
function toast(t){clearTimeout(notice);$('#toast').textContent=t;$('#toast').className='show';notice=setTimeout(()=>$('#toast').className='',2000)}
let audio
function getContext(){
 if(state.muted)return null
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.state==='suspended'||audio.state==='interrupted')audio.resume().catch(()=>{})
  return audio
 }catch{return null}
}
const music=createMusic({getContext,muted:()=>state.muted})
function wakeAudio(){
 if(audio&&audio.state!=='running'&&!state.muted){getContext();music.sync()}
}
document.addEventListener('pointerdown',wakeAudio,{passive:true,capture:true})
document.addEventListener('keydown',wakeAudio,true)
function sound(k='tap'){
 if(state.muted)return
 try{if(!getContext())return
 const notes=({tap:[632],win:[523,659,784,1046],lose:[212,153],hit:[392,784]})[k]||[630]
 notes.forEach((n,i)=>{const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.074;osc.frequency.value=n;osc.type=k==='lose'?'triangle':'sine';osc.connect(gain).connect(audio.destination);gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.06,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+.17);osc.start(t);osc.stop(t+.19)})
 }catch{}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let firstPaint=true,slide=0,paused=reduced,category=0,favs=false,active=null,controller=null,currentTeam=0,scrollY0=0,done=false,lastChange=performance.now()
const modal=$('#modal')
let runningEpisode=false
let edition=null,epTeam=0,epSingle=null,epStart=0
const edFor=id=>editions.find(e=>e.id===Number(id))
const custom=buildGames(id=>games.find(g=>g.id===id))
const epScore=(name)=>{const rec={};for(const s of state.scores)if(s.team===name)rec[s.id]=Math.max(s.score,rec[s.id]||0);return rec}
const epCards=$('#epCards')
const epHome=$('#epHome'),studio=$('#studio'),main=$('#lobby>main')
const epMode=$('#epMode')
epCards.innerHTML=editions.map(e=>'<button data-series="'+e.id+'" style="--theme:'+e.color+'" aria-label="'+e.title+'"><img src="'+e.art+'" alt=""><span class="epNumber">0'+(e.i+1)+'</span><div class="epText"><small>'+e.kind+'</small><strong>'+e.title+'</strong><span>'+e.count+icon('ChevronRight',17)+'</span></div></button>').join('')
function epSwitch(recommend){
 $('.hero').hidden=!recommend;epCards.hidden=recommend
 $('#epHeading').textContent=recommend?'오늘의 추천':'스페셜 프로그램'
 epMode.innerHTML=(recommend?'프로그램 4종':'추천 게임')+icon('ChevronRight',17)
 if(recommend)showSlide(0)
}
epMode.onclick=()=>epSwitch(!epCards.hidden)
epSwitch(false)
function epHide(){
 edition=null;epSingle=null;studio.hidden=true;main.hidden=false
 if(location.hash.startsWith('#program-'))history.replaceState(null,'',location.pathname+location.search)
}
function epOpen(id,jump=true){
 const e=edFor(id);if(!e)return
 edition=e;epTeam=Math.min(epTeam,state.teams.length-1);studio.hidden=false;main.hidden=true
 if(jump)window.scrollTo(0,0)
 const rec=epScore(state.teams[epTeam]),keys=keysFor(state.teams[epTeam])
 const count=e.list.filter(v=>rec[v]!=null).length
 const line=({39:'점수 50점 이상인 앞 경기마다 결승 기회가 하나씩 늘어요.',38:'한 기기로 응원 투표를 하고, 팀별 성공 횟수를 겨뤄요.',40:'입체 보드에서 아홉 미션에 도전하거나 한 유형씩 연습해요.',125:'실내 지도 또는 야외 GPS를 이용해요. 팀별로 금고 암호가 달라요.'})[id]
 const header=({39:'두뇌 대결',38:'팀 대항전',40:'보드 게임',125:'탐험 경로'})[id]
 const numbers=e.id===125?'<div class="epKeys">'+[301,125,302].map((k,j)=>'<b>'+keySymbols[j]+' '+(rec[k]==null?'?':keys[j])+'</b>').join('')+'</div>':''
 const tile=(v,j)=>{
   const g=byId(v)
   return '<button class="epItem" data-activity="'+v+'"><span class="epSquare">'+icon(g.icon,25)+'</span><span class="epItemTxt"><small>'+String(j+1).padStart(2,'0')+'　·　약 '+g.mins+'분'+(rec[v]!=null?'　·　최고 '+rec[v]+'점':'')+'</small><b>'+g.title+'</b><span>'+g.desc+'</span></span>'+icon('ChevronRight',18)+'</button>'
 }
 const first=e.path.find(v=>rec[v]==null)??e.path[0]
 const name=first!==e.path[0]&&[39,125].includes(e.id)?byId(first).title+' 이어하기':({39:'첫 매치 시작',38:'랜덤 5종 시작',40:'주사위 보드 시작',125:'탐험 시작'})[id]
 studio.style.setProperty('--theme',e.color)
 studio.innerHTML='<div class="epNav"><button data-act="home">'+icon('ChevronLeft',18)+'프로그램 목록</button><span>'+editions.map(x=>'<button data-series="'+x.id+'" aria-pressed="'+(e===x)+'">'+x.title+'</button>').join('')+'</span></div>'+
 '<div class="epBanner" style="--poster:url('+e.art+')"><div><small>PROGRAM　0'+(e.i+1)+'　 /　 '+e.kind+'</small><h1>'+e.title+'</h1><p>'+e.desc+'</p><button class="primary playIcon" data-activity="'+first+'">'+icon('Play',18)+name+'</button></div></div>'+
 '<div class="epTeam"><div><label>참가 팀<select id="epPick" aria-label="참가 팀">'+state.teams.map((t,i)=>'<option value="'+i+'" '+(epTeam===i?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><button data-act="teams">'+icon('UsersRound',17)+'팀 설정</button></div><div>'+numbers+'<b>'+count+' / '+e.list.length+' 완료</b><progress max="'+e.list.length+'" value="'+count+'"></progress></div></div>'+
 '<h2>'+header+'</h2><p>'+line+'</p><div class="epItems">'+e.path.map(tile).join('')+'</div>'+
 (e.list.length>e.path.length?'<h2>'+(e.id===38?'미니게임 21종':'유형별 퀴즈 9종')+'</h2><p>'+(e.id===38?'원하는 종목을 하나씩 골라 기록을 남기세요.':'유형마다 세 문제씩 풀 수 있어요.')+'</p><div class="epItems epSmall">'+e.list.slice(e.path.length).map(tile).join('')+'</div>':'')+
 '<div class="epFoot"><b>진행 안내</b><p>한 기기를 팀별로 번갈아 사용해요. 완료 여부와 최고점은 이 브라우저에 저장돼요. 같은 팀 이름으로 돌아오면 기록이 이어져요.</p><p>플레이워크의 현장 프로그램에서 착안한 팀오빗 버전입니다. 문제 출제와 채점에는 기기 안의 규칙과 연습용 봇을 사용해요.</p>'+openLink(programs[e.id].url,'현장 프로그램 안내')+'</div>'
 $('#epPick').onchange=ev=>{epTeam=+ev.target.value;epOpen(e.id,false)}
 $$('nav button').forEach(b=>b.classList.toggle('chosen',b.dataset.act==='home'))
}
function epEnter(id){
 if(active||!edFor(id))return
 if(modal.open)modal.close()
 if(location.hash!=='#program-'+id)history.pushState(null,'','#program-'+id)
 epOpen(+id)
}
function epDialog(id,n=epTeam){
 const g=byId(id)
 if(!edition?.list.includes(g.id))return
 epSingle=g;epStart=n
 const e=edition
 pop(g.title,'<div class="epIntro" style="--theme:'+e.color+'"><small>'+e.title+'　·　약 '+g.mins+'분</small><p>'+esc(g.desc)+'</p>'+steps(g)+phoneInfo(g.id)+'<div class="epGo"><span>'+icon('UsersRound',18)+esc(state.teams[n])+'</span><button class="primary playIcon" data-act="epLaunch">'+icon('Play',18)+'시작하기</button></div></div>')
 phone.refresh()
}
function epFinish(g,n,score,summary,root){
 const e=edition,team=state.teams[n],index=e.list.indexOf(g.id),rec=epScore(team)
 let next=e.list[index+1]
 if(g.id===221||g.id===222||g.id===40)next=null
 let progress=''
 const k=[301,125,302].indexOf(g.id)
 if(k!==-1)progress='<div class="courseTotal">열쇠 획득　'+keySymbols[k]+'　'+keysFor(team)[k]+'</div>'
 if(g.id===204||g.id===303)progress='<div class="courseTotal">팀 최고점 합계　'+e.path.reduce((a,v)=>a+(rec[v]||0),0)+' / '+e.path.length*100+'점</div>'
 root.innerHTML='<section class="resultbox"><div><span class="bigicon">'+icon('Trophy',56)+'</span><h2>'+esc(team)+' · '+g.title+'</h2><div class="points">'+score+'점</div><p>'+esc(summary)+'</p>'+progress+(next?'<div class="controls"><button class="primary" data-epnext="'+next+'">다음 · '+byId(next).title+icon('ChevronRight',18)+'</button></div>':'')+'<div class="controls"><button class="secondary" data-act="retry">다시 도전</button>'+(state.teams.length>1?'<button class="secondary" data-act="epOther">다음 팀 차례</button>':'')+'</div><button data-act="closegame">'+e.title+' 목록으로</button></div></section>'
 root.scrollTop=0
}


const isFav=id=>state.favorites.includes(id)
function heart(id,size=20){
 return '<button class="circle" data-fav="'+id+'" aria-label="'+esc(byId(id).title)+' 즐겨찾기" aria-pressed="'+isFav(id)+'">'+icon('Heart',size)+'</button>'
}
function changeFavorite(id){
 if(isFav(id))state.favorites=state.favorites.filter(n=>n!==id);else state.favorites.push(id)
 save();$$('[data-fav="'+id+'"]').forEach(el=>el.setAttribute('aria-pressed',isFav(id)))
 if(favs)catalog()
 if(!modal.open)toast(isFav(id)?'즐겨찾기에 추가했어요.':'즐겨찾기에서 삭제했어요.')
}
function showSlide(i){
 slide=(i+highlights.length)%highlights.length;lastChange=performance.now()
 const id=highlights[slide],g=byId(id)
 const bg=document.createElement('div');bg.className='heroBg';bg.style.backgroundImage='url("assets/'+(id===113?'hero':'banner'+id)+'.webp")'
 if(firstPaint&&!reduced)bg.style.animation='floatCar 15s ease-in-out infinite alternate'
 $('#backdrop').replaceChildren(bg)
 $('#heroCopy').innerHTML='<div class="heroTag"><span class="spark"><i></i><i></i><i></i></span>추천 게임<span class="line"></span><b>'+subtype[slide]+'</b></div><h1 class="'+(g.title.length>6?'long':'')+'">'+g.title+'</h1><p>'+tagline[slide]+'</p><div class="heroacts"><button class="primary playIcon" data-open="'+id+'">'+icon('Play',21)+'게임 시작</button>'+heart(id,24)+'</div>'
 if(!reduced&&!firstPaint)$('#heroCopy').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:420})
 $('#slidecount').innerHTML='<strong>0'+(slide+1)+'</strong><i>/</i>05'
 $('#ticks').innerHTML=highlights.map((v,j)=>'<button class="'+(j===slide?'active':'')+'" data-slide="'+j+'" aria-label="'+byId(v).title+' 보기"></button>').join('')
 motionButton();firstPaint=false
}
function motionButton(){
 $('#motion').innerHTML=icon(paused?'Play':'Pause',16);$('#motion').setAttribute('aria-label',paused?'자동 재생':'자동 재생 정지')
 $('.heroBg').style.animationPlayState=paused?(firstPaint?'paused':'running,paused'):'running'
}
function motion(){
 const c=$('#trails'),ctx=c.getContext('2d')
 if(!ctx)return
 let time=0,last=0
 const sparks=Array.from({length:86},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
 function animate(t){
 requestAnimationFrame(animate)
 if(paused||active||edition||epCards.hidden===false||modal.open||document.hidden||scrollY>c.clientHeight||t-last<32){return}
 time+=Math.min(50,t-last);last=t
 if(t-lastChange>28000&&!$('.hero').matches(':focus-within'))showSlide(slide+1)
 const w=c.clientWidth,h=c.clientHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 ctx.clearRect(0,0,w,h)
 sparks.forEach(([x,y,r,v],k)=>{
  const p=(x+time*.000035*(.4+v*3))%1, gl= Math.sin(p*Math.PI)
  const sy=slide? h*(y-p*.14):h*(y+p*.17-.045),sx=w*(1-p)
  if(sx<w*.27||sy>h*.98)return
  ctx.globalAlpha=gl*(.4+.5*Math.sin(v+time*.002)**2)
  ctx.fillStyle=ctx.strokeStyle=k%4===0?'#ffaf65':k%2?'#6ceaff':'#e2d2ff'
  ctx.beginPath()
  if(!slide&&(y>.65||k%6===1)){ctx.lineWidth=.5+r;ctx.moveTo(sx,sy);ctx.lineTo(sx+r*26,sy-7*r);ctx.stroke()}
  else{ctx.arc(sx,sy,r*1.4+.25,0,2*Math.PI);ctx.fill()}
 })
 }
 requestAnimationFrame(animate)
}
function catalog(){
 topicView()
 const q=$('#search').value.toLowerCase().trim().split(/\s+/), sort=$('#sort').value
 $('.heading h2').textContent=favs?'즐겨찾기':'전체 게임'
 const list=games.filter(g=>(!favs||isFav(g.id))&&(topic<0||programOf(g).cats.includes(topic))&&(!category||(category===1?g.dimension:category===2?!g.dimension:category===3?!!deviceLabel(g.id):category===4?programOf(g).videos.length:g.cat===categories[category]))&&
 q.every(v=>[g.title,g.desc,g.cat,programOf(g).title,programOf(g).info,deviceLabel(g.id),g.id===126?'구슬 노란 천 협동 미션':'',g.dimension?'3D':'2D',tags[g.id]||'',themes[g.id]||'',...g.rules].join(' ').toLowerCase().replace(/\s/g,'').includes(v)))
 if(sort==='name')list.sort((a,b)=>a.title.localeCompare(b.title,'ko'))
 if(sort==='short')list.sort((a,b)=>a.mins-b.mins)
 if(sort==='recent'){const last=g=>state.scores.findLastIndex(s=>s.id===g.id);list.sort((a,b)=>last(b)-last(a))}
 $('#num').textContent=list.length
 $$('.pill').forEach((b,i)=>{b.classList.toggle('active',i===category);b.setAttribute('aria-pressed',i===category)})
 $('#grid').innerHTML=list.map((g,i)=>{
 let label=g.dimension?'<span class="badge">'+icon('Box',14)+'3D</span>':g.id===38?'<span class="badge new">21종</span>':''
 return '<article class="card"><button class="cardopen" data-open="'+g.id+'"><div class="cardart"><img src="'+g.art+'" alt="" loading="'+(i<10?'eager':'lazy')+'">'+label+(deviceLabel(g.id)?'<span class="sensorBadge">'+icon('Smartphone',14)+deviceLabel(g.id)+'</span>':'')+'</div><h3>'+g.title+'</h3><small class="refName">'+esc(programOf(g).title)+'</small><div class="gmeta">'+icon(g.icon,16)+g.cat+'<i></i>'+icon('Clock3',14)+'약 '+g.mins+'분</div></button>'+heart(g.id,18)+'</article>'
 }).join('')||'<div class="empty">'+icon(favs?'Heart':'Search',42)+'<h3>'+(favs&&!state.favorites.length?'아직 즐겨찾기가 비어 있어요':'조건에 맞는 게임이 없어요')+'</h3>'+(favs&&!state.favorites.length?'마음에 드는 게임에서 하트를 눌러 주세요.':'다른 분류를 선택하거나 검색어를 바꿔 보세요.')+'<button class="secondary" data-act="all">전체 게임 보기</button></div>'
}
function nav(target){
 epHide();if(target==='home')epSwitch(false)
 favs=target==='favorites';topic=-1;category=0;$('#search').value='';$('#sort').value='featured'
 catalog();$('#filters').scrollLeft=0
 $$('nav button').forEach(b=>b.classList.toggle('chosen',b.dataset.act===target))
 if(target==='home'){window.scrollTo({top:0,behavior:'instant'});showSlide(0)}else $('#catalog').scrollIntoView({block:'start'})
}
function pop(title,contents){
 modal.innerHTML='<div class="dialogcontent"><div class="dialoghead"><h2>'+title+'</h2><button class="circle" data-act="back" aria-label="닫기">'+icon('X',20)+'</button></div>'+contents+'</div>'
 modal.setAttribute('aria-label',title);if(!modal.open)modal.showModal();modal.scrollTop=0
}
const steps=g=>'<ol class="rules">'+g.rules.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'
let entering=false,selected,topic=-1,course=null,continuing=false,courseChoice=false
const topicNames=['AI','팀빌딩','체육행사','게임·레크레이션','소통','강의·교육','심리진단','리더십','힐링·테라피','문화·공예']
const topicNotes=['AI 활용법을 익히고, 예시 자료와 연습용 봇으로 사람과 AI의 판단을 비교해요.','역할을 나누고, 한 화면을 번갈아 조작하며 공동 목표를 달성해요.','화면에서 종목을 익히고, 현장 미션을 열어 실제 팀 경기로 이어 가세요.','짧은 대결과 퀴즈로 분위기를 풀어요. 팀 설정에서 순서를 정해 보세요.','각자 먼저 답을 고르고, 다른 답을 선택한 이유까지 들어 보세요.','상황을 읽고 팀이 선택한 해결책의 장단점을 이야기해요.','성향과 강점을 가볍게 돌아보는 대화용 활동이에요. 전문 심리 검사에는 사용할 수 없어요.','의사결정자를 번갈아 맡고, 결과에 가장 큰 영향을 준 선택을 돌아봐요.','승패에 대한 부담을 덜고 활동 중 가장 즐거웠던 순간을 나눠요.','사진·그림·음악으로 공동 작품을 만들고 서로의 표현을 감상해요.']
const programOf=g=>programs[g.id===126?113:g.id]
const gameIcon=(i)=>'<span class="topicimage" style="background-position:'+(([125,302,480,658,835][i%5]-84)*100/792)+'% '+(((i<5?110:358)-84)*100/372)+'%"></span>'
$('#topics').innerHTML=topicNames.map((t,i)=>'<button data-topic="'+i+'" aria-pressed="false">'+gameIcon(i)+'<span>'+t+'</span></button>').join('')
function topicView(){
 $$('#topics button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===topic)))
 $('#topicNote').hidden=topic<0
 $('#topicNote').innerHTML=topic<0?'':'<b>'+topicNames[topic]+'</b><span>'+topicNotes[topic]+'</span><button data-topic="-1" aria-label="분류 해제">'+icon('X',18)+'</button>'
}
const openLink=(link,text)=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+text+icon('ExternalLink',15)+'</a>'
function videoList(p){
 const head='<div class="sourceInfo"><b>현장 프로그램 · '+esc(p.title)+'</b><p>'+esc(p.info)+'</p><span>'+icon('UsersRound',16)+esc(p.people)+'　'+icon('Clock3',16)+esc(p.time)+'</span>'+openLink(p.url,'플레이워크에서 보기')+'</div>'
 const list=p.videos.map((v,n)=>{
 const scene=v.url.includes('zkxEb-lIGNM')
 const title=(p.videos.length>1?String(n+1).padStart(2,'0')+'　':'')+(v.embedded?'프로그램 영상':'공식 채널 영상')
 return '<section class="ytrow">'+openLink(v.url,icon('CirclePlay',20)+title)+'<small>'+(scene?'장면 분석 · 25초':v.basis==='유튜브 영상 설명'?'영상 설명 요약':'진행표 요약')+'</small>'+(scene?'<div class="sceneList">'+[['0:01',1,'도면을 펴고 한 사람이 기록하며 다른 팀원이 위치를 짚어요.'],['0:09',9,'여럿이 노란 천의 가장자리를 잡고 높낮이를 조절하며 공을 굴려요.'],['0:13',13,'명찰을 단 팀원들이 야외 길을 따라 움직여요.'],['0:15',15,'공동 목표 보드 완성이 자막으로 안내돼요.'],['0:17',17,'진행자의 안내에 맞춰 객석이 함께 환호해요.']].map(([t,sec,s])=>'<div>'+openLink(v.url+'&t='+sec+'s',t)+'<span>'+s+'</span></div>').join('')+'</div><p class="minor">밸런스 랩은 천을 기울이는 장면에서 착안했어요. 경로와 점수 규칙은 웹게임용으로 설계했어요.</p>':'<p>'+esc(v.note)+'</p>')+'</section>'
 }).join('')
 return head+(list?'<h3>관련 유튜브 영상</h3>'+list:'<p class="minor">이 프로그램의 개별 영상은 확인하지 못했어요.</p>')+'<div class="channel">'+openLink('https://www.youtube.com/@mcyousung1','공식 채널 둘러보기')+'</div>'
}
function intro(id,team=0,ongoing=false){
 if(custom.has(+id)){epEnter(byId(id).series);return epDialog(+id,epTeam)}
 selected=byId(id);continuing=ongoing;courseChoice=false
 const g=selected,p=programOf(g),next=ongoing?course.ids.map(byId):[g,...p.related.map(byId)]
 const time=next.reduce((a,b)=>a+Number(b.mins),0)
 const offer=(g.id===113||g.id===126)&&!ongoing
 const alt=g.id===113?126:113
 const variant=edFor(g.id)&&!ongoing&&!active?'<button class="alternate" data-series="'+g.id+'"><img alt="" src="'+edFor(g.id).art+'"><span><small>프로그램 전체 보기</small>'+edFor(g.id).title+' · '+edFor(g.id).count+'</span>'+icon('ChevronRight',19)+'</button>':offer?'<button data-alt="'+alt+'" class="alternate"><img src="'+byId(alt).art+'" alt=""><span><small>'+(alt===126?'영상 속 협동 미션':'차선 변경 · 팀 릴레이')+'</small>'+byId(alt).title+'</span>'+icon('ChevronRight',19)+'</button>':''
 const courseTab=ongoing?'코스 '+(course.index+2)+'/3':'3종 코스'
 const stepsHTML='<div class="dtitle">'+icon(g.icon,19)+g.cat+' · '+(g.dimension?'3D':'2D')+'<span>'+icon('Clock3',17)+'약 '+g.mins+'분</span></div><h2>'+esc(g.title)+'</h2><p>'+esc(g.desc)+'</p>'
 const related='<p class="minor">'+(ongoing?'진행 중인 코스예요.':'한 팀이 이어서 도전해요. 게임마다 100점, 총 300점 만점이에요.')+'　약 '+time+'분</p>'+next.map((r,i)=>'<div class="courseRow '+(!ongoing||course.index+1!==i?'':'here')+'"><img src="'+r.art+'" alt=""><div><small>'+(i+1)+'단계 · '+(ongoing&&course.index>=i?course.scores[i]+'점':'약 '+r.mins+'분')+'</small><b>'+esc(r.title)+'</b><span>'+esc(r.desc)+'</span></div></div>').join('')
 modal.innerHTML='<div class="overview"><aside class="overviewArt" style="--poster:url('+g.art+')"><div><small>현장 프로그램</small><h3>'+esc(p.title)+'</h3><span>'+esc(p.people)+' · '+esc(p.time)+'</span><p>'+esc(p.info)+'</p>'+openLink(p.url,'원본 안내')+'</div></aside><div class="briefing"><button class="circle dclose" data-act="back" aria-label="닫기">'+icon('X',20)+'</button><div class="briefHeader">'+stepsHTML+'</div><div class="switcher">'+['게임 방법',courseTab,'진행 자료'+(p.videos.length?' · '+p.videos.length:'')].map((a,i)=>'<button data-page="'+i+'" aria-pressed="'+(i===0)+'">'+a+'</button>').join('')+'</div><div class="readPane"><div data-content="0">'+variant+steps(g)+phoneInfo(g.id)+'<div class="teamTip"><b>'+icon('Lightbulb',16)+'진행 팁</b>'+(g.id===126?'한 사람은 좌우 방향을, 다른 사람은 앞뒤 방향을 맡아요. 공의 속도가 빨라지면 먼저 멈출 신호를 정해요.':esc(p.tip))+'</div></div><div data-content="1" hidden>'+related+'</div><div data-content="2" hidden>'+videoList(p)+'</div></div><div class="launch controls"><label class="teamchoice"><select id="pick" aria-label="플레이할 팀" '+(ongoing?'disabled':'')+'>'+state.teams.map((s,i)=>'<option value="'+i+'" '+(i===team?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select>'+icon('ChevronDown',18)+'</label><button class="primary playIcon" data-act="start">'+icon('Play',18)+'<span>'+(ongoing?(course.index+2)+'단계 시작':'시작하기')+'</span></button>'+heart(g.id)+'</div></div></div>'
 modal.setAttribute('aria-label',g.title)
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;phone.refresh()
}
function page(i){
 courseChoice=i===1&&!continuing
 $$('.switcher button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $$('[data-content]').forEach((el,j)=>el.hidden=i!==j)
 $('.readPane').scrollTop=0
 if(!continuing)$('[data-act="start"] span').textContent=courseChoice?'코스 시작':'시작하기'
}

function setup(names=state.teams){
 pop('팀 설정','<p>한 기기에서 번갈아 플레이할 때 사용할 이름을 정하세요. 1팀부터 8팀까지 참가할 수 있어요.</p><form id="teamform"><div id="teamfields">'+names.map((v,i)=>'<div class="teamrow"><label for="tm'+i+'">'+(i+1)+'</label><input id="tm'+i+'" required maxlength="14" autocomplete="off" type="text" aria-label="'+(i+1)+'팀 이름" value="'+esc(v)+'"><button class="util" type="button" data-remove="'+i+'" aria-label="'+(i+1)+'팀 삭제" '+(names.length===1?'disabled':'')+'>'+icon('Minus',20)+'</button></div>').join('')+'</div><p id="teamerror" role="alert"></p><div class="controls"><button type="button" class="secondary" data-act="addteam" '+(names.length>=8?'disabled':'')+'>'+icon('Plus',18)+'팀 추가</button><button class="primary" type="submit">설정 저장</button></div><p class="minor">점수는 팀 이름별로 남아요. 이름을 바꾸면 새 팀으로 시작해요.</p></form>')
 $('#teamform').onsubmit=e=>{
 e.preventDefault();const teams=teamNames()
 if(teams.some(n=>!n)||new Set(teams).size!==teams.length){$('#teamerror').textContent='모든 팀의 이름을 서로 다르게 입력해 주세요.';return}
 state.teams=teams;save();if(edition)epOpen(edition.id,false);modal.close();toast(teams.length+'개 팀을 저장했어요.')
 }
}
const teamNames=()=>$$('#teamfields input').map(i=>i.value.trim())
function board(){
 const rows=state.teams.map(name=>{
 const best=new Map();for(const s of state.scores)if(s.team===name)best.set(s.id,Math.max(best.get(s.id)||0,s.score))
 return {name,count:best.size,total:[...best.values()].reduce((p,c)=>p+c,0)}
 }).sort((a,b)=>b.total-a.total)
 const rec=state.scores.slice(-12).reverse()
 pop('팀 순위','<p>게임마다 가장 높은 점수를 더해요. 같은 게임에 다시 도전해도 최고점만 반영돼요.</p>'+rows.map((r,i)=>'<div class="boardrow"><b>'+(rows.findIndex(t=>t.total===r.total)+1)+'위</b><span>'+esc(r.name)+'<small>'+r.count+'개 게임</small></span><strong>'+r.total+'점</strong></div>').join('')+(rec.length?'<h3>최근 기록</h3>'+rec.map(r=>'<button class="boardrow" style="width:100%;text-align:left" data-open="'+r.id+'">'+icon(byId(r.id).icon,22)+'<span>'+byId(r.id).title+'<small>'+esc(r.team)+'</small></span>'+r.score+'점</button>').join('')+'<button class="tiny" data-act="clear">기록 초기화</button>':'<p class="minor">게임을 마치면 이 기기에 결과가 기록돼요.</p>')+'<div class="controls"><button class="primary" data-act="back">닫기</button></div>')
}
function sync(){
 $$('.audio').forEach(b=>{b.innerHTML=icon(state.muted?'VolumeX':'Volume2');b.title=b.ariaLabel=state.muted?'소리 켜기':'소리 끄기'})
 $$('.fs').forEach(b=>{b.innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize',20);b.title=b.ariaLabel=document.fullscreenElement?'전체 화면 종료':'전체 화면';b.hidden=!document.fullscreenEnabled})
}
function begin(g,n,online=null){
 if(!active)scrollY0=window.scrollY
 controller?.abort();active=g;currentTeam=n;done=false;controller=new AbortController()
 const {signal}=controller,team=online?.team??state.teams[n]
 $('#lobby').hidden=true;$('#play').hidden=false
 $('#play').innerHTML='<div class="roundtop"><img alt="" src="assets/mark.svg"><strong>'+g.title+'</strong><span class="teamname">'+(course?(course.index+1)+'/3 · ':'')+esc(team)+'</span>'+(devices[g.id]?'<button class="util" aria-label="동작 설정" title="동작 설정" data-act="sensors">'+icon('Smartphone',21)+'</button>':'')+'<button class="audio util" data-act="sound"></button><button class="fs util" data-act="full"></button><button class="util" aria-label="플레이 방법" title="플레이 방법" data-act="help">'+icon('CircleHelp')+'</button><button class="circle" aria-label="게임 나가기" data-act="leave">'+icon('X',20)+'</button></div><section id="game" style="--cover:url('+g.art+')"></section>'
 sync();phone.refresh();const root=$('#game')
 music.game(g)
 signal.addEventListener('abort',()=>music.stop(),{once:true})
 function finish(score,summary=''){
  if(signal.aborted||done)return
  done=true;controller.abort();if(modal.open)modal.close()
  const sensorButton=$('.roundtop [data-act="sensors"]')
  if(sensorButton)sensorButton.hidden=true
  score=Math.round(Math.min(100,Math.max(0,Number(score)||0)))
  if(online){online.finish(score,summary);return}
  state.scores.push({id:g.id,team,score});save();sound(score>40?'win':'hit')
  if(runningEpisode)return epFinish(g,n,score,summary,root)
  const next=(n+1)%state.teams.length
  if(course)course.scores[course.index]=score
  const tally=course?'<div class="courseTotal">'+(course.index===2?'코스 완주':'코스 '+(course.index+1)+' / 3')+'　'+course.scores.reduce((a,b)=>a+b,0)+' / 300점</div>':''
  root.innerHTML='<section class="resultbox"><div><span class="bigicon">'+icon('Trophy',68)+'</span><h2>'+esc(team)+' · '+g.title+'</h2><div class="points">'+score+'점</div><p>'+esc(summary)+'</p>'+tally+'<div class="controls"><button class="secondary" data-act="retry">'+icon('RotateCcw',18)+'다시 도전</button>'+(course&&course.index<2?'<button class="primary" data-act="nextleg">다음 게임'+icon('ChevronRight',17)+'</button>':state.teams.length>1?'<button class="primary" data-act="nextteam">'+esc(state.teams[next])+' 차례</button>':'')+'</div><button data-act="closegame">게임 목록으로</button></div></section>'
  root.scrollTop=0
 }
 try{g.run({game:g.series===38||g.series===40?{...g,id:g.series}:g,records:online?.records??epScore(team),root,team,sensors:phone.bind(signal),teams:online?.teams??[...state.teams],signal,sound,bgm:true,progress:online?.progress,muted:()=>state.muted,finish})}catch(e){console.error(e);controller.abort();root.innerHTML='<div class="empty"><h3>게임 화면을 불러오지 못했어요.</h3><button class="primary" data-act="retry">다시 시도</button><button class="secondary" data-act="closegame">게임 목록으로</button></div>'}
}
function closegame(){
 controller?.abort();phone.stop();active=null;course=null;done=false;modal.close();$('#play').hidden=true;$('#play').replaceChildren();$('#lobby').hidden=false;runningEpisode=false;if(edition)epOpen(edition.id,false);catalog();sync();lastChange=performance.now();window.scrollTo(0,scrollY0);if(livePlaying){livePlaying=false;liveReturn()}
}
const actions={
 epLaunch:()=>{epTeam=epStart;runningEpisode=true;course=null;entering=true;try{modal.close();begin(epSingle,epTeam)}finally{entering=false}},
 epOther:()=>epDialog(active.id,(currentTeam+1)%state.teams.length),
 home:()=>nav('home'),all:()=>nav('all'),favorites:()=>nav('favorites'),records:board,teams:()=>setup(),top:()=>window.scrollTo(0,0),
 guide:()=>pop('이용 안내','<h3>한 화면에서 번갈아 즐기기</h3><p>팀 설정에서 이름을 정하고 게임 시작 전에 참가 팀을 선택하세요. 게임을 마치면 다음 팀에 차례를 넘길 수 있어요.</p><h3>활동 찾기</h3><p>아이콘을 누르면 해당 주제의 프로그램이 나와요. 같은 아이콘을 다시 누르면 분류가 해제돼요. 원래 행사 이름으로도 검색할 수 있어요. 게임에서 3종 코스를 선택하면 한 팀이 세 게임을 이어서 진행해요.</p><h3>휴대폰 사용</h3><p>동작 켜기를 누르고 권한을 허용하세요. 기울기 기준은 각도 맞춤으로 바꿀 수 있어요. 카메라·위치·마이크는 지원 게임에서 선택할 때만 사용하며 기기 내에서 처리해요. 센서가 없어도 화면 조작으로 즐길 수 있어요.</p><h3>기록과 즐겨찾기</h3><p>별도 계정 없이 현재 브라우저에 저장돼요. 브라우저 데이터를 지우면 기록도 함께 사라져요.</p><h3>게임과 창작 활동</h3><p>플레이워크가 공개한 워크숍 주제 89개를 응용한 웹게임과 활동 90종이에요. 커스텀 레이스에는 오빗 러시와 밸런스 랩이 있어요. 현장 인원과 시간은 원본 행사 기준이며, 웹게임에는 별도의 규칙을 적용했어요. 영상 자료에는 장면 분석과 영상 설명, 프로그램 진행표 중 무엇을 참고했는지 표시했어요. AI 관련 활동은 미리 준비한 예시와 기기 안에서 작동하는 규칙을 사용해요. 대화형 생성 AI 서비스에 입력 내용을 보내지 않아요.</p><p>3D 그래픽을 지원하지 않는 기기에서는 간소화한 화면이 표시될 수 있어요. 전체 화면 버튼은 지원하는 브라우저에만 나타나요.</p>'),
 motion:()=>{paused=!paused;lastChange=performance.now();motionButton()},prev:()=>showSlide(slide-1),next:()=>showSlide(slide+1),
 sound:()=>{state.muted=!state.muted;save();sync();music.sync();if(!state.muted)sound()},
 full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('이 환경에서는 전체 화면을 지원하지 않아요.')}sync()},
 back:()=>modal.close(),addteam:()=>{let n=teamNames();if(n.length<8){setup([...n,(n.length+1)+'팀']);$('#tm'+n.length).select()}},
 clear:()=>pop('모든 기록을 초기화할까요?','<p>이 브라우저의 전체 팀 점수를 삭제합니다. 삭제한 기록은 복원할 수 없어요.</p><div class="controls"><button class="secondary" data-act="records">취소</button><button class="primary" data-act="erase">기록 삭제</button></div>'),
 erase:()=>{state.scores=[];save();board();catalog()},
 start:()=>{
 const n=Number($('#pick').value)
 if(!continuing)course=courseChoice?{ids:[selected.id,...programOf(selected).related],index:0,scores:[]}:null
 else course.index++
 entering=true;try{modal.close();begin(selected,n)}finally{entering=false}
 },
 nextleg:()=>{intro(course.ids[course.index+1],currentTeam,true)},
 sensors:()=>{pop('휴대폰 동작',phoneInfo(active.id)+'<p class="minor">편하게 잡은 상태에서 연결하세요. 동작 정보는 기기에서만 처리해요. 게임이 끝나거나 화면을 벗어나면 연결을 꺼요. 설정 중에도 일부 게임의 시간은 흐를 수 있어요.</p><div class="controls"><button class="primary" data-act="back">돌아가기</button></div>');phone.refresh()},
 connect:()=>{if(phone.isOn()||phone.isPending())phone.stop();else phone.connect($('#gyro').dataset.mode)},
 zero:()=>phone.calibrate(),
 retry:()=>{modal.close();if(livePlaying)closegame();else begin(active,currentTeam)},nextteam:()=>{intro(course?course.ids[0]:active.id,(currentTeam+1)%state.teams.length);if(course)page(1)},
 help:()=>pop(active.title,steps(active)+'<p class="minor">일부 활동은 설명을 보는 중에도 시간이 흐릅니다.</p><div class="controls"><button class="primary" data-act="back">확인</button></div>'),
 leave:()=>done?closegame():pop('게임에서 나갈까요?','<p>지금까지 진행한 이번 판의 점수는 저장되지 않아요.</p><div class="controls"><button class="secondary" data-act="closegame">나가기</button><button class="primary" data-act="back">계속하기</button></div>'),closegame
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.closest('#game')&&!b.closest('.resultbox,.empty'))return
 const d=b.dataset
 if(d.series){epEnter(+d.series);return}
 if(d.activity){epDialog(+d.activity);return}
 if(d.epnext){epDialog(+d.epnext);return}
 if(d.topic!=null){
  topic=+d.topic===topic?-1:+d.topic;category=0;$('#search').value='';$('#filters').scrollLeft=0;catalog()
  if(topic>=0&&$('#grid').getBoundingClientRect().top>window.innerHeight*.67)$('#catalog').scrollIntoView({block:'start'})
  return
 }
 if(d.page!=null){page(+d.page);return}
 if(d.alt!=null){phone.stop();intro(+d.alt,+$('#pick').value);return}
 if(!('act' in d||'slide' in d||'category' in d||'open' in d||'remove' in d||'fav' in d))return
 if(d.act!=='sound')sound()
 if(d.act)actions[d.act]?.()
 else if(d.slide!=null)showSlide(+d.slide)
 else if(d.category!=null){category=Number(d.category);catalog();b.scrollIntoView({inline:'nearest',block:'nearest'})}
 else if(d.open){modal.close();intro(d.open)}
 else if(d.fav)changeFavorite(+d.fav)
 else if(d.remove!=null)setup(teamNames().filter((v,i)=>i!==Number(d.remove)))
})
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}})
modal.addEventListener('close',()=>{lastChange=performance.now();if(!entering&&!modal.open&&(!active||done))phone.stop()})
window.addEventListener('orbitNotice',e=>toast(e.detail))
document.addEventListener('fullscreenchange',sync)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active&&!modal.open&&!document.fullscreenElement){e.preventDefault();actions.leave()}})
$$('[data-i]').forEach(b=>b.innerHTML=icon(b.dataset.i))
$('#search').addEventListener('input',catalog);$('#sort').onchange=catalog
$('#filters').innerHTML=categories.map((c,i)=>'<button class="pill" data-category="'+i+'">'+icon(['LayoutGrid','Box','Layers3','Smartphone','ListVideo','Volleyball','BrainCircuit','Search','ChartNoAxesCombined','Music2','Palette'][i],18)+c+'</button>').join('')
catalog();showSlide(0);motion();sync()


// A direct link opens the instructions first. Device permissions always require a tap.
function deepLink(){
 const route=location.hash.match(/^#program-([0-9]+)$/)
 if(edition&&+route?.[1]!==edition.id){
   if(active)closegame()
   if(modal.open)modal.close()
   edition=null;studio.hidden=true;main.hidden=false;epSwitch(false);window.scrollTo(0,0)
 }
 if(route&&!active&&edFor(route[1])){epOpen(+route[1]);return}
 const m=location.hash.match(/^#game-(\d{2,3})$/)
 if(!active&&m&&byId(m[1])){phone.stop();intro(+m[1])}
}
window.addEventListener('hashchange',deepLink)
deepLink()

let livePlaying=false,liveReturn=()=>{}
import {rooms} from './room.js?v=7'
rooms({$,esc,byId,games,editions,sync,music,teams:()=>state.teams,setup,phoneInfo,refresh:()=>phone.refresh(),
 play(g,opts,back){
  course=null;runningEpisode=false;liveReturn=back;livePlaying=true
  begin(g,0,opts)
 },stop(){if(livePlaying)closegame();else phone.stop()},sound})

