import * as T from './assets/three.js'

// Distances are metres. p is progress along the field (-Z in Three).
const events={
  ice: ['아이스 컬링','스톤을 하우스 중앙에 붙이세요. 밀려난 스톤도 최종 위치로 채점해요.'],
  bowl:['텐핀 볼링','두 번 던져 열 개의 핀을 모두 쓰러뜨리세요.'],
  kick:['프리킥','공중에 떠 있는 표적의 위치를 예측해 골을 넣으세요.'],
  rush:['장애물 질주','세 코스를 옮겨 가며 벽을 피하고 빛나는 고리를 모으세요.'],
  hoop:['농구 슛','공이 림 위에서 아래로 통과하도록 힘과 방향을 조절하세요.'],
  puck:['흑백 셔플','검은 퍽을 밀어내고 흰 퍽을 높은 점수 칸에 남기세요.'],
  jump:['허들 스프린트','허들 앞의 민트색 도약 구역에 맞춰 점프하세요.'],
  retro:['레트로 볼링','중간 기둥을 피해 한 번에 다섯 핀을 쓰러뜨리세요.']
}
const all=['ice','bowl','kick','rush','hoop','puck','jump','retro']
const aim='경기장을 좌우로 밀어 방향을, 위아래로 밀어 힘을 조절해요. 아래 슬라이더도 사용할 수 있어요.'
const games=[
 [120,'아이스 컬링','스톤에 회전을 주고 얼음을 쓸어 중앙에 붙여요.','Snowflake',['ice'],[aim,'회전을 고르고 스톤을 밀어요. 이동 중 쓸기를 누르면 조금 더 멀리 나가요.','세 스톤이 모두 멈추면 중앙에 가까운 순서대로 50점, 30점, 20점까지 받아요.']],
 [83,'네온 러시','세 갈래 트랙에서 벽을 피해 빛의 고리를 모아요.','Zap',['rush'],['출발을 누르면 공이 자동으로 구릅니다.','화면의 세 코스 버튼이나 키보드 좌우 방향키로 코스를 바꿔요.','벽에 부딪히지 않고 고리를 모아요. 장애물 통과 6점과 고리 4점씩, 총 10구간입니다.']],
 [84,'흑백 셔플보드','상대의 검은 퍽을 밀어내고 점수 구역을 차지해요.','CircleDot',['puck'],[aim,'흰 퍽을 세 번 밀어 검은 퍽을 점수 구역 밖으로 보내세요.','흰 퍽 하나당 최대 30점에, 검은 퍽이 모두 구역 밖이면 10점을 더 받아요.']],
 [85,'허들 스프린트','점점 빨라지는 트랙에서 허들 열 개를 넘어요.','Footprints',['jump'],['출발을 누르면 공이 앞으로 달립니다.','민트색 구역에 들어왔을 때 점프 버튼이나 스페이스바를 눌러요.','허들을 무사히 하나 넘을 때마다 10점입니다.']],
 [90,'레트로 파이브 핀','기둥을 피해 공을 굴려 다섯 핀을 쓰러뜨려요.','Disc3',['retro'],[aim,'회전을 이용해 코스 중간의 기둥을 피하세요.','매번 핀이 새로 서요. 세 번 던져 쓰러뜨린 핀의 합계로 채점합니다.']],
 [100,'스트라이크 볼링','회전과 속도를 조절해 열 개의 핀을 노려요.','CircleDashed',['bowl'],[aim,'회전을 골라 공을 굴리고 두 번째 투구로 남은 핀을 정리해요.','핀 하나당 5점입니다. 두 프레임 동안 총 20개의 핀을 쓰러뜨려 보세요.']],
 [108,'프리킥 챔피언스','움직이는 골대 표적에 맞춰 세 번 슛을 날려요.','Goal',['kick'],[aim,'높은 표적일수록 힘을 높이세요. 공이 도착할 때의 위치를 예측해요.','골을 넣으면 50점, 표적에 가까울수록 최대 50점을 더 얻어요. 세 번의 평균이 최종 점수예요.']],
 [110,'코트의 스타','코트 세 지점에서 림을 향해 포물선을 그려요.','Trophy',['hoop'],[aim,'포물선이 림 위에서 떨어지도록 방향과 힘을 맞추고 던지세요.','매번 위치가 바뀝니다. 골은 100점, 아깝게 빗나가면 거리별 부분 점수를 받아 세 번의 평균을 내요.']],
 [45,'스포츠 릴레이','달리기와 볼링, 축구를 이어서 즐기는 팀 경기예요.','Flag',['rush','bowl','kick'],['첫 주자는 세 코스를 바꾸며 고리를 모으고 벽을 피해요.','두 번째 주자는 볼링 두 번, 마지막 주자는 프리킥 한 번에 도전해요.','경기장 드래그나 슬라이더로 방향과 힘을 조절해요. 세 종목의 평균이 최종 점수예요.']],
 [88,'트리플 메달','허들을 넘고 농구와 컬링에서 메달에 도전해요.','Medal',['jump','hoop','ice'],['허들 앞 민트색 구역에 맞춰 점프하세요.','농구 한 번, 컬링 한 번은 슬라이더로 방향과 힘을 조절해요.','종목마다 90점 이상은 금, 70점은 은, 50점은 동메달입니다. 세 경기의 평균으로 채점해요.']],
 [112,'셀렉트 컵','여덟 종목 중 팀에 딱 맞는 세 경기를 골라요.','ListChecks',[],['각자 잘하는 종목을 의논해 세 개를 차례로 선택하세요.','경기에 따라 코스를 바꾸거나 점프하거나, 방향과 힘을 조절해서 공을 던져요.','같은 종목은 한 번만 고를 수 있어요. 세 종목의 평균이 팀 점수가 됩니다.']]
].map(([id,title,desc,icon,series,rules])=>({id,title,desc,icon,series,rules,mins:series.length===1?2:4}))
export {games}
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),rnd=Math.random,avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length)
const tau=Math.PI*2, materials={white:'#f8fcff',cyan:'#65ffff',yellow:'#ffdf45',red:'#f23853',blue:'#2164d8'}
const W=9, start=-5,end=34, len=end-start, house=23, frame=3.4
const isRoll=k=>k==='ice'||k==='puck', pins=k=>k==='bowl'||k==='retro', runner=k=>k==='rush'||k==='jump'
const newCanvas=(w,h)=>{const c=document.createElement('canvas'); c.width=w;c.height=h;return c}
function circle(c,x,y,r,color) {c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function text(c,s,x,y,size,col='#fff') {c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='900 '+size+'px Arial,sans-serif';c.fillText(s,x,y)}
function gradient(c,y1,y2,...colors){let g=c.createLinearGradient(0,y1,0,y2);colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g}
// Event identity repeats on the stands, the in-lane lights and the team ribbon.
const arenas={
 ice:['POLAR DOME','#52dbff','#1c59ef','#132e73'],
 bowl:['STRIKE CLUB','#7dfaff','#ef3489','#15124b'],
 retro:['FIVE PIN PLAZA','#ffce61','#ff615e','#56135c'],
 kick:['CHAMPIONS PARK','#89ffc6','#27acff','#093749'],
 puck:['SHUFFLE HALL','#ffe37a','#eb605b','#35204d'],
 rush:['VOLT CIRCUIT','#2bffe1','#995fff','#192064'],
 jump:['HURDLE DASH','#99ffcc','#27eaff','#461a51'],
 hoop:['SKY COURT','#ffb653','#ff4535','#44134d']
}
function flood(c,x,y,r,color,opacity='.8'){
 const glow=c.createRadialGradient(x,y,0,x,y,r)
 glow.addColorStop(0,'#ffffff');glow.addColorStop(.09,color+'ce');glow.addColorStop(.34,color+'50');glow.addColorStop(1,color+'00')
 c.save();c.globalAlpha=+opacity;c.globalCompositeOperation='lighter';c.fillStyle=glow;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function graphicFloor(c,k,rect,ring){
 const [name,accent,trim,dark]=arenas[k]
 if(runner(k)){
  // A 4 metre tile, exactly the distance between resets of the scrolling plane.
  rect(-4.5,-5,9,39,'#101426')
  const clipY=4.001
  for(let p=-8;p<36;p+=4){
   for(let i=-1;i<=1;i++){
    const x=i*2,lit=i===0?'#323960':'#273054'
    const g=c.createLinearGradient(x-.99,0,x+.99,0)
    g.addColorStop(0,dark);g.addColorStop(.04,'#161d35');g.addColorStop(.5,lit);g.addColorStop(.96,'#161d35');g.addColorStop(1,dark)
    rect(x-.98,p,1.96,clipY,g)
    for(let d of [-1,1]){
     rect(x+d*.995-.011,p,.022,clipY,accent)
     rect(x+d*.91-.008,p+.25,.016,3.5,trim)
     for(let j=0;j<5;j++)rect(x+d*.83-.015,p+.63+j*.15,.03,.09,'#c3cbff89')
     for(let j=0;j<3;j++){
      c.strokeStyle=j===2?accent+'61':'#b8d1ff30';c.lineWidth=.044
      c.beginPath();c.moveTo(x,-p-2.05-j*.305);c.lineTo(x+d*.42,-p-1.65-j*.305);c.stroke()
     }
     rect(x+d*.965-.026,p+.61,.052,.74,'#f6ffff')
    }
   }
   for(let d of [-1,1]){
    rect(d*3.19-.037,p,.074,4,trim)
    for(let j=0;j<6;j++){
     c.save();c.translate(d*3.68,-p-.31-j*.63);c.transform(1,d*.32,0,1,0,0)
     c.fillStyle=j%2===0?'#5683dc':trim+'a0'
     c.fillRect(-.28,-.107,.56,.214);c.restore()
    }
   }
  }
 }else if(k==='hoop'){
  rect(-1.53,4.87,3.05,3.96,'#b3342a');ring(0,4.8,1.07,.041)
  for(let x of [-1.6,1.6])for(let n=0;n<4;n++)rect(x-.15,5.13+n*.61,.30,.055,'#ffdfba')
  text(c,'S K Y   C O U R T',0,-9.84,.52,'#ffeacd')
 }else if(k==='kick'){
  for(let i=0;i<7500;i++){
   let x=rnd()*9-4.5,y=rnd()*21
   c.fillStyle=i%2?'#9edf5b5b':'#10393a47';c.fillRect(x,-y,.013,.027+rnd()*.049)
  }
  for(let x of [-1,1]){
   rect(x*3.82-.04,10.4,.08,1.6,'#ffffff')
   rect(x*3.82-.4,10.4,.8,.05,'#ffffff')
  }
 }else if(pins(k)){
  for(let d of [-1,1]){
   rect(d*2.15-.17,-5,.34,39,'#0b1233')
   rect(d*2.4-.04,-5,.08,39,accent)
   rect(d*2.68-.024,-5,.048,39,trim)
   for(let j=0;j<21;j++)rect(d*2.51-.022,j,.044,.32,accent)
  }
  for(let j=0;j<4;j++)for(let i=0;i<=j;i++)ring((i-j/2)*.53,18+j*.51,.13,.022,'#814633')
 }else if(k==='puck'){
  for(let d of [-1,1]){
   rect(d*4.23-.04,-5,.08,34,'#351629')
   for(let i=0;i<28;i++)rect(d*4.04-.125,i,.25,.045,'#511d21')
  }
  rect(-4.5,.7,9,.08,'#8b422f')
  for(let x of [-2,0,2])ring(x,3.42,.22,.026,'#9e4e30')
 }else{
  for(let i=0;i<30;i++){
   c.save();c.translate((i%2===0?-1:1)*(2.2+rnd()*1.6),-rnd()*18);c.rotate(i*.61)
   c.strokeStyle='#ffffff7d';c.lineWidth=.023
   for(let j=0;j<6;j++){
    c.rotate(tau/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-.26);c.moveTo(-.071,-.21);c.lineTo(0,-.14);c.lineTo(.071,-.21);c.stroke()
   }
   c.restore()
  }
 }
 // Contact shadows along both lane walls.
 for(let d of [-1,1]){
  const g=c.createLinearGradient(d*4.5,0,d*4,0)
  g.addColorStop(0,'#06122a80');g.addColorStop(.22,'#06122a48');g.addColorStop(1,'#06122a00')
  rect(d===-1?-4.5:4,-5,.5,39,g)
 }
}
function football(c){
 // Resolve the 12 vertex and 20 face normals of an icosahedron at every texel.
 // Their supporting planes cut a spherical pentagon / hexagon pattern with no UV seam.
 const a=(1+Math.sqrt(5))/2,verts=[],faces=[]
 for(let x of [-1,1])for(let y of [-a,a]){
  for(const t of [[0,x,y],[y,0,x],[x,y,0]])verts.push(new T.Vector3(...t))
 }
 for(let i=0;i<12;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
  const A=verts[i],B=verts[j],C=verts[k]
  if(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))>2.01)continue
  const n=A.clone().add(B).add(C).normalize()
  faces.push(n.divideScalar(n.dot(A)))
 }
 const sides=[...verts.map(n=>n.clone().divideScalar(n.lengthSq()-2/3)),...faces]
 const img=c.createImageData(640,320),pix=img.data
 const X=[],Z=[]
 for(let i=0;i<640;i++){X.push(-Math.cos((i+.5)*tau/640));Z.push(Math.sin((i+.5)*tau/640))}
 for(let j=0;j<320;j++){
  const h=(j+.5)*Math.PI/320,r=Math.sin(h),y=Math.cos(h)
  for(let i=0;i<640;i++){
   const x=r*X[i],z=r*Z[i],n=(j*640+i)*4
   let hi=-1,lo=-1,face=0
   for(let q=0;q<sides.length;q++){
    const p=sides[q],value=p.x*x+p.y*y+p.z*z
    if(value>hi){lo=hi;hi=value;face=q}
    else if(value>lo)lo=value
   }
   const seam=hi-lo,shade=clamp(seam*185,.38,1)*(.87+hi*.2)
   const rgb=face<12?(seam<.015?[23,177,227]:[12,31,67]):seam<.004?[146,170,193]:[244,251,255]
   const grain=rnd()*17-8
   for(let ch=0;ch<3;ch++)pix[n+ch]=rgb[ch]*shade+grain
   pix[n+3]=255
  }
 }
 c.putImageData(img,0,0)
}
function ribbon(s,width=1024,height=112){
 const [name,accent,trim,dark]=arenas[s.k]
 const im=newCanvas(width,height),c=im.getContext('2d')
 c.fillStyle=gradient(c,0,height,dark,'#060a23','#060915');c.fillRect(0,0,width,height)
 c.save();c.transform(1,0,-.35,1,0,0)
 for(let i=0;i<50;i++){
  c.fillStyle=i%2?accent+'21':trim+'22';c.fillRect(i*24,0,9,height)
 }
 c.restore()
 for(let d of [-1,1])for(let i=0;i<4;i++){
  c.save();c.translate(d<0?0:width,height/2);c.scale(-d,1)
  c.fillStyle=i%2?accent:trim
  c.beginPath();c.moveTo(i*38,-31);c.lineTo(i*38+23,-31);c.lineTo(i*38+42,0);c.lineTo(i*38+23,31);c.lineTo(i*38,31);c.lineTo(i*38+19,0);c.fill()
  c.restore()
 }
 c.fillStyle=accent;c.fillRect(0,0,width,5)
 c.fillStyle=trim;c.fillRect(0,height-5,width,5)
 c.font='900 48px Pretendard, sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.fillStyle='#fff';c.fillText(s.team||'TEAM ORBIT',320,height*.52,263)
 c.fillStyle=accent;c.fillText(name,667,height*.52,335)
 for(let x of [42,width-42])flood(c,x,20,128,accent,.67)
 return im
}
function lineLights(accent,trim,dark){
 const im=newCanvas(512,256),c=im.getContext('2d')
 c.fillStyle=gradient(c,0,256,'#050c25',dark,'#0b1131');c.fillRect(0,0,512,256)
 for(let j=0;j<12;j++){
  c.fillStyle='#0b1432';c.fillRect(0,j*22,512,2)
  for(let i=0;i<37;i++){
   const bright=rnd(),x=i*14+8,y=j*21+9+rnd()*4
   const color=bright>.92?accent:bright>.80?trim:'#324571'
   circle(c,x,y,3.4,color);c.fillStyle=color;c.fillRect(x-5,y+3,10,8)
   if(bright>.97)flood(c,x,y,24,accent)
  }
 }
 return im
}
function surfaceStripe(c,kind){
 const [,accent,trim,dark]=arenas[kind]
 c.fillStyle=gradient(c,0,320,dark,'#141a43','#2b3270','#131936',dark);c.fillRect(0,0,640,320)
 for(let i=0;i<8;i++){
  const x=80*i
  c.fillStyle=accent;c.beginPath()
  c.moveTo(x,85);c.lineTo(x+15,85);c.lineTo(x+62,160);c.lineTo(x+15,235);c.lineTo(x,235);c.lineTo(x+45,160);c.fill()
  c.strokeStyle=trim;c.lineWidth=8;c.beginPath()
  c.moveTo(x+29,85);c.lineTo(x+77,160);c.lineTo(x+29,235);c.stroke()
 }
 for(let y of [43,68,72,248,252,277]){
  c.fillStyle=(y===43||y===277)?trim:accent;c.fillRect(0,y,640,4)
 }
}
function lampSprite(accent){
 const im=newCanvas(128,128),c=im.getContext('2d')
 flood(c,64,64,63,accent)
 c.save();c.translate(64,64);c.scale(1,.105);flood(c,0,0,63,'#ffffff');c.restore()
 return im
}
// Every trail sample is recorded at a fixed time, not at a fixed render frame.
function wake(s,dt){
 const b=s.ball
 s.wakeTime+=dt
 if(s.wakeTime<.014)return
 s.wakeTime%=.014
 for(let i=0;i<s.wake.length;i++)if(s.clock-s.wake[i].t>.26){s.wake.length=i;break}
 if(b.hide||s.phase!=='play')return
 if(isRoll(s.k)&&Math.hypot(b.vp,b.vx)<2)return
 s.wake.unshift({x:b.x,y:b.h+(isRoll(s.k)?.064:0),p:b.p,t:s.clock})
 if(s.wake.length>20)s.wake.length=20
}
function floor(k) {
  const detail=Math.min(innerWidth,innerHeight)<=540?72:88
  const im=newCanvas(W*detail,len*detail), c=im.getContext('2d'), {white,blue,red}=materials
  const wood=pins(k)||k==='hoop'||k==='puck'
  c.scale(im.width/W,im.height/len); c.translate(W/2,end)
  function rect(x,p,w,h,fill){c.fillStyle=fill;c.fillRect(x,-p-h,w,h)}
  function line(p,col=white,h=.055){rect(-W/2,p,W,h,col)}
  function ring(x,p,r,w,color=white){c.lineWidth=w;c.strokeStyle=color;c.beginPath();c.arc(x,-p,r,0,tau);c.stroke()}
  rect(-W/2,start,W,len,k==='ice'?'#ccdfec':k==='kick'?'#1a783f':wood?'#c68236':'#1e2c49')
  if(wood){
    for(let i=-4.5;i<4.5;i+=.18){
      for(let p=-7-rnd()*4;p<end;p+=3.6){
        rect(i,p,.176,3.597,'rgba(255,224,154,'+rnd()*.55+')')
        for(let j=0;j<90;j++)rect(i+rnd()*.17,p+rnd()*2,.01,1.5*rnd(),'rgba(120,44,4,'+rnd()*.14+')')
      }
    }
    if(pins(k)){
      for(let side of [-1,1]){
        rect(side===1?1.92:-4.5,start,2.58,len,'#0c1938')
        rect(side===1?2.28:-4.5,start,2.22,len,'#6f381a')
        rect(side===1?2.28:-2.35,start,.07,len,'#f0d797')
      }
      rect(-1.92,-.3,3.84,.08,'#643722')
      for(let j=-3;j<=3;j++){
        circle(c,j*.47,-2,.045,'#412318')
        c.fillStyle='#65311a'; c.beginPath(); c.moveTo(j*.47,-6.35+Math.abs(j)*.45);c.lineTo(j*.47+.085,-6+Math.abs(j)*.45);c.lineTo(j*.47-.085,-6+Math.abs(j)*.45); c.fill()
      }
    } else if(k==='puck'){
      line(18,'#b52137');line(21,'#b52137');line(24,'#b52137');line(27,'#b52137')
      for(let i=1;i<=3;i++){
        rect(-4.5,15+3*i,9,3,'rgba(238,62,28,'+i*.09+')')
        for(let s of [-1,1])text(c,i*10,s*3.3,-16.5-3*i,.9,'#73240a')
      }
      rect(-4.5,27.05,9,6.94,'#23325a')
    } else {
      rect(-1.6,4.8,3.2,4.1,'#c0432f');rect(-1.6,4.8,.055,4.1,white);rect(1.55,4.8,.055,4.1,white)
      ring(0,4.8,1.58,.056);ring(0,7,5.5,.056);line(8.9);rect(-1.6,4.8,3.2,.055,white)
      rect(-4.5,9,9,25,'#162953')
    }
  }else if(k==='ice'){
    for(let i=-3;i<=3;i++){
      c.fillStyle=gradient(c,-34,5,'#509fc937','#d8e9f16b','#a3d5ee48')
      c.fillRect(i*1.28-.56,-34,1.12,39)
      for(let j=-1;j<=5;j++){
        const g=c.createRadialGradient(i*1.23,-j*6,0,i*1.23,-j*6,1.08)
        g.addColorStop(0,'#fcffffb0');g.addColorStop(1,'#ffffff00')
        rect(i*1.23-1.1,6*j-1.1,2.2,2.2,g)
      }
    }
    for(let i=0;i<2600;i++){
      c.strokeStyle='rgba(255,255,255,'+rnd()*.64+')';c.lineWidth=rnd()*.018;c.beginPath()
      let x=rnd()*9-4.5,p=rnd()*39-34;c.moveTo(x,p);c.quadraticCurveTo(x+rnd()*.4,p+rnd()*1.3,x+rnd()*.7-.35,p+2.5*rnd());c.stroke()
    }
    line(2.1,red,.09);line(16.5,red,.14);line(26.15,'#45748d')
    circle(c,0,-house,3.14,blue);circle(c,0,-house,2.31,white);circle(c,0,-house,1.52,red);circle(c,0,-house,.64,white)
    line(house,'#345a6b',.029);rect(-.014,start,.028,len,'#345a6b')
    for(let i=0;i<25;i++){rect(-.14,i,.28,.03,'#3e759b')}
    for(let s of [-1,1]){
      c.save();c.translate(s*2.7,-9); c.rotate(-s*Math.PI/2)
      text(c,'TEAM ORBIT',0,0,.68,'#638baa');c.restore()
    }
  }else if(k==='kick'){
    for(let i=0;i<17;i+=2) line(i*2.4,'#206b3f',2.4)
    line(12);line(6.5);ring(0,6.5,1.6,.065);circle(c,0,0,.11,white)
    rect(-4,6.5,.05,5.5,white);rect(3.95,6.5,.05,5.5,white)
  }else{
    for(let j=0;j<16;j++)line(j*2,'#2e425d',1)
    for(let i=-3;i<=3;i+=2)rect(i-.025,start,.05,len,'#85f0ff')
    for(let i=0;i<32;i+=2){
      rect(-3.5,i,.46,1,'#f5f2ff');rect(3,i,.46,1,'#f5f2ff')
      rect(-3.5,i+1,.46,1,'#ff3863');rect(3,i+1,.46,1,'#ff3863')
    }
  }
  graphicFloor(c,k,rect,ring)
  c.setTransform(1,0,0,1,0,0)
  const bitmap=c.getImageData(0,0,im.width,im.height), a=bitmap.data
  for(let i=0;i<a.length;i+=4){
    const f=(rnd()-.5)*(k==='kick'?60:k==='ice'?15:20)
    a[i]+=f;a[i+1]+=f;a[i+2]+=f
  }
  c.putImageData(bitmap,0,0)
  return im
}
function auditorium(k){
  const [title,accent,trim,dark]=arenas[k]
  const im=newCanvas(3072,768), c=im.getContext('2d')
  c.fillStyle=gradient(c,0,768,'#010414','#080f23','#445376','#131c3b');c.fillRect(0,0,3072,768)
  for(let x=0;x<3072;x+=192){
    c.fillStyle='#283856';c.fillRect(x,0,4,710)
    for(let y=0;y<330;y+=45){
      c.fillStyle='#15213c'; c.fillRect(x,y,192,3)
      c.strokeStyle='#334571';c.beginPath();c.moveTo(x,y);c.lineTo(x+96,y+45);c.lineTo(x+192,y);c.stroke()
    }
  }
  for(let y of [358,530]){
    for(let j=0;j<15;j++){
      c.fillStyle='#141e38';c.fillRect(0,y+j*11,3072,9)
      for(let x=0;x<3072;x+=7){
        if(x%192>170||rnd()<.15)continue
        circle(c,x,y+j*11,2+rnd()*2,['#243558','#41557e','#121b32','#395386','#7d454e','#6d7c9a'][Math.floor(rnd()*6)])
        if(rnd()<.013)circle(c,x,y+j*11,1.5,'#f6fbff')
      }
    }
    for(let x=0;x<3072;x+=192){
      c.fillStyle=x%384?dark:'#0d182f';c.fillRect(x,y-32,192,32)
      text(c,x%384?title:'TEAM ORBIT',x+96,y-16,16,accent)
    }
    c.fillStyle='#74ecff';c.fillRect(0,y-33,3072,2)
  }
  for(let x=0;x<3072;x+=192){
    c.shadowBlur=27;c.shadowColor='#8cbeff';c.fillStyle='#efffff'
    for(let j=0;j<2;j++)for(let i=0;i<8;i++)c.fillRect(x+36+i*15,252+15*j,12,12)
    c.shadowBlur=0
    const halo=c.createRadialGradient(x+94,266,0,x+94,266,138)
    halo.addColorStop(0,'#c3e6ffad');halo.addColorStop(1,'#4997ff00')
    c.fillStyle=halo;c.fillRect(x-50,111,285,317)
  }
  for(let i=0;i<150;i++){
   const x=rnd()*3072,y=365+rnd()*290
   if(y<500||y>532)flood(c,x,y,rnd()*42+8,i%3?accent:trim,.78)
  }
  c.fillStyle='#111d38';c.fillRect(0,685,3072,83)
  return im
}
function surface(kind,color){
  const im=newCanvas(640,320), c=im.getContext('2d')
  c.fillStyle=color;c.fillRect(0,0,640,320)
  if(kind==='hoop'){
    for(let x=0;x<640;x+=4) for(let y=0;y<320;y+=4)circle(c,x,y,1,'#4b180460')
    c.strokeStyle='#31150f';c.lineWidth=6
    for(let i=0;i<4;i++){c.beginPath();c.moveTo(80+i*160,0);c.lineTo(80+i*160,320);c.stroke()}
    for(let i=-1;i<2;i++){
      c.beginPath();for(let x=0;x<=640;x++)c.lineTo(x,160+i*(86+35*Math.cos(x*tau/320)));c.stroke()
    }
  }else if(kind==='kick'){
    football(c)
  }else if(runner(kind)){
    surfaceStripe(c,kind)
  }else {
    for(let j=0;j<6;j++){
      c.beginPath();for(let i=0;i<=640;i++)c.lineTo(i,80+30*j+Math.sin(i*tau/640)*60+Math.cos(i*tau/320)*32)
      c.strokeStyle=['#001e99','#21c8fa','#1b79e4','#3425a0','#b997f4','#193ce8'][j];c.lineWidth=j===1?16:27;c.stroke()
    }
    if(kind==='bowl'){
      for(let i=0;i<2700;i++)circle(c,rnd()*640,rnd()*320,.16+rnd()*.7,'#abf7ff7c')
      for(let [x,y,r] of [[130,99,10],[170,99,10],[150,134,14]]){
        circle(c,x,y,r+2,'#ccf4ff');circle(c,x,y,r+1,'#290d9f');circle(c,x,y-2,r,'#050525')
      }
    }
  }
  return im
}
function granite(){
  const im=newCanvas(512,256),c=im.getContext('2d')
  c.fillStyle='#615855'; c.fillRect(0,0,512,256)
  for(let i=0;i<41000;i++)circle(c,rnd()*512,rnd()*256,rnd()*2.5,['#342d32','#a99e9b','#756a64','#f9ece4','#201e2a'][i%5])
  return im
}
// Ribbed roof panels, illuminated catwalks and skylights are also reflected in the lane.
function roof(){
  const im=newCanvas(1024,1024),c=im.getContext('2d')
  c.translate(512,512)
  const g=c.createRadialGradient(0,0,0,0,0,515)
  g.addColorStop(0,'#50668e');g.addColorStop(.29,'#23304e');g.addColorStop(1,'#090d20')
  c.fillStyle=g;c.fillRect(-512,-512,1024,1024)
  for(let i=0;i<48;i++){
    c.rotate(tau/48)
    c.fillStyle='#162540';c.fillRect(-4,55,8,493)
    c.fillStyle='#405174';c.fillRect(-3,55,2,493)
    c.fillStyle='#8db4e6';c.fillRect(-2,88,1,201)
    c.save();c.shadowColor='#74b5ff';c.shadowBlur=14;c.fillStyle='#e0fcff'
    if(i%2===0)for(let j=0;j<6;j++)c.fillRect(-3,160+j*16,6,12)
    for(let j=-1;j<=1;j++)c.fillRect(j*9-3,433,6,13)
    c.restore()
  }
  for(let r of [52,104,151,288,296,355,450,470]){
    c.lineWidth=6;c.strokeStyle='#111d32';c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
    c.lineWidth=2;c.strokeStyle=r===288?'#b0cfff':'#48678e';c.stroke()
  }
  return im
}
function microSurface(k){
  const im=newCanvas(256,256),c=im.getContext('2d')
  c.fillStyle='#838383';c.fillRect(0,0,256,256)
  const data=c.getImageData(0,0,256,256)
  for(let i=0;i<data.data.length;i+=4)data.data[i]=data.data[i+1]=data.data[i+2]=114+rnd()*28
  c.putImageData(data,0,0)
  for(let i=0;i<550;i++){
    let x=rnd()*256,y=rnd()*256
    c.strokeStyle='rgba(225,225,225,'+rnd()*.34+')';c.lineWidth=rnd()*1.45
    c.beginPath();c.moveTo(x,y)
    if(k==='ice')c.quadraticCurveTo(x-7,y+20,x+rnd()*36-8,y+20+rnd()*43)
    else c.lineTo(x+.08,y+rnd()*82)
    c.stroke()
  }
  return im
}
function atlas(){
  const im=newCanvas(512,256), c=im.getContext('2d')
  c.fillStyle=gradient(c,0,256,'#132644','#354666','#222535','#6b7183','#414550');c.fillRect(0,0,512,256)
  c.fillStyle='#fff'
  for(let i=0;i<8;i++)c.fillRect(i*64+9,53,48,30)
  c.fillRect(0,101,512,7)
  return im
}
function view(s,aspect){
  const narrow=clamp((1.5-aspect)*.85,0,1),m=s.ball
  let h=1.82+narrow*1.28,back=3.44+narrow*1.34,look=4.6,tx=m.x*.53,cx=m.x*.6,p=m.p
  if(s.phase==='ready'||s.phase==='idle'){p=0;tx=0;cx=0}
  else if(pins(s.k)){tx*=clamp(p/3,0,1);cx*=clamp(p/3,0,1)}
  if(runner(s.k)){h=3.26+narrow;back=4.36+narrow;look=4.42;tx=m.x*.18;cx=m.x*.68*narrow}
  if(s.k==='kick'||s.k==='hoop'){
    const hoops=s.k==='hoop'
    h=hoops?2.6:1.88;back=(hoops?3.6:4.5)+narrow*1.8;look=4;cx=0;tx=0;p=Math.min(p,hoops?3:6)
    return {h,p:p-back,look:p+look,cx,tx,ty:hoops?2.32+Math.max(0,m.h-1.33)*.58:1.1,fov:hoops?49:46+narrow*6}
  }
  if(!runner(s.k)){
    let t=clamp((p-10)/8,0,1)
    if(pins(s.k))t*=.62
    h+=5.3*t;back+=1.4*t;look-=t*3.6;cx*=1-t;tx*=1-t;p=Math.min(p,pins(s.k)?18:23.6)
  }
  return {h,p:p-back,look:p+look,cx,tx,ty:.06,fov:46+narrow*8}
}
function particles(s){
  if(s.phase!=='play')return []
  const out=[],b=s.ball
  if(s.k==='ice'&&!b.hide&&s.isSweeping){
    for(let i=0;i<28;i++){
      const f=(s.t*4.4+i*.2743)%1
      out.push([b.x+Math.sin((s.t-f/4.4)*32)*.42+Math.cos(i*17)*f*.46,.038+f*(1-f)*(.4+i%6*.15),b.p+.65-f*.58,.013*(1-f)+.006])
    }
  }
  if(runner(s.k)&&s.t-s.noticeAt<.43&&s.hitRing){
    const f=(s.t-s.noticeAt)/.43
    for(let i=0;i<26;i++){
      const theta=tau*i/26
      out.push([s.hitX+Math.cos(theta)*1.2*f,.7+Math.sin(theta)*f+1.3*f*(1-f),.23*Math.cos(theta),.045*(1-f)])
    }
  }
  return out
}
function world(renderer,s,stadium){
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(46,1,.06,154),textures=[], matCache=new Map()
  function tex(im){
    const t=new T.CanvasTexture(im);textures.push(t);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
  }
  // Glossy surfaces use a small, static lightbox instead of convolving an HDR map on every new game.
  const side=atlas(),ceilingMap=roof(),bottom=newCanvas(192,192)
  const bc=bottom.getContext('2d')
  bc.fillStyle=gradient(bc,0,192,'#0e1432','#7086a9','#161c3e')
  bc.fillRect(0,0,192,192)
  const cubeFaces=[side,side,ceilingMap,bottom,side,side].map(image=>{
    const panel=newCanvas(192,192);panel.getContext('2d').drawImage(image,0,0,192,192);return panel
  })
  const sky=new T.CubeTexture(cubeFaces)
  sky.colorSpace=T.SRGBColorSpace;sky.needsUpdate=true;textures.push(sky)
  const gloss=(color,rough,metal,map=null)=>new T.MeshPhongMaterial({color,map,envMap:sky,
   reflectivity:.04+metal*.32,combine:T.MixOperation,shininess:Math.round(8+(1-rough)*115),
   specular:new T.Color(0xffffff).multiplyScalar(.13+metal*.22)})
  scene.background=new T.Color('#071327')
  const mat=(color,roughness=.36,metalness=.15)=> {
    if(typeof color==='object')return color
    const key=color+roughness+':'+metalness
    if(!matCache.has(key))matCache.set(key,gloss(color,roughness,metalness))
    return matCache.get(key)
  }
  const shader=(color,props={})=>new T.MeshBasicMaterial({color,...props})
  function mesh(parent,geometry,m,x=0,y=0,p=0,shadow=true){
    const g=new T.Mesh(geometry,mat(m));g.position.set(x,y,-p);g.castShadow=shadow;g.receiveShadow=shadow;parent.add(g);return g
  }
  const box=(a,w,h,l,m,x,y,p,c)=>mesh(a,new T.BoxGeometry(w,h,l),m,x,y,p,c)
  const cyl=(a,r,h,m,x,y,p)=>mesh(a,new T.CylinderGeometry(r,r,h,48),m,x,y,p)
  const lathe=(a,points,m)=>mesh(a,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),52),m)
  const ring=(a,r,t,m,x,y,p)=>mesh(a,new T.TorusGeometry(r,t,12,52),m,x,y,p)
  const ambient=new T.HemisphereLight(0xe8f7ff,0x7488ad,1.45)
  scene.add(ambient)
  const key=new T.DirectionalLight(0xfff4e7,1.75)
  key.position.set(-4,13,5)
  key.castShadow=true;key.shadow.mapSize.set(768,768)
  Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:36});key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=-.0007;key.shadow.normalBias=.018;scene.add(key,key.target)
  const rim=new T.DirectionalLight(arenas[s.k][1],1.38);rim.position.set(2,5,-9);scene.add(rim)
  const wrap=tex(stadium);wrap.repeat.x=-1;wrap.offset.x=1
  mesh(scene,new T.CylinderGeometry(51,51,26,80,1,true),shader('#ffffff',{map:wrap,side:T.BackSide}),0,8.5,10,false)
  const ceiling=mesh(scene,new T.CircleGeometry(52,76),shader('#ffffff',{map:tex(ceilingMap),side:T.DoubleSide}),0,21.48,10,false)
  ceiling.rotation.x=Math.PI/2
  const floorTex=tex(s.field),bump=tex(microSurface(s.k))
  bump.colorSpace=T.NoColorSpace;bump.wrapS=T.RepeatWrapping;bump.wrapT=T.RepeatWrapping;bump.repeat.set(4,17)
  const ground=new T.MeshStandardMaterial({map:floorTex,bumpMap:bump,bumpScale:s.k==='kick'?.018:.004,metalness:s.k==='kick'?.02:.09,roughness:s.k==='kick'?.95:s.k==='ice'?.32:runner(s.k)?.73:.43,envMapIntensity:.46})
  const runway=mesh(scene,new T.PlaneGeometry(W,len),ground,0,0,(end+start)/2,false)
  runway.receiveShadow=true;runway.rotation.x=-Math.PI/2
  const base=box(scene,90,.24,90,'#172034',0,-.13,15,false)
  // A second clipped view is rendered only on glossy floors. Its smaller texture gives the reflection a soft edge.
  const reflective=!runner(s.k)&&s.k!=='kick'&&typeof renderer.setRenderTarget==='function'
  let mirror,reflection,glaze
  if(reflective){
    mirror=new T.PerspectiveCamera(46,1,.06,154)
    reflection=new T.WebGLRenderTarget(320,180,{depthBuffer:true,stencilBuffer:false})
    const glass=new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      uniforms:{
        reflected:{value:reflection.texture},detail:{value:bump},
        panel:{value:new T.Vector2(1,1)},strength:{value:s.k==='ice'?.24:s.k==='hoop'?.11:.19}
      },
      vertexShader:`
        varying vec2 grain;
        varying float edge;
        void main(){
          grain=uv*vec2(4.,17.);
          vec4 world=modelMatrix*vec4(position,1.);
          vec3 eye=normalize(cameraPosition-world.xyz);
          edge=pow(1.-abs(eye.y),2.);
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,
      fragmentShader:`
        varying vec2 grain;
        varying float edge;
        uniform sampler2D reflected;
        uniform sampler2D detail;
        uniform vec2 panel;
        uniform float strength;
        void main(){
          vec2 a=gl_FragCoord.xy/panel;
          vec2 uvR=vec2(a.x,1.-a.y);
          float noiseTap=texture2D(detail,grain).r-.5;
          vec2 distort=vec2(.001,.008)*noiseTap;
          vec2 stepR=vec2(.0,.0025)+abs(distort);
          vec3 color=texture2D(reflected,uvR+distort).rgb*.52;
          color+=texture2D(reflected,uvR+distort+stepR).rgb*.24;
          color+=texture2D(reflected,uvR+distort-stepR).rgb*.24;
          gl_FragColor=vec4(color,strength*(.56+edge*.57));
          #include <colorspace_fragment>
        }`
    })
    glaze=mesh(scene,new T.PlaneGeometry(W,len),glass,0,.002,(end+start)/2,false);glaze.rotation.x=-Math.PI/2
    glaze.renderOrder=-1
  }
  // Tiers, distant spectators, floodlights and lower LED advertising.
  const [,accent,trim,dark]=arenas[s.k]
  const haloMap=tex(lampSprite(accent)),roomMap=tex(lineLights(accent,trim,dark))
  roomMap.wrapS=T.RepeatWrapping;roomMap.repeat.set(12,1)
  const faces=shader('#fff',{map:roomMap,side:T.DoubleSide})
  const railText=tex(ribbon(s));railText.wrapS=T.RepeatWrapping
  const rails=shader('#ffffff',{map:railText,side:T.DoubleSide})
  const luminous=shader(accent),neon=shader(trim)
  const fx=shader('#ffffff',{map:haloMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
  const beam=new T.PlaneGeometry(1,1)
  const lamps=new T.InstancedMesh(beam,fx,32)
  const matLamp=new T.Matrix4()
  let count=0
  const lamp=(x,y,p,d)=>lamps.setMatrixAt(count++,matLamp.makeScale(d,d,1).setPosition(x,y,-p))
  for(let side of [-1,1]){
   const x=side*8.14
   mesh(scene,new T.PlaneGeometry(54,4.1),faces,x,1.81,16,false).rotation.y=-side*Math.PI/2
   box(scene,.13,.15,54,neon,x,3.89,16,false)
   for(let j=0;j<5;j++)lamp(side*7.85,3.93,7+j*7,2.7)
  }
  mesh(scene,new T.PlaneGeometry(24,3.6),faces,0,1.7,35.4,false)
  mesh(scene,new T.PlaneGeometry(14,1.5),rails,0,4.25,35.28,false)
  box(scene,20,.08,.12,luminous,0,3.46,35.3,false)
  for(let i=-3;i<=3;i++)lamp(i*3.26,3.35,35.05,2)
  if(s.k==='kick'||s.k==='hoop'){
   const p=s.k==='kick'?17.8:14.8
   mesh(scene,new T.PlaneGeometry(10,.94),rails,0,.72,p,false)
   for(let x of [-4.45,4.45]){
    box(scene,.18,4,.2,neon,x,2,p+.1,false)
    lamp(x,4.12,p,3.7)
   }
  }
  if(runner(s.k)){
   // Optical flow past the lane, drawn as one hardware-instanced batch.
   for(let side of [-1,1])for(let j=0;j<4;j++)lamp(side*4.4,.95,1+j*7,1.66)
  }
  lamps.count=count;lamps.frustumCulled=false;scene.add(lamps)
  const trailMap=haloMap
  const trail=new T.InstancedMesh(beam,shader(accent,{map:trailMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),20)
  trail.frustumCulled=false;scene.add(trail)
  const stages=tex(railText.image)
  stages.wrapS=T.RepeatWrapping;stages.repeat.set(5,1)
  const ad=shader('#ffffff',{map:stages,side:T.DoubleSide})
  const edge=luminous

  for(let sign of [-1,1]){
    const x=sign*(W/2+.1)
    box(scene,.18,.85,39,'#163172',x,.425,14.5,false)
    mesh(scene,new T.PlaneGeometry(39,.66),ad,x-sign*.1,.45,14.5,false).rotation.y=-sign*Math.PI/2
    box(scene,.19,.07,39,edge,x,.92,14.5,false)
    box(scene,.2,.1,39,neon,x,.05,14.5,false)
    if(pins(s.k)){
      box(scene,.42,.11,len,'#203155',sign*2.11,.052,14.5,false)
      box(scene,.042,.075,len,shader(s.k==='retro'?'#ffae43':'#32eaff'),sign*2.35,.069,14.5,false)
    }else if(s.k==='ice'){
      box(scene,.024,1.6,38,new T.MeshStandardMaterial({color:'#add4e7',transparent:true,opacity:.12,roughness:.21}),x,1.77,14.5,false)
      for(let i=-4;i<=34;i+=4)box(scene,.048,1.62,.07,'#7b9ab7',x,1.77,i,false)
    }else if(runner(s.k)){
      for(let i=1;i<=30;i+=5)box(scene,.12,.2,1.9,shader(s.k==='rush'?'#00ffec':'#ff3869'),x-sign*.135,.46,i,false)
    }
  }
  box(scene,9,1,.2,'#273455',0,.5,34,false)
  if(pins(s.k)){
    box(scene,9,3.1,.25,'#111833',0,1.52,23,false)
    box(scene,9,.12,.16,shader('#ff3695'),0,2.6,22.8,false)
    box(scene,9,.065,.16,edge,0,1.4,22.8,false)
    const sign=newCanvas(768,104),co=sign.getContext('2d')
    text(co,s.k==='retro'?'F I V E   P I N S':'O R B I T   B O W L',384,52,64,s.k==='retro'?'#ffbd63':'#f4f8ff')
    mesh(scene,new T.PlaneGeometry(6,.8),shader('#ffffff',{map:tex(sign),transparent:true}),0,2,22.76,false)
  }
  let goalNet,hoopNet
  if(s.k==='kick'){
    const netTex=newCanvas(64,64),nc=netTex.getContext('2d')
    nc.strokeStyle='#f2f5ff';nc.lineWidth=3
    nc.beginPath();nc.moveTo(0,0);nc.lineTo(64,64);nc.moveTo(0,64);nc.lineTo(64,0);nc.stroke()
    const net=(width,height)=>{
      const t=tex(netTex);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(width,height)
      return shader('#fbfdff',{map:t,transparent:true,opacity:.78,side:T.DoubleSide,depthWrite:false})
    }
    goalNet=mesh(scene,new T.PlaneGeometry(6.8,3,34,15),net(22,10),0,1.5,13.55,false)
    goalNet.userData.rest=goalNet.geometry.attributes.position.array.slice()
    for(let x of [-frame,frame]){
      cyl(scene,.078,3,'#ffffff',x,1.5,12)
      mesh(scene,new T.PlaneGeometry(1.55,3,8,19),net(5,10),x,1.5,12.775,false).rotation.y=Math.PI/2
    }
    mesh(scene,new T.PlaneGeometry(6.8,1.55,46,8),net(22,5),0,3,12.775,false).rotation.x=Math.PI/2
    cyl(scene,.078,6.94,'#ffffff',0,3,12).rotation.z=Math.PI/2
  }
  if(s.k==='hoop'){
    const x=s.tx,metal=mat('#223149',.2,.56),r=mat('#fa4214',.23,.2)
    box(scene,.22,3.56,.22,metal,x,1.78,8.65)
    box(scene,.18,.18,1.2,metal,x,3.55,8.13)
    box(scene,2.12,1.35,.055,new T.MeshStandardMaterial({color:'#8dd6fd',transparent:true,opacity:.25}),x,3.51,7.59)
    for(let [w,h,y,color] of [[2.12,1.35,3.51,materials.white],[.8,.63,3.36,'#ef531a']]){
      for(let d of [-1,1]){
        box(scene,w,.055,.055,color,x,y+d*h/2,7.53)
        box(scene,.055,h,.055,color,x+d*w/2,y,7.53)
      }
    }
    box(scene,.2,.09,.23,r,x,3.05,7.45)
    ring(scene,.36,.031,r,x,3.05,7).rotation.x=Math.PI/2
    hoopNet=mesh(scene,new T.CylinderGeometry(.36,.24,.57,16,4,true),shader('#ffffff',{wireframe:true,side:T.DoubleSide}),x,2.75,7,false)
  }
  const blob=newCanvas(64,64),b=blob.getContext('2d'),g=b.createRadialGradient(32,32,1,32,32,32)
  g.addColorStop(0,'#0e183c99'); g.addColorStop(1,'#00000000');b.fillStyle=g;b.fillRect(0,0,64,64)
  const shadow=shader('#ffffff',{map:tex(blob),transparent:true,depthWrite:false})
  const polished=mat('#eeeef7',.21,.07),steel=mat('#c6d4e8',.16,.82)
  const rock=s.k==='ice'?gloss('#ffffff',.25,.33,tex(granite())):null
  const ballTex=pins(s.k)||['hoop','kick','jump','rush'].includes(s.k)?tex(surface(pins(s.k)?'bowl':s.k,s.k==='hoop'?'#ff681c':'#6423f4')):null
  const objects=new Map()
  const brush=new T.Group()
  if(s.k==='ice'){
    const steelBlue=mat('#2466b7',.27,.58)
    box(brush,.52,.05,.155,'#f1b12e',0,.033,0)
    box(brush,.53,.055,.159,steelBlue,0,.08,0)
    cyl(brush,.036,.92,steelBlue,-.28,.39,0).rotation.z=.72
    cyl(brush,.042,.21,'#101734',-.55,.7,0).rotation.z=.72
    scene.add(brush)
  }
  const motes=new T.InstancedMesh(new T.SphereGeometry(1,6,5),shader(s.k==='rush'?'#fbf590':'#e7fcff',{transparent:true,opacity:.83,depthWrite:false}),42)
  motes.frustumCulled=false;scene.add(motes)
  function model(d) {
    const a=new T.Group(),k=d.kind,r=d.r
    scene.add(a)
    if(k==='ice'){
      lathe(a,[[.02,.002],[.27,.002],[.32,.03],[.364,.088],[.37,.185],[.348,.228],[.305,.257],[.236,.267],[0,.268]],rock)
      cyl(a,.372,.046,mat('#d7cbc4',.74,.05),0,.136,0)
      lathe(a,[[.26,.258],[.243,.285],[.165,.311],[.11,.323],[.075,.367],[.072,.46],[.042,.49],[0,.49]],mat(d.color,.17,.07))
      cyl(a,.055,.36,d.color,.115,.461,0).rotation.z=Math.PI/2
      for(let x of [-.061,.29])mesh(a,new T.SphereGeometry(.055,24,14),d.color,x,.461,0)
      cyl(a,.052,.016,steel,-.006,.52,0)
    }else if(k==='puck'){
      cyl(a,.37,.15,steel,0,.08,0)
      cyl(a,.38,.086,d.color,0,.135,0)
      cyl(a,.34,.021,d.color,0,.184,0)
      ring(a,.265,.021,steel,0,.199,0).rotation.x=Math.PI/2
    }else if(k==='pin'){
      lathe(a,[[0,0],[.105,0],[.16,.17],[.175,.245],[.157,.325],[.08,.516],[.066,.604],[.074,.666],[.098,.75],[.09,.8],[.068,.84],[0,.86]],polished)
      for(let h of [.545,.62])cyl(a,h<.6?.082:.072,.036,'#ed252d',0,h,0)
    }else if(k==='post'){
      cyl(a,d.r,1.4,'#162f60',0,.7,0)
      for(let h of [.25,.84,1.28])cyl(a,d.r+.009,.09,shader('#ff6579'),0,h,0)
    }else if(k==='target'){
      ring(a,.58,.066,shader('#ffe250'),0,0,0)
      ring(a,.32,.036,shader('#f5fcff'),0,0,0)
      mesh(a,new T.CircleGeometry(.575,40),shader('#ff5534',{transparent:true,opacity:.46}))
      mesh(a,new T.CircleGeometry(.13,24),shader('#fff8a0'),0,0,-.01)
    }else if(k==='wall'||k==='hurdle'){
      const w=k==='wall'?1.83:3.35,h=k==='wall'?1.46:.78
      box(a,w,.26,.28,'#ff1749',0,h-.13,0)
      for(let i=-3;i<=3;i++)box(a,w/13,.25,.288,polished,i*w/7,h-.13,0)
      for(let sign of [-1,1])box(a,.1,h,.23,steel,sign*(w/2-.07),h/2,0)
      if(k==='wall'){box(a,w-.17,h-.32,.25,'#7a0e36',0,h/2-.12,0);for(let sign of [-1,1])box(a,.097,.79,.28,shader('#ff95a2'),0,.58,0).rotation.z=sign*.8}
      else box(a,2.44,.009,2.8,shader('#19ced7',{transparent:true,opacity:.66}),0,.005,-3)
    }else if(k==='star'){
      ring(a,.405,.114,mat('#ffc000',.23,.55),0,.7,0)
      ring(a,.469,.024,shader('#fff89a'),0,.7,-.062)
    }else{
      mesh(a,new T.SphereGeometry(r,48,32),gloss('#ffffff',pins(s.k)?.17:.46,pins(s.k)?.37:.09,ballTex))
    }
    let sh=mesh(scene,new T.PlaneGeometry(r*3.1,r*3.1),shadow,0,.013,0,false)
    sh.rotation.x=-Math.PI/2
    const v={a,sh};objects.set(d,v);return v
  }
  const dots=new T.InstancedMesh(new T.SphereGeometry(.044,9,6),shader(s.k==='ice'?'#1945b9':s.k==='kick'?'#fffadc':'#44f7ff'),32)
  dots.frustumCulled=false;scene.add(dots)
  let ident=new T.Matrix4()
  return {
    draw(w,h){
      const v=view(s,w/h);cam.aspect=w/h;cam.fov=v.fov;cam.updateProjectionMatrix()
      if(runner(s.k)){
       stages.offset.x=(s.progress*5/39)%1
       for(let i=0;i<8;i++){
        const side=i<4?-1:1,p=(i%4)*7+5-(s.progress%7)
        lamps.setMatrixAt(count-8+i,matLamp.makeScale(1.9,1.9,1).setPosition(side*4.37,.92,-p))
       }
       lamps.instanceMatrix.needsUpdate=true
      }
      trail.count=0
      if(s.phase==='play')for(const sample of s.wake){
        const f=clamp(1-(s.clock-sample.t)/.26,0,1)
        if(f<=0)continue
        const diameter=3.7*s.ball.r*f
        trail.setMatrixAt(trail.count++,matLamp.makeScale(diameter,diameter,1).setPosition(sample.x,sample.y,-sample.p))
      }
      trail.instanceMatrix.needsUpdate=true
      cam.position.set(v.cx,v.h,-v.p);cam.lookAt(v.tx,v.ty,-v.look)
      key.position.z=4-s.ball.p; key.target.position.z=-s.ball.p
      if(runner(s.k))runway.position.z=-(end+start)/2+(s.progress%4)
      for(const d of s.objects){
        if(!objects.has(d)&&(d.hide||d.p-s.ball.p>=31))continue
        const {a,sh}=objects.get(d)||model(d)
        a.visible=!d.hide && d.p-s.ball.p<31&&d.p-s.ball.p>-12
        sh.visible=a.visible&&d.kind!=='target'
        a.position.set(d.x,d.h,-d.p)
        a.rotation.set(d.pitch||0,d.yaw||0,d.roll||0)
        sh.position.set(d.x,.013,-d.p)
      }
      brush.visible=s.k==='ice'&&s.isSweeping&&s.phase==='play'
      if(brush.visible)brush.position.set(s.ball.x+.43*Math.sin(s.t*32),0,-s.ball.p-.64)
      if(goalNet){
        const pos=goalNet.geometry.attributes.position,rest=goalNet.userData.rest
        const t=s.t-s.contact-.17
        const spring=s.made&&t>=0?.66*Math.sin(t*17)*Math.exp(-t*7.5):0
        if(spring!==0||goalNet.userData.displaced){
          for(let j=0;j<pos.count;j++){
            const x=rest[j*3],y=rest[j*3+1]
            const dist=(x-s.ball.x)**2+(y+1.5-s.ball.h)**2
            pos.setZ(j,-spring*Math.exp(-dist*1.85))
          }
          pos.needsUpdate=true;goalNet.userData.displaced=!!spring
        }
      }
      if(hoopNet){
        const dt=s.t-s.contact
        const motion=s.made&&dt>=0?Math.sin(dt*18)*Math.exp(-dt*5):0
        hoopNet.scale.set(1+.15*motion,1+.38*motion,1+.15*motion)
        hoopNet.position.y=2.75-.11*motion
        hoopNet.rotation.x=motion*.21
      }
      const sparks=particles(s);motes.count=sparks.length
      sparks.forEach(([x,y,p,r],i)=>{ident.makeScale(r,r,r).setPosition(x,y,-p);motes.setMatrixAt(i,ident)})
      motes.instanceMatrix.needsUpdate=true
      dots.count=s.path.length
      s.path.forEach(([x,y,p],i)=>{ident.makeTranslation(x,y,-p);dots.setMatrixAt(i,ident)})
      dots.instanceMatrix.needsUpdate=true
      if(reflection){
        const prior=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate
        const scale=Math.min(.44,544/w,342/h)
        reflection.setSize(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)))
        glaze.material.uniforms.panel.value.set(w,h)
        mirror.aspect=cam.aspect;mirror.fov=v.fov;mirror.updateProjectionMatrix()
        mirror.position.set(v.cx,-v.h,-v.p);mirror.lookAt(v.tx,-v.ty,-v.look)
        base.visible=runway.visible=glaze.visible=dots.visible=false
        renderer.shadowMap.autoUpdate=false
        try{
          renderer.setRenderTarget(reflection)
          renderer.render(scene,mirror)
        }finally{
          renderer.setRenderTarget(prior)
          renderer.shadowMap.autoUpdate=auto
          base.visible=runway.visible=glaze.visible=dots.visible=true
        }
      }
      renderer.render(scene,cam)
    },
    dispose(){
      const mats=new Set()
      scene.traverse(x=>{x.geometry?.dispose();if(x.material)mats.add(x.material)})
      reflection?.dispose();motes.dispose();dots.dispose();lamps.dispose();trail.dispose();mats.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());key.shadow.dispose()
    }
  }
}
// Same simulation and camera in the 2D renderer for devices without WebGL2.
// The software renderer samples a rotating, lit sphere from the same procedural albedo used by WebGL.
function litSphere(tex,polished){
  const N=152, image=newCanvas(N,N), ctx=image.getContext('2d')
  const color=tex.getContext('2d').getImageData(0,0,tex.width,tex.height).data
  const pixels=ctx.getImageData(0,0,N,N), a=pixels.data
  const normals=[]
  for(let i=0;i<N*N;i++){
    const x=((i%N)+.5)*2/N-1,y=1-(Math.floor(i/N)+.5)*2/N,z2=1-x*x-y*y
    if(z2<=0)continue
    const z=Math.sqrt(z2),light=clamp(-x*.43+y*.69+z*.58,0,1)
    const v=clamp(-x*.25+y*.405+z*.879,0,1),r=clamp(x*.63+y*.57+z*.53,0,1)
    const gloss=(polished?225:68)*Math.pow(v,polished?108:34)+(polished?110:26)*Math.pow(r,73)
    const edge=Math.pow(1-z,1.8)
    normals.push([i*4,x,y,z,.32+.84*light,gloss,edge])
    a[i*4+3]=Math.round(255*clamp(z2*46,0,1))
  }
  let last
  return (pitch=0,roll=0)=>{
    if(last===pitch+roll)return image
    last=pitch+roll
    const ca=Math.cos(pitch),sa=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll)
    for(let j=0;j<normals.length;j++){
      const [i,x,y,z,l,g,e]=normals[j],yy=y*ca+z*sa,zz=z*ca-y*sa
      const u=Math.floor((.5+Math.atan2(x*cr+yy*sr,zz)/tau)*tex.width)%tex.width
      const v=clamp(Math.floor((.5-Math.asin(clamp(yy*cr-x*sr,-1,1))/Math.PI)*tex.height),0,tex.height-1)
      const t=4*(u+tex.width*v)
      a[i]=color[t]*l+g+45*e
      a[i+1]=color[t+1]*l+g+106*e
      a[i+2]=color[t+2]*(l+.03)+g+149*e
    }
    ctx.putImageData(pixels,0,0)
    return image
  }
}
function software(canvas,s,stadium){
  const c=canvas.getContext('2d'),k=s.k
  const stoneSurface=k==='ice'?granite():null,cap=roof()
  const sprite=!isRoll(k)?litSphere(surface(pins(k)?'bowl':k,k==='hoop'?'#ef6c20':'#562fe5'),pins(k)):null
  function drawRock(a){
    c.save()
    c.beginPath();c.moveTo(-.37,-.172)
    c.bezierCurveTo(-.37,-.39,.37,-.39,.37,-.172)
    c.bezierCurveTo(.382,.05,.265,.027,0,.054)
    c.bezierCurveTo(-.27,.027,-.382,.05,-.37,-.172)
    c.closePath();c.clip();c.drawImage(stoneSurface,-.4,-.353,.8,.433)
    c.fillStyle=gradient(c,-.34,.064,'#fff8ff55','#b1bfea18','#16143158','#0c0a1acf');c.fillRect(-.4,-.36,.8,.5)
    let sheen=c.createLinearGradient(-.37,0,.37,0)
    ;['#111422d9','#f0faff66','#afc5e233','#01091630','#191d3d55','#c8e4ff88','#54629466'].forEach((v,i)=>sheen.addColorStop(i/6,v))
    c.fillStyle=sheen;c.fillRect(-.4,-.36,.8,.5)
    c.beginPath();c.moveTo(-.38,-.171);c.bezierCurveTo(-.38,-.02,.38,-.02,.38,-.171)
    c.moveTo(.38,-.147);c.bezierCurveTo(.38,-.006,-.38,-.006,-.38,-.147)
    c.strokeStyle='#ddd8d5b5';c.lineWidth=.037;c.stroke()
    c.restore()
    const bowl=(y,w,h,color)=>{c.beginPath();c.ellipse(0,y,w,h,0,0,tau);c.fillStyle=color;c.fill()}
    bowl(-.253,.279,.105,'#251325')
    bowl(-.264,.275,.105,gradient(c,-.36,-.16,'#ff9d91',a.color,'#8c041d'))
    bowl(-.276,.236,.075,gradient(c,-.35,-.206,'#b80926','#d80b2f','#ff4756'))
    bowl(-.289,.114,.048,'#970420')
    const h=c.createLinearGradient(-.085,0,.085,0)
    ;['#e2303b','#fff2c3','#fc4a53','#ce0a16','#730512'].forEach((v,i)=>h.addColorStop(i/4,v))
    c.fillStyle=h;c.beginPath();c.moveTo(-.069,-.44);c.lineTo(.064,-.44);c.lineTo(.075,-.28);c.quadraticCurveTo(0,-.237,-.075,-.28);c.fill()
    let handle=gradient(c,-.505,-.39,'#ff7379','#ffc5bf','#ff2c33','#dd0018','#73071c')
    c.beginPath();c.moveTo(-.049,-.443);c.lineTo(.245*Math.cos(a.yaw),-.443+.065*Math.sin(a.yaw));c.lineWidth=.108;c.lineCap='round';c.strokeStyle=handle;c.stroke()
    bowl(-.492,.045,.014,'#a5b7c9');bowl(-.498,.04,.011,'#f1f4fa')
  }
  function draw(w,h){
    const v=view(s,w/h),f=h/(2*Math.tan(v.fov*Math.PI/360)),pitch=Math.atan2(v.h-v.ty,v.look-v.p),co=Math.cos(pitch),si=Math.sin(pitch)
    function project(x,y,p){
      let z=co*(p-v.p)+si*(v.h-y),scale=f/Math.max(z,.1)
      return [w/2+(x-v.cx-(v.tx-v.cx)*(p-v.p)/(v.look-v.p))*scale,h/2+((v.h-y)*co-(p-v.p)*si)*scale,scale]
    }
    function panel(x,y,p,W,H,color){
      const [a,b,z]=project(x,y,p);c.fillStyle=color;c.fillRect(a-z*W/2,b-z*H/2,z*W,z*H)
    }
    function line(x,y,l,t,color,width){
      c.beginPath();c.moveTo(x,y);c.lineTo(l,t);c.strokeStyle=color;c.lineWidth=width;c.stroke()
    }
    const horizon=h/2-f*Math.tan(pitch)
    c.fillStyle='#081329';c.fillRect(0,0,w,h)
    if(horizon>.306*h)c.drawImage(cap,0,0,1024,567,0,0,w,horizon-h*.306+2)
    c.drawImage(stadium,0,25,1440,743,0,horizon-h*.306,w,h*.445)
    const lo=Math.max(0,Math.floor(project(0,0,v.p+39)[1]))
    const sy=s.field.height/len
    for(let t=lo;t<h;t+=2){
      const a=(t-h/2)/f, d=v.h*(co-a*si)/(si+a*co), p=d+v.p
      if(p<start)break
      const row=runner(k)?((end-p-s.progress)%32+32)%32:end-p
      const [x,,z]=project(0,0,p)
      const dh=Math.min(Math.max(1,sy*v.h*2/(f*(si+a*co)**2)),100)
      c.drawImage(s.field,0,clamp(row*sy,0,s.field.height-1),s.field.width,dh,x-W*z/2,t,W*z,2.2)
    }
    const haze=gradient(c,lo,h,'#9fcad744','#eafcff00','#0209182d')
    c.fillStyle=haze;c.fillRect(0,lo,w,h-lo)
    for(let sig of [-1,1]){
      const [a,b]=project(sig*W/2,0,v.p+39),[l,t]=project(sig*W/2,0,v.p+1)
      const [d,e]=project(sig*W/2,.86,v.p+39),[g,j]=project(sig*W/2,.86,v.p+1)
      c.fillStyle='#b9cae1';c.beginPath(); c.moveTo(a,b);c.lineTo(l,t);c.lineTo(g,j);c.lineTo(d,e);c.fill()
      line(a,b,l,t,'#e3ac3d',4);line(d,e,g,j,'#4aeeff',4)
      c.save()
      c.beginPath();c.moveTo(a,b);c.lineTo(l,t);c.lineTo(g,j);c.lineTo(d,e);c.closePath();c.clip()
      for(let p=1;p<36;p+=2.7){
        const [x1,y1,z1]=project(sig*W/2,.43,v.p+p),[x2,y2,z2]=project(sig*W/2,.43,v.p+p+2.7)
        const dx=x2-x1,dy=y2-y1
        c.save()
        c.translate(sig>0?x2:x1,sig>0?y2:y1)
        c.transform(-sig*dx/200,-sig*dy/200,0,z2/110,0,0)
        text(c,sig>0?s.team:arenas[k][0],100,0,21,'#234781')
        c.restore()
        line(x2,y2-.43*z2,x2,y2+.43*z2,'#73869faa',1.3)
      }
      c.restore()
    }
    if(pins(k)&&v.p<22){
      panel(0,1.65,23,9,3.3,'#08162f')
      panel(0,2.9,22.84,9,.075,k==='retro'?'#ffc726':'#fb4572')
      panel(0,1.48,22.84,9,.065,'#00e7ff')
      const [l,t,z]=project(0,2.15,22.82)
      text(c,k==='retro'?'F I V E   P I N S':'O R B I T   B O W L',l,t,z*.54)
    }
    if(k==='hoop'){
      panel(s.tx,1.71,8.55,.22,3.42,'#1b3257')
      panel(s.tx,3.51,7.57,2.12,1.35,'#cbf7ff95')
      const [a,b,z]=project(s.tx,3.05,7)
      c.strokeStyle='#f3481c';c.lineWidth=.048*z;c.strokeRect(a-.4*z,b-.63*z,.8*z,.63*z)
      c.beginPath(); c.ellipse(a,b,.36*z,.078*z,0,0,tau);c.stroke()
      const sway=s.made?Math.sin((s.t-s.contact)*18)*Math.exp(-(s.t-s.contact)*5):0
      for(let j=-3;j<=3;j++)line(a+j*.11*z,b,a+(j*.08+sway*.11)*z,b+(.53+sway*.22)*z,'#fff',1.4)
      for(let j=1;j<5;j++)line(a-.33*z+sway*j*.02*z,b+j*z*(.11+sway*.04),a+.33*z+sway*j*.02*z,b+j*z*(.11+sway*.04),'#fff8',1)
      c.strokeStyle='#f4faff';c.lineWidth=.031*z;c.strokeRect(a-1.06*z,b-1.135*z,2.12*z,1.35*z)
    }
    if(k==='kick'){
      for(let x of [-frame,frame])panel(x,1.5,12,.115,3,'#fff')
      panel(0,3,12,2*frame,.1,'#fff')
      const net=(x,h)=>{
        let p=13.47
        if(s.made&&s.t-s.contact>.17){const d=s.t-s.contact-.17;p+=.72*Math.sin(17*d)*Math.exp(-d*7.5-(x-s.ball.x)**2-(h-s.ball.h)**2)}
        return project(x,h,p)
      }
      for(let j=0;j<12;j++)for(let i=-12;i<12;i++){
        const x=frame*i/12,h=j/4
        const [a,b]=net(x,h),[l,t]=net(x+frame/12,h+.25)
        line(a,b,l,t,'#eef8ff8f',.8);line(a,t,l,b,'#eef8ff8f',.8)
      }
      for(let i=0;i<=12;i++)for(let x of [-frame,frame]){
        const [a,b]=project(x,i/4,12),[l,t]=net(x,i/4);line(a,b,l,t,'#eef8ff8f',.8)
      }
    }
    for(let [x,y,p] of s.path){const [u,t,z]=project(x,y,p);circle(c,u,t,z*.044,k==='ice'?'#1243cd':'#fff9ba')}
    if(s.phase==='play')for(const sample of s.wake){
     const f=clamp(1-(s.clock-sample.t)/.26,0,1)
     const [x,y,z]=project(sample.x,sample.y,sample.p)
     if(f>0)flood(c,x,y,1.44*s.ball.r*f*z,arenas[k][1],.24*f)
    }
    for(let a of s.objects.slice().sort((a,b)=>b.p-a.p)){
      if(a.hide||a.p<v.p+.4||a.p-v.p>36)continue
      const [x,y,z]=project(a.x,a.h,a.p),[u,t]=project(a.x,0,a.p),r=a.r*z
      if(a.kind!=='target'){
        if(k==='ice'||pins(k)||k==='puck'){
          c.save();c.translate(u,t);c.scale(z,-z*.86);c.globalAlpha=.19
          if(a.kind==='ice')drawRock(a)
          if(a.kind==='ball')c.drawImage(sprite(a.pitch,a.roll),-a.r,-2*a.r,2*a.r,2*a.r)
          if(a.kind==='pin'&&!a.down){c.fillStyle=gradient(c,-.82,0,'#fafbff00','#ffd7c0','#f8fff8');c.fillRect(-.12,-.8,.24,.8)}
          if(a.kind==='puck'){c.fillStyle=a.color;c.fillRect(-.32,-.19,.64,.2)}
          c.restore()
        }
        c.save();c.translate(u,t);c.scale(1,.32)
        const cast=c.createRadialGradient(0,0,0,0,0,r*1.65)
        cast.addColorStop(0,'#04092091');cast.addColorStop(.55,'#1319325c');cast.addColorStop(1,'#04082400')
        c.fillStyle=cast;c.fillRect(-2*r,-2*r,4*r,4*r);c.restore()
      }
      c.save();c.translate(x,y);c.scale(z,z)
      if(a.kind==='ice'){drawRock(a)}else if(a.kind==='puck'){
        const f=a.color
        c.fillStyle=f;c.beginPath();c.ellipse(0,-.1,.37,.16,0,0,tau);c.fill()
        c.fillStyle=gradient(c,-.31,0,'#c1c1d7',f,'#192036');c.fillRect(-.37,-.22,.74,.19)
        c.fillStyle=gradient(c,-.36,-.07,'#65758c',f,'#283545');c.beginPath();c.ellipse(0,-.215,.37,.135,0,0,tau);c.fill()
        c.fillStyle=gradient(c,-.35,-.09,a.color,a.color,'#6c7795')
        c.beginPath();c.ellipse(0,-.235,.33,.098,0,0,tau);c.fill()
        c.fillStyle='#ffffff74';c.fillRect(-.3,-.21,.039,.11)
      }else if(a.kind==='pin'){
        c.rotate(a.down?Math.sign(a.spin)*Math.min(1.45,a.fall*7):-a.roll||0)
        const enamel=c.createLinearGradient(-.17,0,.17,0)
        ;['#a3afca','#f7f9ff','#fff','#f8f5f2','#b5b2b1','#707b99'].forEach((v,i)=>enamel.addColorStop(i/5,v))
        c.fillStyle=enamel
        c.beginPath();c.moveTo(-.1,0);c.bezierCurveTo(-.31,-.36,.01,-.43,-.09,-.73);c.arc(0,-.749,.093,Math.PI,tau);c.bezierCurveTo(.01,-.43,.31,-.36,.1,0);c.fill()
        c.fillStyle='#e82527';for(let j of [-.65,-.57])c.fillRect(-.082,j,.164,.041)
        c.fillStyle='#ffffff88';c.fillRect(-.045,-.8,.022,.35)
      }else if(a.kind==='target'){
        circle(c,0,0,.59,'#ffcc2a');circle(c,0,0,.52,'#fb5548');circle(c,0,0,.33,'#fff');circle(c,0,0,.26,'#ff4739')
      }else if(a.kind==='post'){
        c.fillStyle='#193276';c.fillRect(-a.r,-1.4,a.r*2,1.4)
        c.fillStyle='#ff395a';for(let j of [-.26,-.87,-1.3])c.fillRect(-a.r,j,2*a.r,.1)
      }else if(a.kind==='star'){
        c.scale(Math.cos(a.yaw),1);c.strokeStyle=gradient(c,-1.16,-.2,'#fffcec','#ffe51a','#ef9007','#fff38c');c.lineWidth=.18;c.beginPath();c.arc(0,-.7,.4,0,tau);c.stroke()
        c.strokeStyle='#fff6a1';c.lineWidth=.043;c.stroke()
      }else if(a.kind==='wall'||a.kind==='hurdle'){
        let w=a.kind==='wall'?1.82:3.35,h=a.kind==='wall'?1.45:.78
        if(a.knocked)c.scale(1,Math.max(.18,Math.cos(a.pitch)))
        if(a.kind==='hurdle'){
          c.fillStyle='#12ecdf88';c.beginPath()
          for(let [xx,pp] of [[-1.3,a.p-4.4],[1.3,a.p-4.4],[1.3,a.p-1.6],[-1.3,a.p-1.6]]){
            const [u,t]=project(xx,0,Math.max(v.p+.2,pp)); c.lineTo((u-x)/z,(t-y)/z)
          }c.fill()
        }
        c.fillStyle=a.kind==='wall'?'#8b1f43':'#bbc2cf'
        if(a.kind==='wall'){
          c.fillStyle=gradient(c,-h,0,'#f62560','#a9144b','#571833')
          c.fillRect(-w/2,-h,w,h)
          for(let i of [-1,1])line(i*.36,-.31,-i*.36,-.96,'#ffbac8',.09)
        }
        else for(let d of [-1,1])c.fillRect(d*(w/2-.06)-.05,-h,.1,h)
        for(let j=0;j<12;j++){c.fillStyle=j%2?'white':'#ff1e2a';c.fillRect(-w/2+j*w/12,-h,w/12,.23)}
      }else{
        const radius=a.r
        c.drawImage(sprite(a.pitch,a.roll),-radius,-radius,2*radius,2*radius)
      }
      c.restore()
    }
    if(s.k==='ice'&&s.isSweeping&&s.phase==='play'){
      const [x,y,z]=project(s.ball.x+.43*Math.sin(s.t*32),.07,s.ball.p+.64)
      line(x,y,x-.55*z,y-.7*z,'#173d6f',z*.07)
      line(x-.26*z,y,x+.26*z,y,'#fbb52a',z*.12)
      line(x-.26*z,y-.038*z,x+.26*z,y-.038*z,'#294eb1',z*.045)
    }
    for(let [x,y,p,r] of particles(s)){
      const [l,t,z]=project(x,y,p)
      circle(c,l,t,r*z,s.k==='ice'?'#fff':'#fff47d')
    }
  }
  return {draw,dispose(){}}
}
function body(kind,x,p,r,h=0,color='#ffffff'){return {kind,x,p,r,h,color,vp:0,vx:0,pitch:0,yaw:0,roll:0}}
function add(s,d){s.objects.push(d);return d}
function setPins(s){
  for(let d of s.objects)if(d.kind==='pin'||d.kind==='post')d.hide=true
  if(s.k==='retro'){
    for(let i=-2;i<=2;i++)add(s,body('pin',i*.54,18+Math.abs(i)*.56,.18))
    add(s,body('post',[-.69,.69,0][s.n],9,s.n===2?.13:.33))
  }else{
    for(let j=0;j<4;j++)for(let i=0;i<=j;i++)add(s,body('pin',(i-j/2)*.53,18+j*.51,.18))
  }
}
function stage(k,single,sound){
  const s={k,single,sound,wakeTime:0,wake:[],objects:[],n:0,frame:0,attempt:0,scores:[],path:[],clock:0,progress:0,phase:'ready',pts:0}
  if(k==='puck')for(let x of [-1.84,0,1.84]) add(s,body('puck',x,24.75,.38,0,'#101525'))
  if(k==='kick')s.target=add(s,body('target',0,11.9,.58,1.3))
  if(runner(k)){
    let prior=0
    for(let i=0;i<10;i++){
      const p=11+9*i
      if(k==='rush'){
        const options=[-2,0,2].filter(x=>x!==prior)
        const lane=options[Math.floor(rnd()*2)]
        const wall=add(s,body('wall',prior,p,.94))
        wall.star=add(s,body('star',lane,p,.39));prior=lane
      }else add(s,body('hurdle',0,p,1.7))
    }
  }
  if(pins(k))setPins(s)
  ready(s)
  return s
}
function ready(s){
  const k=s.k
  if(!isRoll(k)&&s.ball)s.ball.hide=true
  s.wake.length=0;s.wakeTime=0
  s.t=0;s.phase='ready';s.power=k==='ice'?58:k==='puck'?68:k==='hoop'?54:k==='kick'?52:66
  s.banked=false;s.isSweeping=false;s.neutral=s.power;s.turn=0;s.aim=0;s.sweep=0;s.brush=false;s.action=0;s.shot=null;s.made=false;s.explain=''
  if(k==='hoop')s.tx=[-1.1,1.45,-.58][s.n]
  if(k==='kick')s.target.h=[1.55,2.25,.82][s.n]
  if(runner(k)){s.lane=0;s.jump=-10;s.passed=0;s.rings=0}
  const r=isRoll(k)?.37:pins(k)?.24:k==='hoop'?.185:k==='kick'?.215:.38
  s.ball=add(s,body(isRoll(k)?k:'ball',0,0,r,isRoll(k)?0:k==='hoop'?1.33:r,k==='ice'?materials.red:'#fcffff'))
  if(k==='bowl')s.ball.x=s.frame===0?-.42:.46
  preview(s)
}
function arc(s,p){
  const hoop=s.k==='hoop',d=hoop?4.4+s.power*.04:12,t=p/d
  const h=hoop?1.33+1.72*t+9.1*t*(1-t):.215+(s.power*.032-.23)*t+3.1392*t*(1-t)
  return [s.aim*.01*(hoop?2.55:4.45)*t,h,p]
}
function preview(s){
  let k=s.k
  s.path=[]
  if(runner(k))return
  if(isRoll(k)||pins(k)){
    s.distance=6+s.power*.26
    s.rate=(pins(k)?1.95:4.25)*s.aim/100/(pins(k)?18:23)
    s.bend=s.turn*(pins(k)?.006:.0032)
    for(let i=1;i<=25;i++){
      const p=i*.41;s.path.push([s.ball.x+s.rate*p+s.bend*p*p,.055,p])
    }
  }else for(let i=1;i<=28;i++)s.path.push(arc(s,i*(k==='kick'?.33:.213)))
}
function launch(s){
  if(s.phase!=='ready')return
  preview(s)
  s.phase='play';s.path=[];s.sound('tap')
  if(s.k==='hoop'){
    const duration=Math.sqrt(18.2/9.81)
    s.ball.vp=(4.4+s.power*.04)/duration
    s.ball.vx=s.aim*.0255/duration
    s.ball.vh=10.82/duration
  }
  if(isRoll(s.k)||pins(s.k)){
    s.ball.vp=pins(s.k)?7+s.power*.13:Math.sqrt(2*4.6*s.distance)
    s.ball.vx=s.ball.vp*s.rate
  }
}
function collide(s,b,a){
  const dx=a.x-b.x,dz=a.p-b.p,d=Math.hypot(dx,dz)||.001,over=b.r+a.r-d
  if(over<=0)return
  const nx=dx/d,nz=dz/d,impact=(b.vx-a.vx)*nx+(b.vp-a.vp)*nz
  const wall=a.kind==='post',isPin=a.kind==='pin',mass=wall?1:isPin?.15:.5
  b.x-=nx*over*mass;b.p-=nz*over*mass
  if(!wall){a.x+=nx*over*(1-mass);a.p+=nz*over*(1-mass)}
  if(impact<.08)return
  if(s.t-(s.soundTime||-5)>.064){s.sound('hit');s.soundTime=s.t}
  const j=impact*(wall?1.3:isPin?1.27:1.9)
  b.vx-=j*mass*nx; b.vp-=j*mass*nz
  if(wall){b.vp=Math.max(.5,b.vp);return}
  if(isPin){a.down=true;a.spin=(nx>=0?-1:1)*(5+rnd()*4);a.fall=0}
  a.vx+=nx*j*(1-mass);a.vp+=nz*j*(1-mass)
}
function stepRolling(s,dt){
  const k=s.k,rolling=isRoll(k),b=s.ball
  let active=false
  s.isSweeping=k==='ice'&&s.brush&&!b.hide&&s.sweep<1.2&&b.p<24
  if(s.isSweeping)s.sweep=Math.min(1.2,s.sweep+dt)
  for(const d of s.objects){
    if(d.hide||d.kind==='post')continue
    if(d.down){
      d.fall+=dt
      d.pitch=-Math.min(1.45,d.fall*7);d.roll=clamp(d.fall*d.spin,-.63,.63)
      d.h=Math.min(.13,d.fall*.55)
    }
    let vel=Math.hypot(d.vx,d.vp)
    if(vel<.009)continue
    const dv=rolling?(s.isSweeping&&d===b?3.16:4.6):d.kind==='pin'?14:.25
    const f=Math.max(0,vel-dv*dt)/vel
    d.vp*=f;d.vx*=f
    if(d===b){
      // The initial speed controls stopping distance. The side force fades with forward speed.
      d.vx+=2*s.bend*d.vp*d.vp*dt
    }
    d.x+=d.vx*dt;d.p+=d.vp*dt
    if(rolling)d.yaw+=dt*(d===b?(s.turn||.4):.7)*vel*.43
    else if(d===b){d.pitch-=d.vp*dt/d.r;d.roll-=d.vx*dt/d.r}
    if(rolling){
      if(Math.abs(d.x)>4.12||d.p>28.7||d.p<-.45){d.hide=true;d.vx=d.vp=0}
      else active=true
    }else{
      if(d===b&&Math.abs(d.x)>1.88)d.gutter=true
      if(d.gutter){d.x=Math.sign(d.x)*2.04;d.vx=0;d.h=.19}
      if(d.p>22.3||Math.abs(d.x)>2.26||d.p<-.4){d.hide=true;d.vx=d.vp=0}
      else if(d===b||d.down)active=true
    }
  }
  if(rolling){
    for(let i=0;i<s.objects.length;i++){
      const d=s.objects[i];if(d.hide)continue
      for(let j=0;j<i;j++)if(!s.objects[j].hide)collide(s,d,s.objects[j])
    }
  }else{
    for(let d of s.objects){
      if(d.hide||d.kind!=='pin'&&d.kind!=='post'||d.down)continue
      if(!b.hide&&!b.gutter)collide(s,b,d)
      if(d.kind==='pin')for(let a of s.objects){
        if(a.down&&!a.hide&&a.fall<.32)collide(s,a,d)
      }
    }
  }
  if(!active||s.t>5.2){
    for(let d of s.objects)d.vp=d.vx=0
    if(k==='ice'){
      const dist=s.objects.map(d=>d.hide?99:Math.hypot(d.x,d.p-house)).sort((a,b)=>a-b)
      s.pts=Math.round(dist.reduce((a,q,j)=>a+(s.single?100:[50,30,20][j])*(q<.64?1:q<1.52?.8:q<2.31?.6:q<=3.14?.4:0),0))
      s.explain=b.hide?'경기장 밖으로 나갔어요':('중앙까지 '+Math.hypot(b.x,b.p-house).toFixed(2)+' m')
    }
    if(k==='puck'){
      const val=d=>d.hide||d.p>27||d.p<18?0:d.p>=24?30:d.p>=21?20:10
      s.pts=s.objects.slice(3).reduce((a,d)=>a+val(d),0)+(s.objects.slice(0,3).every(d=>!val(d))?10:0)
      s.explain='이번 퍽 '+val(b)+'점 · 흰 퍽 합산 '+s.pts+'점'
    }
    if(pins(k)){
      const knocked=s.objects.filter(d=>d.down&&!d.counted)
      knocked.forEach(d=>d.counted=true)
      s.scores.push(knocked.length)
      const count=s.scores.reduce((a,b)=>a+b,0)
      s.pts=Math.round(count*100/(k==='retro'?15:s.single?10:20))
      s.explain=knocked.length===10?'스트라이크!':(b.gutter&&knocked.length===0?'레인을 벗어났어요':knocked.length+'핀 성공')+' · 누적 '+count+'핀'
      s.attempt++
      if(k==='bowl'&&(s.attempt===2||s.objects.every(d=>d.kind!=='pin'||d.hide||d.down))){
        s.frame++;s.attempt=0
      }
    }
    settle(s)
  }
}
function stepAir(s,dt){
  const hoop=s.k==='hoop',b=s.ball
  b.pitch+=dt*(hoop?7.6:-12)
  if(s.shot===null){
    if(hoop){
      // The plotted parabola and the free-flight integrator share the same release speed and gravity.
      b.x+=b.vx*dt;b.p+=b.vp*dt;b.h+=b.vh*dt-4.905*dt*dt;b.vh-=9.81*dt
      const board=7.53-b.r
      if(!s.banked&&b.p>board&&Math.abs(b.x-s.tx)<1.08&&b.h>=2.8&&b.h<=4.22){
        b.p=board-(b.p-board)*.71;b.vp*=-.71;b.vx*=.76;b.vh*=.94;s.banked=true;s.sound('hit')
      }
      if(b.vh>0||b.h>3.05)return
      const dx=b.x-s.tx,dp=b.p-7,d=Math.hypot(dx,dp)
      // Allow a glancing roll into the basket; direct hits on the metal rim bounce back out.
      s.made=d<=.205
      s.shot=s.made?100:Math.max(0,Math.round(70-55*d))
      s.explain=s.made?(s.banked?'백보드에 맞고 골인!':d>.144?'림을 타고 골인!':'깔끔한 골인!'):'림 중앙까지 '+d.toFixed(2)+' m'
      if(s.made){
        b.vx=-dx*4;b.vp=-dp*4;b.vh*=d>.144?.5:.9
      }else if(d<.57){
        b.vh*=-.34;b.vp=dp/d*1.8;b.vx=dx/d*1.8;s.sound('hit')
      }
    }else{
      b.p=Math.min(12,15*s.t)
      ;[b.x,b.h]=arc(s,b.p)
      b.h=Math.max(b.r,b.h)
      if(b.p<12)return
      const d=Math.hypot(b.x-s.target.x,b.h-s.target.h)
      s.made=Math.abs(b.x)<=frame-b.r&&b.h<=3-b.r
      s.shot=s.made?50+Math.round(50*clamp(1-Math.max(0,d-.59)/2.4,0,1)):0
      const post=!s.made&&Math.abs(b.x)<frame+b.r&&b.h<3+b.r
      s.explain=s.made?d<=.59?'정중앙!':'골인 · 표적까지 '+d.toFixed(2)+' m':post?'골대를 맞고 나왔어요':'골대 밖으로 나갔어요'
      b.vh=(s.power*.032-.23-3.1392)/.8
      b.vp=post?-6.3:s.made?7.6:8.6;b.vx=s.aim*.023
    }
    s.scores.push(s.shot);s.pts=avg(s.scores);s.contact=s.t
    s.sound(s.shot===100?'win':'hit')
  }else{
    b.vh-=dt*9.81;b.x+=b.vx*dt;b.p+=b.vp*dt;b.h+=b.vh*dt
    if(hoop&&Math.abs(b.x-s.tx)<1.08&&b.h>2.8&&b.p>7.34&&b.vp>0)b.vp*=-.68
    if(!hoop&&s.made&&b.p>13.42){b.vp=-1.55;b.vx*=.25}
    if(b.h<b.r){b.h=b.r;b.vh*=-.54}
    if(s.t-s.contact>(hoop?.78:.58))settle(s)
  }
}
function stepTrack(s,dt){
  let b=s.ball
  const speed=7.25+s.progress*.038
  s.progress+=speed*dt
  b.pitch-=dt*speed/b.r
  if(s.change){
    // Cubic easing prevents a hard sideways snap at each lane's centre.
    const t=clamp((s.t-s.change.start)/s.change.time,0,1)
    const x=b.x
    b.x=s.change.x+(s.lane-s.change.x)*t*t*(3-2*t)
    b.roll-=(b.x-x)/b.r
    if(t===1)s.change=null
  }
  const t=(s.progress-s.jump)/6.15
  b.h=b.r+(t>=0&&t<=1?6.36*t*(1-t):0)
  for(let d of s.objects){
    if(d===b||d.hide)continue
    d.p-=speed*dt
    if(d.knocked){
      d.pitch=-Math.min(1.46,(s.t-d.knocked)*9)
      d.h=.08*Math.sin(-d.pitch)
    }
    if(d.kind==='star')d.yaw=Math.sin(s.t*4)*.66
    if(d.p<=0&&!d.checked&&d.kind!=='star'){
      d.checked=true
      const good=s.k==='rush'?Math.abs(d.x-b.x)>1.18:b.h-b.r>.78
      if(good){s.passed++;s.pts+=s.k==='rush'?6:10}
      else d.knocked=s.t
      const hit=d.star&&Math.abs(d.star.x-b.x)<.82
      s.hitRing=!!hit;s.hitX=b.x
      if(hit){d.star.hide=true;s.pts+=4;s.rings++}
      s.sound(hit?'win':good?'tap':'lose')
      s.note=hit?'고리 +4  ·  통과 +6':good?'통과 +'+(s.k==='rush'?6:10):'충돌';s.noticeAt=s.t
    }
  }
  if(s.progress>=95){s.explain='통과 '+s.passed+'/10'+(s.k==='rush'?' · 고리 '+s.rings+'개':'');settle(s)}
}
function settle(s){
  s.phase='result';s.n++
  if(s.k==='bowl')s.over=s.frame>=(s.single?1:2)
  else s.over=runner(s.k)||s.n>=((s.single&&s.k!=='puck'&&s.k!=='retro')?1:3)
}
function nextAttempt(s){
  if(s.k==='retro'||s.k==='bowl'&&s.attempt===0)setPins(s)
  if(s.k==='bowl')for(const d of s.objects)if(d.down)d.hide=true
  s.soundTime=-5
  ready(s)
}
function tick(s,dt){
  s.clock+=dt
  if(s.k==='kick'&&s.shot===null)s.target.x=2.3*Math.sin(s.clock*1.65)
  if(s.phase!=='play')return
  s.t+=dt
  if(runner(s.k))stepTrack(s,dt)
  else if(isRoll(s.k)||pins(s.k))stepRolling(s,dt)
  else stepAir(s,dt)
  wake(s,dt)
}
const labels={
  ice:'방향과 힘을 맞춘 뒤 스톤을 미세요. 이동 중 쓸기를 누르면 더 멀리 갑니다.',
  puck:'흰 퍽을 10 · 20 · 30점 구역에 남기세요. 27m 선을 넘으면 0점이에요.',
  rush:'세 코스 중 하나를 눌러 벽을 피하고 금빛 고리를 통과하세요.',
  jump:'민트색 구역 위에서 점프하세요. 스페이스바로도 뛸 수 있어요.',
  bowl:'앞줄 핀의 살짝 옆을 노리세요. 회전은 굴러가는 동안 서서히 걸립니다.',
  retro:'기둥을 피하세요. 강한 힘과 회전으로 옆 핀까지 노려 보세요.',
  hoop:'힘으로 거리를 맞추세요. 공이 내려올 때 림을 통과해야 득점해요.',
  kick:'힘이 셀수록 높게 떠요. 0.8초 뒤의 표적 위치를 예측하세요.'
}
function round(s){
  if(s.k==='bowl')return (s.frame+1)+'프레임 · '+(s.attempt+1)+'구'
  if(runner(s.k))return '10구간'
  return (s.n+1)+' / '+((s.single&&!['puck','retro'].includes(s.k))?1:3)
}
function radar(c,s){
  const k=s.k
  c.clearRect(0,0,144,144);c.save();c.translate(72,72)
  if(k==='ice'){
    for(let [r,col] of [[67,'#1556ba'],[49,'#fff'],[32,'#da254a'],[13,'#fff']])circle(c,0,0,r,col)
    c.fillStyle='#162d5560';c.fillRect(-.6,-68,1.2,136);c.fillRect(-68,-.6,136,1.2)
  }else if(k==='puck'){
    for(let i=1;i<=3;i++){
      c.fillStyle=['#385f94','#2350a1','#5144bd'][i-1];c.fillRect(-67,67-44*i,134,43)
      text(c,10*i,-46,89-44*i,16)
    }
  }
  for(let a of s.objects){
    if(a.hide)continue
    const x=a.x*(k==='ice'?20.4:14.2),y=((k==='ice'?23:22.5)-a.p)*(k==='ice'?20.4:14.67)
    if(y>68||y< -68||Math.abs(x)>68)continue
    circle(c,x,y,8,'#10182a');circle(c,x,y,6.4,a===s.ball?'#ffda33':a.color)
  }
  c.restore()
}
// Short cooperative exercises for a shared classroom display. Their timing and completion are independent of the digital score.
const drills={
 45:[
 [40,'구호 만들기','모두가 자기 이름 첫 글자를 말해요. 그중 세 글자를 넣은 응원 구호를 정하세요.'],
 [60,'가위바위보 계주','한 줄로 서서 앞사람부터 진행자와 가위바위보를 해요. 이긴 사람이 진행자를 맡고 다음 주자에게 넘겨요.'],
 [60,'큰 공 돌리기','둥글게 서서 가벼운 공을 양손으로 옆 친구에게 넘겨요. 전원이 공을 받고 처음 자리로 돌아오면 성공이에요.'],
 [90,'협동 컵 쌓기','종이컵 6개를 나눠 가지고 한 사람씩 컵 하나만 놓아 3층 탑을 쌓아요. 두 번째 탑은 반대 순서로 쌓아요.'],
 [60,'풍선 배구','풍선을 손바닥으로 톡톡 치며 한 번씩 돌아가며 받아요. 연속 열 번을 목표로 해요.']],
 83:[
 [45,'큰 공 굴리기','가벼운 공을 두 사람씩 함께 밀어 반환점까지 갔다가 다음 조에 넘겨요.'],
 [60,'색 징검다리','책상 위에 색종이 6장을 펼쳐요. 선두가 가리킨 네 색깔을 다음 주자부터 같은 순서로 짚어요.'],
 [75,'장애물 계주','종이컵 세 개를 간격을 두고 세워요. 공을 손으로 굴려 지그재그로 통과하고 다음 주자에게 넘겨요.'],
 [99,'큐브 탑 도전','팀원이 차례로 작은 상자를 한 개씩 놓아요. 99초 안에 6층을 완성하고 마지막 5초를 버텨요.']],
 84:[
 [35,'흑백 카드 뽑기','뒷면이 같은 흑백 카드를 한 장씩 뽑아 두 편을 만들어요. 각 편의 응원 동작도 정해요.'],
 [45,'흑백 OX 퀴즈','진행자가 “정사각형은 직사각형이다”, “1은 소수다”, “0은 짝수다”를 차례로 읽어요. 양 팀이 OX로 답한 뒤 정답 O, X, O를 확인해요.'],
 [60,'대표자 미션','서로 다른 팀의 두 사람이 등을 돌리고 서요. 사회자가 동물 세 가지를 차례로 외쳐요. 같은 동작이 두 번 나오면 함께 성공이에요.']],
 85:[
 [50,'짝 동작 릴레이','둘씩 마주 보고 한 사람이 만든 상체 동작 세 개를 상대가 거울처럼 따라 해요. 역할을 바꿔 반복해요.'],
 [60,'볼풀공 옮기기','한 사람당 종이컵 하나를 들고 컵에서 컵으로 탁구공을 넘겨요. 전원이 손으로 공을 건드리지 않고 전달해요.'],
 [45,'홀짝 작전','진행자가 1부터 20까지 수를 무작위로 불러요. 홀수는 왼손, 짝수는 오른손을 들어 연속 다섯 번 맞혀요.'],
 [99,'99초 역전전','두 사람씩 짝을 지어 손뼉 세 번, 종이컵 쌓기, 공 전달을 이어 가요. 모든 짝이 마치면 성공이에요.']],
 88:[
 [60,'다섯 고리 릴레이','종이 고리를 다섯 개 만들어요. 한 사람씩 이어 붙여 사슬을 완성해요.'],
 [50,'지구 한 바퀴','가벼운 공을 옆으로 한 바퀴 돌린 다음 진행자의 신호에 맞춰 반대 방향으로 넘겨요.'],
 [50,'구기 OX','진행자는 “농구 자유투는 1점”, “축구에서 한 골은 2점”, “배구는 네트를 사용한다”를 읽어요. 모두 O, X, O를 맞히면 통과해요.'],
 [99,'마지막 99초','구호 외치기, 같은 박자로 손뼉 열 번, 구긴 종이공을 바구니에 세 개 넣기를 차례로 해요.']],
 90:[
 [45,'우리 편 응원전','응원단장을 정하고 네 박자 구호와 동작을 만들어 두 번 연속 맞춰요.'],
 [60,'짝꿍 발맞추기','두 사람이 나란히 서서 같은 발부터 제자리걸음을 열 번 해요. 다음 짝에게 구호로 차례를 넘겨요.'],
 [60,'풍선 탁구','풍선을 손으로 톡 쳐서 두 사람이 주고받아요. 바닥에 떨어지기 전 여덟 번 주고받아요.'],
 [60,'고리 던지기','종이 고리 세 개를 만들어 세워 둔 물병에 던져 넣어요. 한 명씩 차례를 바꿔요.']],
 100:[
 [35,'팀 입장식','진행자를 정하고 팀원 모두 같은 박수 동작으로 구호를 외쳐요.'],
 [45,'판 뒤집기','한쪽에 표시한 종이 카드 열 장을 펼쳐요. 한 손씩 번갈아 사용해 전부 같은 면으로 뒤집어요.'],
 [60,'기억의 징검다리','1부터 9까지 카드 중 진행자가 다섯 장을 순서대로 짚어요. 두 명이 이어서 순서를 재현해요.'],
 [75,'큐브 쌓기','팀원이 한 번에 한 개씩 상자를 올려요. 네 층을 쌓은 뒤 역순으로 한 개씩 내려요.'],
 [60,'축구 과녁','빈 상자 세 개에 1점, 2점, 3점을 적어요. 가벼운 공을 발로 굴려 팀 합계 6점에 도전해요.']],
 108:[
 [30,'리그 준비','한 명은 기록, 한 명은 심판, 나머지는 선수 역할을 맡아요. 첫 도전자와 순서를 정해요.'],
 [45,'도전권 대결','대표끼리 가위바위보로 2승을 먼저 거둔 편이 첫 번째 슛을 찰 순서를 정해요.'],
 [90,'미니 리그','책상 양 끝에 컵 두 개씩 놓고 종이공을 손가락으로 튕겨요. 각 팀이 세 번씩 시도하고 득점을 기록해요.'],
 [40,'챔피언 세리머니','가장 인상적이었던 패스나 슛을 한 명씩 말하고 양 팀이 함께 축하 동작을 맞춰요.']],
 110:[
 [45,'반환점 통과','두 사람이 각자 색종이를 한 장씩 들어요. 주자가 두 색 사이를 걸어 반환점을 돌아오면 역할을 바꿔요.'],
 [60,'신발 모양 과녁','종이에 신발 윤곽을 그리고 점수를 적어요. 한 걸음 뒤에서 구긴 종이공을 던져 세 번 맞혀요.'],
 [75,'컵 기차','두 줄로 서서 짝끼리 종이 한 장의 양 끝을 잡아요. 그 위에 빈 컵을 놓고 다음 짝의 종이로 전달해요.'],
 [60,'큰 공 릴레이','가벼운 공을 앞에서 뒤로 넘겨요. 마지막 주자가 맨 앞으로 와서 다시 시작해요.']],
 112:[
 [45,'우리 팀의 종목 회의','대표가 공 던지기, 짝 박수, 컵 쌓기, 고리 던지기 중 세 가지를 골라 순서를 정해요.'],
 [60,'정확도 종목','공이나 종이 고리를 표적에 던져요. 전원이 한 번씩 도전하고 성공 횟수를 세요.'],
 [60,'협동 종목','짝 박수 열 번 또는 종이컵 6개로 탑 쌓기 중 선택해요. 같은 동작을 두 번 연속 성공해요.'],
 [45,'우리 팀 MVP','점수, 응원, 배려 중 한 기준을 골라요. 팀에 가장 크게 기여한 동료에게 한마디씩 전해요.']],
 120:[
 [40,'작전 회의','방향을 부를 주장, 던질 선수, 얼음을 쓸 선수로 나눠요. “그대로”, “조금 더”, “멈춰”의 뜻을 맞춰요.'],
 [60,'테이블 컬링 연습','종이에 동심원을 그리고 책상 끝에 놓아요. 주장 신호에 맞춰 병뚜껑을 세 번 밀어 중앙까지 거리를 비교해요.'],
 [60,'스위핑 신호','주장이 손짓으로 시작과 멈춤을 지시해요. 두 명이 빈 책상 위에서 손바닥을 좌우로 움직이며 신호를 세 번 맞춰요.'],
 [90,'한 엔드 승부','서로 다른 색 병뚜껑을 각 세 개씩 번갈아 밀어요. 중심에 가장 가까운 뚜껑의 색을 확인하고 역할을 교대해요.']]
}
function fieldPanel(host,game,signal,sound){
  const items=drills[game.id],checked=new Set(),button=host.querySelector('.so-field-open')
  let selected=0,remaining=items[0][0]*1000,until=0,previous=''
  const shell=document.createElement('div')
  shell.className='so-field'
  shell.hidden=true
  shell.innerHTML=`<section role="dialog" aria-modal="true" aria-label="현장 팀 미션"><div class="so-fhead"><div><h3>현장 팀 미션</h3><span></span></div><button data-return>경기로 돌아가기</button></div>
  <p>교실에서 따로 해 보는 선택 활동이에요. 완료 표시는 이번 게임에서만 유지되고 점수에는 반영되지 않아요.</p>
  <div class="so-tasklist">${items.map(([sec,label],i)=>`<div><input type="checkbox" data-check="${i}" aria-label="${label} 완료"><button data-item="${i}"><span>${label}</span><small>${sec}초</small></button></div>`).join('')}</div>
  <article><h4></h4><p></p>
  <div class="so-times"><output></output><button data-reset>초기화</button><button data-clock>시작</button></div>
  <div class="so-timerbar"><i></i></div></article>
  <button data-complete>완료하고 다음 미션</button></section>`
  host.appendChild(shell)
  const q=selector=>shell.querySelector(selector)
  function count(){
    q('.so-fhead span').textContent=game.title+' · '+checked.size+' / '+items.length+' 완료'
    button.textContent='현장 미션'+(checked.size?' '+checked.size+'/'+items.length:'')
    q('[data-complete]').textContent=checked.size===items.length?'모두 완료 · 경기로 돌아가기':checked.has(selected)?'미완료 미션 열기':checked.size===items.length-1?'마지막 미션 완료':'완료하고 다음 미션'
  }
  function refresh(){
    if(until){
      remaining=Math.max(0,until-performance.now())
      if(remaining===0){until=0;sound('hit')}
    }
    const sec=Math.ceil(remaining/1000)
    const display=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')
    if(previous!==display){q('output').textContent=display;previous=display}
    q('.so-timerbar i').style.transform='scaleX('+remaining/(items[selected][0]*1000)+')'
    const control=until?'일시정지':remaining===0?'다시 시작':remaining===items[selected][0]*1000?'시작':'계속'
    if(q('[data-clock]').textContent!==control)q('[data-clock]').textContent=control
  }
  function select(i){
    selected=i;until=0;remaining=items[i][0]*1000
    for(const el of shell.querySelectorAll('[data-item]'))el.setAttribute('aria-pressed',String(+el.dataset.item===i))
    q('h4').textContent=items[i][1];q('article p').textContent=items[i][2]
    refresh();count()
  }
  function close(){
    if(until)refresh()
    until=0;shell.hidden=true
    for(const e of host.children)if(e!==shell)e.inert=false
    button.focus({preventScroll:true})
  }
  button.onclick=()=>{
    refresh();shell.hidden=false
    for(const e of host.children)if(e!==shell)e.inert=true
    q('[data-return]').focus({preventScroll:true})
  }
  shell.onchange=e=>{
    if(!e.target.matches('[data-check]'))return
    const i=+e.target.dataset.check
    if(e.target.checked)checked.add(i);else checked.delete(i)
    count()
  }
  shell.onclick=e=>{
    if(e.target===shell){close();return}
    const btn=e.target.closest('button')
    if(!btn)return
    if(btn.hasAttribute('data-return'))close()
    if(btn.dataset.item!==undefined&&selected!==+btn.dataset.item)select(+btn.dataset.item)
    if(btn.hasAttribute('data-clock')){
      if(until){refresh();until=0}
      else{if(!remaining)remaining=items[selected][0]*1000;until=performance.now()+remaining}
      refresh()
    }
    if(btn.hasAttribute('data-reset'))select(selected)
    if(btn.hasAttribute('data-complete')){
      if(checked.size===items.length){close();return}
      checked.add(selected);q('[data-check="'+selected+'"]').checked=true
      const i=items.findIndex((a,j)=>!checked.has(j))
      if(i>=0)select(i)
      else{until=0;count();refresh();sound('win')}
    }
  }
  window.addEventListener('keydown',e=>{
    if(shell.hidden)return
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
    if(e.key==='Tab'){
      const first=q('[data-return]'),last=q('[data-complete]')
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  },{signal,capture:true})
  select(0)
  return {open:()=>!shell.hidden,refresh}
}

// Field graphics and scoreboard share the event palette. All text from the room is
// assigned via textContent or drawn to a local canvas.
const matchCSS=`<style>
.so-arena{--glow:#84fced;--edge:#5e90ff;--night:#0d2140}
.so-arena .so-box:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#02091a99 0%,transparent 17%,transparent 86%,#02091a77),radial-gradient(ellipse 80% 99% at 50% 47%,transparent 51%,#040b1735 100%);pointer-events:none}
.so-arena .so-box>*:not(.so-view){z-index:1}
.so-arena .so-points,.so-arena .so-status{background:linear-gradient(120deg,#091429e8,#151e35ed);backdrop-filter:blur(6px);border-radius:13px;border-color:#f1f5ff38}
.so-arena .so-points{color:var(--glow);border-bottom:2px solid var(--glow);font-variant-numeric:tabular-nums}
.so-arena .so-status{border-left:3px solid var(--glow)}
.so-arena .so-status span{color:var(--glow)}
.so-arena .so-bottom{background:radial-gradient(ellipse 85% 125% at 20% -45%,var(--night),transparent),linear-gradient(130deg,#101b35,#0d1224 72%);border-top:1px solid #99a6d455}
.so-arena .so-field-open{background:#0b11299e}
.so-arena .so-go{background:linear-gradient(110deg,#f6ffff,var(--glow) 63%);box-shadow:0 3px 0 #090e23,0 6px 25px #141b3480}
.so-arena .so-runline i{background:linear-gradient(90deg,var(--edge),var(--glow))}
.so-arena .so-motion,.so-arena .so-controls output{color:var(--glow)}
.so-arena .so-feedback{background:#030a23da;box-shadow:0 4px 20px #08132a50;border-color:#9bc3eb4f}
.so-arena .so-points[data-flash="1"]{animation:stadPop .46s ease-out}
.so-arena .so-points[data-flash="2"]{animation:stadRise .46s ease-out}
.so-arena .so-choices button{overflow:hidden;isolation:isolate}
.so-arena .so-choices button:before{content:"";position:absolute;inset:0;opacity:.6;background:linear-gradient(110deg,#060c22 16%,#060c2288 68%,#04082733),var(--arena) center/cover;z-index:-1}
.so-arena .so-choices button[aria-pressed=true]:before{opacity:.24}
.so-arena .so-choices small{color:#dae4f9;text-shadow:0 2px 5px #04112b}
@keyframes stadPop{0%,100%{transform:scale(1)}35%{transform:scale(1.1);background:var(--night);color:#fff;box-shadow:0 0 20px var(--edge)}}
@keyframes stadRise{0%,100%{transform:scale(1)}35%{transform:scale(1.1);background:var(--night);color:#fff;box-shadow:0 0 20px var(--edge)}}
@media(prefers-reduced-motion:reduce){.so-arena .so-points{animation:none!important}}
</style>`

export function mount(ctx){
  const {root,team,game,finish,signal,sound}=ctx
  let series=games.find(x=>x.id===Number(game.id)).series.slice(),points=[],s,renderer,current,frameId,stadium,drag,prev=0,closed=false,dirty=true,lastText=''
  const on=(el,event,fn)=>el.addEventListener(event,fn,{signal})
  root.innerHTML='<section class="so-arena"></section>'+matchCSS
  const host=root.firstElementChild,$=sel=>host.querySelector(sel)
  let quality=1,slowFrames=0
  let canvas,boxEl,controls,map,readout,tip,score,roundEl,notify,modeEl,level
  let side=null,stopSensor=null,motionOn=false,locked=false,down=false,lastPulse=-1,filterX=0,filterY=0,received=false,sensorAt=0
  const enabled=()=>!!ctx.sensors?.enabled?.()
  const canTilt=()=>s.phase==='ready'&&!runner(s.k)||s.k==='rush'&&s.phase==='play'
  const lockAim=(value=true)=>{
    if(!motionOn||!s||!canTilt())return
    locked=value;received=false
    motionHint()
  }
  function motionHint(){
    if(!s||!notify)return
    notify.hidden=!motionOn||s.phase==='result'||(!canTilt()&&s.phase==='play'&&!['ice','jump'].includes(s.k))
    modeEl.hidden=!motionOn||!canTilt()
    modeEl.setAttribute('aria-pressed',String(locked))
    modeEl.lastElementChild.textContent=locked?'기울이기 재개':s.k==='rush'?'터치로 전환':'조준 고정'
    const label=s.k==='jump'?'민트색 구역에서 가볍게 한 번 흔들어 점프하세요.':
      s.k==='rush'?(locked?'아래 버튼으로 코스를 선택하세요.':'좌우로 기울여 코스를 바꾸고 수평을 맞춰 가운데로 돌아와요.'):
      s.phase==='play'?'가볍게 한 번 흔들면 얼음을 0.3초 동안 쓸어요.':
      locked?'조준을 고정했어요. 슬라이더로 미세 조절할 수 있어요.':'좌우로 방향을 맞추세요. 앞으로 기울이면 힘이 커져요.'
    notify.firstElementChild.textContent=label
  }
  const controlAxis=n=>Math.abs(n)<.045?0:Math.sign(n)*clamp((Math.abs(n)-.045)/.82,0,1)
  function motionEvent({x,y,shake}){
    if(!s||closed||signal.aborted||side?.open()||document.hidden||!enabled()||document.querySelector('dialog[open]'))return
    if(!motionOn){motionOn=true;locked=false;motionHint()}
    if(shake){
      if(s.phase==='play'&&s.t-lastPulse>.17){
        if(s.k==='jump')jump()
        if(s.k==='ice'&&s.sweep<1.2&&s.ball.p<24&&!s.ball.hide){s.action=Math.min(1.2-s.sweep,s.action+.3);sound('tap')}
        lastPulse=s.t
      }
      return
    }
    if(!canTilt()||locked||drag||down||!Number.isFinite(x)||!Number.isFinite(y))return
    // Dampen sensor noise, preserving immediate response when motion is first enabled.
    const stamp=performance.now(),dt=clamp(stamp-sensorAt,4,90)
    sensorAt=stamp
    const swing=Math.hypot(filterX-x,filterY-y)
    const blend=received?1-Math.exp(-dt/(swing>.22?16:36)):1
    filterX+=blend*(x-filterX)
    filterY+=blend*(y-filterY)
    received=true
    if(s.k==='rush'){
      const lane=filterX<-.3?-2:filterX>.3?2:Math.abs(filterX)<.185?0:s.lane
      if(lane!==s.lane)move(lane)
      level.style.transform='translateX('+Math.round(8*filterX)+'px)'
      return
    }
    const u=controlAxis(filterX),v=controlAxis(filterY)
    const a=Math.round(u*100),p=Math.round(s.neutral+v*(v>0?100-s.neutral:s.neutral-1))
    // Ignore single-digit sensor jitter unless the gesture returns to neutral.
    if(Math.abs(s.aim-a)<2&&Math.abs(s.power-p)<2&&a!==0&&p!==s.neutral)return
    if(s.aim===a&&s.power===p)return
    s.aim=a;s.power=p;refresh()
    level.style.transform='translate('+Math.round(7*u)+'px,'+Math.round(-6*v)+'px)'
  }
  const halt=()=>{stopSensor?.();stopSensor=null;cancelAnimationFrame(frameId);current?.dispose();current=null;renderer?.dispose();renderer?.forceContextLoss?.();renderer=null}
  signal.addEventListener('abort',()=>{closed=true;halt()},{once:true})
  function pick(){
    host.innerHTML='<div class="so-picker"><h2>출전할 세 종목을 골라요</h2><p>선택한 순서대로 경기합니다. 한 번 더 누르면 취소돼요.</p><div class="so-choices">'+all.map((k,i)=>'<button data-pick="'+k+'" aria-pressed="false"><i></i><b>'+events[k][0]+'</b><small>'+events[k][1]+'</small></button>').join('')+'</div><button class="so-go" data-begin disabled>종목 선택 중 · 0 / 3</button></div>'
    for(const item of host.querySelectorAll('[data-pick]')){
      const g=games.find(row=>row.series.length===1&&row.series[0]===item.dataset.pick)
      item.style.setProperty('--arena','url("assets/cards/'+g.id+'.webp")')
    }
    $('.so-picker').onclick=e=>{
      const btn=e.target.closest('button')
      if(!btn)return
      if(btn.hasAttribute('data-begin')){if(series.length===3)build();return}
      const k=btn.dataset.pick
      if(series.includes(k))series=series.filter(x=>x!==k)
      else if(series.length<3)series.push(k)
      for(const el of host.querySelectorAll('[data-pick]')){
        const p=series.indexOf(el.dataset.pick)
        el.setAttribute('aria-pressed',String(p>=0));el.querySelector('i').textContent=p>=0?p+1:''
        el.disabled=p===-1&&series.length===3
      }
      $('[data-begin]').disabled=series.length!==3
      $('[data-begin]').textContent=series.length===3?'첫 경기 시작':'종목 선택 중 · '+series.length+' / 3'
      sound('tap')
    }
  }
  function build(){
    host.innerHTML=`<div class="so-box">
      <canvas class="so-view" aria-label="경기장"></canvas>
      <div class="so-status"><b></b><span></span></div><strong class="so-points"></strong>
      <canvas class="so-map" aria-label="목표 지점 확대" width="144" height="144"></canvas>
      <div class="so-runline" hidden><i></i></div>
      <div class="so-feedback"  aria-live="polite"></div>
      <button type="button" class="so-lock" hidden><i><em></em></i><span></span></button>
      <div class="so-pilot" hidden><span></span></div>
    </div><div class="so-bottom"><div class="so-help"><p></p><button class="so-field-open">현장 미션</button></div><div class="so-controls"></div></div>`
    canvas=$('.so-view');boxEl=$('.so-box');controls=$('.so-controls')
    score=$('.so-points');roundEl=$('.so-status span');map=$('.so-map');readout=$('.so-feedback');tip=$('.so-bottom p')
    side=fieldPanel(host,game,signal,sound)
    modeEl=$('.so-lock');notify=$('.so-pilot');level=$('.so-lock em')
    on(modeEl,'click',()=>lockAim(!locked))
    motionOn=enabled()

    try{
      const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
      if(gl){
        renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true})
        renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
      }
    }catch{replaceCanvas()}
    on(canvas,'webglcontextlost',e=>{e.preventDefault();if(closed)return;replaceCanvas();load()})
    on(boxEl,'pointerdown',e=>{
      if(!s||s.phase!=='ready'||runner(s.k)||e.target.closest('.so-lock'))return
      lockAim()
      drag={x:e.clientX,y:e.clientY,aim:s.aim,power:s.power,pointer:e.pointerId}
      boxEl.setPointerCapture?.(e.pointerId)
    })
    on(boxEl,'pointermove',e=>{
      if(!drag||s.phase!=='ready'||e.pointerId!==drag.pointer)return
      s.aim=clamp(Math.round(drag.aim+(e.clientX-drag.x)/Math.min(3.4,boxEl.clientWidth/256)),-100,100)
      s.power=clamp(Math.round(drag.power-(e.clientY-drag.y)/Math.min(3.6,boxEl.clientHeight/152)),1,100)
      refresh()
    })
    for(let ev of ['pointerup','pointercancel','lostpointercapture'])on(boxEl,ev,()=>drag=null)
    on(controls,'input',e=>{
      if(s.phase!=='ready')return
      if(e.target.name==='power'||e.target.name==='aim'){
        lockAim();s[e.target.name]=+e.target.value;refresh()
      }
    })
    on(controls,'click',e=>{
      const b=e.target.closest('button')
      if(!b||closed)return
      if(b.dataset.turn!==undefined&&s.phase==='ready'){s.turn=+b.dataset.turn;refresh();return}
      if(b.dataset.go&&s.phase==='ready'){launch(s);drag=null;update();return}
      if(b.dataset.next&&s.phase==='result'){advance();return}
      if(s.phase==='play'){
        if(b.dataset.lane!==undefined){lockAim();move(+b.dataset.lane)}
        else if(b.dataset.jump)jump()
        else if(b.dataset.brush&&s.sweep<1.2){s.action=.21;sound('tap')}
      }
    })
    on(controls,'pointerdown',e=>{
      if(e.target.closest('[data-go]'))down=true
      if(e.target.matches('input[type=range]'))lockAim()
      if(e.target.closest('[data-brush]')){s.brush=true;e.target.setPointerCapture?.(e.pointerId)}})
    for(const event of ['pointerup','pointercancel','blur'])on(window,event,()=>{down=false;if(s)s.brush=false})
    on(controls,'lostpointercapture',()=>{if(s)s.brush=false})
    on(window,'keydown',e=>{
      if(!s||s.phase!=='play'||document.querySelector('dialog[open]'))return
      if(s.k==='rush'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();lockAim();move(s.lane+(e.key==='ArrowLeft'?-2:2))}
      if(e.code==='Space'&&s.k==='jump'){e.preventDefault();if(!e.repeat)jump()}
    })
    if(typeof ResizeObserver!=='undefined'){
      const resize=new ResizeObserver(()=>{dirty=true});resize.observe(boxEl)
      signal.addEventListener('abort',()=>resize.disconnect(),{once:true})
    }
    begin()
    if(ctx.sensors?.on)stopSensor=ctx.sensors.on(motionEvent)
    frameId=requestAnimationFrame(loop)
  }
  function replaceCanvas(){
    renderer?.dispose();renderer=null
    const newEl=canvas.cloneNode(false);canvas.replaceWith(newEl);canvas=newEl
  }
  function load(){
    current?.dispose()
    if(renderer){
      try{current=world(renderer,s,stadium)}
      catch{replaceCanvas();current=software(canvas,s,stadium)}
    }else current=software(canvas,s,stadium)
    dirty=true
  }
  function begin(){
    const k=series[points.length]
    s=stage(k,series.length>1,sound)
    s.team=String(team||'TEAM ORBIT').slice(0,14)
    const [,light,accent,night]=arenas[k]
    host.style.setProperty('--glow',light)
    host.style.setProperty('--edge',accent)
    host.style.setProperty('--night',night)
    stadium=auditorium(k)
    s.field=floor(k)
    $('.so-status b').textContent=(series.length>1?(points.length+1)+'경기 · ':'')+events[k][0]
    map.hidden=!isRoll(k)
    load();update();host.scrollTop=0
  }
  function advance(){
    if(!s.over){
      nextAttempt(s)
      if(s.k==='hoop')load()
      update()
      return
    }
    points.push(s.pts)
    if(points.length<series.length)begin()
    else{
      const summary=series.length>1?series.map((k,i)=>events[k][0]+' '+points[i]+'점').join(' · '):s.k==='ice'?'스톤 3개를 던져 얻은 합산 점수예요.':pins(s.k)?'총 '+s.scores.reduce((a,b)=>a+b,0)+'개의 핀을 쓰러뜨렸어요.':s.scores.length?s.scores.map(x=>x+'점').join(' · '):s.explain
      closed=true;halt();finish(avg(points),summary)
    }
  }
  function move(x){
    x=clamp(x,-2,2)
    if(x===s.lane)return
    s.lane=x
    s.change={start:s.t,x:s.ball.x,time:.042+.077*Math.abs(s.ball.x-x)}
    for(let b of controls.querySelectorAll('[data-lane]'))b.setAttribute('aria-pressed',String(+b.dataset.lane===s.lane))
  }
  function jump(){if(s.progress-s.jump>=6.15){s.jump=s.progress;sound('tap')}}
  function refresh(){
    for(let field of ['aim','power']){
      const val=s[field],input=$('[name="'+field+'"]')
      input.value=val
      input.style.setProperty('--pct',(field==='aim'?(val+100)/2:val)+'%')
      $('[data-value="'+field+'"]').textContent=field==='aim'?(val<0?'왼쪽 '+(-val):val>0?'오른쪽 '+val:'정면'):val+'%'
    }
    for(let b of controls.querySelectorAll('[data-turn]'))b.setAttribute('aria-pressed',String(+b.dataset.turn===s.turn))
    preview(s);dirty=true
  }
  function update(){
    const k=s.k
    if(s.phase==='ready'||s.phase==='play'){
      received=false;lastPulse=-1;down=false;locked=false
      level.style.transform='none'
    }
    motionHint()
    dirty=true;lastText='';readout.textContent=''
    score.textContent=s.pts+'점'
    $('.so-field-open').hidden=s.phase==='play'
    $('.so-runline').hidden=s.phase!=='play'
    $('.so-runline i').style.transform='scaleX(0)'
    controls.className='so-controls'
    host.dataset.sport=k
    if(s.phase==='ready'){
      roundEl.textContent=round(s)
      tip.textContent=labels[k]
      if(runner(k)){controls.innerHTML='<button class="so-go" data-go="1">출발</button>';return}
      const spin=pins(k)||k==='ice'
      controls.classList.add('so-setup')
      controls.innerHTML=`
       <label>방향 <output data-value="aim"></output><input type="range" aria-label="방향" name="aim" min="-100" max="100" step="1"></label>
       <label>힘 <output data-value="power"></output><input type="range" aria-label="힘" name="power" min="1" max="100" step="1"></label>
       ${spin?'<div class="so-spin" role="group" aria-label="회전"><button data-turn="-1">왼회전</button><button data-turn="0">직선</button><button data-turn="1">오른회전</button></div>':''}
       <button class="so-go" data-go="1">${k==='ice'?'스톤 밀기':k==='puck'?'퍽 밀기':k==='hoop'?'슛 던지기':k==='kick'?'슛하기':'공 굴리기'}</button>`
      refresh()
    }else if(s.phase==='play'){
      if(k==='ice'){
        tip.textContent='쓸기를 길게 누르면 더 멀리 가요. 총 1.2초 사용 가능해요.'
        controls.innerHTML='<button class="so-go" data-brush="1">쓸기</button>'
      }else if(k==='jump'){
        controls.innerHTML='<button class="so-go" data-jump="1">점프</button>'
      }else if(k==='rush'){
        controls.innerHTML='<div class="so-lanes"><button data-lane="-2">왼쪽</button><button data-lane="0" aria-pressed="true">가운데</button><button data-lane="2">오른쪽</button></div>'
      }else{
        tip.textContent=events[k][0]
        controls.innerHTML='<b class="so-motion">경기 진행 중</b>'
      }
    }else{
      const medal=game.id===88?(s.pts>=90?'금메달 · ':s.pts>=70?'은메달 · ':s.pts>=50?'동메달 · ':''):''
      if(s.over&&series.length>1)tip.textContent=medal+events[k][0]+' '+s.pts+'점 · '+s.explain
      else tip.textContent=s.explain
      const next=s.over?series.length>points.length+1?'다음 경기 · '+events[series[points.length+1]][0]:'결과 보기':k==='bowl'&&!s.attempt?'다음 프레임':'다음 시도'
      controls.innerHTML='<button class="so-go" data-next="1">'+next+'</button>'
    }
  }
  function loop(now){
    if(closed||signal.aborted)return
    const delta=Math.max(0,now-(prev||now))
    const elapsed=Math.min(.1,delta/1000);prev=now
    if(side?.open()){side.refresh();frameId=requestAnimationFrame(loop);return}
    const frozen=document.hidden||!!document.querySelector('dialog[open]')
    if(enabled()!==motionOn){motionOn=enabled();received=false;locked=false;motionHint()}
    if(!frozen&&(s.phase==='play'||s.phase==='ready'&&s.k==='kick')){
      const before=s.pts,n=Math.max(1,Math.ceil(elapsed*120))
      for(let i=0;i<n;i++){
        const brush=s.brush
        if(s.action>0){s.brush=true;s.action=Math.max(0,s.action-elapsed/n)}
        tick(s,elapsed/n)
        s.brush=brush
      }
      // In a relay, each event contributes its share of the final average.
      if(s.pts!==before){
        ctx.progress?.(Math.round(points.reduce((total,p)=>total+p,s.pts)/series.length))
        score.dataset.flash=score.dataset.flash==='1'?'2':'1'
        score.textContent=s.pts+'점'
      }
      dirty=true
      if(s.phase==='result')update()
    }
    if(renderer&&s.phase==='play'&&!frozen&&delta>0){
      slowFrames=delta>36?slowFrames+1:Math.max(0,slowFrames-1)
      if(slowFrames>=12&&quality>.64){
        quality=Math.max(.64,quality*.8)
        slowFrames=0;dirty=true
      }
    }
    if(dirty){
      dirty=false
      const w=boxEl.clientWidth||960,h=boxEl.clientHeight||500,dpr=quality*Math.min(1.8,window.devicePixelRatio||1,1440/w,1080/h,Math.sqrt(1150000/(w*h)))
      const a=Math.round(w*dpr),b=Math.round(h*dpr)
      if(canvas.width!==a||canvas.height!==b){
        if(renderer)renderer.setSize(a,b,false)
        else{canvas.width=a;canvas.height=b}
      }
      try{current.draw(a,b)}
      catch(err){
        if(!renderer)throw err
        replaceCanvas();load();current.draw(a,b);dirty=true
      }
      if(isRoll(s.k))radar(map.getContext('2d'),s)
      if(s.phase==='play'){
        const b=s.ball
        const ratio=runner(s.k)?s.progress/95:isRoll(s.k)?b.p/27:pins(s.k)?b.p/21.8:s.k==='hoop'?s.t/2.14:s.t/1.38
        $('.so-runline i').style.transform='scaleX('+clamp(ratio,0,1)+')'
        let msg=''
        const indicator=$('.so-motion')
        if(indicator){
          indicator.textContent=pins(s.k)?
            Math.round(3.6*Math.hypot(b.vx,b.vp))+' km/h · 남은 핀 '+s.objects.filter(d=>d.kind==='pin'&&!d.hide&&!d.down).length+'개':
            s.k==='puck'?'퍽 위치 '+Math.max(0,b.p).toFixed(1)+' m · 30점 구역 24~27 m':
            s.explain||'공 높이 '+b.h.toFixed(1)+' m · 이동 거리 '+b.p.toFixed(1)+' m'
        }
        if(runner(s.k)){
          if(s.note&&s.t-s.noticeAt<.49)msg=s.note
          score.textContent=s.pts+'점'
          roundEl.textContent='통과 '+s.passed+' / 10'
        }else if(isRoll(s.k)){
          msg=Math.max(s.ball.p,0).toFixed(1)+' m'
          if(s.k==='ice')$('[data-brush]').textContent=s.sweep>=1.2?'쓸기 완료':'쓸기 · '+Math.max(0,1.2-s.sweep).toFixed(1)+'초'
        }
        if(msg!==lastText){lastText=msg;readout.textContent=msg}
      }
    }
    frameId=requestAnimationFrame(loop)
  }
  if(series.length)build();else pick()
}
