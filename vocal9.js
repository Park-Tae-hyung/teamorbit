import {songFor} from './tracks9.js?v=9'

// Leave the official player in one browsing context. A cross-origin frame
// cannot tell us that it started, so only switch on an explicit choice.
let panel=null, armed=null, playing=null, timer=0
export function dropVoice(){
 clearTimeout(timer)
 const old=panel
 panel=null;armed=playing=null
 if(old){old.close();old.remove()}
}
export function takeVoice(id, fallback){
 if(!armed||armed.id!==id||!panel)return false
 playing=armed
 armed=null
 timer=setTimeout(fallback,(playing.song.length+1)*1000)
 return true
}
export function voiceOn(){return !!playing}
export function cancelOffer(){
 if(!armed&&!playing)dropVoice()
}
export function offer(g,start,anchor,unmute,stopPreview,teacher=false){
 if(!g||!start||!anchor)return
 const song=songFor(g.id)
 if(!song)return
 const b=document.createElement('button')
 b.type='button';b.className='v9choice'
 b.innerHTML='<span class="v9note" aria-hidden="true">♫</span><span>Suno 보컬 <small>'+song.title+'</small></span><b aria-hidden="true">›</b>'
 b.setAttribute('aria-label','Suno 보컬로 시작 · '+song.title)
 anchor.before(b)
 function update(){b.disabled=start.disabled}
 const watch=new MutationObserver(update)
 watch.observe(start,{attributes:true,attributeFilter:['disabled']});update()
 b.onclick=()=>{
  if(start.disabled||!start.isConnected||panel)return
  stopPreview()
  const d=panel=document.createElement('dialog')
  const help=teacher?'전광판에만 이 음악이 나와요. 학생들은 각자 소리를 선택할 수 있어요.':
    [501,502,503,504].includes(g.id)?'마이크를 켜면 소리 간섭을 막기 위해 음악을 멈춰요. 보컬은 터치 모드에서 들어 보세요.':
    [124,402].includes(g.id)?'보컬곡은 판정선과 박자가 다를 수 있어요. 정확한 박자에 맞추려면 연주곡을 선택하세요.':
    '소리가 들리지 않으면 아래에서 연주곡을 선택하세요.'
  d.id='vocal9';d.setAttribute('aria-labelledby','v9title')
  d.innerHTML='<div class="v9top"><span>SUNO　/　'+song.genre+'</span><button aria-label="닫기" type="button">×</button></div>'+
   '<h2 id="v9title">'+song.title+'</h2><p>아래 <strong>▶ 재생</strong>을 누르고 음악이 들리면 시작하세요.</p>'+
   '<iframe title="Suno · '+song.title+'" referrerpolicy="no-referrer" allow="autoplay; encrypted-media" src="https://suno.com/embed/'+song.suno+'"></iframe>'+
   '<button class="v9go" type="button">보컬로 경기 시작</button><button class="v9alt" type="button">연주곡으로 바로 시작</button><small>'+help+' 음소거 후 소리를 다시 켜면 연주곡으로 전환돼요.</small>'
  document.body.append(d)
  d.oncancel=e=>{e.preventDefault();dropVoice()}
  d.querySelector('.v9top button').onclick=dropVoice
  function launch(vocal){
   if(panel!==d||!start.isConnected||start.disabled){dropVoice();return}
   if(vocal){
    armed={id:g.id,song}
    d.classList.add('v9off');d.close();d.inert=true;d.setAttribute('aria-hidden','true')
   }else dropVoice()
   unmute()
   try{start.click()}finally{if(armed)dropVoice()}
  }
  d.querySelector('.v9go').onclick=()=>launch(true)
  d.querySelector('.v9alt').onclick=()=>launch(false)
  d.showModal()
 }
}
// The chooser may already be playing before a round has a music session.
document.addEventListener('visibilitychange',()=>{if(document.hidden)dropVoice()})
window.addEventListener('pagehide',dropVoice)
