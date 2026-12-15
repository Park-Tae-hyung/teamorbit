import {scene9,bot9,burst9} from './duels.js?v=9'
export const games = [
 [74,'오로라 서바이벌','빛의 궤도를 돌며 운석을 피하고 수정을 모아요.',1,'Rocket','원하는 궤도의 칸을 누르거나 키보드 좌우 방향키로 회전해요.','빨간 운석을 피하고 파란 수정을 모으세요. 여섯 번째마다 도착 전 빛이 사라져요. 운석에 세 번 부딪히면 비행이 끝나요.','총 24개 구간에서 안전하게 통과하면 2점, 수정까지 얻으면 추가 2점이에요. 완주하면 4점이 더해져요.'],
 [109,'핑거 터보','빛나는 패드를 빠르게 누르고 콤보를 이어요.',1,'Fingerprint','왼손은 D, 오른손은 K를 사용하세요. 터치 화면에서는 패드를 누르면 돼요.','18초 동안 불이 켜진 쪽을 눌러요. 다음 순서도 미리 볼 수 있어요.','정확하게 누르면 2점, 틀리면 1점이 깎여요. 100점에 도달하면 바로 종료돼요.'],
 [124,'스텝 크루','무대 위 리듬을 타며 네 방향 스텝을 맞춰 보세요.',1,'Music2','화살표가 아래쪽 판정선에 닿을 때 같은 방향의 패드를 눌러요.','키보드 방향키도 사용할 수 있어요. 옆 친구는 리듬에 맞춰 함께 스텝을 밟아 보세요.','32개 스텝에서 정확한 타이밍은 100%, 근접하면 60%를 받아요. 합동 무대에서는 여덟 동작을 직접 정해요.']
].map(([id,title,desc,mins,icon,...rules])=>({id,title,desc,mins,icon,rules}))

const rand=n=>Math.floor(Math.random()*n)
const pick=a=>a[rand(a.length)]
const arr=n=>Array.from({length:n},(_,i)=>i)
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
const many=(n,f)=>arr(n).map(f).join('')
const btn=(id,title,cls='')=>'<button type="button" class="pt-btn '+cls+'" data-pt="'+id+'">'+title+'</button>'
const go=(title,id='go')=>btn(id,title,'pt-go')
const row=(...el)=>'<div class="pt-row">'+el.join('')+'</div>'
const grid=(n,html,cls='')=>'<div class="pt-grid '+cls+'" style="--columns:'+n+'">'+html+'</div>'
const title=(a,b='')=>'<h2>'+a+'</h2>'+(b?'<p>'+b+'</p>':'')
const stamp=a=>'<div class="pt-stamp">'+a+'</div>'
const choices=(list,n=2,cls='')=>grid(n,list.map((v,i)=>btn(i,v)).join(''),cls)
const clock='<div class="pt-clock"><div><i></i></div><b>0.0초</b></div>'
const next=(a,b)=>'<div class="pt-result">'+stamp(a)+title(b)+'</div>'
const bars=many(30,i=>'<i style="--i:'+i+';--h:'+(10+Math.abs(39*Math.cos(i*.34)))+'px"></i>')
const dirs=['←','↓','↑','→']
const tapKeys=['d','f','j','k']
const keys=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight']
const colors=['#42efff','#b5a1ff','#ff88c2','#ffcd68']

export function mount(ctx) {
 const {root,signal}=ctx
 let unsub
 root.innerHTML='<section class="pt b9party party'+ctx.game.id+'">'+scene9(ctx.game.id,ctx.teamColor)+'<div class="pt-main"><div class="pt-top"></div><div class="pt-stage"></div></div></section>'
 const $=s=>root.querySelector(s), top=$('.pt-top'), stage=$('.pt-stage')
 let handle=()=>{},keymap={},tick=null,frame=0,done=false,previous,active=true
 function note(hz){ctx.sound(hz<180?'lose':'tap')}
 function stop(){tick=null;if(frame)cancelAnimationFrame(frame);frame=0}
 function cleanup(){stop();done=true;unsub?.();unsub=null}
 signal.addEventListener('abort',cleanup,{once:true})
 function finish(points,msg){if(done)return;cleanup();ctx.finish(Math.min(100,Math.max(0,Math.round(points))),msg)}
 function loop(t){
  if(done||!tick)return
  const running=active&&document.querySelector('dialog[open]')?.contains(root)!==false
  const dt=running?Math.min(160,Math.max(0,t-previous)):0
  previous=t;frame=requestAnimationFrame(loop)
  if(running)tick(dt)
 }
 function timer(seconds,progress,end){
  stop()
  let elapsed=0, fill=$('.pt-clock i'),label=$('.pt-clock b')
  previous=performance.now()
  tick=dt=>{
   elapsed=Math.min(seconds*1000,elapsed+dt)
   if(fill){fill.style.transform='scaleX('+Math.max(0,1-elapsed/seconds/1000)+')';label.textContent=((seconds*1000-elapsed)/1000).toFixed(1)+'초'}
   let current=tick
   progress?.(elapsed)
   if(elapsed>=seconds*1000&&tick===current){stop();end()}
  }
  frame=requestAnimationFrame(loop);tick(0)
 }
 function show(badge,score,html,fn=()=>{},map={}){
  stop()
  top.innerHTML='<span>'+badge+'</span><strong>'+score+'</strong>'
  stage.innerHTML=html
  handle=fn;keymap=map
  root.scrollTop=0
 }
 function act(k){if(!done&&k!=null)handle(k)}
 // Scoring pads register on contact. Menu choices still wait for a regular click.
 const immediate=b=>b?.closest('.pt-finger,.pt-steps,.pt-orbit')&&b.dataset.pt!=null
 stage.addEventListener('pointerdown',ev=>{
  const b=ev.target.closest('[data-pt]')
  if(ev.button===0&&immediate(b)&&!b.disabled)act(b.dataset.pt)
 },{signal})
 stage.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-pt]')
  if(!b||b.disabled||(ev.detail>0&&window.PointerEvent&&immediate(b)))return
  act(b.dataset.pt)
 },{signal})
 document.addEventListener('keydown',e=>{
  if(done||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!root.isConnected||document.querySelector('dialog[open]')?.contains(root)===false)return
  const k=keymap[e.key]??keymap[e.key.toLowerCase()]??keymap[e.code?.replace(/^Key/,'').toLowerCase()]
  if(k!=null){e.preventDefault();if(!e.repeat)act(String(k))}
 },{signal})
 document.addEventListener('visibilitychange',()=>{active=!document.hidden;previous=performance.now()},{signal})
 const range=(n,list)=>Object.fromEntries(list.map((k,i)=>[k,i%n]))
 const motionText={74:'좌우로 기울여 궤도 이동',109:'왼쪽은 D, 오른쪽은 K',124:'누를 방향으로 기울이기'}
 const id=ctx.game.id
 if(ctx.sensors?.on&&motionText[id]){
  const info=document.createElement('div')
  info.className='pt-motiontip'
  info.textContent='기울이기 · '+motionText[id]+' · 가운데로 돌아오면 다시 입력'
  info.hidden=!ctx.sensors.enabled?.()
  $('.pt-main').append(info)
  let previousDir=-1,last=0
  unsub=ctx.sensors.on(({x=0,y=0,shake=false})=>{
   if(!active||done||!root.isConnected||document.querySelector('dialog[open]')?.contains(root)===false)return
   info.hidden=ctx.sensors.enabled?.()===false
   if(info.hidden)return
   if(id===74||id===109)y=0
   const mag=Math.max(Math.abs(x),Math.abs(y)),now=performance.now()
   if(mag<.25){previousDir=-1;return}
   if(mag<.42||now-last<100)return
   const d=Math.abs(x)>=Math.abs(y)?(x<0?0:3):(y<0?2:1)
   if(previousDir===d&&(id!==74||now-last<370))return
   if(previousDir!==-1&&now-last<145)return
   previousDir=d;last=now
   if(id===74){if($('.pt-comet i'))act(d===0?'L':'R');return}
   const k=id===109?(d===0?0:1):d
   const node=$('[data-pt="'+k+'"]')
   if(node&&!node.disabled&&(id!==124||node.closest('.pt-steps')))act(String(k))
  })
 }
 const api={show,stop,timer,finish,ctx,$,top,stage,note,range,act}
 ;({74:flight,109:fingers,124:dance})[ctx.game.id](api)
}
function fingers({show,ctx,$,timer,top,finish}){
 let right=0,miss=0,streak=0,longest=0,seq=arr(7).map(()=>rand(2))
 const score=()=>Math.min(100,Math.max(0,right*2-miss))
 show('핑거 터보','18초',title('빛나는 쪽을 누르세요.','첫 입력과 함께 18초가 시작돼요.')+clock+
 '<svg class="pt-coaster" viewBox="0 -23 500 123" aria-label="점수 레일"><defs><linearGradient id="b9rail"><stop stop-color="#69faff"/><stop offset=".4" stop-color="#999dff"/><stop offset=".8" stop-color="#ff97dc"/><stop offset="1" stop-color="#ffc471"/></linearGradient></defs><path style="stroke:url(#b9rail);stroke-width:7px" d="M20 70 Q60 0 110 50 T202 50 T294 50 T386 50 T480 47"/><path style="stroke:#fff;stroke-dasharray:6 10;stroke-width:2px" d="M20 70 Q60 0 110 50 T202 50 T294 50 T386 50 T480 47"/>'+many(6,i=>'<circle cx="'+(20+92*i)+'" cy="'+(i?50:70)+'" r="12"/>')+'<g class="pt-ride" transform="translate(20 70)"><g transform="scale(.64) translate(-44 -79)">'+bot9('#ffef67',1).replace('<svg ','<svg width="88" height="88" ')+'</g></g></svg><div class="pt-combo"><b>0</b> COMBO</div><div class="pt-upcoming"></div>'+
 grid(2,btn(0,'<b>왼쪽</b><kbd>D</kbd>')+btn(1,'<b>오른쪽</b><kbd>K</kbd>'),'pt-finger'),k=>{
  if(!right&&!miss){$('h2').textContent='다음 패드도 확인하세요.';$('p').textContent='한 번 맞히면 +2점, 잘못 누르면 −1점';timer(18,null,end)}
  if(+k===seq[0]){burst9($('[data-pt="'+k+'"]'),+k?'#ffb3c5':'#71edff');right++;streak++;longest=Math.max(longest,streak);ctx.sound('hit');seq.shift();seq.push(rand(2))}
  else{miss++;streak=0;ctx.sound('lose')}
  ctx.progress?.(score())
  if(score()>=100)return end()
  paint()
 },{d:0,k:1})
 function paint(){
  top.lastElementChild.textContent=score()+'점 · 칩 '+Math.floor(score()/20)+'개'
  const rail=$('.pt-coaster path'),tracker=$('.pt-ride')
  if(rail.getTotalLength){let pos=rail.getPointAtLength(rail.getTotalLength()*score()/100);tracker.setAttribute('transform','translate('+pos.x+' '+pos.y+')')}
  Array.from($('.pt-coaster').querySelectorAll(':scope > circle')).forEach((node,i)=>node.classList.toggle('pt-collected',i*20<=score()))
  $('.pt-clock b').textContent=right||miss?$('.pt-clock b').textContent:'18.0초'
  $('.pt-combo b').textContent=streak
  $('.pt-upcoming').innerHTML=seq.map((x,i)=>'<span class="'+(i?'':'pt-now')+'">'+(x?'K':'D')+'</span>').join('')
  for(let i=0;i<2;i++)$('[data-pt="'+i+'"]').classList.toggle('pt-on',i===seq[0])
 }
 function end(){finish(score(),'정확 '+right+'회 · 실수 '+miss+'회 · 최고 '+longest+'콤보')}
 paint()
}

// The pilot moves between eight sectors. Obstacles grow outward to the sensor ring.
function flight({show,ctx,$,timer,top,finish}){
 let lane=4,spin=4,lives=3,wave=0,gems=0,score=0,elapsed=0,hazards,prize,objects=[],launched=false
 const cockpit='<svg viewBox="0 0 80 90" aria-hidden="true"><defs><linearGradient id="b9hull"><stop stop-color="#79a8ef"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#6b86ca"/></linearGradient></defs><path d="M30 59L40 90 50 59Z" fill="#21deff"/><path d="M34 59L40 80 46 59Z" fill="white"/><path fill="url(#b9hull)" stroke="#183264" stroke-width="2" d="M40 3 53 29 76 55 74 65 51 55 48 66H32L29 55 6 65 4 55 27 29Z"/><path fill="#ff9c53" d="M6 54 25 37 20 56 6 63ZM74 54 55 37 60 56 74 63Z"/><path d="M40 14Q28 27 33 50H47Q52 27 40 14" fill="#12295d"/><path d="M40 20Q35 25 35 42L40 38 45 42Q45 25 40 20" fill="#62fafa"/><path d="M32 60H48" stroke="#4c66ae" stroke-width="6"/></svg>'
 const field='<div class="pt-space"><div class="pt-starscape">'+many(70,i=>'<i style="left:'+((i*13.317)%100)+'%;top:'+((i*i*17.271)%100)+'%;animation-delay:-'+(i%13)*.2+'s"></i>')+'</div><div class="pt-orbit">'+many(8,i=>'<button type="button" data-pt="'+i+'" aria-label="'+(i+1)+'번 궤도" style="--a:'+(45*i)+'deg">'+(i+1)+'</button>')+
 '</div><div class="pt-comet"></div><div class="pt-ship">'+cockpit+'</div><div class="pt-planet"><b>0</b><span>POINTS</span></div></div>'
 const info=()=>'<span>구간 '+(wave+1)+' / 24</span><strong style="color:#ff8a9c">'+'♥ '.repeat(lives)+'♡ '.repeat(3-lives)+'</strong>'
 show('오로라 서바이벌','♥ ♥ ♥',field+'<p>수정이 외곽선에 닿을 때 그 칸에 비행선을 두세요.</p>'+go('비행 시작'),k=>{
  if(k==='go'){
   if(launched)return
   launched=true;$('.pt-go').remove()
   stageHint('원하는 칸을 누르거나 좌우로 이동하세요.')
   $('.pt-space').insertAdjacentHTML('afterend',row(btn('L','반시계'),btn('R','시계')))
   nextWave()
   let prev=0
   timer(42,t=>{
    elapsed+=t-prev;prev=t
    const pct=Math.min(1,elapsed/(1680-34*wave))
    if((wave+1)%6===0)$('.pt-comet').style.opacity=pct>.67?'0':'1'
    for(let b of objects)b.style.transform='rotate('+b.dataset.angle+'deg) translateY('+(-330*pct)+'%) scale('+(0.18+.82*pct)+') rotate('+(pct*250)+'deg)'
    if(pct===1){
     if(hazards.includes(lane)){lives--;ctx.sound('lose');stageHint('운석 충돌 · 보호막 −1')}
     else if(lane===prize){burst9($('.pt-ship'));score+=4;gems++;ctx.sound('win');stageHint('수정 획득 · +4점')}
     else{score+=2;ctx.sound('tap');stageHint('안전 통과 · +2점')}
     ctx.progress?.(score)
     $('.pt-planet b').textContent=score
     wave++
     if(!lives||wave>=24)return end()
     nextWave()
    }
   },end)
  }else{
   let offset=k==='L'?-1:k==='R'?1:((+k-lane+12)%8)-4
   spin+=offset;lane=(lane+offset+8)%8
   $('.pt-ship').style.transform='rotate('+(spin*45)+'deg) translateY(-330%)'
   ctx.sound('tap')
  }
 },{ArrowLeft:'L',ArrowRight:'R',...Object.fromEntries(arr(8).map(i=>[i+1,i]))})
 function stageHint(text){$('p').textContent=text}
 function nextWave(){
  top.innerHTML=info()
  elapsed=0
  $('.pt-comet').style.opacity='1'
  if((wave+1)%6===0)stageHint('기억 구간 · 수정이 잠시 뒤 사라져요!')
  prize=(lane+pick([-2,-1,1,2])+8)%8
  hazards=mix(arr(8).filter(i=>i!==prize)).slice(0,2+Math.floor(wave/7))
  $('.pt-comet').innerHTML=[prize,...hazards].map((j,i)=>'<i data-angle="'+j*45+'" class="'+(i?'pt-rock':'pt-gem')+'"></i>').join('')
  objects=[...$('.pt-comet').children]
 }
 function end(){
  const bonus=lives&&wave===24?4:0
  if(bonus)ctx.progress?.(score+bonus)
  finish(score+bonus,wave+'구간 비행 · 수정 '+gems+'개 획득 · '+(bonus?'완주 보너스 +4점':'보호막 소진'))
 }
}
const lights=()=>'<div class="pt-lamps">'+many(6,i=>'<i style="--swivel:'+(-32+i*13)+'deg;--light:'+colors[i%4]+';--delay:-'+i*.3+'s"></i>')+'</div><div class="pt-stagefloor"></div>'
function avatar(i){
 const tint=['#56eaff','#ff7dc0','#ad9cff'][i]
 return '<svg class="pt-bot" viewBox="0 0 140 184" style="--tint:'+tint+'" aria-hidden="true"><ellipse cx="70" cy="163" rx="43" ry="8" fill="#02091c" opacity=".65"/><g stroke-linejoin="round" stroke-linecap="round" fill="none">'+
 many(4,j=>'<path class="pt-limb" stroke="'+(j<2?'#6f7fa2':'#c8d6ed')+'" stroke-width="'+(j<2?14:10)+'" />')+
 '<g class="pt-torso"><path d="M48 72 Q70 57 92 72 L85 107 Q70 115 55 107Z" fill="#dde6ff" stroke="#aabbdc" stroke-width="2"/><path d="M50 75 L70 83 90 75 85 91 70 97 55 91Z" fill="'+tint+'"/><rect x="47" y="22" width="46" height="40" rx="16" fill="#cad8ec"/><rect x="49" y="31" width="42" height="25" rx="11" fill="#132140"/><path d="M61 41 V46 M79 41 V46" stroke="'+tint+'" stroke-width="5"/></g>'+
 many(4,j=>'<ellipse class="pt-joint" rx="'+(j<2?11:7)+'" ry="6" fill="'+tint+'"/>')+'</g></svg>'
}
function moveDancers(stage,d,amount){
 const a=amount,shift=(d===0?-1:d===3?1:0),x=shift*a*15,y=(d===1?17:d===2?-5:1)*a
 const paths=[]
 for(const sign of [-1,1]){
  paths.push([[70+12*sign+x,105+y],[70+(17+(d===1?13*a:0))*sign+x*.7,132+y*.42],[70+sign*(18+(shift===sign?23*a:0)),158]])
 }
 for(const sign of [-1,1]){
  const high=d===2
  const out=shift===sign
  paths.push([[70+19*sign+x,75+y],[70+sign*(27+(high?9:out?7:0)*a)+x,94-(high?39:out?29:6)*a+y],[70+sign*(31+(high?11:out?18:-24)*a)+x,115-(high?82:out?61:32)*a+y]])
 }
 const lines=paths.map(p=>'M'+p[0].join(' ')+' L'+p[1].join(' ')+' '+p[2].join(' '))
 stage.querySelectorAll('.pt-bot').forEach(el=>{
  el.querySelector('.pt-torso').setAttribute('transform','translate('+x+' '+y+') rotate('+(shift*a*5)+' 70 90)')
  el.querySelectorAll('.pt-limb').forEach((p,j)=>p.setAttribute('d',lines[j]))
  el.querySelectorAll('.pt-joint').forEach((p,j)=>p.setAttribute('transform','translate('+paths[j][2].join(' ')+')'))
 })
}
function dance({ctx,show,timer,stage,$,top,finish,note,range}){
 const beat=500,lead=beat*4,total=32
 let t=0,grade=0,streak=0,high=0,exact=0,beatIndex=-5
 const pattern=arr(total).map(i=>({lane:(i%4===3?rand(4):[0,2,1,3,2,0,3,1][i%8]),at:lead+i*beat,hit:false}))
 const ensemble='<div class="pt-dancers">'+many(3,i=>avatar(i))+'</div>'
 const scene='<div class="pt-floor"><div class="b9stage">'+lights()+ensemble+'</div><div class="pt-beams">'+many(4,i=>'<div class="pt-lane" style="--tone:'+colors[i]+'"></div>')+'</div><div class="pt-grade" aria-live="polite">준비</div><div class="pt-hitzone"></div><div class="pt-notes">'+pattern.map(n=>'<i style="--tone:'+colors[n.lane]+';left:'+(12.5+25*n.lane)+'%">'+dirs[n.lane]+'</i>').join('')+'</div></div>'
 const controls=grid(4,dirs.map((dir,i)=>btn(i,dir)).join(''),'pt-steps')
 show('스텝 크루','32스텝',title('판정선에 맞춰 스텝을 밟아요.','화살표가 내려오면 같은 방향의 패드를 누르세요.')+scene+row(go('음악 시작'),btn('crew','합동 무대 만들기')),k=>{
  if(k==='crew')return crew()
  run()
 })
 moveDancers(stage,2,.75)
 function crew(){
  let steps=[],section=0
  const labels=['왼쪽 스텝','무릎 굽히기','양손 들기','오른쪽 스텝']
  const display=()=>'<div class="pt-phrase">'+many(8,i=>'<i style="--tone:'+colors[steps[i]??2]+'">'+(dirs[steps[i]]??'·')+'</i>')+'</div>'
  const art='<div class="pt-club pt-danceclub">'+lights()+'<div class="pt-dancers">'+many(3,i=>avatar(i))+'</div></div>'
  function builder(){
   show('합동 무대 · 안무 구성',steps.length+' / 8',art+title('여덟 동작으로 만드는 무대','패드로 안무를 정하세요. 같은 안무를 네 번 반복해요.')+display()+controls+
    row(btn('back','한 칸 지우기'),btn('preset','추천 안무'))+(steps.length===8?go('합동 무대 시작'):''),k=>{
     if(k==='go'&&steps.length===8)return perform()
     if(k==='back')steps.pop()
     else if(k==='preset')steps=[0,1,3,1,2,0,3,2]
     else if(steps.length<8){steps.push(+k);note([261.63,329.63,392,523.25][k],.22,'triangle',.15)}
     else return
     builder()
    },range(4,keys))
   moveDancers(stage,steps.at(-1)??1,steps.length?1:0)
   if(steps.length){
    $('p').textContent=steps.length===8?'8개 동작 완성! 화면의 동작에 맞추어 같은 패드를 눌러요.':'이번 동작 · '+labels[steps.at(-1)]
   }
   $('[data-pt="back"]').disabled=!steps.length
  }
  function perform(){
   ctx.downbeat?.(); const pace=500
   let now=-4,last=-5,stats=[0,0,0,0],correct=0
   show('합동 무대','0점',art+title('카운트다운','한 명은 패드를 맡고 친구들은 동작을 따라 해요.')+display()+controls,k=>{
    if(now<0||now>=32||last===now)return
    last=now
    const ok=+k===steps[now%8]
    if(ok){burst9($('.pt-steps').children[+k],colors[+k]);correct++;stats[Math.floor(now/8)]++;ctx.progress?.(Math.round(correct*100/32))}
    $('.pt-phrase').children[now%8].classList.add(ok?'pt-cleared':'pt-missed')
    $('p').textContent=(ok?'성공! ':'다음 박자에 다시! ')+'다음 동작 · '+(now===31?'마무리':labels[steps[(now+1)%8]])
    top.lastElementChild.textContent=Math.round(correct*100/32)+'점'
    if(ok)note([329.63,392,440,523.25][k],.37,'triangle',.17)
    else note(127,.17,'triangle',.09,65)
   },range(4,keys))
   const track=$('.pt-phrase')
   let lastFrame=-100
   timer(36*pace/1000,t=>{
    const count=Math.floor(t/pace)-4
    if(count>=32)return
    if(count!==now||count===-4&&lastFrame===-100){
     now=count
     if(count<0){$('h2').textContent='준비 · '+(-now);note(493.88,.17,'sine',.085)}
     else{
      section=Math.floor(now/8)
      top.firstElementChild.textContent='합동 무대 · '+(section+1)+' / 4'
      $('h2').textContent=dirs[steps[now%8]]+' '+labels[steps[now%8]]
      $('p').textContent='다음 동작 · '+(now===31?'마무리':labels[steps[(now+1)%8]])
      for(let j=0;j<8;j++){
       let b=track.children[j]
       if(!(now%8))b.classList.remove('pt-missed','pt-cleared')
       b.classList.toggle('pt-active',now%8===j)
      }
     }
    }
    if(t-lastFrame>32){
     moveDancers(stage,now>=0?steps[now%8]:1,now<0?.18:Math.min(1,Math.sin(Math.PI*(t%pace)/pace)*1.9))
     lastFrame=t
    }
   },()=>finish(correct*100/32,'네 번의 합동 안무 · 성공 '+stats.join(' / ')+'회'))
  }
  builder()
 }

 function run(){
  ctx.downbeat?.()
  show('스텝 크루','0점',scene+controls+'<p>판정선에 닿을 때 패드나 키보드 방향키를 누르세요.</p>',press,range(4,keys))
  const notes=Array.from($('.pt-notes').children)
  let lastHit=0,dancedAt=-100
  function feedback(text,which){
   $('.pt-grade').textContent=text
   top.innerHTML='<span>'+streak+' COMBO</span><strong>'+Math.round(grade*100/total)+'점</strong>'
   stage.querySelectorAll('.pt-steps button').forEach((b,i)=>b.classList.toggle('pt-hit',i===which))
   lastHit=t
   if(which!=null)burst9($('.pt-floor'),colors[which],12.5+25*which,85)
   $('.pt-grade').dataset.grade=text
  }
  function press(k){
   let n=pattern.findIndex(n=>!n.hit&&Math.abs(t-n.at)<=206)
   if(n<0||t<lead-206)return
   let hit=pattern[n];hit.hit=true;notes[n].hidden=true
   if(+k!==hit.lane){streak=0;feedback('MISS');return}
   streak++;high=Math.max(high,streak)
   const perfect=Math.abs(t-hit.at)<=112
   grade+=perfect?1:.6;if(perfect)exact++
   ctx.progress?.(Math.round(grade*100/total))
   note([261.63,329.63,392,493.88][+k],.19,'triangle',.12)
   feedback(perfect?'PERFECT':'GOOD',+k)
  }
  timer((lead+beat*total)/1000,elapsed=>{
   t=elapsed
   let idx=Math.floor((t-lead)/beat)
   if(t-dancedAt>40){
    const n=pattern[Math.max(0,Math.min(idx,total-1))]
    moveDancers(stage,n.lane,Math.sin((t%beat)*Math.PI/beat)*.97)
    dancedAt=t
   }
   if(idx>beatIndex){
    beatIndex=idx
    $('.pt-floor').classList.toggle('pt-downbeat',idx%2===0)
    if(idx<0){$('.pt-grade').textContent=-idx;note(440,.1,'sine',.08)}
    else{
     if(!idx&&t<lead+30&&!pattern[0].hit)$('.pt-grade').textContent='GO'
    }
   }
   if(t-lastHit>220)stage.querySelectorAll('.pt-steps .pt-hit').forEach(b=>b.classList.remove('pt-hit'))
   pattern.forEach((item,i)=>{
    if(item.hit)return
    const distance=item.at-t
    if(distance>lead)return
    if(distance< -206){item.hit=true;streak=0;notes[i].hidden=true;feedback('MISS')}
    else notes[i].style.top=(85-distance/lead*85)+'%'
   })
  },()=>finish(grade*100/total,'정확 '+exact+'회 · 최고 '+high+'콤보 · 32스텝'))
 }
}
