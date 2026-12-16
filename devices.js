import {motionSession} from './motion.js?v=10'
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
register([71],'tilt','좌우로 기울여 우주선을 움직여요.')
register([75],'tilt','상하좌우로 기울여 비행선을 정렬한 뒤 화면을 눌러 통과해요.')
register([91],'shake','주황 마름모가 보이면 한 번 가볍게 흔들어요.')
register([74],'tilt','좌우로 기울여 궤도를 이동해요. 수평으로 돌아온 뒤 다시 기울여요.')
register([109],'tilt','왼쪽은 D, 오른쪽은 K예요. 입력한 다음 가운데로 돌아와요.')
register([124],'tilt','화살표 방향으로 기울였다가 가운데로 돌아와요.')
export const extra={}
register([512,524,525],'tilt','편한 각도로 잡고 동작을 켜세요. 천천히 기울여서 이동하고 필요할 때 각도를 다시 맞춰요.')
register([521,522,523],'shake','손에 단단히 쥐고 손목으로 가볍게 흔들어요. 화면을 눌러도 돼요.')
for(const id of [501,502,503,504])extra[id]=['Mic',id<503?'불기':'함성','게임 안에서 마이크나 터치를 선택하세요. 소리의 크기만 기기에서 측정하며 녹음하거나 전송하지 않아요. 주변이 시끄러울 때는 터치를 추천해요.']
export const deviceLabel=id=>[devices[id]?.label,extra[id]?.[1]].filter(Boolean).join(' · ')
export const phone=motionSession(s=>{
 const el=$('dialog[open] #gyro')||$('#liveRoom:not([hidden]) #gyro'), button=$('[data-act="sensors"]')
 if(button&&button.getAttribute('aria-pressed')!==String(s.connected))button.setAttribute('aria-pressed',s.connected)
 if(!el){if(s.msg&&!$('dialog[open]')&&s.desc)window.dispatchEvent(new CustomEvent('orbitNotice',{detail:s.desc}));return}
 const status=el.querySelector('#gyroStatus'), toggle=el.querySelector('#gyroToggle')
 let txt=s.connected?'동작 끄기':s.requested?'연결 취소':'동작 켜기'
 if(toggle.textContent!==txt)toggle.textContent=txt
 if(s.desc)status.textContent=s.desc
 else if(!s.connected&&!s.requested)status.textContent='터치로도 진행할 수 있어요.'
 const live=el.querySelector('#gyroLive')
 if(live.hidden===s.connected)live.hidden=!s.connected
 if(s.connected){
   el.querySelector('#gyroDot').style.transform='translate('+s.x*20+'px,'+s.y*20+'px)'
   const canZero=s.hasTilt&&el.dataset.mode!=='shake'
   el.querySelector('#gyroZero').hidden=!canZero
   el.querySelector('#gyroLevel').hidden=!canZero
   const msg=[canZero?'기울기 감지':'',el.dataset.mode==='tilt'?'':s.hasMotion?'흔들기 '+s.count+'회':'흔들기 대기 중'].filter(Boolean).join(' · ')
   if(el.querySelector('#gyroCount').textContent!==msg)el.querySelector('#gyroCount').textContent=msg
 }
})
export function phoneInfo(id){
 const d=devices[id],other=extra[id]
 return (d?'<div id="gyro" class="deviceInfo" data-mode="'+d.mode+'"><div class="deviceTop">'+icon('Smartphone',19)+'<b>'+d.label+'</b><button id="gyroToggle" data-act="connect">동작 켜기</button></div><p>'+d.text+'</p><div id="gyroLive" hidden><span id="gyroLevel"><i id="gyroDot"></i></span><span id="gyroCount"></span><button id="gyroZero" data-act="zero">각도 맞춤</button></div><small id="gyroStatus" role="status">터치로도 진행할 수 있어요.</small></div>':'')+(other?'<div class="deviceInfo"><div class="deviceTop">'+icon(other[0],19)+'<b>'+other[1]+' 선택 사용</b></div><p>'+other[2]+'</p></div>':'')
}

