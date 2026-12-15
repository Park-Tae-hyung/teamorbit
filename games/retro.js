// Team Orbit · winding tracks & a pixel flight
export const games=[
 {id:123,title:'도미노 체인',desc:'별을 모두 지나도록 입체 도미노를 연결해요.',mins:4,icon:'Blocks',rules:['하늘색 도미노에서 가로 또는 세로로 한 칸씩 이어 놓아요.','막힌 칸과 이미 지난 칸을 피해 별을 모두 모은 뒤 결승 깃발까지 연결해요.','버튼이나 흔들기로 쓰러뜨려요. 힌트는 5점씩 차감돼요. 자유 설계는 블록당 4점이에요.']},
 {id:71,title:'픽셀 서바이벌',desc:'우주선을 움직여 운석을 피하고 별을 모아요.',mins:1,icon:'Rocket',rules:['기울이기, 드래그, 좌우 버튼 또는 키보드 방향키와 A·D로 우주선을 조종해요.','노란 별 하나는 3점, 운석에 맞으면 하트 하나를 잃어요. 하트 세 개를 모두 잃으면 종료돼요.','30초 동안 비행해요. 생존 1초마다 1점을 더해 최대 100점을 기록해요.']}
]
const paths=[
 {line:[20,21,22,17,12,7,2,3,4],stars:[22,12],walls:[10,11,14,16,18,1,8]},
 {line:[0,5,10,11,12,7,8,9,14,19,24],stars:[10,8],walls:[1,6,13,15,17,18,22]},
 {line:[24,19,14,9,4,3,2,1,0,5,6,7,12,11,10,15,20],stars:[4,0,12],walls:[8,13,16,18,21]}
]
const action=(id,text,disabled=false,main=false)=>'<button data-retro="'+id+'" class="rtAction'+(main?' rtPrimary':'')+'" '+(disabled?'disabled':'')+'>'+text+'</button>'
const adjacent=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))===1
function domino({root,signal,finish,progress,sound,sensors}){
 let level=0,placed=[],falling=false,hints=0,complete=false,hint=-1,timeout,chainSum=0
 let free=false,brush=0,paint=[0]
 const inks=['#f3f8ff','#ffae98','#9cedce','#c7acff']
 const current=()=>free?{line:[20,-1],stars:[],walls:[]}:paths[level]
 const completePath=()=>free?placed.length>=2:placed.at(-1)===goal()
 const goal=()=>current().line.at(-1)
 const collected=()=>current().stars.filter(n=>placed.includes(n)).length
 const unlocked=()=>collected()===current().stars.length
 function start(){
  complete=false;falling=false;hint=-1;placed=[current().line[0]];paint=[0];render()
 }
 function card(k,delta){
  const degrees=({1:90,5:180,'-1':270,'-5':0})[delta]||0
  const pips=(k%6)+1
  const dots=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][pips-1]
  const marks=dots.map(d=>'<i style="grid-area:'+(Math.floor(d/3)+1)+' / '+(d%3+1)+'"></i>').join('')
  return '<span class="rdBase" style="--piece:'+inks[paint[k]||0]+';--dir:'+degrees+'deg;--delay:'+(k*110)+'ms"><span class="rdStone"><span class="rdFront">'+marks+'</span><span class="rdFront rdRear">'+marks+'</span><span class="rdSide"></span><span class="rdSide rdBack"></span></span></span>'
 }
 function render(msg=''){
  let cells=''
  const {stars,walls}=current(),last=placed.at(-1)
  const done=last===goal()
  // Each required star and the flag share the stage credit. Undo and hints count immediately.
  const cleared=level+(collected()+Number(done))/(stars.length+1)
  progress?.(free?(completePath()?4*placed.length:0):Math.max(0,Math.round(100*cleared/paths.length)-hints*5))
  for(let n=0;n<25;n++){
   const j=placed.indexOf(n),wall=walls.includes(n),star=stars.includes(n),target=n===goal()
   const open=j<0&&!wall&&!done&&adjacent(last,n)&&(!target||unlocked())
   const status=wall?'막힌 칸':target?'결승':j===0?'출발':star?'별':open?'놓기 가능':'빈칸'
   const classes=['rdCell',wall?'rdWall':'',star?'rdStar':'',j>=0?'rdUsed':'',j===0?'rdStart':'',target?'rdGoal':'',open?'rdOpen':'',n===hint?'rdHint':''].join(' ')
   cells+='<button class="'+classes+'" style="left:'+(n%5)*20+'%;top:'+Math.floor(n/5)*20+'%" data-cell="'+n+'" aria-label="'+(Math.floor(n/5)+1)+'행 '+(n%5+1)+'열 '+status+'" '+(wall?'disabled':'')+'><span class="rdPad">'+(wall?'':target?'⚑':star?'★':open?'+':'')+'</span>'+(j>=0?card(j,j===placed.length-1?n-placed[j-1]:placed[j+1]-n):'')+'</button>'
  }
  const text=msg||(free?'색을 고르고 자유롭게 이어요. 한 개에 4점, 쓰러뜨리기 버튼으로 마쳐요.':done?'연결 완료! 첫 도미노를 밀어 보세요.':unlocked()?'깃발까지 도미노를 이어 주세요.':'빛나는 칸을 눌러 별을 모두 지나세요.')
  const mode=level===0&&placed.length===1?action('mode',free?'미션 모드':'자유 설계'):''
  const marks=free?'<div class="rdPaint">'+inks.map((color,k)=>'<button data-retro="ink'+k+'" aria-label="'+['흰색','주황색','초록색','보라색'][k]+'" aria-pressed="'+(k===brush)+'" style="background:'+color+'"></button>').join('')+'</div>':'<span>★ '+collected()+' / '+stars.length+'</span>'
  root.innerHTML='<div class="rtShell"><div class="rtGame"><div class="rtHead"><b>'+(free?'자유 설계':'스테이지 '+(level+1)+' / 3')+'</b>'+marks+'<span>'+placed.length+'개 연결</span></div><div class="rdScene"><div class="rdBoard '+(free?'rdFree':'')+'">'+cells+'</div></div><p class="rdTip" role="status">'+text+'</p><div class="rtButtons">'+action('undo','한 칸 취소',placed.length<=1)+action('reset','다시 놓기',placed.length<=1)+(free?'':action('hint','힌트 −5점',done||hint>=0))+action('go','쓰러뜨리기',!completePath(),true)+'</div><div class="rdMode">'+mode+'</div></div></div>'
 }
 function drop(){
  falling=true;chainSum+=placed.length
  const board=root.querySelector('.rdBoard')
  board.classList.add('rdDrop')
  root.querySelectorAll('button').forEach(x=>x.disabled=true)
  const note=root.querySelector('.rdTip')
  let k=0
  function tick(){
   if(signal.aborted)return
   if(k<placed.length){
    k++;sound('tap');note.textContent='연쇄 반응  '+k+' / '+placed.length
    timeout=setTimeout(tick,k===placed.length?500:110)
    return
   }
   complete=true;falling=false;sound('win')
   note.textContent='도미노 '+placed.length+'개를 모두 쓰러뜨렸어요!'
   root.querySelector('.rtButtons').innerHTML=action('next',level===2||free?'결과 보기':'다음 스테이지',false,true)
  }
  tick()
 }
 root.addEventListener('click',e=>{
  if(falling||signal.aborted)return
  const button=e.target.closest('button')
  if(!button||button.disabled||!root.contains(button))return
  const act=button.dataset.retro
  if(complete){
   if(act!=='next')return
   if(free){complete=false;falling=true;return finish(4*placed.length,'자유 설계 · 도미노 '+placed.length+'개 연결')}
   if(level===2){complete=false;falling=true;return finish(Math.max(0,100-hints*5),'도미노 '+chainSum+'개 연결 · 힌트 '+hints+'회')}
   level++;start();return
  }
  if(act==='go'&&completePath())return drop()
  if(act==='mode'){free=!free;brush=0;start();return}
  if(act?.startsWith('ink')){brush=Number(act.slice(-1));render();return}
  if(act==='reset')return start()
  if(act==='hint'){
   let common=0
   while(common<placed.length&&placed[common]===current().line[common])common++
   placed=placed.slice(0,common);hint=current().line[common];hints++;render('추천 경로로 돌아왔어요. 보라색 칸으로 진행하세요.');return
  }
  if(act==='undo'){placed.pop();hint=-1;render();return}
  const n=Number(button.dataset.cell)
  if(!button.classList.contains('rdOpen')){
   const msg=placed.includes(n)?'이미 놓은 칸이에요. 한 칸 취소로 되돌릴 수 있어요.':n===goal()&&!unlocked()?'별을 모두 연결해야 결승에 갈 수 있어요.':'마지막 도미노와 맞닿은 밝은 칸을 고르세요.'
   root.querySelector('.rdTip').textContent=msg;return
  }
  paint[placed.length]=brush;placed.push(n);hint=-1;sound('tap');render()
 },{signal})
 sensors?.on(({shake})=>{
  if(shake&&!free&&!signal.aborted&&!falling&&!complete&&completePath()&&!root.ownerDocument.querySelector('dialog[open]'))drop()
 })
 signal.addEventListener('abort',()=>clearTimeout(timeout),{once:true})
 start()
}

const ship=[
 '     w     ','    cwc    ','    cwc    ','   ccwcc   ','   crcpc   ',' c cprpc c ',' ccwcccwcc ','ccpwwwwwpcc','cpbbcccbbpc','p  r   r  p','   y   y   ']
const rock=[
 '  1222   ',' 1333322 ','133323332','132113332','232223132','233332232',' 2333332 ','  22122  ']
const star=[
 '    w    ','   wyw   ','   wyy   ','wwwwyyyyy',' yyyyyyo ','  yyyyoo ','  yyooy  ',' yo   yo ',' o     o ']
const palette={w:'#f0ffff',c:'#60f2ff',p:'#5b7eff',r:'#ff6395',b:'#38368c',y:'#ffe94e',o:'#ff9939',1:'#894050',2:'#dd5e64',3:'#ff9282'}
function flight({root,signal,sound,finish,progress,sensors,muted,bgm}){
 root.innerHTML='<div class="rtShell"><div class="rtGame rtArc"><div class="rtHead"><span class="rtHealth"></span><b class="rtScore"></b><span class="rtTime"></span></div><div class="rtSky"><canvas width="480" height="480" aria-label="우주선 비행 화면"></canvas><div class="rtOverlay"></div></div><div class="rtButtons">'+action('left','왼쪽',true)+action('pause','일시정지',true)+action('right','오른쪽',true)+'</div></div></div>'
 const find=s=>root.querySelector(s)
 const canvas=find('canvas'),g=canvas.getContext('2d'),overlay=find('.rtOverlay'),pause=find('[data-retro=pause]'),health=find('.rtHealth'),points=find('.rtScore'),time=find('.rtTime')
 const held=new Set(),spark=[],items=[],stars=Array.from({length:100},()=>[Math.random()*480,Math.random()*480,Math.random()*1.5+.5])
 let frame=0,t=0,last=0,x=240,target=240,lives=3,collected=0,shield=0,next=.2,phase='ready',drag=false,wave=0
 let tilt=0,overrideUntil=0,skin=0,synth=null,toneAt=0,note=0
 const colors=[['#60f2ff','#5b7eff'],['#ffb4ed','#a46afe'],['#b9ff59','#2bc2a4']]
 const pitch=[0,7,12,7,3,7,14,7,5,8,12,8,10,7,3,7]
 function pulse(){
  if(!synth||muted?.()||synth.state!=='running')return
  const now=synth.currentTime,osc=synth.createOscillator(),vol=synth.createGain()
  osc.type=note%4===0?'triangle':'square'
  osc.frequency.value=146.83*2**((pitch[note%16]+(note%4===0?-12:0)+(t<10?0:t<20?3:5))/12)
  vol.gain.setValueAtTime(.001,now);vol.gain.exponentialRampToValueAtTime(note%4===0?.072:.022,now+.01);vol.gain.exponentialRampToValueAtTime(.0001,now+.17)
  osc.connect(vol).connect(synth.destination);osc.start(now);osc.stop(now+.18);note++
 }
 sensors?.on(({x:value})=>{if(Number.isFinite(value))tilt=Math.max(-1,Math.min(1,value))})
 let reported=0
 const score=()=>Math.min(100,Math.floor(t)+3*collected)
 function sprite(image,x,y,s){
  const ox=Math.round(x-image[0].length*s/2),oy=Math.round(y-image.length*s/2)
  image.forEach((row,j)=>[...row].forEach((key,i)=>{if(key!==' '){g.fillStyle=key==='c'?colors[skin][0]:key==='p'?colors[skin][1]:palette[key];g.fillRect(ox+i*s,oy+j*s,s,s)}}))
 }
 const sky=g.createLinearGradient(0,0,0,480);sky.addColorStop(0,'#070b1f');sky.addColorStop(.66,'#23174f');sky.addColorStop(1,'#090d27')
 function draw(){
  g.fillStyle=sky;g.fillRect(0,0,480,480)
  for(const [a,b,c] of stars){g.fillStyle=c>1.4?'#c3feff':'#847bbe';g.fillRect(a,(b+t*c*54)%480,c,c*1.8)}
  const dusk=t<10?0:t<20?1:2
  const disc=g.createLinearGradient(0,172,0,372)
  disc.addColorStop(0,['#763786','#1a7691','#854738'][dusk]);disc.addColorStop(1,'#281547')
  g.fillStyle=disc
  for(let y=-98;y<95;y+=4){
   const width=Math.round(Math.sqrt(9604-y*y))
   if(y<0||y%12!==6)g.fillRect(240-width,264+y,width*2,4)
  }
  for(let j=0;j<38;j++){
   const h=Math.round(Math.sin(j*1.52)*16+Math.cos(j*5.62)*15+55)
   const px=480-((j*13+t*13)%494)
   g.fillStyle='#11132d';g.fillRect(px,360-h,14,h)
   g.fillStyle=dusk===1?'#295c8c':'#674896'
   for(let wy=0;wy<h-10;wy+=9)g.fillRect(px+4,363-h+wy,5,3)
  }
  g.strokeStyle='#775cf165';g.lineWidth=1;g.beginPath()
  for(let i=-7;i<=7;i++){g.moveTo(240+i*24,360);g.lineTo(240+i*87,480)}
  for(let i=0;i<9;i++){const y=360+120*((i+t*3)%9/9)**2;g.moveTo(0,y);g.lineTo(480,y)}
  g.stroke()
  for(const item of items)sprite(item.good?star:rock,item.x,item.y,item.good?3:4)
  for(const p of spark){g.fillStyle=p.col;g.fillRect(p.x,p.y,4,4)}
  g.fillStyle='#ff8b59';g.fillRect(x-10,437,5,8+5*Math.sin(t*37));g.fillRect(x+5,437,5,8+5*Math.sin(t*37))
  if(shield>0){g.strokeStyle='#84f5ff';g.lineWidth=2;g.beginPath();g.arc(x,420,31,0,Math.PI*2);g.stroke()}
  sprite(ship,x,420,4)
  health.textContent='♥'.repeat(lives)+'♡'.repeat(3-lives)
  const live=score()
  if(live!==reported){reported=live;progress?.(live)}
  points.textContent=live+'점 · ★ '+collected
  time.textContent=Math.ceil(30-t)+'초'
 }
 function update(dt){
  t=Math.min(30,t+dt);shield=Math.max(0,shield-dt)
  const dv=(held.has('right')?1:0)-(held.has('left')?1:0)
  if(t>=toneAt){pulse();toneAt+=t<10?.24:t<20?.20:.17}
  if(!dv&&!drag&&sensors?.enabled()&&performance.now()>=overrideUntil&&Math.abs(tilt)>.065){
   target=Math.max(24,Math.min(456,x+tilt*dt*495))
  }
  if(dv)target=Math.max(24,Math.min(456,x+dv*dt*365))
  x+=Math.sign(target-x)*Math.min(Math.abs(target-x),dt*555)
  if(t>=next&&t<28.5){
   let a=Math.floor(Math.random()*8),b=(a+2+Math.floor(Math.random()*5))%8
   const v=160+3.8*t
   items.push({good:true,x:30+a*60,y:-16,v},{good:false,x:30+b*60,y:-16,v})
   if(t>10&&wave%2===0)items.push({good:false,x:30+(b+1)%8*60,y:-16,v})
   wave++;next+=.9-t*.01
  }
  for(let j=items.length-1;j>=0;j--){
   const p=items[j];p.y+=p.v*dt
   if(p.y>510){items.splice(j,1);continue}
   if(Math.hypot(x-p.x,420-p.y)<(p.good?31:27)){
    if(p.good){collected++;sound('hit')}
    else if(shield<=0){lives--;shield=1.6;sound('lose')}
    for(let k=0;k<12;k++)spark.push({x:p.x,y:p.y,vx:Math.random()*280-140,vy:Math.random()*260-130,col:p.good?'#ffe58d':'#ff8597',life:.34})
    items.splice(j,1)
   }
  }
  for(let j=spark.length-1;j>=0;j--){const p=spark[j];p.x+=p.vx*dt;p.y+=p.vy*dt;if((p.life-=dt)<=0)spark.splice(j,1)}
 }
 function tick(now){
  if(signal.aborted||phase!=='run')return
  if(root.ownerDocument.querySelector('dialog[open]')){stop();return}
  const dt=last?Math.min(.085,(now-last)/1000):0;last=now;update(dt);draw()
  if(!lives||t>=30){
   phase='end';finish(score(),Math.floor(t)+'초 생존 · 별 '+collected+'개');return
  }
  frame=requestAnimationFrame(tick)
 }
 function resume(){
  if(!bgm&&!muted?.()){
   try{synth??=new (window.AudioContext||window.webkitAudioContext)();synth.resume().catch(()=>{})}catch{}
  }
  overlay.hidden=true;phase='run';last=0;pause.disabled=find('[data-retro=left]').disabled=find('[data-retro=right]').disabled=false;frame=requestAnimationFrame(tick)
 }
 function stop(){
  if(phase!=='run')return
  phase='paused';cancelAnimationFrame(frame);held.clear();drag=false;target=x
  pause.disabled=find('[data-retro=left]').disabled=find('[data-retro=right]').disabled=true;overlay.hidden=false;overlay.innerHTML='<b>잠시 멈춤</b>'+action('launch','계속 비행하기',false,true)
 }
 function steer(e){
  overrideUntil=performance.now()+850;const box=canvas.getBoundingClientRect();target=Math.max(24,Math.min(456,(e.clientX-box.left)*480/box.width))
 }
 const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal})
 listen(root,'click',e=>{
  const act=e.target.closest('button')?.dataset.retro
  if(act==='skin'){skin=(skin+1)%3;e.target.textContent='기체 · '+['스카이','핑크','민트'][skin];draw();return}
  if(act==='launch'&&(phase==='ready'||phase==='paused'))resume()
  if(act==='pause')stop()
 })
 listen(canvas,'pointerdown',e=>{if(phase==='run'){canvas.setPointerCapture?.(e.pointerId);drag=true;steer(e)}})
 listen(canvas,'pointermove',e=>{if(drag)steer(e)})
 const keys={ArrowLeft:'left',ArrowRight:'right',KeyA:'left',KeyD:'right'}
 listen(window,'keydown',e=>{
  if(phase!=='run')return
  if(keys[e.code]){overrideUntil=performance.now()+500;held.add(keys[e.code]);e.preventDefault()}
 })
 listen(window,'keyup',e=>held.delete(keys[e.code]))
 listen(window,'blur',stop)
 listen(document,'visibilitychange',()=>{if(document.hidden)stop()})
 for(const key of ['left','right']){
  const b=find('[data-retro='+key+']')
  listen(b,'pointerdown',e=>{if(phase==='run'){overrideUntil=performance.now()+500;b.setPointerCapture?.(e.pointerId);held.add(key);target=Math.max(24,Math.min(456,x+(key==='left'?-42:42)))}})
  listen(b,'click',e=>{if(e.detail===0&&phase==='run')target=Math.max(24,Math.min(456,x+(key==='left'?-48:48)))})
  for(const event of ['pointerup','pointercancel','lostpointercapture'])listen(b,event,()=>held.delete(key))
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,event,()=>{drag=false})
 signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);synth?.close().catch(()=>{})},{once:true})
 overlay.innerHTML='<b>별빛 비행</b><span>노란 별을 모으고 붉은 운석을 피하세요.</span>'+action('skin','기체 · 스카이')+action('launch','비행 시작',false,true)
 draw()
}
export function mount(ctx){if(ctx.game.id===123)domino(ctx);else flight(ctx)}
