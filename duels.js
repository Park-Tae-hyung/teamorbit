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
 spark:'<svg aria-hidden="true" viewBox="0 0 48 48"><path fill="currentColor" d="M30 2 9 27h13l-4 19 21-26H26z"/></svg>',
 star:'<svg aria-hidden="true" viewBox="0 0 48 48"><path fill="currentColor" d="M24 1 30 17 47 18 34 30 38 47 24 37 10 47 14 30 1 18 18 17z"/></svg>',
 arrow:'<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 5 5 16l11 11M5 16h23" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
}
function surface(type){
 if(!type)return '<div class="odGrid">'+Array.from({length:9},(_,i)=>'<button data-pad="'+i+'"><span>'+(i+1)+'</span></button>').join('')+'</div>'
 if(type===1)return '<div class="odTracks"><div class="odTrack"></div><div class="odTrack"></div><button data-pad="0">'+shapes.arrow+'왼쪽</button><button data-pad="1">오른쪽'+shapes.arrow.replace('<svg','<svg style="transform:rotate(180deg)"')+'</button></div>'
 return `<div class="odDock"><button class="odOrbit" data-pad="0" tabindex="-1" aria-label="궤도에서 도킹하기"><svg viewBox="0 0 300 300" aria-hidden="true">
 <defs><radialGradient id="odCore"><stop stop-color="#37548e"/><stop offset="1" stop-color="#0a1733"/></radialGradient></defs>
 <circle r="141" cx="150" cy="150" fill="url(#odCore)" stroke="#5b78bc"/>
 <circle r="99" cx="150" cy="150" fill="none" stroke="#6f97ff" opacity=".5" stroke-dasharray="1 5.22" stroke-width="9"/>
 <circle r="120" cx="150" cy="150" fill="none" stroke="#405889" stroke-width="16"/>
 <g class="odGate" transform="rotate(180 150 150)">
 <path d="M81.17 51.7A120 120 0 0 1 218.83 51.7" stroke="#49e1ae" stroke-width="23" fill="none" />
 <path d="M118.94 34.09A120 120 0 0 1 181.06 34.09" stroke="#ffe080" stroke-width="26" fill="none"/>
 <path d="M150 9v41" stroke="#fff" stroke-width="2"/></g>
 <g class="odShip"><circle cx="150" cy="30" r="18" fill="#97e4ff" opacity=".37"/><path d="M162 30l-22-14 5 14-5 14z" fill="white" stroke="#16375d" stroke-width="2"/></g>
 <text class="odJudge" text-anchor="middle" x="150" y="155" font-size="24">대기</text><text class="odLap" text-anchor="middle" font-size="14" x="150" y="180">1 / 10</text></svg></button>
 <button class="odLatch" data-pad="0">도킹</button></div>`
}

function race({root,finish,progress,signal,sound=()=>{}},type){
 const count=type===2?10:20
 const msg=['번개가 뜬 패드를 누르세요','별이 흰 선에 닿을 때 같은 쪽을 누르세요','우주선이 노란 구간에 올 때 도킹하세요'][type]
 root.innerHTML='<style>'+style+'</style><div class="orbitDuel od'+type+'"><div class="odPanel"><div class="odTop"><div class="odStats"><b class="odScore">0점</b><span class="odCount">0 / '+count+'</span><span class="odTime"></span></div><div class="odMeter"><i></i></div><div class="odCue">'+msg+'</div></div><div class="odArena">'+surface(type)+'<div class="odScreen"><b>3</b><span>준비하세요</span></div></div><div class="odBottom"><b aria-live="polite">도전 준비</b><span>연속 성공 0</span></div></div></div>'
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
    n.hidden=i<current||i===current&&locked||before>1320||before< -375
    if(!n.hidden)n.style.transform='translateY('+((.82-.085-before/1550)*100/.17)+'%)'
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
