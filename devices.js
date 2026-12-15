import {motionSession} from './motion.js'
import {icon} from './assets/icons.js'
const $=s=>document.querySelector(s)
export const devices={}
function register(ids,mode,text){
 for(const id of ids)devices[id]={mode,text,label:({tilt:'기울기',shake:'흔들기',both:'기울기 · 흔들기',gps:'GPS',camera:'카메라',mic:'마이크'})[mode],motion:['tilt','shake','both'].includes(mode)}
}
register([126],'tilt','휴대폰을 살짝 기울여 공을 굴리고, 반대 방향으로 기울여 속도를 늦춰요.')
register([113,83],'tilt','좌우로 기울여 차선을 바꿔요. 처음 각도로 돌아오면 가운데로 이동해요.')
register([84,90,100,108,110],'tilt','좌우로 방향을, 앞뒤로 힘을 조절한 뒤 화면 버튼을 눌러요.')
register([45],'tilt','기울여 코스를 바꾸거나 방향과 힘을 정해요. 발사는 버튼을 눌러요.')
register([120],'both','기울여 방향과 힘을 정하고, 스톤이 움직일 때 가볍게 흔들어 얼음을 쓸어요.')
register([85],'shake','발판에 닿을 때 한 번 가볍게 흔들면 점프해요.')
register([88,112],'both','기울여 코스·방향·힘을 바꿔요. 허들 점프와 컬링의 쓸기는 가볍게 흔들어요.')
register([40,44],'shake','주사위를 던질 때 휴대폰을 가볍게 한 번 흔들어요.')
register([52],'shake','기억할 내용을 다 봤다면 가볍게 흔들어 가려요.')
register([71],'tilt','좌우로 기울여 우주선을 움직여요.')
register([123],'shake','미션의 길을 연결한 다음 가볍게 흔들어 도미노를 넘겨요.')
register([75],'tilt','상하좌우로 기울여 비행선을 정렬한 뒤 화면을 눌러 통과해요.')
register([91],'shake','주황 마름모가 보이면 한 번 가볍게 흔들어요.')
register([53,62,70,97],'tilt','이동할 방향으로 기울이고 가운데로 돌아와요. 다음 칸으로 갈 때 다시 기울여요.')
register([92,125],'tilt','상하좌우로 기울여 탐색할 칸으로 옮긴 뒤 선택을 눌러요.')
register([104],'tilt','찾은 로봇 쪽으로 기울여 이동한 뒤 선택을 눌러요.')
register([115],'shake','가볍게 흔들어 다음 무전 기록으로 넘어가요.')
register([78],'shake','가볍게 한 번 흔들어 룰렛을 돌려요.')
register([74],'tilt','좌우로 기울여 궤도를 이동해요. 수평으로 돌아온 뒤 다시 기울여요.')
register([109],'tilt','왼쪽은 D, 오른쪽은 K예요. 입력한 다음 가운데로 돌아와요.')
register([114],'tilt','왼쪽 D, 아래 F, 위 J, 오른쪽 K예요. 박자에 맞춰 기울였다가 가운데로 돌아와요.')
register([124],'tilt','화살표 방향으로 기울였다가 가운데로 돌아와요.')
export const extra={}
for(const id of [61,67,92,125])extra[id]=['MapPinned','GPS','안전한 야외에서 위치 사용을 선택하면 이동 거리를 측정해요. 멈춘 상태에서 화면을 확인하세요. 실내 진행도 가능해요.']
for(const id of [42,48,106])extra[id]=['Camera','카메라','게임에서 촬영을 선택하면 카메라를 사용해요. 동의한 사람만 촬영하세요. 촬영 없이도 완성할 수 있어요.']
extra[119]=['Mic','마이크','게임 중 박수 측정을 선택하면 소리 크기를 감지해요. 투표로도 진행할 수 있어요.']
export const deviceLabel=id=>[devices[id]?.label,extra[id]?.[1]].filter(Boolean).join(' · ')
export const phone=motionSession(s=>{
 const el=$('dialog[open] #gyro'), button=$('[data-act="sensors"]')
 if(button&&button.getAttribute('aria-pressed')!==String(s.connected))button.setAttribute('aria-pressed',s.connected)
 if(!el){if(s.msg&&!$('dialog[open]')&&s.desc)window.dispatchEvent(new CustomEvent('orbitNotice',{detail:s.desc}));return}
 const status=$('#gyroStatus'), toggle=$('#gyroToggle')
 let txt=s.connected?'동작 끄기':s.requested?'연결 취소':'동작 켜기'
 if(toggle.textContent!==txt)toggle.textContent=txt
 if(s.desc)status.textContent=s.desc
 else if(!s.connected&&!s.requested)status.textContent='터치로도 진행할 수 있어요.'
 const live=$('#gyroLive')
 if(live.hidden===s.connected)live.hidden=!s.connected
 if(s.connected){
   $('#gyroDot').style.transform='translate('+s.x*20+'px,'+s.y*20+'px)'
   const canZero=s.hasTilt&&el.dataset.mode!=='shake'
   $('#gyroZero').hidden=!canZero
   $('#gyroLevel').hidden=!canZero
   const msg=[canZero?'기울기 감지':'',el.dataset.mode==='tilt'?'':s.hasMotion?'흔들기 '+s.count+'회':'흔들기 대기 중'].filter(Boolean).join(' · ')
   if($('#gyroCount').textContent!==msg)$('#gyroCount').textContent=msg
 }
})
export function phoneInfo(id){
 const d=devices[id],other=extra[id]
 return (d?'<div id="gyro" class="deviceInfo" data-mode="'+d.mode+'"><div class="deviceTop">'+icon('Smartphone',19)+'<b>'+d.label+'</b><button id="gyroToggle" data-act="connect">동작 켜기</button></div><p>'+d.text+'</p><div id="gyroLive" hidden><span id="gyroLevel"><i id="gyroDot"></i></span><span id="gyroCount"></span><button id="gyroZero" data-act="zero">각도 맞춤</button></div><small id="gyroStatus" role="status">터치로도 진행할 수 있어요.</small></div>':'')+(other?'<div class="deviceInfo"><div class="deviceTop">'+icon(other[0],19)+'<b>'+other[1]+' 선택 사용</b></div><p>'+other[2]+'</p></div>':'')
}

