// Wind and sound mini-games. Only a transient level meter is used for microphone input.
const titles=['바람 돛단배','구름 풍선 여행','응원 파동','펭귄 빙하 점프']
const action=['바람 보내기','풍선 올리기','응원 보내기','점프']
const tips=['바람이 차면 짧게 후!','가볍게 불면 올라요. 쉬면 내려와요.','원이 금빛 테두리에 닿을 때 응원!','얼음이 노란 구역에 오면 점프!']
const info=[
 ['순풍을 타고 섬 사이를 가르며 금빛 부표를 통과해요.','배에 바람을 보내려면 가볍게 불거나 화면을 눌러요.','한 번 밀고 나면 2초 동안 돛에 바람이 차요. 게이지가 차면 다시 출발!','부표 한 개에 10점, 모두 10개예요.'],
 ['짧은 바람으로 토끼의 열기구를 띄워 하늘의 별을 모아요.','짧게 불거나 화면을 누를 때마다 열기구가 솟아올라요.','쉬고 있으면 천천히 내려와요. 별과 열기구 높이를 맞추세요.','별 한 개에 10점, 모두 10개예요.'],
 ['무대 위로 퍼져 나가는 빛의 고리에 맞춰 응원해요.','빛의 고리가 금색 테두리에 닿을 때 짧게 응원하거나 화면을 눌러요.','고리 하나에 한 번만 도전해요. 소리의 크기보다 타이밍이 중요해요.','정확하면 5점, 가까우면 3점이에요. 모두 20번 도전해요.'],
 ['얼음 조각을 뛰어넘고 황금 물고기를 낚아채요.','얼음 조각이 노란 구역에 들어오면 짧게 응원하거나 화면을 눌러 점프해요.','물고기 높이까지 뛰어오르려면 조금 일찍 점프하세요.','얼음 한 개를 넘으면 7점, 물고기까지 잡으면 3점을 더 얻어요. 모두 10개예요.']
]
export const games=titles.map((title,i)=>({
 id:501+i,title,desc:info[i][0],rules:info[i].slice(1),control:i<2?'불기':'함성',
 icon:['Waves','Cloud','Mic','Snowflake'][i],art:'assets/cards/'+[120,75,114,85][i]+'.webp',
 mins:1,dimension:false,run:mount
}))

const css=`
.v8{background:radial-gradient(ellipse at 50% 44%,var(--vsky),#070f23de 83%);height:100%;display:grid;place-items:center;isolation:isolate;touch-action:manipulation;color:white;word-break:keep-all;overflow:auto;overscroll-behavior:contain;user-select:none;-webkit-user-select:none}
.v8Box{width:min(100%,540px);height:min(100%,880px);min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;padding:clamp(8px,2dvh,20px) clamp(12px,4vw,20px) max(12px,env(safe-area-inset-bottom));gap:clamp(8px,1.7dvh,18px)}
.v8Stats,.v8Line,.v8Options,.v8Bottom,.v8 button{display:flex;align-items:center;justify-content:space-between;gap:8px}
.v8Stats{font-size:clamp(14px,3.8vw,19px);font-variant-numeric:tabular-nums;color:#e6eeff;font-weight:760}
.v8Stats b{color:var(--vc);font-weight:920;letter-spacing:-.04em;font-size:clamp(24px,6vw,32px)}
.v8Stats span:last-child{font-size:19px}
.v8Meter{height:5px;border-radius:12px;background:#ffffff24;overflow:hidden;margin:6px 0}
.v8Meter i,.v8Level i,.v8Pad i{display:block;background:var(--vc);height:100%;transform-origin:left;transform:scaleX(0)}
.v8Meter i{transform:none}
.v8Tip{font-size:clamp(14px,3.8vw,18px);font-weight:710;color:#fff;text-align:center;line-height:1.3;padding-top:4px}
.v8Play{position:relative;align-self:center;justify-self:center;display:grid;place-items:center;width:100%;height:100%;min-height:0;container-type:size}
.v8 canvas{position:absolute;display:block;margin:auto;width:min(100cqw,100cqh);height:min(100cqw,100cqh);border:1px solid #ffffff50;border-radius:clamp(18px,5vw,32px);overflow:hidden;box-shadow:0 15px 35px #02092155;touch-action:none;-webkit-touch-callout:none}
.v8Bottom{flex-direction:column;gap:9px;width:100%;align-self:end}
.v8 button{justify-content:center;min-height:46px;padding:10px 5px;text-align:center;border:1px solid #bcd3ff48;border-radius:15px;background:#243655;line-height:1.22;font-size:clamp(14px,4vw,18px);font-weight:790;letter-spacing:-.025em;color:white;touch-action:manipulation;cursor:pointer}
.v8 .v8Bright{color:#0b172b;background:linear-gradient(#ffffff4a,transparent 47%),var(--vc);border:1px solid #ffffff8a;box-shadow:inset 0 -4px #001c4a28,0 6px 24px #02051247}
.v8 .v8Bright:active{transform:translateY(1px)}
.v8 .v8Head{border-radius:18px;padding:12px 16px;background:#030a2185;border:1px solid #adc5ff2e}
.v8 .v8Stats span:last-child{border:1px solid #ffffff20;border-radius:22px;padding:4px 10px;min-width:63px;font-size:16px;text-align:center;background:#ffffff12}
.v8 .v8Stats b{font-weight:900;text-shadow:0 0 22px #c4dcff26}
.v8 .v8Line strong{font-variant-numeric:tabular-nums}
.v8 .v8Tip{font-size:clamp(13px,3.6vw,17px)}
.v8 .v8Level{background:linear-gradient(90deg,#becbf537 83%,#fff8 83% 85%,#becbf537 85%)}
@media(max-height:630px){.v8 .v8Head{padding:6px 9px}.v8 .v8Stats span:last-child{min-width:42px;font-size:14px;padding:3px 8px}}
.v8Options,.v8Line{width:100%}
.v8Options button{flex:1;min-height:56px}
.v8 button:active{filter:brightness(.88)}
.v8Note{text-align:center;color:#d3e1fd;font-size:13px;font-weight:560;line-height:1.4}
.v8 button.v8Pad{position:relative;overflow:hidden;display:flex;width:100%;min-height:clamp(56px,9dvh,76px);font-size:20px;touch-action:none}
.v8Pad i{position:absolute;bottom:0;left:0;width:100%;background:#0d114c66;height:7px}
.v8 button.v8Rest{background:#254365;color:#c3e1f9}
.v8 .v8Rest i{background:var(--vc)}
.v8Line{font-weight:730;min-height:27px;line-height:1.28;font-size:14px;letter-spacing:-.02em}
.v8Line strong{font-size:clamp(14px,4vw,18px);color:var(--vc)}
.v8 button.v8Off{padding:6px 9px;font-size:13px;min-height:36px;border-radius:10px}
.v8Level{height:9px;flex:1;max-width:100px;overflow:hidden;background:#ffffff25;border-radius:8px}
.v8 [hidden]{display:none!important}
@media(max-height:630px){.v8Box{padding-block:7px max(7px,env(safe-area-inset-bottom));gap:7px}.v8Tip{padding:0}.v8Bottom{gap:5px}.v8Options button{min-height:47px}.v8Line{min-height:24px}.v8 .v8Pad{min-height:50px}.v8Note{font-size:12px}}
@media(max-height:485px) and (min-width:455px){
 .v8Box{width:min(100%,830px);height:100%;grid-template-columns:minmax(0,1fr) minmax(215px,42%);grid-template-rows:minmax(90px,1fr) auto;gap:10px;padding:8px 14px max(8px,env(safe-area-inset-bottom))}
 .v8Play{grid-area:1/1/3/2}
 .v8Head{grid-area:1/2/2/3;align-self:center}
 .v8Bottom{grid-area:2/2/3/3}
 .v8 .v8Options button,.v8Stats,.v8Line,.v8Tip{font-size:14px}
 .v8 .v8Options button{padding-inline:2px;min-height:48px}
 .v8Line strong{font-size:14px}
 .v8 .v8Stats b{font-size:21px}
}
`
const tau=Math.PI*2,sin=Math.sin,cos=Math.cos
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const backgrounds=['#0b3555','#432254','#320f60','#152c64']
const accents=['#75f9db','#ffcf87','#ff95f9','#86e9ff']
const durations=[29,29,30,29]

// Drawing space is a square, independent of phone orientation or pixel density.
function artwork(c,mode){
 const path=(color,fn,line=0)=>{
  c.beginPath();fn()
  if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke()}
  else{c.fillStyle=color;c.fill()}
 }
 const poly=(color,pts,line=0)=>path(color,()=>pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)),line)
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const oval=(x,y,w,h,color,line=0)=>path(color,()=>c.ellipse(x,y,w,h,0,0,tau),line)
 const dot=(x,y,r,color,line=0)=>oval(x,y,r,r,color,line)
 const shade=(y1,y2,...cols)=>{
  const g=c.createLinearGradient(0,y1,0,y2)
  cols.forEach((z,i)=>g.addColorStop(i/(cols.length-1),z))
  return g
 }
 const glow=(x,y,r,color)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
  dot(x,y,r,g)
 }
 const star=(x,y,r,color,spikes=5)=>{
  poly(color,Array.from({length:2*spikes},(_,i)=>[x+r*(i%2?.47:1)*sin(i*Math.PI/spikes),y-r*(i%2?.47:1)*cos(i*Math.PI/spikes)]))
 }
 const label=(text,x,y,size,col='#fff')=>{
  c.fillStyle=col;c.font='900 '+size+'px Pretendard,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)
 }
 const cloud=(x,y,s,tint='#ffffffae')=>{
  c.save();c.translate(x,y);c.scale(s,s)
  path(tint,()=>{c.moveTo(-56,8);c.quadraticCurveTo(-50,-12,-31,-6);c.bezierCurveTo(-27,-35,13,-37,20,-10);c.quadraticCurveTo(43,-18,54,6);c.quadraticCurveTo(5,12,-56,8)})
  c.restore()
 }
 // All artwork uses the same scaled coordinate system as the physics.
 const curve=(color,d,w=0)=>{
  const shape=new Path2D(d)
  if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke(shape)}
  else{c.fillStyle=color;c.fill(shape)}
 }
 const pill=(x,y,w,h,r,col)=>path(col,()=>c.roundRect(x,y,w,h,r))
 const shine=(x,y,s,t=0)=>{
  c.save();c.translate(x,y);c.scale(s,s*1.34);c.rotate(t*.08)
  curve('#ffffff','M0-1Q.08-.1 .85 0Q.1 .08 0 1Q-.1 .09-.85 0Q-.1-.1 0-1')
  c.restore()
 }
 const twinkle=(t,n,limit)=>{
  for(let i=0;i<n;i++){
   const x=(i*167.65+113)%400,y=(i*47.4+21)%limit,m=.45+.55*sin(i*12.74+t*2)
   if(m>0)shine(x,y,m*(i%5?1.3:3.4),t)
  }
 }
 const eye=(x,y,r,t,happy=false)=>{
  if(happy||t%4.2>4.04)path('#251936',()=>c.arc(x,y,r*.87,Math.PI*1.12,Math.PI*1.88),1.65)
  else{oval(x,y,r,r*1.18,'#251936');dot(x-r*.23,y-r*.42,r*.33,'#fff')}
 }
 function bunny(t,s){
  const happy=t-s.hit<.52
  c.save();c.translate(0,46+sin(t*8)-2*(s.speed<0));c.rotate(.08*sin(2*t))
  for(const z of [-1,1]){
   c.save();c.translate(z*7,-11);c.rotate(.18*z+.1*sin(3*t))
   oval(0,-4,4.3,11,'#fff6ed');oval(0,-5,2.3,7,'#ffb2b2')
   c.restore()
  }
  oval(0,0,17,14,shade(-12,13,'#fff','#ffe5d4'))
  for(const z of [-1,1]){
   oval(z*11,4,4,2.3,'#ffafba');eye(z*6,1,2.15,t,happy)
  }
  oval(0,3,1.8,1.35,'#bb5850');curve('#762730','M-4 5Q-1 8 0 4Q1 8 4 5',1.1)
  c.restore()
 }
 function dolphin(t,x){
  c.save();c.translate(x,309+3*sin(t*2))
  const s=Math.max(0,sin(t*1.6))
  oval(0,24,39-s*20,4,'#103d9777')
  c.translate(0,18-s*27);c.rotate(-.3+.7*sin(1.6*t+1.57))
  curve(shade(-23,12,'#7deeff','#328ce1','#164887'),'M-30 7 Q-20 -12-6-11 L-14-19 Q-2-20 4-11 Q22-10 22-.6 L34 2 Q30 7 22 6 Q7 14-3 6 Q-10 9-18 5 L-30 10 L-43 5 L-34 5 L-30-1Z')
  curve('#c7ffff','M-22 5 Q-7-3 28 6 Q9 15-5 6 Q-14 6-22 5')
  curve('#2a76b1','M0 2 Q-8 5-9 11 Q-2 13 5 4')
  eye(13,-3,2.4,t);oval(10,1,3,1.5,'#ffb8be');c.restore()
 }
 function captain(t,s){
  c.save();c.translate(-26,-30);c.scale(.81,.81)
  dot(-12,-9,7,'#663625');dot(12,-9,7,'#663625')
  oval(0,-2,17,15,shade(-19,13,'#fdbc62','#cc7234'))
  for(const z of [-1,1])eye(z*7,-4,2.3,t,t-s.hit<.45)
  oval(0,3,8,5.5,'#ffe5bb');oval(0,1,3,2,'#492238')
  curve('#124688','M-18-13Q-7-21 13-14Q4-8-18-13')
  curve('#fffcf2','M-17-14Q-24-29-6-26Q12-31 15-15Q0-20-17-14')
  star(-2,-21,5,'#ffc130')
  c.restore()
 }
 function archipelago(t,d){
  for(let i=0;i<4;i++){
   const x=((i*209+934-d*.11)%841)-90
   c.save();c.translate(x,172);c.scale(i%2?1:1.3,i%2?.87:1.17)
   curve(shade(-83,0,'#3ba2ae','#8bf2d0'),'M-100 0 Q-70-14-48-39 T-7-65 L4-60 Q12-77 23-79 L56-18 L87 0Z')
   curve('#55c7b7','M-100 0 Q-70-14-48-39 T-7-65 L-16-43 L-37-23 L-30 0 M4-60 Q12-77 23-79 L14-43 L6-19 L-31-11Z')
   curve('#578ea958','M23-79 L36-24 L31-27 L44-4 L80 0Z')
   c.restore()
  }
  for(let j=0;j<6;j++){
   const x=(920+60*j+22*t)%496-48,y=55+11*(j%3)+6*sin(t*.74+j)
   c.save();c.translate(x,y);c.scale(.68,cos(t*3+j)*.67+.2)
   curve('#fff','M-10-2 Q-4-5 0 1 Q4-6 10-3',2.5)
   c.restore()
  }
 }
 function lighthouse(x){
  c.save();c.translate(x+29,167)
  curve('#fff5e3','M-9 0 L-5-47 H5 L9 0Z');curve('#ff563b','M-7-31 L6-36 L6-24 L-8-19Z')
  box(-8,-45,16,5,'#21476e');box(-6,-55,12,10,'#163557')
  glow(0,-50,13,'#ffffce');box(-2,-54,4,8,'#fff4b4')
  curve('#cd3340','M-10-55L0-61L10-55Z');c.restore()
 }
 function city(t){
  for(let i=0;i<37;i++){
   const x=(i*31+2400-t*21)%480-38,y=349+18*sin(i*15.12),h=14+i%5*4
   box(x-7,y-h,15,h+78,'#412774')
   poly('#704790',[[x-10,y-h],[x+9,y-h],[x+1,y-h-9-i%5]])
   for(let j=0;j<3;j++)box(x+(i%5-3)*1.2,y-h+6+8*j,3,4,j%2?'#f1acc6':'#ffe68b')
  }
  for(let i=0;i<4;i++)cloud(570-(t*34+178*i)%752,422,2.7,'#fee5e3')
 }
 function sky(t,night){
  box(0,0,400,400,night?shade(0,370,'#493da3','#e675a2','#ffbc78','#ffeeae'):shade(0,215,'#0479d8','#4dddff','#ffffdf'))
  const sy=night?255:112
  glow(286,sy,102,'#fff8bc');dot(286,sy,night?37:29,'#fff9d9')
  for(let i=0;i<6;i++){
   const cy=night?66+(i*31)%161:42+(i*47)%80
   cloud(((i*167+550-(i+3)*t)%550)-60,cy,.62+.28*(i%3),night?'#ffe4cf72':'#f5ffffc4')
  }
 }
 function island(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s)
  oval(0,3,68,10,'#ffdf96');oval(23,-6,33,9,'#11956e');oval(-24,-4,22,7,'#278c74')
  poly('#935845',[[-8,0],[-17,-28],[-17,-66],[-12,-65],[-9,-33],[0,0]])
  for(let i=0;i<6;i++){
   c.save();c.translate(-14,-65);c.rotate(i*1.07+.13)
   path(i%2?'#00a98f':'#096c72',()=>{c.moveTo(0,0);c.quadraticCurveTo(21,-24,43,3);c.quadraticCurveTo(22,-5,0,0)})
   c.restore()
  }
  c.restore()
 }
 function boat(t,s){
  const d=s.distance
  sky(t,false);archipelago(t,d)
  for(let i=0;i<3;i++){
   const x=((875+i*273-d*.16)%875)-144
   island(x,168,.75+i*.12);if(i===1)lighthouse(x)
  }
  box(0,171,400,229,shade(171,400,'#a5ffe8','#15dbc8','#00a4cf','#2065ad','#0c396f'))
  for(let i=0;i<22;i++){
   const y=174+i*10
   oval(287+12*sin(i*33+t),y,(19+17*sin(t*.7+i*4))*(1+i*.029),1.1,'#fff6ad9f')
   if(i%2===0)shine((i*191+t*7)%400,y,3+2*sin(t*2+i),t)
  }
  for(let i=0;i<56;i++){
   const y=174+(i*31)%224
   const x=(i*133+4000-d*(.18+(y-170)/280)-t*16)%466-33
   oval(x,y,6+(i%6)*4+sin(t+i)*3,1.1+(i%4)*.32,i%5===0?'#25449e38':'#e5ffff60')
  }
  for(let i=0;i<10;i++){
   const x=103+170*(i+1)-d,y=258+sin(i+3*t)*4
   if(x< -30||x>430)continue
   oval(x,y+11,27,6,'#00539288')
   box(x-2,y-59,4,52,'#674144')
   poly(x<103?'#0eb381':'#ffac0c',[[x-2,y-61],[x+35,y-51],[x-2,y-39]])
   dot(x,y,18,'#ff8021');dot(x,y-3,16,'#ffd23d');dot(x-5,y-11,3,'#fff9b9')
   dot(x,y-2,14,'#fff4a8',1.5)
   star(x+10,y-50,6,'#fff')
   shine(x-12,y-14,4+sin(t*4))
   label(String(i+1),x,y-1,14,'#7f3b02')
   oval(x,y+11,24,6,'#e6fff5',2)
  }
  const speed=s.speed/210,by=251+3*sin(3*t)
  for(let i=0;i<24;i++){
   const p=(t*1.42+i*.177)%1
   oval(73-p*137,by+sin(i*10)*p*23+10,5+8*speed,1.8,'#d0ffff77')
  }
  c.save();c.translate(102,by);c.rotate(sin(2.7*t)*.05-.11*speed)
  oval(0,15,53,6,'#09447868')
  box(-8,-112,4,101,'#163863')
  poly('#ff493b',[[-7,-115],[-33,-110+3*sin(t*5)],[-7,-102]])
  const sail='M-5-106 C'+(40+18*speed)+'-88 32-45 54-26 L-5-18Z'
  curve(shade(-106,-19,'#ffcfd4','#fff','#fcf2eb'),sail)
  c.save();c.clip(new Path2D(sail))
  curve(shade(-72,-26,'#ff7051','#e62844'),'M-8-67 Q6-55 48-78 L43-59 Q16-39-8-51Z')
  curve(shade(-56,-23,'#fee04d','#ff8415'),'M-7-42 Q18-33 44-55 L55-40 Q16-20-7-28Z')
  star(10,-77,11,'#ff663a');star(10,-77,6,'#fff6c1')
  c.restore()
  curve(shade(-87,-20,'#feffff','#ffc414'),'M-13-98 Q-39-65-53-18 L-13-20Z')
  curve('#ff9046','M-15-44L-42-44L-48-32L-15-30Z')
  captain(t,s)
  curve(shade(-19,14,'#214d9b','#0b3168','#152755'),'M-56-10Q16-7 58-24Q52-2 31 13L-29 13Q-47 10-56-10')
  curve('#ffffe9','M-57-14Q11-10 59-25L57-18Q19-5-55-8Z')
  curve('#ff6145','M-48 2 Q10 4 52-7 L45 1Q11 9-43 7Z')
  for(let i=0;i<4;i++)dot(i*16-25,-4-i*1.02,2.5,'#ffe799')
  c.restore()
  for(let i=0;i<14;i++){
   const p=(t*1.8+i*.31)%1
   dot(63-p*85,by+12-p*(1-p)*speed*(80+5*i),1+(1-p)*2,'#e9ffffbd')
  }
  for(let i=0;i<5;i++){
   const p=(t*1.3+i*.3)%1,y=162+i*17
   c.globalAlpha=speed*sin(p*Math.PI)
   poly('#fff',[[77*p-54,y],[77*p-18,y]],1.5)
  }
  c.globalAlpha=1;dolphin(t,423-(t*39+d*.2)%570)
  const frac=clamp(d/1700)
  pill(16,344,368,28,13,'#0825559c')
  box(35,355,330,5,'#0a486e');box(35,355,330*frac,5,'#9effec')
  for(let i=0;i<=10;i++)dot(35+i*33,357.5,4,frac>=i/10?'#e3ffff':'#407996')
  poly('#fff',[[35+330*frac,350],[28+330*frac,340],[42+330*frac,340]])
 }

 function balloon(t,s){
  sky(t,true);twinkle(t,38,163)
  for(let i=0;i<4;i++){
   const x=420-(t*8+i*127)%550,y=111+i*44+6*cos(i+t)
   c.save();c.translate(x,y);c.scale(.28+i*.063,.28+i*.063)
   oval(0,0,18,21,i%2?'#b9508fab':'#facfada7');oval(0,0,9,21,'#fff5c28c')
   box(-4,22,8,7,'#804270');c.restore()
  }
  for(let i=0;i<17;i++)star((i*131+700-2*t)%464-32,17+(i*77)%158,2+sin(t+i),'#fff3b2',4)
  for(let i=0;i<4;i++){
   const y=311+i*28
   path(['#ba609a77','#87539999','#674097','#39317c'][i],()=>{
    c.moveTo(-5,405)
    for(let x=-5;x<=408;x+=4)c.lineTo(x,y+14*sin(x*.019+t*(i+1)*.22+4*i)+7*cos(x*.037+t*(i+1)*.44+i))
    c.lineTo(407,405)
   })
  }
  for(let i=0;i<5;i++){
   cloud(590-(t*(26+5*i)+132*i)%685,259+(i*65)%138,.86+i*.32,'#ffdcdb69')
  }
  city(t)
  const by=s.height
  c.setLineDash([5,9]);poly('#fff9be7a',[[127,by],[404,by]],1.7);c.setLineDash([])
  for(let i=s.idx;i<10;i++){
   const x=100+(signAt(i)-t)*99,y=heights[i]
   if(x>435)break
   glow(x,y,42,'#ffbe00');star(x,y,23,'#ab441b');star(x,y-2,22,'#fffbca');star(x,y-2,17,'#ffc118')
   for(const z of [-1,1])eye(x+z*5,y-2,1.8,t)
   path('#953924',()=>c.arc(x,y+1,2.6,.14*Math.PI,.86*Math.PI),1.4)
   shine(x-13,y-10,5+2*sin(t*4+i))
  }
  c.save();c.translate(100,by);c.rotate(.03*sin(t*2)+Math.max(-.15,s.speed/1520))
  const lift=clamp(-s.speed/188)
  for(const sign of [-1,1])poly('#72344f',[[sign*35,-1],[sign*18,52]],2.2)
  for(let i=0;i<6;i++){
   const p=(t*2+i*.18)%1
   c.globalAlpha=lift*(1-p)
   shine(sin(i*18)*21,61+p*31,4,t)
  }
  c.globalAlpha=1
  bunny(t,s)
  for(let i=0;i<7;i++){
   const a=45-i*6.5
   path(i%2?shade(-56,23,'#fff0a3','#fff','#ffa863'):shade(-55,25,'#ffac72','#ff406d','#b92362'),()=>{
    c.moveTo(0,-58);c.bezierCurveTo(a*1.28,-57,a*1.31,-4,a*.28,18)
    c.lineTo(-a*.28,18);c.bezierCurveTo(-a*1.31,-4,-a*1.28,-57,0,-58)
   })
  }
  curve('#fff8','M-30-31 Q-29-46-9-50 Q-23-42-24-33Z')
  for(let i=-2;i<=2;i++)curve(i%2?'#1bbcaf':'#fbd453','M'+(i*13-6)+' -6l12 0l-6 9Z')
  pill(-13,16,26,6,3,'#8f2154')
  curve(shade(50,72,'#faad45','#a5461a'),'M-22 50H22L17 71H-17Z')
  curve('#ffe995','M-16 58H19 M-16 64H17',1.8)
  for(let i=-1;i<=1;i++)box(i*10-2,51,4,19,'#c37024')
  pill(-24,49,48,6,3,'#ffde62')
  star(0,60,8,'#ffe882');star(0,60,5,'#ff993d')
  for(const z of [-1,1])oval(10*z,49,4,4,'#fff5e6')
  c.restore()
 }
 function stage(t,s){
  const gap=s.idx<20?cheerAt(s.idx,s.offset)-t:10,beat=.5+.5*cos((t-s.offset)*4*Math.PI)
  box(0,0,400,400,shade(0,400,'#070f32','#381680','#a32397','#110e30'))
  glow(200,180,190,'#fb348667')
  twinkle(t,56,295)
  for(let i=0;i<42;i++){
   const x=12+((i*39+20*t)%380),y=(33*i+t*71)%360
   if((x-200)**2+(y-175)**2<170**2)continue
   c.save();c.translate(x,y);c.rotate(i+t*4);box(-1.5,-5,3,10,i%2?'#ff80c7':'#7cf8ff');c.restore()
  }
  for(const side of [0,1]){
   const x=side?384:16
   box(x-12,156,24,157,'#171144')
   for(let j=0;j<3;j++){
    const y=187+45*j
    dot(x,y,11,'#57378b');dot(x,y,9,'#1d0b46')
    dot(x,y,6+beat*2,side?'#ff6ddf':'#59eeff',1);dot(x,y,2.5,'#a366ff')
   }
  }
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
   const x=j?420:-20,y=22+i*37,r=sin(.95*t+i)*111
   const target=(j?-1:1)
   poly(i%2?'#38d7ff32':'#eea8ff24',[[x,y],[x+target*(262+r),351],[x+target*(382+r),374]])
   dot(x+target*34,y,5,'#fff');glow(x+target*34,y,22,i===1?'#73eaff':'#ff80f9')
  }
  for(let i=0;i<31;i++){
   const h=18+13*sin(i*.9+t*6)+18*(i%3)+14*beat
   box(7+i*12.6,328-h,8,h,i%2?'#ffe4fa4a':'#4de9f586')
  }
  c.save()
  c.translate(200,175)
  const radius=130,phase=clamp(1-gap/1.15,-.1,1.25)
  dot(0,0,radius,'#120b44b3')
  for(let i=0;i<80;i++){
   const a=i*tau/80,mag=5+5*cos(i*1.8+t*3)+4*beat
   poly(i%4===0?'#fffde8':'#ffd68599',[[sin(a)*138,cos(a)*138],[sin(a)*(138+mag),cos(a)*(138+mag)]],2.2)
  }
  dot(0,0,radius,'#ffae47a4',13);dot(0,0,radius,'#fff8a0',3.2)
  if(phase>0){
   const r=radius*phase,col=Math.abs(gap)<.2?'#fff68c':'#6bfbff'
   dot(0,0,r,col+'29',14);dot(0,0,r,col,4)
   for(let i=0;i<4;i++){const a=tau*i/4+t*2;star(r*cos(a),r*sin(a),8,'#fff',4)}
  }
  const act=Math.abs(gap)<.21
  glow(0,0,100+beat*21,act?'#ffd824de':'#ff5bd6a0')
  c.scale(1+.04*beat,1+.04*beat)
  // Neon DJ mascot sits inside the pulse, leaving the target ring visible.
  const hit=t-s.hit<.4
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1)
   curve('#17163b','M-42-16L-34-50Q-32-55-27-52L-8-34Z')
   curve('#ff7caf','M-36-22L-32-43L-16-29Z')
   c.restore()
  }
  oval(0,0,45,41,shade(-36,44,'#f5ffff','#b0b4ff','#6958dc'))
  oval(0,1,38,30,shade(-31,34,'#451288','#17063e','#170848'))
  for(const sign of [-1,1]){
   const x=sign*16
   if(hit||t%3>2.8)poly('#80ffff',[[x-6,1],[x,-6],[x+6,1]],4)
   else{
    pill(x-3.5,-9,7,15,4,act?'#ffc536':'#65faff');glow(x,-3,16,'#59f7ff77')
   }
   oval(sign*22,11,6,2,'#ff5ebe')
   c.save();c.scale(sign,1)
   pill(40,-16,16,34,8,'#423487');pill(44,-14,12,30,6,shade(-14,16,'#ffe4f6','#f62e83','#9b1461'))
   pill(50,-8,2.5,17,2,'#fff')
   c.restore()
  }
  path('#ffe87b',()=>c.arc(0,-4,47,Math.PI*1.11,Math.PI*1.89),4)
  star(0,-43,10,'#fff278')
  curve('#ff9be7','M-8 10Q0 19 8 10',2.8)
  if(act){pill(-34,40,68,29,13,'#ff4364');label('HEY!',0,55,21)}
  c.restore()
  for(let j=0;j<2;j++)for(let i=0;i<16;i++){
   const x=i*26+j*17,y=360+j*29+sin(i*4+t*4)*8
   c.save();c.translate(x,y)
   poly(j?'#060a23':'#180e38',[[-15,51],[-12,6],[10,3],[16,51]])
   dot(0,0,11,j?'#060a23':'#180e38')
   c.rotate(.4*cos(i+t*3))
   poly(j?'#060a23':'#180e38',[[2,22],[-14,9],[-17,-16]],6)
   box(-19,-36,5,21,['#ff68bf','#8ffcfd','#ffdc5b'][i%3])
   glow(-16,-34,10,i%2?'#51e5ff':'#ec88ff')
   c.restore()
  }
 }
 function ice(t,s){
  box(0,0,400,400,shade(0,305,'#0d2659','#147ec5','#90f5ee'))
  for(let i=0;i<3;i++){
   const y=55+i*18
   path(shade(-23,155,'#00ffef00','#52fdd743','#dafaff00'),()=>{
    c.moveTo(-3,-40)
    for(let x=-3;x<=409;x+=7)c.lineTo(x,y+40*sin(x*.013+.5*t+i/2)+34*sin(x*.023+t*.37))
    c.lineTo(405,-40)
   })
  }
  for(let i=0;i<48;i++)dot((i*119+2200-19*t)%436-18,(i*69+t*24)%303,.4+i%3*.65,'#fff9')
  twinkle(t,43,145)
  glow(296,73,94,'#a1fffc');dot(296,73,24,'#e0ffff')
  dot(303,63,5,'#bceefc');dot(293,61,3,'#c6f5f9');dot(286,80,6,'#bdefff')
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const x=((i*172+850-(6+j*10)*t+67*j)%860)-170, y=109+j*83+17*cos(i*3)
   poly(j?'#328fc7':'#469dd6',[[x-139,306],[x,y],[x+185,306]])
   poly(j?'#5cb4dd':'#67bbe5',[[x-145,306],[x,y],[x-26,306]])
   poly('#d3fcff',[[x-47,y+51],[x,y],[x+46,y+44],[x+3,y+23],[x-6,y+39],[x-14,y+22]])
  }
  for(let i=0;i<20;i++){
   const x=452-(i*91+t*44)%504,y=293,h=33+(41*i)%64
   c.save();c.translate(x,y);c.scale(h/60,h/60)
   curve('#2679aa','M-16-3L-7-22L-12-24L0-58 L12-24L7-22L16-3Z')
   curve('#eaffff','M-9-30L0-58L10-30L4-33L0-28L-3-34Z M-14-10L-4-30L-2-23L6-27L14-11L7-14L4-9L-7-16Z')
   c.restore()
  }
  box(0,293,400,109,shade(293,400,'#fafefb','#b3fbfb','#3098d6'))
  for(let i=0;i<20;i++){
   const x=((i*73+7600-t*210)%460)-56,y=318+i*69%82
   oval(x,y,18+i%4*6,2,'#ebffff99')
  }
  box(153,293,96,55,shade(293,348,'#ffbb45a1','#ffda2100'))
  box(153,294,96,6,'#ffac27')
  if(s.idx<10){
   const gap=iceAt(s.idx)-t
   pill(155,324,92,27,13,gap>.75||gap<.29?'#1a57a393':'#ef6432')
   label('점프',201,338,16)
  }
  for(let i=0;i<6;i++)poly('#ffbf53',[[157+16*i,303],[164+16*i,309],[171+16*i,303]],3)
  for(let i=Math.max(0,s.idx-1);i<10;i++){
   const x=92+(iceAt(i)-t)*210
   if(x>440)break
   const peak=248-(i%3)*6
   poly('#4e59c6',[[x-23,294],[x-12,peak],[x,peak+7],[x+9,peak-6],[x+24,294]])
   poly('#8b9ffc',[[x-19,294],[x-12,peak],[x+3,294]])
   poly('#ccd8ff',[[x-12,peak],[x-6,peak+27],[x,peak+7],[x+9,peak-6],[x+5,peak+33],[x+18,peak+17],[x+9,peak-6],[x,peak+7]])
   if(x>=92){
    const fy=143
    glow(x,fy,29,'#efef8b')
    poly('#ff9225',[[x+6,fy],[x+24,fy-12],[x+21,fy+11]])
    oval(x,fy,17,11,'#e5670b');oval(x,fy-2,16,10,'#ffd538')
    dot(x-7,fy-3,2.4,'#2c3261');oval(x+2,fy-5,5,2,'#fff7a2')
   }
  }
  const h=s.height
  oval(92,296,32-h*.09,5,'#2774c969')
  c.save();c.translate(92,294-h+(h===0?Math.abs(sin(t*11))*-4:0));c.rotate(h?-.14:.085)
  const happy=t-s.hit<.42
  for(const z of [-1,1]){
   c.save();c.translate(11*z,h?-4:-5+z*4*sin(11*t));c.rotate(h?z*.15:z*cos(11*t)*.18)
   oval(0,0,14,6,shade(-8,4,'#fff7b4','#ffa829','#ef5c37'));c.restore()
  }
  oval(0,-32,27,34,shade(-65,0,'#144883','#11123f'))
  oval(7,-27,18,23,shade(-44,-4,'#fff','#c8edff'))
  poly('#eb3052',[[-15,-46],[-55,-56+4*sin(11*t)],[-49,-45],[-58,-39],[-17,-34]])
  poly('#ffb741',[[-42,-51],[-37,-50],[-42,-37],[-47,-37]])
  dot(3,-58,28,shade(-86,-35,'#194d9f','#12214c','#16193d'))
  oval(10,-52,20,19,'#faffff')
  eye(7,-59,4,t,happy);eye(22,-59,3.2,t,happy)
  oval(1,-49,4,3,'#ffacb3')
  curve(shade(-55,-43,'#ffcb23','#ff8316'),'M13-55L34-49L13-44Z')
  oval(0,-37,28,6,shade(-44,-30,'#ff955b','#f93959','#b30842'))
  c.save();c.rotate(h?-.98:sin(11*t)*.34)
  oval(-20,-24,8,18,shade(-41,-9,'#326db5','#1b2e70'));c.restore()
  // Bobble hat with contrasting ribbed cuff.
  curve(shade(-107,-75,'#ff8c5e','#fa1840'),'M-23-76 Q-20-106 7-96Q22-94 24-77Z')
  dot(-8,-97+sin(t*8)*1.5,8,'#fff')
  pill(-24,-83,50,12,6,'#ff4465')
  for(let i=-3;i<=3;i++)pill(i*6-2,-82,3.5,9,2,'#ff9a81')
  star(9,-77,7,'#fff695')
  c.restore()
 }
 return (t,s)=>{
  c.save();c.lineCap='round';c.lineJoin='round'
  ;[boat,balloon,stage,ice][mode](t,s)
  for(const fx of s.fx){
   const p=(t-fx.time)/.68
   if(p<0||p>=1)continue
   c.globalAlpha=1-p*p
   for(let j=0;j<12;j++){
    const a=tau*j/12,r=12+66*p
    star(fx.x+cos(a)*r,fx.y+sin(a)*r+16*p*p,5*(1-p),j%2?'#fffaca':'#ffdc2e',4)
   }
   c.shadowColor='#2b124a';c.shadowBlur=8
   pill(fx.x-29,fx.y-40*p-14,58,30,15,'#241447bb')
   label('+'+fx.points,fx.x,fx.y-40*p+1,22,'#fff49a')
   c.shadowBlur=0;c.globalAlpha=1
  }
  c.restore()
 }
}
const heights=[202,135,218,151,119,207,174,108,190,130]
const signAt=i=>2.7+i*2.77
const iceAt=i=>2.4+i*2.77+.26*sin(i*3.8)
const cheerAt=(i,offset)=>1+i*1.5+offset
const jumpHeight=x=>x<0||x>1.05?0:115*4*(x/1.05)*(1-x/1.05)

export function mount(ctx){
 const {root,signal,game,progress,finish}=ctx
 const mode=game.id-501,limit=mode===2?20:10,seconds=durations[mode]
 const tag=['부표','별','파동','빙하'][mode]
 const defaultHelp=mode<2?'짧게 불거나 가볍게 눌러요.':'작은 목소리로도 충분해요.'
 const cooldown=[2,.48,.36,1.05][mode]
 root.innerHTML=`<style>${css}</style><section class="v8" style="--vc:${accents[mode]};--vsky:${backgrounds[mode]}"><div class="v8Box">
  <div class="v8Head">
   <div class="v8Stats"><b>0점</b><span>${tag} 0 / ${limit}</span><span>${seconds}초</span></div>
   <div class="v8Meter"><i></i></div>
   <div class="v8Tip">${tips[mode]}</div>
  </div>
  <div class="v8Play"><canvas width="800" height="800" aria-label="${titles[mode]}"></canvas></div>
  <div class="v8Bottom">
   <div class="v8Note" role="status">${defaultHelp} 소리 크기만 감지하며 녹음하거나 전송하지 않아요.</div>
   <div class="v8Options">
    <button type="button" class="v8Ask v8Bright">마이크로 시작</button>
    <button type="button" class="v8Touch">터치로 시작</button>
   </div>
   <div class="v8Line" hidden><strong role="status"></strong><span class="v8Level"><i></i></span><button class="v8Off" type="button">마이크 끄기</button><span class="v8Tag">터치 모드</span></div>
   <button hidden type="button" class="v8Pad v8Bright"><span></span><i></i></button>
  </div></div></section>`
 const q=selector=>root.querySelector(selector)
 if(/^#[a-f0-9]{6}$/i.test(ctx.teamColor||''))q('.v8Head').style.borderColor=ctx.teamColor+'9e'
 const canvas=q('.v8 canvas'),c=canvas.getContext('2d',{alpha:false})
 c.scale(2,2)
 const paint=artwork(c,mode),note=q('.v8Note'),ask=q('.v8Ask'),touch=q('.v8Touch'),options=q('.v8Options'),line=q('.v8Line'),level=q('.v8Level i'),tap=q('.v8Pad'),meter=q('.v8Pad i'),off=q('.v8Off'),feedback=q('.v8Line strong')
 const touchTag=q('.v8Tag'),tapLabel=q('.v8Pad span')
 const scoreText=q('.v8Stats b'),counter=q('.v8Stats span'),remaining=q('.v8Stats span:last-child'),remainingBar=q('.v8Meter i')
 const state={hit:-9,distance:0,height:mode===1?225:0,speed:mode===1?32:0,idx:0,offset:0,fx:[]}
 let score=0,combo=0,hits=0,jump=-10,lastPulse=-10,clock=0,start=0,active=false,ended=false,frame=0,modeToken=0,queryTimer
 let stream=null,source=null,ac=null,levels=null,measure=null,ready=true,lastMic=0,threshold=.027,usingMic=false,noiseFloor=.007,quietFor=0,sustain=0,onset=0,micLevel=0
 const hint=text=>{feedback.textContent=text}
 const stopped=()=>ended||signal.aborted
 const stopTracks=s=>s?.getTracks().forEach(t=>t.stop())
 function release(){
  modeToken++
  clearTimeout(queryTimer)
  if(source)try{source.disconnect()}catch{}
  stopTracks(stream)
  if(ac)ac.close().catch(()=>{})
  if(usingMic)ctx.listening?.(false)
  ac=stream=source=levels=measure=null;usingMic=false
  touchTag.hidden=false;off.hidden=true;level.parentElement.hidden=true
 }
 function failure(){
  release()
  if(stopped())return
  if(active)hint('터치로 계속하세요')
  else{
   ask.disabled=false;ask.textContent='다시 연결'
   note.textContent='마이크를 사용할 수 없어요. 권한을 확인하거나 터치로 시작하세요.'
   touch.classList.add('v8Bright');ask.classList.remove('v8Bright')
  }
 }
 function sample(){
  if(!measure||ac.state!=='running')return 0
  measure.getFloatTimeDomainData(levels)
  let sq=0
  for(const n of levels)sq+=n*n
  return Math.sqrt(sq/levels.length)
 }
 async function openMic(){
  if(stopped()||active||ask.disabled)return
  if(!navigator.mediaDevices?.getUserMedia)return failure()
  const key=++modeToken
  ask.disabled=true;ask.textContent='연결 중…'
  note.textContent='마이크 사용을 허용한 뒤 잠시 조용히 기다려 주세요.'
  const valid=()=>!stopped()&&key===modeToken
  try{
   ac=new (window.AudioContext||window.webkitAudioContext)()
   const resume=ac.resume().catch(()=>{})
   const input=await navigator.mediaDevices.getUserMedia({audio:{autoGainControl:false,noiseSuppression:false,echoCancellation:true},video:false})
   if(!valid()){stopTracks(input);return}
   stream=input
   usingMic=true;ctx.listening?.(true)
   queryTimer=setTimeout(()=>{if(valid())failure()},4800)
   for(const track of stream.getAudioTracks())track.addEventListener('ended',()=>{if(valid())failure()},{once:true})
   await resume
   if(!valid())return
   if(ac.state!=='running')return failure()
   source=ac.createMediaStreamSource(stream)
   measure=ac.createAnalyser();measure.fftSize=1024;levels=new Float32Array(measure.fftSize)
   source.connect(measure)
   note.textContent='주변 소리를 맞추고 있어요. 1초만 쉬어 주세요.'
   ask.textContent='소리 조절 중'
   const base=performance.now(),samples=[]
   function calibrate(now){
    if(!valid())return
    if(now-base>190)samples.push(sample())
    if(now-base<1080){requestAnimationFrame(calibrate);return}
    clearTimeout(queryTimer)
    samples.sort((a,b)=>a-b)
    const room=samples[Math.floor(.7*samples.length)]||0
    noiseFloor=room;threshold=clamp(room*2.2+.007,.014,.48)
    begin()
   }
   requestAnimationFrame(calibrate)
  }catch{if(valid())failure()}
 }
 function reward(n,x,y,message='성공'){
  if(n>0){
   score=Math.min(100,score+n);hits++;combo++;state.hit=clock
   progress?.(score)
   scoreText.textContent=score+'점'
   state.fx.push({points:n,time:clock,x,y})
   hint((combo>=3?combo+'연속':message)+' +'+n+'점')
   if(!usingMic)ctx.sound?.('hit')
  }else{combo=0;hint(message)}
  state.idx++
  counter.textContent=tag+' '+state.idx+' / '+limit
 }
 function pulse(){
  if(!active||stopped()||clock-lastPulse<cooldown||state.idx>=limit)return
  if(mode===0){
   state.speed=Math.min(210,state.speed+171)
   hint('순풍을 타요!')
  }else if(mode===1){
   state.speed=-270
   hint('위로 둥실!')
  }else if(mode===2){
   const delta=clock-cheerAt(state.idx,state.offset),drift=Math.abs(delta)
   if(delta<-.83)return
   reward(drift<=.21?5:drift<=.38?3:0,200,120,drift<=.21?'완벽해요!':drift<=.38?'좋아요!':'조금 빨라요')
  }else if(clock-jump>=1.05){jump=clock;hint('점프!')}
  lastPulse=clock
 }
 function step(t){
  const dt=t-clock
  clock=t
  if(mode===0){
   const k=Math.exp(-dt)
   state.distance+=state.speed*(1-k)
   state.speed*=k
   while(state.idx<10&&state.distance>=170*(state.idx+1))reward(10,128,206,'부표 통과')
  }else if(mode===1){
   const k=Math.exp(-3.5*dt)
   const v=state.speed-32
   state.height+=32*dt+v*(1-k)/3.5
   state.speed=v*k+32
   if(state.height<62){state.height=62;state.speed=0}
   if(state.height>319){state.height=319;state.speed=32}
   while(state.idx<10&&t>=signAt(state.idx)){
    const delta=state.height-heights[state.idx],win=Math.abs(delta)<=46
    reward(win?10:0,113,state.height,win?'별 획득':delta>0?'조금 더 위로!':'조금 더 아래로!')
   }
  }else if(mode===2){
   while(state.idx<20&&t-cheerAt(state.idx,state.offset)>.38)
    reward(0,200,120,'다음 파동에 도전!')
  }else{
   state.height=jumpHeight(t-jump)
   while(state.idx<10&&t>=iceAt(state.idx)){
    const h=jumpHeight(iceAt(state.idx)-jump)
    reward(h>=96?10:h>=56?7:0,94,215-h,h>=96?'물고기까지!':h>=56?'빙하 통과':'다음에는 조금 일찍!')
   }
  }
  state.fx=state.fx.filter(f=>t-f.time<.68)
  if(usingMic){
   // Track the changing floor, with an independent attack and release gate
   // to prevent sustained classroom noise from becoming repeated actions.
   const value=sample(),delta=Math.min(dt,.1)
   const low=value<threshold*.68
   micLevel+=(clamp(value/threshold)-micLevel)*(1-Math.exp(-delta*(micLevel<value/threshold?60:12)))
   level.style.transform='scaleX('+micLevel+')'
   quietFor=low?quietFor+delta:0
   sustain=value>threshold*.68?sustain+delta:0
   if(low||sustain>1.2){
    const k=value<noiseFloor?3:sustain>1.2?1.4:.26
    noiseFloor+=(Math.min(value,.4)-noiseFloor)*(1-Math.exp(-delta*k))
    threshold=clamp(noiseFloor*2.2+.007,.014,.48)
   }
   if(quietFor>.046&&t-lastMic>.14)ready=true
   onset=value>=threshold?onset+delta:0
   if(ready&&(onset>.024||value>=threshold*1.8)){
    ready=false;lastMic=t;onset=0;pulse()
   }
  }
  const charged=clamp((t-lastPulse)/cooldown)
  tap.classList.toggle('v8Rest',charged<1)
  meter.style.transform='scaleX('+charged+')'
  const caption=charged<1&&mode===0?'바람 충전 중':action[mode]
  const timeText=Math.ceil(Math.max(0,seconds-t))+'초'
  if(tapLabel.textContent!==caption)tapLabel.textContent=caption
  if(remaining.textContent!==timeText)remaining.textContent=timeText
  remainingBar.style.transform='scaleX('+clamp(1-t/seconds)+')'
 }
 function tick(now){
  if(stopped())return
  const t=Math.max(clock,(now-start)/1000)
  step(t)
  paint(t,state)
  if(t>=seconds||(mode===0&&score===100&&t>=25)){
   ended=true;active=false;release()
   finish(score,tag+' '+hits+'개 성공 · '+score+'점')
  }else frame=requestAnimationFrame(tick)
 }
 function begin(){
  if(stopped()||active)return
  active=true
  tapLabel.textContent=action[mode]
  note.hidden=options.hidden=true;line.hidden=tap.hidden=false
  touchTag.hidden=usingMic
  off.hidden=level.parentElement.hidden=!usingMic
  hint(usingMic?'마이크와 터치 모두 가능':'화면을 눌러요!')
  if(mode===2){
   ctx.downbeat?.()
   const t=ctx.songTime?.()
   if(Number.isFinite(t))state.offset=Math.round(2*t)/2-t
  }
  start=performance.now()
  frame=requestAnimationFrame(tick)
 }
 function hideMic(){
  if(document.hidden&&(usingMic||ask.disabled))failure()
 }
 ask.onclick=openMic
 touch.onclick=()=>{release();begin()}
 off.onclick=()=>{release();hint('터치로 전환했어요')}
 for(const el of [canvas,tap])el.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false||e.button>0||!active)return
  e.preventDefault();pulse()
 },{signal})
 tap.addEventListener('click',e=>{if(e.detail===0)pulse()},{signal})
 window.addEventListener('keydown',e=>{
  if(e.code==='Space'&&active&&!e.repeat&&!document.querySelector('dialog[open]')&&!e.target.closest?.('button:not(.v8Pad)')){
   e.preventDefault();pulse()
  }
 },{signal})
 document.addEventListener('visibilitychange',hideMic,{signal})
 window.addEventListener('pagehide',()=>{if(usingMic||ask.disabled)failure()},{signal})
 signal.addEventListener('abort',()=>{ended=true;cancelAnimationFrame(frame);release()},{once:true})
 paint([0,0,.68,1.34][mode],state)
}

