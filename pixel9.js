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
 '        w        ',
 '       cwc       ',
 '       cwc       ',
 '      cwwwc      ',
 '      cpppc      ',
 '  c   cbbpc   c  ',
 '  w   ccrcc   w  ',
 '  wc cwwwwwc cw  ',
 ' cwcpcccccccpcwc ',
 ' cpwppccwccppwpc ',
 'cwppbbwpwpwbbppwc',
 'cppbbrccwccrbbppc',
 'pbb ww  p  ww bbp',
 'p   cc  p  cc   p',
 '        c        ']
const rock=[
 '   222233    ',
 '  233333322  ',
 ' 23332223332 ',
 ' 33221111232 ',
 '3332144411232',
 '3321444114122',
 '3214411414412',
 '2114144111412',
 ' 21114444112 ',
 ' 22144141122 ',
 '  22111122   ',
 '    22222    ']
const star=[
 '      w      ',
 '     wyw     ',
 '     wyw     ',
 '    wyyyw    ',
 'wwwwyyyyywwww',
 ' wyyyyyyyyyw ',
 '  wy1yyy1yo  ',
 '   y1yyy1y   ',
 '  wyyyyyyyo  ',
 '  wyyyoyyyo  ',
 '  yyo   oyo  ',
 ' yo       oo ']
const palette={w:'#f0ffff',c:'#60f2ff',p:'#5b7eff',r:'#ff6395',b:'#38368c',y:'#ffe94e',o:'#ff9939',1:'#8b2746',2:'#ff4654',3:'#ffac53',4:'#3e1543'}
function flight({root,signal,sound,finish,progress,sensors,teamColor}){
 root.innerHTML='<style>.rtArc .rtOverlay{background:linear-gradient(180deg,#0f093a73,#191147cc 54%,#0a083369 90%)}.rtArc .rtOverlay b{font-style:italic;letter-spacing:-.06em}.rtArc .rtOverlay span{font-size:clamp(13px,3.5vw,16px);text-shadow:0 2px 7px #0b041a}.rtArc .rtOverlay button{min-width:min(80%,185px)}.rtArc .rtSky{border:1px solid #818cff}.rtArc .rtHead b{color:#ffe28a}.rtArc .rtButtons{flex-wrap:nowrap}.rtArc .rtButtons button{flex:1}.rtShell .rtArc .rtButtons .rtAction{white-space:nowrap}.rtArc .rtButtons .rtAction:active{background:#4141a7}@media(max-height:360px){.rtShell .rtArc .rtOverlay{padding:4px;gap:5px}.rtShell .rtArc .rtOverlay b{font-size:18px}.rtShell .rtArc .rtOverlay .rtAction{height:33px;min-height:33px;padding:5px 7px}}</style><div class="rtShell"><div class="rtGame rtArc"><div class="rtHead"><span class="rtHealth"></span><b class="rtScore"></b><span class="rtTime"></span></div><div class="rtSky"><canvas width="480" height="480" aria-label="우주선 비행 화면"></canvas><div class="rtOverlay"></div></div><div class="rtButtons">'+action('left','왼쪽',true)+action('pause','일시정지',true)+action('right','오른쪽',true)+'</div></div></div>'
 const find=s=>root.querySelector(s)
 const canvas=find('canvas'),g=canvas.getContext('2d'),overlay=find('.rtOverlay'),pause=find('[data-retro=pause]'),health=find('.rtHealth'),points=find('.rtScore'),time=find('.rtTime')
 const held=new Set(),spark=[],items=[],stars=Array.from({length:100},()=>[Math.random()*480,Math.random()*480,Math.random()*1.5+.5])
 let frame=0,t=0,last=0,x=240,target=240,lives=3,collected=0,shield=0,next=.2,phase='ready',drag=false,wave=0
 let tilt=0,overrideUntil=0,skin=0
 const colors=[['#60f2ff','#5b7eff'],['#ffb4ed','#a46afe'],['#b9ff59','#2bc2a4']]
 if(/^#[a-f0-9]{6}$/i.test(teamColor||''))find('.rtArc').style.borderColor=teamColor
 sensors?.on(({x:value})=>{if(Number.isFinite(value))tilt=Math.max(-1,Math.min(1,value))})
 let reported=0
 const score=()=>Math.min(100,Math.floor(t)+3*collected)
 function sprite(image,x,y,s){
  const ox=Math.round(x-image[0].length*s/2),oy=Math.round(y-image.length*s/2)
  image.forEach((row,j)=>[...row].forEach((key,i)=>{if(key!==' '){g.fillStyle=key==='c'?colors[skin][0]:key==='p'?colors[skin][1]:palette[key];g.fillRect(ox+i*s,oy+j*s,s,s)}}))
 }
 // Three layered, pre-rendered skyline strips move independently from the
 // stars and glowing horizon. Keep the foreground darker around the player.
 const grad=(ctx,y1,y2,...colors)=>{
  let f=ctx.createLinearGradient(0,y1,0,y2)
  colors.forEach((col,i)=>f.addColorStop(i/(colors.length-1),col));return f
 }
 const strip=(n)=>{
  const canvas=document.createElement('canvas')
  canvas.width=600;canvas.height=224
  const b=canvas.getContext('2d')
  let j=0
  for(let left=0;left<600;j++){
   const w=16+(j*8)%30,h=28+Math.round(38*(1+Math.sin(j*73+n*3.1)))*(n?.9:1.59)
   const top=Math.floor(224-h),neon=['#f69dac','#58daff','#b578ff'][j%3]
   b.fillStyle=n?'#110e37':'#301858';b.fillRect(left,top,w,224)
   b.fillRect(left+5,top-6,w/2,7)
   b.fillStyle=n?'#322575':'#473281';b.fillRect(left,top,w*.21,h)
   b.fillStyle=neon;b.fillRect(left+4,top-7,w/2,2)
   b.fillRect(left+2,top+2,1,j%2?h*.42:h)
   if(j%3===0){
    b.fillStyle='#886cb4';b.fillRect(left+8,top-21,2,18)
    b.fillStyle='#fc7ba4';b.fillRect(left+7,top-23,4,4)
   }
   for(let y=top+6;y<221;y+=8)for(let x=left+6;x<=left+w-6;x+=6){
    b.fillStyle=((x*9+y*4)%7)<2?neon+'77':n?'#3d256d':'#564c99'
    b.fillRect(x,y,3,j%2?4:2)
   }
   left+=w
  }
  return canvas
 }
 const skyline=[strip(0),strip(1)]
 const glow=(x,y,r,col)=>{
  const f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,col);f.addColorStop(1,col.slice(0,7)+'00')
  g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
 }
 const skies=[['#100f36','#542083','#ed74b0','#140e34'],['#071d40','#094c83','#31bcda','#160c3b'],['#291644','#933272','#ff9747','#17103d']]
 const sky=skies.map(cols=>grad(g,0,440,...cols))
 const ground=grad(g,353,480,'#100e35','#230e42','#090929')
 const discs=skies.map(cols=>grad(g,-95,80,'#ffdb9c',cols[2],cols[1]))
 let lean=0,tiltSmooth=0,flash=0,gain=0
 function vista(){
  const zone=t<10?0:t<20?1:2
  const shift=(x-240)/240
  g.fillStyle=sky[zone];g.fillRect(0,0,480,480)
  if(zone&&t-zone*10<1){
   g.globalAlpha=1-(t-zone*10)
   g.fillStyle=sky[zone-1];g.fillRect(0,0,480,480);g.globalAlpha=1
  }
  for(const [a,b,c] of stars){
   const yy=(b+t*c*34)%480
   g.fillStyle=c>1.4?'#c3feff':'#c2aeef'
   g.globalAlpha=.64+.3*Math.cos(yy*.04+a)
   g.fillRect(a,yy,c,c*1.9)
   if(c>1.67)g.fillRect(a-2,yy+1,6,1)
  }
  g.globalAlpha=1
  g.save();g.translate(240-shift*9,207-8*Math.sin(t*.3))
  glow(0,0,189,skies[zone][2]+'a0')
  g.rotate(-.24)
  g.strokeStyle='#ffe4bf7d';g.lineWidth=7;g.beginPath();g.ellipse(0,0,161,29,0,Math.PI,Math.PI*2);g.stroke()
  g.rotate(.24)
  g.fillStyle=discs[zone]
  for(let y=-98;y<98;y+=4){
   const w=Math.round(Math.sqrt(9604-y*y))
   g.fillRect(-w,y,w*2,y<1?4:y<34?3.5:2.5)
  }
  g.rotate(-.24)
  g.strokeStyle='#160c35a8';g.lineWidth=12;g.beginPath();g.ellipse(0,4,161,29,0,0,Math.PI);g.stroke()
  for(let i=0;i<3;i++){
   g.lineWidth=i?1.3:6
   g.strokeStyle=i?'#f8daefb7':'#fff3cb'
   g.beginPath();g.ellipse(0,0,161+9*i,29+i*2,0,0,Math.PI);g.stroke()
  }
  g.restore()
  glow(70,70,40,'#9764dcb8');g.fillStyle='#cb96ff';g.beginPath();g.arc(70,70,16,0,Math.PI*2);g.fill()
  g.fillStyle='#7133a3';g.beginPath();g.arc(74,73,15,0,Math.PI*2);g.fill()
  for(let i=0;i<2;i++){
   const dx=Math.round((t*(6+i*10)+shift*(i*17+9)+600)%600)
   g.globalAlpha=i?.93:.54;g.drawImage(skyline[i],-dx,129);g.drawImage(skyline[i],600-dx,129)
  }
  g.globalAlpha=1
  g.fillStyle=ground;g.fillRect(0,353,480,127)
  g.fillStyle='#fd9fee';g.fillRect(0,353,480,2)
  g.strokeStyle='#a66bfd8c';g.lineWidth=1;g.beginPath()
  for(let i=-11;i<=11;i++){g.moveTo(240+i*24,353);g.lineTo(240+i*87-70*shift,480)}
  for(let i=0;i<9;i++){const y=353+127*((i+t*3)%9/9)**2;g.moveTo(0,y);g.lineTo(480,y)}
  g.stroke()
  g.fillStyle='#060e3746';g.fillRect(0,0,480,480)
 }
 function draw(){
  vista()
  for(const p of items){
   const good=p.good
   const col=good?'#ffec37':'#ff3b27'
   glow(p.x,p.y,good?30:38,col+'72')
   if(!good){
    for(let i=1;i<=6;i++){
     g.fillStyle=['#f5496190','#fc803080','#ffa83d73'][i%3]
     const w=12-1.6*i
     g.fillRect(p.x+Math.sin(t*18+2*i)*6-w*.5,p.y-7-4*i,w,w)
    }
   }
   g.save();g.translate(p.x,p.y)
   g.rotate(good?Math.sin(t*6)*.2:t*1.25)
   sprite(good?star:rock,0,0,good?2.5:2.7)
   if(good){
    const u=3+3*Math.sin(t*6)
    g.fillStyle='#fff';g.fillRect(11-u,-11,u*2,1.5);g.fillRect(10,-11-u,1.5,u*2)
   }
   g.restore()
  }
  for(const p of spark){g.globalAlpha=p.life/.34;g.fillStyle=p.col;g.fillRect(p.x,p.y,5,5)}
  g.globalAlpha=1
  g.save();g.translate(x,420);g.rotate(lean*.17)
  glow(0,8,44,colors[skin][0]+'84')
  for(let side of [-1,1]){
   const u=side*9,h=14+6*Math.sin(t*37+side)
   g.fillStyle=colors[skin][0];g.fillRect(u-3.5,15,7,h)
   g.fillStyle='#fff';g.fillRect(u-1.5,15,3,h*.7)
   g.fillStyle=colors[skin][1];g.fillRect(u-1,18+h,2,4)
  }
  if(shield>0){
   g.strokeStyle=colors[skin][0];g.lineWidth=2;g.beginPath();g.arc(0,0,34,0,Math.PI*2);g.stroke()
   g.globalAlpha=.7+.3*Math.sin(t*20)
  }
  sprite(ship,0,0,3)
  g.restore()
  if(flash>0){
   g.fillStyle='#ff2a59';g.globalAlpha=flash*.36;g.fillRect(0,0,480,480);g.globalAlpha=1
  }
  if(gain>0){
   g.save();g.translate(Math.max(48,Math.min(432,x)),368-33*(1-gain))
   g.globalAlpha=Math.min(1,gain*2)
   g.fillStyle='#140d3a';g.fillRect(-27,-17,54,29)
   g.fillStyle='#ffdf63';g.font='bold 22px monospace';g.textAlign='center';g.fillText('+3',0,5)
   g.restore()
  }
  health.textContent='♥'.repeat(lives)+'♡'.repeat(3-lives)
  const live=score()
  if(live!==reported){reported=live;progress?.(live)}
  points.textContent=live+'점 · ★ '+collected
  time.textContent=Math.ceil(30-t)+'초'
 }
 function update(dt){
  t=Math.min(30,t+dt);shield=Math.max(0,shield-dt)
  const dv=(held.has('right')?1:0)-(held.has('left')?1:0)
  const oldX=x
  flash=Math.max(0,flash-dt*3.6);gain=Math.max(0,gain-dt*1.65)
  tiltSmooth+=(tilt-tiltSmooth)*(1-Math.exp(-dt*32))
  if(!dv&&!drag&&sensors?.enabled()&&performance.now()>=overrideUntil){
   const amount=Math.max(0,Math.abs(tiltSmooth)-.045)/.955
   target=Math.max(24,Math.min(456,x+Math.sign(tiltSmooth)*amount*dt*525))
  }
  if(dv)target=Math.max(24,Math.min(456,x+dv*dt*365))
  x+=Math.sign(target-x)*Math.min(Math.abs(target-x),dt*555)
  lean+=((x-oldX)/Math.max(1,dt*555)-lean)*(1-Math.exp(-dt*18))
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
    if(p.good){gain=1;collected++;sound('hit')}
    else if(shield<=0){flash=1;lives--;shield=1.6;sound('lose')}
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
 signal.addEventListener('abort',()=>{cancelAnimationFrame(frame)},{once:true})
 overlay.innerHTML='<b>별빛 비행</b><span>노란 별을 모으고 붉은 운석을 피하세요.</span>'+action('skin','기체 · 스카이')+action('launch','비행 시작',false,true)
 draw()
}
export function mount(ctx){if(ctx.game.id===123)domino(ctx);else flight(ctx)}
