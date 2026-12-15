// Short competitions for the live room. Every score is bounded by the number of opportunities.
export const duels=[
 {id:401,title:'스파크 릴레이',desc:'번개가 켜진 패드를 먼저 찾아 팀의 에너지를 채워요.',mins:1,
  art:'assets/cards/91.webp',rules:['번개 표시가 뜬 패드를 한 번 누르세요. 숫자 키 1~9로도 참여할 수 있어요.','20번의 신호마다 성공하면 5점입니다. 잘못 누르면 다음 신호를 기다리세요.','뒤로 갈수록 빨라져요. 마지막 신호가 끝나면 자동으로 제출됩니다.'],run:ctx=>race(ctx,0)},
 {id:402,title:'오로라 비트',desc:'반짝이는 별이 판정선에 닿을 때 좌우로 리듬을 맞춰요.',mins:1,
  art:'assets/cards/114.webp',rules:['별이 흰 선과 겹칠 때 같은 쪽 패드를 눌러요. 키보드에서는 좌우 방향키를 사용하세요.','20번의 박자마다 한 번씩 도전해요. 정확하면 5점, 조금 빠르거나 느리면 3점이에요.','좌우를 틀리면 0점입니다. 마지막 박자 후 자동으로 제출됩니다.'],run:ctx=>race(ctx,1)},
 {id:403,title:'오빗 도킹',desc:'궤도를 달리는 우주선을 도킹 구간의 정중앙에 맞춰요.',mins:1,
  art:'assets/cards/113.webp',rules:['흰 우주선이 시계 방향으로 이동해요. 초록 구간에서 도킹을 누르세요.','한 바퀴에 한 번, 총 10번의 기회가 있어요. 중앙 노란 구간은 10점, 초록 구간은 5점이에요.','궤도나 스페이스바를 눌러도 됩니다. 마지막 바퀴가 끝나면 자동 제출돼요.'],run:ctx=>race(ctx,2)}
]

const style=`
.orbitDuel{--c:#6ef4ce;--odgap:clamp(8px,2dvh,20px);isolation:isolate;position:relative;height:100%;width:100%;display:grid;place-items:center;color:#fff;overflow:hidden;background:linear-gradient(#061226ba,#090f22dc),var(--cover) center/cover;touch-action:manipulation;user-select:none;-webkit-user-select:none;line-height:1.24;font-variant-numeric:tabular-nums}
.orbitDuel.od1{--c:#f8a0fa}.orbitDuel.od2{--c:#80dbff}
.orbitDuel:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 46%,#3868fe38,transparent 68%)}
.odPanel{display:grid;grid-template-rows:auto 1fr auto;align-items:center;width:min(96%,520px);height:min(100%,800px);padding:clamp(8px,2dvh,22px) 9px max(9px,env(safe-area-inset-bottom));row-gap:var(--odgap);min-height:0}
.odTop{min-width:0}.odStats{display:flex;align-items:center;justify-content:space-between;gap:8px}.odStats>b{font:900 clamp(20px,6vw,30px)/1.15 Mont,Pretendard,sans-serif;color:var(--c);font-variant-numeric:tabular-nums}.odStats span{font-weight:700;font-size:14px;color:#dce8ff}
.odMeter{height:6px;border-radius:7px;background:#ffffff22;margin:10px 0;overflow:hidden}.odMeter i{display:block;transform-origin:left;height:100%;background:var(--c)}
.odCue{text-align:center;color:#f5fbff;font-weight:700;font-size:clamp(14px,4vw,19px);word-break:keep-all}
.odArena{height:100%;min-height:0;display:grid;position:relative;place-items:center;container-type:size}
.odBottom{display:flex;align-items:center;gap:6px;justify-content:space-between;padding:0 2px;font-size:14px;min-height:30px}.odBottom>span{color:#d3daee}.odBottom>b{font-size:clamp(17px,4vw,22px);color:var(--c);letter-spacing:-.04em}.odBottom>b.odBad{color:#ffb4bb}
.odScreen{display:flex;position:absolute;inset:0;align-items:center;justify-content:center;flex-direction:column;gap:4px;background:#081226a1;border-radius:20px;pointer-events:none;z-index:5;text-shadow:0 4px 12px #080914;font-weight:750;font-size:17px;backdrop-filter:blur(2px)}
.odScreen b{font:900 clamp(48px,16vw,94px)/1.12 Mont,Pretendard,sans-serif;color:var(--c)}
.orbitDuel button{border-radius:19px;position:relative;transition:background .08s,border .08s,transform .08s;touch-action:manipulation}
.orbitDuel button:active{transform:scale(.96)}
.odGrid{width:min(100%,420px);height:min(100%,432px);display:grid;gap:clamp(5px,2.5cqw,12px);grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr)}
@supports (width:1cqh){.odGrid{width:min(100cqw,110cqh,436px);height:min(100cqh,110cqw,436px)}}
.odGrid button{border:1px solid #7997ec70;background:linear-gradient(150deg,#2a416b,#162343);box-shadow:inset 0 2px #ffffff17,inset 0 -5px #0002,0 4px 9px #0003;font-weight:800;color:#b7c6ed;font-size:clamp(17px,6cqw,25px)}
.odGrid .odYes,.odGrid .odNo{font-size:clamp(25px,9cqw,46px)}.odGrid .odLit{background:linear-gradient(140deg,#edfff9,#5dffbd 52%,#40c9c3);border-color:white;box-shadow:0 0 30px #58ffc350,inset 0 -5px #101b4730;color:#102e44}
.odGrid .odLit span{position:absolute;top:8%;left:10%;font-size:.71em}
.odGrid svg{width:56%;height:64%;position:absolute;inset:0;margin:auto}
.odTracks,.odDock{width:100%;height:100%;display:grid;gap:12px;min-height:0}
.odTracks{grid-template-columns:1fr 1fr;max-width:390px;grid-template-rows:minmax(0,1fr) clamp(50px,20%,94px);gap:8px}
.odTrack{background:repeating-linear-gradient(0deg,#ffffff0e 0 1px,transparent 1px 17%),linear-gradient(#061430aa,#192f5b);height:100%;width:100%;border-left:1px solid #ffffff25;border-right:1px solid #ffffff25;border-radius:18px;overflow:hidden;position:relative}
.odTrack:before{content:'';position:absolute;top:82%;height:3px;width:100%;background:white;transform:translateY(-50%);box-shadow:0 0 16px 3px var(--lane)}
.odTrack.odHit:before{height:9px;box-shadow:0 0 40px 15px var(--lane)}
.odStar{pointer-events:none;display:grid;place-items:center;position:absolute;top:0;left:25%;width:50%;height:17%;color:var(--lane);filter:drop-shadow(0 1px 6px var(--lane))}
.odStar svg{width:100%;height:100%}.odTracks>*:nth-child(odd){--lane:#75f6ff}.odTracks>*:nth-child(even){--lane:#ff99dc}
.odTracks button,.odDock .odLatch{display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(145deg,#263b61,#101f40);font-size:clamp(16px,4.3cqw,22px);font-weight:850;box-shadow:inset 0 -5px #0003;color:var(--lane);border:2px solid var(--lane)}
.odTracks button svg{width:26px;height:26px}
.odDock{grid-template-rows:minmax(0,1fr) clamp(50px,16%,75px);--lane:#95ebff}.odDock .odOrbit{display:grid;place-items:center;min-height:0;width:100%;height:100%;transform:none}.odOrbit svg{width:100%;height:100%;position:absolute;inset:0}
.odOrbit text{font-weight:850;fill:white;letter-spacing:-.5px}
.odDock .odLatch{background:linear-gradient(135deg,#bdffef,#78d7ff);color:#071837}
.orbitDuel .odYes{background:#09544c;color:#acffe4;border-color:#acffe4}
.orbitDuel .odNo{background:#642946;color:#ffcece;border-color:#ffb3c4}
@media(max-height:490px) and (min-width:470px){.odPanel{width:min(100%,810px);grid-template-rows:1fr auto;grid-template-columns:minmax(0,1fr) 32%;gap:12px;padding:8px 12px}.odArena{grid-area:1/1/3/2}.odTop{grid-area:1/2/2/3}.odStats,.odBottom{flex-direction:column}.odBottom{grid-area:2/2/3/3;justify-content:center}.odCue{font-size:15px}.odTracks,.odDock{gap:4px}.odTracks button,.odDock .odLatch{font-size:16px}.odGrid button{font-size:18px;border-radius:12px}}
@media(prefers-reduced-motion:reduce){.orbitDuel button{transition:none}}
`
const shapes={
 spark:'<svg aria-hidden="true" viewBox="0 0 48 48"><path fill="#f78c16" stroke="#713627" stroke-width="2" stroke-linejoin="round" d="M30 2 9 27h13l-4 19 21-26H26z"/><path fill="#ffff84" d="M30 3 10 26h13l-4 15 17-20H25z"/><path fill="#fff" d="M29 5 12 25h6Z"/></svg>',
 star:'<svg aria-hidden="true" viewBox="0 0 48 48"><path fill="currentColor" d="M24 1 30 17 47 18 34 30 38 47 24 37 10 47 14 30 1 18 18 17z" stroke="#fff" stroke-width="1.5"/><path fill="#fff" d="M24 2v23L18 17zM46 18 24 25 30 17zM38 46 24 25 34 30zM10 46l14-21v12zM1 18l23 7-10 5z" opacity=".62"/><circle r="6" cx="24" cy="25" fill="white"/></svg>',
 arrow:'<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 5 5 16l11 11M5 16h23" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
}
function surface(type){
 if(!type)return '<div class="odGrid">'+Array.from({length:9},(_,i)=>'<button data-pad="'+i+'"><span>'+(i+1)+'</span></button>').join('')+'</div>'
 if(type===1)return '<div class="odTracks"><div class="odTrack"></div><div class="odTrack"></div><button data-pad="0">'+shapes.arrow+'왼쪽</button><button data-pad="1">오른쪽'+shapes.arrow.replace('<svg','<svg style="transform:rotate(180deg)"')+'</button></div>'
 return `<div class="odDock"><button class="odOrbit" data-pad="0" tabindex="-1" aria-label="궤도에서 도킹하기"><svg viewBox="0 0 300 300" aria-hidden="true">
 <defs><radialGradient cx=".28" cy=".1" r=".82" id="odCore"><stop stop-color="#a8f8ff"/><stop offset=".18" stop-color="#227ec8"/><stop offset=".44" stop-color="#1a3b8a"/><stop offset="1" stop-color="#090f25"/></radialGradient>
 <linearGradient id="odTrail"><stop stop-color="#3faaff" stop-opacity="0"/><stop offset=".86" stop-color="#44edff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
 <circle r="141" cx="150" cy="150" fill="url(#odCore)" stroke="#5b78bc"/>
 <circle cx="150" cy="150" r="80" stroke="#45c5ff" stroke-width="1" fill="none" opacity=".36"/>
 <path d="M76 131Q81 108 104 92L125 87 133 95 126 111 105 120 93 124 89 136ZM119 180L106 155 123 147 146 161 147 175 138 186 123 199ZM161 90L188 98 217 116 221 137 198 141 191 131 180 138 158 131 150 110Z" fill="#2ba3c4" opacity=".36"/>
 <ellipse cx="150" cy="150" rx="105" ry="29" fill="none" stroke="#a2dcff" stroke-width="2" opacity=".32" transform="rotate(-25 150 150)"/>
 <circle r="79" cx="150" cy="150" fill="none" stroke="#c4f6ff" opacity=".22" stroke-width="4"/>
 <rect x="91" y="129" width="118" height="63" rx="24" fill="#040d26" opacity=".74" stroke="#5b80b8" stroke-width=".8"/>
 <circle r="99" cx="150" cy="150" fill="none" stroke="#6f97ff" opacity=".5" stroke-dasharray="1 5.22" stroke-width="9"/>
 <circle r="120" cx="150" cy="150" fill="none" stroke="#405889" stroke-width="16"/>
 <g class="odGate" transform="rotate(180 150 150)">
 <path d="M81.17 51.7A120 120 0 0 1 218.83 51.7" stroke="#49e1ae" stroke-width="23" fill="none" />
 <path d="M118.94 34.09A120 120 0 0 1 181.06 34.09" stroke="#ffe080" stroke-width="26" fill="none"/>
 <path d="M150 9v41" stroke="#fff" stroke-width="2"/></g>
 <g class="odShip"><circle cx="150" cy="30" r="18" fill="#97e4ff" opacity=".37"/><path d="M67 70Q104 30 149 30" stroke="url(#odTrail)" stroke-width="4" fill="none"/><path d="M143 26L130 30 143 34Z" fill="#ffc845"/><path d="M166 30L139 15 142 26 140 30 142 34 139 45Z" fill="#d7f0ff" stroke="#0c2144" stroke-linejoin="round" stroke-width="2"/><path d="M143 31 139 44 165 31Z" fill="#97b4f4"/><path d="M158 30 146 26V34Z" fill="#106cb3"/><path d="M142 23L151 25 141 18Z" fill="#fff"/></g>
 <text class="odJudge" text-anchor="middle" x="150" y="155" font-size="24">대기</text><text class="odLap" text-anchor="middle" font-size="14" x="150" y="180">1 / 10</text></svg></button>
 <button class="odLatch" data-pad="0">도킹</button></div>`
}

function race({root,finish,progress,signal,sound=()=>{},teamColor,downbeat},type){
 const count=type===2?10:20
 const msg=['번개가 뜬 패드를 누르세요','별이 흰 선에 닿을 때 같은 쪽을 누르세요','우주선이 노란 구간에 올 때 도킹하세요'][type]
 root.innerHTML='<style>'+style+'</style><div class="orbitDuel od'+type+'">'+scene9(401+type,teamColor)+'<div class="odPanel"><div class="odTop"><div class="odStats"><b class="odScore">0점</b><span class="odCount">0 / '+count+'</span><span class="odTime"></span></div><div class="odMeter"><i></i></div><div class="odCue">'+bot9(['#54fdd0','#ff8cd6','#85ccff'][type],type)+msg+'</div></div><div class="odArena">'+surface(type)+'<div class="odScreen"><b>3</b><span>준비하세요</span></div></div><div class="odBottom"><b aria-live="polite">도전 준비</b><span>연속 성공 0</span></div></div></div>'
 const find=s=>root.querySelector(s), pads=Array.from(root.querySelectorAll('[data-pad]'))
 const scoreEl=find('.odScore'),counter=find('.odCount'),timeEl=find('.odTime'),meter=find('.odMeter i'),call=find('.odBottom b'),runEl=find('.odBottom span'),shade=find('.odScreen')
 const lanes=root.querySelectorAll('.odTrack'),gate=find('.odGate'),ship=find('.odShip'),judge=find('.odJudge'),lap=find('.odLap')
 const picks=[],starts=[0],bars=[]
 for(let i=0;i<count;i++){
  let pad
  if(type===0){pad=Math.floor(Math.random()*(i?8:9));if(i&&pad>=picks[i-1])pad++}
  if(type===1){pad=Math.floor(Math.random()*2);if(i>1&&pad===picks[i-1]&&pad===picks[i-2])pad=1-pad}
  if(type===2)pad=105+Math.floor(Math.random()*151)
  picks.push(pad)
  // One beat window per note. The first note gets a fixed approach interval.
  starts.push(starts[i]+(type===0?1040-18*i:type===1?(i===0?1775:750):2130-63*i))
 }
 if(type===1)downbeat?.()
 const end=starts[count],origin=performance.now()+2100
 let current=-1,score=0,streak=0,hits=0,locked=false,ended=false,anim,lastNum=4,accuracy=''
 if(type===1){
  for(let i=0;i<count;i++){
   const n=document.createElement('div');n.className='odStar';n.innerHTML=shapes.star;n.hidden=true
   lanes[picks[i]].append(n);bars.push(n)
  }
 }
 function verdict(pts){
  if(locked||ended)return
  locked=true;score+=pts;streak=pts?streak+1:0;hits+=pts?1:0
  const perfect=pts===(type===2?10:5)
  accuracy=perfect?'완벽!':pts?'성공':'아쉬워요'
  progress?.(score)
  scoreEl.textContent=score+'점'
  call.textContent=accuracy+(pts?' +'+pts:'')
  call.classList.toggle('odBad',!pts)
  runEl.textContent='연속 성공 '+streak
  const pad=pads[type===2?1:picks[current]]
  if(type===1){
   bars[current].hidden=true
   if(pts)lanes[picks[current]].classList.add('odHit')
  }
  if(!type){pad.classList.remove('odLit');pad.textContent=pts?'✓':'×';pad.setAttribute('aria-label',accuracy)}
  pad.classList.add(pts?'odYes':'odNo')
  if(pts){
   burst9(type===1?lanes[picks[current]]:pad,type===1&&picks[current]?'#f49fff':'#80fff6',50,type===1?82:50)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)scoreEl.animate?.([{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:175})
  }
  sound(pts?'hit':'lose')
 }
 function advance(i){
  if(current>=0&&!locked)verdict(0)
  current=i;locked=false
  if(!i)call.textContent='시작!'
  counter.textContent=(i+1)+' / '+count
  for(const p of pads)p.classList.remove('odYes','odNo')
  if(!type){
   for(const [k,p] of pads.entries()){
    const lit=k===picks[i]
    p.classList.toggle('odLit',lit)
    p.innerHTML='<span>'+(k+1)+'</span>'+(lit?shapes.spark:'')
    p.setAttribute('aria-label',(k+1)+(lit?'번 번개':'번 패드'))
   }
   sound('tap')
  }else if(type===1){
   lanes.forEach(el=>el.classList.remove('odHit'))
  }else{
   gate.setAttribute('transform','rotate('+picks[i]+' 150 150)')
   lap.textContent=(i+1)+' / 10'
  }
 }
 function frame(t){
  if(signal.aborted||ended)return
  if(t<0){
   const num=Math.ceil(-t/700)
   if(num!==lastNum){shade.firstElementChild.textContent=num;lastNum=num;sound('tap')}
   timeEl.textContent=Math.ceil(end/1000)+'초'
   return
  }
  if(t>=end){
   ended=true;shade.hidden=false;shade.firstElementChild.textContent=score+'점'
   shade.lastElementChild.textContent=hits+'회 성공'
   sound(score>=50?'win':'tap')
   const id=setTimeout(()=>{if(!signal.aborted)finish(score,hits+' / '+count+'회 성공')},650)
   signal.addEventListener('abort',()=>clearTimeout(id),{once:true})
   return
  }
  shade.hidden=true
  while(current+1<count&&t>=starts[current+1])advance(current+1)
  meter.style.transform='scaleX('+(1-t/end)+')'
  timeEl.textContent=Math.ceil((end-t)/1000)+'초'
  if(type===1){
   bars.forEach((n,i)=>{
    const before=starts[i+1]-375-t
    const hidden=i<current||i===current&&locked||before>1320||before< -375
    if(n.hidden!==hidden)n.hidden=hidden
    if(!hidden)n.style.transform='translateY('+((.82-.085-before/1550)*100/.17)+'%)'
   })
  }else if(type===2){
   const angle=360*(t-starts[current])/(starts[current+1]-starts[current])
   ship.setAttribute('transform','rotate('+angle+' 150 150)')
   const miss=angle-picks[current]
   judge.textContent=locked?accuracy:(Math.abs(miss)<=35?'지금!':miss<0?'대기':'통과')
   judge.style.fill=locked?'white':Math.abs(miss)<=15?'#ffdf76':Math.abs(miss)<=35?'#6bfcd1':'white'
  }
 }
 function press(k){
  if(signal.aborted||ended)return
  const t=performance.now()-origin
  if(t<0||t>=end)return
  frame(t)
  if(locked)return
  if(!type)return verdict(picks[current]===k?5:0)
  if(type===1){
   const delta=Math.abs(t-(starts[current+1]-375))
   if(delta>370)return
   return verdict(picks[current]!==k?0:delta<=118?5:delta<=249?3:0)
  }
  const off=Math.abs(360*(t-starts[current])/(starts[current+1]-starts[current])-picks[current])
  verdict(off<=15?10:off<=35?5:0)
 }
 for(const el of pads){
  el.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)press(+el.dataset.pad)},{signal})
  el.addEventListener('click',e=>{if(e.detail===0||!window.PointerEvent)press(+el.dataset.pad)},{signal})
 }
 window.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return
  const k=type===0?Number(e.key)-1:type===1?['ArrowLeft','ArrowRight'].indexOf(e.key):e.code==='Space'?0:-1
  if(k>=0&&k<pads.length){e.preventDefault();press(k)}
 },{signal})
 function loop(){
  frame(performance.now()-origin)
  if(!ended&&!signal.aborted)anim=requestAnimationFrame(loop)
 }
 signal.addEventListener('abort',()=>cancelAnimationFrame(anim),{once:true})
 loop()
}

// One small vector set per match, rather than a bitmap scaled to the player's screen.
const stamp=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
export function scene9(id,teamColor){
 const [a,b]=({74:['#14bff3','#8752fa'],91:['#55ffd6','#b869ff'],109:['#ff8941','#ff3883'],124:['#f561d5','#5f6cff'],401:['#39ffcc','#3190ff'],402:['#ff51dc','#9353ff'],403:['#68deff','#4e52fe']})[id]
 const space=id===74||id===403,stage=id===124||id===402
 const tone=/^#[a-f0-9]{6}$/i.test(teamColor)?teamColor:a
 const stars=stamp(93,i=>`<circle cx="${i*683%999}" cy="${(i*927+26)%838}" r="${.6+i%4*.47}" opacity="${.18+.15*(i%6)}" fill="#e4fbff"/>`)
 const planet=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(-24) scale(${r/100})">
 <ellipse rx="193" ry="25" fill="none" stroke="${a}" stroke-width="10" opacity=".39"/>
 <circle r="101" fill="url(#b9Planet)" stroke="${a}" stroke-width="2"/>
 <path d="M-95 -37Q0 -4 95 -36M-89 -51Q0 -27 90 -50M-81 60Q0 83 82 58" stroke="white" opacity=".13" stroke-width="6" fill="none"/>
 <path d="M-196 0A196 26 0 0 0 196 0M-180 0A180 21 0 0 0 180 0" stroke="#e0e5ff" opacity=".55" stroke-width="3" fill="none"/></g>`
 const skyline=space||stage?"":stamp(35,i=>{
  const h=(i*123%180)+60, x=i*30
  return `<g transform="translate(${x} ${820-h})"><rect width="29" height="${h}" fill="#0b1231"/><rect width="24" height="${h}" fill="url(#b9Windows)" opacity="${.16+(i%4)*.1}"/><path d="M4 0h20v${h}" fill="none" stroke="${i%3?a:b}" opacity=".6" stroke-width="2"/><path d="M12 0v-22" stroke="#454588" stroke-width="3"/><circle cx="12" cy="-22" r="2" fill="#ffc0e2"/></g>`
 })
 const crowd=!stage?"":stamp(47,i=>{
  const col=[a,b,'#fff38c','#ed9dff'][i%4],h=i*97%41
  return `<g transform="translate(${i*22} ${810-h})"><path d="M-17 55V25Q0 0 17 25V55" fill="#050923"/><circle r="11" fill="#050923"/><g transform="rotate(${i*31%80-40})"><path d="M0 23l-15 -42" stroke="#060926" stroke-width="8"/><rect x="-18" y="-44" width="6" height="24" rx="3" fill="${col}"/><circle cx="-15" cy="-42" r="11" fill="${col}" opacity=".16"/></g></g>`
 })
 const concert=`<g opacity=".65">${stamp(9,i=>`<path d="M${80+i*104} 0h12l${160-i*40+140} 775h-280z" fill="url(#b9Beam)" transform="rotate(${i%2?8:-8},${80+i*104},0)"/>`)}</g>
 ${stamp(7,i=>`<ellipse cx="500" cy="735" rx="${640-i*19}" ry="${550-i*22}" stroke="${i%2?a:b}" opacity="${.5-i*.06}" stroke-width="3" fill="none"/>`)}
 ${stamp(45,i=>`<rect x="${i*23}" y="${734-i*227%120}" width="12" height="${130}" fill="${i%2?b:a}" opacity=".5"/>`)}
 ${crowd}`
 const radar=`<g fill="none" stroke="${a}" stroke-width="1.2" opacity=".3">
 ${stamp(6,i=>`<circle cx="500" cy="444" r="${308+i*26}" stroke-dasharray="${i%2?'2 8':'64 8'}"/>`)}
 ${stamp(18,i=>`<path d="M785 444h${45+i%3*33}" transform="rotate(${i*20},500,444)"/>`)}</g>
 ${planet(200,186,id===74?110:89)}${planet(810,726,125)}`
 const city=`${id===401?'<path d="M204 8L110 237l86-32-98 268 177-358-76 17 42-124M817 10l-58 161 72-19-87 163 157-221-74 19 34-103" fill="'+a+'" opacity=".4"/>':planet(765,238,103)}
 ${skyline}<rect y="805" width="1000" height="95" fill="#070b24"/>
 <g stroke="${a}" opacity=".37">${stamp(17,i=>`<path d="M${i*63} 806L${(i-8)*135+500} 928"/>`)}${stamp(6,i=>`<path d="M0 ${806+i*i*3}h1000"/>`)}</g>`
 return `<div class="beat9bg b9-${id}" aria-hidden="true" style="--a:${a};--b:${b};--team:${tone}">
 <svg viewBox="0 0 1000 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
 <defs>
 <linearGradient id="b9Beam" x2="0" y2="1"><stop stop-color="${a}" stop-opacity=".66"/><stop offset=".7" stop-color="${b}" stop-opacity=".09"/><stop offset="1" stop-color="${a}" stop-opacity=".56"/></linearGradient>
 <radialGradient id="b9Planet" cx=".22" cy=".14" r=".9"><stop stop-color="#eeffff"/><stop offset=".2" stop-color="${a}"/><stop offset=".51" stop-color="${b}"/><stop offset="1" stop-color="#131344"/></radialGradient>
 <pattern id="b9Windows" patternUnits="userSpaceOnUse" width="9" height="14"><rect width="5" height="7" rx="1" fill="${a}"/><rect y="9" width="5" height="3" fill="${b}"/></pattern>
 </defs>${stars}${stage?concert:space?radar:city}
 </svg><div></div></div>`
}

// Perspective visor and signal lights. Used as the team's crew in the relay games.
export function bot9(tone,face=0){
 const eyes=[
 '<path d="M32 51V43M56 51V43"/>',
 '<path d="M26 48q6-11 12 0M50 48q6-11 12 0"/>',
 '<path d="M26 48l12-1M56 52V43"/>',
 '<path d="M27 44l10 5M61 44l-10 5"/>'
 ][face%4]
 return `<svg viewBox="0 0 88 88" aria-hidden="true" class="b9bot" style="--bot:${tone}">
 <ellipse cx="44" cy="79" rx="25" ry="4" fill="#030819" opacity=".42"/>
 <g class="b9jump"><path d="M44 24V10" fill="none" stroke="#b0c9ff" stroke-width="4"/><circle cx="44" cy="9" r="6" fill="${tone}"/><circle cx="42" cy="7" r="2.3" fill="#fff"/>
 <rect x="2" y="36" width="84" height="24" rx="10" fill="${tone}"/><rect x="5" y="37" width="78" height="19" rx="9" fill="#526091"/>
 <rect x="11" y="19" width="66" height="53" rx="22" fill="#829fc9"/><rect x="11" y="16" width="66" height="49" rx="22" fill="#d3defa"/>
 <path d="M20 31Q27 16 45 20" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>
 <rect x="15" y="31" width="58" height="32" rx="15" fill="#0a1133" stroke="#647498" stroke-width="1.6"/>
 <path d="M18 46Q20 29 58 35L36 43Z" fill="#455587" opacity=".6"/>
 <g stroke="${tone}" fill="none" stroke-width="5" stroke-linecap="round">${eyes}</g>
 <path d="M40 53q4 5 8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></svg>`
}
export function burst9(el,tone='#51fcd4',cx=50,cy=50){
 if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches||!el.animate)return
 const holder=document.createElement('span')
 holder.setAttribute('aria-hidden','true')
 holder.className='b9burst'
 holder.style.cssText='--spark:'+tone+';left:'+cx+'%;top:'+cy+'%'
 holder.innerHTML=stamp(9,i=>'<i style="--d:'+i*40+'deg"></i>')
 el.append(holder)
 const anim=holder.animate([{opacity:1,transform:'scale(.18)'},{opacity:.88,offset:.48},{opacity:0,transform:'scale(1.25)'}],{easing:'ease-out',duration:380})
 anim.onfinish=anim.oncancel=()=>holder.remove()
}
