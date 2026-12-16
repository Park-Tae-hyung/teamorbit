import {tracks} from './tracks9.js?v=9'
import {offer} from './vocal9.js?v=10'
import {createMusic} from './music9.js?v=10'
import {games,byId,categories,editions,programOf} from './catalog8.js?v=10'
import {events} from './league.js?v=10'
import {devices,phone,phoneInfo} from './devices.js?v=10'
import {icon} from './assets/icons.js'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const esc=t=>String(t??'').replace(/[<>&"']/g,v=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[v]))
const highlights=[113,120,511,521,402]
const tagline=['부스터를 모아 우주 트랙을 질주하세요.','스톤을 하우스 정중앙에 붙여 보세요.','빛나는 링을 던져 연속 득점을 노려요.','휴대폰을 흔들어 팝콘을 터뜨려요.','별이 판정선에 닿는 순간 리듬을 타세요.']
const subtype=['3D 레이싱','3D 스포츠','3D 링 토스','흔들기','리듬 게임']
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
function unmute(){if(state.muted){state.muted=false;sync();save()}}
function vocalOffer(g,start,anchor=start,teacher=false){
 offer(g,start,anchor,unmute,music.stop,teacher)
}
function wakeAudio(){
 if(audio&&audio.state!=='running'&&!state.muted){getContext();music.sync()}
}
document.addEventListener('pointerdown',wakeAudio,{passive:true,capture:true})
document.addEventListener('keydown',wakeAudio,true)
function sound(k='tap'){music.fx(k)}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let firstPaint=true,slide=0,paused=reduced,category=0,favs=false,active=null,controller=null,currentTeam=0,scrollY0=0,done=false,lastChange=performance.now()
const modal=$('#modal')
let runningEpisode=false
let edition=null,epTeam=0,epSingle=null,epStart=0
const edFor=id=>editions.find(e=>e.id===Number(id))
const epScore=(name)=>{const rec={};for(const s of state.scores)if(s.team===name&&byId(s.id))rec[s.id]=Math.max(s.score,rec[s.id]||0);return rec}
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
 const rec=epScore(state.teams[epTeam])
 const count=e.list.filter(v=>rec[v]!=null).length
 const line='한 팀씩 도전해 각 종목 최고점을 합산해요. 한 종목당 100점, 모두 500점 만점이에요.'
 const header='경기 순서',numbers=''
 const tile=(v,j)=>{
   const g=byId(v)
   return '<button class="epItem" data-activity="'+v+'"><span class="epSquare">'+icon(g.icon,25)+'</span><span class="epItemTxt"><small>'+String(j+1).padStart(2,'0')+'　·　약 '+g.mins+'분'+(rec[v]!=null?'　·　최고 '+rec[v]+'점':'')+'</small><b>'+g.title+'</b><span>'+g.desc+'</span></span>'+icon('ChevronRight',18)+'</button>'
 }
 const first=e.path.find(v=>rec[v]==null)??e.path[0]
 const name=first===e.path[0]?'첫 경기 시작':byId(first).title+' 이어하기'
 studio.style.setProperty('--theme',e.color)
 studio.innerHTML='<div class="epNav"><button data-act="home">'+icon('ChevronLeft',18)+'프로그램 목록</button><span>'+editions.map(x=>'<button data-series="'+x.id+'" aria-pressed="'+(e===x)+'">'+x.title+'</button>').join('')+'</span></div>'+
 '<div class="epBanner" style="--poster:url('+e.art+')"><div><small>PROGRAM　0'+(e.i+1)+'　 /　 '+e.kind+'</small><h1>'+e.title+'</h1><p>'+e.desc+'</p><button class="primary playIcon" data-activity="'+first+'">'+icon('Play',18)+name+'</button></div></div>'+
 '<div class="epTeam"><div><label>참가 팀<select id="epPick" aria-label="참가 팀">'+state.teams.map((t,i)=>'<option value="'+i+'" '+(epTeam===i?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><button data-act="teams">'+icon('UsersRound',17)+'팀 설정</button></div><div>'+numbers+'<b>'+count+' / '+e.list.length+' 완료</b><progress max="'+e.list.length+'" value="'+count+'"></progress></div></div>'+
 '<h2>'+header+'</h2><p>'+line+'</p><div class="epItems">'+e.path.map(tile).join('')+'</div>'+
 '<div class="epFoot"><b>동시에 대결하려면</b><p>상단의 교사 방 만들기를 누른 후 경기 편성에서 종목을 선택하세요. 학생들은 QR로 팀에 입장하고 자기 휴대폰으로 점수를 모아요.</p></div>'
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
 if(!g||!edition?.list.includes(g.id))return
 music.prepare(g)
 epSingle=g;epStart=n
 const e=edition
 pop(g.title,'<div class="epIntro" style="--theme:'+e.color+'"><small>'+e.title+'　·　약 '+g.mins+'분</small><p>'+esc(g.desc)+'</p>'+steps(g)+phoneInfo(g.id)+'<div class="epGo"><span>'+icon('UsersRound',18)+esc(state.teams[n])+'</span><button class="primary playIcon" data-act="epLaunch">'+icon('Play',18)+'시작하기</button></div></div>')
 vocalOffer(g,$('[data-act=epLaunch]'),$('.epGo'))
 phone.refresh()
}
function epFinish(g,n,score,summary,root){
 const e=edition,team=state.teams[n],index=e.list.indexOf(g.id),rec=epScore(team)
 let next=e.list[index+1]
 const progress='<div class="courseTotal">팀 최고점 합계　'+e.path.reduce((a,v)=>a+(rec[v]||0),0)+' / '+e.path.length*100+'점</div>'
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
 const bg=document.createElement('div');bg.className='heroBg'
 bg.style.backgroundImage='url("'+({113:'assets/hero.webp',120:'assets/banner120.webp',402:'assets/banner114.webp'}[id]||g.art)+'")'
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
 $('.heading h2').textContent=favs?'즐겨찾기':events[topic]?.name||'전체 게임'
 const list=games.filter(g=>(!favs||isFav(g.id))&&(topic<0||events[topic].picks.includes(g.id))&&
 (!category||(category===1?g.dimension:category===2?!g.dimension:g.controls.includes(categories[category])))&&
 q.every(v=>[g.title,g.desc,g.cat,programOf(g).title,...g.controls,g.dimension?'3D':'2D',...g.rules].join(' ').toLowerCase().replace(/\s/g,'').includes(v)))
 if(sort==='name')list.sort((a,b)=>a.title.localeCompare(b.title,'ko'))
 if(sort==='short')list.sort((a,b)=>a.mins-b.mins)
 if(sort==='recent'){const last=g=>state.scores.findLastIndex(s=>s.id===g.id);list.sort((a,b)=>last(b)-last(a))}
 $('#num').textContent=list.length
 $$('.pill').forEach((b,i)=>{b.classList.toggle('active',i===category);b.setAttribute('aria-pressed',i===category)})
 $('#grid').innerHTML=list.map((g,i)=>{
 const label='<span class="badge">'+icon(g.dimension?'Box':'Layers3',14)+(g.dimension?'3D':'2D')+'</span>'
 return '<article class="card"><button class="cardopen" data-open="'+g.id+'"><div class="cardart"><img src="'+g.art+'" alt="" loading="'+(i<10?'eager':'lazy')+'">'+label+(g.control?'<span class="sensorBadge">'+icon('Smartphone',14)+g.control+'</span>':'')+'</div><h3>'+g.title+'</h3><small class="refName">'+esc(programOf(g).title)+'</small><div class="gmeta">'+icon(g.icon,16)+g.cat+'<i></i>'+icon('Clock3',14)+'약 '+g.mins+'분</div></button>'+heart(g.id,18)+'</article>'
 }).join('')||'<div class="empty">'+icon(favs?'Heart':'Search',42)+'<h3>'+(favs&&!state.favorites.some(byId)?'아직 즐겨찾기가 비어 있어요':'조건에 맞는 게임이 없어요')+'</h3>'+(favs&&!state.favorites.some(byId)?'마음에 드는 게임에서 하트를 눌러 주세요.':'다른 분류를 선택하거나 검색어를 바꿔 보세요.')+'<button class="secondary" data-act="all">전체 게임 보기</button></div>'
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
const topicNames=events.map(e=>e.name),topicNotes=events.map(e=>e.desc)
const gameIcon=i=>'<img class="eventThumb" src="'+byId([522,513,113,521,402,532,525,100,531,504][i]).art+'" alt="">'
$('#topics').innerHTML=topicNames.map((t,i)=>'<button data-topic="'+i+'" aria-pressed="false">'+gameIcon(i)+'<span>'+t+'</span></button>').join('')
function topicView(){
 $$('#topics button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===topic)))
 $('#topicNote').hidden=topic<0
 $('#topicNote').innerHTML=topic<0?'':'<b>'+topicNames[topic]+'</b><span>'+topicNotes[topic]+'</span><button data-topic="-1" aria-label="분류 해제">'+icon('X',18)+'</button>'
}
const openLink=(link,text)=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+text+icon('ExternalLink',15)+'</a>'
function videoList(p){
 return '<div class="sourceInfo"><b>QR 대전 · '+esc(p.title)+'</b><p>교사가 방을 열고 행사와 경기 수를 선택해요. 각자 휴대폰으로 QR을 스캔하고 팀을 골라 입장하세요.</p><p>게임을 끝내면 점수가 자동으로 제출돼요. 교사가 경기를 마칠 때까지 결과 화면을 유지하세요.</p><span>'+icon('Music2',18)+' Suno · '+p.song+'</span></div>'+
 (p.source?'<div class="channel">'+openLink(p.source[0],'참고 활동 · '+p.source[1])+'</div>':'')
}
function intro(id,team=0,ongoing=false){
 selected=byId(id);if(!selected)return;music.prepare(selected);continuing=ongoing;courseChoice=false
 const g=selected,p=programOf(g),next=ongoing?course.ids.map(byId):[g,...p.related.map(byId)]
 const time=next.reduce((a,b)=>a+Number(b.mins),0)
 const offer=(g.id===113||g.id===126)&&!ongoing
 const alt=g.id===113?126:113
 const variant=edFor(g.id)&&!ongoing&&!active?'<button class="alternate" data-series="'+g.id+'"><img alt="" src="'+edFor(g.id).art+'"><span><small>프로그램 전체 보기</small>'+edFor(g.id).title+' · '+edFor(g.id).count+'</span>'+icon('ChevronRight',19)+'</button>':offer?'<button data-alt="'+alt+'" class="alternate"><img src="'+byId(alt).art+'" alt=""><span><small>'+(alt===126?'기울기 · 밸런스':'차선 변경 · 팀 릴레이')+'</small>'+byId(alt).title+'</span>'+icon('ChevronRight',19)+'</button>':''
 const courseTab=ongoing?'코스 '+(course.index+2)+'/3':'3종 코스'
 const stepsHTML='<div class="dtitle">'+icon(g.icon,19)+g.cat+' · '+(g.dimension?'3D':'2D')+'<span>'+icon('Clock3',17)+'약 '+g.mins+'분</span></div><h2>'+esc(g.title)+'</h2><p>'+esc(g.desc)+'</p>'
 const related='<p class="minor">'+(ongoing?'진행 중인 코스예요.':'한 팀이 이어서 도전해요. 게임마다 100점, 총 300점 만점이에요.')+'　약 '+time+'분</p>'+next.map((r,i)=>'<div class="courseRow '+(!ongoing||course.index+1!==i?'':'here')+'"><img src="'+r.art+'" alt=""><div><small>'+(i+1)+'단계 · '+(ongoing&&course.index>=i?course.scores[i]+'점':'약 '+r.mins+'분')+'</small><b>'+esc(r.title)+'</b><span>'+esc(r.desc)+'</span></div></div>').join('')
 modal.innerHTML='<div class="overview"><aside class="overviewArt" style="--poster:url('+g.art+')"><div><small>추천 행사</small><h3>'+esc(p.title)+'</h3><span>'+esc(p.people)+' · '+esc(p.time)+'</span><p>'+esc(p.info)+'</p>'+'<strong class=trackName>♫ '+p.song+'</strong>'+'</div></aside><div class="briefing"><button class="circle dclose" data-act="back" aria-label="닫기">'+icon('X',20)+'</button><div class="briefHeader">'+stepsHTML+'</div><div class="switcher">'+['게임 방법',courseTab,'팀 대전'].map((a,i)=>'<button data-page="'+i+'" aria-pressed="'+(i===0)+'">'+a+'</button>').join('')+'</div><div class="readPane"><div data-content="0">'+variant+steps(g)+phoneInfo(g.id)+'<div class="teamTip"><b>'+icon('Lightbulb',16)+'진행 팁</b>'+(g.id===126?'한 사람은 좌우 방향을, 다른 사람은 앞뒤 방향을 맡아요. 공의 속도가 빨라지면 먼저 멈출 신호를 정해요.':esc(p.tip))+'</div></div><div data-content="1" hidden>'+related+'</div><div data-content="2" hidden>'+videoList(p)+'</div></div><div class="launch controls"><label class="teamchoice"><select id="pick" aria-label="플레이할 팀" '+(ongoing?'disabled':'')+'>'+state.teams.map((s,i)=>'<option value="'+i+'" '+(i===team?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select>'+icon('ChevronDown',18)+'</label><button class="primary playIcon" data-act="start">'+icon('Play',18)+'<span>'+(ongoing?(course.index+2)+'단계 시작':'시작하기')+'</span></button>'+heart(g.id)+'</div></div></div>'
 modal.setAttribute('aria-label',g.title)
 if(!modal.open)modal.showModal()
 vocalOffer(g,$('#modal [data-act=start]'),$('#modal .launch'))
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
 const best=new Map();for(const s of state.scores)if(s.team===name&&byId(s.id))best.set(s.id,Math.max(best.get(s.id)||0,s.score))
 return {name,count:best.size,total:[...best.values()].reduce((p,c)=>p+c,0)}
 }).sort((a,b)=>b.total-a.total)
 const rec=state.scores.filter(r=>byId(r.id)).slice(-12).reverse()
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
 const teamColor=online?.teamColor??['#6fb6ff','#ff7986','#52e7bb','#ffd571','#c599ff','#ff995e','#58deff','#ff90ce'][n%8]
 $('.roundtop .teamname').style.setProperty('--team9',teamColor)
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
 try{g.run({game:g,teamColor,listening:music.listening,songTime:music.songTime,downbeat:music.downbeat,records:online?.records??epScore(team),root,team,sensors:phone.bind(signal),teams:online?.teams??[...state.teams],signal,sound,bgm:true,progress:online?.progress,muted:()=>state.muted,finish})}catch(e){console.error(e);controller.abort();root.innerHTML='<div class="empty"><h3>게임 화면을 불러오지 못했어요.</h3><button class="primary" data-act="retry">다시 시도</button><button class="secondary" data-act="closegame">게임 목록으로</button></div>'}
}
function closegame(){
 controller?.abort();phone.stop();active=null;course=null;done=false;modal.close();$('#play').hidden=true;$('#play').replaceChildren();$('#lobby').hidden=false;runningEpisode=false;if(edition)epOpen(edition.id,false);catalog();sync();lastChange=performance.now();window.scrollTo(0,scrollY0);if(livePlaying){livePlaying=false;liveReturn()}
}
function soundcheck(){
 if(active||modal.open)return
 const list=tracks.map(t=>'<div class="track9"><img loading="lazy" alt="" src="'+byId(t.ids[0]).art+'"><div><strong>'+esc(t.title)+'</strong><small>'+esc(t.genre)+' · '+t.bpm+' BPM</small><p>'+t.ids.map(id=>esc(byId(id).title)).join(' · ')+'</p></div><div class="mix9"><button aria-label="'+esc(t.title)+' 연주곡 듣기" aria-pressed="false">'+icon('Play',14)+' 연주</button>'+openLink(t.url,'Suno')+'</div></div>').join('')
 pop('Suno 음악실','<p>보컬 12곡과 게임용 연주곡 12곡을 준비했어요. Suno에서 보컬을 듣거나 연주 버튼으로 이곳에서 미리 들어 보세요. BPM은 연주곡 기준이에요.</p><div class="album9">'+list+'</div>')
 let selected=-1
 const buttons=$$('.album9 button')
 function toggle(i){
  if(selected===i||i<0){music.stop();selected=-1}
  else{unmute();selected=i;music.listen(tracks[i].key)}
  buttons.forEach((btn,j)=>{
   btn.setAttribute('aria-pressed',String(selected===j))
   btn.innerHTML=icon(selected===j?'Pause':'Play',14)+(selected===j?' 정지':' 연주')
  })
 }
 buttons.forEach((b,i)=>b.onclick=()=>toggle(i))
 $$('.album9 a').forEach(a=>a.onclick=()=>toggle(-1))
 modal.addEventListener('close',()=>{
  if(!active)music.stop()
  if(location.hash==='#music')history.replaceState(null,'',location.pathname+location.search)
 },{once:true})
}
const actions={
 soundcheck,
 epLaunch:()=>{epTeam=epStart;runningEpisode=true;course=null;entering=true;try{modal.close();begin(epSingle,epTeam)}finally{entering=false}},
 epOther:()=>epDialog(active.id,(currentTeam+1)%state.teams.length),
 home:()=>nav('home'),all:()=>nav('all'),favorites:()=>nav('favorites'),records:board,teams:()=>setup(),top:()=>window.scrollTo(0,0),
 guide:()=>pop('이용 안내','<h3>실시간 팀 대전</h3><p>교사가 방을 만든 후 행사 유형과 경기 수를 정하고 종목을 눌러 변경하세요. 학생들은 경기 시작 전에 QR을 스캔하고 팀을 선택해요. 매 경기 종료 후 순위를 확인하고 마지막 경기까지 점수를 합산해요.</p><h3>스마트폰 조작</h3><p>동작 센서와 마이크는 원할 때만 켜세요. 공공장소에서는 터치로 참여할 수 있어요. 소리 버튼으로 음악과 효과음을 함께 켜거나 꺼요.</p><h3>게임 음악</h3><p>바로 시작하면 게임용 연주곡이 나와요. 보컬을 들으려면 게임 안내에서 Suno 보컬을 누르고, 플레이어의 ▶ 버튼을 누른 뒤 경기를 시작하세요. 반 전체가 함께 들을 때는 교사 화면에서 재생하고 학생 휴대폰은 음소거해 보세요. 마이크를 쓰면 해당 기기의 음악이 멈춰요.</p><h3>한 화면에서 번갈아 즐기기</h3><p>종목을 열고 팀을 고른 뒤 시작하세요. 팀별 최고점은 이 기기에 저장돼요.</p>'),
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
$('#filters').innerHTML=categories.map((c,i)=>'<button class="pill" data-category="'+i+'">'+icon(['LayoutGrid','Box','Layers3','SmartphoneNfc','Smartphone','Gamepad2','Wind','Mic','Fingerprint'][i],18)+c+'</button>').join('')
catalog();showSlide(0);motion();sync()


// A direct link opens the instructions first. Device permissions always require a tap.
function deepLink(){
 if(location.hash==="#music"){soundcheck();return}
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
import {rooms} from './room.js?v=10'
rooms({$,esc,byId,games,editions,sync,music,vocalOffer,teams:()=>state.teams,setup,phoneInfo,refresh:()=>phone.refresh(),
 play(g,opts,back){
  course=null;runningEpisode=false;liveReturn=back;livePlaying=true
  begin(g,0,opts)
 },stop(){if(livePlaying)closegame();else phone.stop()},sound})

