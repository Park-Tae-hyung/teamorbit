// Original stereo arrangements. The chart clock starts at the game gesture,
// so decoding late does not push notes away from the on-screen beat.
const sets={
 cheer:[124,402,503,523,91],
 summer:[501,502,504,524,531,532,84],
 dance:[401,511,521,522,110,109],
 groove:[525,126,120,100,90,514],
 rock:[513,85,108,88,45,112],
 rush:[113,83,533,74,71,512],
 arena:[75,403,534]
}
export function trackFor(id){
 return Object.keys(sets).find(k=>sets[k].includes(+id))||'dance'
}
export const titles={dance:'Laser Crush',cheer:'Raise It Up',arena:'Afterburn',summer:'Coconut Sky',victory:'Gold Rush',results:'Next Stage',rock:'Stadium Lights',groove:'Neon Funk',rush:'Supernova'}
export function createMusic({getContext,muted}){
 const buffers=new Map()
 const file=name=>new URL(name+'8.mp3',import.meta.url).href
 let current,quiet=false
 function load(ac,name){
  if(!buffers.has(name)){
   const task=fetch(file(name)).then(r=>{
    if(!r.ok)throw new Error('track '+r.status)
    return r.arrayBuffer()
   }).then(b=>ac.decodeAudioData(b)).catch(err=>{buffers.delete(name);throw err})
   buffers.set(name,task)
   // Limit decoded stereo audio memory on lower-end phones.
   if(buffers.size>3)buffers.delete(buffers.keys().next().value)
  }
  return buffers.get(name)
 }
 function preload(name){
  const ac=getContext()
  if(ac)load(ac,name).catch(()=>{})
 }
 const level=c=>muted()||quiet||document.hidden?0:c.volume
 function fade(c,to,sec){
  if(c.media){c.media.volume=to;c.media.muted=!to}
  if(!c.gain)return
  const param=c.gain.gain,t=c.ac.currentTime
  param.cancelScheduledValues(t);param.setValueAtTime(param.value,t)
  param.linearRampToValueAtTime(to,t+sec)
 }
 function retire(c){
  if(!c)return
  fade(c,0,.075)
  if(c.node){try{c.node.stop(c.ac.currentTime+.09)}catch{}}
  c.media?.pause()
 }
 function stop(){retire(current);current=null;quiet=false}
 function clock(c){return Math.max(0,(performance.now()-c.anchor)/1000)}
 function cue(c){
  if(c!==current||!c.buffer)return
  const {ac,buffer,loop}=c
  const seconds=clock(c)
  if(!loop&&seconds>buffer.duration)return
  const src=ac.createBufferSource(),gain=ac.createGain()
  src.buffer=buffer;src.loop=loop
  gain.gain.value=0;src.connect(gain);gain.connect(ac.destination)
  src.onended=()=>{src.disconnect();gain.disconnect()}
  c.node=src;c.gain=gain;c.start=ac.currentTime-seconds
  src.start(0,seconds%buffer.duration)
  fade(c,level(c),.045)
 }
 async function start(c){
  if(c.loading||c.node||c.media||muted())return
  c.loading=true
  try{
   c.ac=getContext()
   if(!c.ac)throw new Error('no context')
   c.buffer=await load(c.ac,c.name)
   cue(c)
  }catch{
   if(c!==current)return
   const m=c.media=new Audio(file(c.name))
   m.loop=c.loop;m.muted=!level(c);m.volume=level(c)
   m.onloadedmetadata=()=>{if(c===current&&m.duration)m.currentTime=clock(c)%m.duration}
   m.play().catch(()=>{})
  }finally{c.loading=false}
 }
 function play(name,volume,loop=true){
  stop()
  current={name,volume,loop,anchor:performance.now()}
  start(current)
 }
 function sync(){
  if(!current)return
  fade(current,level(current),.06)
  if(!muted()){
   getContext()
   if(current.media?.paused&&!current.media.ended)current.media.play().catch(()=>{})
   start(current)
  }
 }
 document.addEventListener('visibilitychange',sync)
 function downbeat(){
  const c=current
  if(!c)return
  c.anchor=performance.now()
  if(c.node){retire(c);cue(c)}
  if(c.media)c.media.currentTime=0
 }
 function songTime(){
  const c=current
  if(!c||quiet||muted())return null
  if(c.media&&!c.media.paused)return c.media.currentTime
  return c.node&&c.ac.state==='running'?c.ac.currentTime-c.start:null
 }
 let noise
 function fx(kind='tap',power=1){
  if(quiet||muted()||document.hidden)return
  const ac=getContext()
  if(!ac?.createBuffer)return
  if(!noise){
   noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*1.6),ac.sampleRate)
   const x=noise.getChannelData(0)
   for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1
  }
  const boom=kind==='boom',win=kind==='win',miss=kind==='lose',hit=kind==='hit'
  const duration=boom?1.22:win?.28:hit?.13:.073
  for(let j=0;j<(win?3:boom?2:1);j++){
   const src=ac.createBufferSource(),gain=ac.createGain(),f=ac.createBiquadFilter()
   const t=ac.currentTime+j*(boom?.035:.06)
   src.buffer=noise;f.type=boom?'lowpass':'bandpass';f.Q.value=boom?.7:win?6:2.1
   f.frequency.setValueAtTime(boom?(j?2600:260):miss?460:win?900+j*500:hit?2000:1320,t)
   f.frequency.exponentialRampToValueAtTime(boom?(j?230:54):miss?130:win?1750+j*600:hit?3430:620,t+duration)
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime((boom?(j?.12:.75):hit||win?.14:.075)*power,t+.004)
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
   src.connect(f);f.connect(gain);gain.connect(ac.destination)
   src.start(t,Math.random()*.22,duration)
  }
 }
 return {stop,sync,songTime,downbeat,fx,
  listen:name=>play(name,.4),
  listening(on){quiet=!!on;sync()},
  prepare:g=>preload(trackFor(g.id)),
  game:g=>play(trackFor(g.id),.32),
  arena(round,id){
   play(['arena','rock','rush','dance'][(round-1)%4]||'arena',.45)
   preload('results')
  },
  results(){play('results',.43,false);preload('victory')},
  victory(){play('victory',.49,false)},
  boom:p=>fx('boom',Math.min(1,p||.8))
 }
}
