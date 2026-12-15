// Original party activities. The shared shell handles round handoffs and score history.
export const games = [
 [38,'파티 믹스','21가지 미니게임에 도전하고 성공 횟수를 예측하세요.',3,'PartyPopper','5종 랜덤 또는 21종 전체를 골라요. 시작 전 성공 횟수를 예측하세요.','화면의 안내를 읽고 준비가 되면 도전하세요. 매 경기마다 선수를 바꿔도 돼요.','성공 비율로 최대 90점, 예측이 맞으면 10점을 더 받아요.'],
 [58,'코어 릴레이','팀원과 교대하며 끊어진 에너지 회로를 연결하세요.',1,'Cable','왼쪽 전원부터 오른쪽 별까지 빛의 길을 이으세요.','타일을 누르면 시계 방향으로 회전해요. 빛나는 선이 연결된 구간이에요.','60초 안에 세 판을 완성하세요. 한 판이 끝날 때마다 다음 선수에게 넘겨요.'],
 [68,'짝꿍 텔레파시','서로 고른 답을 가리고 취향이 얼마나 통하는지 확인해요.',2,'Handshake','두 사람이 한 화면을 번갈아 사용해요. 첫 번째 사람이 다섯 가지 질문에 답해요.','화면을 넘긴 뒤 두 번째 사람도 혼자 답을 고르세요.','겹치는 취향마다 20점이에요. 다른 답을 고른 이유도 함께 이야기해 보세요.'],
 [74,'오로라 서바이벌','빛의 궤도를 돌며 운석을 피하고 수정을 모아요.',1,'Rocket','원하는 궤도의 칸을 누르거나 키보드 좌우 방향키로 회전해요.','빨간 운석을 피하고 파란 수정을 모으세요. 여섯 번째마다 도착 전 빛이 사라져요. 운석에 세 번 부딪히면 비행이 끝나요.','총 24개 구간에서 안전하게 통과하면 2점, 수정까지 얻으면 추가 2점이에요. 완주하면 4점이 더해져요.'],
 [78,'룰렛 미션','룰렛이 정한 방식으로 친구에게 비밀 단어를 설명하세요.',3,'Dices','한 명은 설명하고 나머지 팀원은 단어를 추리하세요. 설명자만 화면을 봐요.','룰렛으로 설명 방법을 정해요. 단어를 확인한 순간부터 20초가 주어져요.','맞히면 성공, 규칙을 어기면 패스하세요. 다섯 판 동안 설명자를 교대하세요.'],
 [94,'세 단어 극장','엉뚱한 단어 세 개로 25초짜리 즉흥극을 만들어요.',3,'Drama','배우와 관객을 정하세요. 장르와 단어 3개가 공개되면 즉흥극을 시작해요.','25초 안에 세 단어를 모두 넣어 이야기의 결말까지 연기해요.','관객이 실제로 들은 단어와 결말을 체크하세요. 세 번의 공연에서 총 12개 항목을 평가해요.'],
 [109,'핑거 터보','빛나는 패드를 빠르게 누르고 콤보를 이어요.',1,'Fingerprint','왼손은 D, 오른손은 K를 사용하세요. 터치 화면에서는 패드를 누르면 돼요.','18초 동안 불이 켜진 쪽을 눌러요. 다음 순서도 미리 볼 수 있어요.','정확하게 누르면 2점, 틀리면 1점이 깎여요. 100점에 도달하면 바로 종료돼요.'],
 [114,'DJ 펄스','비트를 기억하거나 음악 퀴즈를 풀고 무대를 채워요.',2,'Disc3','비트 기억 모드에서는 불이 켜지는 순서를 기억해요. 음악 퀴즈 모드에서는 소리와 그래픽을 비교해요.','패드가 활성화되면 같은 순서로 눌러요. 키보드 D, F, J, K도 사용할 수 있어요.','비트 기억은 한 음에 4점이에요. 음악 퀴즈는 네 문제에 60점, 마지막 공연에 40점이 걸려요.'],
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
 root.innerHTML='<section class="pt"><div class="pt-main"><div class="pt-top"></div><div class="pt-stage"></div></div></section>'
 const $=s=>root.querySelector(s), top=$('.pt-top'), stage=$('.pt-stage')
 let handle=()=>{},keymap={},tick=null,frame=0,done=false,ac=null,previous,active=true
 function audio(){
  if(ctx.muted())return
  try{let Audio=window.AudioContext||window.webkitAudioContext
   if(Audio&&!ac)ac=new Audio()
   if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})
  }catch{}
 }
 function note(hz,len=.16,type='sine',volume=.09,to=hz){
  if(!ac||ctx.muted()||done)return
  let t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain()
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(to,t+len)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len)
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len+.02)
 }
 function stop(){tick=null;if(frame)cancelAnimationFrame(frame);frame=0}
 function cleanup(){stop();done=true;unsub?.();unsub=null;if(ac){ac.close().catch(()=>{});ac=null}}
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
 function act(k){if(!done&&k!=null){audio();handle(k)}}
 stage.addEventListener('click',ev=>{const b=ev.target.closest('[data-pt]');if(b&&!b.disabled)act(b.dataset.pt)},{signal})
 document.addEventListener('keydown',e=>{
  if(done||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!root.isConnected||document.querySelector('dialog[open]')?.contains(root)===false)return
  const k=keymap[e.key]??keymap[e.key.toLowerCase()]??keymap[e.code?.replace(/^Key/,'').toLowerCase()]
  if(k!=null){e.preventDefault();if(!e.repeat)act(String(k))}
 },{signal})
 document.addEventListener('visibilitychange',()=>{active=!document.hidden;previous=performance.now()},{signal})
 const range=(n,list)=>Object.fromEntries(list.map((k,i)=>[k,i%n]))
 const motionText={74:'좌우로 기울여 궤도 이동',78:'가볍게 흔들어 룰렛 돌리기',109:'왼쪽은 D, 오른쪽은 K',114:'왼쪽 D · 아래 F · 위 J · 오른쪽 K',124:'누를 방향으로 기울이기'}
 const id=ctx.game.id
 if(ctx.sensors?.on&&motionText[id]){
  const info=document.createElement('div')
  info.className='pt-motiontip'
  info.textContent='기울이기 · '+motionText[id]+' · 가운데로 돌아오면 다시 입력'
  if(id===78)info.textContent='모션 · '+motionText[id]
  info.hidden=!ctx.sensors.enabled?.()
  $('.pt-main').append(info)
  let previousDir=-1,last=0
  unsub=ctx.sensors.on(({x=0,y=0,shake=false})=>{
   if(!active||done||!root.isConnected||document.querySelector('dialog[open]')?.contains(root)===false)return
   info.hidden=ctx.sensors.enabled?.()===false
   if(info.hidden)return
   if(id===78){if(shake&&$('.pt-wheel')&&$('.pt-go')&&!$('.pt-go').disabled)act('go');return}
   if(id===74||id===109)y=0
   const mag=Math.max(Math.abs(x),Math.abs(y)),now=performance.now()
   if(mag<.23){previousDir=-1;return}
   if(mag<.43)return
   const d=Math.abs(x)>=Math.abs(y)?(x<0?0:3):(y<0?2:1)
   if(previousDir===d&&(id!==74||now-last<370))return
   if(previousDir!==-1&&now-last<145)return
   previousDir=d;last=now
   if(id===74){if($('.pt-comet i'))act(d===0?'L':'R');return}
   const k=id===109?(d===0?0:1):d
   const node=$('[data-pt="'+k+'"]')
   if(node&&!node.disabled&&(id!==124||node.closest('.pt-steps'))&&(id!==114||node.closest('.pt-pads')))act(String(k))
  })
 }
 const api={show,stop,timer,finish,ctx,$,top,stage,note,range,act}
 ;({38:party,58:circuit,68:pairs,74:flight,78:roulette,94:drama,109:fingers,114:dj,124:dance})[ctx.game.id](api)
}

export const miniList=[
 ['빠른 덧셈','계산 결과를 고르세요.'],['별을 세어라','별 모양의 개수를 세어 보세요.'],['다른 하나','나머지와 다른 기호를 찾으세요.'],
 ['숫자 계단','작은 수부터 큰 수까지 차례로 누르세요.'],['색의 함정','글자의 뜻은 무시하고 글자에 칠해진 색을 고르세요.'],['거울 문자','주어진 낱말을 거꾸로 읽은 것을 찾으세요.'],
 ['번쩍 기억','세 칸이 차례로 빛나요. 빛난 순서대로 누르세요.'],['저스트 타임','움직이는 바늘이 하늘색 안에 들어오면 멈추세요.'],['쾌속 노 젓기','왼쪽부터 양쪽을 번갈아 12번 누르세요.'],
 ['초록 신호','초록색 출발 신호가 켜지고 0.7초 안에 버튼을 눌러요.'],['짝 뒤집기','같은 기호를 찾아 세 쌍을 모두 열어 보세요.'],['한정 추리','1부터 20 사이의 비밀 수를 다섯 번 안에 찾으세요.'],
 ['반대 방향','차례대로 보이는 화살표의 반대 방향을 누르세요.'],['별자리','잠깐 보이는 별 세 개의 위치를 기억하고 모두 누르세요.'],['텐 메이커','합이 10이 되는 서로 다른 카드 두 장을 고르세요.'],
 ['초성 사전','초성과 일치하는 낱말을 고르세요.'],['순간 이동','빛나는 과녁이 옮겨 다녀요. 네 번 맞혀 보세요.'],['가장 큰 값','계산 결과가 가장 큰 식을 고르세요.'],
 ['홀짝 릴레이','숫자를 보고 홀수와 짝수를 네 번 구분하세요.'],['스위치','누른 칸과 상하좌우 이웃이 바뀌어요. 모든 불을 꺼 보세요.'],['단어 체인','마지막 글자로 시작하는 단어를 연달아 세 번 찾으세요.']
 ]

function party({show,stop,timer,finish,ctx,$,stage,top}){
 const catalog=miniList
 const direct=Number.isInteger(ctx.game.mini)
 let deck=[],n=0,hits=0,guess=0,total=5,solo=false,series=5
 const scores=()=>total===5?['0~2회','3~4회','5회']:['0~9회','10~16회','17~21회']
 const badge=()=>direct?'개별 도전':solo?'종목 연습':'도전 '+(n+1)+' / '+total
 const points=()=>hits+'회 성공'
 let poll=[0,0,0]
 function vote(){
  show('관객 투표','총 '+poll.reduce((a,v)=>a+v,0)+'표',title('우리 팀을 믿는다면?','한 명씩 성공 횟수를 골라 주세요. 투표를 닫은 뒤 팀이 최종 예측을 결정해요.')+
  grid(3,scores().map((v,j)=>btn(j,'<span>'+v+'</span><b>'+poll[j]+'표</b>','pt-vote')).join(''))+row(btn('clear','투표 초기화'),go('투표 마치기')),k=>{
   if(k==='go')return select()
   if(k==='clear')poll=[0,0,0];else{poll[k]++;ctx.sound('tap')}
   vote()
  })
 }
 function select(){
  show('파티 믹스','미니게임 21종',title('몇 번 성공할 수 있을까요?','경기 수를 정하고 팀의 성공 횟수를 예측하세요.')+
  row(btn('five','랜덤 5종',total===5?'pt-on':''),btn('all','전체 21종',total===21?'pt-on':''))+
  grid(3,scores().map((s,i)=>btn(i,s+(poll.some(Boolean)?'<small>'+poll[i]+'표</small>':''),'pt-predict')).join(''))+
  btn('vote',poll.some(Boolean)?'관객 투표 수정':'관객에게 먼저 물어보기','pt-link')+
  '<details class="pt-catalog"><summary>한 종목씩 연습하기 · 점수 미반영</summary>'+grid(3,catalog.map(([v],i)=>btn('x'+i,v)).join(''))+'</details>',k=>{
   if(k==='vote')return vote()
   if(k==='five'||k==='all'){poll=[0,0,0];series=total=k==='five'?5:21;select();return}
   if(k[0]==='x'){solo=true;total=1;deck=[+k.slice(1)]}
   else{guess=+k;deck=mix(arr(21)).slice(0,total)}
   intro()
  })
 }
 function intro(){
  const [name,rule]=catalog[deck[n]]
  show(badge(),points(),stamp(direct?'한 종목 도전':solo?'연습 경기':'성공 예측 · '+scores()[guess])+title(name,rule)+go('도전 시작'),play)
 }
 function result(ok,message=''){
  stop();if(ok)hits++
  const tier=hits<(total===5?3:10)?0:hits<(total===5?5:17)?1:2
  const score=direct?hits*100:Math.round(hits*90/total+(n+1===total&&guess===tier?10:0))
  if(!solo)ctx.progress?.(score)
  ctx.sound(ok?'win':'lose')
  show(badge(),points(),next(ok?'성공':'아쉬워요',message||(ok?'깔끔하게 해결했어요!':'이번 경기는 아쉽게 놓쳤어요.'))+go(solo?'종목 선택으로':n+1===total?'결과 보기':'다음 종목'),()=>{
   if(++n<total){intro();return}
   if(direct)return finish(score,catalog[deck[0]][0]+(hits?" 성공!":" · 다시 도전해 보세요."))
   if(solo){solo=false;n=0;hits=0;total=series;select();$('.pt-catalog').open=true;return}
   finish(score,total+'경기 중 '+hits+'회 성공 · '+(poll.some(Boolean)?'관객 '+poll[tier]+'명 적중 · ':'')+(guess===tier?'예측 적중 +10점':'예측 '+scores()[guess]))
  })
 }
 function play(){
  let id=deck[n], [name,rule]=catalog[id],cb=()=>{},progress,seconds=10,html='',failure='시간이 다 됐어요.'
  let digits=mix(arr(9).map(x=>x+1)),count=0,focus=0
  const cell=i=>stage.querySelector('[data-pt="'+i+'"]')
  const lead=v=>'<div class="pt-lead">'+v+'</div>'
  const ask=(q,a,opts)=>{let o=mix(opts);html=lead(q)+choices(o);cb=k=>result(o[+k]===a,'정답은 '+a+'!');failure='정답은 '+a+'!'}
  const mark=i=>{cell(i).disabled=true;cell(i).classList.add('pt-on');ctx.sound('tap')}
  const light=i=>{stage.querySelectorAll('.pt-btn').forEach(b=>b.classList.remove('pt-on'));if(i!=null)cell(i).classList.add('pt-on')}
  const flips=(v,j)=>v.forEach((x,i)=>{if(Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1)v[i]=!x})
  switch(id){
   case 0:{let a=rand(43)+15,b=rand(37)+18,s=a+b;ask(a+' + '+b,s,[s,s+4,s-2,s+9]);break}
   case 1:{let s=rand(7)+6;ask('<span class="pt-stars">'+mix(arr(18).map(i=>i<s?'★':'●')).map(x=>'<b>'+x+'</b>').join('')+'</span>',s,[s-2,s-1,s,s+1]);break}
   case 2:{focus=rand(16);let [a,b]=pick([['◇','◆'],['⊕','⊗'],['▽','▼'],['●','◉']]);html=choices(arr(16).map(i=>i===focus?b:a),4,'pt-square');cb=k=>result(+k===focus);break}
   case 3:{let d=digits.slice(0,6),seq=[...d].sort((a,b)=>a-b);html=choices(d,3,'pt-square');cb=k=>{if(d[k]!==seq[count])return result(false,'다음 수는 '+seq[count]+'!');mark(k);if(++count===6)result(true)};break}
   case 4:{let s=rand(4),a=['하늘','보라','분홍','노랑'];ask('<span style="color:'+colors[s]+'">'+a[(s+2)%4]+'</span>',a[s],a);break}
   case 5:{let word=pick(['플라네타륨','아메리카노','은하철도역','과학발명왕']),[a,b,c,d,e]=[...word].reverse(),s=a+b+c+d+e;ask(word,s,[s,a+c+b+d+e,a+b+d+c+e,a+b+c+e+d]);break}
   case 6:{let seq=mix(arr(6)).slice(0,3),last=-1,ready=false;html=lead('기억하세요')+choices(arr(6).map(i=>i+1),3,'pt-square')
    progress=t=>{if(ready)return;let phase=Math.floor(t/580);if(phase>=3){light();ready=true;$('.pt-lead').textContent='순서대로!'}else if(phase!==last){light(seq[phase]);last=phase;ctx.sound('tap')}}
    cb=k=>{if(!ready)return;if(+k!==seq[count++])return result(false,'정답은 '+seq.map(i=>i+1).join(' · '));mark(k);if(count===3)result(true)};break}
   case 7:{let pos=27+rand(48);html='<div class="pt-meter"><span style="left:'+(pos-10)+'%"></span><i></i></div>'+go('멈추기')
    progress=t=>{focus=50-49*Math.cos(t/330);$('.pt-meter i').style.left=focus+'%'};cb=()=>result(Math.abs(focus-pos)<=10);break}
   case 8:seconds=6;html=lead('0 / 12')+choices(['왼쪽','오른쪽'],2,'pt-square')
    cb=k=>{if(+k!==count%2)return result(false,'좌우를 번갈아 눌러요.');ctx.sound('tap');$('.pt-lead').textContent=(++count)+' / 12';if(count===12)result(true)};break
   case 9:{let start=1300+rand(2600);html=btn('tap','기다리세요','pt-signal')
    progress=t=>{if(!focus&&t>=start){focus=1;light('tap');cell('tap').textContent='출발!';ctx.sound('tap')}if(t>start+700)result(false,'조금 늦었어요.')};cb=()=>result(!!focus,focus?'좋은 반응 속도예요.':'초록색 신호를 기다리세요.');break}
   case 10:{seconds=16;let vals=mix(['◆','♥','★','◆','♥','★']),a=-1,previous=[]
    html=choices(vals.map(()=>'?'),3,'pt-square');cb=k=>{let b=+k;if(a===b)return;previous.forEach(i=>cell(i).textContent='?');previous=[];cell(b).textContent=vals[b];if(a<0)a=b;else{if(vals[a]===vals[b]){mark(a);mark(b);if(++count===3)result(true)}else previous=[a,b];a=-1}};break}
   case 11:{seconds=19;let secret=rand(20)+1;html=lead('어떤 숫자일까요?')+choices(arr(20).map(i=>i+1),5,'pt-tight');cb=k=>{let num=+k+1;if(num===secret)return result(true,secret+' 정답이에요!');if(++count===5)return result(false,'비밀 수는 '+secret);$('.pt-lead').textContent=num+'보다 '+(num<secret?'커요':'작아요');for(let i=0;i<20;i++)if(num<secret?i+1<=num:i+1>=num)cell(i).disabled=true};break}
   case 12:{let seq=mix(arr(4));html=lead(dirs[seq[0]])+choices(dirs,4,'pt-square');cb=k=>{if(+k+seq[count]!==3)return result(false,'반대 방향을 눌러요.');ctx.sound('tap');if(++count===4)return result(true);$('.pt-lead').textContent=dirs[seq[count]]};break}
   case 13:{let stars=mix(arr(9)).slice(0,3),ready=false;html=choices(arr(9).map(i=>stars.includes(i)?'★':'·'),3,'pt-square')
    progress=t=>{if(!ready&&t>1400){ready=true;for(let i of stars)cell(i).textContent='·'}}
    cb=k=>{if(!ready)return;if(!stars.includes(+k))return result(false);mark(k);cell(k).textContent='★';if(++count===3)result(true)};break}
   case 14:{let d=digits.slice(0,6),a=null;html=choices(d,3,'pt-square');cb=k=>{if(a==null){mark(k);a=d[k]}else result(a+d[k]===10,a+' + '+d[k]+' = '+(a+d[k]))};break}
   case 15:{let [q,a,...opts]=pick([['ㅂㅇㅅ','보안실','분수대','버스킹','비행선'],['ㅅㄹㅂ','사랑방','수련회','소라빵','소리꾼'],['ㄱㅅㄱ','계산기','교실문','간식차','구슬땀']]);ask(q,a,[a,...opts]);break}
   case 16:{let seq=mix(arr(9)).slice(0,4);seconds=6;html=grid(3,many(9,i=>btn(i,seq[0]===i?'◉':'·',seq[0]===i?'pt-on':'')),'pt-square');cb=k=>{if(+k!==seq[count])return result(false);ctx.sound('hit');if(++count===4)return result(true);light(seq[count]);cell(k).textContent='·';cell(seq[count]).textContent='◉'};break}
   case 17:{let j=rand(8)+4;let eq=[j+' × 5',(j*5+6)+' − 7',(j*5-9)+' + 6',(j*10-8)+' ÷ 2'];ask('최댓값은?',eq[0],eq);break}
   case 18:{let d=digits.slice(0,4);html=lead(d[0])+choices(['짝수','홀수']);cb=k=>{if(d[count]%2!==+k)return result(false);ctx.sound('tap');if(++count===4)return result(true);$('.pt-lead').textContent=d[count]};break}
   case 19:{let lit=arr(9).map(()=>false);mix(arr(9)).slice(0,2).forEach(j=>flips(lit,j));seconds=22;html=grid(3,many(9,i=>btn(i,lit[i]?'●':'○',lit[i]?'pt-on':'')),'pt-square');cb=k=>{ctx.sound('tap');flips(lit,+k);lit.forEach((x,i)=>{cell(i).classList.toggle('pt-on',x);cell(i).textContent=x?'●':'○'});if(!lit.some(Boolean))result(true)};break}
   case 20:{let seq=pick([['사과','과자','자전거','거울'],['우주','주스','스키','키위'],['공원','원숭이','이불','불꽃']]),d=mix(seq.slice(1).concat('나비','호수','해변'));html=lead(seq[0])+choices(d,3);cb=k=>{if(d[k]!==seq[++count])return result(false,'다음 단어는 '+seq[count]);mark(k);if(count===3)return result(true);$('.pt-lead').textContent=seq[count]};break}
  }
  show(badge(),name,clock+'<p>'+rule+'</p>'+html,k=>cb(k))
  timer(seconds,progress,()=>result(false,failure))
 }
 if(direct){total=1;deck=[ctx.game.mini];intro()}
 else if(ctx.game.eventMode){series=total=ctx.game.eventMode;vote()}
 else select()
}

// Bit masks represent the four connectors of a circuit tile, clockwise from north.
function circuit({show,timer,finish,ctx,$,stage,top}){
 let round=0, moves=0,remain=60,side,tiles,solved,source,target,rows,complete=false,bonus=0
 const tokens=['관찰','소통','협력']
 function extra(){
  const phase=round
  let steps=0,goal=phase===1?6:4
  function finishMini(ok){
   ctx.sound(ok?'win':'lose')
   if(ok){bonus+=4;remain+=4}
   show('교대 미션',remain.toFixed(1)+'초 남음',next(ok?'보너스 4초 획득':'시간 종료','다음 주자가 이어서 도전해요.')+go('다음 회로'),board)
  }
  if(phase===1){
   let cells=mix(arr(12)).slice(0,6)
   show('색깔 뒤집기','보너스 +4초',clock+title('보라색 판을 모두 뒤집으세요.','이미 파란색인 타일은 그대로 두세요.')+
    grid(4,many(12,i=>btn(i,cells.includes(i)?'◇':'◆',cells.includes(i)?'pt-tile':'pt-on')),'pt-square'),k=>{
     let b=$('[data-pt="'+k+'"]')
     if(!b.classList.contains('pt-tile'))return
     b.className='pt-btn pt-on';b.textContent='◆';ctx.sound('hit')
     if(++steps===goal)finishMini(true)
    })
  }else{
   let spot=rand(9)
   show('공 릴레이','보너스 +4초',clock+title('공이 있는 칸을 누르세요.','네 번 연속으로 빠르게 넘겨 보세요.')+
    grid(3,many(9,i=>btn(i,i===spot?'●':'·',i===spot?'pt-orb':'')),'pt-square'),k=>{
     if(+k!==spot)return
     if(++steps===goal)return finishMini(true)
     let b=$('.pt-orb');b.classList.remove('pt-orb');b.textContent='·';ctx.sound('hit')
     spot=(spot+1+rand(8))%9;b=$('[data-pt="'+spot+'"]');b.classList.add('pt-orb');b.textContent='●'
    })
  }
  timer(6,null,()=>finishMini(false))
 }
 const turn=n=>(n>>3)|((n<<1)&15)
 const ports=['M24 24 V0','M24 24 H48','M24 24 V48','M24 24 H0']
 const artwork=v=>'<svg viewBox="0 0 48 48"><path d="'+ports.filter((_,j)=>v&(1<<j)).join(' ')+'"/><circle cx="24" cy="24" r="5"/></svg>'
 function board(){
  complete=false
  side=[4,4,5][round];rows=[3,4,4][round]
  source=side*rand(rows)
  let order=[source],y=source/side
  for(let x=0;x<side;x++){
   let dest=pick(arr(rows).filter(k=>k!==y))
   while(y!==dest){y+=Math.sign(dest-y);order.push(y*side+x)}
   if(x<side-1)order.push(y*side+x+1)
  }
  target=order.at(-1)
  solved=arr(side*rows).map(()=>pick([3,5,9,12,10,6]))
  const port=delta=>delta===-side?1:delta===1?2:delta===side?4:8
  order.forEach((pos,j)=>solved[pos]=(j===0?8:port(order[j-1]-pos))|(j===order.length-1?2:port(order[j+1]-pos)))
  tiles=solved.map(v=>arr(rand(4)).reduce(a=>turn(a),v))
  tiles[source]=turn(solved[source])
  show('코어 릴레이 · '+(round+1)+' / 3',moves+'회 회전',clock+title('전원에서 별까지','선을 눌러 회전하세요. 밝은 선에는 전기가 통해요.')+
  grid(side,many(tiles.length,i=>btn(i,artwork(tiles[i]),(i===source?'pt-source':i===target?'pt-target':''))),'pt-wire'),k=>{
   if(complete||!tiles[k])return
   moves++;top.lastElementChild.textContent=moves+'회 회전'
   tiles[k]=turn(tiles[k]);stage.querySelector('[data-pt="'+k+'"]').innerHTML=artwork(tiles[k]);ctx.sound('tap')
   power()
  })
  const start=remain
  timer(start,t=>remain=start-t/1000,()=>finish(round*100/3,round+'개 회로 연결 · 시간 종료'))
  power()
 }
 function power(){
  let current=new Set(),node=source,from=8
  while(tiles[node]&from){
   if(current.has(node))break
   current.add(node)
   const out=tiles[node]^from
   if(node===target&&out===2){complete=true;break}
   if((out===8&&node%side===0)||(out===2&&node%side===side-1))break
   from=out===8?2:out*4%15
   node+=out===1?-side:out===2?1:out===4?side:-1
  }
  stage.querySelectorAll('[data-pt]').forEach((b,i)=>{
   b.classList.toggle('pt-live',current.has(i))
   b.setAttribute('aria-label',(Math.floor(i/side)+1)+'행 '+(i%side+1)+'열 '+['위','오른쪽','아래','왼쪽'].filter((_,j)=>tiles[i]&(1<<j)).join(' ')+' 연결')
  })
  if(complete){
   round++;ctx.progress?.(Math.round(round*100/3));ctx.sound('win')
   if(round===3)return finish(100,'관찰 · 소통 · 협력 완성 · '+moves+'회 회전 · 보너스 '+bonus+'초')
   show('연결 성공',remain.toFixed(1)+'초 남음',next('단어 획득 · '+tokens[round-1],'다음 선수에게 넘겨 주세요.')+row(btn('extra',(round===1?'판 뒤집기':'공 릴레이')+' · +4초'),go('다음 회로')),k=>k==='extra'?extra():board())
  }
 }
 board()
}

function pairs({show,finish,ctx}){
 const questions=mix([
 ['축제에서 가장 먼저 갈 곳은?','먹거리 부스','체험 부스'],['같이 떠난 여행, 어느 쪽이 좋아요?','바다 산책','숲속 캠핑'],['오늘의 야식은?','바삭한 치킨','매콤한 떡볶이'],['오늘만 쓸 수 있는 능력은?','순간 이동','시간 멈추기'],['새 친구를 만났을 때 나는?','먼저 인사해요','눈을 맞추고 웃어요'],['제일 좋아하는 피자 한 조각은?','치즈가 가득','토핑이 가득'],['시험이 끝난 날에는?','신나게 놀기','집에서 쉬기'],['좋은 소식을 알게 되면?','바로 전화하기','메시지 보내기'],['행복한 하루의 시작은?','아침 운동','달콤한 늦잠'],['공연 무대에 선다면?','마이크 잡기','댄스 브레이크'],['우리 팀 이름을 고른다면?','지구수비대','우주탐험대'],['나를 닮은 동물은?','고양이','강아지'],['내일의 날씨를 고른다면?','포근한 눈','쨍쨍한 햇살']
 ]).slice(0,5)
 let answers=[[],[]],player=0
 function teamBattle(base,done){
  const hands=['가위','바위','보']
  let i=0,result=0,order=mix([0,1,2])
  function ask(){
   let opp=rand(3),target=order[i],goal=['비기기','이기기','져 주기'][target]
   show('짝꿍 보너스 · '+(i+1)+' / 3',result+'회 성공',stamp('친구와 동시에 손을 내세요')+title('상대는 '+hands[opp]+'!',goal+'에 맞는 손을 둘 다 냈다면 그 손을 누르세요.')+choices(hands,3)+btn('fail','서로 다른 손을 냈어요','pt-link'),k=>{
    const answer=(opp+target)%3
    if(+k===answer)result++
    ctx.progress?.(Math.min(100,base+result*5))
    ctx.sound(+k===answer?'win':'lose')
    show('짝꿍 보너스',result+'회 성공',next(goal+' 미션','정답은 '+hands[answer]+'!')+go(i===2?'결과 보기':'다음 손동작'),()=>++i===3?done(result):ask())
   })
  }
  ask()
 }
 function ask(){
  let i=answers[player].length,[q,...opts]=questions[i]
  show((player+1)+'번 참가자','취향 '+(i+1)+' / 5',stamp('혼자 골라요')+title(q,'마음이 더 가는 쪽을 눌러 주세요.')+choices(opts,2,'pt-pair'),k=>{
   ctx.sound('tap');answers[player].push(+k)
   if(answers[player].length<5)return ask()
   if(!player){player=1;show('선택 완료','1 / 2',title('두 번째 친구 차례예요.','첫 번째 친구의 선택은 잠시 가려 둘게요.')+go('내 취향 고르기'),ask);return}
   let hits=0
   const reveal=questions.map(([q,...opts],j)=>{
    let a=answers[0][j],b=answers[1][j];if(a===b)hits++
    return '<div class="pt-compare '+(a===b?'pt-match':'')+'"><b>'+q+'</b><span>'+opts[a]+'</span><span>'+opts[b]+'</span></div>'
   }).join('')
   ctx.progress?.(hits*20)
   show('취향 공개',hits+'개 일치',title('우리의 공통점은 '+hits+'개!','왼쪽은 첫 번째 친구, 오른쪽은 두 번째 친구의 답이에요.')+'<div class="pt-reveals">'+reveal+'</div>'+row(btn('extra','가위바위보 보너스'),go('결과 보기'))+'<p>두 사람이 같은 손을 내고 규칙에 맞히면 한 판에 5점씩 추가돼요.</p>',k=>{
    const report=b=>finish(hits*20+b*5,'다섯 가지 취향 중 '+hits+'개 일치'+(b?' · 보너스 '+(b*5)+'점':''))
    if(k==='extra')teamBattle(hits*20,report);else report(0)
   })
  })
 }
 ask()
}

function roulette({show,timer,finish,ctx,$}){
 const modes=[
  ['몸으로만','소리 없이 동작으로 설명하세요.'],
  ['한 문장','한 문장으로만 설명하세요. 같은 문장을 반복할 수 있어요.'],
  ['효과음','말 없이 입으로 내는 효과음만 사용하세요.'],
  ['다섯 글자','다섯 글자 이내의 힌트를 최대 세 번만 주세요.'],
  ['허공 그림','손가락으로 허공에 모양만 그려 보세요. 글자는 금지예요.']
 ]

 const nouns=mix(['기차','팝콘','키보드','드럼','전자레인지','소나기','농구','비행기','세탁기','로봇','고양이','알람 시계','강아지','수영','카메라','오토바이','선풍기','파도','소방차','박수','기타','칫솔','오리'])
 let n=0,wins=0,order=mix(arr(5))
 const badge=()=>'룰렛 미션 · '+(n+1)+' / 5', points=()=>wins+'회 성공'
 const missions=mix([
  ['즉흥 소개','옆 친구를 날씨에 빗대어 한 문장으로 소개해요.'],
  ['세 글자 응원','친구 한 명이 고른 세 글자로 모두 응원 삼행시를 지어 보세요.'],
  ['릴레이 동작','한 명씩 동작을 하나 보태며 앞사람의 동작까지 이어 가요.'],
  ['공통점 발견','세 명이 동시에 좋아하는 간식 하나를 찾아 외치세요.'],
  ['거울 놀이','두 사람이 서로 마주 보고 같은 동작을 다섯 번 이어 가요.']
 ])
 let mixed=false
 const wheel='<div class="pt-wheel"><div>'+modes.map(([name],i)=>'<span style="--deg:'+(72*i)+'deg">'+name+'</span>').join('')+'</div></div>'
 function spin(){
  const mode=order[n],teamRound=mixed&&n%2===0,[label,rule]=teamRound?missions[mode]:modes[mode]
  const disk=teamRound?wheel.replace(/<span style="--deg:(\d+)deg">[^<]*<\/span>/g,(_,d)=>'<span style="--deg:'+d+'deg">'+missions[d/72][0]+'</span>'):wheel
  show(badge(),points(),disk+title(teamRound?'다 같이 도전할 차례예요.':'설명 방법을 정해요.',teamRound?'도전 과제를 확인하고 친구들과 준비하세요.':'설명자가 화면을 들고 친구들과 마주 서세요.')+go('룰렛 돌리기')+(n?'':btn('mode',mixed?'단어 맞히기만 하기':'짝수 판은 단어, 홀수 판은 팀 미션','pt-link')),k=>{
   if($('.pt-go').disabled)return
   if(k==='mode'){mixed=!mixed;return spin()}
   $('.pt-wheel>div').style.transform='rotate('+(1080-mode*72)+'deg)'
   $('.pt-go').disabled=true
   let clicks=0
   timer(1.65,t=>{if(t>clicks*140){clicks++;ctx.sound('tap')}},()=>{
    if(teamRound){
     show(badge(),points(),stamp('다 같이 도전')+title(label,rule)+go('20초 시작'),()=>{
      show(badge(),points(),clock+title(label,rule)+row(btn('skip','패스'),go('성공','yes')),v=>resolve(v==='yes'))
      timer(20,null,()=>resolve(false))
     })
     return
    }
    show(badge(),points(),stamp('설명자만 확인')+title(label,rule)+'<p>정답에 들어 있는 단어나 글자는 말할 수 없어요.</p>'+go('단어 확인 · 20초'),()=>{
     show(badge(),points(),clock+stamp(label)+title(nouns[n],rule)+row(btn('skip','패스'),go('맞혔어요','yes')),v=>resolve(v==='yes'))
     timer(20,null,()=>resolve(false))
    })
   })
  })
 }
 function resolve(won){
  if(won)wins++;ctx.progress?.(wins*20);ctx.sound(won?'win':'lose')
  show(badge(),points(),next(won?'성공':'패스',mixed&&n%2===0?missions[order[n]][0]:'정답은 ‘'+nouns[n]+'’')+go(n===4?'결과 보기':'설명자 교대'),()=>{if(++n<5)spin();else finish(wins*20,'다섯 가지 활동 중 '+wins+'회 성공')})
 }
 spin()
}

function drama({show,timer,finish,ctx,$}){
 let i=0,score=0
 const modes=mix(['뉴스 속보','추리극','우주 모험','광고','다큐멘터리','판타지','시트콤'])
 let parts=[
  mix(['수상한 전학생','박사님','응원단장','외계인','시간 여행자','작곡가','발명가','잠자는 고양이']),
  mix(['체육관','지하철','급식실','화성','엘리베이터','해수욕장','편의점','동굴']),
  mix(['복숭아','고장 난 시계','마법 지팡이','투명 우산','얼음 컵','잃어버린 양말','붕어빵','종이비행기'])
 ]
 const badge=()=>'즉흥극 · '+(i+1)+' / 3', current=()=>score+' / 12개'
 function round(){
  let words=parts.map(p=>p[i])
  const prompts=['다른 배우의 이름을 넣어 자기소개로 시작하세요.','앞사람의 동작을 따라 하며 대사를 이어 가세요.','관객에게 마지막 대사 한마디를 부탁하세요.']
  show(badge(),current(),'<div class="pt-marquee">LIVE · '+(i+1)+' / 3</div>'+stamp('배우와 관객을 정하세요')+title('장르는 '+modes[i]+'!',prompts[i])+go('공연 시작'),()=>{
   show(badge(),current(),clock+stamp(modes[i])+title('세 단어를 연결하세요.',prompts[i])+grid(3,words.map(w=>'<div class="pt-word">'+w+'</div>').join(''))+go('공연 마치기'),judge)
   timer(25,null,judge)
  })
  function judge(){
   let checks=[...words,'이야기 결말'],marked=new Set()
   ctx.sound('tap')
   show(badge(),current(),title('관객의 선택','실제로 들은 단어와 완성된 결말을 모두 체크하세요.')+choices(checks,2,'pt-check')+go('0개 확인'),k=>{
    if(k==='go'){
     score+=marked.size
     ctx.progress?.(Math.round(score*100/12))
     if(++i===3)return finish(score*100/12,'세 번의 무대 · 12개 항목 중 '+score+'개 성공')
     return round()
    }
    const node=$('[data-pt="'+k+'"]')
    if(marked.has(k))marked.delete(k);else marked.add(k)
    node.classList.toggle('pt-on',marked.has(k));node.setAttribute('aria-pressed',marked.has(k));$('.pt-go').textContent=marked.size+'개 확인'
    ctx.sound('tap')
   })
  }
 }
 round()
}

function fingers({show,ctx,$,timer,top,finish}){
 let right=0,miss=0,streak=0,longest=0,seq=arr(7).map(()=>rand(2))
 const score=()=>Math.min(100,Math.max(0,right*2-miss))
 show('핑거 터보','18초',title('빛나는 쪽을 누르세요.','첫 입력과 함께 18초가 시작돼요.')+clock+
 '<svg class="pt-coaster" viewBox="0 0 500 96" aria-label="점수 레일"><path d="M20 70 Q60 0 110 50 T202 50 T294 50 T386 50 T480 47"/>'+many(6,i=>'<circle cx="'+(20+92*i)+'" cy="'+(i?50:70)+'" r="12"/>')+'<circle class="pt-ride" cx="20" cy="70" r="9"/></svg><div class="pt-combo"><b>0</b> COMBO</div><div class="pt-upcoming"></div>'+
 grid(2,btn(0,'<b>왼쪽</b><kbd>D</kbd>')+btn(1,'<b>오른쪽</b><kbd>K</kbd>'),'pt-finger'),k=>{
  if(!right&&!miss){$('h2').textContent='다음 패드도 확인하세요.';$('p').textContent='한 번 맞히면 +2점, 잘못 누르면 −1점';timer(18,null,end)}
  if(+k===seq[0]){right++;streak++;longest=Math.max(longest,streak);ctx.sound('hit');seq.shift();seq.push(rand(2))}
  else{miss++;streak=0;ctx.sound('lose')}
  ctx.progress?.(score())
  if(score()>=100)return end()
  paint()
 },{d:0,k:1})
 function paint(){
  top.lastElementChild.textContent=score()+'점 · 칩 '+Math.floor(score()/20)+'개'
  const rail=$('.pt-coaster path'),tracker=$('.pt-ride')
  if(rail.getTotalLength){let pos=rail.getPointAtLength(rail.getTotalLength()*score()/100);tracker.setAttribute('cx',pos.x);tracker.setAttribute('cy',pos.y)}
  Array.from($('.pt-coaster').querySelectorAll('circle:not(.pt-ride)')).forEach((node,i)=>node.classList.toggle('pt-collected',i*20<=score()))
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
 const cockpit='<svg viewBox="0 0 80 80" aria-hidden="true"><path fill="#adb8ff" d="M40 5 5 64 29 56 40 69 51 56 75 64Z"/><path fill="white" d="M40 5 19 56 35 49 40 56 45 49 61 56Z"/><path fill="#242858" d="M40 19 33 43 40 39 47 43Z"/><path fill="#58f9ff" d="M32 58 40 79 48 58 40 64Z"/></svg>'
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
     else if(lane===prize){score+=4;gems++;ctx.sound('win');stageHint('수정 획득 · +4점')}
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
 function end(){finish(score+(lives&&wave===24?4:0),wave+'구간 비행 · 수정 '+gems+'개 획득 · '+(lives?'완주':'보호막 소진'))}
}

function backing(note,i){
 const chord=[110,87.31,130.81,98][Math.floor(i/4)%4]
 note(153,.265,'sine',.22,38)
 note(chord,.42,'triangle',.14)
 if(i%2)note(1740,.11,'square',.015,795)
 const top=chord*[4,6,4,5,8,6,5,4][i%8]
 if(i%4!==2)note(top,.235,'triangle',.061)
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

function dj({show,note,timer,range,top,ctx,$,stage,finish}){
 let round=0,correct=0,seq=[],response=[],reheard=false,playing=false
 const deck='<div class="pt-deck"><div class="pt-disc"></div><div class="pt-bars">'+bars+'</div><div class="pt-disc"></div></div>'
 const pads=grid(4,many(4,i=>btn(i,'<span>'+['킥','베이스','코드','벨'][i]+'</span><kbd>'+tapKeys[i].toUpperCase()+'</kbd>')),'pt-pads')
 const deckTop=()=>'<span>리믹스 '+(round+1)+' / 5</span><strong>'+correct*4+'점</strong>'
 const playSound=i=>{
  if(ctx.muted())return
  if(i===0)note(145,.37,'sine',.28,38)
  if(i===1)note(98,.3,'triangle',.25,98)
  if(i===2){note(392,.33,'triangle',.1);note(493.88,.28,'triangle',.09);note(587.33,.4,'triangle',.07)}
  if(i===3){note(783.99,.36,'sine',.12);note(1567.98,.16,'sine',.04)}
 }
 function glow(k){
  stage.querySelectorAll('.pt-pads button').forEach((b,i)=>b.classList.toggle('pt-hit',k===i))
 }
 // Two sets share the sampler. This set pairs listening questions with a live mix.
 function concert(){
  const upward=rand(2),high=1+rand(3),instrument=rand(4),changed=rand(2)
  let base=mix([0,1,2,3]),repeat=[...base],hits=0,index=0
  if(changed)repeat[2]=(repeat[2]+1)%4
  const questions=[
   ['멜로디는 어디로 움직였나요?',upward?[0,1,2,3]:[3,2,1,0],['낮은 음으로','높은 음으로'],upward,'첫 음과 마지막 음의 높이를 비교해요.'],
   ['가장 높은 음이 몇 번 들렸나요?',mix(arr(6).map(i=>i<high?3:rand(2))),['한 번','두 번','세 번'],high-1,'가장 긴 막대가 제일 높은 음이에요.'],
   ['마지막에 연주한 악기는?',mix(arr(4)).slice(0,2).concat(instrument),['킥','베이스','코드','벨'],instrument,'서로 다른 음색을 기억하고 마지막에 켜진 패드를 떠올려요.'],
   ['두 멜로디가 같은가요?',base.concat(-1,repeat),['같아요','달라요'],changed,'네 음씩 두 번 들어요. 세 번째 음을 잘 비교하세요.']
  ]
  function quiz(){
   let [question,notes,answers,correctIndex,hint]=questions[index]
   const display=()=>'<div class="pt-scope">'+notes.map(n=>'<i class="'+(n===-1?'pt-rest':'')+'"></i>').join('')+'</div>'
   const head='뮤직 퀴즈 · '+(index+1)+' / 4'
   function listen(){
    let last=-1
    show(head,hits*15+'점',title(question,hint)+display()+(index===2?pads:deck)+stamp('소리와 불빛을 기억해요'))
    if(index===2)lock(true)
    const box=$('.pt-scope')
    timer((notes.length*445+660)/1000,t=>{
     let j=Math.floor((t-215)/445)
     if(j<0||j>=notes.length||j===last)return
     last=j
     const v=notes[j],piece=box.children[j]
     if(v===-1)return
     piece.style.setProperty('--tone',colors[v]);piece.style.height=(24+23*v)+'%';piece.classList.add('pt-heard')
     if(index===2){glow(v);playSound(v)}
     else note([261.63,329.63,392,523.25][v],.38,'triangle',.21)
    },()=>{
     show(head,hits*15+'점',title(question)+choices(answers,answers.length===3?3:2)+btn('hear','다시 듣기','pt-link'),k=>{
      if(k==='hear')return listen()
      const ok=+k===correctIndex
      if(ok)hits++
      ctx.progress?.(hits*15)
      ctx.sound(ok?'win':'lose')
      show(head,hits*15+'점',stamp(ok?'정답 · 15점':'정답 확인')+title(answers[correctIndex],hint)+display()+go(index===3?'라이브 무대 준비':'다음 문제'),()=>{
       if(++index===4)return setup()
       quiz()
      })
      const replay=$('.pt-scope')
      notes.forEach((v,j)=>{if(v!==-1){let el=replay.children[j];el.style.setProperty('--tone',colors[v]);el.style.height=(24+23*v)+'%';el.classList.add('pt-heard')}})
     })
    })
   }
   show(head,hits*15+'점',deck+title(question,hint)+go('문제 듣기'),listen)
  }
  const stageArt='<div class="pt-club">'+lights()+deck+'</div>'
  function setup(){
   show('라이브 공연','120 BPM',stageArt+title('친구들과 함께 연주해요.','패드를 나눠 맡고 매 박자에 원하는 소리를 더해요. 한 박자에 2점씩 20번 채우면 공연 만점이에요.')+go('공연 시작 · 16초'),live)
  }
  function live(){
   let step=-1,last=-1,lastPress=-1,score=0,t=0,halfStep=-1
   const points=()=>hits*15+score
   show('라이브 공연',points()+'점',clock+stageArt+grid(8,many(8,()=>'<i></i>'),'pt-pulses')+pads+'<p>빛나는 칸마다 패드를 한 번씩 눌러요.</p>',k=>{
    if(step<0||step>31)return
    glow(+k);playSound(+k);lastPress=t
    if(last!==step){
     last=step
     score=Math.min(40,score+2)
     ctx.progress?.(points())
     $('.pt-pulses').children[step%8].classList.add('pt-played')
     top.lastElementChild.textContent=points()+'점'
     $('p').textContent='공연 '+score+' / 40점 · '+(score===40?'자유롭게 연주하세요!':'다음 박자를 기다려요.')
    }
   },range(4,tapKeys))
   timer(16,elapsed=>{
    t=elapsed
    const half=Math.floor(elapsed/250)
    if(t-lastPress>180&&$('.pt-pads .pt-hit'))glow(null)
    if(half>=64||half===halfStep)return
    halfStep=half
    if(half%2===1){$('.pt-club').classList.add('pt-off');note(3430,.08,'square',.012,1100);return}
    step=half/2
    top.firstElementChild.textContent='라이브 · '+(step+1)+' / 32'
    $('.pt-club').classList.remove('pt-off')
    const nodes=$('.pt-pulses').children
    for(let j=0;j<8;j++){nodes[j].classList.toggle('pt-livebeat',j===step%8);if(step%8===0)nodes[j].classList.remove('pt-played')}
    backing(note,step)
   },()=>finish(points(),'음악 퀴즈 '+hits+' / 4개 · 라이브 공연 '+score+' / 40점'))
  }
  quiz()
 }

 function phrase(){
  reheard=false
  seq=[];response=[]
  for(let j=0;j<3+round;j++)seq.push(pick(arr(4).filter(i=>i!==seq.at(-1))))
  show('리믹스 '+(round+1)+' / 5',correct*4+'점',deck+title('패드 '+seq.length+'개를 기억하세요.','불이 켜지는 순서를 그대로 연주해요.')+'<div class="pt-sequence">'+many(seq.length,()=>'<i>·</i>')+'</div>'+pads+row(go('비트 듣기'),round?'':btn('show','뮤직 퀴즈와 공연')),k=>{
   if(k==='show')return concert()
   if(k==='go'||k==='hear')return listen()
   if(k==='next'){if(++round===5)return finish(correct*4,'총 25개 비트 중 '+correct+'개 적중');return phrase()}
   if(playing||response.length>=seq.length||$('.pt-go')?.dataset.pt==='go')return
   let i=response.length,correctPad=+k===seq[i]
   playSound(+k);glow(+k)
   let node=$('.pt-sequence').children[i]
   node.className=correctPad?'pt-ok':'pt-no';node.textContent=tapKeys[k].toUpperCase()
   response.push(+k)
   if(correctPad)correct++
   ctx.progress?.(correct*4)
   top.innerHTML=deckTop()
   if(response.length===seq.length){
    let hits=response.filter((p,i)=>p===seq[i]).length
    $('h2').textContent=hits===seq.length?'완벽한 리믹스!':hits+'개 비트 적중'
    $('p').textContent='정답 · '+seq.map(i=>tapKeys[i].toUpperCase()).join('   ')
    $('.pt-row').innerHTML=go(round===4?'결과 보기':'다음 구간','next');lock(true)
   }else $('.pt-row').textContent=response.length+' / '+seq.length+' 입력'
  },range(4,tapKeys))
  lock(true)
 }
 function lock(value){stage.querySelectorAll('.pt-pads button').forEach(b=>{b.disabled=value})}
 function listen(){
  if(playing||response.length)return
  lock(true)
  if($('.pt-row [data-pt="hear"]'))reheard=true
  $('.pt-row').textContent='비트 재생 중';$('h2').textContent='순서를 기억하세요.'
  playing=true;let last=-1
  const pace=650-35*round
  timer((seq.length*pace+460)/1000,t=>{
   let i=Math.floor((t-320)/pace)
   if(i<0)return
   if(i!==last&&i<seq.length){last=i;playSound(seq[i]);glow(seq[i])}
   if((t-320)%pace>pace*.81||i>=seq.length)glow(null)
  },()=>{
   playing=false;glow(null);lock(false)
   $('h2').textContent='이제 연주할 차례예요.'
   $('p').textContent='빛났던 순서대로 '+seq.length+'번 눌러요.'
   $('.pt-row').innerHTML=reheard?'다시 듣기 완료':btn('hear','한 번 더 듣기')
  })
 }
 phrase()
}

function dance({ctx,show,timer,stage,$,top,finish,note,range}){
 const beat=565,lead=beat*4,total=32
 let t=0,grade=0,streak=0,high=0,exact=0,beatIndex=-5
 const pattern=arr(total).map(i=>({lane:(i%4===3?rand(4):[0,2,1,3,2,0,3,1][i%8]),at:lead+i*beat,hit:false}))
 const scene='<div class="pt-floor"><div class="pt-beams">'+many(4,i=>'<div class="pt-lane" style="--tone:'+colors[i]+'"></div>')+'</div><div class="pt-grade" aria-live="polite">준비</div><div class="pt-hitzone"></div><div class="pt-notes">'+pattern.map(n=>'<i style="--tone:'+colors[n.lane]+';left:'+(12.5+25*n.lane)+'%">'+dirs[n.lane]+'</i>').join('')+'</div></div>'
 const controls=grid(4,dirs.map((dir,i)=>btn(i,dir)).join(''),'pt-steps')
 show('스텝 크루','32스텝',title('판정선에 맞춰 스텝을 밟아요.','화살표가 내려오면 같은 방향의 패드를 누르세요.')+scene+row(go('음악 시작'),btn('crew','합동 무대 만들기')),k=>{
  if(k==='crew')return crew()
  run()
 })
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
   const pace=760
   let now=-4,last=-5,stats=[0,0,0,0],correct=0
   show('합동 무대','0점',art+title('카운트다운','한 명은 패드를 맡고 친구들은 동작을 따라 해요.')+display()+controls,k=>{
    if(now<0||now>=32||last===now)return
    last=now
    const ok=+k===steps[now%8]
    if(ok){correct++;stats[Math.floor(now/8)]++;ctx.progress?.(Math.round(correct*100/32))}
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
      backing(note,now)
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
  show('스텝 크루','0점',scene+controls+'<p>판정선에 닿을 때 패드나 키보드 방향키를 누르세요.</p>',press,range(4,keys))
  const notes=Array.from($('.pt-notes').children)
  let lastHit=0
  function feedback(text,which){
   $('.pt-grade').textContent=text
   top.innerHTML='<span>'+streak+' COMBO</span><strong>'+Math.round(grade*100/total)+'점</strong>'
   stage.querySelectorAll('.pt-steps button').forEach((b,i)=>b.classList.toggle('pt-hit',i===which))
   lastHit=t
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
   if(idx>beatIndex){
    beatIndex=idx
    $('.pt-floor').classList.toggle('pt-downbeat',idx%2===0)
    if(idx<0){$('.pt-grade').textContent=-idx;note(440,.1,'sine',.08)}
    else{
     if(!idx&&t<lead+30&&!pattern[0].hit)$('.pt-grade').textContent='GO'
     note(150,.28,'sine',.25,42)
     note([98,98,110,130.81,98,123.47,87.31,82.41][idx%8],.44,'triangle',.12)
     if(idx%2)note(1480,.095,'square',.016,830)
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
