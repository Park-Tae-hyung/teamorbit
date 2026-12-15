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
.v8{height:100%;display:grid;place-items:center;isolation:isolate;touch-action:manipulation;color:white;word-break:keep-all;overflow:auto;overscroll-behavior:contain;user-select:none;-webkit-user-select:none}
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
.v8 .v8Bright{color:#0b172b;background:var(--vc);border:none;box-shadow:inset 0 -3px #001c4a28}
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
  sky(t,false)
  for(let i=0;i<3;i++){
   const x=((875+i*273-d*.16)%875)-144
   island(x,168,.75+i*.12)
  }
  box(0,171,400,229,shade(171,400,'#42eccc','#00a9b7','#044f92'))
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
   poly('#ffac0c',[[x-2,y-61],[x+35,y-51],[x-2,y-39]])
   dot(x,y,18,'#ff8021');dot(x,y-3,16,'#ffd23d');dot(x-5,y-11,3,'#fff9b9')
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
  poly('#0a3c74',[[-53,-7],[55,-13],[31,12],[-38,12]])
  poly('#fef6f2',[[-53,-10],[55,-16],[44,-3],[-47,2]])
  poly('#ff5948',[[-46,2],[44,-3],[36,5],[-43,8]])
  box(-8,-112,4,101,'#163863')
  poly('#ff493b',[[-7,-115],[-33,-110+3*sin(t*5)],[-7,-102]])
  path(shade(-108,-20,'#ffffff','#ffecdd'),()=>{c.moveTo(-2,-106);c.bezierCurveTo(27+speed*18,-79,36,-39,50,-21);c.lineTo(-2,-17)})
  poly('#ff5846',[[0,-60],[30,-67],[36,-52],[0,-46]])
  poly('#ffad38',[[0,-39],[39,-45],[45,-32],[0,-27]])
  poly('#ffeb8e',[[-12,-93],[-12,-18],[-50,-16]])
  poly('#ff8048',[[-15,-44],[-35,-42],[-42,-28],[-15,-30]])
  c.restore()
  for(let i=0;i<14;i++){
   const p=(t*1.8+i*.31)%1
   dot(63-p*85,by+12-p*(1-p)*speed*(80+5*i),1+(1-p)*2,'#e9ffffbd')
  }
  const frac=clamp(d/1700)
  box(35,355,330,5,'#0a486e');box(35,355,330*frac,5,'#9effec')
  for(let i=0;i<=10;i++)dot(35+i*33,357.5,4,frac>=i/10?'#e3ffff':'#407996')
  poly('#fff',[[35+330*frac,350],[28+330*frac,340],[42+330*frac,340]])
 }

 function balloon(t,s){
  sky(t,true)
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
  const by=s.height
  c.setLineDash([5,9]);poly('#fff9be7a',[[127,by],[404,by]],1.7);c.setLineDash([])
  for(let i=s.idx;i<10;i++){
   const x=100+(signAt(i)-t)*99,y=heights[i]
   if(x>435)break
   glow(x,y,42,'#ffbe00');star(x,y,23,'#ab441b');star(x,y-2,22,'#fffbca');star(x,y-2,17,'#ffc118')
   star(x-4,y-8,5,'#fff',4)
  }
  c.save();c.translate(100,by);c.rotate(.03*sin(t*2)+Math.max(-.15,s.speed/1520))
  for(const sign of [-1,1])poly('#72344f',[[sign*26,7],[sign*12,42]],1.7)
  if(s.speed<0){
   oval(0,31,5,7+sin(t*30)*3,'#ff781a');oval(0,31,2,5,'#fff9c4');glow(0,30,16,'#ffcb4b')
  }
  for(let i=0;i<5;i++){
   const a=36-8*i
   path(i%2?'#fff4b6':'#ff4a70',()=>{
    c.moveTo(0,-55);c.bezierCurveTo(a*1.2,-55,a*1.44,-4,a*.26,21)
    c.lineTo(-a*.26,21);c.bezierCurveTo(-a*1.44,-4,-a*1.2,-55,0,-55)
   })
  }
  oval(-19,-35,5,7,'#ffffffaa')
  box(-11,19,22,6,'#872e63')
  oval(-5,37,3,8,'white');oval(5,37,3,8,'white');oval(0,46,11,10,'#fff8ec')
  dot(-4,45,1.3,'#562555');dot(4,45,1.3,'#562555');dot(0,47,1.1,'#ef766d')
  poly('#904925',[[-15,49],[15,49],[10,64],[-10,64]]);box(-16,48,32,5,'#ffb136')
  c.restore()
 }
 function stage(t,s){
  const gap=s.idx<20?cheerAt(s.idx,s.offset)-t:10,beat=.5+.5*cos((t-s.offset)*4*Math.PI)
  box(0,0,400,400,shade(0,400,'#070f32','#381680','#a32397','#110e30'))
  glow(200,180,190,'#fb348667')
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
  dot(0,0,55+beat*4,act?'#ef5360':'#522eb4')
  dot(0,0,55+beat*4,act?'#ffe49e':'#e69fff',3)
  if(!act){
   for(let i=0;i<7;i++){
    const bh=9+17*(cos(i*1.3+t*5)+1)*.5
    box(-28+i*9,-bh*.78,5,bh*1.56,'#ffffff')
   }
  }else label('HEY!',0,2,31)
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
  dot(296,73,24,'#e0ffff');glow(296,73,94,'#a1fffc')
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const x=((i*172+850-(6+j*10)*t+67*j)%860)-170, y=109+j*83+17*cos(i*3)
   poly(j?'#328fc7':'#469dd6',[[x-139,306],[x,y],[x+185,306]])
   poly(j?'#5cb4dd':'#67bbe5',[[x-145,306],[x,y],[x-26,306]])
   poly('#d3fcff',[[x-47,y+51],[x,y],[x+46,y+44],[x+3,y+23],[x-6,y+39],[x-14,y+22]])
  }
  box(0,293,400,109,shade(293,400,'#fafefb','#b3fbfb','#3098d6'))
  for(let i=0;i<20;i++){
   const x=((i*73+7600-t*210)%460)-56,y=318+i*69%82
   oval(x,y,18+i%4*6,2,'#ebffff99')
  }
  box(153,294,96,6,'#ffac27')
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
  oval(-13,-3,14,6,'#ffa329');oval(12,-3,14,6,'#ffbb35')
  oval(0,-32,27,34,'#111f49')
  oval(7,-27,18,23,'#eefcfd')
  poly('#ff5257',[[-15,-46],[-55,-56+4*sin(11*t)],[-49,-45],[-58,-39],[-17,-34]])
  dot(3,-58,28,'#142447');oval(12,-53,20,18,'#faffff')
  dot(8,-59,4,'#133658');dot(23,-59,3,'#133658');dot(9,-60,1.4,'#fff')
  oval(2,-49,4,3,'#ffb1b2')
  poly('#ff9625',[[14,-54],[36,-49],[14,-45]])
  oval(0,-37,28,6,'#ff5755')
  c.save();c.rotate((h?-.98:sin(11*t)*.34))
  oval(-20,-24,8,18,'#324675');c.restore()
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
   label('+'+fx.points,fx.x,fx.y-40*p,30,'#fff')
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
 root.innerHTML=`<style>${css}</style><section class="v8" style="--vc:${accents[mode]}"><div class="v8Box">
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
 const canvas=q('.v8 canvas'),c=canvas.getContext('2d',{alpha:false})
 c.scale(2,2)
 const paint=artwork(c,mode),note=q('.v8Note'),ask=q('.v8Ask'),touch=q('.v8Touch'),options=q('.v8Options'),line=q('.v8Line'),level=q('.v8Level i'),tap=q('.v8Pad'),meter=q('.v8Pad i'),off=q('.v8Off'),feedback=q('.v8Line strong')
 const touchTag=q('.v8Tag'),tapLabel=q('.v8Pad span')
 const scoreText=q('.v8Stats b'),counter=q('.v8Stats span'),remaining=q('.v8Stats span:last-child'),remainingBar=q('.v8Meter i')
 const state={distance:0,height:mode===1?225:0,speed:mode===1?32:0,idx:0,offset:0,fx:[]}
 let score=0,combo=0,hits=0,jump=-10,lastPulse=-10,clock=0,start=0,active=false,ended=false,frame=0,modeToken=0,queryTimer
 let stream=null,source=null,ac=null,levels=null,measure=null,ready=true,lastMic=0,threshold=.027,usingMic=false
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
    threshold=clamp(room*2.2+.007,.014,.42)
    begin()
   }
   requestAnimationFrame(calibrate)
  }catch{if(valid())failure()}
 }
 function reward(n,x,y,message='성공'){
  if(n>0){
   score=Math.min(100,score+n);hits++;combo++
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
   const value=sample()
   level.style.transform='scaleX('+clamp(value/threshold)+')'
   if(value<threshold*.64&&t-lastMic>.16)ready=true
   else if(value>threshold&&ready){
    ready=false;lastMic=t;pulse()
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

