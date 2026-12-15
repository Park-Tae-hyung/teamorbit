import {icon} from './assets/icons.js'
import {miniList} from './games/party.js?v=7'
export const editions=[
 [39,'AI 데블스 팀플','두뇌 서바이벌','하트를 지키고 칩을 모아 마지막 암호를 푸세요.','5개 매치','#cc9cff',[39,201,202,203,204]],
 [38,'팀만나면','미니게임 파티','팀의 성공 횟수를 예측하고, 돌아가며 기록에 도전하세요.','21개 종목','#ffb474',[221,222]],
 [40,'AI 퀴즈 마블','3D 보드 퀴즈','주사위로 별을 모으고 아홉 번째 골든벨에 도전하세요.','9개 유형','#89baff',[40]],
 [125,'AI 보물찾기','실내 · 야외 GPS','출발 암호부터 마지막 보물상자까지, 열쇠 세 개를 모으세요.','4개 미션','#56e5bb',[301,125,302,303]]
].map(([id,title,kind,desc,count,color,path],i)=>({id,title,kind,desc,count,color,path,i,art:'assets/series'+i+'.webp'}))
const quiz=[
 ['사진 확대경','작게 보이는 단서를 보고 스포츠 종목을 추리해요.','Search'],
 ['멜로디 추적','네 음을 듣고 높낮이가 바뀌는 순서를 맞혀요.','Music2'],
 ['혜성 관측소','움직이는 혜성 중 노란색만 세어 보세요.','Telescope'],
 ['스마일 찬스','빛이 초록색 구간을 지날 때 함께 찰칵을 눌러요.','Camera'],
 ['흩어진 단서','각자 다른 단서를 읽고 구슬의 총합을 구해요.','UsersRound'],
 ['기호 바꾸기','바뀐 연산 기호의 뜻을 적용해 계산하세요.','BrainCircuit'],
 ['초성 탐정','초성과 힌트에 맞는 단어를 찾으세요.','NotebookPen'],
 ['논리의 함정','문장 속에 숨은 조건을 놓치지 마세요.','Lightbulb'],
 ['골든벨','숫자 사이의 규칙을 찾고 빈칸을 완성하세요.','Trophy']
]
const extras=[
 [201,'칩의 경매장','상대의 입찰 습관을 읽고 다섯 개의 보석을 두고 겨뤄요.','Gem',2,'각자 칩 12개로 시작해요. 한 번에 0~5개를 내고, 더 많이 내면 보석 점수를 얻어요.','두 팀 모두 입찰한 칩을 소비해요. 동점이면 보석 점수를 반씩 나눠요. 봇은 이전 입찰을 참고해요.'],
 [202,'감옥의 마지막 돌','마지막 돌을 가져가 감옥의 문을 여세요.','LockKeyhole',2,'봇과 번갈아 돌을 1~3개 가져가요. 남은 돌을 전부 가져가면 이겨요.','세 판을 진행해요. 봇이 어떤 수를 남기려 하는지 관찰하세요.'],
 [203,'부활의 신호','팀원들이 순서를 나눠 기억하고 사라진 신호를 복원해요.','HeartPulse',2,'신호를 보고 앞부분과 뒷부분을 나눠 기억해요. 가리기를 누른 뒤 순서대로 입력하세요.','세 번 복원해야 부활해요. 틀려도 다시 볼 수 있고 실수당 5점씩 줄어요.'],
 [204,'왕관의 암호','서로 다른 세 숫자의 위치를 추리해 왕관을 되찾으세요.','Crown',3,'1~6 중 서로 다른 세 수를 골라요. 정확은 위치까지 맞은 숫자, 이동은 위치만 다른 숫자예요.','기본 기회는 6번이에요. 앞선 네 경기에서 50점 이상을 기록할 때마다 기회가 한 번씩 늘어요.'],
 [301,'출발 암호','기호와 숫자를 대응시켜 탐사대의 호출 신호를 보내세요.','Radio',1,'기호표에서 신호에 맞는 숫자를 찾아 순서대로 입력해요.','세 번 해독하면 첫 열쇠를 얻어요. 틀리면 5점이 줄고 같은 신호에 다시 도전해요.'],
 [302,'회전 열쇠 공방','세 개의 톱니를 돌려 빛나는 금고의 문양을 맞추세요.','Cog',2,'각 손잡이를 누르면 해당 원판과 오른쪽 원판이 함께 90도 돌아요. 마지막 손잡이는 마지막 원판만 돌려요.','왼쪽부터 위를 향하도록 맞춰요. 세 자물쇠를 모두 열면 열쇠를 얻어요. 최소 회전 수를 초과한 만큼 감점돼요.'],
 [303,'황금 상자 개봉','앞에서 모은 열쇠를 올바른 순서로 배열해 상자를 여세요.','KeyRound',1,'열쇠마다 새겨진 숫자를 확인하고, 금고에 표시된 기호 순서대로 입력해요.','획득하지 않은 열쇠는 수식으로 추리해요. 열쇠 한 개당 10점, 오답당 5점이 줄어요.']
]
export function buildGames(byId){
 const map=new Map()
 for(const e of editions){
  e.list=[]
  const put=(g)=>{e.list.push(g.id);if(g.id>200)map.set(g.id,{...g,series:e.id,cat:e.kind,art:e.art})}
  if(e.id===39||e.id===40)put(byId(e.id))
  if(e.id===38){
   for(const rounds of [5,21])put({...byId(38),id:rounds===5?221:222,eventMode:rounds,title:rounds===5?'랜덤 5종 대결':'전 종목 챌린지',desc:rounds===5?'관객 투표 후 무작위 다섯 종목에 출전해요.':'스물한 종목을 빠짐없이 한 번씩 플레이해요.',mins:rounds===5?3:9,rules:['한 기기를 돌려 가며 관객이 성공 횟수를 예측해요. 투표를 마치면 팀이 최종 구간을 골라요.','각 종목에서 도전 시작을 눌러요. 종목이 바뀌면 다음 팀원에게 기기를 넘겨요.','성공률에 따라 최대 90점, 팀 예측이 맞으면 10점을 받아요.']})
   miniList.forEach(([title,desc],mini)=>put({...byId(38),mini,id:230+mini,title,desc,mins:1,icon:['BrainCircuit','Star','Search','ListChecks','Palette','NotebookPen','Lightbulb','Clock3','Activity','Zap','Layers3','Target','Navigation','Telescope','Dices','NotebookPen','CircleDot','ChartNoAxesCombined','Flag','Grid3X3','UsersRound'][mini],rules:[desc,'도전 시작을 누르면 시간이 흘러요. 성공하면 100점이에요.']}))
  }
  if(e.id===40)quiz.forEach(([title,desc,icon],i)=>put({...byId(40),id:260+i,quiz:i,title,desc,icon,dimension:false,mins:2,rules:[desc,'이 유형만 세 번 풀어요. 한 문제를 마치면 해설을 확인하고 다음 문제로 넘어가세요.']}))
  for(const [id,title,desc,icon,mins,...rules] of extras)if((e.id===39&&id<210)||(e.id===125&&id>300)){
   put({id,title,desc,icon,mins,rules,run:mount})
   if(id===301)put(byId(125))
  }
 }
 return map
}
export const keySymbols=['◆','●','▲']
export function keysFor(team){
 let k=11
 for(const ch of team)k=(k*31+ch.codePointAt(0))%997
 let pool=[1,2,3,4,5,6,7,8,9]
 return keySymbols.map((_,i)=>{k=(k*47+17)%997;return pool.splice(k%pool.length,1)[0]})
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const rand=n=>Math.floor(Math.random()*n)
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const btn=(k,s,cl='',off=false)=>'<button class="'+cl+'" data-mv="'+k+'" '+(off?'disabled':'')+'>'+s+'</button>'
const group=s=>'<div class="epGroup">'+s+'</div>'
const mark=(s,v)=>'<div class="epMeter"><small>'+s+'</small><b>'+v+'</b></div>'
function mount({root,game,signal,sound,finish,progress,team,records}){
 const {id}=game
 const stage=document.createElement('section')
 stage.className='epStage'
 stage.style.setProperty('--theme',editions.find(e=>e.id===game.series).color)
 root.replaceChildren(stage)
 let handle,ended=false
 function draw(badge,title,note,body,fn){
   handle=fn
   stage.innerHTML='<div class="epCard"><div class="epHead">'+icon(game.icon,20)+game.title+'<span>'+badge+'</span></div><h2>'+title+'</h2><p>'+note+'</p>'+body+'</div>'
 }
 stage.addEventListener('click',ev=>{const b=ev.target.closest('[data-mv]');if(!b||b.disabled||!stage.contains(b)||ended)return;sound('tap');handle(b.dataset.mv)},{signal})
 const end=(score,s)=>{ended=true;finish(Math.max(0,Math.min(100,Math.round(score))),s)}
 let round=0,mistakes=0,history=[],notice=''
 if(id===201){
  const values=shuffle([10,14,20,26,30]);let mine=12,theirs=12,points=0,ai=0
  function auction(){
   const v=values[round],mean=history.length?history.reduce((t,a)=>t+a[0],0)/history.length:2
   const bid=Math.max(0,Math.min(5,theirs,round===4?theirs:Math.round((v/20*theirs/(5-round)+mean)/2+rand(3)-1)))
   draw((round+1)+' / 5','보석에 칩을 몇 개 낼까요?','상대와 동시에 공개해요. 입찰한 칩은 돌려받지 못해요.',
    group(mark('우리',mine+'칩')+mark('경매 봇',theirs+'칩'))+'<div class="epGems">'+values.map((n,i)=>'<div class="'+(round===i?'now':i<round?'sold':'')+'">'+icon('Gem',26)+n+'점</div>').join('')+'</div>'+
    group(times(Math.min(5,mine)+1,i=>btn(i,i)))+'<p>지금까지 우리 '+points+'점 · 봇 '+ai+'점</p>'+history.map(([a,b,v])=>'<small class="epRec">'+v+'점 보석　우리 '+a+'칩 · 봇 '+b+'칩　'+(a>b?'획득':a===b?'무승부':'실패')+'</small>').join(''),k=>{
     const n=+k;mine-=n;theirs-=bid;history.push([n,bid,v])
     const won=n>bid?v:n===bid?v/2:0;points+=won;ai+=v-won;round++
     progress?.(points)
     draw(round+' / 5',won===v?'보석 획득!':won?'보석을 나눴어요':'봇이 가져갔어요','우리 '+n+'칩 · 봇 '+bid+'칩　|　이번 점수 +'+won,group(mark('우리',points+'점')+mark('봇',ai+'점'))+btn('ok',round===5?'결과 보기':'다음 입찰','epMain'),()=>round===5?end(points,'우리 '+points+'점 · 봇 '+ai+'점'):auction())
    })
  }return auction()
 }
 if(id===202){
  let left=0,wins=0
  function fresh(){left=9+4*round+rand(3);notice='우리 팀이 먼저 시작해요.';gameTurn()}
  function gameTurn(){
   draw((round+1)+' / 3','남은 돌 '+left+'개','1~3개를 가져가요. 마지막 돌을 가져가면 승리해요.',
    '<div class="epStones">'+times(left,()=>'<i></i>')+'</div><p>'+notice+'</p>'+group(times(3,i=>btn(i+1,(i+1)+'개','',left<=i)))+'<small>힌트 · 상대에게 4의 배수를 남겨 보세요.</small>',k=>{
      left-=+k
      const bot=left?left%4||1+rand(3):0;left-=bot
      notice='우리 '+k+'개 · 봇 '+bot+'개'
      if(left)return gameTurn()
      if(!bot)wins++
      progress?.(Math.round(wins*100/3))
      round++
      draw(round+' / 3',bot?'봇이 마지막 돌을 가져갔어요':'문이 열렸어요!',notice,group(mark('탈출 성공',wins+'회'))+btn('ok',round===3?'결과 보기':'다음 방','epMain'),()=>round===3?end(wins*100/3,'세 방 중 '+wins+'곳에서 탈출했어요.'):fresh())
   })
  }return fresh()
 }
 if(id===302){
  let a=[],used=0,opt=0,loss=0
  function reset(){a=[1+rand(3),rand(4),rand(4)];used=0;let prev=0;opt=0;for(const n of a){prev=(8-n-prev)%4;opt+=prev}render()}
  function render(){
   const solved=a.every(v=>!v)
   if(solved)progress?.(Math.max(0,Math.round(100*(round+1)/3)-loss-(used-opt)))
   draw((round+1)+' / 3',solved?'잠금 해제!':'모든 바늘을 위로 맞추세요','선택한 원판과 바로 오른쪽 원판이 함께 돌아요.',group(a.map((v,i)=>'<div class="epDial '+(!v?'set':'')+'"><i style="transform:rotate('+v*90+'deg)">↑</i></div>').join(''))+
   (solved?btn('ok',round===2?'열쇠 받기':'다음 자물쇠','epMain'):group(times(3,i=>btn(i,(i+1)+'번 ↻'))))+'<p>'+used+'회 회전 · 최소 '+opt+'회</p>',k=>{
    if(k==='ok'){loss+=used-opt;if(++round===3)return end(100-loss,'자물쇠 3개 해제 · 추가 회전 '+loss+'회');return reset()}
    used++;a[+k]=(a[+k]+1)%4;if(+k<2)a[+k+1]=(a[+k+1]+1)%4;render()
   })
  }return reset()
 }
 const memory=id===203,radio=id===301,vault=id===303
 const digits=memory?['◆','●','▲','★','☀','♥']:vault?[1,2,3,4,5,6,7,8,9]:[1,2,3,4,5,6]
 const symbols=['♠','★','◆','●','▲','♥'], order=shuffle([0,1,2]),keys=keysFor(team),prior=[301,125,302]
 const missing=prior.filter(n=>records[n]==null).length
 const tries=6+[39,201,202,203].filter(n=>records[n]>=50).length
 let input=[],secret=[],hidden=false
 function prepare(){
   secret=vault?order.map(i=>keys[i]):memory?Array.from({length:4+round},()=>digits[rand(6)]):shuffle(digits).slice(0,radio?3+round:3)
   hidden=!memory;input=[];notice='';render()
 }
 function render(){
  const legend=radio?group(symbols.map((v,i)=>mark(v,i+1)).join('')):vault?group(keys.map((v,i)=>mark(keySymbols[i],records[prior[i]]==null?(v+3)+' − 3':v)).join('')):''
  const prompt=radio?secret.map(n=>symbols[n-1]).join(' '):vault?order.map(i=>keySymbols[i]).join(' '):memory?(hidden?'신호를 순서대로 입력하세요':secret.join(' ')):'왕관의 세 자리 암호'
  const hint=radio?'기호표를 읽고 같은 순서로 숫자를 눌러요.':vault?'위 기호 순서대로 열쇠 번호를 입력해요. 미수집 열쇠는 수식을 풀어요.':memory?(hidden?'같은 기호가 반복될 수도 있어요.':'팀원끼리 앞뒤를 나눠 외우고 준비되면 가려요.'):'서로 다른 숫자 세 개를 골라요. 정확은 자리까지 맞은 수, 이동은 자리만 다른 수예요.'
  draw(id===204?'기회 '+(tries-history.length)+'회':vault?'열쇠 '+(3-missing)+' / 3':(round+1)+' / 3',prompt,hint,legend+
  (!hidden?btn('hide','신호 가리기','epMain'):group(times(secret.length,i=>'<div class="epDigit">'+(input[i]??'·')+'</div>'))+group(digits.map((n,i)=>btn(i,n,'',input.length>=secret.length||(!memory&&!radio&&input.includes(n)))).join(''))+
  group(btn('erase','한 칸 취소','',!input.length)+btn('submit',vault?'상자 열기':'정답 확인','epMain',input.length!==secret.length)))+
  '<p role="status">'+notice+'</p>'+history.slice().reverse().map(v=>'<small class="epRec">'+v+'</small>').join(''),k=>{
    if(k==='hide'){hidden=true;return render()}
    if(k==='erase'){input.pop();return render()}
    if(k!=='submit'){input.push(digits[+k]);return render()}
    const good=input.every((n,i)=>n===secret[i])
    if(good){
      if((memory||radio)&&++round<3){progress?.(Math.round(Math.max(10,100-mistakes*5)*round/3));sound('hit');return prepare()}
      const score=Math.max(10,100-mistakes*(id===204?10:5)-(vault?missing*10:0))
      progress?.(score)
      const text=memory?'세 신호를 복원했어요.':radio?'출발 암호를 모두 해독했어요.':vault?'숨겨진 별의 보물을 찾았어요!':'왕관의 암호 '+secret.join('')+' · '+(mistakes+1)+'회 만에 성공'
      return draw('성공',vault?'황금 상자가 열렸어요!':memory?'부활 성공!':radio?'탐험 허가 완료':'왕관 획득!',text,'<img class="epReward" alt="" src="'+game.art+'">'+btn('end','결과 보기','epMain'),()=>end(score,text))
    }
    mistakes++;sound('lose')
    if(memory||radio)progress?.(Math.round(Math.max(10,100-mistakes*5)*round/3))
    if(id===204){
      const exact=input.filter((n,i)=>n===secret[i]).length
      history.push(input.join('  ')+'　 ·　 정확 '+exact+'　이동 '+(input.filter(n=>secret.includes(n)).length-exact))
      if(mistakes===tries)return end(0,'암호는 '+secret.join('')+'였어요. 새로운 암호에 다시 도전하세요.')
    }else{notice='다시 확인해 보세요. −5점';if(memory)hidden=false}
    input=[];render()
  })
 }
 prepare()
}

