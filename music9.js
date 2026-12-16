import {trackFor} from './tracks9.js?v=9'
import {dropVoice,takeVoice,voiceOn,cancelOffer} from './vocal9.js?v=10'
// Original stereo arrangements. The chart clock starts at the game gesture,
// so decoding late does not push notes away from the on-screen beat.
export function createMusic({getContext,muted}){
 const buffers=new Map()
 const file=name=>new URL(name+(name.startsWith('mix9')?'.mp3':'8.mp3'),import.meta.url).href
 let current,quiet=false,away=false
 const effects=new Set()
 const silent=()=>quiet||muted()||document.hidden||away
 const ready=c=>c===current&&!silent()&&!voiceOn()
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
  if(silent())return
  const ac=getContext()
  if(ac)load(ac,name).catch(()=>{})
 }
 const level=c=>ready(c)?c.volume:0
 function fade(c,to,sec){
  if(c.media){c.media.volume=to;c.media.muted=!to}
  if(!c.gain)return
  const param=c.gain.gain,t=c.ac.currentTime
  param.cancelScheduledValues(t);param.setValueAtTime(param.value,t)
  param.linearRampToValueAtTime(to,t+sec)
 }
 function retire(c,immediate=false){
  if(!c)return
  fade(c,0,immediate?0:.075)
  if(c.node){
   if(immediate)c.gain.disconnect()
   try{c.node.stop(immediate?0:c.ac.currentTime+.09)}catch{}
   c.node=c.gain=null
  }
  c.media?.pause()
 }
 function stopEffects(){
  for(const src of effects){src.disconnect();try{src.stop()}catch{}}
  effects.clear()
 }
 function stop(){dropVoice();stopEffects();retire(current,true);current=null;quiet=false}
 function clock(c){return Math.max(0,(performance.now()-c.anchor)/1000)}
 function cue(c){
  if(!ready(c)||!c.buffer)return
  const {ac,buffer,loop}=c
  const seconds=clock(c)
  if(!loop&&seconds>=buffer.duration)return
  const src=ac.createBufferSource(),gain=ac.createGain()
  src.buffer=buffer;src.loop=loop
  gain.gain.value=0;src.connect(gain);gain.connect(ac.destination)
  src.onended=()=>{src.disconnect();gain.disconnect()}
  c.node=src;c.gain=gain;c.start=ac.currentTime-seconds
  src.start(0,seconds%buffer.duration)
  fade(c,level(c),.045)
 }
 function alignMedia(c){
  const m=c.media
  if(!ready(c)){m.pause();return false}
  if(Number.isFinite(m.duration)&&m.duration>0){
   const elapsed=clock(c)
   if(!c.loop&&elapsed>=m.duration){m.pause();return false}
   m.currentTime=elapsed%m.duration
  }
  return true
 }
 async function start(c){
  if(c.loading||c.node||c.media||!ready(c))return
  c.loading=true
  try{
   c.ac=getContext()
   if(!c.ac)throw new Error('no context')
   c.buffer??=await load(c.ac,c.name)
   cue(c)
  }catch{
   if(!ready(c))return
   const m=c.media=new Audio(file(c.name))
   m.loop=c.loop;m.muted=!level(c);m.volume=level(c)
   m.onloadedmetadata=()=>alignMedia(c)
   m.play().catch(()=>{})
  }finally{c.loading=false}
 }
 function play(name,volume,loop=true,id=null){
  const vocal=id!=null&&takeVoice(id,()=>{dropVoice();sync()})
  retire(current);quiet=false
  current={name,volume,loop,anchor:performance.now()}
  if(!vocal){dropVoice();start(current)}

 }
 function sync(){
  // Release audio resources during microphone input and backgrounding.
  // Retain the round clock so that unmuting stays aligned with play.
  if(silent()){
   if(voiceOn())dropVoice()
   stopEffects();retire(current,true)
   return
  }
  if(!current||voiceOn())return
  fade(current,level(current),.06)
  if(current.node)getContext()
  else if(current.media?.paused&&alignMedia(current))current.media.play().catch(()=>{})
  else start(current)
 }
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('pagehide',()=>{away=true;sync()})
 window.addEventListener('pageshow',()=>{if(away){away=false;sync()}})
 function downbeat(){
  const c=current
  if(!c)return
  c.anchor=performance.now()
  if(c.node){retire(c);cue(c)}
  if(c.media)c.media.currentTime=0
 }
 function songTime(){
  const c=current
  if(!c||!ready(c))return null
  if(c.media&&!c.media.paused)return c.media.currentTime
  return c.node&&c.ac.state==='running'?c.ac.currentTime-c.start:null
 }
 let noise
 function fx(kind='tap',power=1){
  if(silent())return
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
   effects.add(src)
   src.onended=()=>{effects.delete(src);src.disconnect();f.disconnect();gain.disconnect()}
   src.start(t,Math.random()*.22,duration)
  }
 }
 return {stop,sync,cancelOffer,songTime,downbeat,fx,
  listen:name=>play(name,.4),
  listening(on){quiet=!!on;sync()},
  prepare:g=>preload(trackFor(g.id)),
  game:g=>play(trackFor(g.id),.32,true,g.id),
  arena(round,id){
   play(trackFor(id),.45,true,id)
   preload('results')
  },
  results(){play('results',.43,false);preload('victory')},
  victory(){play('victory',.49,false)},
  boom:p=>fx('boom',Math.min(1,p||.8))
 }
}
