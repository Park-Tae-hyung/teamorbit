// Motion carnival. Controls send the same impulses whether they came from
// a phone sensor, a pointer or a keyboard. Every player sees the same course.
export const games=[
 [521,'팝콘 팡팡','빨간 팝콘 통 바로 아래에서 옥수수를 톡 튀겨 넣어요.','FerrisWheel',82,'팬이 통 아래에 오면 가볍게 한 번 흔들거나 화면을 톡 누르세요.','열 번의 기회가 있어요. 통 한가운데에 넣으면 10점, 가장자리는 5점이에요.'],
 [522,'불꽃 피날레','불씨가 빛의 고리에 닿을 때 불꽃을 피워 밤하늘을 물들여요.','PartyPopper',114,'불씨가 고리에 닿을 때 가볍게 흔들거나 화면을 누르세요.','불꽃 20발에 한 번씩 도전해요. 노란 중심은 5점, 바깥 고리는 3점이에요.'],
 [523,'웨이브 점프','서핑 고양이와 파도를 타며 부표를 뛰어넘고 별을 챙겨요.','Waves',85,'가볍게 흔들거나 화면을 누르면 서핑보드가 점프해요.','부표를 공중에서 넘으면 5점, 떠 있는 별을 따면 5점이에요. 파도는 열 번 옵니다.'],
 [524,'과일 바구니','바구니를 움직여 잘 익은 과일을 받아요. 보라색 가시를 조심하세요.','Apple',68,'좌우로 기울이거나 화면을 끌어서 바구니를 옮기세요.','과일 20개가 떨어져요. 과일 한 개는 5점, 가시에 닿으면 3점이 깎여요.'],
 [525,'별빛 스케이트','빙판 위를 미끄러지듯 달려 황금 별을 따라가요.','Snowflake',120,'상하좌우로 기울이거나 화면을 끌어 북극곰을 움직이세요.','별 한 개에 5점씩 모두 20개예요. 다음 별은 작은 점선으로 미리 보여요.']
].map(([id,title,desc,icon,art,...rules])=>({id,title,desc,icon,art:'assets/cards/'+art+'.webp',mins:1,control:id<524?'흔들기':'기울기',dimension:false,rules}))

const css=`
.mv8{position:relative;height:100%;width:100%;display:grid;place-items:center;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden;background:radial-gradient(ellipse at 50% 32%,var(--back),#070d1ddd 86%);font-variant-numeric:tabular-nums;line-height:1.18}
.mv8 *{box-sizing:border-box}
.mv8Panel{width:min(97%,660px);height:min(100%,920px);min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:clamp(6px,1.5dvh,14px);padding:clamp(6px,1.7dvh,16px) 6px max(8px,env(safe-area-inset-bottom))}
.mv8Stats,.mv8Info,.mv8Key{display:flex;justify-content:space-between;align-items:center;gap:8px}
.mv8Stats{font-size:clamp(15px,2.3dvh,22px);font-weight:730}
.mv8Stats b{font-size:clamp(25px,4.1dvh,36px);font-weight:920;color:var(--tint);letter-spacing:-.04em}
.mv8Stats time{width:64px;text-align:right}
.mv8Timer{height:5px;background:#ffffff26;border-radius:10px;overflow:hidden;margin:7px 0 0}
.mv8Timer i{display:block;width:100%;height:100%;background:var(--tint);transform-origin:left;border-radius:inherit}
.mv8Box{position:relative;display:grid;place-items:center;min-height:0;min-width:0;container-type:size;touch-action:none}
.mv8Field{display:block;width:min(100%,87.5cqh);height:auto;aspect-ratio:7/8;max-width:100%;max-height:100%;border-radius:23px;box-shadow:0 0 0 1px #ffffff42,0 14px 28px #0005}
.mv8Intro{position:absolute;inset:0;display:grid;justify-items:center;align-content:center;gap:12px;text-align:center;pointer-events:none;z-index:1;background:radial-gradient(ellipse,#0c143ad6 12%,#060a2170 46%,transparent 77%);color:white;text-shadow:0 3px 10px #060819}
.mv8Intro b{font-size:clamp(52px,14dvh,110px);font-weight:900;letter-spacing:-.06em;color:var(--tint)}
.mv8Intro span{font-size:clamp(16px,2.7dvh,26px);font-weight:830}
.mv8Info{padding:0 4px;margin-bottom:8px;font-size:clamp(13px,2.15dvh,17px);color:#c8d7f6}
.mv8Info strong{color:#fff}
.mv8Info span{font-size:.89em;flex:none}
.mv8 .mv8Key{display:flex;justify-content:center;gap:10px;min-height:clamp(48px,8.3dvh,76px);width:100%;padding:9px;border:1px solid #ffffff50;border-radius:17px;background:var(--tint);color:#08132a;font-size:clamp(19px,3.1dvh,27px);font-weight:870;transition:.13s;touch-action:none}
.mv8 .mv8Key.hot{box-shadow:0 0 20px var(--tint),inset 0 0 0 3px white}
.mv8 .mv8Key:active{transform:scale(.98)}
.mv8 .mv8Tilt{background:#162642aa;color:var(--tint);font-size:clamp(16px,2.5dvh,22px);border-color:var(--tint)}
@media(orientation:landscape) and (max-height:615px){
 .mv8Panel{width:min(100%,780px);grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr;gap:12px;align-items:center;padding:9px 12px}
 .mv8Box{height:100%;grid-column:1;grid-row:1/3}
 .mv8Panel header{grid-column:2}
 .mv8Panel .mv8Bottom{grid-column:2}
 .mv8Info{flex-wrap:wrap;justify-content:center}
 .mv8Stats{gap:3px;font-size:14px}
 .mv8Stats time{width:40px}
}
@media(max-width:359px){.mv8Info{font-size:12px}}
`
const tau=Math.PI*2
const clip=(v,a,b)=>Math.max(a,Math.min(v,b))
const themes=[
 ['#ffdd70','#591653','통 아래에서 옥수수를 튀겨요','팝콘 튀기기'],
 ['#83edff','#29185a','불씨가 고리에 올 때 터뜨려요','불꽃 터뜨리기'],
 ['#ffdc77','#004567','부표 앞에서 점프하세요','보드 점프'],
 ['#b5f679','#175451','보라색 가시를 피하세요','↔ 바구니 움직이기'],
 ['#9afdf0','#0a3877','큰 황금 별을 따라가세요','✥ 빙판을 달려요']
]

function brush(c){
 const pi=Math.PI
 const box=(x,y,w,h,color,r=0)=>{c.fillStyle=color;if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)}
 const circle=(x,y,r,color,ry=r,a=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,ry,a,0,tau);c.fill()}
 const poly=(color,...pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=color;c.fill()}
 const line=(color,width,...pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
 const grad=(a,b,...colors)=>{const g=c.createLinearGradient(0,a,0,b);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 const glow=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');circle(x,y,r,g)}
 const ring=(x,y,r,color,w=2)=>{c.beginPath();c.arc(x,y,r,0,tau);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 function star(x,y,r,col='#ffe66e',angle=0,n=5,inner=.53){
  const pts=[]
  for(let j=0;j<2*n;j++){const a=angle+pi*j/n,rad=j%2?r*inner:r;pts.push(x+Math.sin(a)*rad,y-Math.cos(a)*rad)}
  poly(col,...pts)
 }
 function jewel(x,y,r,a=0){
  glow(x,y,r*1.96,'#ffe96880')
  star(x,y+2,r*1.04,'#bc5e19',a)
  star(x,y,r,'#fffab2',a)
  star(x,y,r*.8,grad(y-r,y+r,'#fff89e','#ffb217','#ff9415'),a)
  star(x-r*.3,y-r*.15,r*.24,'#fff',0,4,.23)
 }
 function label(x,y,s,col='#fff',size=21){
  c.textAlign='center';c.textBaseline='middle';c.font='850 '+size+'px Pretendard, sans-serif'
  c.strokeStyle='#0a1839a8';c.lineWidth=4;c.strokeText(s,x,y)
  c.fillStyle=col;c.fillText(s,x,y)
 }
 return {c,circle,box,grad,poly,line,glow,star,ring,jewel,label}
}
function background(p,k){
 const {box,circle,grad,star,glow,line,poly,ring}=p
 const color=[
  ['#321753','#b42867','#f99548'],
  ['#08082c','#371454','#ff716d'],
  ['#168ce3','#7ae8ff','#ffe1aa'],
  ['#279be0','#78dbe9','#ffda94'],
  ['#062451','#1b6bc4','#5bcce8']
 ][k]
 box(0,0,420,480,grad(0,480,...color))
 function cloud(x,y,size){
  for(const [dx,r] of [[-.53,.22],[-.23,.34],[.12,.5],[.53,.29]])circle(x+dx*size,y-r*size/2,size*r,'#ffffffcc',size*r*.76)
  box(x-.7*size,y,size*1.45,size*.17,'#ffffffcc',8)
 }
 if(k<2){
  for(let j=0;j<90;j++){
   const x=j*137%420,y=(j*43+j*j*7)%385
   if(j%11)circle(x,y,j%3?.9:1.8,'#fff8fa99')
   else star(x,y,5,'#fff6dfad',.2,4,.2)
  }
 }
 if(k===0){
  const x=350,y=210
  for(let j=0;j<12;j++){
   const a=tau*j/12,X=x+Math.cos(a)*125,Y=y+Math.sin(a)*125
   line('#ffcec348',2,x,y,X,Y)
   box(X-11,Y,22,14,'#ffb95942',5)
   circle(X,Y,3,'#fff4b6')
  }
  ring(x,y,125,'#ffd5be74',5);ring(x,y,110,'#ffefad54')
  poly('#34145477',-60,380,72,172,221,380)
  poly('#601147bb',-60,380,72,172,40,380)
  poly('#601147bb',120,380,72,172,196,380)
  line('#ffada9',2,72,201,72,150)
  poly('#ff5575',72,150,105,157,72,164)
  for(let i=0;i<=14;i++){
   const left=i*30,right=left+30
   poly(i%2?'#fff5db':'#f84e5c',left,0,right,0,right+16,32,left-16,32)
   circle(left+15,31,15,i%2?'#ffdccf':'#ce2150',10)
   glow(left+15,48,15,'#ffe878ac');circle(left+15,48,3,'#fff2aa')
  }
  box(0,382,420,98,grad(382,480,'#522858','#170e32'))
  box(0,380,420,7,'#ff9b5b');box(0,380,420,2,'#fff6a1')
  for(let i=0;i<14;i++)line('#ffaadd30',1,210+(i-7)*34,386,210+(i-7)*57,480)
 }else if(k===1){
  glow(342,63,84,'#fffae772');circle(342,63,22,'#fff8e6');circle(350,58,21,'#29133d')
  for(let l=1;l<=3;l++){
   const col=['','#7b2776','#401459','#191040'][l]
   for(let j=0;j<20;j++){
    const x=j*25-18,y=310+l*31-(j*31*l)%66
    box(x,y,25,480-y,col)
    if(j%3===0)line(col,3,x+12,y,x+12,y-20)
    for(let u=0;u<3;u++)for(let v=0;v<10;v++)if((u*7+v+j*l)%5<2)box(x+u*6+4,y+6+v*10,3,5,l===3?'#ffb68676':'#ffba7744')
   }
  }
  box(0,428,420,52,grad(428,480,'#3b1962','#1b0b35'))
  for(let i=0;i<80;i++)box((i*167)%420,(i*37)%48+429,8,1,'#fe9ed340')
 }else if(k===2||k===3){
  glow(315,102,120,'#fffabcad');circle(315,102,47,'#ffffd9')
  cloud(83,93,95);cloud(235,142,48);cloud(388,54,55)
  for(let i=0;i<18;i++)circle(420-38*i,314+30*Math.cos(i),82,k===2?'#2eabac':'#58b982')
  if(k===2){
   for(let j=0;j<20;j++)circle(430-38*j,345-18*Math.sin(j),74,'#137585')
   for(let j=0;j<3;j++){
    const x=j*110+15,y=255-24*j
    line('#19477b',6,x,y+44,x+4,y+11,x+10,y)
    for(let d=0;d<6;d++){let a=d*Math.PI/3;circle(x+10+12*Math.cos(a),y+9*Math.sin(a),20,'#145d6b',4,a)}
   }
   box(0,303,420,177,grad(303,480,'#34cad1','#0877c4','#053980'))
   for(let j=0;j<55;j++)box(j*113%420,306+j*29%170,16,2,'#b2fff47d',2)
  }else{
   for(let j=0;j<13;j++)circle(440-46*j,381+26*Math.sin(j),97,'#348565')
   box(0,395,420,85,grad(395,480,'#99d656','#59af60'))
   for(const x of [32,218,390]){
    box(x-10,280,20,126,'#855038',3)
    for(let i=0;i<6;i++)circle(x+Math.cos(i)*38,292+Math.sin(i)*32,46,'#207e57')
    for(let i=0;i<11;i++)circle(x+i*41%110-52,221+i*17%94,22,'#7dd33565')
    for(let i=0;i<10;i++)circle(x+i*51%120-56,253+i*53%75,5,'#f78851a8')
   }
   for(let j=0;j<40;j++){circle(j*21%420,405+j*47%65,2,'#ffffa2')}
  }
 }else{
  for(let j=0;j<42;j++)star(j*41%420,j*61%480,3+j%5,'#c9ffffa6',0,6,.3)
  box(10,10,400,460,'#9afeffff',68);box(13,13,394,454,'#3458a3',66)
  box(18,18,384,444,grad(18,462,'#4a98de','#acebff','#558de9'),62)
  for(let j=0;j<84;j++){
   const x=30+(j*1023%347),y=51+(j*923%389)
   line('#e8f3ff30',1,x,y,clip(x+(j%2?1:-1)*(j%77),27,393),y-j%29)
  }
  for(let j=0;j<2;j++){
   line('#4283df77',5,18,130+j*220,402,130+j*220)
   for(let a=0;a<2;a++){ring(112+a*196,86+j*308,29,'#7f4eae51',3);circle(112+a*196,86+j*308,4,'#7f4eae51')}
  }
  line('#e8617649',3,18,240,402,240)
  ring(210,240,58,'#3183d55f',4);star(210,240,44,'#e9fdff68',0,6,.25)
 }
}


// Reach the bucket by matching the horizontal axis before the pan fires.
function popcorn(p,bus){
 const {c,poly,box,grad,circle,line,glow,star,label}=p
 const targets=[210,110,296,164,251,104,290,217,134,245]
 let shot=null,round=-1,count=0
 const pan=(t)=>210-(round%2?1:-1)*164*Math.cos(Math.PI*t/(2.32-.075*round))
 function puff(x,y,r){
  circle(x,y+3,r*1.15,'#ee8329')
  for(let i=0;i<5;i++)circle(x+Math.sin(i*1.257)*r*.66,y+Math.cos(i*1.257)*r*.66,r*.65,i%2?'#fff9cc':'#fff')
  circle(x,y,r*.55,'#ffcd43')
 }
 function check(t){
  const index=Math.min(9,Math.floor(t/2.9))
  if(index!==round){round=index;shot=null}
  return t-round*2.9
 }
 function press(t){
  const phase=check(t)
  if(shot||phase>2.25)return
  const x=pan(phase),delta=Math.abs(x-targets[round])
  shot={x,t,points:delta<29?10:delta<54?5:0,done:false}
  bus.spray(x,348,'#ffe272',12)
 }
 function step(t){
  check(t)
  if(shot&&!shot.done&&t-shot.t>=.535){
   shot.done=true
   if(shot.points)count++
   bus.award(shot.points,shot.x,179,shot.points?'#ffe773':'#fff')
  }
 }
 function draw(t){
  const phase=check(t),x=targets[round],z=shot?shot.x:pan(phase),gap=Math.abs(z-x)
  const mode=gap<29?'#ffe458':gap<54?'#74ffe0':'#ffffff81'
  bus.cue((round+1)+' / 10',!shot&&gap<54&&phase<=2.25)
  if(!shot){
   box(x-54,182,108,175,'#fff9ab11')
   box(x-29,182,58,175,'#ffe6762a')
   for(let i=0;i<9;i++)box(z-1,199+i*14,3,7,mode,2)
   poly(mode,z,193,z-6,204,z+6,204)
  }
  const rise=shot?(t-shot.t)/.535:-1
  const px=z,py=353-177*rise-692*rise*(1-rise)
  if(shot&&rise>=0&&rise<1.12)puff(px,py,15)
  if(shot&&rise>=1&&!shot.points&&rise<2)puff(px,py,15)
  c.save()
  c.translate(x,178+(shot?.points&&rise>=1?Math.max(0,1.3-rise)*23:0))
  circle(0,0,57,'#882133',9)
  if(!shot?.done)glow(0,0,74,mode.slice(0,7)+'58')
  for(let j=0;j<Math.min(16,count+6);j++)puff((j*37%91)-44,-4-j*61%12,10)
  poly(grad(0,95,'#ff576c','#bf1730'),-55,0,55,0,43,92,-43,92)
  for(let k=-5;k<5;k+=2)poly('#fff1d4',k*10,0,k*10+10,0,k*8+8,92,k*8,92)
  box(-61,-6,122,12,'#ffeed2',6);box(-57,-3,114,5,'#ff9152',3)
  box(-46,88,92,7,'#ffedd0',4)
  circle(0,46,28,'#f9ca4a');circle(0,46,24,'#711a36')
  star(0,46,21,'#ffda35')
  c.restore()
  const jolt=shot?9*Math.max(0,1-(t-shot.t)*9):0
  glow(z,366,50,'#ff8d52af')
  box(z-38,360+jolt,76,24,grad(360,384,'#5a74b7','#130f29'),11)
  box(z-43,356+jolt,86,8,'#ffeace',5)
  if(!shot)circle(z,347,10,grad(337,356,'#fff362','#fa9b1a'),12,.25)
  circle(z,389,38,'#1e082786',7)
  label(210,433,shot?(shot.done?(shot.points?'바삭!':'다음 기회에'):'팡!'):phase>2.25?'다음 통 준비':gap<29?'지금!':'통에 맞춰요',gap<29?'#ffea73':'#fff',22)
 }
 return {draw,step,press,time:29}
}

function fireworks(p,bus){
 const {circle,star,glow,line,ring,label}=p
 const hues=['#77ffee','#ffc25b','#fe71ce','#84aaff']
 let burst=-1
 function pos(t){
  const n=Math.min(19,Math.floor(t/1.5)),u=t-1.5*n
  const x=67+(n*113+51)%290,y=119+(n*67)%145
  const peak=.86+(n*19%29)/100
  const h=(434-y)/peak
  return {n,x,y,d:(peak-u)*h,cy:434-u*h,outer:h*.245,inner:h*.135}
 }
 function press(t){
  const {n,x,d,cy,outer,inner}=pos(t)
  if(n===burst)return
  burst=n
  const points=Math.abs(d)<=inner?5:Math.abs(d)<=outer?3:0
  const color=hues[n%4]
  if(points){
   bus.spray(x,cy,color,58,2)
   bus.spray(x,cy,'#ffefad',28,1.3)
  }
  bus.award(points,x,clip(cy,78,380),points?color:'#fff')
 }
 function draw(t){
  const {n,x,y,d,cy,outer,inner}=pos(t),color=hues[n%4],hit=n===burst
  bus.cue((n+1)+' / 20',!hit&&Math.abs(d)<=outer)
  for(let i=0;i<5;i++)star((40+i*80)%420,59+Math.sin(t*4+i*8)*16,2.4*Math.cos(t*4+i)+5,color,.3,4,.2)
  if(hit)return
  circle(x,y,outer,'#93faff34')
  ring(x,y,outer,color,3)
  circle(x,y,inner,'#ffe4774f')
  ring(x,y,inner,'#ffe477',4)
  for(let j=0;j<8;j++){
   const a=t+j*tau/8,r=outer+7
   circle(x+Math.sin(a)*r,y+Math.cos(a)*r,2,color)
  }
  for(let j=0;j<12;j++)line('#ffffff33',1.5,x,434-(434-y)/12*j,x,428-(434-y)/12*j)
  for(let j=0;j<20;j++){
   const yy=cy+j*5
   if(yy<440)circle(x+Math.sin(t*18+j*4)*j*.38,yy,(20-j)*.28,j%2?'#fff9a4':color)
  }
  glow(x,cy,39,color+'ba');star(x,cy,18,'#fff',t*3,4,.4);circle(x,cy,6,'#fff49f')
  if(Math.abs(d)<=inner)label(210,389,'지금!','#ffffae',25)
 }
 return {draw,press,time:30}
}

function animal(p,x,y,bear,angle){
 const {c,circle,line,poly,box,grad}=p
 const body=bear?'#f1fbff':'#ffac44',ear=bear?'#a2c5e2':'#ed6662'
 c.save();c.translate(x,y);c.rotate(angle)
 for(const side of [-1,1]){
  if(bear){
   circle(side*16,-11,7,'#e3f4ff')
   circle(side*16,-11,4,ear)
  }else{
   poly(body,side*22,-5,side*18,-29,side*5,-17)
   poly(ear,side*18,-12,side*16,-23,side*10,-15)
  }
  line(body,9,side*8,18,side*26,13+side*3)
  line('#273967',6,side*8,30,side*13,36)
  line('#f5feff',4,side*8,29,side*13,34)
 }
 circle(0,20,14,bear?'#2169ca':'#ff525b',13)
 poly(bear?'#ff4174':'#40fee1',-11,10,-39,6,-27,13,-39,17,-10,17)
 circle(0,-2,23,grad(-21,18,'#fff',body,body),19)
 circle(0,5,14,'#fff5e3',10)
 if(!bear){
  box(-21,-9,42,6,'#0e2553',2)
  for(const s of [-1,1]){
   circle(s*10,-4,9,'#0d2345',8)
   line('#a7fbff',2,s*10-4,-4,s*10,-8)
  }
 }else{
  for(const s of [-1,1]){circle(s*10,-4,3,'#152652',4);circle(s*15,2,3,'#ff9daa',2)}
 }
 circle(0,3,3.8,'#23142a',2.6)
 line('#502c48',1.7,-4,8,0,10,4,8)
 c.restore()
}

function surf(p,bus){
 const {c,grad,box,poly,line,circle,jewel,glow}=p
 const events=Array.from({length:10},(_,i)=>({time:i*2.82+1.79,speed:181+9*i}))
 const px=100
 let launched=-10
 function jump(t){
  const age=t-launched
  return Math.max(0,634*age-655*age*age)
 }
 function press(t){
  if(jump(t)>0)return
  launched=t;bus.spray(px,363,'#93ffff',14,.65)
 }
 function step(t){
  for(const o of events){
   const delta=t-o.time,sep=o.speed*delta,h=jump(t)
   if(!o.star&&Math.hypot(sep,147-h)<37){
    o.star=true;bus.award(5,px,157,'#ffdc54')
   }
   if(!o.passed&&delta>=0){
    o.passed=true
    if(h>62)bus.award(5,px,261,'#82fff4')
    else bus.award(0,px,278,'#fff')
   }
  }
 }
 function draw(t){
  const n=events.filter(o=>o.passed).length
  bus.cue('파도 '+n+' / 10',events.some(o=>o.time-t<.72&&o.time-t>.33))
  for(let j=0;j<2;j++){
   const y=330+j*24
   c.beginPath()
   for(let x=0;x<=430;x+=7)c.lineTo(x,y+(j+2)*Math.sin(x*.039+t*5+j*3))
   c.lineTo(422,390);c.lineTo(0,390);c.closePath()
   c.fillStyle=grad(y-9,390,'#ffffff','#41f3e7','#1178bd');c.fill()
  }
  for(const o of events){
   const x=px+(o.time-t)*o.speed
   if(x< -40||x>465)continue
   const y=351+3*Math.sin(3*t)
   glow(x,y,43,'#faed83aa')
   circle(x,y+3,25,'#07589e77',6)
   box(x-7,y-46,14,27,'#ff5854',5);circle(x,y-45,8,'#fffc91')
   poly('#fe4d3e',x-10,y-35,x+10,y-35,x+20,y-3,x-20,y-3)
   box(x-15,y-23,30,8,'#fff9d4',3);box(x-21,y-8,42,10,'#ff9e23',4)
   if(!o.star)jewel(x,171,20,t)
  }
  const h=jump(t)
  for(let i=0;i<33;i++){
   const q=(t*2.3+i*.301)%1
   circle(81-q*88,360-65*q*(1-q)*(i%4),3*(1-q),'#fff')
  }
  circle(px,363,47-h*.16,'#072e6682',6)
  c.save();c.translate(px,359-h);c.rotate(h?clip((t-launched-.5)*.8,-.35,.35):-.05)
  circle(0,3,44,'#053363',8);circle(0,0,43,'#ff6a54',7);circle(0,-2,36,'#ffe772',4)
  animal(p,0,-40,false,.07)
  c.restore()
  for(let i=0;i<42;i++)line('#c2ffff77',2,(i*103-t*73+4200)%440-20,387+i*3%89,(i*103-t*73+4200)%440-4,387+i*3%89)
 }
 return {draw,step,press,time:28.2}
}


function orchard(p,bus){
 const {grad,circle,line,box,poly,glow,star}=p
 const xs=[80,215,336,195,76,264,330,130,278,194,295,65,184,338,97,267,345,148,280,90]
 const drops=[]
 xs.forEach((x,i)=>{
  const at=1.86+i*1.4,span=1.8-i*.035
  drops.push({x,at,span,i})
  if(i>=4&&i%2===0){
   const last=xs[i-1]
   const avoid=x>last?Math.max(43,last-100):Math.min(377,last+100)
   drops.push({x:avoid,at:at-.55,span,hazard:true,i})
  }
 })
 let basket=210,vx=0,taken=0,engaged=false
 function step(t,dt){
  const target=bus.axes(t)
  if(target.pointer||Math.abs(target.x)>.05)engaged=true
  const v=target.pointer?clip((target.x-basket)*13,-560,560):target.x*540
  vx+=(v-vx)*(1-Math.exp(-dt*21))
  basket=clip(basket+vx*dt,47,373)
  for(const d of drops){
   if(d.gone||d.at>t)continue
   d.gone=true
   const hit=engaged&&Math.abs(basket-d.x)<(d.hazard?47:55)
   if(hit){
    if(!d.hazard)taken++
    bus.award(d.hazard?-3:5,d.x,377,d.hazard?'#ff83b9':'#fff4ac')
   }
  }
 }
 function draw(t){
  bus.cue('과일 '+taken+' / 20',false)
  for(const d of drops){
   const u=1+(t-d.at)/d.span
   if(u<0||d.gone)continue
   const x=d.x,y=-27+413*(.24*u+.76*u*u)
   if(d.hazard){
    star(x,y,24,'#5f216b',t*3,10,.7)
    circle(x,y,15,grad(y-17,y+17,'#ce62e7','#551767'))
    line('#ffcae7',3,x-10,y-5,x-4,y-1);line('#ffcae7',3,x+10,y-5,x+4,y-1)
    line('#fff',2,x-5,y+7,x,y+4,x+5,y+7)
   }else{
    const hue=['#ff3149','#ff8215','#faf445'][d.i%3]
    glow(x,y,30,'#ffffddbf')
    circle(x,y+1,19,'#c44a1a',20)
    circle(x,y-2,19,grad(y-21,y+16,'#fff6af',hue,hue),18)
    circle(x-6,y-9,5,'#ffffffa8',3,-.8)
    line('#662d1e',4,x,y-16,x-2,y-25)
    circle(x+6,y-25,10,'#13883f',4,-.46)
   }
   circle(x,411,u*14,d.hazard?'#65128361':'#313c2855',4)
  }
  const x=basket,y=391
  circle(x,y+48,57,'#164c483f',8)
  box(x-40,y+3,80,43,grad(y,y+43,'#ed9b2c','#a0491f'),13)
  for(let i=-3;i<=3;i++)box(x+i*11-4,y,8,41,'#ffdf8666',3)
  for(let j=1;j<=2;j++)box(x-40,y+j*13,80,7,'#ffb741',4)
  box(x-47,y-6,94,12,'#ffd068',6)
  box(x-44,y-3,88,3,'#fff0ac',1)
  circle(x,y+20,14,'#f9e8b5')
  star(x,y+20,11,'#e8592e')
 }
 return {draw,step,time:29.3}
}

function skate(p,bus){
 const {c,jewel,ring,circle,line,star,glow}=p
 const route=[[320,186],[224,77],[103,133],[78,298],[172,396],[323,354],[208,280],[152,139],[301,111],[359,235],[267,386],[124,382],[89,220],[220,225],[280,95],[146,88],[67,235],[176,333],[313,298],[206,210]]
 let n=0,x=210,y=236,vx=0,vy=0
 const trail=[]
 let last=-1
 function step(t,dt){
  const input=bus.axes(t)
  const dx=input.x-(input.pointer?x:0),dy=input.y-(input.pointer?y:0),len=Math.max(Math.hypot(dx,dy),input.pointer?52:1)
  const a=1-Math.exp(-(input.pointer?10:6)*dt)
  vx+=(dx/len*312-vx)*a
  vy+=(dy/len*312-vy)*a
  x+=vx*dt;y+=vy*dt
  if(x<49||x>371)vx*=-.36
  if(y<55||y>419)vy*=-.36
  x=clip(x,49,371);y=clip(y,55,419)
  if(t-last>.03){
   trail.push({x,y:y+24,t})
   while(trail[0]&&t-trail[0].t>1.4)trail.shift()
   last=t
  }
  if(n<20&&Math.hypot(route[n][0]-x,route[n][1]-y)<38){
   bus.award(5,...route[n],'#ffeb71');n++
  }
 }
 function draw(t){
  bus.cue('별 '+n+' / 20',false)
  for(let i=1;i<trail.length;i++){
   const a=trail[i-1],b=trail[i]
   c.globalAlpha=.73*i/trail.length
   for(const d of [-7,7])line('#f6ffff',2.6,a.x+d,a.y,b.x+d,b.y)
  }
  c.globalAlpha=1
  if(route[n]){
   const [tx,ty]=route[n],next=route[n+1]
   if(next){
    c.setLineDash([3,8]);line('#15509599',2,tx,ty,...next);c.setLineDash([])
    star(...next,11,'#fafaffbd')
   }
   ring(tx,ty,27+Math.sin(t*6)*3,'#fffadebd',2)
   jewel(tx,ty,24,t*.6)
  }
  circle(x,y+25,24,'#1956997d',7)
  glow(x,y+4,34,'#64fafa66')
  animal(p,x,y-7,true,.18*vx/312)
 }
 return {draw,step,time:31,complete:()=>n===20}
}

export function mount(ctx){
 const {game,root,finish,signal,sensors,sound=()=>{},progress}=ctx
 const k=game.id-521,[tint,back,hint,action]=themes[k]
 const shake=k<3
 root.innerHTML=`<style>${css}</style><section class="mv8" style="--tint:${tint};--back:${back}">
  <div class="mv8Panel"><header><div class="mv8Stats"><b>0점</b><span>준비</span><time></time></div>
   <div class="mv8Timer"><i></i></div></header>
   <div class="mv8Box"><canvas class="mv8Field" width="840" height="960" aria-label="${hint}"></canvas>
    <div class="mv8Intro"><b>3</b><span>${hint}</span></div>
   </div>
   <div class="mv8Bottom"><div class="mv8Info"><strong>${hint}</strong><span></span></div>
    ${shake?'<button type="button" class="mv8Key">'+action+'</button>':'<div class="mv8Key mv8Tilt">'+action+'</div>'}
   </div>
  </div></section>`
 const q=s=>root.querySelector('.mv8'+s)
 const field=q('Field'),scene=q('Box'),key=q('Key'),intro=q('Intro'),scoreText=q('Stats b')
 const screen=q('Stats span'),time=q('Stats time'),meter=q('Timer i'),info=q('Info span')
 const c=field.getContext('2d',{alpha:false})
 const bg=document.createElement('canvas');bg.width=840;bg.height=960
 const bc=bg.getContext('2d');bc.scale(2,2);bc.lineCap='round'
 background(brush(bc),k)
 c.scale(2,2);c.lineCap='round';c.lineJoin='round'
 const p=brush(c),particles=[],labels=[],keys=new Set()
 let score=0,ended=false,raf,timeout,held=null,touch=null,xAxis=0,yAxis=0
 let lastPress=-2,sim=0
 const start=performance.now()+2250
 const now=()=>Math.max(0,(performance.now()-start)/1000)
 const set=(el,s)=>{if(el.textContent!==s)el.textContent=s}
 function spray(x,y,color,count,scale=1){
  const life=.5+.14*scale
  for(let j=0;j<count;j++){
   const a=Math.random()*tau,r=scale*(74+Math.random()*130)
   particles.push({x,y,color,dx:r*Math.sin(a),dy:r*Math.cos(a)-55,life:life*(.62+.38*Math.random()),t:sim})
  }
 }
 function award(points,x,y,color){
  if(ended||signal.aborted)return
  const delta=clip(score+points,0,100)-score
  score+=delta
  labels.push({x,y,t:sim,color,text:points>0?'+'+delta:points<0?'가시!':'아깝다!'})
  if(points>0)spray(x,y,color,k===1?6:17)
  sound(points>0?'hit':'lose')
  if(delta){scoreText.textContent=score+'점';progress?.(score)}
 }
 function cue(text,hot){set(screen,text);key.classList.toggle('hot',hot)}
 function axes(t){
  if(touch&&(held!=null||!sensors?.enabled()||t<touch.expires))return touch
  if(keys.size)return {x:+keys.has('ArrowRight')-keys.has('ArrowLeft'),y:+keys.has('ArrowDown')-keys.has('ArrowUp')}
  return sensors?.enabled()?{x:xAxis,y:yAxis}:{x:0,y:0}
 }
 const play=[popcorn,fireworks,surf,orchard,skate][k](p,{spray,award,cue,axes})
 function advance(elapsed){
  while(sim<elapsed){
   const dt=Math.min(1/90,elapsed-sim)
   sim+=dt;play.step?.(sim,dt)
  }
 }
 function press(){
  const t=now()
  if(signal.aborted||ended||t<=0||t>=play.time||t-lastPress<.86||document.querySelector('#modal[open]'))return
  advance(t)
  lastPress=t;play.press?.(t)
 }
 function pointer(e){
  const b=field.getBoundingClientRect()
  touch={x:clip(420*(e.clientX-b.left)/b.width,0,420),y:clip(480*(e.clientY-b.top)/b.height,0,480),pointer:true,expires:now()+.65}
 }
 const panel=q('Panel')
 panel.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return
  if(shake){press();return}
  held=e.pointerId;panel.setPointerCapture(held);pointer(e)
 },{signal})
 panel.addEventListener('pointermove',e=>{if(!shake&&e.pointerId===held)pointer(e)},{signal})
 for(const type of ['pointerup','pointercancel','lostpointercapture'])panel.addEventListener(type,e=>{if(e.pointerId===held)held=null},{signal})
 if(shake)key.addEventListener('click',e=>{if(e.detail===0||!window.PointerEvent)press()},{signal})
 window.addEventListener('keydown',e=>{
  if(signal.aborted||document.querySelector('#modal[open]'))return
  if(shake&&e.code==='Space'){e.preventDefault();if(!e.repeat)press()}
  if(!shake&&e.key.startsWith('Arrow')){e.preventDefault();keys.add(e.key);touch=null}
 },{signal})
 window.addEventListener('keyup',e=>keys.delete(e.key),{signal})
 window.addEventListener('blur',()=>{keys.clear();held=null},{signal})
 const off=sensors?.on(v=>{
  if(shake){if(v.shake)press()}
  else if(Number.isFinite(v.x)&&Number.isFinite(v.y)){xAxis=v.x;yAxis=v.y}
 })
 function finishRound(){
  if(ended||signal.aborted)return
  ended=true
  time.textContent='0초'
  intro.hidden=false;intro.firstElementChild.textContent=score+'점';intro.lastElementChild.textContent='도전 완료'
  timeout=setTimeout(()=>{if(!signal.aborted)finish(score,game.title+' · '+score+'점')},600)
 }
 function frame(stamp){
  if(ended||signal.aborted)return
  const t=(stamp-start)/1000,elapsed=clip(t,0,play.time)
  if(t<0)set(intro.firstElementChild,String(Math.ceil(-t/.75)))
  else intro.hidden=true
  advance(elapsed)
  meter.style.transform='scaleX('+(1-elapsed/play.time)+')'
  set(time,Math.ceil(play.time-elapsed)+'초')
  set(info,(sensors?.enabled()?game.control+' · ':'')+(shake?'화면 터치':'드래그'))
  c.drawImage(bg,0,0,420,480)
  play.draw(elapsed)
  for(let i=particles.length-1;i>=0;i--){
   const b=particles[i],age=sim-b.t
   if(age>b.life){particles.splice(i,1);continue}
   const x=b.x+age*b.dx,y=b.y+age*b.dy+183*age*age
   c.globalAlpha=1-age/b.life
   p.line(b.color,3,x,y,x-b.dx*.028,y-(b.dy+366*age)*.028)
   p.circle(x,y,2,'#fff')
  }
  for(let i=labels.length-1;i>=0;i--){
   const b=labels[i],age=sim-b.t
   if(age>.75){labels.splice(i,1);continue}
   c.globalAlpha=clip(2.4-age*3.2,0,1)
   p.label(clip(b.x,50,370),clip(b.y-age*85,22,450),b.text,b.color,28)
  }
  c.globalAlpha=1
  if(t>=play.time||play.complete?.())return finishRound()
  raf=requestAnimationFrame(frame)
 }
 signal.addEventListener('abort',()=>{ended=true;cancelAnimationFrame(raf);clearTimeout(timeout);off?.()},{once:true})
 frame(performance.now())
}

