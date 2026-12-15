// Thumb arcade · all courses have the same layout and clock on every phone.
export const games=[
 [531,'꿀벌 꽃배달','봄 들판을 날아 보랏빛 꽃가루를 모아 벌집까지 배달해요.','Sun',68,
  '보라색 꽃에서 꽃가루를 모아 가운데 황금 벌집으로 돌아오세요. 한 번에 4개까지 실을 수 있어요.',
  '꽃가루를 얻으면 2점, 벌집으로 배달하면 개당 3점이 더해져요. 꽃바람을 쓰면 주변의 꽃가루도 모여요.'],
 [532,'산호초 대탈출','산호 사이를 누비며 해파리를 피하고 반짝이는 진주를 모아요.','Fish',67,
  '상하좌우로 헤엄쳐 하얀 진주를 모으세요. 물살에 살짝 밀리므로 방향을 미리 바꿔 주세요.',
  '진주 하나에 5점이에요. 해파리에 닿으면 잠깐 멈춰요. 물방울로 몸을 감싸면 무사히 지나갈 수 있어요.'],
 [533,'혜성 질주','우주선으로 별길을 따라 날며 반짝이는 별을 모아요.','Rocket',113,
  '방향키로 우주선을 움직여 노란 별을 모으세요. 별 하나에 4점이에요.',
  '운석에 닿으면 잠깐 멈춰요. 별빛 자석을 켜면 주변의 별이 끌려와요.'],
 [534,'황금 미로 탐험','작은 여우와 함께 정원 미로를 달리며 황금 보석을 모아요.','Gem',125,
  '방향키를 짧게 누르면 한 칸, 길게 누르면 계속 이동해요. 길목의 황금 보석 20개를 모두 찾아보세요.',
  '보석 하나에 5점이에요. 달팽이와 부딪히면 잠깐 쉬어요. 바람 질주를 쓰면 달팽이를 통과하며 빠르게 달려요.']
].map(([id,title,desc,icon,card,a,b])=>({id,title,desc,icon,art:'assets/cards/'+card+'.webp',rules:[a,b,'30초 동안 최대 100점을 얻을 수 있어요. 화면의 방향키로 이동하고 오른쪽 버튼으로 특수 능력을 쓰세요. 키보드는 방향키와 스페이스바예요.'],mins:1,dimension:false,control:'방향키'}))

const style=`
.pad8::before,.pad8::after{content:'';position:absolute;z-index:-1;inset:0;pointer-events:none}
.pad8::before{background:var(--cover) center/cover;opacity:.22;filter:saturate(1.4)}
.pad8::after{background:radial-gradient(ellipse at center,#080d2100,#060d2285 58%,#04091ce8 94%),repeating-linear-gradient(135deg,#fff0 0 6px,#fff1 7px 8px)}
.pad8 .p8Panel .p8Top{padding:11px 14px 9px;background:linear-gradient(150deg,#1b274aca,#071024da);border-radius:18px;border:1px solid #ffffff38;box-shadow:0 9px 18px #0003}
.pad8 .p8Stats strong{display:flex;align-items:center;gap:6px;transform-origin:left}
.pad8 .p8Stats strong:before{content:'';display:inline-block;background:var(--crew);width:.42em;height:.73em;clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%)}
.pad8 .p8Top .p8Meter i{background:linear-gradient(90deg,var(--crew),var(--hi),#fff7c4)}
.pad8 .p8Field{outline:3px solid #d6ecff40;outline-offset:4px}
.pad8 .p8Deck .p8Stick{background:radial-gradient(circle,#07101f 42%,#223950 70%,#fff8);box-shadow:inset 0 0 0 1px #ffffff42,0 4px 0 #071120,0 9px 23px #070c1a99}
.pad8 .p8Deck .p8Stick button:not(.active){background:linear-gradient(180deg,#557297,#202f4c);box-shadow:inset 0 1.5px 2px #ffffff80,inset 0 -5px 0 #172442,0 2px 4px #0005}
.pad8 .p8Deck .p8Stick .active svg{margin-top:4px}
.pad8 .p8Stick .p8Hub{background:radial-gradient(circle at 42% 34%,#fff 0%,var(--crew) 19%,#253b64 65%,#213254);outline:2px solid #ffffff44}
.pad8 .p8Act .p8Power:not(.charging){background:linear-gradient(155deg,#fff9 0%,#fff0 40%,#fff3),var(--hi);box-shadow:inset 0 2px 1px #fff8,inset 0 -5px 0 #18245247,0 7px 12px #0d102f77}
.pad8 .p8Act .p8Power.engaged{outline:3px solid #fff;outline-offset:2px}
.pad8 .p8Act .p8Hint{text-shadow:0 0 6px #00102c}
@media(max-height:670px){.pad8 .p8Panel .p8Top{padding:5px 8px 7px;border-radius:12px}}
.pad8{--hi:#7cffe4;--tint:#123e49;--gap:clamp(6px,1.3dvh,14px);font-variant-numeric:tabular-nums;position:relative;width:100%;height:100%;display:grid;place-items:center;isolation:isolate;background:radial-gradient(ellipse at 48% 15%,var(--tint),#060e1d 92%);line-height:1.22;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:none;-webkit-touch-callout:none;color:#edf5ff}
.pad8 .p8Panel{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:var(--gap);width:min(100%,520px);height:min(100%,940px);padding:var(--gap) max(9px,2.8%) max(var(--gap),env(safe-area-inset-bottom));min-height:0;max-width:100%}
.pad8 .p8Top{min-width:0}
.pad8 .p8Stats,.pad8 .p8Deck{display:flex;align-items:center;justify-content:space-between;gap:7px}
.pad8 .p8Stats>strong{font-size:clamp(22px,6.8vw,32px);font-weight:880;letter-spacing:-.045em;color:var(--hi);line-height:1}
.pad8 .p8Stats>span{font-size:clamp(13px,3.6vw,16px);font-weight:720}
.pad8 .p8Clock{display:flex;gap:4px;align-items:center;color:#fff;font-size:clamp(16px,4.2vw,22px)}.pad8 .p8Clock svg{width:18px;height:18px}.pad8 .p8Clock.hot{color:#ffab91}
.pad8 .p8Meter{height:5px;border-radius:5px;background:#dae3ff2e;margin-top:8px;overflow:hidden}
.pad8 .p8Meter i{display:block;width:100%;height:100%;background:var(--hi);transform-origin:left}
.pad8 .p8Arena{display:grid;place-items:center;container-type:size;position:relative;min-height:0}
.pad8 .p8Field{position:relative;overflow:hidden;isolation:isolate;aspect-ratio:1/1;width:100%;max-height:100%;border:1px solid #fffffe47;border-radius:20px;box-shadow:0 8px 25px #0004}
@supports (width:1cqh){.pad8 .p8Field{width:min(100cqh,100cqw)}}
.pad8 canvas{display:block;width:100%;height:100%;touch-action:none}
.pad8 .p8Curtain{position:absolute;inset:0;background:#04172c65;display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;pointer-events:none;text-shadow:0 3px 14px #001221;color:white}
.pad8 .p8Curtain>b{font-size:clamp(58px,17cqw,86px);line-height:1;font-weight:910}.pad8 .p8Curtain>span{font-size:clamp(16px,5.7cqw,24px);font-weight:820}
.pad8 .p8Deck{justify-content:space-around;gap:8px;align-self:center}
.pad8 .p8Stick{position:relative;width:clamp(134px,min(46vw,23dvh),198px);aspect-ratio:1;display:grid;place-items:center;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:0;border-radius:50%;background:radial-gradient(circle,#273851,#0b1527 68%,#35465e);box-shadow:inset 0 0 0 1px #fff2;touch-action:none;flex:none}
.pad8 button{line-height:1;-webkit-tap-highlight-color:transparent;touch-action:none;padding:0}
.pad8 .p8Stick button{display:grid;place-items:center;border-radius:14px;width:100%;height:100%;background:linear-gradient(#435a77,#263752);box-shadow:inset 0 1px 1px #ffffff52,inset 0 -4px 0 #07162c75;color:#e4edff;transition:none}
.pad8 .p8Stick button svg{width:54%;height:54%;pointer-events:none}
.pad8 .p8Stick button.active{color:#07142b;background:var(--hi);box-shadow:0 0 16px #b4ffee42,inset 0 -2px 1px #171c4d5c}
.pad8 .p8Hub{grid-area:2/2;width:64%;height:64%;border-radius:50%;background:radial-gradient(circle at 47% 24%,#8ba0b4,#425976 52%,#17263a);box-shadow:0 3px 7px #09122a;transition:transform .045s;pointer-events:none;z-index:2}
.pad8 .p8Act{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:clamp(13px,3.4vw,16px);font-weight:660;min-width:0;flex:1;max-width:240px;color:#ebf5ff;line-height:1.34}
.pad8 .p8Power{width:min(100%,184px);min-height:57px;padding:9px 4px 11px;box-shadow:inset 0 -4px 0 #04173332,0 5px 19px #0208154a;border-radius:16px;background:var(--hi);color:#0c1831;position:relative;overflow:hidden;isolation:isolate;font-size:clamp(16px,4.7vw,22px);font-weight:850;display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center}
.pad8 .p8Power:active{transform:translateY(2px)}.pad8 .p8Power span{font-size:12px;font-weight:720;line-height:1.2}.pad8 .p8Power.charging{background:#344960;color:#d4e6ff}.pad8 .p8Power.charging:before{content:'';position:absolute;inset:0;background:#0e877e;transform:scaleX(var(--charge));transform-origin:left;z-index:-1}
@media(max-height:590px){.pad8 .p8Panel{padding-block:6px;gap:6px}.pad8 .p8Stats>strong{font-size:21px}.pad8 .p8Deck{gap:6px}.pad8 .p8Stick{width:132px}.pad8 .p8Meter{margin-top:5px;height:4px}}
@media(max-height:545px) and (min-width:470px){.pad8 .p8Panel{width:min(95%,780px);grid-template-rows:auto minmax(0,1fr);grid-template-columns:minmax(0,1fr) 45%;gap:6px 12px;padding:6px 0}.pad8 .p8Arena{grid-area:1/1/3/2}.pad8 .p8Top{grid-area:1/2}.pad8 .p8Stats span{font-size:12px}.pad8 .p8Stats>strong{font-size:20px}.pad8 .p8Deck{grid-area:2/2}.pad8 .p8Stick{width:clamp(126px,22vw,160px)}.pad8 .p8Act{font-size:12px}.pad8 .p8Power{font-size:14px}.pad8 .p8Power span{font-size:11px}}
`
const tau=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const directions=[[0,-1],[1,0],[0,1],[-1,0]],arrows=['위','오른쪽','아래','왼쪽'],areas=['1/2','2/3','3/2','2/1']
const palettes=[
 ['#ffdd7d','#194f4d','꽃바람','꽃가루를 모아 벌집으로!','꽃가루 모으기'],
 ['#74edff','#0c4761','물방울','진주를 모으고 해파리는 피해요','해파리 보호막'],
 ['#a8b9ff','#332564','별빛 자석','별을 모으고 운석은 피해요','주변 별 끌어오기'],
 ['#98f7aa','#134b46','바람 질주','미로를 달려 보석을 모아요','빠르게 통과하기']
]
const arrow=(a,i)=>'<button type="button" data-dir="'+i+'" aria-label="'+a+'" style="grid-area:'+areas[i]+'"><svg viewBox="0 0 24 24" style="transform:rotate('+90*i+'deg)" aria-hidden="true"><path d="M5 15 12 8l7 7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
function ui(root,index){
 const [hi,tint,name,hint,ability]=palettes[index]
 root.innerHTML='<style>'+style+'</style><div class="pad8" style="--hi:'+hi+';--tint:'+tint+'"><div class="p8Panel">'+
 '<div class="p8Top"><div class="p8Stats"><strong>0점</strong><span></span><b class="p8Clock"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg><span>30초</span></b></div><div class="p8Meter"><i></i></div></div>'+
 '<div class="p8Arena"><div class="p8Field"><canvas role="img" aria-label="'+games[index].title+' 경기장"></canvas><div class="p8Curtain"><b>3</b><span>'+hint+'</span></div></div></div>'+
 '<div class="p8Deck"><div class="p8Stick" role="group" aria-label="방향키">'+arrows.map(arrow).join('')+'<div class="p8Hub"></div></div><div class="p8Act"><div class="p8Hint"></div><button type="button" class="p8Power" aria-label="'+name+'"><b>'+name+'</b><span>'+ability+'</span></button></div></div></div></div>'
 const get=s=>root.querySelector(s)
 return {screen:get('canvas'),shade:get('.p8Curtain'),panel:get('.pad8'),stick:get('.p8Stick'),hub:get('.p8Hub'),keys:[...root.querySelectorAll('.p8Stick button')],power:get('.p8Power'),score:get('.p8Stats strong'),detail:get('.p8Stats>span'),clock:get('.p8Clock span'),meter:get('.p8Meter i'),hint:get('.p8Hint'),ability:get('.p8Power span')}
}

function controls(u,s,signal){
 const held=new Set(),pad=u.stick
 let touch=null,tx=0,ty=0,heroX=0,heroY=0
 const reset=()=>{held.clear();touch=null;tx=ty=0;s.target=null;s.moveX=s.moveY=0;s.turn=s.tap=-1;s.pulse=0;paint()}
 function paint(){
  const x=s.moveX,y=s.moveY
  u.hub.style.transform='translate('+(x*35)+'%,'+(y*35)+'%)'
  u.keys.forEach((b,i)=>b.classList.toggle('active',x*directions[i][0]+y*directions[i][1]>.32))
 }
 function update(){
  let x=tx+(+held.has(1))-(+held.has(3)),y=ty+(+held.has(2))-(+held.has(0))
  const len=Math.hypot(x,y)
  if(len){
   const turn=Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?2:0
   if(s.turn!==turn)s.tap=turn
   s.turn=turn;s.moveX=x/len;s.moveY=y/len;s.pulse=.103
  }else s.turn=-1
  paint()
 }
 function steer(e){
  if(e.pointerId!==touch)return
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  const d=Math.hypot(x,y),snap=r.width*.136
  tx=ty=0
  if(d>snap){tx=Math.abs(x)<d*.32?0:x/d;ty=Math.abs(y)<d*.32?0:y/d}
  update()
 }
 function moveBoard(e){
  if(e.pointerId!==touch)return
  const r=u.screen.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*396,y=(e.clientY-r.top)/r.height*396
  if(s.index===3){
   const dx=x-heroX,dy=y-heroY
   if(Math.hypot(dx,dy)>12){tx=dx;ty=dy;heroX=x;heroY=y;update()}
  }else s.target={x,y}
 }
 function on(obj,name,fn){obj.addEventListener(name,fn,{signal})}
 for(const el of [pad,u.screen]){
  on(el,'pointerdown',e=>{
   if(e.button!==0||touch!==null)return
   e.preventDefault();touch=e.pointerId
   if(el.hasPointerCapture?.(e.pointerId)===false)try{el.setPointerCapture(e.pointerId)}catch{}
   if(el===pad)steer(e)
   else {heroX=s.p.x;heroY=s.p.y;moveBoard(e)}
  })
  on(el,'pointermove',el===pad?steer:moveBoard)
  const up=e=>{if(e.pointerId===touch){touch=null;tx=ty=0;s.target=null;update()}}
  for(const event of ['pointerup','pointercancel','lostpointercapture'])on(el,event,up)
 }
 for(const [i,key] of u.keys.entries())on(key,'click',e=>{
  if(e.detail===0){[tx,ty]=directions[i];update();tx=ty=0;update()}
 })
 on(u.power,'pointerdown',e=>{if(e.button===0)s.power()})
 on(u.power,'click',e=>{if(e.detail===0)s.power()})
 const codes=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','KeyW','KeyD','KeyS','KeyA']
 on(window,'keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)s.power();return}
  const k=codes.indexOf(e.code)
  if(k===-1)return
  e.preventDefault()
  if(!e.repeat){held.add(k%4);update()}
 })
 on(window,'keyup',e=>{const k=codes.indexOf(e.code);if(k!==-1){held.delete(k%4);update()}})
 on(window,'blur',reset)
 on(document,'visibilitychange',reset)
 return dt=>{
  if(s.turn===-1&&s.pulse>0){
   s.pulse-=dt
   if(s.pulse<=0){s.moveX=s.moveY=0;paint()}
  }
  if(s.target){
   const d=dist(s.p,s.target)
   if(d>7)return [(s.target.x-s.p.x)/d,(s.target.y-s.p.y)/d]
   return [0,0]
  }
  return [s.moveX,s.moveY]
 }
}

const maze=[
 '...........',
 '.##.#.#.##.',
 '.#..#.#..#.',
 '...##.##...',
 '.#.......#.',
 '.###...###.',
 '.#.......#.',
 '...##.##...',
 '.#..#.#..#.',
 '.##.#.#.##.',
 '...........'
]
const gems=[[0,0],[5,0],[10,0],[2,2],[8,2],[1,3],[9,3],[0,5],[10,5],[2,4],[8,4],[5,3],[5,7],[3,8],[7,8],[1,7],[9,7],[0,10],[5,10],[10,10]]
const tile=n=>n*36+18
const seeded=initial=>{let a=initial;return ()=>((a=Math.imul(1664525,a)+1013904223|0)>>>0)/4294967296}
const text=(el,value)=>{if(el.textContent!==value)el.textContent=value}
export function mount({root,signal,game,finish,progress,sound=()=>{},teamColor}){
 const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches
 const index=game.id-531,u=ui(root,index),rnd=seeded(108+index),spark=seeded(98+index),p={x:198,y:198,vx:0,vy:0,face:1}
 const s={index,p,moveX:0,moveY:0,turn:-1,tap:-1,pulse:0,target:null,t:-2.1,score:0,stun:0,safe:0,active:0,recover:0,particles:[],labels:[],items:[],enemies:[],trail:[],carried:0,delivered:0,got:0}
 let ended=false,raf=0,doneTimer=0,nextItem=0,nextEnemy=0,countdown=4
 const joy=controls(u,s,signal)
 s.team=/^#[a-f0-9]{6}$/i.test(teamColor)?teamColor:palettes[index][0]
 u.panel.style.setProperty('--crew',s.team)
 const home={x:198,y:198}
 if(index===0){
  for(let i=0;i<10;i++){
   const angle=tau*i/10-.92,r=i%2?116:164
   s.items.push({x:198+Math.cos(angle)*r,y:198+Math.sin(angle)*r,cool:0,phase:tau*rnd()})
  }
 }
 if(index===1){p.x=88;p.y=213}
 if(index===2){p.y=312}
 if(index===3){
  p.col=p.row=5;p.to=null
  s.items=gems.map(([x,y])=>({x:tile(x),y:tile(y),phase:rnd()*tau}))
  s.enemies=[0,10,4,6].map((row,i)=>({row,x:198+(i<2?180:108)*Math.cos(i%2?2.72:.24),y:tile(row)}))
 }
 const renderer=artwork(u.screen,s)
 function burst(x,y,color,n=10){
  for(let j=0;j<n;j++){
   const a=tau*spark(),speed=45+spark()*95
   s.particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,t:.29+spark()*.34,c:color})
  }
 }
 function label(pt,message,color='#fff8bd'){
  s.labels.push({x:clamp(pt.x,40,356),y:clamp(pt.y-18,54,375),message,color,t:.72})
 }
 function award(pt,value){
  s.score=Math.min(100,s.score+value)
  progress?.(s.score);text(u.score,s.score+'점')
  if(!reduced)u.score.animate?.([{transform:'scale(1.22)',color:'#fff'},{transform:'scale(1)'}],{duration:240})
  label(pt,'+'+value);burst(pt.x,pt.y,'#fff7a0');sound('hit')
 }
 function hit(){
  if(s.safe>0||s.stun>0)return
  s.stun=.44;s.safe=1.45
  burst(p.x,p.y,'#ff8995');label(p,'앗!','#ffd7d8');sound('lose')
 }
 s.power=()=>{
  if(s.t<0||ended||s.recover>0||signal.aborted||s.t>=30)return
  s.engaged=true;s.active=index===1?3:2.6;s.recover=7
  if(index===1||index===3){s.stun=0;s.safe=s.active+.14}
  sound('tap');burst(p.x,p.y,'#b2fffc',14)
 }
 function move(dx,dy,speed,smooth,dt){
  const ease=1-Math.exp(-smooth*dt)
  p.vx+=(dx*speed-p.vx)*ease;p.vy+=(dy*speed-p.vy)*ease
  p.x=clamp(p.x+p.vx*dt,19,377);p.y=clamp(p.y+p.vy*dt,19,377)
  if(Math.abs(p.vx)>10)p.face=p.vx>0?1:-1
 }
 function step(dt){
  const [dx,dy]=joy(dt)
  if(dx||dy)s.engaged=true
  for(const k of ['stun','safe','active','recover'])if(s[k]>0)s[k]=Math.max(0,s[k]-dt)
  if(index===0){
   move(dx,dy,198,17,dt)
   for(const f of s.items){
    if(f.cool>0){f.cool-=dt;continue}
    if(s.carried<4&&s.got<20&&dist(f,p)<(s.active?118:31)){
     f.cool=5;s.carried++;s.got++;award(f,2)
    }
   }
   if(s.carried&&dist(p,home)<38){
    s.delivered+=s.carried;award(home,s.carried*3);s.carried=0
   }
  }
  if(index===1||index===2){
   const sea=index===1
   if(s.stun>0){p.vx=p.vy=0}
   else move(dx,dy,sea?213:268,sea?8:16,dt)
   const time=Math.max(0,s.t)
   if(time>=nextItem){
    if(sea){
     const a=s.itemsBorn||0;s.itemsBorn=a+1
     s.items.push({x:414,y:201+115*Math.sin(a*1.24),phase:a})
     nextItem+=.965
    }else{
     const a=s.itemsBorn||0;s.itemsBorn=a+1
     s.items.push({x:198+125*Math.sin(a*.89)+20*Math.sin(a*2),y:-22,phase:a})
     nextItem+=.79
    }
   }
   const pace=sea?104+time*1.7:129+time*3.6
   if(time>=nextEnemy){
    const j=s.enemyBorn||0;s.enemyBorn=j+1
    let lane=sea?198+137*Math.sin(j*2.24+2):48+rnd()*300
    if(s.items.some(it=>(sea?it.x>318:it.y<72)&&Math.abs((sea?it.y:it.x)-lane)<60))lane=lane>198?lane-118:lane+118
    s.enemies.push({x:sea?426:lane,y:sea?lane:-33,phase:j,r:sea?20:13+rnd()*9})
    nextEnemy+=sea?1.26-time*.016:1.07-time*.015
   }
   for(const [collection,enemy] of [[s.items,false],[s.enemies,true]]){
    for(let i=collection.length-1;i>=0;i--){
     const it=collection[i],phase=it.phase
     if(sea){
      it.x-=pace*dt*(enemy?.92:1)
      it.y+=dt*(enemy?42:17)*Math.cos(phase+time*(enemy?2.1:2.8))
     }else{
      it.y+=pace*dt*(enemy?1.08:1)
      if(enemy)it.x+=dt*45*Math.cos(phase+time*1.84)
      if(!enemy&&s.active&&dist(it,p)<129){
       const blend=1-Math.exp(-9*dt)
       it.x+=(p.x-it.x)*blend;it.y+=(p.y-it.y)*blend
      }
     }
     if(it.y>437||it.x< -38){collection.splice(i,1);continue}
     if(dist(p,it)<(enemy?it.r+10:sea?29:27)){
      if(enemy){
       if(sea&&s.active){burst(it.x,it.y,'#9dffe9');collection.splice(i,1)}
       else if(!s.safe){hit();collection.splice(i,1)}
      }else if(s.engaged&&!s.stun&&s.score<100){
       s.got++;award(it,sea?5:4);collection.splice(i,1)
      }
     }
    }
   }
  }
  if(index===3){
   if(!p.to&&!s.stun&&(s.tap!==-1||s.turn!==-1)){
    const [vx,vy]=directions[s.tap!==-1?s.tap:s.turn]
    s.tap=-1
    if(maze[p.row+vy]?.[p.col+vx]==='.'){
     p.to={x:tile(p.col+vx),y:tile(p.row+vy)}
     p.col+=vx;p.row+=vy
     if(vx)p.face=vx
    }
   }
   if(p.to&&!s.stun){
    const d=dist(p,p.to),speed=(s.active?264:158)*dt
    if(d<=speed){p.x=p.to.x;p.y=p.to.y;p.to=null}
    else {p.x+=(p.to.x-p.x)*speed/d;p.y+=(p.to.y-p.y)*speed/d}
   }
   for(let i=0;i<s.enemies.length;i++){
    const e=s.enemies[i],span=i<2?180:108
    e.x=198+span*Math.cos((i%2?2.72:.24)+s.t*(i<2?.78:1.11));e.y=tile(e.row)
    if(!s.safe&&dist(p,e)<23)hit()
   }
   for(let i=s.items.length-1;i>=0;i--)if(dist(p,s.items[i])<16){
    s.got++;award(s.items[i],5);s.items.splice(i,1)
   }
  }
  s.particles=s.particles.filter(it=>{it.x+=it.vx*dt;it.y+=it.vy*dt;it.vy+=110*dt;it.t-=dt;return it.t>0})
  s.labels=s.labels.filter(it=>{it.y-=49*dt;it.t-=dt;return it.t>0})
  s.trail=s.trail.filter(it=>{it.t-=dt;return it.t>0})
  if(s.trail.length<12&&(!s.trail.length||dist(s.trail[s.trail.length-1],p)>3))s.trail.push({x:p.x,y:p.y,t:.29})
 }
 function hud(){
  const a=s.active>0,cd=s.recover>0
  text(u.detail,['꽃가루 '+s.carried+' / 4','진주 '+s.got+' / 20','별 '+s.got+' / 25','보석 '+s.got+' / 20'][index])
  text(u.hint,[s.carried===4||s.got===20?'벌집에 배달하세요!':'꽃을 모아 벌집으로',a?'해파리 통과 가능!':'해파리를 피해요','별을 따라 비행해요',a?'달팽이 통과 가능!':'달팽이를 피해요'][index])
  text(u.ability,a?'발동 중 · '+Math.ceil(s.active)+'초':cd?'충전 중 · '+Math.ceil(s.recover)+'초':palettes[index][4])
  u.power.classList.toggle('charging',cd&&!a)
  u.power.classList.toggle('engaged',a)
  u.power.setAttribute('aria-disabled',String(cd||s.t<0))
  if(cd&&!a)u.power.style.setProperty('--charge',1-s.recover/7)
  const remaining=30-Math.max(0,s.t)
  text(u.clock,Math.ceil(remaining)+'초')
  u.clock.parentElement.classList.toggle('hot',remaining<6)
  u.meter.style.transform='scaleX('+(remaining/30)+')'
 }
 const begin=performance.now()+2100
 function loop(){
  if(ended||signal.aborted)return
  const now=(performance.now()-begin)/1000
  if(now<0){
   const num=Math.ceil(-now/.7)
   if(countdown!==num){countdown=num;text(u.shade.firstElementChild,String(num));sound('tap')}
   s.t=now
  }else{
   u.shade.hidden=true
   const target=Math.min(now,30)
   s.t=Math.max(0,s.t,target-.15)
   while(s.t<target&&s.score<100){
    const dt=Math.min(1/90,target-s.t)
    s.t+=dt;step(dt)
   }
  }
  hud();renderer()
  if(now>=30||s.score>=100){
   ended=true
   const result=['꽃가루 '+s.delivered+'개 배달','진주 '+s.got+'개 수집','별 '+s.got+'개 수집','보석 '+s.got+'개 수집'][index]
   u.shade.hidden=false;text(u.shade.firstElementChild,s.score+'점');text(u.shade.lastElementChild,result)
   sound(s.score>=55?'win':'tap')
   doneTimer=setTimeout(()=>{if(!signal.aborted)finish(s.score,result)},650)
   return
  }
  raf=requestAnimationFrame(loop)
 }
 signal.addEventListener('abort',()=>{cancelAnimationFrame(raf);clearTimeout(doneTimer)},{once:true})
 loop()
}


// Fixed playfield coordinates keep collision radii the same in every orientation.
// The static environment is painted once, and the actors are drawn in layers.
function artwork(canvas,s){
 const n=s.index,p=s.p,rnd=seeded(421+n)
 canvas.width=canvas.height=792
 const surface=canvas.getContext('2d',{alpha:false})
 const still=document.createElement('canvas')
 still.width=still.height=792
 let c=still.getContext('2d')
 c.scale(2,2)
 const ink='#132441',gold='#ffda44',white='#fffefa'
 function path(fill,stroke,width){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width||1.4;c.stroke()}
 }
 function oval(x,y,w,h,col,edge,width,a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,tau);path(col,edge,width)
 }
 function dot(x,y,r,color,edge,width){oval(x,y,r,r,color,edge,width)}
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function line(data,color,width=1.2){c.beginPath();for(let i=0;i<data.length;i+=2)c.lineTo(data[i],data[i+1]);path(null,color,width)}
 function poly(data,col,edge,width){c.beginPath();for(let i=0;i<data.length;i+=2)c.lineTo(data[i],data[i+1]);c.closePath();path(col,edge,width)}
 function fan(x,y,r,points,col,edge,inside=1,rot=0){
  const data=[]
  for(let i=0;i<points*2;i++){
   const a=rot+i*Math.PI/points,d=i%2?r*inside:r
   data.push(x+Math.cos(a)*d,y+Math.sin(a)*d)
  }
  poly(data,col,edge)
 }
 function shine(x,y,r,col=white){fan(x,y,r,4,col,null,.28)}
 function gradient(a,b,colors){
  const g=c.createLinearGradient(0,a,0,b)
  colors.forEach((cl,i)=>g.addColorStop(i/(colors.length-1),cl))
  return g
 }
 function glow(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00')
  dot(x,y,r,g)
 }
 function at(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
 function eye(x,y,r){dot(x,y,r,ink);dot(x+r*.26,y-r*.39,r*.34,white)}
 function smile(x,y,r){c.beginPath();c.arc(x,y,r,.17*tau,.34*tau);path(null,ink,1.4)}
 function ball(x,y,r,hi,mid,low){
  const g=c.createRadialGradient(x-.39*r,y-.51*r,.05*r,x,y,r)
  g.addColorStop(0,hi);g.addColorStop(.67,mid);g.addColorStop(1,low);return g
 }
 function ribbon(d,fill,stroke,w=1.3){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
 }
 function grass(x,y,r,hue){
  for(let i=0;i<3;i++)oval(x+r*(i-1)*.44,y,r*.33,r,hue,null,1,(i-1)*.73)
 }
 function hedge(x,y,r){
  dot(x,y+3,r+1,'#0c463a')
  dot(x,y+1,r,'#15755a')
  dot(x-1,y-2,r*.87,'#33a46b')
  dot(x-1,y-r*.46,r*.62,'#5cc273')
  oval(x-r*.26,y-r*.65,r*.36,r*.16,'#a2e66d',null,1,-.4)
 }
 function coral(x,y,len,color){
  const arms=3+Math.floor(rnd()*5)
  for(let i=0;i<arms;i++){
   const xx=(rnd()-.5)*len,yy=rnd()*len
   line([x,y,x+xx*.26,y-yy*.52,x+xx,y-yy*.74,x+xx*.8,y-yy],color,len*.085)
   line([x+xx*.26,y-yy*.52,x+xx*.16,y-yy*.83],color,len*.07)
  }
 }
 c.lineCap=c.lineJoin='round'
 if(n===0){
  box(0,0,396,396,ball(214,208,259,'#ceeb73','#7fd36b','#279475'))
  for(let i=0;i<19;i++){
   glow(rnd()*396,rnd()*396,28+rnd()*90,i%3===0?'#1c8e7066':'#fffd9b55')
  }
  for(let i=0;i<45;i++){
   const x=rnd()*396,y=rnd()*396
   for(let j=0;j<4;j++)oval(x+(j%2?1:-1)*3,y+(j<2?-3:3),4,3,'#19755226',null,1,j)
  }
  for(let i=0;i<480;i++){
   const x=rnd()*396,y=rnd()*396
   if(i<80)grass(x,y,1+rnd()*6,'#26894a4a')
   else dot(x,y,rnd()*2,'#edffa355')
  }
  for(let i=0;i<49;i++){
   const x=rnd()*396,y=rnd()*396
   for(let k=0;k<5;k++)dot(x+Math.cos(k*tau/5)*3,y+Math.sin(k*tau/5)*3,1.9,'#fffdaed9')
   dot(x,y,1.9,'#f99342')
  }
  for(let k=0;k<4;k++)at(198,198,k*tau/4,()=>{
   for(let i=0;i<30;i++)hedge(i*14-198,-200,9+rnd()*10)
   for(let i=0;i<54;i++){
    const x=rnd()*396-198,y=rnd()*11-196,a=rnd()*2-1
    oval(x,y,3+rnd()*3,10,'#14634d',null,1,a)
    oval(x-2,y-1,4,10,i%3?'#279666':'#66c754',null,1,a)
    if(i%4===0){dot(x,y,3,'#fc6573');dot(x-1,y-1,1,'#fff7f0')}
   }
  })
  for(const f of s.items){
   oval(f.x,f.y+14,25,10,'#0d544744')
   at(f.x,f.y,0,()=>{
    ribbon('M-6 1Q-32 -13 -24 12Q-12 20 -3 8M2 3Q15 -18 27 1Q22 17 8 13',gradient(-7,14,['#e6fc7c','#65b93b','#11743d']),'#207344',1.5)
    line([-22,7,-2,10,23,1],'#a0d646')
   })
   grass(f.x-7,f.y+5,13,'#1b8558')
   grass(f.x+6,f.y+6,14,'#40a959')
  }
  glow(198,198,76,'#fffeb686')
  oval(198,224,42,13,'#174e4844')
  for(let i=0;i<5;i++){
   const y=218-i*11,w=[33,35,32,26,17][i]
   oval(198,y,w,12,'#89472b')
   oval(198,y-2,w-1,11,gradient(y-11,y+7,['#fff68d','#ffcf2c','#e88013']))
  }
  oval(198,211,11,13,'#9c4c25','#ffc94a',3)
  oval(198,214,10,12,'#442637')
  for(const [x,y] of [[180,189],[189,184],[189,194]])fan(x,y,5.2,3,'#ed982a','#ffe97b')
  shine(217,180,6)
  ribbon('M168 197 Q170 190 179 195 L179 203 Q175 213 173 201 Q170 200 168 197M205 191 Q218 184 227 189 Q225 194 223 193 L223 202 Q220 208 218 202 L218 195 Q211 194 205 191','#ffb515','#ffe879',1)
  for(let i=0;i<4;i++)oval(183+i*3,172+i*10,6,1.8,'#ffffbb',null,1,-.3)
  for(const side of [-1,1]){
   dot(198+side*19,212,6,'#f06c21')
   line([198+side*19,218,198+side*19,216],'#bd401b',2)
   shine(196+side*19,210,3)
  }
 }else if(n===1){
  box(0,0,396,396,gradient(0,396,['#3bdae2','#1992c7','#154f8a','#132657']))
  for(let i=0;i<15;i++){
   const xx=rnd()*570
   poly([xx,0,xx+18+rnd()*50,0,xx-111,352,xx-202,361],gradient(0,330,['#c8fff92e','#66ffff00']))
  }
  for(let i=0;i<52;i++)oval(rnd()*396,rnd()*13,6+rnd()*36,rnd()*5,'#8cfff744')
  for(let i=0;i<85;i++)dot(rnd()*396,12+rnd()*361,rnd()*1.4,'#affbf9a9')
  // Submerged limestone arches and sun shafts behind the moving reef.
  for(let j=0;j<2;j++)at(67+264*j,258+35*j,0,()=>{
   const rock=gradient(-126,111,['#166a9355','#0b356bc6','#081e53'])
   ribbon('M-92 141 L-92 -98 L-72 -130 L-45 -81 L-13 -75 L18 -54 L39 -21 L32 10 L47 54 L69 94 L71 141 L31 141 L20 95 Q17 0 -1 -14 Q-41 -51 -47 24 L-52 109 L-55 141Z',rock)
   for(let i=0;i<30;i++)oval(rnd()*53-76,126*rnd()-84,4+rnd()*17,rnd()*6,'#1a678f55',null,1,-.21)
  })
  for(let i=0;i<38;i++)coral(rnd()*396,396,40+rnd()*92,'#0c3d6c')
  for(let i=0;i<28;i++)hedge(i*16,403,13+rnd()*22)
  for(let j=0;j<17;j++){
   const x=rnd()*396,y=381+rnd()*22
   for(let i=0;i<6;i++)at(x,y,(i-3)*.27,()=>{
    const h=25+rnd()*35
    c.beginPath();c.moveTo(-4,0);c.bezierCurveTo(-3,-h*.43,-17,-h*.9,0,-h)
    c.bezierCurveTo(-5,-h*.62,10,-h*.3,3,0);path(gradient(-h,0,['#97efb7','#00acaa','#085078']))
   })
  }
  for(let i=0;i<25;i++)coral(rnd()*396,402,20+rnd()*45,['#ff8997','#ffce76','#ab99ff','#2cacc5'][i%4])
 }else if(n===2){
  box(0,0,396,396,gradient(0,396,['#070e32','#230e4e','#181451','#060d30']))
  for(let j=0;j<90;j++){
   const x=rnd()*396,y=300-.68*x+Math.sin(x*.025)*40+(rnd()+rnd()-1)*91
   glow(x,y,20+rnd()*65,j%3?'#8140ff23':'#ff50822e')
  }
  at(13,342,-.65,()=>{
   glow(0,0,149,'#5acaff59')
   dot(0,0,79,ball(0,0,80,'#4ba8fd','#1e4cbe','#0b123f'),'#68affe',2)
   c.save();c.clip()
   for(let i=0;i<42;i++)oval(rnd()*136-68,rnd()*122-61,9+rnd()*21,1+rnd()*4,'#8fe5ff2b')
   c.restore()
  })
  glow(299,137,205,'#9f55ff55');glow(40,253,210,'#33a8ff55')
  for(let i=0;i<760;i++){
   const x=rnd()*396,y=365-x*.6+(rnd()+rnd()-1)*155
   dot(x,y,rnd()**3*1.7,'#cfe4ff66')
  }
  at(312,71,-.4,()=>{
   glow(0,0,98,'#c497ff5e')
   oval(0,0,88,17,null,'#ac85f67a',10)
   dot(0,0,57,gradient(-57,57,['#fdc3fc','#8a6ddc','#3b298a','#301e67']),'#ffcffe9c',1)
   c.save();c.clip()
   for(let i=0;i<12;i++)oval(1,-44+i*6,62,7,null,'#ebdbff30',rnd()*8)
   c.restore();c.beginPath();c.ellipse(0,0,88,17,0,0,Math.PI);path(null,'#deb6ffc9',8)
   c.beginPath();c.ellipse(0,0,97,21,0,0,Math.PI);path(null,'#a5ccff8a',2)
  })
 }else{
  box(0,0,396,396,gradient(0,396,['#ffda8c','#eab470']))
  const stone=['#d59459','#ffe4a1','#f5be74','#f4c576']
  for(let i=0;i<23;i++)for(let j=0;j<31;j++){
   const x=i*19-(j%2)*8,y=j*14
   poly([x,y+11,x-1,y+3,x+4,y,x+15,y,x+18,y+6,x+16,y+11,x+7,y+13],stone[Math.floor(rnd()*4)]+'75')
  }
  for(let i=0;i<1600;i++)oval(rnd()*396,rnd()*396,1+rnd()*2,1,i%2?'#834e2220':'#fff6bf88')
  for(let y=0;y<11;y++)for(let x=0;x<11;x++){
   if(maze[y][x]!== '#')continue
   oval(x*36+21,y*36+30,21,10,'#a74d245d')
   box(x*36+2,y*36+4,32,32,'#1b7958')
   for(let j=0;j<4;j++)hedge(x*36+9+(j%2)*17,y*36+8+Math.floor(j/2)*15,10+rnd()*2)
   for(let j=0;j<7;j++){
    const xx=x*36+6+rnd()*24,yy=y*36+rnd()*25
    oval(xx,yy,4,2,'#99df54a9',null,1,j)
    if(!j){dot(xx,yy,3,'#db3463');dot(xx-1,yy-1,1,'#ffcc8a')}
   }
   for(let j=0;j<5;j++)dot(x*36+rnd()*22+5,y*36+rnd()*21+4,1.6,j%2?'#fff6af':'#ff9c8c')
  }
 }
 const shadow=c.createRadialGradient(195,184,110,195,184,284)
 shadow.addColorStop(0,'#00102e00');shadow.addColorStop(1,'#0414365e');box(0,0,396,396,shadow)
 c=surface;c.scale(2,2);c.lineCap=c.lineJoin='round'
 const glitter=Array.from({length:49},()=>[rnd()*396,rnd()*396,rnd()])
 // Cache one detailed blossom rather than rebuilding its gradients each frame.
 let blossom
 if(n===0){
  blossom=document.createElement('canvas')
  blossom.width=blossom.height=96
  c=blossom.getContext('2d');c.scale(2,2);c.translate(24,24)
  for(let j=0;j<8;j++)at(0,0,j*tau/8,()=>{
   ribbon('M0 4 Q-14 -11 -5 -19 Q2 -24 6 -17 Q10 -9 0 4Z',gradient(-20,-3,['#ffe1ff','#d67aff','#9122ef','#5e2086']),'#592280',1.3)
   ribbon('M-5 -13 Q-3 -22 4 -17 Q-3 -17 -5 -13','#fff7ff')
   line([0,-14,0,-7],'#ffacfa',.8)
  })
  dot(0,0,8.6,ball(0,0,9,'#fffa7c','#f6b522','#f47b24'),'#ae4f2a',1.5)
  for(let i=0;i<8;i++)dot(Math.sin(i*tau/8)*5,Math.cos(i*tau/8)*5,.9,'#ffec7f')
  dot(-3,-3,2.1,white)
  c=surface
 }
 function drawBee(t){
  for(let i=0;i<s.items.length;i++){
   const f=s.items[i]
   at(f.x,f.y+Math.sin(t*3+f.phase)*1.7,Math.sin(t+f.phase)*.12,()=>{
    if(f.cool>0){
     dot(0,0,9,'#158951','#77d36b')
     c.beginPath();c.arc(0,0,8,-Math.PI/2,(1-f.cool/5)*tau-Math.PI/2);path(null,'#f6f296',2)
     return
    }
    c.drawImage(blossom,-24,-24,48,48)
    shine(12,-12,4+Math.sin(t*6+i)*2)
   })
  }
  if(s.carried){
   const d=dist(p,{x:198,y:198}),a=Math.atan2(198-p.y,198-p.x)
   if(d>68)at(p.x,p.y,a,()=>{poly([29,-6,41,0,29,6,32,0],white,'#916423')})
   for(let i=0;i<s.carried;i++){
    const a=i*1.57+t
    dot(p.x+Math.cos(a)*27,p.y+Math.sin(a)*27,4.1,gold,'#af6313')
   }
   dot(198,198,37+Math.sin(t*5)*3,null,'#fffda2',2)
  }
  oval(p.x,p.y+17,20,6,'#0d54474d')
  at(p.x,p.y+Math.sin(t*8)*2,p.vx*.0007,()=>{
   c.scale(p.face,1)
   const cocoa='#4c2933'
   poly([-24,1,-13,-4,-13,7],cocoa)
   for(let i=0;i<2;i++)at(-8+6*i,-5,-.9+i*1.21+.4*Math.sin(t*37),()=>{
    oval(0,-8,6.5,12,'#cbfafaec','#477687',1.3)
    oval(-1,-10,4,8,null,white,1.4)
    line([0,-15,0,-5],'#9cdbdc',.9)
   })
   for(let i=-1;i<=1;i++)oval(i*6-5,13+Math.sin(i+t*14),2.7,3.5,cocoa)
   oval(-6,3,14,11,gradient(-8,14,['#fff7b3','#ffdc28','#ffae12','#e47616']),cocoa,1.8)
   c.save();c.clip()
   for(let i=0;i<2;i++)oval(-9*i-5,3,3.2,14,cocoa,null,1,.2)
   c.restore()
   oval(-9,-3,8,2,'#fff9ce56')
   // A little scarf in the team's color trails behind the bee.
   at(0,6,Math.sin(17*t)*.09,()=>{
    ribbon('M0 -1 L-15 3 L-10 4 L-14 9 Q-3 9 4 1',s.team,cocoa,1.1)
   })
   dot(9,1,12,ball(9,1,12,'#fff097','#ffd94d','#f4941c'),cocoa,1.6)
   oval(11,6,9,5,'#fff3c4')
   for(let i=0;i<2;i++){
    line([6+i*7,-8,6+i*13,-15,3+i*18,-17],cocoa,1.5)
    dot(3+i*18,-17,2.5,cocoa)
    dot(3+i*18,-18,.85,white)
    if((t%3)>.105)eye(7+i*10,-1,2.8)
    else line([5+i*10,-1,9+i*10,-1],ink,1.6)
    oval(4+i*15,3,2,1.5,'#ff836c')
   }
   smile(12,2,4);oval(5,-7,3.5,1.6,'#ffffce',null,1,-.3)
  })
 }
 function drawSea(t){
  for(let i=0;i<15;i++){
   const x=433-((i*13+t*20)%550)+44*Math.sin(i*4),y=150+i*3+29*Math.sin(i*.76+t*.84)
   oval(x,y,6,2.8,'#102e592f')
   poly([x+1,y,x+9,y-3,x+9,y+4],'#102e593b')
  }
  for(let j=0;j<6;j++){
   c.beginPath()
   for(let x=0;x<413;x+=6)c.lineTo(x,8+j*4+5*Math.sin(t*1.4+j+x*.041))
   path(null,'#d5fff740',1.8)
  }
  for(const [x,y,a] of glitter){
   const xx=x+5*Math.sin(y+2*t),yy=(y-t*(17+a*20)%412+412)%412
   dot(xx,yy,1.5+4*a,null,'#b1fffd58',.85);dot(xx-1,yy-1,.85,'#bcffffa9')
  }
  for(const it of s.items){
   glow(it.x,it.y,25,'#fffdeeb3')
   dot(it.x,it.y,11,ball(it.x,it.y,11,'#fff','#eac9ff','#83d8fe'),white,1.5)
   oval(it.x,it.y+7,5,1.3,'#ffffffbc')
   dot(it.x-3,it.y-4,3,white)
   shine(it.x-6,it.y-7,5+Math.sin(t*6))
  }
  for(const e of s.enemies)at(e.x,e.y,Math.cos(t*4+e.phase)*.13,()=>{
   for(let i=-2;i<=2;i++){
    const x=i*6,d=Math.sin(t*7+i)*7
    c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+d,10,x-d,16,x+d,22);path(null,'#fface3',3)
   }
   oval(0,-3,18+Math.cos(t*4)*2,15,gradient(-18,12,['#ffd3fa','#f472bc','#d12e8f']),'#ffd8f5',1.6)
   for(let i=-2;i<=2;i++)dot(i*7,7,4.4,'#ff81d1')
   oval(-7,-11,4,2,'#fff6ff',null,1,-.46)
   for(let i=0;i<5;i++)dot(-11+i*5,-4-8*Math.sin(i*.77),1.3,'#fff4f9af')
   line([-2,4,0,2,2,4],'#732d69',1.1)
   eye(-6,-1,2.5);eye(6,-1,2.5);line([-12,-9,-4,-5],'#852884',2);line([12,-9,4,-5],'#852884',2)
  })
  at(p.x,p.y,p.vy*p.face*.001,()=>{
   c.scale(p.face,1)
   const saffron=gradient(-13,14,['#fff589','#ffab27','#ff6123','#e33a31'])
   at(-17,0,Math.sin(t*17)*.32,()=>{
    ribbon('M0 -3 Q-8 -13 -14 -9 Q-19 0 -13 11 Q-9 12 2 4Z',saffron,ink,1.8)
    ribbon('M-10 -9 Q-13 0 -10 9',null,'#ffcc65',2)
    line([-5,-2,-11,-4],'#e8542d',1);line([-4,1,-10,4],'#e8542d',1)
   })
   ribbon('M-12 -5 Q-11 -23 2 -17 L11 -10 L-7 -4 M-7 8 Q-7 18 -1 17 L5 10',saffron,ink,1.6)
   oval(0,0,20,14,saffron,ink,2)
   c.save();c.clip()
   for(const x of [-13,3])oval(x,1,4.5,16,white,ink,1.4,-.19)
   oval(-3,-7,12,3,'#fff4a751',null,1,-.23)
   c.restore()
   at(-5,5,Math.sin(9*t)*.28,()=>{
    ribbon('M2 0 Q-9 -8 -12 4 Q-6 9 3 3',saffron,ink,1.2)
    line([-2,1,-8,2],'#fff6c8',1)
   })
   dot(12,-3,6.3,white,ink,1)
   if(t%3.8>.11)eye(13,-3,4.9)
   else line([9,-2,15,-2],ink,1.7)
   oval(9,4,3.1,1.9,'#e45346')
   smile(14,2,4)
   dot(-5,-4,2,s.team,white,.8)
  })
 }

 function drawSpace(t){
  for(let i=0;i<4;i++){
   const phase=(i*3.172+t*.52)%4
   if(phase>.8)continue
   const x=380-420*phase,y=109*i+75*phase
   line([x,y,x+72,y-13],'#aafcff56',1.3)
   glow(x,y,11,'#b9e2ffaa')
   shine(x,y,4)
  }
  for(const [x,y,a] of glitter){
   const yy=(y+t*(80+102*a)%415)%415
   line([x,yy,x,yy-3-a*13],a>.9?'#9edeffad':'#9192ff75',1+a)
  }
  for(const f of s.items)at(f.x,f.y,t*.88,()=>{
   glow(0,0,24,'#fff37aac');fan(0,0,13,5,'#ffcd28','#fffab9',.52)
   fan(-1,-1,9,5,'#ffef78',null,.42)
   for(let i=0;i<5;i++)at(0,0,i*tau/5,()=>{
    poly([0,0,12,0,5.5,4],'#e08621')
   })
   shine(-6,-6,4)
  })
  for(const e of s.enemies)at(e.x,e.y,t*1.15+e.phase,()=>{
   const r=e.r
   poly([-r,-r*.24,-.5*r,-r,.24*r,-.83*r,.96*r,-.31*r,.86*r,.65*r,.25*r,r,-.76*r,.68*r],gradient(-r,r,['#d1a3b7','#856087','#382c58']),'#ffcaca',1.5)
   poly([-r,-r*.24,-.5*r,-r,.24*r,-.83*r,-.15*r,-.56*r,-.35*r,-.6*r],'#ffddb590')
   poly([-r,-r*.24,-.76*r,.68*r,.25*r,r,0,.57*r,-r*.54,r*.5],'#26134485')
   line([-.42*r,-r,-.15*r,-.55*r,-.19*r,-.36*r,.22*r,.13*r,.13*r,r*.25,r*.36,r*.96],'#fd7862',1.4)
   line([-.32*r,-.84*r,.02*r,-.45*r],'#ffecaa',1)
   dot(.23*r,-r*.31,.23*r,'#583863','#ddb8d5',1)
   dot(-r*.35,r*.2,.31*r,'#4c325e','#9d6c99',1)
   dot(r*.45,r*.46,.13*r,'#472651')
  })
  at(p.x,p.y,p.vx*.0014,()=>{
   const power=s.active?1.6:1,f=power*(1+Math.cos(34*t)*.15)
   glow(0,16,36,'#2fcdfad2')
   poly([-4,8,4,8,0,10+31*f],'#30bef52e')
   poly([-3,8,3,8,0,10+22*f],'#a2fdff')
   for(const side of [-1,1]){
    c.save();c.scale(side,1)
    poly([4,7,11,7,7,12+15*f],'#2dadff')
    poly([5,8,7.5,12+10*f,10,8],white)
    poly([4,-10,18,4,20,14,11,11,4,9],'#5174aa',ink,1.6)
    poly([6,-7,18,4,19,11,12,10],s.team)
    poly([6,-9,17,5,10,3],white)
    poly([13,4,20,10,20,12,13,7],'#0c4983')
    poly([12,2,13,-5,14,1,15,13,12,13],'#b1eeff',ink,1)
    line([13,3,13,9],white)
    dot(14,13,1.6,'#88f6ff')
    c.restore()
   }
   ribbon('M0 -24 Q11 -6 8 11 L0 9 L-8 11 Q-10 -10 0 -24Z',gradient(-23,11,[white,'#defaff','#90c6ff']),ink,1.7)
   poly([0,-22,0,6,-7,9,-6,-8],white)
   oval(0,-5,5.2,8.7,gradient(-13,3,['#82fffc','#1785d1','#250e58']),ink,1.3)
   oval(-1.6,-8,1.6,3.3,white,null,1,.26)
   poly([-4,5,0,7,4,5,0,3],s.team,ink,.85)
   line([-4,11,4,11],'#8fffff',2.4)
  })
 }
 function drawMaze(t){
  for(const f of s.items)at(f.x,f.y+Math.sin(t*4+f.phase),0,()=>{
   glow(0,0,16,'#fff198ca')
   poly([-10,-2,-5,-8,5,-8,10,-2,0,10],gold,'#ac5b13',1.4)
   poly([-10,-2,10,-2,5,-8,-5,-8],'#fff484')
   poly([-5,-2,5,-2,0,10],'#ff9518')
   poly([-5,-2,5,-2,0,-8],'#fffbc8')
   shine(-6,-6,4+Math.cos(f.phase+t*4)*1.4)
  })
  for(const e of s.enemies)at(e.x,e.y,0,()=>{
   c.scale(-Math.sin((s.enemies.indexOf(e)%2?2.72:.24)+t*(e.row%10?1.11:.78))>0?1:-1,1)
   oval(-2,9,15,4,'#8f451e44')
   oval(0,5,15,5,'#ff7792','#881b4b')
   dot(-4,-1,10,ball(-4,-1,10,'#fe95df','#cc4ce4','#5d218e'),'#641e73')
   c.beginPath();c.arc(-4,-1,5,0,1.64*Math.PI);path(null,'#f9b5fe',2.8)
   dot(9,-1,6,'#ff9da7','#882456',1)
   line([6,-5,5,-10],'#b04368',1.6);line([11,-5,13,-10],'#b04368',1.6)
   eye(5,-10,2.8);eye(13,-10,2.8);line([6,0,8,-2,10,0],ink,1.1)
   dot(-10,-7,2,white)
  })
  at(p.x,p.y+Math.sin(t*(p.to?34:6))*1.2,0,()=>{
   c.scale(p.face,1)
   oval(0,11,15,4,'#79411d66')
   const orange='#ff824b',brown='#6f3023'
   at(-5,6,Math.sin(t*7)*.26,()=>{
    ribbon('M0 0 Q-11 -14 -13 -9 Q-13 3 -4 4 L0 3',orange,brown,1.2)
    poly([-12,-9,-9,-7,-7,-1,-11,-2],'#fff5d8')
   })
   for(const side of [-1,1])oval(side*(5+(p.to?Math.sin(34*t)*2:0)),10,3,3.6,brown)
   dot(0,5,8,orange,brown,1.3)
   ribbon('M-9 3 Q-2 7 8 4 L5 9 L-6 9 L-12 12 L-11 8 L-14 6Z',s.team,brown,1)
   poly([-11,-2,-9,-15,-3,-10,6,-10,13,-15,14,-2,11,4,2,8,-6,5],gradient(-15,5,['#ffed9d','#ff914d','#e85a21']),brown,1.6)
   poly([-9,-11,-6,-8,-9,-6],'#fcbd97')
   poly([12,-11,9,-7,12,-6],'#fcbd97')
   poly([-9,0,1,2,4,0,7,2,14,-1,10,5,3,7,-4,5],'#fff6df')
   if(t%3.2>.12){eye(-3,-3,2.7);eye(9,-3,2.7)}
   else {line([-5,-3,-1,-3],ink,1.4);line([7,-3,11,-3],ink,1.4)}
   oval(3,2,2.4,1.6,ink);oval(-6,.2,2,1,'#f76854');oval(11,.2,2,1,'#f76854')
   dot(-1,8,1.8,gold,brown,.75)
  })
 }
 return ()=>{
  const t=Math.max(0,s.t)
  c.drawImage(still,0,0,396,396)
  if(n===0)for(const [x,y,a] of glitter)if(a>.7)shine(x+Math.sin(t+x)*4,y+Math.cos(2*t+y)*5,2+Math.sin(t*2+y),'#fff9b8ad')
  if(s.active){
   const r=[118,34,129,23][n]
   dot(p.x,p.y,r,s.team+'38','#c4ffffcd',2)
   for(let i=0;i<6;i++){
    const a=t*2+i*tau/6
    const x=p.x+(r-1)*Math.cos(a),y=p.y+(r-1)*Math.sin(a)
    glow(x,y,10,s.team+'cc')
    shine(x,y,3+Math.cos((i%3)+t*8))
   }
   c.save();c.setLineDash([6,7]);c.lineDashOffset=-t*58
   dot(p.x,p.y,r-6,null,'#ffffff82',2)
   c.restore()
  }
  if(s.trail.length>1){
   for(let i=1;i<s.trail.length;i++){
    const a=s.trail[i-1],b=s.trail[i]
    c.globalAlpha=Math.min(.82,b.t*2.5)
    line([a.x,a.y,b.x,b.y],s.team,Math.max(1,21*b.t))
    line([a.x,a.y,b.x,b.y],white,Math.max(1,7*b.t))
   }
   c.globalAlpha=1
  }
  ;[drawBee,drawSea,drawSpace,drawMaze][n](t)
  if(s.stun){
   dot(p.x,p.y,24,'#ff646449','#ffa881',2)
   for(let i=0;i<3;i++)shine(p.x+Math.cos(i*tau/3+12*t)*16,p.y-19+Math.sin(i*tau/3+12*t)*5,5,'#ffff9e')
  }
  else if(s.safe&&!s.active)dot(p.x,p.y,24,null,'#fefafa9d',1.5)
  for(const it of s.particles)shine(it.x,it.y,Math.max(1,it.t*8),it.c)
  c.textAlign='center';c.font='900 19px Pretendard,system-ui,sans-serif'
  for(const it of s.labels){
   c.globalAlpha=clamp(it.t*4,0,1);c.lineWidth=4;c.strokeStyle='#132448';c.fillStyle=it.color
   const age=.72-it.t
   if(age<.35){
    dot(it.x,it.y+18+age*49,12+age*67,null,'#fffdb699',1+(.35-age)*4)
   }
   c.lineWidth=4;c.strokeStyle='#132448'
   c.strokeText(it.message,it.x,it.y);c.fillText(it.message,it.x,it.y)
  }
  c.globalAlpha=1
 }
}

