// Team Orbit • Original puzzle scenarios and exploration games
const investigations = {
  37: {
    motif: 'ScanFace', color: '#61eed6',
    intro: '오로라를 찍은 사진의 주인을 찾고 있어요. 드론의 분류 기록과 현장 단서를 대조하세요.',
    evidence: [
      ['Image','원본 사진','별의 궤적','촬영 시작은 밤 10시 10분. 별의 궤적이 끊기지 않고 20분 동안 이어졌다.'],
      ['Ticket','입장 기록','출입 시간','가온은 10시, 도윤은 10시 20분, 하나는 9시 50분, 은우는 9시 40분에 들어왔다.'],
      ['Camera','대여 장부','장비 분류','원본에는 광각 렌즈 기록이 남았다. 광각은 가온, 도윤, 하나가 빌렸다.'],
      ['Radio','드론 기록','퇴장 신호','하나는 10시 25분에 떠났다. 나머지는 모두 11시가 지나서 나갔다. 촬영자는 처음부터 끝까지 있었다.']
    ],
    q: '누가 오로라를 찍었을까요?', picks:['하나','도윤','가온','은우'], correct:2,
    why:'가온만 광각 렌즈를 빌리고 10시 10분부터 30분까지 현장에 있었어요.', hint:'광각 렌즈를 빌린 사람 중에서 늦게 오거나 일찍 떠난 사람을 제외하세요.'
  },
  63:{
    motif:'Clapperboard', color:'#ffb273',
    intro:'시사회 직전, 원본 필름이 사라졌어요. 영사실의 기록을 따라 필름을 찾고 잠금장치를 여세요.',
    evidence:[
      ['Video','촬영 기록','반납 영상','파란 리본이 달린 원본 필름은 갈색 상자에 넣었다. 상자는 들고 나간 적이 없다.'],
      ['Archive','보관함','상자 색','A와 D는 갈색 상자, B와 C는 회색 상자를 보관한다.'],
      ['Scale','저울','무게 기록','빈 상자는 1kg, 원본까지 넣으면 3kg이다. A와 B는 1kg, C와 D는 3kg이다.'],
      ['Film','필름 메모','잠금 순서','첫 장면의 촬영일은 7월 24일. 보관함 번호키에는 월 두 자리, 일 두 자리를 차례로 눌렀다.']
    ],
    q:'원본이 든 보관함은 어디일까요?',picks:['보관함 A','보관함 B','보관함 C','보관함 D'],correct:3,
    why:'갈색 상자가 있고 무게가 3kg인 D에 원본이 있었어요.',hint:'상자 색과 무게를 모두 확인하세요.',
    lock:'0724', lockHint:'7월을 두 자리로 적으면 07이에요.'
  },
  98:{
    motif:'Frame',color:'#e2acff',
    intro:'자정 무렵 달빛 미술관의 그림 두 점이 서로 자리를 바꿨어요. 세 사람 중 한 사람만 거짓말을 하고 있어요.',
    evidence:[
      ['Paintbrush','화가의 말','유라','“작품을 옮긴 사람은 진우예요.”'],
      ['Coffee','안내원의 말','진우','“옮긴 사람은 저도 유라도 아니에요.”'],
      ['KeyRound','관장의 말','주원','“작품을 옮긴 사람은 제가 아니에요.”'],
      ['ScrollText','당직 일지','근무자 명단','그날 밤 미술관에 남은 사람은 유라, 진우, 주원뿐. 셋 중 오직 한 명이 작품을 옮겼다.']
    ],
    q:'그림을 옮긴 사람은 누구일까요?',picks:['유라','진우','주원'],correct:1,
    why:'진우가 옮겼다면 유라와 주원의 말이 참이고 진우의 말만 거짓이에요.',hint:'진우와 주원의 말은 서로 반대예요. 유라의 말은 참일까요?'
  },
  115:{
    motif:'RadioTower',color:'#ffc575',
    intro:'과거의 무전과 현재의 지도가 가리키는 장소에 편지를 묻었어요. 두 팀이 번갈아 기록을 읽고 연결하세요.',
    evidence:[
      ['Radio','과거 · 무전 1','1998년 봄','“빨간 우체통에서 북쪽으로 두 블록, 동쪽으로 한 블록 걸었어.”'],
      ['Map','현재 · 지도 1','우체통의 위치','우체통은 철거됐다. 우체통이 있던 곳은 지금의 도서관에서 남쪽으로 한 블록이다.'],
      ['Radio','과거 · 무전 2','1998년 여름','“거기서 서쪽으로 두 블록 더 걸었지. 바로 그곳의 나무 아래 묻었어.”'],
      ['Compass','현재 · 지도 2','도서관 기준','북서쪽은 공원, 북동쪽은 극장, 남서쪽은 광장, 남동쪽은 학교. 각 장소는 가로와 세로로 한 블록씩 떨어져 있다.']
    ],
    q:'오늘 어디를 찾아가야 할까요?',picks:['극장','학교','광장','공원'],correct:3,
    why:'도서관에서 남쪽 한 칸, 북쪽 두 칸, 동쪽 한 칸, 서쪽 두 칸이면 북서쪽 공원이에요.',hint:'도서관을 출발점으로 정하고 먼저 우체통으로 가세요.'
  }
};
const locks={
  56:['잠입에 성공했어요. 승강기 암호 세 개를 해독해 옥상에 있는 동료를 만나세요.','Fingerprint','#70e6bc',[
    ['통행증','1 = A   2 = B   3 = C','네 글자 BADG를 숫자로 바꾸세요.','2147','A부터 차례로 세어 보세요. G는 7입니다.'],
    ['거울 속 쪽지','6  1  7  3','숫자 모양은 유지하고 순서만 거꾸로 누르세요.','3716','오른쪽 끝의 3부터 읽어요.'],
    ['승강기','B   D   F   H','통행증과 같은 규칙으로 층을 입력하세요.','2468','짝수 번째 알파벳만 모여 있어요.']
  ]],
  81:['열차가 출발하려면 세 개의 승차권이 필요해요. 글자 조각을 순서대로 눌러 암호를 맞히세요.','TrainFront','#f4cd73',[
    ['첫 번째 역','은하 · 하루 · 열쇠 · 차표','각 단어의 첫 글자를 이어 쓰세요.','은하열차','은하에서 은, 하루에서 하를 가져오세요.'],
    ['두 번째 역','샛별 · 달빛 · 우정 · 공원','이번에는 마지막 글자만 이으세요.','별빛정원','샛별과 달빛에서 별과 빛을 가져오세요.'],
    ['종착역','④ 구   ① 비   ③ 출   ② 상','번호 순서대로 읽으면 열차에서 나갈 수 있어요.','비상출구','비로 시작하는 네 글자의 낱말이에요.']
  ]],
  103:['세 개의 다이얼을 통과하면 금고가 열려요. 각 수열의 빈칸 두 개에 들어갈 수를 붙여 쓰세요.','Vault','#8dccff',[
    ['황동 다이얼','2   4   8   __   __','앞의 수를 두 배로 늘리세요.','1632','8 × 2는 16이에요. 한 번 더 두 배로 늘리세요.'],
    ['은빛 다이얼','1   4   9   __   __','정사각형을 이루는 작은 타일의 수예요.','1625','4 × 4와 5 × 5를 이어 쓰세요.'],
    ['황금 다이얼','2   3   5   8   __   __','바로 앞의 두 수를 더하세요.','1321','5와 8을 더한 뒤, 그 수에 8을 더하세요.']
  ]],
  105:['탐험대를 이어 주는 세 가지 약속이 사라졌어요. 상황에 맞게 단어 조각을 이어서 되찾으세요.','Gem','#ffaeca',[
    ['회의실','상대가 말할 때','말을 끊지 않고 의견을 온전히 듣는 태도는 무엇일까요?','경청','귀를 기울인다는 뜻이에요.'],
    ['산장','함께 산을 오를 때','다른 사람의 처지와 편의를 생각하고 마음을 쓰는 태도는 무엇일까요?','배려','배로 시작하는 두 글자예요.'],
    ['기지','모두가 같은 목표를 향할 때','각자 잘하는 일을 나누어 함께 힘을 합치는 것은 무엇일까요?','협력','협으로 시작해요.']
  ]]
};

const groups = {
  case:[
    '증거를 하나씩 열고 팀원과 정보를 공유하세요.',
    '단서 네 개를 모두 읽은 뒤 답을 선택하세요.',
    '오답은 10점, 도움말은 5점이 차감됩니다.'
  ],
  code:[
    '화면의 기록을 읽고 규칙을 찾아보세요.',
    '아래의 키로 암호를 입력하고 확인을 누르세요.',
    '세 단계를 모두 풀면 성공! 오답은 10점, 도움말은 5점이 차감됩니다.'
  ],
  map:[
    '지도 위 내 말에서 상하좌우로 한 칸씩 움직이세요.',
    '세 개의 목표물을 모두 지나 마지막 깃발에 도착하세요.',
    '이동 횟수가 적을수록 좋아요. 막히면 경로를 다시 짤 수 있어요.'
  ],
  journey:[
    '여행지 힌트를 읽고 지도에서 목적지를 고르세요.',
    '도착한 곳에서 미션을 해결한 뒤 다음 장소를 찾으세요.',
    '세 곳을 모두 방문하면 성공! 틀릴 때마다 10점이 차감됩니다.'
  ],
  treasure:[
    '섬 전체를 살펴보고 주어진 단서로 칸을 고르세요.',
    '발굴 결과를 참고해 보물 세 개를 찾으세요.',
    '헛짚은 횟수당 5점이 차감됩니다.'
  ],
  time:[
    '불이 켜진 패널을 모두 끄세요.',
    '한 칸을 누르면 그 칸과 상하좌우의 불이 반대로 바뀝니다.',
    '시간 안에 세 구역을 해결하세요. 통과한 구역과 남은 시간이 점수가 돼요.'
  ]
};
export const games = [
  [37,'오로라 프로파일','드론 기록과 사진 속 단서로 촬영자를 찾아요.','ScanFace','case',3],
  [53,'비콘 작전','통신망을 복구하는 최단 경로를 찾아요.','TowerControl','map',3],
  [56,'잠입 코드','잠긴 승강기의 암호 세 개를 풀고 옥상으로!','Fingerprint','code',3],
  [61,'별빛 여행사','관심사에 맞춘 여행을 떠나 세 미션에 도전해요.','Telescope','journey',4],
  [62,'심해 구조대','잠수정을 조종해 심해 탐사선을 구출하세요.','Waves','map',3],
  [63,'사라진 필름','시사회 직전 사라진 원본을 찾아 보관함을 열어요.','Clapperboard','case',4],
  [67,'여권 원정대','세계 명소를 찾아 여행 여권에 도장을 모아 보세요.','Map','journey',4],
  [70,'안개 도시','움직이는 유령을 피해 빛의 결정을 되찾아요.','Ghost','map',4],
  [81,'마지막 열차','낱말의 규칙을 발견하고 열차의 출구를 찾아요.','TrainFront','code',2],
  [92,'유리섬의 보물','나침반과 거리 단서로 보물이 있는 땅을 파세요.','Gem','treasure',3],
  [96,'시간 충전소','불을 끄고 시간을 충전해 정전 위기를 막아요.','Timer','time',2],
  [97,'네온 월드','순간 이동 통로를 타고 가상 도시를 탐험하세요.','Orbit','map',3],
  [98,'달빛 미술관','세 사람의 증언에서 거짓말을 찾아내세요.','Frame','case',3],
  [103,'숫자 금고','수열로 잠긴 세 겹의 금고에 도전하세요.','Vault','code',3],
  [104,'우주 정거장의 손님','혼잡한 정거장에서 표식이 일치하는 로봇을 찾아요.','Bot','find',2],
  [105,'약속의 열쇠','사라진 세 가지 약속을 글자 조각으로 되찾아요.','KeyRound','code',2],
  [115,'어제의 무전','옛 무전과 오늘의 지도를 맞춰 편지를 찾아요.','RadioTower','case',4],
  [121,'제로 아워','제한 시간을 나누고 세 구역의 회로를 복구하세요.','Timer','time',3],
  [125,'좌표 탐험대','GPS로 걷거나 지도에서 단서를 풀어 운석을 찾아요.','SatelliteDish','treasure',3]
].map(([id,title,desc,icon,kind,mins])=>{
  let rules = [...(groups[kind] || ['견본의 로봇 색과 머리 위 표식을 확인하세요.','견본과 정확히 같은 로봇을 누르세요.','다섯 번 성공하면 끝! 틀리면 5점이 줄어들어요.'])];
  if([61,67,92,125].includes(id))rules[0]='실내에서는 바로 풀 수 있어요. 야외 GPS 탐험은 지점마다 15m씩 걸어 단서를 열어요.';
  if([53,62,70,97].includes(id))rules[0]='인접 칸을 누르거나 기울기 조작을 켜세요. 한 칸 이동한 뒤 기기를 중앙으로 되돌리세요.';
  if(id===67)rules[1]='지도에서 도시를 골라 현지 문제를 푸세요. 버튼으로 한국어와 영어 단서를 바꿀 수 있어요.';
  if(id===61)rules[1]='관심사를 고르고 장소마다 문제와 팀 동작 미션을 진행하세요.';
  if(id===104)rules[1]='견본과 같은 로봇을 누르세요. 기울기로 선택 테두리를 옮기고 선택 버튼을 눌러도 돼요.';
  if(id===115)rules[0]='기록을 누르거나 기기를 가볍게 흔들어 다음 무전과 지도를 열어 보세요.';
  if([92,125].includes(id))rules[1]='지도를 누르거나 기울기로 테두리를 옮기고 선택 버튼을 누르세요.';
  if(id===70)rules[2]='유령과 부딪히면 5점이 줄어요. 한 차례 쉬면 유령만 움직여요.';
  if(id===53)rules[1]='숫자가 작은 통신탑부터 차례로 연결하고 깃발로 가세요.';
  if(id===62)rules[1]='세 탐사선을 모두 구조하세요. 해류에 닿으면 표시된 방향으로 한 칸 밀려요.';
  if(id===97)rules[2]='보라색 포털에 올라서면 반대편 포털로 순간 이동해요.';
  if(kind==='case')rules[1]='단서 네 개를 읽고 답을 고른 뒤 조사 결과를 검증하세요.';
  if(kind==='code')rules[2]='세 암호로 마지막 문제를 푸세요. 오답은 10점, 힌트는 5점이 줄어요.';
  if(id===105)rules[2]='세 가치를 찾고 우리 팀의 약속을 담은 우산을 꾸미세요.';
  if(id===63)rules[1]='보관함을 열고 반납 기록에서 필름을 옮긴 사람을 찾으세요.';
  if(id===121)rules[0]='가상 시간 24시간을 3개 구역에 배정하세요. 한 시간이 실제 5초예요.';
  if(id===96)rules[0]='30초로 시작해 A·B 구역마다 15초를 얻어요. 경매와 가위바위보로 시간을 더 모아 보세요.';
  return {id,title,desc,icon,kind,mins,rules};
});

const ic=(name,size=22)=>window.icon(name,size);
const btn=(key,label,style='',extra='')=>`<button type="button" data-k="${key}" class="${style}" ${extra}>${label}</button>`;
const mix=a=>{let b=[...a]; for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]}return b};
const info=(title,subtitle)=>`<div class="my-info"><h2>${title}</h2><p>${subtitle}</p></div>`;
const badge=(icon,text)=>`<span class="my-tag">${ic(icon,17)} ${text}</span>`;
const result=(ok,message)=>`<div class="my-msg ${ok?'my-good':'my-bad'}" role="status">${message}</div>`;
const meters=(n,total=3)=>`<div class="my-steps" aria-label="${total}단계 중 ${n}단계">${Array.from({length:total},(_,i)=>`<b class="${i<n?'my-on':''}"></b>`).join('')}</div>`;
const points=n=>Math.max(0,n);
export function mount(ctx) {
  const {root,game,signal,sound,finish}=ctx;
  const {id,kind}=game;
  let done=false, action=()=>{}, lastScore=0;
  const progress=score=>{
    if(done||signal.aborted||!ctx.progress)return;
    const value=Math.min(100,points(Math.round(score)));
    if(value!==lastScore){lastScore=value;ctx.progress(value)}
  };
  // A starting budget of 100 is not a win. Credit solved objectives and
  // subtract the same hint / error penalties as the actual completion score.
  const earned=(cleared,total,budget)=>progress(100*cleared/total-(100-budget));
  const stage=document.createElement('div');
  stage.className='my-stage';
  root.replaceChildren(stage);
  let trialUntil=0,trialTimer;
  const timed=[37,63,70,98,103].includes(id);
  const trialSeconds=id===70?120:90;
  const trial=document.createElement('div');
  if(timed){
    trial.className='my-trial';
    trial.innerHTML=btn('timer-start',ic('Timer',16)+' '+trialSeconds+'초 도전 켜기','my-clock-start');
    stage.prepend(trial);
  }
  const finishOnce=(score,report)=>{
    if(done||signal.aborted)return;
    progress(score);
    done=true;clearInterval(trialTimer);
    finish(Math.min(100,Math.max(0,Math.round(score))),report);
  };
  const draw=(html,onClick,color='#7ce9ff',wide=false)=>{
    if(done||signal.aborted)return;
    action=onClick;
    stage.style.setProperty('--mc',color);
    stage.innerHTML=`<div class="my-pane${wide?' my-wide':''}">${html}</div>`;
    if(timed)stage.firstElementChild.prepend(trial);
  };
  stage.addEventListener('click',e=>{
    const button=e.target.closest('button[data-k]');
    if(!button||done||button.disabled||!stage.contains(button))return;
    const key=button.dataset.k;
    if(key==='timer-start'&&!trialUntil){
      trialUntil=performance.now()+trialSeconds*1000;
      const tick=()=>{
        if(done||signal.aborted)return clearInterval(trialTimer);
        const remain=Math.max(0,Math.ceil((trialUntil-performance.now())/1000));
        if(!remain)return finishOnce(0,'제한 시간이 끝났어요. 다시 도전할 때는 시간 제한 없이 진행할 수도 있어요.');
        trial.innerHTML='<span class="'+(remain<11?'my-bad':'')+'">'+remain+'초 남음</span>';
      };
      trialTimer=setInterval(tick,300);tick();
      signal.addEventListener('abort',()=>clearInterval(trialTimer),{once:true});
      return;
    }
    action(key);
    if(!e.detail&&!button.isConnected&&!signal.aborted&&!done){
      const replacement=stage.querySelector('button[data-k="'+key+'"]:enabled')||stage.querySelector('button[data-k="verify"]:enabled')||stage.querySelector('button:enabled');
      replacement?.focus({preventScroll:true});
    }
  },{signal});
  if(kind==='code'||id===63){
    window.addEventListener('keydown',e=>{
      if(done||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
      let key=e.key==='Backspace'?'undo':e.key==='Enter'?'verify':/^[0-9가-힣]$/.test(e.key)?'key'+e.key:'';
      if(key&&stage.querySelector('[data-k="'+key+'"]:enabled')){
        e.preventDefault();
        action(key);
      }
    },{signal});
  }
  const completed=()=>{
    if(!timed)return;
    clearInterval(trialTimer);
    trial.hidden=true;
  };
  const api={draw,stage,sound,id,game,sensors:ctx.sensors,finish:finishOnce,signal,completed,progress,earned,alive:()=>!done&&!signal.aborted};
  switch(kind) {
    case 'case':return investigate(api);
    case 'code':return decipher(api);
    case 'map':return grid(api);
    case 'journey':return journey(api);
    case 'treasure':return treasure(api);
    case 'find':return robot(api);
    case 'time':return blackout(api);
  }
}

function keypad(value,code,alphabet='1234567890'){
  const num=alphabet==='1234567890';
  const slots=Array.from(code,(_,i)=>`<b class="${value[i]?'my-on':''}">${value[i]||'·'}</b>`).join('');
  const keys=Array.from(alphabet,(x,i)=>btn('key'+x,x,'my-key'+(num&&i===9?' my-zero':''),value.length===code.length?'disabled':'')).join('');
  return `<section class="my-pad"><div class="my-pass" aria-live="polite">${slots}</div>
    <div class="my-padkeys ${num?'':'my-letters'}">${keys}${btn('undo',ic('Delete'),'my-undo','aria-label="한 글자 지우기" '+(!value?'disabled':''))}${btn('verify','확인','my-cta',value.length!==code.length?'disabled':'')}</div></section>`;
}
const conclusions={
  37:['촬영자 판별 보고서','도윤과 하나가 촬영자일 수 없는 이유를 순서대로 고르세요.',['렌즈 종류가 다름 · 지각','지각 · 조기 퇴장','조기 퇴장 · 렌즈 종류가 다름'],1,'첫 사진은 10시 10분에 찍혔고 마지막 사진은 10시 30분이에요.','촬영 시간 · 22시 10분~30분','확정 기록 · 광각 렌즈 대여, 전 구간 현장 체류'],
  63:['영사실 마지막 기록','보관함 속 반납표에 ‘반납자 18시 입장, 18시 25분 퇴장’이라고 적혀 있어요. 누가 옮겼나요?',['민서 · 18시 입장, 25분 뒤 퇴장','도하 · 18시 5분 입장, 20분 뒤 퇴장','서진 · 18시 입장, 15분 뒤 퇴장'],0,'입장 시각과 머문 시간 25분을 모두 확인하세요.','반납자 · 민서','확정 기록 · 18시부터 25분간 영사실에 체류'],
  98:['증언 대조표','유라, 진우, 주원 순으로 세 사람의 말을 판정하세요.',['거짓 · 참 · 참','참 · 참 · 거짓','참 · 거짓 · 참'],2,'진우가 작품을 옮겼다면 “저도 유라도 아니다”는 말은 거짓이에요.','거짓 증언 · 진우','확정 기록 · 유라와 주원의 증언이 일치함'],
  115:['과거로 보내는 답신','도서관에서 찾은 장소까지 최단 경로를 무전으로 알려 주세요.',['북쪽 한 칸, 동쪽 한 칸','서쪽 한 칸, 북쪽 한 칸','남쪽 한 칸, 서쪽 한 칸'],1,'지도의 위쪽이 북쪽이고 왼쪽이 서쪽이에요.','답신 완료 · 서쪽 한 칸, 북쪽 한 칸','발견한 편지 · 함께 길을 기억해 줘서 고마워.']
};
const wave=()=>`<div class="my-wave" aria-hidden="true">${Array.from({length:36},(_,i)=>`<i style="--h:${20+(i*43)%76}%;--i:${(i%9)*-.13}s"></i>`).join('')}</div>`;
const endLocks={
  56:['옥상 집결','승강기 마지막 번호 2468이 보였어요. 팀의 집결지는 암호 세 개의 첫 숫자를 차례로 붙인 곳이에요.',['232번','214번','768번'],0,'통행증 2147, 쪽지 3716, 승강기 2468에서 맨 앞 숫자만 읽으세요.','세 암호를 해독하고 옥상 232번 구역에서 동료와 만났어요.'],
  81:['마지막 방송','승차권이 섞였어요. 첫 번째 역부터 푼 순서로 다시 배열한 것을 고르세요.',['별빛정원 · 은하열차 · 비상출구','은하열차 · 비상출구 · 별빛정원','은하열차 · 별빛정원 · 비상출구'],2,'첫 역의 승차권은 은하열차, 마지막은 비상출구예요.','세 장의 승차권으로 문을 열고 마지막 열차에서 빠져나왔어요.'],
  103:['금고 안쪽 문','황동 · 은빛 · 황금 다이얼에서 나온 수 중 뒷자리 두 개씩을 더하세요.',['65','78','94'],1,'32 + 25 + 21을 계산하세요.','세 개의 다이얼과 안쪽 문을 열고 숨은 열쇠를 찾았어요.']
};
function umbrella(draw,sound,finish,pts){
  const colors=['#f2a5c0','#7edaef','#ffca74','#9cecbb'];
  const labels=['분홍','하늘','금빛','연두'];
  const mottos=['한 사람씩 끝까지 듣기','혼자 남은 친구에게 먼저 다가가기','어려운 일은 역할을 나누기'];
  let color=0,priority=0;
  function render(){
    const c=colors[color];
    draw(`${badge('Umbrella','탐험대 상징 만들기')}${info('우리 팀이 지킬 약속','되찾은 가치 중 하나를 골라 우산에 새겨 보세요.')}
      <div class="my-crest" style="--dye:${c}">
        <svg viewBox="0 0 240 154" aria-hidden="true">
          <path d="M120 8V129a14 14 0 0 0 28 0" fill="none" stroke="#ced7e4" stroke-width="7" stroke-linecap="round"/>
          <path d="M12 95Q26 16 120 16Q214 16 228 95Q203 78 178 95Q120 78 62 95Q37 78 12 95" fill="currentColor"/>
          <path d="M62 95Q74 20 120 16Q168 22 178 95Q120 78 62 95" fill="#0003"/>
          <path d="M31 67Q48 39 75 35" fill="none" stroke="#fff6" stroke-width="5" stroke-linecap="round"/>
          <text x="120" y="67" font-size="22" font-weight="900" text-anchor="middle" fill="#112039">${['경청','배려','협력'][priority]}</text>
        </svg>
        <b>${mottos[priority]}</b>
      </div>
      <div class="my-colors">${colors.map((value,i)=>btn('dye'+i,color===i?ic('Check',20):'','my-dye',`style="--dye:${value}" aria-pressed="${i===color}" aria-label="${labels[i]}"`)).join('')}</div>
      <div class="my-picks">${['경청','배려','협력'].map((name,i)=>btn('motto'+i,name,priority===i?'my-cta':'my-pick')).join('')}</div>
      ${btn('pledge','약속 완성','my-cta my-full')}`,act,c);
  }
  function act(k){
    if(k==='pledge')return finish(pts,labels[color]+' 우산에 새긴 우리 팀의 약속은 “'+mottos[priority]+'”예요.');
    if(k.startsWith('motto'))priority=+k.slice(-1);
    if(k.startsWith('dye'))color=+k.slice(-1);
    sound('tap');render();
  }
  render();
}

function investigate(api) {
  const {id,draw,sound,finish}=api;
  const f=investigations[id], seen=new Set(), incorrect=new Set(), rejected=new Set();
  const [label,query,statements,right,evidence,report,details]=conclusions[id];
  let current=-1, pts=100, hint=false, mode='inspect', pass='', feedback='';
  function render(){
    const selected=f.evidence[current], final=mode==='done', locked=mode==='lock';
    const analysis=mode==='analysis';
    const required=f.lock?3:2;
    api.earned(final?required:analysis?required-1:locked?1:0,required,pts);
    const cards=f.evidence.map(([icon,t],i)=>btn('see'+i,`${ic(icon,26)} <span>${t}</span> ${seen.has(i)?ic('Check',15):''}`,'my-file'+(i===current?' my-select':''))).join('');
    const memo=selected?`<div class="my-paper" key="${current}"><strong>${selected[2]}</strong><p>${selected[3]}</p></div>`:`<div class="my-cover">${ic(f.motif,60)} <b>조사할 단서를 골라 주세요.</b></div>`;
    const check=`<h3>${label}</h3><p class="my-lead">${query}</p>
      <div class="my-facts">${statements.map((text,i)=>btn('fact'+i,text,'my-pick',rejected.has(i)?'disabled':'')).join('')}</div>`;
    const picks=f.picks.map((t,i)=>btn('pick'+i,t,'my-pick',incorrect.has(i)?'disabled':'')).join('');
    draw(`<div class="my-top">${badge(f.motif,`조사 ${seen.size} / 4`)}${badge('Star',points(pts)+'점')}</div>
      ${final?info('사건 해결',f.why):analysis?`<p class="my-lead">첫 결론 · ${f.picks[f.correct]}</p>`:`<p class="my-lead">${f.intro}</p>`}
      ${!final&&id===115?wave():''}
      ${final?`<div class="my-cover">${ic('Check',60)}<b>${f.picks[f.correct]}${f.lock?' · '+f.lock:''}</b><p>${report}</p><p>${details}</p></div>${btn('done','결과 보기','my-cta my-full')}`:
      `<div class="my-desk"><div class="my-files">${cards}</div>${memo}</div>
      ${seen.size<4?'':analysis?check:locked?`<h3>보관함을 여는 번호 네 자리는?</h3>${keypad(pass,f.lock)}`:
      `<h3>${f.q}</h3><div class="my-picks">${picks}</div>`}
      ${feedback}${seen.size===4?(hint?result(true,analysis?evidence:locked?f.lockHint:f.hint):btn('hint',ic('Lightbulb',17)+' 도움말 보기 (−5점)','my-hint')):''}`}
    `,act,f.color);
  }
  function act(k){
    feedback='';
    if(k==='done')return finish(pts,f.why+' '+report);
    if(k.startsWith('fact')){
      const index=Number(k.slice(4));
      if(index===right){mode='done';api.completed();sound('hit')}
      else {pts-=10;rejected.add(index);feedback=result(false,evidence);sound('lose')}
    }
    if(k.startsWith('see')){current=Number(k.slice(3));seen.add(current);sound('tap')}
    if(k==='hint'&&!hint){hint=true;pts-=5;sound('tap')}
    if(k.startsWith('pick')){
      let n=Number(k.slice(4));
      if(n===f.correct){
        mode=f.lock?'lock':'analysis';hint=false;sound('hit');
        if(f.lock){current=3;feedback=result(true,'정확해요! 마지막으로 잠금장치를 열어 보세요.')}
      } else {pts-=10;incorrect.add(n);feedback=result(false,'단서와 맞지 않아요. 다른 답을 골라 보세요.');sound('lose')}
    }
    if(k.startsWith('key')){pass+=k.slice(3);sound('tap')}
    if(k==='undo')pass=pass.slice(0,-1);
    if(k==='verify'){
      if(pass===f.lock){mode='analysis';hint=false;sound('hit')}
      else {pass='';pts-=10;feedback=result(false,'비밀번호가 달라요. 촬영일을 확인하세요.');sound('lose')}
    }
    render();
  }
  if(id===115)tilt(api,null,()=>{
    if(mode==='inspect')act('see'+((current+1)%4));
  });
  render();
}
function decipher({id,draw,sound,finish,earned}){
  const [intro,icon,color,levels]=locks[id];
  let n=0, pts=100, val='', hint=false, msg='', letters;
  const failed=new Set();
  function finale(){
    earned(n,levels.length+1,pts);
    if(id===105)return umbrella(draw,sound,finish,pts);
    const [label,task,options,right,clue,reward]=endLocks[id];
    const clues=id===81?[levels[1],levels[0],levels[2]]:levels;
    const tokens=clues.map((l,i)=>btn('reveal'+i,l[3],'my-passkey','disabled')).join('');
    draw(`<div class="my-top">${badge(icon,label)}${badge('Star',points(pts)+'점')}</div>
      <div class="my-keys">${tokens}</div>
      ${info('마지막 확인',task)}
      <div class="my-facts">${options.map((op,i)=>btn('final'+i,op,'my-pick',failed.has(i)?'disabled':'')).join('')}</div>
      ${failed.size?result(false,clue):''}`,k=>{
        const i=+k.slice(-1);
        if(i===right)return finish(pts,reward);
        failed.add(i);pts-=10;sound('lose');finale();
      },color);
  }
  function setup(){
    letters=id===81?mix([...levels[n][3],'빛','강','별','문'].filter((x,i,a)=>a.indexOf(x)===i).concat(['솔','시','초']).slice(0,7)).join(''):id===105?mix('경청배려협력승').join(''):undefined;
    hint=false;val='';msg='';
    render();
  }
  function render(){
    const [title,text,task,code,tip]=levels[n];
    earned(n,levels.length+1,pts);
    draw(`<div class="my-top">${badge(icon,`${n+1} / 3 · ${title}`)}${badge('Star',points(pts)+'점')}</div>
      ${meters(n+1)}<p class="my-lead">${intro}</p><section class="my-clue">${ic(icon,36)}<strong>${text}</strong><p>${task}</p></section>
      ${keypad(val,code,letters)}${msg}${hint?result(true,tip):btn('hint',ic('Lightbulb',17)+' 도움말 보기 (−5점)','my-hint')}`,act,color);
  }
  function act(k){
    msg='';
    if(k==='hint'&&!hint){hint=true;pts-=5}
    if(k==='undo')val=val.slice(0,-1);
    if(k.startsWith('key'))val+=k.slice(3);
    if(k==='verify'){
      if(val===levels[n][3]){
        sound('hit');
        if(++n===3)return finale();
        return setup();
      }
      pts-=10;val='';msg=result(false,'암호가 달라요. 단서를 다시 읽어 보세요.');sound('lose');
    }else sound('tap');
    render();
  }
  setup();
}

function tilt(api,onStep,onShake){
  if(!api.sensors?.on)return;
  let latched=false;
  const off=api.sensors.on(({x=0,y=0,shake=false})=>{
    if(!api.alive()||document.hidden||document.querySelector('dialog[open]'))return;
    if(typeof api.sensors.enabled==='function'&&!api.sensors.enabled())return;
    if(shake&&onShake){onShake();return}
    const level=Math.max(Math.abs(x),Math.abs(y));
    if(level<.23){latched=false;return}
    if(!onStep||latched||level<.56||!Number.isFinite(level))return;
    latched=true;
    onStep(Math.abs(x)>Math.abs(y)?(x>0?2:1):(y>0?3:0));
  });
  if(typeof off==='function')api.signal.addEventListener('abort',off,{once:true});
}
function gridCursor(api,width,count,selector,choose){
  let point=0;
  const update=(i)=>{
    const cells=[...api.stage.querySelectorAll(selector)],pick=api.stage.querySelector('.my-choose');
    if(!cells.length||!pick)return;
    const len=count();
    const next=point+[-width,-1,1,width][i];
    if(next>=0&&next<len&&(!(i===2||i===1)||Math.floor(next/width)===Math.floor(point/width)))point=next;
    cells.forEach((c,n)=>c.classList.toggle('my-aim',n===point));
    pick.hidden=false;
    pick.disabled=cells[point].disabled;
    pick.innerHTML=ic('ScanLine',17)+' 선택 · '+(Math.floor(point/width)+1)+'행 '+(point%width+1)+'열';
  };
  tilt(api,update);
  return {
    button:()=>btn('confirm-tilt','선택','my-cta my-choose','hidden'),
    confirm(){const cell=api.stage.querySelectorAll(selector)[point];if(cell&&!cell.disabled)choose(cell.dataset.k)},
    reset(){point=0}
  };
}
const tasks={
  53:[
    ['전력 계산','첫 통신탑에는 전지 3개가 있어요. 한 개당 7칸을 밝히면 몇 칸을 밝힐 수 있을까요?',['18칸','21칸','24칸'],1,'전지 수와 한 개가 밝히는 칸을 곱해요.'],
    ['도형 통신','삼각형은 3, 사각형은 4, 육각형은 6입니다. 세 도형의 꼭짓점 수를 차례대로 이어 쓴 번호는?',['436','364','346'],2,'삼각형부터 읽고 육각형으로 끝내요.'],
    ['25칸 빙고','불이 켜진 4칸을 한 줄로 연결하려면 어느 번호를 눌러야 할까요?',['13','8','21'],0,'왼쪽 위와 오른쪽 아래를 연결하세요.']
  ],
  62:[
    ['항법사 · 해류 계산','탐사선이 동쪽으로 4칸 이동할 때 해류가 서쪽으로 1칸 밀었어요. 출발점에서 얼마나 이동했나요?',['동쪽 5칸','동쪽 3칸','서쪽 3칸'],1,'반대 방향이므로 두 이동량의 차를 구하세요.'],
    ['기관사 · 전력 배분','전력이 20 남았어요. 복귀에 8을 남기면서 구조에 가장 많이 쓸 수 있는 전력은?',['12','13','20'],0,'남은 전력에서 복귀 비용을 빼세요.'],
    ['통신사 · 응답 주기','두 탐사선은 4초, 6초 간격으로 신호를 보내요. 지금 함께 보냈다면 다음에 겹치는 시각은?',['8초 뒤','10초 뒤','12초 뒤'],2,'4와 6의 공통 배수 중 가장 작은 수예요.']
  ],
  70:[
    ['안개 연구소 · 빛의 문','노란빛을 두 번, 푸른빛을 한 번 반복해요. 8번째 빛의 색은?',['노랑','파랑','보라'],0,'7번째부터 새로운 묶음이 시작돼요.'],
    ['안개 연구소 · 기억의 문','아침, 낮, 저녁, 밤이 반복돼요. 지금이 저녁이면 세 단계 뒤는?',['아침','낮','밤'],1,'저녁 다음에 밤이 와요.'],
    ['안개 연구소 · 그림자의 문','안개 유령은 한 차례마다 두 칸을 오가요. 지금 위치에서 11차례 뒤의 위치는?',['현재 위치','두 칸 건너','반대편 칸'],2,'두 차례 지나면 원래 위치로 돌아와요.']
  ],
  97:[
    ['현실 연결 · 원','주변에서 동그란 물건을 찾아 팀원에게 보여 주세요. 둥근 시계의 3시와 9시가 이루는 작은 각은?',['90°','180°','120°'],1,'두 시각은 원의 반대편이에요.'],
    ['현실 연결 · 사각형','주변에서 직사각형 물건을 찾아요. 마주 보는 두 쌍의 변을 각각 연장하면 어떻게 될까요?',['서로 평행해요','모두 만나요','직각을 이뤄요'],0,'서로 마주 보는 변 사이의 간격은 일정해요.'],
    ['현실 연결 · 입체','주변에서 상자 모양을 찾아요. 직육면체의 꼭짓점은 모두 몇 개일까요?',['4개','6개','8개'],2,'윗면과 아랫면의 네 모서리가 만나는 점을 세세요.']
  ]
};

const routes={
  53:['TowerControl','연결','비콘','기지','1, 2, 3번 순서로 통신탑을 켜고 깃발이 있는 기지로 이동하세요.','#71e9ff',['s.#.*','#...#','*.#..','.#.*.','...#f']],
  62:['Ship','구조','탐사선','항구','소용돌이 칸에 들어가면 해류를 따라 아래로 한 칸 밀려요.','#6df6c8',['s..#*','.#...','*#.#~','.~...','#.*.f']],
  70:['Gem','회수','결정','피난처','줄무늬 칸은 다음 유령 위치예요. 한 차례 쉬면 유령만 움직여요.','#ffb382',['s.#.*','...g.','*#.#.','g..#.','..*.f']],
  97:['Sparkles','수집','별','기지','보라색 포털로 건너가서 별을 모으세요.','#c799ff',['s.#.*','.*#..','@##.@','..##.','.*..f']]
};
const near=(p)=>[p-5,p+5,p%5===0?-1:p-1,p%5===4?-1:p+1].filter(k=>k>=0&&k<25);
function grid(api){
  const {id,draw,stage,sound,signal,finish,alive}=api;
  let challenge=-1,failures=[], routePenalty=0;
  const briefing={
    53:'수리와 도형 암호를 풀고 마지막 빙고를 완성하세요.',
    62:'항법사, 기관사, 통신사가 번갈아 구조 판단을 맡아요.',
    70:'세 관문의 암호를 풀고 안개 연구소에서 탈출하세요.',
    97:'주변 물건과 가상 공간의 단서를 연결하세요.'
  }[id];
  const [icon,verb,target,destination,text,color,layout]=routes[id];
  const map=layout.join('').split(''), locate=t=>map.flatMap((c,i)=>c===t?[i]:[]);
  const stars=locate('*'), portals=locate('@'), ghosts=locate('g');
  let pos=0, got=0, count=0, missed=0, helped=0, tip=-1, scene;
  const move=(p,k,b=got)=>{
    if(!near(p).includes(k)||map[k]==='#')return;
    const q=map[k]==='@'?portals[1-portals.indexOf(k)]:map[k]==='~'?k+5:k;
    const index=stars.indexOf(q);
    const bits=index>=0&&(id!==53||b===((1<<index)-1))?b|(1<<index):b;
    return [q,bits];
  };
  function best(){
    const seen=new Set(), queue=[[pos,got,0,-1]];
    while(queue.length){
      const [p,b,d,first]=queue.shift();
      const key=p+'-'+b+'-'+(id===70?d%2:0);
      if(p===24&&b===7)return [d,first];
      if(seen.has(key))continue;
      seen.add(key);
      for(const k of (id===70?[...near(p),-2]:near(p))){
        const next=k===-2?[p,b]:move(p,k,b);
        if(next&&!ghosts.includes(next[0]-(count+d+1)%2))queue.push([...next,d+1,d?first:k]);
      }
    }
    return [0,-1];
  }
  const min=best()[0];
  const getScore=()=>points(100-Math.max(0,count-min)*2-missed*5-helped*3-routePenalty);
  draw(`<div class="my-top"><span id="my-stats"></span><span id="my-points"></span></div>
    <div class="my-checkpoint" hidden></div>
    <div class="my-board-wrap">
      <div class="my-board"><div class="my-canvas"></div><div class="my-grid"></div></div>
      <div class="my-controls">
        ${info(`${target} 3개 ${verb}`,text)}
        <div class="my-legend"><span>${ic(id===62?'Ship':'PersonStanding',17)} 내 위치</span> <span>${ic('Flag',17)} ${destination}</span></div>
        <div id="my-feedback" role="status">밝게 빛나는 이웃 칸을 눌러 이동하세요.</div>
        ${id===70?btn('wait','한 차례 쉬기','my-pick my-wait'):''}<div class="my-dir">${['북','서','동','남'].map((lab,i)=>btn('dir'+i,`<i style="transform:rotate(${[0,-90,90,180][i]}deg)"></i>`,'my-dir'+i,`aria-label="${lab}쪽 이동"`)).join('')}</div>
        <div class="my-row">${btn('restart',ic('RotateCcw',16)+' 초기화','my-pick')}${btn('hint',ic('Lightbulb',16)+' 한 걸음 힌트 (−3)','my-pick')}</div>
      </div>
    </div><p class="my-small my-brief">${briefing}</p>`,act,color,true);
  const $=s=>stage.querySelector(s);
  let feedback='밝게 빛나는 이웃 칸을 눌러 이동하세요.';
  function render(){
    const found=stars.filter((k,i)=>(1<<i)&got).length;
    api.earned(found-Number(challenge>=0),stars.length+1,getScore());
    $('#my-stats').innerHTML=badge(icon,`${verb} ${found}/3 · ${count}걸음`);
    $('#my-points').innerHTML=badge('Star',getScore()+'점');
    $('#my-feedback').textContent=feedback;
    const overlay=$('.my-checkpoint');
    overlay.hidden=challenge<0;
    $('.my-board-wrap').hidden=challenge>=0;
    $('.my-brief').hidden=challenge>=0;
    if(challenge>=0){
      const [title,prompt,answers,,guide]=tasks[id][challenge];
      const bingo=id===53&&challenge===2?`<div class="my-bingo">${Array.from({length:25},(_,i)=>'<span class="'+([0,6,18,24].includes(i)?'my-lit':'')+'">'+(i+1)+'</span>').join('')}</div>`:'';
      overlay.innerHTML=`${info(title,prompt)}${bingo}
        <div class="my-picks">${answers.map((a,i)=>btn('challenge'+i,a,'my-pick',failures.includes(i)?'disabled':'')).join('')}</div>
        ${failures.length?result(false,guide):'<p class="my-small">정답을 고르면 지도로 돌아가요. 오답은 5점 감점이에요.</p>'}`;
      return;
    }
    const cells=map.map((c,i)=>{
      const isStar=c==='*'&&!(got&(1<<stars.indexOf(i)));
      const on=Boolean(move(pos,i)), me=pos===i;
      const ghost=ghosts.includes(i-count%2), nextGhost=ghosts.includes(i-(count+1)%2);
      const symbol=me?(id===62?'Ship':'PersonStanding'):ghost?'Ghost':isStar?icon:c==='f'?'Flag':c==='@'?'Orbit':c==='~'?'Waves':c==='#'?(id===62?'Mountain':'Landmark'):'';
      const label=me?'내 위치':ghost?'유령':isStar?target:c==='f'?destination:c==='@'?'포털':c==='~'?'해류':c==='#'?'장애물':'빈칸';
      const style=['my-cell',me&&'my-me',isStar&&'my-star',c==='#'&&'my-wall',c==='f'&&'my-flag',on&&'my-open',c==='@'&&'my-portal',ghost&&'my-ghost',nextGhost&&'my-stripe',i===tip&&'my-tip'].filter(Boolean).join(' ');
      return btn('go'+i,isStar&&id===53?'<b class="my-tower">'+(stars.indexOf(i)+1)+'</b>':symbol?ic(symbol,24):'<i></i>',style,`aria-label="${Math.floor(i/5)+1}행 ${i%5+1}열 ${label}" ${on?'':'disabled'}`);
    });
    $('.my-grid').innerHTML=cells.join('');
    stage.querySelectorAll('.my-dir button').forEach((e,i)=>e.disabled=!move(pos,pos+[-5,-1,1,5][i]));
    $('button[data-k="hint"]').disabled=tip!==-1;
    $('.my-wait')?.classList.toggle('my-tip',tip===-2);
    scene?.update(pos,got,count);
  }
  function act(key){
    if(challenge>=0){
      if(!key.startsWith('challenge'))return;
      const index=Number(key.slice(9));
      if(index===tasks[id][challenge][3]){
        sound('hit');challenge=-1;failures=[];
      }else{failures.push(index);routePenalty+=5;sound('lose')}
      render();return;
    }
    if(key==='restart'){pos=count=missed=got=0;tip=-1;feedback='처음 위치로 돌아왔어요. 힌트와 관문 오답 기록은 유지돼요.';render();return}
    if(key==='hint'){
      if(tip===-1){tip=best()[1];helped++}
      feedback=tip===-2?'한 차례 쉬면 유령을 피할 수 있어요.':'흰 테두리 칸이 최단 경로의 다음 걸음이에요.';render();return;
    }
    let k=key.startsWith('dir')?pos+[-5,-1,1,5][Number(key.slice(3))]:Number(key.slice(2));
    const next=key==='wait'?[pos,got]:move(pos,k);
    if(!next)return;
    tip=-1;
    const before=got;
    [pos,got]=next;
    count++;
    if(ghosts.includes(pos-count%2)){
      missed++;sound('lose');feedback='유령과 부딪혔어요. 5점이 줄었어요.';
    }else if(before!==got){
      challenge=stars.indexOf(pos);sound('hit');feedback=got===7?`모두 ${verb}했어요! 깃발로 이동하세요.`:`${target} ${verb} 성공!`;
    }else if(pos===24&&got!==7){feedback=`남은 ${target}부터 모두 ${verb}하세요.`}
    else if(key==='wait'){sound('tap');feedback='잠시 멈췄어요. 유령의 위치를 확인하세요.'}
    else if(id===53&&stars.includes(pos)&&!(got&(1<<stars.indexOf(pos)))){feedback='작은 번호의 통신탑부터 연결해야 해요.'}
    else {sound('tap');feedback=pos!==k?(id===62?'해류를 따라 이동했어요.':'순간 이동했어요.'):`목표 경로 ${min}걸음 · 초과 시 걸음당 −2점`}
    if(pos===24&&got===7){
      scene?.dispose();
      return finish(getScore(),`${count}걸음 만에 ${destination}에 도착했어요. 최단 경로는 ${min}걸음이에요.`);
    }
    render();
  }
  window.addEventListener('keydown',e=>{
    const i=['ArrowUp','ArrowLeft','ArrowRight','ArrowDown'].indexOf(e.key);
    if(i!==-1&&!e.repeat&&alive()&&!document.querySelector('dialog[open]')){e.preventDefault();act('dir'+i)}
  },{signal});
  tilt(api,dir=>{
    if(challenge>=0)return;
    if(!move(pos,pos+[-5,-1,1,5][dir])){
      $('#my-feedback').textContent='막힌 길이에요. 중앙으로 되돌린 뒤 다른 방향으로 기울이세요.';return;
    }
    act('dir'+dir);
  });
  render();
  if(window.WebGL2RenderingContext){
    import('./mystery3d.js').then(({scenery})=>{
      if(!alive())return;
      scene=scenery({wrap:$('.my-canvas'),map,id,stars,ghosts,color,signal});
      if(scene){$('.my-board').classList.add('my-real');scene.update(pos,got,count)}
    }).catch(()=>{}); // The same accessible board remains playable without WebGL.
  }
}

const travel=[
  ['Telescope','별 언덕','망원경이 있는 높은 곳으로 가세요.','밤하늘에서 북쪽의 길잡이가 되는 별은?',['북극성','태양','시리우스'],0],
  ['Shell','조개 해변','모래사장에 흰 조개가 보여요.','소라 7개에서 두 친구에게 2개씩 주면 몇 개 남을까요?',['5개','2개','3개'],2],
  ['Mountain','구름 산','구름을 만날 수 있는 산길을 따라가요.','오후 1시 40분에 출발해 45분을 걸었어요. 도착 시각은?',['오후 2시 15분','오후 2시 25분','오후 2시 35분'],1],
  ['Castle','시간의 성','시계가 있는 성 안으로 들어가세요.','시계가 6번 울렸어요. 첫 소리부터 마지막까지 10초라면 일정한 간격은?',['1초','2초','3초'],1],
  ['Trees','메아리 숲','나무 사이에 목소리가 되돌아와요.','“솔 라 시”를 거꾸로 들려주는 새가 부르는 노래는?',['라 시 솔','시 솔 라','시 라 솔'],2],
  ['Ship','고래 항구','커다란 고래 배가 정박해 있어요.','고래가 숨을 쉬려고 물 밖으로 올라오는 이유는?',['폐로 호흡해서','빛을 먹어서','아가미가 있어서'],0]
];
const cities=[
  ['Landmark','로마','고대 원형 경기장 콜로세움이 있는 도시를 찾아요.','로마 숫자 XIV는 얼마일까요?',['14','16','24'],0],
  ['Mountain','카이로','피라미드를 보러 이집트의 수도로 가요.','밑면이 정사각형인 피라미드의 모서리는 몇 개일까요?',['4개','8개','5개'],1],
  ['Castle','서울','경복궁과 한강이 있는 곳으로 가요.','서울에서 부산으로 가는 기차가 오전 9시 20분에 출발해 2시간 40분을 달리면?',['오전 11시','오후 1시','낮 12시'],2],
  ['TowerControl','파리','에펠탑이 보이는 도시를 찾아요.','프랑스에서 인사할 때 쓸 수 있는 표현은?',['Bonjour','Hola','Ciao'],0],
  ['FerrisWheel','런던','템스강과 빅 벤이 보이는 곳으로 가요.','영국에서 쓰는 통화 단위는?',['유로','파운드','페소'],1],
  ['Waves','시드니','오페라 하우스가 있는 호주의 항구 도시로 가요.','한국이 겨울일 때 이곳은 어떤 계절일까요?',['봄','가을','여름'],2]
];
// Outdoor play is opt-in for each checkpoint. Position samples never leave this closure.
function walking({id,draw,signal,alive,sound,stage},resume){
  const segment=15, label=[61,67].includes(id)?'여행 미션이':'보물 지도가';
  let active=false,running=false,step=0,unlocked=-1,anchor=null,pending=0,moved=0;
  let watch=null,timer=null,generation=0,note='',accuracy='',origin=null,retained=0;
  const rad=Math.PI/180;
  function distance(a,b){
    const lon=(b.x-a.x)*rad,lat=(b.y-a.y)*rad;
    const h=Math.sin(lat/2)**2+Math.cos(a.y*rad)*Math.cos(b.y*rad)*Math.sin(lon/2)**2;
    return 12742000*Math.asin(Math.min(1,Math.sqrt(Math.max(h,0))));
  }
  function stop(){
    generation++;
    if(watch!==null){try{window.navigator.geolocation.clearWatch(watch)}catch{}}
    clearTimeout(timer);
    timer=watch=anchor=origin=null;retained=moved;
    running=false;
    pending=0;
    accuracy='';
  }
  function paused(message){
    stop();note=message;
    if(alive()&&active)present();
  }
  const hidden=()=>{if(running)paused('화면이 가려져 위치 측정을 멈췄어요. 다시 시작하면 확정한 거리부터 이어져요.')};
  signal.addEventListener('abort',stop,{once:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hidden()},{signal});
  window.addEventListener('pagehide',hidden,{signal});
  function refresh(){
    const meter=stage.querySelector('.my-distance');
    if(!meter)return;
    meter.style.setProperty('--reach',Math.min((moved+pending)/segment*100,100)+'%');
    meter.querySelector('b').textContent=Math.min(segment,Math.floor(moved+pending))+' m';
    stage.querySelector('.my-status').textContent=note;
    stage.querySelector('.my-accuracy').textContent=accuracy;
  }
  function present(){
    const title=running?'걸어서 다음 지점 열기':'야외 탐험';
    draw(`<div class="my-top">${badge('MapPin',`지점 ${step+1} / 3`)}${badge('SatelliteDish',running?'위치 측정 중':'측정 꺼짐')}</div>${meters(step+1)}
      ${info(title,'주변을 살피며 탁 트인 보행 공간에서 걸으세요. 멈춘 뒤 화면을 확인하세요.')}
      <div class="my-distance"><div>${ic('Footprints',26)}<b>0 m</b><span>/ 15 m</span></div></div>
      <p class="my-status" role="status"></p><p class="my-accuracy"></p>
      <div class="my-row">${running?btn('gps-pause','측정 멈추기','my-pick'):btn('gps-go',ic('MapPin',18)+(moved?'위치 측정 재개':'위치 사용 시작'),'my-cta')}
      ${btn('gps-indoor','실내 모드로 계속','my-pick')}</div>
      <p class="my-small">앱은 좌표를 저장하거나 전송하지 않아요. 한 구간이 끝나거나 화면을 벗어나면 측정을 멈춰요. 실내 모드도 점수는 같아요.</p>`,act,'#79eccc');
    refresh();
  }
  function start(){
    if(!alive()||running)return;
    if(document.hidden)return paused('화면을 다시 연 다음 측정을 시작하세요.');
    const geo=window.navigator.geolocation;
    if(!geo?.watchPosition||window.isSecureContext===false)return paused('이 환경에서는 위치 기능을 사용할 수 없어요. 실내 모드로 계속할 수 있어요.');
    stop();
    running=true;
    const key=generation;
    const current=()=>key===generation&&running&&alive();
    note='첫 위치를 확인하고 있어요. 위치 권한을 허용한 뒤 잠시 기다려 주세요.';
    present();
    timer=setTimeout(()=>{if(current())paused('3분이 지나 위치 측정을 멈췄어요. 측정을 재개하거나 실내 모드로 진행하세요.')},180000);
    function sample({coords,timestamp}){
      if(!current())return;
      if(document.hidden)return hidden();
      const a={x:coords.longitude,y:coords.latitude,r:coords.accuracy,t:Number(timestamp)};
      if(![a.x,a.y,a.r,a.t].every(Number.isFinite)||Math.abs(a.y)>90||Math.abs(a.x)>180||a.r<0||a.r>15||Math.abs(Date.now()-a.t)>20000){
        note='신호가 약해 이 위치는 제외했어요. 정확도 15m 이내의 신호를 기다려요.';
        accuracy='';pending=0;refresh();return;
      }
      accuracy='위치 오차 범위 약 ±'+Math.round(a.r)+' m · 작은 흔들림은 거리에서 제외해요.';
      if(!anchor){
        anchor=origin=a;
        note='출발 위치를 확인했어요. 15m를 걸으면 '+label+' 열려요.';
      }else{
        const dt=(a.t-anchor.t)/1000;
        if(dt<=0)return;
        const d=distance(anchor,a);
        if(dt>45){
          anchor=origin=a;retained=moved;pending=0;note='신호가 끊겨 새 위치부터 이어서 측정해요.';
        }else if(d>Math.max(4,dt*3.2)){
          pending=0;note='위치가 갑자기 바뀌어 이번 측정은 제외했어요.';
        }else{
          const threshold=Math.max(4,Math.max(a.r,anchor.r)*.9);
          if(d>=threshold){
            moved+=d;anchor=a;pending=0;
            note='이동 거리를 반영했어요. 다음 구간까지 천천히 걸으세요.';
          }else{
            pending=Math.min(d,Math.max(0,segment-moved-1));
            note='이동 거리를 확인 중이에요. 오차 범위를 벗어나면 거리를 확정해요.';
          }
          // A continuous straight segment may finish between accepted steps.
          if(moved>=segment||retained+distance(origin,a)>=segment){
            stop();unlocked=step;moved=0;note='';sound('hit');resume();return;
          }
        }
      }
      refresh();
    }
    try{
      const token=geo.watchPosition(sample,e=>{
        if(!current())return;
        paused(e.code===1?'위치 권한이 꺼져 있어요. 권한을 바꾸지 않고도 실내 모드로 진행할 수 있어요.':e.code===3?'시간 안에 위치를 확인하지 못했어요. 다시 시도하거나 실내 모드로 계속하세요.':'현재 위치를 찾지 못했어요. 실내 모드로 전환하거나 다시 시도하세요.');
      },{enableHighAccuracy:true,maximumAge:0,timeout:30000});
      if(current())watch=token;else geo.clearWatch(token);
    }catch{paused('위치 기능이 제한된 화면이에요. 실내 모드로 계속하세요.')}
  }
  function act(k){
    if(k==='gps-go')start();
    if(k==='gps-pause')paused('위치 측정을 멈췄어요. 확정한 거리부터 다시 시작할 수 있어요.');
    if(k==='gps-indoor'){stop();active=false;moved=0;unlocked=-1;resume()}
  }
  function blocked(n){
    if(!active||unlocked>=n)return false;
    step=n;note='지점마다 15m씩 걸으면 '+label+' 열려요. 위치를 사용하려면 아래 버튼을 눌러 주세요.';
    present();return true;
  }
  return {
    blocked,
    open(n){active=true;blocked(n)},
    control(n){
      return active&&unlocked===n?`<div class="my-gps">${ic('Check',17)} 야외 지점 ${n+1} 열림 · 위치 측정 종료</div>`:btn('gps',ic('MapPin',16)+' 야외 GPS 탐험 선택','my-gps');
    }
  };
}

const guides=[
  ['Rome','Find the Colosseum, an ancient amphitheater.','What number does XIV stand for?',['14','16','24']],
  ['Cairo','Travel to the capital of Egypt to see the pyramids.','How many edges does a square pyramid have?',['4','8','5']],
  ['Seoul','Find the city of Gyeongbokgung Palace and the Han River.','A train leaves at 9:20 am. It takes 2 hours and 40 minutes. When does it arrive?',['11 am','1 pm','Noon']],
  ['Paris','Which city is home to the Eiffel Tower?','How do you say hello in French?',['Bonjour','Hola','Ciao']],
  ['London','Find Big Ben by the River Thames.','What currency do people use here?',['Euro','Pound','Peso']],
  ['Sydney','Find the Australian harbor city known for its opera house.','What season is it here when it is winter in Korea?',['Spring','Autumn','Summer']]
];
const jobs=[
  ['하늘 관찰자','손가락으로 별자리를 하나 만들고 팀원이 이름을 붙여 주세요.'],
  ['해변 기록자','주변 물건 세 개로 모래사장 풍경을 표현하세요.'],
  ['산길 안내자','손을 높여 봉우리 모양을 만들고 팀원을 길로 안내해 보세요.'],
  ['시계지기','팀원 두 명이 긴바늘과 짧은바늘을 맡아 약속 시각을 표현하세요.'],
  ['숲의 연주자','팀원이 손뼉으로 들려준 세 박자를 거꾸로 따라 해 보세요.'],
  ['항구 안내자','팔로 파도를 그리며 한 사람씩 동작을 이어 보세요.']
];

function journey(api){
  const {id,draw,finish,sound}=api;
  const walk=walking(api,render);
  let english=false,shared=false;
  let places=id===61?travel:cities, active=0, route=id===61?null:mix([0,1,2,3,4,5]).slice(0,3), arrived=false, pts=100, wrong=new Set(), notice='';
  function render(){
    if(!route){
      const opts=[['Telescope','별과 숫자'],['Mountain','산과 숲'],['Waves','바다와 동물']];
      return draw(`${badge('Compass','맞춤 여행 코스')}${info('어떤 여행을 떠날까요?','관심사를 고르면 어울리는 장소 세 곳을 이어 드려요.')}
        <div class="my-choices">${opts.map(([ico,t],i)=>btn('plan'+i,ic(ico,42)+t,'my-plan')).join('')}</div>`,act,'#9fcdff');
    }
    api.earned(active*2+Number(arrived),route.length*2,pts);
    if(walk.blocked(active))return;
    const index=route[active];
    const [icon,title,clue,q,picks]=english?[places[index][0],...guides[index]]:places[index];
    const language=id===67?btn('lang',ic('Languages',17)+(english?' 한국어 단서':' English clues'),'my-hint'):'';
    const teamTask=id===61?
      `<div class="my-task">${ic(places[index][0],20)}<b>${jobs[index][0]} · 선택 활동</b><span>${jobs[index][1]}</span>
      ${btn('shared',shared?ic('Check',17)+' 팀 동작 완료':'동작 완료 표시','my-pick',shared?'disabled':'')}</div>`:'';
    const caption=english?'Choose your destination.':'아래에서 목적지를 선택하세요.';
    const stops=places.map(([ico,t],i)=>btn('loc'+i,`${ic(ico,32)}${english?guides[i][0]:t}${route.slice(0,active).includes(i)?ic('Check',17):''}`,'my-place',wrong.has(i)||route.slice(0,active).includes(i)?'disabled':'')).join('');
    const task=`<div class="my-clue">${ic(icon,44)}<strong>${title}</strong><p>${q}</p></div>
      <div class="my-picks">${picks.map((p,i)=>btn('ans'+i,p,'my-pick',wrong.has(i)?'disabled':'')).join('')}</div>`;
    const stamps=route.map((k,i)=>`<div class="my-stamp ${i<active?'my-filled':''}">${i<active?ic(places[k][0],24)+places[k][1]:'미방문'}</div>`).join('');
    draw(`<div class="my-top">${badge('Compass',`${active+1} / 3 · ${arrived?'현지 미션':'목적지 찾기'}`)}${badge('Star',points(pts)+'점')}</div>${language}${arrived?task+teamTask:info(clue,caption)+`<div class="my-locations">${stops}</div>`}${notice}<div class="my-log">${stamps}</div>${!arrived?walk.control(active):""}`,act,'#92eaea');
  }
  function act(k){
    if(k==='lang'){english=!english;sound('tap');return render()}
    if(k==='shared'){shared=true;sound('hit');return render()}
    if(k==='gps')return walk.open(active);
    if(k.startsWith('plan')){route=[[0,3,2],[2,4,1],[1,5,4]][Number(k.slice(-1))];sound('tap');return render()}
    let n=Number(k.slice(3));
    if(n===(arrived?places[route[active]][5]:route[active])){
      wrong.clear();sound('hit');notice='';
      if(arrived&&++active===3)return finish(pts,route.map(i=>places[i][1]).join(' · ')+'의 도장을 모두 모았어요.');
      arrived=!arrived;shared=false;
    }else{wrong.add(n);pts-=10;notice=result(false,arrived?'다른 답을 골라 보세요.':'이곳이 아니에요. 단서를 다시 볼까요?');sound('lose')}
    render();
  }
  render();
}
function treasure(api){
  const {id,draw,sound,finish}=api;
  const walk=walking(api,render);
  const signal=id===125, codes='ABCDE';
  const cursor=gridCursor(api,5,()=>25,'.my-tile',act);
  const cellName=n=>codes[n%5]+(Math.floor(n/5)+1);
  const land=mix(Array.from({length:25},(_,i)=>i));
  let goals=land.slice(0,3), stage=0, opened=new Set(), pts=100, message='', extra=false;
  const dist=(x,y)=>Math.abs(x%5-y%5)+Math.abs(Math.floor(x/5)-Math.floor(y/5));
  function render(){
    api.earned(stage,goals.length,pts);
    if(walk.blocked(stage))return;
    let n=goals[stage], origin=stage?goals[stage-1]:12;
    let dx=n%5-origin%5,dy=Math.floor(n/5)-Math.floor(origin/5);
    const direction=[dx?(dx>0?'동쪽 ':'서쪽 ')+Math.abs(dx)+'칸':'',dy?(dy>0?'남쪽 ':'북쪽 ')+Math.abs(dy)+'칸':''].filter(Boolean).join(', ')||'이동 없이 제자리';
    let hint=signal?`서쪽 탐사선 A1에서 ${dist(0,n)}칸 · 동쪽 탐사선 E1에서 ${dist(4,n)}칸`:`${stage?'직전 보물 '+cellName(origin):'섬 중심 C3'}에서 ${direction}`;
    const cells=Array.from({length:25},(_,i)=>{
      const taken=goals.slice(0,stage).includes(i), dug=opened.has(i);
      return btn('dig'+i,taken?ic('Gem'):dug?dist(n,i):cellName(i),'my-tile '+(taken?'my-taken':dug?'my-dug':'')+(!signal&&i===origin?' my-origin':''),(taken||dug?'disabled ':'')+'aria-label="'+cellName(i)+(taken?' 발굴 완료':dug?' 남은 거리 '+dist(n,i):'')+'"');
    });
    draw(`<div class="my-top">${badge(signal?'SatelliteDish':'Gem',`${signal?'운석':'보물'} ${stage} / 3`)}${badge('Star',points(pts)+'점')}</div>
      ${info(hint,signal?'거리는 상하좌우로만 이동할 때의 최소 칸 수예요.':'위는 북쪽, 오른쪽은 동쪽이에요. 보물이 있는 칸을 누르세요.')}
      <div class="my-island ${signal?'my-radar':''}">${cells.join('')}</div>
      ${cursor.button()}${message}${extra?result(true,'목표는 '+codes[n%5]+'열에 있어요.'):btn('help',ic('Lightbulb',17)+' 열 확인 (−5점)','my-hint')}<div>${walk.control(stage)}</div>`,act,signal?'#82deff':'#ffcf7b');
  }
  function act(k){
    if(k==='confirm-tilt')return cursor.confirm();
    if(k==='gps')return walk.open(stage);
    if(k==='help'){extra=true;pts-=5;sound('tap');return render()}
    let i=Number(k.slice(3)), n=goals[stage];
    if(n===i){
      if(++stage===3)return finish(pts,`${goals.map(cellName).join(', ')}에서 ${signal?'운석':'보물'}을 모두 찾았어요.`);
      opened.clear();message=result(true,`${cellName(i)} 발굴 성공! 새로운 단서를 확인하세요.`);sound('hit');extra=false;
    }else{
      opened.add(i);pts-=5;sound('lose');
      message=result(false,`${cellName(i)}에서 목표까지 ${dist(i,n)}칸 남았어요. 대각선은 세지 않아요.`);
    }
    render();
  }
  render();
}
function robot(api){
  const {draw,sound,finish,stage}=api;
  const cursor=gridCursor(api,6,()=>items.length,'.my-bot',act);
  const paints=['#ffaf6b','#5fdcfc','#ff94b8','#9cff9d','#cba2ff','#ffd960'];
  const names=['주황','하늘','분홍','연두','보라','노랑'];
  const hats=['Crown','Heart','Star','Cloud','Fish','Apple'];
  const tags=['왕관','하트','별','구름','물고기','사과'];
  let round=0, pts=100, target, items, seen=new Set(), ink=null;
  const label=x=>names[x%6]+' · '+tags[Math.floor(x/6)];
  const piece=(x)=>`<span class="my-robot" style="--dye:${paints[x%6]}">${ic(hats[Math.floor(x/6)],15)}${ic('Bot',29)}</span>`;
  function setup(){
    api.earned(round,5,pts);
    items=mix(Array.from({length:36},(_,i)=>i)).slice(0,12+round*6);
    target=mix(items)[0];cursor.reset();ink=null;
    seen.clear();
    draw(`<div class="my-top">${badge('Bot',`탐색 ${round+1} / 5`)}<div id="my-rscore">${badge('Star',points(pts)+'점')}</div></div>
      <div class="my-sample">${piece(target)}${info(label(target),'같은 색과 표식을 가진 로봇을 찾으세요.')}</div>
      <div class="my-palette">${paints.map((c,i)=>btn('filter'+i,names[i],'my-swatch',`style="--dye:${c}" aria-pressed="false"`)).join('')}</div>
      <p class="my-filter-note">색 카드를 누르면 해당 색의 로봇이 강조돼요.</p>
      ${cursor.button()}<div class="my-fleet">${items.map(x=>btn('r'+x,piece(x),'my-bot',`aria-label="${label(x)}"`)).join('')}</div>`,act);
  }
  function act(k){
    if(k==='confirm-tilt')return cursor.confirm();
    if(k.startsWith('filter')){
      const selected=Number(k.slice(-1));
      ink=ink===selected?null:selected;
      stage.querySelectorAll('.my-bot').forEach((node,i)=>node.classList.toggle('my-dim',ink!==null&&items[i]%6!==ink));
      stage.querySelectorAll('.my-swatch').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ink)));
      stage.querySelector('.my-filter-note').textContent=ink===null?'색 카드를 누르면 해당 색의 로봇이 강조돼요.':names[ink]+' 로봇 '+items.filter(x=>x%6===ink).length+'대 · 카드를 다시 누르면 모두 표시돼요.';
      sound('tap');return;
    }
    const n=Number(k.slice(1));
    if(n===target){
      sound('hit');
      if(++round===5)return finish(pts,'다섯 로봇이 모두 제 우주선에 탑승했어요.');
      return setup();
    }
    if(seen.has(n))return;
    pts-=5;seen.add(n);sound('lose');
    api.earned(round,5,pts);
    if(stage){stage.querySelector(`[data-k="${k}"]`).disabled=true;stage.querySelector('#my-rscore').innerHTML=badge('Star',points(pts)+'점')}
  }
  setup();
}

function blackout({id,draw,sound,finish,stage,signal,alive,progress}){
  const split=id===121;
  let market='',auctioned=false,played=false,deal='',log=[];
  const cpuBid=mix([3,6,9])[0], cpuSign=mix([0,1,2])[0];
  function extraPanel(){
    if(split)return '';
    if(market==='auction'){
      return `<div class="my-deal">${ic('Gem',38)}${info('시간 보석 경매','경쟁 팀은 3초, 6초, 9초 중 하나를 써요. 더 높은 값을 제시하면 그 시간을 내고 보석 15초를 받아요. 동점이거나 낮으면 거래하지 않아요.')}
        <div class="my-picks">${[4,7,10].map(n=>btn('bid'+n,n+'초','my-pick',left()<=n?'disabled':'')).join('')}</div>
        ${btn('canceldeal','회로로 돌아가기','my-hint')}</div>`;
    }
    if(market==='rps'){
      return `<div class="my-deal">${ic('Dices',38)}${info('시간 가위바위보','상대 팀의 손이 '+['바위','보','가위'][(cpuSign+2)%3]+'가 아니라는 단서를 얻었어요. 이기면 12초, 비기면 3초를 충전해요. 지면 2초를 잃어요.')}
        <div class="my-picks">${['바위','보','가위'].map((n,i)=>btn('sign'+i,n,'my-pick')).join('')}</div>
        ${btn('canceldeal','회로로 돌아가기','my-hint')}</div>`;
    }
    return `<div class="my-deals">${btn('auction',ic('Gem',17)+' 보석 경매','my-pick',auctioned?'disabled':'')}${btn('rps',ic('Dices',17)+' 시간 가위바위보','my-pick',played?'disabled':'')}</div>
      ${deal?result(true,deal):'<p class="my-small">선택 미션은 한 번씩만 할 수 있어요. 미션 중에도 시간이 흘러요.</p>'}`;
  }
  function trade(k){
    if(k==='auction'||k==='rps'){market=k;sound('tap');render();return true}
    if(k==='canceldeal'){market='';render();return true}
    if(k.startsWith('bid')){
      const bid=Number(k.slice(3));
      if(left()<=bid){
        market='';deal='입찰할 시간이 부족해요. 먼저 구역을 통과하세요.';render();return true;
      }
      auctioned=true;
      const gain=bid>cpuBid?15-bid:0;
      deal='상대 팀은 '+cpuBid+'초를 제시했어요. '+(gain?'낙찰로 '+gain+'초 충전!':'거래가 성사되지 않았어요.');
      sound(gain?'hit':'tap');deadline+=gain*1000;market='';render();return true;
    }
    if(k.startsWith('sign')){
      played=true;
      const mine=Number(k.slice(4));
      const gain=mine===cpuSign?3:(mine-cpuSign+3)%3===1?12:-2;
      deal='상대는 '+['바위','보','가위'][cpuSign]+'를 냈어요. '+(gain>0?gain+'초 충전!':'2초 차감');
      sound(gain>0?'hit':'lose');deadline+=gain*1000;market='';
      if(!left())advance(false);else render();
      return true;
    }
    return false;
  }

  let budgets=[30,40,50], level=0, deadline=0, ticks, pattern=[], moves=[], solved=0, spare=0, hint=0, used=false;
  const score=()=>solved*30+Math.min(10,Math.round(spare/(split?8:4)))-hint*3;
  const now=()=>performance.now();
  const left=()=>Math.max(0,Math.ceil((deadline-now())/1000));
  const toggled=n=>[n,n-3,n+3,n%3?n-1:-1,n%3!==2?n+1:-1].filter(i=>i>=0&&i<9);
  const configs=split?[[2,6],[1,3,8],[0,5,6,7]]:[[4],[0,8],[1,5,6]];
  function flip(n){for(const i of toggled(n))pattern[i]=!pattern[i]}
  function budget(){
    const spent=budgets.reduce((s,n)=>s+n,0);
    draw(`${badge('Timer','작전 시간 24시간 · 실제 120초')}${info('각 구역에 시간을 나누세요.','한 시간은 실제 5초예요. 최소 조작 횟수와 팀의 숙련도에 따라 시간을 나누세요.')}
      ${budgets.map((t,i)=>`<div class="my-alloc"><strong>${'ABC'[i]}구역 · 최소 ${configs[i].length}회</strong>${btn('sub'+i,'−','my-key',t===10?'disabled':'')}<b>${t/5}시간<small>${t}초</small></b>${btn('add'+i,'+','my-key',spent>=120?'disabled':'')}</div>`).join('')}
      <p>배분할 시간 ${(120-spent)/5}시간</p>${btn('start','회로 복구 시작','my-cta my-full',spent===120?'':'disabled')}`,k=>{
        if(k==='start')return begin();
        budgets[+k.slice(-1)]+=k.startsWith('add')?5:-5;
        budget();
      },'#ffc270');
  }
  function reset(){
    pattern=Array(9).fill(false);moves=[...configs[level]];used=false;
    moves.forEach(flip);render();
  }
  function begin(){
    if(split||level===0)deadline=now()+budgets[level]*1000;
    reset();
    ticks=setInterval(()=>{
      if(!alive()){clearInterval(ticks);return}
      let n=left();
      if(!n)return advance(false);
      const t=stage.querySelector('#my-clock');
      if(t){t.textContent=n+'초';t.classList.toggle('my-hurry',n<10)}
    },150);
  }
  signal.addEventListener('abort',()=>clearInterval(ticks),{once:true});
  function advance(ok){
    clearInterval(ticks);
    const seconds=left();
    log.push('ABC'[level]+' '+(ok?'성공 · '+seconds+'초 남김':'시간 종료'));
    if(ok){
      solved++;sound('hit');
      if(split||level===2)spare+=seconds;
      if(!split&&level!==2)deadline+=15000;
    }else sound('lose');
    if(++level>=3||(!ok&&!split)){
      return finish(score(),`세 구역 중 ${solved}곳의 회로를 복구했어요. 남긴 시간은 ${spare}초예요.${split?'\n'+log.join(' / '):''}`);
    }
    begin();
  }
  function render(){
    progress(score());
    const banner=`<div class="my-top">${badge('Timer',`${'ABC'[level]}구역 · ${level+1}/3`)}<strong id="my-clock">${left()}초</strong></div>${meters(level+1)}`;
    if(market)return draw(banner+extraPanel(),act,'#ffdd84');
    draw(`${banner}
    ${info('불이 켜진 칸을 모두 끄세요.','누른 칸과 상하좌우의 불이 반대로 바뀌어요. 꺼진 칸도 누를 수 있어요.')}
    <div class="my-lights">${pattern.map((x,i)=>btn('l'+i,ic('Lightbulb',30),'my-bulb '+(x?'my-lit ':'')+(used&&moves[0]===i?'my-tip':''),`aria-label="${i+1}번 ${x?'켜짐':'꺼짐'}"`)).join('')}</div>
    <div class="my-row">${btn('reset',ic('RotateCcw',16)+' 이 구역 초기화','my-pick')}${btn('help','다음 칸 힌트 (−3점)','my-pick',used?'disabled':'')}</div>
    ${extraPanel()}<p class="my-small">${split?'구역별 제한 시간이 지나면 다음 구역으로 넘어가요.':'A·B 구역을 통과할 때마다 15초가 충전됩니다.'}</p>`,act,'#ffdd84');
  }
  function act(k){
    if(!left())return advance(false);
    if(!split&&trade(k))return;
    if(k==='reset')return reset();
    if(k==='help'){used=true;hint++;return render()}
    const n=Number(k.slice(1));flip(n);sound('tap');used=false;
    moves=moves.includes(n)?moves.filter(i=>i!==n):[n,...moves];
    if(!pattern.some(Boolean))return advance(true);
    render();
  }
  if(split)budget();else begin();
}
