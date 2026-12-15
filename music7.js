// TEAM ORBIT · original arrangements. All note times use the audio clock.
const families={
  sprint:[83,85,109,113,118,238,239,246,401],
  court:[45,84,88,90,100,108,110,112,120,126,241],
  neon:[38,42,44,78,82,102,114,119,124,221,222,237,242,250,263,402],
  pixel:[48,58,71,111,123,231,233,240,244,249],
  cosmos:[61,62,74,75,80,97,104,243,262,403],
  clues:[37,51,56,63,70,73,77,81,98,101,103,115,204,267],
  expedition:[53,60,64,67,79,92,96,105,125,301,302,303],
  tension:[39,41,46,65,76,89,107,121,201,202,203,268],
  studio:[50,55,57,59,66,68,69,87,93,94,95,106,122,264],
  puzzle:[40,43,47,49,52,54,72,86,91,99,116,117,230,232,234,235,236,245,247,248,260,261,265,266]
}
// Tempo, scale, harmony in scale degrees, lead, kick/snare/groove (sixteenths),
// and two short motifs. Negative degrees extend below the tonic.
const styles={
  sprint:[154,1,[0,0,5,6,0,2,3,6],'laser',[0,6,10],[4,12],[0,3,6,8,10,13,15],[0,4,7,6,4,2,4,6],[7,6,4,2,0,4,6,4]],
  court:[128,0,[0,5,3,4,0,2,3,4],'brass',[0,3,8,10],[4,12],[0,3,6,7,10,14],[0,2,4,4,7,5,4,2],[4,7,6,4,2,0,-1,0]],
  neon:[122,0,[5,3,0,4,5,3,0,1],'prism',[0,4,8,12],[4,12],[0,3,6,10,11,14],[4,5,7,9,7,5,4,2],[2,4,7,6,4,2,4,0]],
  pixel:[140,0,[0,3,5,4,2,5,3,4],'chip',[0,4,10],[4,12],[0,2,4,6,8,11,14],[4,2,0,4,7,4,7,9],[7,6,5,4,2,0,2,4]],
  cosmos:[112,1,[0,5,2,6,3,5,0,6],'glass',[0,7,10],[8],[0,4,7,11],[4,7,8,11,9,7,6,4],[4,2,4,7,6,4,2,0]],
  clues:[98,1,[0,0,3,4,0,2,5,4],'reed',[0,6,11],[8],[0,3,7,10,14],[0,1,2,-1,0,4,3,2],[2,4,5,4,2,1,-1,0]],
  expedition:[112,0,[0,4,5,3,1,5,3,4],'harp',[0,7,8,14],[4,12],[0,2,5,8,10,13],[2,4,7,9,7,5,4,2],[4,2,0,2,4,7,6,4]],
  tension:[134,1,[0,5,4,0,3,5,6,4],'reed',[0,4,8,12],[4,12],[0,3,6,8,11,14],[0,0,4,2,1,0,2,4],[4,4,7,6,4,3,2,1]],
  studio:[86,0,[3,2,1,0,3,4,2,5],'keys',[0,7,10],[4,12],[0,3,6,10,14],[2,4,6,7,4,2,4,0],[0,4,7,5,4,2,0,-1]],
  puzzle:[108,0,[0,3,4,5,0,2,3,4],'keys',[0,6,10],[4,12],[0,4,6,10,12],[0,2,4,2,5,4,2,0],[4,2,0,2,4,7,4,2]],
  arena:[146,1,[0,5,2,6,0,5,3,6],'laser',[0,4,8,12],[4,12],[0,3,4,6,8,11,14],[0,4,7,6,4,7,9,7],[7,6,4,2,4,7,6,4]],
  victory:[128,0,[0,4,5,3,0,3,4,0],'brass',[0,4,7,8,12],[4,12],[0,3,6,8,11,14],[0,2,4,7,4,7,9,11],[7,6,4,2,4,2,0,2]],
  results:[124,0,[0,3,4,0],'prism',[0,6,8,10],[4,12],[0,4,6,8,11,14],[0,4,2,4,7,6,4,7],[2,4,7,9,7,5,4,2]]
}
const spectra={
  low:[1,.53,.25,.14,.07,.03,.02],pad:[1,.31,.25,.14,.13,.05,.04],
  glass:[1,.16,.1,.16,0,0,.022],reed:[1,.08,.34,.01,.13,0,.03],prism:[1,.57,.13,.28,.08,.14,.02],
  harp:[1,.5,.25,.13,.09,.06,.02],laser:[1,.62,.43,.31,.26,.23,.13,.08,.05,.025],
  brass:[.7,1,.82,.53,.3,.17,.08,.05],keys:[1,.15,.21,.04,.014,.01],
  chip:[1,0,.33,0,.2,0,.14,0,.11,0,.09]
}
function arrange(kind,id,round=1){
  const style=kind==='game'?Object.keys(families).find(key=>families[key].includes(id))||'puzzle':kind
  const seed=((id+3)*7919+round*1667)>>>0
  const [tempo,minor,chords,lead,kicks,snares,groove,a,b]=styles[style]
  // The stars in Aurora Beat cross the line at 3.37s, then every 740ms.
  const bpm=id===402&&kind==='game'?60000/370:kind==='victory'||kind==='results'?tempo:tempo+(seed%11)-5
  const bars=kind==='victory'?8:kind==='results'?4:Infinity
  const base=kind==='victory'?38:36+[0,2,4,5,7,9,10][seed%7]
  const step=15/bpm
  const scale=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
  const freq=(deg,oct=0)=>440*2**((base+scale[(deg%7+7)%7]+12*(oct+Math.floor(deg/7))-69)/12)
  return {kind,id,style,bars,seed,step,freq,chords,lead,kicks,snares,groove,a,b}
}

// Suppress the backing bus during a game’s own performance, listening puzzle or mic test.
function ownAudio(id){
  switch(id){
    case 40:case 86:case 99:case 261:
      // Cue starts only at Play Notes. Keep silence while the player recalls it.
      return !!document.querySelector('#game .boNotes .sounded')&&!!document.querySelector('#game [data-do="listen"]')
    case 42:return !!document.querySelector('#game .cr-playing,#game .cr-debut')
    case 93:return !!document.querySelector('#game .cr-air')
    case 119:return !!document.querySelector('#game .cr-verse,#game .cr-clap')
    case 124:return !!document.querySelector('#game .pt-steps')&&!document.querySelector('#game .pt-go,#game [data-pt="back"]')
    case 114:return !!document.querySelector('#game .pt-scope,#game .pt-pulses')||
      !!document.querySelector('#game .pt-sequence')&&!document.querySelector('#game .pt-go')
    default:return false
  }
}

function instrumentBank(ac){
  const waves={}
  for(const [name,parts] of Object.entries(spectra)){
    const imag=Float32Array.of(0,...parts)
    waves[name]=ac.createPeriodicWave(new Float32Array(imag.length),imag)
  }
  const noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*1.6),ac.sampleRate)
  const samples=noise.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  return {waves,noise}
}
function bus(ac,bank,song){
  const link=(node,target)=>{node.connect(target);return node}
  const level=(v,target)=>{const n=link(ac.createGain(),target);n.gain.value=v;return n}
  const out=level(0,ac.destination)
  const mix=level(1,out),music=level(1,mix)
  const bpmDelay=link(ac.createDelay(1),level(.17,music))
  bpmDelay.delayTime.value=song.step*3
  const stereo=(pan,target)=>{if(!pan||!ac.createStereoPanner)return target
    const node=link(ac.createStereoPanner(),target);node.pan.value=pan;return node}
  const left=stereo(-.5,music),right=stereo(.5,music),solo=level(1,music)
  solo.connect(bpmDelay)
  let quiet=false
  const main=song.kind==='game'?(song.id===113?.47:.415):song.kind==='arena'?.63:.69
  out.gain.linearRampToValueAtTime(main,ac.currentTime+.08)
  function duck(on){
    if(on===quiet)return
    quiet=on
    music.gain.setTargetAtTime(on?0:1,ac.currentTime,on?.014:.13)
  }
  function dispose(){
    const now=ac.currentTime
    out.gain.cancelScheduledValues(now)
    out.gain.setTargetAtTime(0,now,.011)
    if(ac.state!=='running'||document.hidden)out.disconnect()
    else setTimeout(()=>out.disconnect(),80)
  }
  function envelope(time,volume,attack,hold,decay,target){
    const g=level(0,target),p=g.gain
    p.setValueAtTime(0,time)
    p.linearRampToValueAtTime(volume,time+attack)
    p.exponentialRampToValueAtTime(volume*.68,time+attack+hold)
    p.exponentialRampToValueAtTime(.00001,time+attack+hold+decay)
    return g
  }
  function tone(time,frequency,duration,vol,wave,target=music,bend=0){
    const sustained=wave==='brass'||wave==='pad'||wave==='laser'
    const attack=wave==='pad'?.09:wave==='brass'?.024:wave==='sine'?.003:.008
    const hold=sustained?duration*.66:wave==='low'?duration*.46:.016
    const decay=Math.max(.048,duration-hold)
    const o=link(ac.createOscillator(),envelope(time,vol,attack,hold,decay,target))
    if(bank.waves[wave])o.setPeriodicWave(bank.waves[wave]);else o.type=wave
    o.frequency.setValueAtTime(frequency,time)
    if(bend)o.frequency.exponentialRampToValueAtTime(bend,time+duration*.54)
    o.start(time);o.stop(time+attack+hold+decay+.01)
  }
  function burst(time,dur,amp,hz,mode,target=music,attack=.002,bend=0){
    const filter=link(ac.createBiquadFilter(),envelope(time,amp,attack,.005,dur,target))
    filter.type=mode;filter.frequency.setValueAtTime(hz,time);filter.Q.value=.6
    if(bend)filter.frequency.exponentialRampToValueAtTime(bend,time+attack)
    const source=link(ac.createBufferSource(),filter)
    source.buffer=bank.noise
    source.start(time,Math.random()*.15);source.stop(time+dur+attack+.02)
  }
  function kick(t,v){
    tone(t,134,.239,v*.38,'sine',music,46)
    burst(t,.042,.05*v,1700,'lowpass')
  }
  function snare(t,v){
    tone(t,204,.154,.125*v,'sine',music,125)
    burst(t,.205,.23*v,1150,'highpass')
    burst(t+.022,.115,.125*v,3000,'bandpass',left)
  }
  function boom(v){
    const t=ac.currentTime+.012
    const dest=stereo(Math.random()*1.3-.65,mix)
    tone(t,118,.56,.45*v,'sine',dest,33)
    burst(t,.61,.91*v,640,'lowpass',dest)
    burst(t,.24,.59*v,2600,'bandpass',dest)
    burst(t+.08,1.25,.5*v,490,'lowpass',dest,.053)
    for(let i=0;i<10;i++)burst(t+.069+Math.random()*.61,.084,(.07+.1*Math.random())*v,1800+Math.random()*5300,'bandpass',dest)
  }

  function schedule(t,index){
    const {style,kind,seed,step,bars,freq,chords,lead,kicks,snares,groove,a,b}=song
    const bar=Math.floor(index/16),n=index%16
    const arena=kind==='arena',medal=Number.isFinite(bars)
    const swift=style==='sprint'||style==='neon'||arena
    const mellow=style==='studio'||style==='cosmos'||style==='clues'
    const lift=bar%16>=8
    const build=!medal&&bar%16===7
    const drop=!medal&&bar%16===15
    const last=bar===bars-1
    const chord=chords[(bar+(kind==='game'?(seed%4)*2:0))%chords.length]
    const bass=chord>4?chord-7:chord
    const pulse=mellow?.57:1
    const beat=n%4===0
    const swing=(style==='court'||style==='studio'||style==='expedition')&&n%2===1
    if(swing)t+=step*.19
    if(drop&&n>=10)return
    // Crash and chord on the final downbeat; keep the last bar open for applause.
    if(last){
      if(n===0){
        kick(t,1)
        burst(t,.96,.19,5100,'highpass')
        tone(t,freq(0),step*15,.26,'low')
        for(const d of [0,2,4,7])tone(t,freq(d,1),step*14,.11,'brass',d%2?right:left)
        tone(t,freq(7,2),step*13,.14,'brass',solo)
      }
      if(n<9&&n%2===0)tone(t,freq([0,2,4,7,9][n/2],2),.64,.097,'glass',solo)
      return
    }
    if(kicks.includes(n))kick(t,pulse)
    if(snares.includes(n))snare(t,pulse*(style==='puzzle'?.61:1))
    else if((build||medal&&bar===bars-2)&&n>=8&&(n%2===0||n>=12))
      snare(t,.2+.65*(n-8)/8)
    else if(bar%4===3&&n===14)snare(t,.52*pulse)
    const open=n%4===2
    if(open||!mellow&&(beat||lift&&(n+bar)%3===0))
      burst(t,open?.155:.086,(open?.1:.058)*pulse,7100,'highpass',n<8?right:left)
    if(n===0&&(bar%8===0||medal))burst(t,.72,.115*pulse,5800,'highpass',right)
    if(n===8&&(build||medal&&bar===bars-2))
      burst(t,.11,.15,750,'bandpass',music,step*7.8,7100)

    // Walking bass, clipped offbeat chords, the wider second eight, then a break.
    const bassPattern=swift?[0,2,6,7,10,14]:mellow?[0,7,10]:[0,3,6,8,11,14]
    if(bassPattern.includes(n)){
      const passing=n===14&&bar%2===1
      const shift=passing?4:n===7||n===11?7:0
      tone(t,freq(bass+shift),step*(mellow?4.8:swift?1.6:2.15),beat?.17:.22,'low')
    }
    if(!n){
      for(const offset of [0,2,4]){
        const d=chord+offset
        const voice=d<3?d+7:d
        tone(t,freq(voice,1),step*(mellow||medal?15:9),medal?.09:.055,medal?'brass':'pad',offset===2?left:right)
      }
    }
    if((swift||lift||style==='studio')&&(n===2||n===10||lift&&n===14)){
      for(const offset of [2,4,7]){
        tone(t,freq(chord+offset,1),step*1.85,arena?.057:.042,'prism',offset===4?right:left)
      }
    }
    if(arena&&lift&&!beat&&n%2===0){
      const arpeggio=[0,4,7,9,11,9,7,4]
      tone(t,freq(chord+arpeggio[n/2],1),.26,.063,'harp',n<8?left:right)
    }
    if(medal){
      // Eight-bar brass chorus. Degrees are relative to the key, not to the bass.
      const phrase=kind==='results'?[
        [0,2,4,7,4],[5,3,2,3,5],[4,4,6,8,11]
      ]:[
        [0,2,4,7,9],[8,6,4,4,6],[7,5,7,9,7],[5,3,2,3,5],
        [7,4,7,9,11],[10,9,7,5,3],[4,4,6,8,11]
      ]
      const j=[0,3,6,8,12].indexOf(n)
      if(j>=0){
        const deg=phrase[bar][j]
        const len=step*[2.5,2.4,1.9,3.9,3.3][j]
        tone(t,freq(deg,2),len,.132,lead,solo)
        tone(t+.008,freq(deg,1)*1.004,len,.11,'brass',left)
      }
      return
    }
    const j=groove.indexOf(n)
    if(j<0||build&&n>7)return
    const motif=(bar+Math.floor(bar/4))%2?a:b
    const variant=kind==='game'?seed%3:0
    const degree=motif[(j+variant+(lift?2:0))%8]
    // Keep the melody around middle C through the next octave and a half.
    let d=chord+degree
    if(d>10)d-=7
    if(j===0)d=bar%2===0?chord+4:chord
    const gap=(groove[j+1]??16)-n
    const length=step*(lead==='laser'||lead==='chip'?gap*.9:Math.max(gap*1.2,3))
    const amp=arena?.129:mellow?.086:.105
    tone(t,freq(d,2),length,amp*(j%2?.78:1),lead,solo)
    if(arena||style==='sprint'&&lift)
      tone(t+.007,freq(d,2)*.995,length,.052,'prism',left)
    if(lift&&(j===0||j===3))tone(t,freq(d,1),length,.075,'pad',right)
  }
  return {schedule,duck,dispose,boom}
}

export function createMusic({getContext,muted}){
  let current=null,ac,bank,graph,timer,epoch,cursor,nextBurst=0
  function silence(){
    clearInterval(timer)
    timer=null
    if(graph)try{graph.dispose()}catch{}
    graph=null
  }
  function stop(){
    silence()
    current=null
    document.removeEventListener('visibilitychange',sync)
    window.removeEventListener('pagehide',silence)
    window.removeEventListener('pageshow',sync)
  }
  function tick(){
    if(!current||!graph||muted()||document.hidden||ac.state==='closed'){silence();return}
    if(ac.state!=='running')return
    const now=ac.currentTime,{step,bars,kind,id}=current
    if(kind==='game')graph.duck(ownAudio(id))
    // Never fire a backlog on return from a slow frame or browser suspension.
    cursor=Math.max(cursor,Math.ceil((now-epoch-.009)/step))
    while(epoch+cursor*step<now+.18&&cursor<bars*16){
      graph.schedule(epoch+cursor*step,cursor)
      cursor++
    }
    if(now>=epoch+bars*16*step+.1)stop()
  }
  function guardedTick(){try{tick()}catch{silence()}}
  function sync(){
    if(!current||muted()||document.hidden){silence();return}
    try{
      const ctx=getContext()
      if(!ctx||ctx.state==='closed'){silence();return}
      if(ctx!==ac){
        silence()
        ac=ctx;bank=null
      }
      if(ac.state!=='running')ac.resume()?.catch(()=>{})
      if(graph)return
      const elapsed=(performance.now()-current.started)/1000
      if(elapsed>=current.bars*16*current.step){stop();return}
      bank??=instrumentBank(ac)
      graph=bus(ac,bank,current)
      nextBurst=0
      epoch=ac.currentTime+.025-(elapsed>.18?elapsed:0)
      cursor=0
      guardedTick()
      if(graph)timer=setInterval(guardedTick,48)
    }catch{silence()}
  }
  function start(kind,id,round=1){
    if(kind==='arena'&&current?.kind===kind&&current.id===id&&current.round===round){sync();return}
    stop()
    current={...arrange(kind,id,round),round,started:performance.now()}
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('pagehide',silence)
    window.addEventListener('pageshow',sync)
    sync()
  }
  function boom(power=1){
    if(current?.kind!=='victory'||!graph||muted()||document.hidden||ac.state!=='running')return
    if(ac.currentTime<nextBurst)return
    nextBurst=ac.currentTime+.135
    try{graph.boom(Math.max(.25,Math.min(1.15,Number(power)||1)))}catch{}
  }
  return {
    game:g=>start('game',Number(g?.id)||0),
    arena:(round,gameId)=>start('arena',Number(gameId)||0,Number(round)||1),
    results:round=>start('results',0,Number(round)||1),
    victory:()=>start('victory',0),
    boom,stop,sync
  }
}
