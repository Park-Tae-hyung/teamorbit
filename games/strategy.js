// Small group strategy and cooperative simulations. All game state is ephemeral.
export const games = [
 [41,'에너지 경매','크리스털의 가치를 읽고 상대보다 한발 앞서 입찰하세요.',3,'Gem','에너지 20개로 다섯 번 입찰해요. 한 번 쓴 에너지는 돌아오지 않아요.','높게 부른 쪽이 크리스털을 차지해요. 동점이면 절반씩 나눠요. 협상권으로 한 번 공동 낙찰도 가능해요.','다음 크리스털의 가치와 상대의 잔량을 보고 총가치의 절반 이상을 확보하세요.'],
 [44,'럭키 다이스','남길 눈을 골라 주사위 다섯 개로 조합에 도전하세요.',3,'Dices','주사위를 누르면 눈이 고정돼요. 남은 주사위만 두 번까지 다시 굴려요. 센서를 켜면 흔들어서 굴릴 수 있어요.','같은 눈 3개는 8점, 4개는 16점, 5개는 25점, 5연속은 20점을 합계에 더해요.','팀 목표는 다시 굴리기 전에 정해요. 달성하면 보너스를 받고, 실패하면 그만큼 잃어요. 세 판 합계 120점이 만점이에요.'],
 [46,'타임 펀드','과거로 돌아가 산업별 뉴스를 읽고 자금을 나눠 보세요.',4,'ChartSpline','1995년부터 5년씩 다섯 번 투자해요. 뉴스와 수익률은 게임용 가상 자료예요.','기상·기술 뉴스에서 혜택을 볼 산업을 찾아요. 남은 자금은 그대로 유지돼요.','한 시대가 지날 때마다 수익률이 반영돼요. 처음 자산 100을 두 배로 키워 보세요.'],
 [50,'스타트업 타이쿤','첫 제품 출시부터 해외 진출까지 회사를 이끌어 보세요.',4,'Building2','매 분기 중요한 결정을 하나씩 내리세요.','결정에 따라 자금과 신뢰, 기술력이 바뀌어요. 세 지표는 0~100 사이예요.','세 지표의 평균과 최저점을 더해 반으로 나눈 값이 기업 가치 지수예요. 6분기 말 72 이상이면 만점이에요.'],
 [51,'비밀 정보 거래소','기밀 문서를 열어 가장 유망한 회사를 추리하세요.',3,'MailOpen','세 회사 중 한 곳의 주가가 급등할 거예요.','과거로 돌아가 암호를 풀어요. 복고 퀴즈를 맞히면 보상을 깎지 않고 힌트를 볼 수 있어요.','정답은 25점, 유료 힌트를 쓰면 20점이에요. 네 번의 기회를 잘 살려요.'],
 [59,'마켓 나인','아홉 개의 시장에 칩을 배치해 점유율을 높여 보세요.',4,'LayoutGrid','시장을 누르면 칩이 하나씩 쌓여요. 한 곳에 최대 4개까지 놓을 수 있어요.','매 라운드 칩 12개를 나누세요. 상대보다 더 많이 놓은 시장에서 점수를 얻어요.','같은 수면 양쪽 모두 0점이에요. 한 판에 한 번 시장 분석으로 상대 칩을 확인하세요.'],
 [60,'히어로 원정대','초능력의 조합을 찾아 다섯 도시의 문제를 해결하세요.',3,'ShieldCheck','상황에 맞게 대원 두 명을 선택하세요. 한 번 더 누르면 선택이 풀려요.','두 사람의 추진력과 분석력, 공감력을 각각 합산해요.','모든 기준을 채우고 출동하면 20점을 얻어요. 일부만 채워도 항목마다 5점씩 얻어요.'],
 [73,'대화 탐정단','대화를 막는 표현을 발견하고 팀의 말문을 열어 보세요.',3,'MessagesSquare','팀원이 던진 한마디에서 대화를 어렵게 만드는 표현을 찾아요.','대화가 이어지도록 다른 관점에서 말을 고쳐 보세요.','다섯 상황을 지나며 장애물 발견과 표현 고치기에서 각각 10점을 받아요.'],
 [76,'오빗 증권','가상 주식 두 종목을 사고팔며 시장 변화에 대응하세요.',4,'ChartCandlestick','코인 100개로 시작해요. 매일 두 종목의 가격과 예보를 확인하세요.','더하기로 한 주를 사고 빼기로 한 주를 팔아요. 최대 매수와 전량 매도로 한 번에 거래할 수 있어요.','8일 뒤 남은 주식도 시세로 환산해요. 총자산 180코인을 목표로 도전하세요.'],
 [79,'리더의 항로','탐사선의 선장이 되어 팀과 함께 목적지에 도달하세요.',3,'Compass','기항지에서 팀과 의논하고 선택지를 하나씩 고르세요.','탐사 진척도, 팀의 신뢰, 여유 물자를 고르게 관리해요.','세 지표의 평균과 최저점을 더해 반으로 나눈 값이 탐사 지수예요. 귀항할 때 72 이상이면 만점이에요.'],
 [91,'팀 시그널','순서대로 신호를 터치하고 팀원 간 호흡을 분석하세요.',2,'Activity','팀원끼리 색을 하나씩 맡아요. 혼자서 모든 색을 맡아도 돼요.','현재 강조된 모양을 누르세요. 센서를 켜면 주황색 마름모는 기기를 흔들어서 입력해도 돼요.','3라운드 동안 정확도와 평균 반응 속도를 측정해요. 틀려도 같은 신호에 다시 도전할 수 있어요.'],
 [95,'인생의 갈림길','선택을 이어 나가며 내가 중요하게 여기는 가치를 만나요.',3,'Signpost','인생의 여섯 장면에서 마음이 가는 길을 고르세요.','선택마다 새로운 경험과 관계, 나만의 여유가 쌓여요.','결과에서 내 선택의 경향을 확인해요. 정답 없이 여섯 장면을 마치면 100점이에요.'],
 [116,'타임 팩토리','남은 시간과 생산 속도를 따져 최고 기록을 노려 보세요.',3,'Timer','작업 시간 24분을 배분하세요. 한 번에 한 작업만 할 수 있어요.','생산으로 점수를 얻거나 설비를 개선해 이후 분당 수익을 높여요.','남은 시간을 한 번에 생산에 쓸 수도 있어요. 160개를 완성하면 만점이에요.'],
 [118,'스피드 버저','한 화면에서 팀 투표와 버저, 즉석 퀴즈를 진행하세요.',3,'BellRing','한 기기에서 투표, 자유 버저, 5문제 즉석 퀴즈를 진행해요. 버저와 퀴즈는 2~4팀이 참가해요.','투표에서는 차례로 한 표씩 넣어요. 버저에서는 가장 먼저 누른 팀이 답해요.','결과를 확인하고 기록을 마치세요. 진행용 활동이므로 완료하면 100점이에요.']
].map(([id,title,desc,mins,icon,...rules])=>({id,title,desc,mins,icon,rules}))

const range=n=>Array.from({length:n},(_,i)=>i)
const rand=n=>Math.floor(Math.random()*n)
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const sum=a=>a.reduce((x,y)=>x+y,0), clamp=(n,m=100)=>Math.max(0,Math.min(n,m)), signed=n=>n>0?'+'+n:String(n)
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(id,label,cls='',disabled=false)=>`<button type="button" data-s="${id}" class="st-btn ${cls}" ${disabled?'disabled':''}>${label}</button>`
const action=(label,disabled=false)=>btn('go',label,'st-go',disabled)
const hint=s=>`<div class="st-hint">${s}</div>`
const row=(...els)=>`<div class="st-row">${els.join('')}</div>`
const stats=(...a)=>`<div class="st-stats">${a.map(([label,value])=>`<div><small>${label}</small><strong>${value}</strong></div>`).join('')}</div>`
const meter=(val,max=100)=>`<div class="st-meter"><b style="width:${clamp(val/max*100)}%"></b></div>`
const stepper=(i,v,lower,upper)=>row(btn('m'+i,'<span aria-label="줄이기">−</span>','st-step',v<=lower),`<strong>${v}</strong>`,btn('p'+i,'<span aria-label="늘리기">＋</span>','st-step',v>=upper))
const grid=(n,content)=>`<div class="st-grid" style="--cols:${n}">${content.join('')}</div>`
const options=opts=>`<div class="st-opts">${opts.map((o,i)=>btn(i,`<i>${'ABCDE'[i]}</i><span>${o}</span>`)).join('')}</div>`
const path=(n,r)=>`<div class="st-route">${range(n).map(i=>`<b class="${i===r?'on':i<r?'passed':''}">${i<r?'✓':i+1}</b>`).join('')}</div>`
const speaker=(text,by='상황판')=>`<div class="st-note"><small>${by}</small>${text}</div>`
const panel=(title,body)=>`<div class="st-panel"><small>${title}</small>${body}</div>`
const stamp=(text,caption)=>`<div class="st-stamp"><strong>${text}</strong><small>${caption}</small></div>`
const pair=(a,b,unit='점')=>stats(['우리 팀',a+unit],['컴퓨터',b+unit])
const ticker=(n,r)=>`<span class="st-count">${r+1} / ${n}</span>`
// A miniature vista records the crew's progress on the six-stage journeys.
function vista(id,step,metrics){
 const ship=id===79,city=id===50,x=42+step*101
 const a=city?'#7961fc':ship?'#1687b3':'#d2599b'
 const b=city?'#ffb778':ship?'#74f4ff':'#ffc789'
 const mountain=(base,fill,offset)=>'<path fill="'+fill+'" d="M0,116 L'+range(14).map((n)=>n*48+','+(base-((n*17+offset)%28))).join(' L')+' L620,116Z"/>'
 const skyline=range(16).map(i=>{
  const h=14+(i*29+13)%45
  return `<g transform="translate(${i*40-10} ${106-h})"><rect width="38" height="${h}" rx="2" fill="${i%3===1?'#182541':'#292348'}"/><rect width="28" height="${h-7}" x="5" y="5" fill="url(#stWindows)" opacity=".52"/></g>`
 }).join('')
 const towers=metrics.map((n,i)=>{
  let h=n*.48+25
  return `<g transform="translate(${256+i*38} ${106-h})"><rect width="35" height="${h}" rx="2" fill="#09162c"/><rect width="35" height="3" fill="${['#7efeed','#a792ff','#ffc473'][i]}"/><rect width="26" height="${h-9}" x="5" y="6" fill="url(#stWindows)"/></g>`
 }).join('')
 const boat=`<g transform="translate(${x},63)"><g class="st-boat">
  <path d="M-25 5H28L17 17H-16Z" fill="#18213d" stroke="#94e8ff"/><path d="M-3-39V4H-24Z" fill="#fff5d5"/><path d="M1-32V4H19Z" fill="#73f9fe"/><path d="M-3-40H13L-3-32Z" fill="#ffb274"/>
  <path d="M-29 20H25M-20 24H12" stroke="#8bf9ff" stroke-width="1.5" opacity=".65"/>
 </g></g>`
 const journey=`<path d="M0 76 Q100 59 206 74 T420 78 T620 66V115H0Z" fill="#291e44"/>
 <path d="M0 88 Q150 76 329 84 T620 75V115H0Z" fill="#0e132b"/>
 <g transform="translate(${x},68)"><circle cx="0" cy="-10" r="11" fill="#fff" opacity=".11"/><path d="M0 8Q-20-8-9-18Q0-27 9-18Q20-8 0 8" fill="#ffcfa5"/><circle cy="-11" r="5" fill="#71366b"/></g>`
 return `<svg class="st-vista" viewBox="0 0 590 116" role="img" aria-label="6단계 중 ${step+1}단계">
 <defs><linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0e1430"/><stop offset=".59" stop-color="${a}"/><stop offset=".82" stop-color="${b}"/></linearGradient><linearGradient id="stOcean" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#138cb2"/><stop offset="1" stop-color="#041033"/></linearGradient>
 <pattern id="stWindows" width="7" height="8" patternUnits="userSpaceOnUse"><rect width="3" height="4" fill="#9df7ff"/></pattern></defs>
 <rect width="590" height="116" fill="url(#stSky)"/>
 ${range(36).map(i=>`<circle cx="${(i*107+19)%591}" cy="${(i*29+11)%56}" r="${.45+i%4*.25}" fill="white" opacity=".76"/>`).join('')}
 <circle cx="${470-27*step}" cy="${64-step*7}" r="35" fill="${b}" opacity=".12"/>
 <circle cx="${470-27*step}" cy="${64-step*7}" r="21" fill="${b}"/>
 ${mountain(82,'#303067',5)}${mountain(91,'#171f48',8)}
 ${city?skyline+towers:ship?'<rect y="72" width="590" height="46" fill="url(#stOcean)"/>'+boat:journey}
 <rect y="94" width="590" height="22" fill="#03081dc9"/><path d="M42 105H548" stroke="#858daf" stroke-width="2"/>
 <path d="M42 105H${x}" stroke="#70f8ed" stroke-width="3"/>
 ${range(6).map(i=>`<circle cx="${42+i*101}" cy="105" r="${step===i?7:4}" fill="${step>=i?'#70f8ed':'#536187'}" stroke="${step===i?'white':'#0c122a'}" stroke-width="2"/>`).join('')}
 </svg>`
}

// The same units are used on both lines, including at the first observation.
function quoteGraph(data,labels,unit='코인'){
 const all=data.flat(),min=Math.max(0,Math.min(...all)-1),max=Math.max(...all)+1
 const colors=['#71f7db','#c0a2ff']
 const priceY=n=>87-75*(n-min)/(max-min),step=288/Math.max(1,data[0].length-1)
 const svg=data.map((arr,index)=>{
  const points=arr.map((p,i)=>[29+i*step,priceY(p)]),tone=colors[index],last=points.at(-1),y=last[1]
  const near=index?priceY(data[0].at(-1)):priceY(data[1].at(-1))
  const textY=Math.abs(y-near)<14?clamp((y+near)/2+(index?9:-8),8,94):y
  const segments=points.map(([x,y])=>x+','+y).join(' ')
  return `<g stroke="${tone}" stroke-linejoin="round"><polygon fill="${tone}" opacity=".058" stroke="none" points="29,91 ${segments} ${last[0]},91"/><polyline fill="none" stroke-width="2.6" points="${segments}"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#070d1e" stroke-width="1.5"/>`).join('')}<circle cx="${last[0]}" cy="${y}" r="4" fill="${tone}"/><text x="${last[0]+9}" y="${textY+4}" stroke="none" fill="${tone}" font-size="14" font-weight="750">${arr.at(-1)}</text></g>`
 }).join('')
 return `<div class="st-quotes"><svg class="st-chart" viewBox="0 0 362 99" role="img" aria-label="${labels.map((name,i)=>name+' '+data[i].join(', ')+' '+unit).join(' / ')}">${[max,Math.round((max+min)/2),min].map(n=>`<text x="1" y="${priceY(n)+4}" fill="#afbed9" font-size="11">${n}</text>`).join('')}${svg}</svg><div>${labels.map((name,i)=>`<span style="color:${colors[i]}">${name}　${signed(data[i].at(-1)-data[i][0])}</span>`).join('')}</div></div>`
}
const chamber=(text)=>'<div class="st-coach"><i aria-hidden="true"></i>'+text+'</div>'

export function mount(ctx){
 const {root,game,signal,sound}=ctx
 root.innerHTML='<div class="st-scene"><section class="st-main"></section></div>'
 const main=root.querySelector('.st-main')
 let onPress,finished=false
 const useShake=(selector)=>{
  let lastPulse=-Infinity
  ctx.sensors?.on?.(e=>{
   if(!e.shake||!ctx.sensors?.enabled?.()||signal.aborted||finished||document.hidden||document.querySelector('dialog[open]'))return
   const now=performance.now(),control=main.querySelector(selector)
   if(!control||control.disabled||now-lastPulse<480)return
   lastPulse=now;press(control.dataset.s)
  })
 }
 function show(title,body,cb,tag=''){
  main.innerHTML=`<div class="st-head"><h2>${title}</h2>${tag}</div>${body}`
  onPress=cb
 }
 let lastScore=0
 function progress(score){
  if(finished||signal.aborted||!ctx.progress)return
  const value=clamp(Math.round(score))
  if(value!==lastScore){lastScore=value;ctx.progress(value)}
 }
 function finish(score,text){if(finished||signal.aborted)return; progress(score);finished=true;ctx.finish(clamp(Math.round(score)),text)}
 function press(key){if(finished||signal.aborted)return;sound('tap');onPress(key,Number(key.slice(1)))}
 main.addEventListener('click',e=>{
  const hit=e.target.closest('button[data-s]')
  if(!hit||hit.disabled)return
  const retain=e.detail===0&&hit.matches('.st-step,.st-hold,.st-hero,.st-cell')
  press(hit.dataset.s)
  if(retain&&!finished&&!signal.aborted){
   const replacement=main.querySelector('[data-s="'+hit.dataset.s+'"]')
   if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true})
  }
 },{signal})
 function report(title,body,last,next,win=true){
  sound(win?'win':'lose');show(title,body+action(last?'결과 보기':'계속하기'),next)
 }
 ;({41:auction,44:dice,46:fund,50:decisions,51:files,59:districts,60:heroes,73:dialog,76:trader,79:decisions,91:reflex,95:decisions,116:factory,118:buzzer})[game.id]()
 function auction(){
  const prices=shuffle([10,14,18,24,34])
  let round=0,a=0,b=0,energy=20,cpu=20,v=2,alliance=true,coalition=false
  function play(){
   const price=prices[round]
   show('크리스털 입찰',pair(a,b)+`<div class="st-gems">${prices.map((p,i)=>`<div class="${i===round?'on':i<round?'passed':''}"><i></i>${p}점</div>`).join('')}</div>`+
     stats(['남은 에너지',energy],['상대 에너지',cpu])+panel('이번 입찰량',row(btn('none','비우기','st-mini',!v),stepper(0,v,0,energy),btn('full','모두','st-mini',v===energy))+meter(v,20))+(alliance?btn('ally',coalition?'협상 취소':'공동 낙찰 협상 · 1회',coalition?'selected':'st-soft'):'')+
     hint(coalition?'두 팀이 각자 에너지 1개를 냅니다. '+price/2+'점씩 확정할까요?':'상대와 같은 수를 내면 '+price/2+'점씩 나눠 가져요.')+action(coalition?'공동 낙찰 확정':price+'점에 도전'),k=>{
     if(k==='ally'){coalition=!coalition;return play()}
     if(k!=='go'){coalition=false;v=k==='none'?0:k==='full'?energy:v+(k==='m0'?-1:1);return play()}
     let bid=round===4?cpu:clamp(Math.round(cpu*price/sum(prices.slice(round))+rand(3)-1),Math.min(cpu,energy+1))
     let joined=coalition
     if(joined){alliance=false;coalition=false;bid=1;v=1}
     cpu-=bid;energy-=v;alliance=alliance&&energy>0&&cpu>0
     const won=v>bid?price:v===bid?price/2:0
     a+=won;b+=price-won
     progress(a)
     report(won===price?'낙찰 성공':won?'공동 낙찰':'상대가 낙찰',stats(['우리 입찰',v],['상대 입찰',bid])+stamp('+'+won+'점',joined?'협상 성사':'이번 크리스털')+pair(a,b)+chamber(round===4?'모든 입찰이 끝났어요.':'남은 크리스털은 총 '+sum(prices.slice(round+1))+'점이에요. 다음 라운드에 우리 팀은 '+energy+'개, 상대는 '+cpu+'개를 쓸 수 있어요.'),round===4,()=>{
       v=Math.min(energy,3);if(++round===5)return finish(a,`우리 팀 ${a}점 · 컴퓨터 ${b}점`);play()
     },won>0)
   },ticker(5,round))
  }
  play()
 }
 function dice(){
  const roll=()=>range(5).map(()=>1+rand(6))
  function value(d){
   let max=Math.max(...d.map(n=>d.filter(x=>x===n).length)),straight=new Set(d).size===5&&Math.max(...d)-Math.min(...d)===4
   return sum(d)+(straight?20:[0,0,0,8,16,25][max])
  }
  const face=d=>`<span class="st-die" aria-label="${d}">${range(9).map(n=>`<b class="${['','4','08','048','0268','02468','023568'][d].includes(String(n))?'pip':''}"></b>`).join('')}</span>`
  let d=roll(),held=new Set(),tries=2,r=0,a=0,b=0,stake=0
  useShake('[data-s="roll"]')
  const combo=()=>({0:'기본',8:'트리플',16:'포 카드',25:'다섯 쌍둥이',20:'스트레이트'})[value(d)-sum(d)]
  function play(){
   show('남길 주사위를 고르세요',pair(a,b)+grid(5,d.map((n,i)=>btn(i,face(n)+'<small>'+(held.has(i)?'고정':'굴림')+'</small>',held.has(i)?'st-hold selected':'st-hold')))+
    stats(['눈의 합',sum(d)],[combo(),signed(value(d)-sum(d))],['이번 점수',value(d)])+
    (tries===2?panel('함께 정하는 목표 · 재굴림 전에 선택',grid(3,[0,3,7].map(n=>btn('risk'+n,n?((n===3?25:32)+'점 이상<small>±'+n+'점</small>'):'예측 안 함',n===stake?'selected':'st-mini')))):hint(stake?'목표 '+(stake===3?25:32)+'점 이상 · 보너스 또는 감점 '+stake+'점':'같은 숫자 3개 이상, 또는 연속된 다섯 숫자에 보너스가 붙어요.'))+
    (ctx.sensors?.enabled?.()?hint('휴대폰을 가볍게 흔들면 고정하지 않은 주사위를 굴려요.'):'')+
    row(btn('roll',`다시 굴리기 · ${tries}`,'',!tries||held.size===5),action('점수 확정')),k=>{
     if(k.startsWith('risk')){stake=Number(k.slice(4));return play()}
     if(k==='roll'){tries--;sound('hit');d=d.map((x,i)=>held.has(i)?x:1+rand(6));play();main.querySelectorAll('.st-hold:not(.selected) .st-die').forEach(el=>el.classList.add('st-rolling'));return}
     if(k!=='go'){const i=+k;held.has(i)?held.delete(i):held.add(i);return play()}
     let bot=roll()
     for(let i=0;i<2;i++){
      if(value(bot)>=32)break
      const mode=bot.slice().sort((u,v)=>bot.filter(n=>n===v).length-bot.filter(n=>n===u).length||v-u)[0]
      bot=bot.map(n=>n===mode||n>=5?n:1+rand(6))
     }
     const risk=stake===0?0:(value(d)>=(stake===3?25:32)?stake:-stake)
     const net=value(d)+risk
     a+=net;b+=value(bot)
     progress(a/1.2)
     report(net===value(bot)?'무승부':net>value(bot)?'이번 판 승리':'이번 판 패배',panel('우리 팀 · '+net+'점'+(stake?' (예측 '+signed(risk)+'점)':''),grid(5,d.map(face)))+panel('컴퓨터 · '+value(bot)+'점',grid(5,bot.map(face)))+pair(a,b),r===2,()=>{
      if(++r===3)return finish(a/1.2,`우리 팀 ${a}점 · 컴퓨터 ${b}점 · 누적 120점이면 만점`)
      held.clear();d=roll();tries=2;stake=0;play()
     },net>=value(bot))
    },ticker(3,r))
  }
  play()
 }
 function fund(){
  const sectors=['태양광','항공','농업'], news=[
   ['도시의 모든 지붕에 햇빛 발전소 설치 의무화',[30,-8,6],'새 규제로 설비 회사의 수주가 늘었어요.'],
   ['도서 지역에 하늘길 개통, 관광객 급증',[-6,32,10],'신규 노선의 좌석이 빠르게 팔렸어요.'],
   ['무인 온실 수확량 두 배 증가, 해외 수요 강세',[8,-12,28],'수확량이 늘어난 만큼 수출 물량도 증가했어요.'],
   ['항공 연료비 하락, 곡물은 공급 과잉',[-5,25,-10],'항공사 비용은 줄었고 곡물 가격은 내렸어요.'],
   ['식량 자급을 위한 스마트 농장 보조금 확대',[5,-15,30],'보조금으로 농가의 장비 교체 비용이 줄었어요.'],
   ['해상 태양광 신기술 개발로 설치 단가 급락',[26,6,-12],'효율이 좋아진 발전소에 신규 계약이 몰렸어요.'],
   ['맑은 날이 이어지며 가뭄 심화, 태양광 발전량 증가',[29,2,-18],'일조량이 늘었지만 농가는 물 부족에 시달렸어요.'],
   ['저비용 항공사 등장, 연료 소비를 줄인 비행기 보급',[3,28,-6],'운임이 내려가고 여행 수요가 늘었어요.'],
   ['도심 농장 직거래 인기, 수입 식품 운송비 상승',[-4,-9,31],'지역 농산물을 사는 소비자가 늘었어요.']
  ]
  let eras=shuffle(news).slice(0,5),r=0,assets=100,parts=[2,2,2]
  const records=[[100],[100]],weights=[],gains=[0,0,0]
  const paint=()=>quoteGraph(records,['우리 팀','세 산업 균등 배분'],'코인')
  const play=()=>{
   let [title,rates,why]=eras[r],maxWeight=Math.max(...parts)
   show((1995+r*5)+'년 · 가상 시장',stats(['자산',assets],['현금 비중',(10-sum(parts))*10+'%'])+speaker(title,'당시의 가상 뉴스')+
    sectors.map((s,i)=>`<div class="st-line"><b class="st-sector">${s} · ${parts[i]*10}%${meter(parts[i],10)}</b>${stepper(i,parts[i],0,10-sum(parts)+parts[i])}</div>`).join('')+
    grid(3,[btn('cash','현금 보유','st-mini'),btn('split','3개 분산','st-mini'),btn('restore','직전 배분','st-mini',!r)])+
    chamber(maxWeight>=7?'한 산업에 자산의 '+maxWeight*10+'%를 맡겼어요. 반대 결과가 나와도 괜찮을지 의논해 보세요.':'한 칸은 현재 자산의 10%예요. 투자하지 않은 금액은 현금으로 남아요.')+
    action('5년 뒤로 이동'),(k,i)=>{
     if(k==='cash'){parts=[0,0,0];return play()}
     if(k==='split'){parts=[3,3,3];return play()}
     if(k==='restore'){parts=weights.at(-1).slice();return play()}
     if(k!=='go'){parts[i]+=k[0]==='p'?1:-1;return play()}
     const ret=sum(rates.map((rate,i)=>rate*parts[i]))/10
     parts.forEach((v,i)=>gains[i]+=v*rates[i]*assets/1000)
     weights.push(parts.slice())
     assets=Math.round(assets*(1+ret/100))
     progress(assets/2)
     records[0].push(assets);records[1].push(Math.round(records[1].at(-1)*(1+sum(rates)/300)))
     const concentration=sum(weights.map(a=>Math.max(...a)))/weights.length
     const profile=sum(weights.map(sum))/weights.length<5?'현금 보유형':concentration>=6?'집중 투자형':'분산 투자형'
     report((2000+r*5)+'년 · 수익률 '+signed(ret)+'%',paint()+stats(...sectors.map((s,i)=>[s,signed(rates[i])+'%']))+
      speaker(why,'결산 · '+assets+'코인')+
      (r===4?chamber(profile+' · 균등 배분과의 차이 '+signed(assets-records[1].at(-1))+'코인. '+(Math.max(...gains)>0?sectors[gains.indexOf(Math.max(...gains))]+' 분야의 누적 기여도가 가장 컸어요.':'다음에는 기사에서 수혜 산업의 단서를 찾아보세요.')):hint('균등 배분은 세 산업에 ⅓씩 투자한 경우예요. 금액은 반올림해요.')),r===4,()=>{
      if(++r===5)return finish(assets/2,profile+' · 최종 자산 '+assets+' · 수익률 '+signed(assets-100)+'%')
      parts=[0,0,0];play()
     },ret>=0)
    },ticker(5,r))
  }
  play()
 }
 function files(){
  let r=0,total=0
  const names=['블루윙 항공','루나밭 농장','솔라뷰 영화사','오로라 음반','허니칩 반도체','스텝업 건설','네오숲 제지','아쿠아 생수']
  const quizzes=[
   ['필름을 넣고 사진을 찍은 뒤 인화하려면 어디로 갈까요?','사진관','세탁소','전파사'],
   ['카세트 플레이어로 음악을 들으려면 무엇을 넣을까요?','자기 테이프','사진 필름','플로피 디스크'],
   ['동전을 넣고 수화기를 든 뒤 번호를 누르는 기계는 무엇일까요?','공중전화','휴대용 라디오','복사기'],
   ['끝까지 본 비디오테이프를 처음부터 보려면 어떤 버튼을 누를까요?','되감기','녹화','빨리 감기']
  ]
  const clues=[
   ['세 자리 숫자의 합',([a,b,c])=>a+b+c],
   ['앞 두 숫자의 곱에 끝 숫자를 더한 값',([a,b,c])=>a*b+c],
   ['세 자리 중 가장 큰 숫자와 작은 숫자의 차',([a,b,c])=>Math.max(a,b,c)-Math.min(a,b,c)],
   ['첫 숫자와 끝 숫자의 합에서 가운데 숫자를 뺀 값',([a,b,c])=>a+c-b]
  ]
  const codes=range(729).map(i=>[1+Math.floor(i/81),1+Math.floor(i/9)%9,1+i%9])
  function round(){
   const choices=shuffle(names).slice(0,3),pick=rand(3),win=choices[pick],[clue,key]=clues[r],used=new Set()
   const cards=shuffle(codes).filter(c=>{if(used.has(key(c)))return false;used.add(key(c));return true}).slice(0,3)
   let opened=false,extra=false,attempt=false,discount=false
   function play(){
    show((1984+r*5)+'년 · 가상 거래소',stats(['누적 점수',total],['정답 보상',extra&&!discount?'20점':'25점'])+
     grid(2,[btn('d0',opened?clue+' = '+key(cards[pick]):'<i class="st-folder"></i>암호 문서 열기','st-doc',opened),
     btn('d1',extra?'이름의 첫 글자는 ‘'+win[0]+'’':'<i class="st-folder"></i>힌트 · 보상 −5점','st-doc',!opened||extra)])+
     (opened&&!attempt&&!extra?btn('quest','복고 퀴즈로 무료 힌트 받기','st-soft'):'')+
     hint(opened?'암호와 일치하는 기업 코드를 찾아보세요.':'암호를 풀고 세 자리 기업 코드를 대조해 보세요.')+
     (opened?options(choices.map((name,i)=>name+'<b class="st-code">'+cards[i].join('')+'</b>')):''),k=>{
      if(k==='quest'){
       attempt=true
       const [question,...answers]=quizzes[r],choices=shuffle(answers)
       return show('그때 그 시절',speaker(question,'무료 힌트 도전')+options(choices),s=>{
        discount=choices[+s]===answers[0];extra=discount
        report(discount?'무료 힌트 획득':'아깝게 놓쳤어요',hint(discount?'이번에는 25점 보상을 유지해요.':'정답은 ‘'+answers[0]+'’이에요. 유료 힌트는 여전히 쓸 수 있어요.'),false,play,discount)
       })
      }
      if(k==='d0'){opened=true;return play()}
      if(k==='d1'){extra=true;return play()}
      const yes=+k===pick,gain=yes?(extra&&!discount?20:25):0;total+=gain
      progress(total)
      report(yes?'예측 성공':'다른 회사가 급등했어요',stamp(win+' · '+cards[pick].join(''),'급등 기업')+
       hint(clue+' = '+key(cards[pick]))+stats(['획득',signed(gain)],['누적 점수',total]),r===3,()=>{
       if(++r===4)return finish(total,`네 번의 암호 해독으로 ${total}점을 모았어요.`);round()
      },yes)
     },ticker(4,r))
   }
   play()
  }
  round()
 }
 function districts(){
  const labels=['데이터','물류','금융','광물','제조','의료','식량','전력','물']
  const shapes=['M5 4H19V9H5ZM5 15H19V20H5ZM8 6H9M8 17H9','M2 6H14V17H2ZM14 9H18L22 14V17H14ZM5 19H8M16 19H19','M2 8L12 3L22 8ZM6 11V18M12 11V18M18 11V18M3 21H21','M3 9L7 4H17L21 9L12 21ZM3 9H21M7 4L12 21L17 4','M3 20V4H7V13L14 8V13L21 8V20ZM7 17H9M15 17H17','M9 3H15V9H21V15H15V21H9V15H3V9H9Z','M12 21V6M12 15Q4 15 4 7Q12 7 12 15ZM12 19Q20 19 20 11Q12 11 12 19ZM12 10Q8 6 12 2Q16 6 12 10','M14 2L4 14H11L10 22L20 10H13Z','M12 2C9 7 5 10 5 14A7 7 0 0 0 19 14C19 10 15 7 12 2ZM8 14Q8 17 11 18']
  const stages=['시장 개방','경쟁 심화','독점 경쟁']
  const tactics=['초기 시장은 가치 차이가 작아요. 넓게 배분하면 여러 곳을 선점할 수 있어요.','지난 판에 칩을 많이 둔 곳을 상대가 견제해요. 어디로 움직일까요?','상대가 고가 시장에 집중해요. 1등 시장은 15점이지만 경쟁도 치열해요.']
  let r=0,a=0,b=0,prior=range(9).fill(0),invested=0,won=0,unused=0
  function round(){
   const values=shuffle([[4,4,4,5,5,5,6,6,6],[2,3,3,4,5,6,7,8,9],[1,2,2,3,4,5,7,10,15]][r]),mine=range(9).fill(0),cpu=range(9).fill(0)
   for(let j=0;j<12;j++){
    let ranked=range(9).filter(i=>cpu[i]<4).map(i=>[i,(values[i]+(r===1?1.9*prior[i]:0))/(1+cpu[i])*(1+Math.random()*1.8)]).sort((x,y)=>y[1]-x[1])
    cpu[ranked[0][0]]++
   }
   let history=[],peek=-1,checking=false
   function board(reveal){
    return grid(3,values.map((v,i)=>btn(i,`<span class="st-market"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${shapes[i]}"/></svg>${labels[i]}</span><b>${v}점</b>${!reveal?'<span class="st-chips">'+range(4).map(j=>'<i class="'+(j<mine[i]?'full':'')+'"></i>').join('')+'</span>':'<small>'+mine[i]+' 대 '+cpu[i]+'</small>'}`, 'st-cell '+(reveal?(mine[i]>cpu[i]?'selected':mine[i]<cpu[i]?'lost':''):(mine[i]?'selected':''))+(i===peek?' peek':''),reveal||(!checking&&(mine[i]===4||history.length===12)))))
   }
   function play(){
    const instruction=checking?'상대의 칩을 확인할 시장 하나를 누르세요. 한 판에 한 번만 쓸 수 있어요.':peek>=0?labels[peek]+' 시장의 상대 칩은 '+cpu[peek]+'개예요. '+(cpu[peek]===4?'이 시장에서는 동점까지만 가능해요.':'여기서 이기려면 '+(cpu[peek]+1)+'개 이상을 놓아야 해요.'):tactics[r]
    show(stages[r]+' · '+(12-history.length)+'칩 남음',pair(a,b)+board(false)+chamber(instruction)+
     grid(3,[btn('peek',peek>=0?'분석 완료':checking?'분석 취소':'시장 분석',checking?'selected':'st-mini',peek>=0),btn('undo','한 칸 취소','st-mini',!history.length),btn('clear','모두 회수','st-mini',!history.length)])+
     action(history.length===12?'배치 확정':'시장에 칩을 놓으세요',history.length!==12||checking),k=>{
      if(k==='peek'){checking=!checking;return play()}
      if(k==='clear'){history=[];mine.fill(0);checking=false;return play()}
      if(k==='undo'){mine[history.pop()]--;checking=false;return play()}
      if(checking){peek=+k;checking=false;return play()}
      if(k!=='go'){history.push(+k);mine[+k]++;return play()}
      const gain=(x,y)=>sum(values.map((v,i)=>x[i]>y[i]?v:0)),u=gain(mine,cpu),c=gain(cpu,mine)
      a+=u;b+=c;prior=mine.slice()
      progress(a+b?100*a/(a+b):50)
      const win=mine.filter((m,i)=>m>cpu[i]).length,extra=sum(mine.map((n,i)=>Math.max(0,n-cpu[i]-1)))
      const count=mine.filter(n=>n>0).length
      invested+=count;won+=win;unused+=extra
      const analysis=r===2?'세 판에서 진입한 시장 '+invested+'개 중 '+won+'개 확보. '+(unused?'승리에 필요한 수보다 칩 '+unused+'개를 더 썼어요.':'이긴 곳마다 딱 한 칩 차이였어요.'):win+'개 시장 확보 · '+(extra?'남은 '+extra+'칩을 다른 시장에도 활용할 수 있었어요.':'칩을 효율적으로 나눴어요.')
      report('이번 판 '+u+' 대 '+c,pair(a,b)+board(true)+hint('왼쪽은 우리 칩, 오른쪽은 컴퓨터 칩이에요.')+chamber(analysis),r===2,()=>{
       if(++r===3)return finish(a+b?100*a/(a+b):50,`우리 팀 ${a}점 · 컴퓨터 ${b}점 · 시장 ${won}개 확보`);round()
      },u>=c)
     },ticker(3,r))
   }
   play()
  }
  round()
 }
 function heroes(){
  const team=[['번개',6,1,2],['프리즘',1,6,2],['온기',1,2,6],['파도',4,4,1],['구름',3,1,5],['나침반',2,4,3]]
  const missions=shuffle([['고립된 마을에 물품 전달',9,2,6],['고장 난 위성 복구',9,5,3],['축제 동선 설계',3,9,5],['두 도시의 갈등 중재',3,5,9],['아이디어 대회 준비',6,8,4]])
  const names=['추진력','분석력','공감력'],pick=new Set(),powers=[0,0,0]
  let r=0,total=0
  function play(){
   const [title,...needed]=missions[r]
   let power=range(3).map(i=>sum([...pick].map(j=>team[j][i+1]))),ok=power.filter((n,i)=>n>=needed[i]).length
   const display=stats(...names.map((s,i)=>[s,(power[i]>=needed[i]?'✓ ':'')+power[i]+' / '+needed[i]]))
   show(title,display+grid(3,team.map(([name,...v],i)=>btn(i,`<i class="st-emblem" style="--h:${185+i*28}">${name[0]}</i>${name}<small>${v.join(' · ')}</small>`,'st-hero '+(pick.has(i)?'selected':''),pick.size===2&&!pick.has(i))))+
    hint('수치는 추진력 · 분석력 · 공감력 순서예요.')+action('두 명 출동',pick.size!==2),k=>{
     if(k!=='go'){pick.has(+k)?pick.delete(+k):pick.add(+k);return play()}
     power.forEach((n,i)=>{if(n>=needed[i])powers[i]++})
     const gap=power.map((n,i)=>Math.max(0,needed[i]-n))
     const missing=gap.map((n,i)=>n?names[i]+' '+n:'').filter(Boolean)
     const portrait=Math.min(...powers)===5?'균형형':powers.filter(n=>n===Math.max(...powers)).length>1?'융합형':['실행형','탐구형','소통형'][powers.indexOf(Math.max(...powers))]
     let gain=ok===3?20:5*ok;total+=gain
     progress(total)
     report(ok===3?'도시 문제 해결':'일부 목표 달성',display+stamp('+'+gain+'점',[...pick].map(i=>team[i][0]).join(' + '))+chamber(missing.length?'필요했던 능력 · '+missing.join(' · '):'세 가지 힘을 모두 모았어요. 팀원들이 어떻게 역할을 나눴는지 이야기해 보세요.')+
       (r===4?panel('이번 팀의 배치 유형 · '+portrait,stats(...names.map((name,i)=>[name,powers[i]+' / 5']))):hint('누적 '+total+'점')),r===4,()=>{
      if(++r===5)return finish(total,portrait+' 원정대 · 다섯 도시에서 '+total+'점을 모았어요.');pick.clear();play()
     },ok===3)
    },ticker(5,r))
  }
  play()
 }
 function dialog(){
  const scenarios=shuffle([
   ['네가 하는 일은 항상 늦어.','과도한 일반화','어제 자료가 한 시간 늦게 왔어. 오늘 일정을 같이 정해 볼까?','너는 맨날 마감을 못 지키잖아.','언제 어떤 일이 있었는지 구체적으로 이야기하면 바꿀 방법이 보여요.'],
   ['넌 발표하기 싫어서 일부러 빠진 거지?','의도 단정','아까 리허설 때 안 보이던데 무슨 일이 있었어?','혹시 발표가 싫어서 그런 건 아닐까?','상대의 마음을 미리 정하지 말고 상황을 물어보세요.'],
   ['옆 팀은 벌써 다 했는데 우린 왜 이래?','타인과 비교','지금 남은 부분을 같이 확인해 볼까?','우리도 옆 팀처럼 서둘러야 하지 않을까?','다른 팀보다 우리 팀이 해결할 일에 집중해요.'],
   ['너무 예민하게 굴지 마. 별일 아니잖아.','감정 무시','많이 당황했겠다. 어떤 점이 제일 걱정돼?','나도 겪어 봤는데 다 지나가더라.','상대가 느낀 감정을 먼저 인정해 주세요.'],
   ['내 말이 맞으니까 그냥 시키는 대로 해.','일방적인 지시','이 방법으로 하면 일정이 줄어들어. 다른 생각도 있어?','이번 한 번만 내 말대로 해 주면 안 될까?','이유를 설명하고 다른 의견을 들을 틈을 남겨요.']
  ])
  let r=0,total=0,foundCount=0,fixCount=0;const revisit=[]
  function round(){
   const [phrase,reason,fix,wrong,why]=scenarios[r],reasons=shuffle([reason,...shuffle(scenarios.map(s=>s[1]).filter(v=>v!==reason)).slice(0,2)]),phrases=shuffle([fix,wrong])
   show('무엇이 대화를 막을까요?',path(5,r)+speaker('“'+phrase+'”','팀원의 말')+options(reasons),k=>{
    let found=reasons[+k]===reason
    progress(total+(found?10:0))
    show('어떻게 바꿔 말할까요?',path(5,r)+speaker('“'+phrase+'”',reason+(found?' · 정답':' · 다시 살펴봐요'))+options(phrases),j=>{
     let good=phrases[+j]===fix
     if(!found||!good)revisit.push(reason)
     foundCount+=Number(found);fixCount+=Number(good)
     total+=10*(Number(found)+Number(good))
     progress(total)
     report(good?'대화가 이어져요':'이 표현을 써 보세요',stats(['발견',found?'+10':'0'],['다시 쓰기',good?'+10':'0'],['누적',total])+speaker(fix,reason)+hint(why)+
       (r===4?chamber('탐지 '+foundCount+'/5 · 바꿔 말하기 '+fixCount+'/5 · '+(revisit.length?'다음 대화에서 ‘'+revisit[0]+'’ 표현에 특히 주의해 보세요.':'서로의 말을 구체적으로 듣는 연습을 잘 마쳤어요.')):''),r===4,()=>{
      if(++r===5)return finish(total,'다섯 장면 중 총 '+total/10+'개의 표현을 잘 짚었어요.');round()
     },good)
    })
   })
  }
  round()
 }
 function trader(){
  const stocks=['태양 전력','별빛 항공'],hold=[0,0],cost=[0,0],data=[[12],[10]],price=i=>data[i].at(-1)
  let cash=100,r=0,realized=0,orders=0,ledger=[],showBook=false,balance=[100],peak=100,drawdown=0
  const total=()=>cash+sum(hold.map((n,i)=>price(i)*n))
  const news=[['맑은 날씨가 이어져 발전량 증가',3,-1],['여행 예약 급증으로 항공편 증설',0,3],['폭풍 예보로 항공편 결항',1,-3],['발전 설비 점검으로 공급 감소',-3,1],['전력비와 항공 연료비 모두 하락',2,2],['두 회사 모두 시설 유지비 증가',-2,-2],['새 공항 개통으로 교통량 증가',-1,3],['도심 발전소 건설 허가',3,0],['주말 장마와 강풍 예보, 항공편 일정 변경',-3,-2],['태양광 발전 단가 하락, 항공기 정비비 상승',3,-2],['관광객 급증에 숙박업계 전력 수요도 증가',1,3]]
  const schedule=shuffle(news).slice(0,8)
  const pnl=n=>signed(Math.round(n*10)/10)
  const chart=()=>quoteGraph(data,stocks)
  function deal(i,d){
   if(!d||d>Math.floor(cash/price(i))||d< -hold[i])return
   ledger.push({stock:i,qty:d,avg:cost[i],price:price(i),gain:realized})
   if(d>0)cost[i]=(cost[i]*hold[i]+d*price(i))/(hold[i]+d)
   else realized+=(price(i)-cost[i])*(-d)
   hold[i]+=d;cash-=d*price(i);orders++
   if(!hold[i])cost[i]=0
  }
  function undo(){
   const item=ledger.pop()
   if(!item)return
   const i=item.stock
   realized=item.gain;hold[i]-=item.qty;cost[i]=item.avg;cash+=item.qty*item.price;orders--
  }
  function play(){
   const [title,...diff]=schedule[r]
   const ledgerInfo=()=>panel('오늘 주문 · '+ledger.length+'건',(ledger.length?ledger.slice(-4).map(({stock,price,qty})=>'<small>'+stocks[stock]+'　'+price+'코인 × '+Math.abs(qty)+'주 '+(qty>0?'매수':'매도')+'</small>').join(''):hint('아직 주문이 없어요.'))+stats(['실현 손익',pnl(realized)],['보유 손익',pnl(total()-100-realized)]))
   show('가상 주식 거래소',stats(['현금',cash],['평가 자산',total()],['전일 대비',signed(total()-(balance.at(-2)??100))])+(showBook?ledgerInfo():chart())+speaker(title,'시장 예보')+
    stocks.map((name,i)=>`<div class="st-line"><b style="color:${i?'#c69aff':'#5bffe2'}">${name}<small>${price(i)}코인 / 주</small>${hold[i]?'<small>평단 '+cost[i].toFixed(1)+' · 손익 '+pnl(hold[i]*(price(i)-cost[i]))+'</small>':''}</b><div>${stepper(i,hold[i],0,hold[i]+Math.floor(cash/price(i)))}${row(btn('s'+i,'전량 매도','st-bulk',!hold[i]),btn('b'+i,'최대 매수','st-bulk',cash<price(i)))}</div></div>`).join('')+
    row(btn('book',showBook?'시세 차트':'주문 기록','st-mini'),btn('undo','주문 취소','st-mini',!ledger.length),action(r===7?'시장 마감':'다음 날로')),(k,i)=>{
     if(k==='book'){showBook=!showBook;return play()}
     if(k==='undo'){undo();return play()}
     if(k!=='go'){deal(i,k[0]==='b'?Math.floor(cash/price(i)):k[0]==='s'?-hold[i]:k[0]==='p'?1:-1);return play()}
     diff.forEach((delta,j)=>data[j].push(Math.max(1,price(j)+delta+rand(5)-2)))
     progress(total()/1.8)
     ledger=[];showBook=false;balance.push(total());peak=Math.max(peak,total());drawdown=Math.max(drawdown,(peak-total())/peak)
     if(++r===8){
      const passive=data[0].map((v,i)=>v*4+data[1][i]*5+2)
      const compare=total()-passive.at(-1)
      return report('시장이 마감됐어요',quoteGraph([balance,passive],['우리 팀','첫날 매수 후 보유'])+stats(['최종 자산',total()],['총 손익',signed(total()-100)],['주문',orders+'건'])+speaker('최고 자산 '+peak+'코인 · 고점 대비 최대 하락률 '+Math.round(drawdown*100)+'%','거래 분석')+
       chamber('첫날 전력 4주와 항공 5주를 사서 유지했다면 '+passive.at(-1)+'코인이에요. 우리 결과와의 차이는 '+signed(compare)+'코인이에요.'),true,()=>finish(total()/1.8,'최종 자산 '+total()+'코인 · 손익 '+signed(total()-100)+'코인 · 거래 '+orders+'건'),total()>=100)
     }
     play()
    },ticker(8,r))
  }
  play()
 }
 function decisions(){
  const life=game.id===95,ship=game.id===79
  const labels=life?['경험','관계','여유']:ship?['진척도','신뢰','물자']:['자금','신뢰','기술력']
  const cases=life?[
    ['첫 동아리를 선택할 시간이에요.','낯선 분야의 실험실','친구가 만든 밴드','혼자 걷는 산책 모임'],
    ['한 달 동안 긴 휴가를 얻었어요.','다른 도시에서 살아 보기','가족과 작은 텃밭 가꾸기','느긋하게 책을 읽고 쉬기'],
    ['처음 맡은 큰 프로젝트에서 어떤 역할을 할까요?','새로운 제품을 기획하기','사람들의 의견을 연결하기','내 속도대로 할 일을 기록하기'],
    ['작은 보너스를 받았어요.','배우고 싶던 악기 수업','고마운 사람과 특별한 저녁','푹 쉴 수 있게 방을 꾸미기'],
    ['이사할 동네를 고를 수 있어요.','볼거리가 많은 도시 한복판','가까운 사람들이 있는 동네','호숫가의 조용한 작은 마을'],
    ['앞으로의 시간을 어떻게 보내고 싶나요?','새로운 분야를 배우며 도전하기','주변 사람들과 여행 모임 만들기','한 번도 못 읽은 책을 매일 한 장씩 읽기']
   ]:ship?[
    ['안개가 걷히길 기다릴까요?',['항로를 바꿔 출발',18,-5,-10],['전원 회의 후 천천히 출발',4,17,-6],['항구에서 보급 후 출발',-8,4,20]],
    ['팀이 첫 관측을 마쳤어요.',['다음 섬을 바로 조사',20,-8,-7],['발견한 내용을 모두와 공유',6,16,-5],['항구와 자료를 교환',-4,2,17]],
    ['탐사 장비를 정비할 때예요.',['예비 장비로 교체',14,3,-12],['두 명씩 짝지어 수리',-4,18,4],['분해해서 부품 확보',-5,-4,23]],
    ['이웃 섬의 공동 연구 제안이 왔어요.',['관측 데이터를 함께 분석',16,7,-12],['서로의 배에 초대',2,21,-8],['창고를 공유',-6,4,18]],
    ['아직 조사할 해안선이 남았어요.',['관측 시간을 늘리기',22,-9,-8],['교대로 쉬며 관측',6,14,-3],['해안 기지에 들르기',-4,4,16]],
    ['귀항 전 마지막 하루예요.',['미완성 지도 마무리',17,-3,-9],['팀원들과 성과 발표',-2,16,-3],['남은 장비 회수',-4,3,17]]
   ]:[
    ['첫 제품을 어떻게 출시할까요?',['예약 주문 시작',22,-4,-8],['고객과 시제품 테스트',-8,15,5],['품질 검증에 더 투자',-11,4,20]],
    ['주문이 예상을 넘어섰어요.',['배송비 조정',17,-6,0],['지연 고객에게 쿠폰 제공',-8,20,-2],['포장 자동화',-12,5,16]],
    ['경쟁사가 새 제품을 내놓았어요.',['유료 옵션 출시',19,-5,-3],['무료 체험 기간 확대',-9,19,2],['연구팀 확충',-10,0,21]],
    ['지역 축제에 초대받았어요.',['한정판 현장 판매',20,5,-9],['교실 체험 부스 운영',-8,20,1],['신기술 발표',-5,-3,16]],
    ['해외에서 협업 요청이 왔어요.',['유통 계약 체결',20,-4,-5],['현지 사용자 인터뷰',-5,15,4],['공동 연구소 설립',-11,5,20]],
    ['수익을 어디에 쓸까요?',['다음 분기 운영비 확보',21,-4,-4],['고객 지원 확대',-8,18,1],['신제품 개발',-10,3,18]]
   ]
  let r=0,metrics=life?[0,0,0]:[50,50,50]
  const journal=[],council=ship?[
    ['관측팀이 일정을 재촉하지만 항로팀은 휴식을 요청해요.','두 팀의 우선순위를 함께 확인한다.','관측팀만 따로 부른다.','회의를 다음 달로 미룬다.'],
    ['신입이 새로운 관측법을 제안했어요.','작은 시험을 함께 설계한다.','경력순으로 결정한다.','성공을 보장하라고 한다.'],
    ['고장 수리 중 같은 실수가 반복돼요.','과정을 기록하고 개선점을 찾는다.','실수를 공개적으로 비난한다.','담당자를 계속 바꾼다.'],
    ['언어가 달라 의사 전달이 어려워요.','지도에 표시하고 상대가 이해한 내용을 확인한다.','목소리를 크게 한다.','세부 조건은 생략한다.'],
    ['당직이 한 명에게 몰렸어요.','모두의 일정을 표에 정리하고 조정한다.','본인이 먼저 말할 때까지 기다린다.','바쁜 사람에게 더 맡긴다.'],
    ['기록에서 빠진 기여자가 있어요.','팀과 함께 기여 목록을 다시 확인한다.','이미 끝났으니 그대로 둔다.','모든 이름을 뺀다.']
   ]:[
    ['손에 힘이 약해서 포장을 뜯기 어려워요.','손잡이 모양을 바꾼 시제품을 함께 시험해요.','가격을 올려 볼게요.','기존 제품을 계속 써 주세요.'],
    ['발표일까지 꼭 제품을 받아야 해요.','재고와 배송 가능 날짜를 먼저 확인할게요.','언제든 도착할 거예요.','광고를 더 자주 내보낼게요.'],
    ['유료 옵션과 기본형의 차이가 뭔가요?','필요한 기능을 듣고 비교표를 보여 드릴게요.','무조건 비싼 제품을 사세요.','모든 기능이 같아요.'],
    ['아이들이 직접 만져 보고 싶어 해요.','연령에 맞는 체험 코너를 열게요.','가격표를 크게 인쇄할게요.','포장된 제품만 보여 드릴게요.'],
    ['한국어로 된 설명서를 읽기 어려워요.','현지어 요약본과 그림을 함께 제공할게요.','더 작은 글씨로 바꿔 볼게요.','일단 다시 읽어 보세요.'],
    ['수리가 오래 걸려서 불편해요.','수리 단계와 예상 완료일을 안내할게요.','신제품 홍보물을 보낼게요.','연락할 때까지 그냥 기다려 주세요.']
   ]
  let consulted=false
  const log=()=>'<div class="st-council">'+journal.map(([n,text])=>'<div><small>'+n+'</small><span>'+text+'</span></div>').join('')+'</div>'
  const index=()=>Math.round((sum(metrics)/3+Math.min(...metrics))/2)
  const bars=()=>grid(3,labels.map((label,i)=>panel(label,'<strong>'+metrics[i]+'</strong>'+meter(metrics[i],life?6:100))))
  function play(){
   const [text,...opts]=cases[r],keys=life?shuffle([0,1,2]):[0,1,2],step=life?(r+1)*10+'대':(r+1)+(ship?'번 기항지':'분기')
   show(life?'인생의 한 장면':ship?'탐사 일지':(r+1)+'분기 이사회',vista(game.id,r,metrics)+bars()+speaker(text,life?step+'의 선택':ship?step+' · 항해 상황':'경영 과제')+options(keys.map(i=>life?opts[i]:opts[i][0]+'<small>'+labels.map((l,j)=>l+' '+signed(opts[i][j+1])).join('　')+'</small>'))+
    (!life&&!consulted?btn('council',ship?'선원 회의 · 신뢰 +5 기회 1회':'고객 상담 · 신뢰 +5 기회 1회','st-soft'):''),k=>{
    if(k==='council'){
     const [ask,...answers]=council[r],candidates=shuffle(answers)
     return show(ship?'선원 회의':'고객 상담',speaker(ask,ship?'현장의 목소리':'고객의 말')+options(candidates),n=>{
      const ok=candidates[+n]===answers[0];consulted=true
      if(ok)metrics[1]=clamp(metrics[1]+5)
      if(ok)progress(index()/0.72)
      report(ok?'신뢰가 높아졌어요':'다른 접근을 생각해 보세요',speaker(answers[0],ship?'협력하는 방법':'추천 응답')+hint(ok?'신뢰 +5 · 최대 100까지 반영해요.':'상대가 말한 불편을 직접 해결하는 방법을 먼저 찾아보세요.'),false,play,ok)
     })
    }
    const choice=keys[+k]
    journal.push([step,life?opts[choice]:opts[choice][0]])
    if(life)metrics[choice]++
    else metrics=metrics.map((v,j)=>clamp(v+opts[choice][j+1]))
    progress(life?100*journal.length/cases.length:index()/0.72)
    if(++r<6)return play()
    const low=Math.min(...metrics),high=Math.max(...metrics)
    const desc=life?['새로운 경험을 쌓는 탐험가','사람을 이어 주는 동반자','자기만의 리듬을 아는 휴식가'][metrics.indexOf(high)]:''
    const best=metrics.filter(n=>n===high).length
    const result=life?(best===1?desc:labels.filter((l,i)=>metrics[i]===high).join('·')+'의 균형을 추구해요.'):(low===high?'세 지표가 모두 같아요.':labels[metrics.indexOf(low)]+' 지표에 좀 더 투자해 보세요.')
    report(life?'내 선택의 방향':ship?'귀항 보고서':'경영 성적표',bars()+speaker(result,life?'선택 기록':'다음 전략')+log()+hint(life?'다른 팀원은 어떤 길을 골랐는지 나눠 보세요.':'최종 지수 '+index()+' · 지수 72부터 만점이에요.'),true,()=>finish(life?100:index()/0.72,labels.map((n,i)=>n+' '+metrics[i]).join(' · ')))
   },life?ticker(6,r):'<span class="st-count">지수 '+index()+' / 72</span>')
  }
  play()
 }
 function reflex(){
  const symbols=['●','▲','◆','■'],colors=['#6ef5fa','#b593ff','#ffb560','#ff789d']
  const pad=i=>`<span style="color:${colors[i]}">${symbols[i]}</span>`
  let r=0,hits=0,misses=0,elapsed=0,averages=[],last,lastHit
  const lengths=[5,7,9],required=sum(lengths)
  const score=(accuracy,avg)=>accuracy*0.7+30*clamp(1-(avg-500)/2000,1)
  const logs=[[],[],[],[]]
  useShake('.st-pad[data-s="2"]')
  function round(){
   let prompts=[],index=0,errors=0
   prompts.push(...shuffle([0,1,2,3]))
   while(prompts.length<lengths[r])prompts.push(shuffle([0,1,2,3].filter(i=>i!==prompts.at(-1)))[0])
   function play(){
    show('빛나는 신호를 이어 주세요',`<div class="st-prompts">${prompts.map((n,i)=>`<b class="${i===index?'on':i<index?'passed':''}">${i<index?'✓':pad(n)}</b>`).join('')}</div>`+
     grid(2,symbols.map((n,i)=>btn(i,pad(i),'st-pad')))+
     hint('성공 '+index+' / '+prompts.length+'　·　실수 '+errors+'회'+(ctx.sensors?.enabled?.()?'　·　마름모는 흔들기 가능':'')),k=>{
      if(+k===prompts[index]){const now=performance.now();logs[+k].push(now-lastHit);lastHit=now;index++;hits++;sound('hit')}else{errors++;misses++;sound('lose')}
      const time=performance.now()-last
      const accuracy=Math.round(100*hits/(hits+misses)),avg=hits?Math.round((elapsed+time)/hits):0
      // Weight accuracy and speed by the number of signals actually cleared.
      progress(score(accuracy,avg)*hits/required)
      if(index<prompts.length)return play()
      elapsed+=time
      averages.push(Math.round(time/prompts.length))
      report('우리 팀 신호 분석',stats(['누적 정확도',accuracy+'%'],['평균 반응',avg+' ms'])+
       grid(4,logs.map((times,i)=>'<div class="st-sample">'+pad(i)+'<small>'+Math.round(sum(times)/times.length)+' ms</small></div>'))+
       averages.map((v,i)=>panel((i+1)+'라운드 · '+v+' ms',meter(v,Math.max(1000,...averages)))).join('')+
       hint(misses>hits/5?'속도보다 정확도에 집중해 보세요. 모양을 소리 내어 읽어도 좋아요.':avg<750?'신호를 빠르고 정확하게 연결했어요.':'다음 차례를 미리 확인하면 반응 시간을 줄일 수 있어요.'),r===2,()=>{
        if(++r===lengths.length)return finish(score(accuracy,avg),`정확도 ${accuracy}% · 평균 반응 ${avg}ms · 실수 ${misses}회`)
        round()
       })
     },ticker(3,r))
   }
   show('패드를 나눠 맡으세요',grid(4,symbols.map((s,i)=>`<div class="st-ready">${pad(i)}</div>`))+hint('이번에는 '+prompts.length+'개의 신호를 순서대로 눌러요.')+action('신호 시작'),()=>{play();last=lastHit=performance.now()},ticker(3,r))
  }
  round()
 }
 function factory(){
  let minutes=24,speed=4,count=0,turn=0
  let stampUsed=false
  const orders=shuffle([[3,19],[4,25],[5,29],[2,14],[3,25],[5,32],[4,30],[3,27],[2,10],[5,40],[3,21],[4,33]])
  function play(){
   const [time,gain]=orders[turn%orders.length]
   show('남은 시간을 배분하세요',stats(['남은 시간',minutes+'분'],['분당 생산',speed+'개'],['완성',count+' / 160'])+meter(minutes,24)+
    `<svg class="st-machine" viewBox="0 0 380 93" aria-hidden="true"><defs><linearGradient id="stSteel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d9fbff"/><stop offset=".4" stop-color="#98a8ff"/><stop offset="1" stop-color="#554bcf"/></linearGradient></defs>
     <path d="M8 45H372" stroke="#2e4169" stroke-width="4" stroke-dasharray="3,7"/>
     ${[121,190,259].map((x,i)=>`<g transform="translate(${x} 46)"><g class="st-gear" style="animation-duration:${30/speed}s;animation-direction:${i===1?'reverse':'normal'}">
       ${range(12).map(j=>`<rect x="-6" y="-39" width="12" height="13" rx="2" fill="${i===1?'#66f2ee':'#aaaaff'}" transform="rotate(${j*30+(i===1?15:0)})"/>`).join('')}
       <circle r="31" fill="${i===1?'#50cedf':'url(#stSteel)'}"/><circle r="23" stroke="#c6f5ff" stroke-width="1.5" fill="#122441"/>
       ${range(3).map(j=>`<rect x="-4" y="-24" width="8" height="48" fill="${i===1?'#70f5fa':'#9a9fee'}" transform="rotate(${j*60})"/>`).join('')}
       <circle r="10" fill="#bfeaff"/><circle r="6" fill="#132444"/>
     </g></g>`).join('')}
    </svg>`+
    btn('order','긴급 주문 · '+time+'분<small>'+gain+'개 즉시 완성</small>','',minutes<time)+
    btn('upgrade','설비 개선 · 4분<small>이후 분당 생산량 +3개</small>','',minutes<=4)+
    btn('make','2분간 가동 · '+2*speed+'개','',minutes<2)+(!stampUsed?btn('bonus','협력 미션 · 추가 시간 3분','st-soft'):'')+action('남은 '+minutes+'분 가동하고 종료 · +'+minutes*speed+'개'),k=>{
     if(k==='bonus'){
      const miss=2+rand(5),jump=2+rand(4),answer=miss+jump*3,opts=shuffle([answer,answer+jump,answer-1])
      return show('가동 규칙을 복원하세요',speaker('일정한 간격으로 켜지는 장치예요. 빠진 숫자는 무엇일까요?','팀당 한 번')+'<div class="st-prompt">'+[miss,miss+jump,miss+2*jump,'?',miss+4*jump].join('　')+'</div>'+options(opts),n=>{
       const ok=opts[+n]===answer
       stampUsed=true;if(ok)minutes+=3
       report(ok?'3분을 더 얻었어요':'장치를 다시 살펴보세요',stamp(answer,'빠진 숫자')+hint('이 장치는 '+jump+'씩 커지는 규칙을 따릅니다.'),false,play,ok)
      })
     }
     if(k==='go'){count+=minutes*speed;minutes=0}
     if(k==='order'){minutes-=time;count+=gain}
     if(k==='upgrade'){minutes-=4;speed+=3}
     if(k==='make'){minutes-=2;count+=speed*2}
     turn++
     progress(count/1.6)
     if(!minutes)return finish(count/1.6,`작업 ${turn}회 · 총 ${count}개 생산 · 최종 분당 ${speed}개`)
     play()
    })
  }
  play()
 }
 function buzzer(){
  let names=(ctx.teams||[]).slice(0,4).map(escape)
  if(names.length<2)names=['A팀','B팀']
  let accepting=false,active=-1,scores=[],armed=0,quiz=false,r=0,times=[]
  const keyboard=e=>{
   if(e.repeat||!accepting||document.querySelector('dialog[open]')||e.target?.tagName==='INPUT'||e.altKey||e.metaKey||e.ctrlKey)return
   if(!/^[1-4]$/.test(e.key)||+e.key>names.length)return
   e.preventDefault();press('t'+(+e.key-1))
  }
  document.addEventListener('keydown',keyboard,{signal})
  // The first physical contact wins, independent of when a team releases its button.
  main.addEventListener('pointerdown',e=>{
   const pad=e.target.closest('.st-buzz')
   if(!pad||!accepting||e.button!==0||document.querySelector('dialog[open]'))return
   e.preventDefault();press(pad.dataset.s)
  },{signal})
  function start(){
   accepting=false
   show('진행 방식을 선택하세요',grid(2,[btn('vote','<b>투표함</b><small>한 명씩 익명 투표</small>','st-mode'),btn('ring','<b>버저</b><small>가장 빠른 팀이 도전</small>','st-mode')])+btn('quiz','즉석 수학 퀴즈 · 5문제','st-soft')+hint('하나의 화면을 팀원들과 함께 사용하세요.'),k=>{quiz=k==='quiz';k==='vote'?config():setup()})
  }
  function setup(){
   show(quiz?'퀴즈에 참가할 팀':'버저에 참가할 팀',grid(3,[2,3,4].map(n=>btn(n,n+'팀',names.length===n?'selected':'')))+hint(names.join('　·　'))+row(btn('back','모드 변경'),action(quiz?'퀴즈 시작':'버저 시작')),k=>{
    if(k==='back')return start()
    if(k==='go'){scores=names.map(()=>0);r=0;times=names.map(()=>[]);return quiz?ask():ring()}
    names=range(+k).map(i=>escape(ctx.teams?.[i]||'ABCD'[i]+'팀'));setup()
   })
  }
  function ask(){
   const a=rand(7)+3,b=rand(8)+4,c=rand(6)+2
   const [question,solution]=[
     [a+' × '+b+' + '+c,a*b+c],
     ['( '+b+' + '+c+' ) × '+a,(b+c)*a],
     [[a,a+b,a+b*2,'?',a+b*4].join('　'),a+b*3],
     [(a*b)+' ÷ '+b+' + '+c,a+c],
     ['가로 '+a+'㎝, 세로 '+b+'㎝인 직사각형의 둘레는 몇 ㎝일까요?',2*(a+b)]
   ][r]
   const choices=shuffle([solution,solution+1,solution-1,solution+3])
   armed=performance.now();accepting=true
   show('정답을 알면 버저를 누르세요','<div class="st-prompt">'+question+'</div>'+grid(2,names.map((name,i)=>btn('t'+i,'<small>'+String(i+1)+'번 키 · '+scores[i]+'점</small><b>'+name+'</b>','st-buzz st-b'+i)))+hint('가장 빠른 팀이 답을 선택해요.'),(k,i)=>{
    if(!accepting)return
    accepting=false;times[i].push(Math.round(performance.now()-armed));sound('hit')
    show(names[i]+' 차례',speaker(question,'정답 선택')+options(choices),n=>{
     const ok=choices[+n]===solution
     if(ok)scores[i]++
     // This activity awards completion, not a particular team's raw quiz score.
     progress((r+1)*20)
     report(ok?'정답 · 1점 획득':'아쉬워요',stamp(solution,'정답')+stats(...names.map((name,j)=>[name,scores[j]+'점'])),r===4,()=>{
      if(++r<5)return ask()
      const best=Math.max(...scores),winners=names.filter((name,j)=>scores[j]===best)
      show('즉석 퀴즈 기록',speaker(best?winners.join(' · '):'다음에 다시 도전해 보세요.',best?'최고 득점 · '+best+'점':'정답 0개')+'<div class="st-council">'+names.map((name,j)=>'<div><small>'+name+'</small><span>'+scores[j]+'점 · '+(times[j].length?'평균 '+Math.round(sum(times[j])/times[j].length)+' ms':'응답 없음')+'</span></div>').join('')+'</div>'+action('기록 완료'),()=>finish(100,'즉석 퀴즈 · 5문제 중 '+sum(scores)+'문제 정답'))
     },ok)
    },ticker(5,r))
   },ticker(5,r))
  }
  function ring(){
   active=-1;accepting=true;armed=performance.now()
   show('먼저 누르면 발언권 획득',grid(2,names.map((name,i)=>btn('t'+i,`<small>${i+1}번 키 · ${scores[i]}점</small><b>${name}</b>`,'st-buzz st-b'+i)))+hint('화면을 누르거나 키보드 숫자 키를 사용하세요.')+btn('end','집계 마치기'),(k,i)=>{
    if(k==='end'){accepting=false;return end()}
    if(!accepting)return
    accepting=false;active=i;times[i].push(Math.round(performance.now()-armed));sound('hit')
    show('가장 빠른 팀',stamp(names[active],times[active].at(-1)+' ms')+row(btn('skip','점수 없이 재개'),action('1점 주고 재개')),x=>{if(x==='go')scores[active]++;ring()})
   })
  }
  function end(){
   
   show('버저 결과',stats(...names.map((n,i)=>[n,scores[i]+'점']))+'<div class="st-council">'+names.map((name,i)=>'<div><small>'+name+'</small><span>'+times[i].length+'회 · '+(times[i].length?'최단 '+Math.min(...times[i])+' ms':'응답 없음')+'</span></div>').join('')+'</div>'+row(btn('again','이어서 하기'),action('기록 완료')),k=>{
    if(k==='again')return ring()
    finish(100,'버저 대결 · 합계 '+sum(scores)+'점')
   })
  }
  function config(){
   show('질문을 만들어 보세요',[
    ['질문','다음 시간에 어떤 활동을 할까요?'],['선택 A','몸으로 하는 게임'],['선택 B','머리 쓰는 게임']
   ].map(([label,val],i)=>`<label class="st-field">${label}<input maxlength="${i===0?70:24}" value="${val}"></label>`).join('')+'<div class="st-warn" role="alert"></div>'+row(btn('back','모드 변경'),action('투표 열기')),k=>{
    if(k==='back')return start()
    const [title,a,b]=[...main.querySelectorAll('input')].map(el=>escape(el.value.trim()))
    if(!title||!a||!b||a===b){main.querySelector('.st-warn').textContent='질문과 서로 다른 선택지 두 개를 입력하세요.';return}
    let votes=[0,0],labels=[a,b]
    function vote(){
     show(title,grid(2,labels.map((label,i)=>btn(i,label,'st-mode')))+hint('지금까지 '+sum(votes)+'명 참여')+btn('end','투표 마감','',!sum(votes)),x=>{
      if(x==='end')return close()
      votes[+x]++
      show('한 표를 기록했어요',stamp(sum(votes)+'명','참여 완료')+row(btn('end','투표 마감'),action('다음 사람')),j=>j==='end'?close():vote())
     })
    }
    function close(){
     show('투표 결과',speaker(title,'총 '+sum(votes)+'표')+labels.map((l,i)=>panel(l+' · '+votes[i]+'표 · '+Math.round(votes[i]/sum(votes)*100)+'%',meter(votes[i],sum(votes)))).join('')+row(btn('more','더 받기'),action('기록 완료')),x=>{
      if(x==='more')return vote()
      finish(100,'총 '+sum(votes)+'명 참여 · A '+votes[0]+'표 · B '+votes[1]+'표')
     })
    }
    vote()
   })
  }
  start()
 }
}
