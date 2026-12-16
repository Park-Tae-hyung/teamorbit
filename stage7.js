import {methods,tally,order} from './league.js?v=10'
import {fireworks} from './fireworks7.js?v=8'
import {cup} from './cup7.js?v=8'

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const digits=n=>String(n).padStart(2,'0')
const fmt=n=>Number(n.toFixed(1)).toLocaleString('ko-KR',{maximumFractionDigits:1})
const elapsed=ms=>digits(Math.floor(ms/60000))+':'+digits(Math.floor(ms/1000)%60)
const set=(el,t)=>{if(el.textContent!==t)el.textContent=t}
const rocket=`<svg class="r7Ship" viewBox="0 0 104 62" fill="none" aria-hidden="true">
 <path d="M28 28 0 19l14 11-12 10 28-5z" fill="currentColor" opacity=".55"/>
 <path d="M30 25 5 31l25 6z" fill="white"/>
 <path d="M57 24 28 4l14 1 39 20v12L42 57l-14 1 29-20" fill="currentColor" stroke="#e9faff" stroke-width="1.5"/>
 <path d="m23 18 36 1 40 12-40 12-36 1 10-13z" fill="#0c1941" stroke="currentColor" stroke-width="2.6"/>
 <path d="m41 26 20-5 40 10H46l-21-8z" fill="#f9fdff"/>
 <path d="m25 39 21-8h55L61 41l-20-5z" fill="currentColor"/>
 <path d="M53 31q1-12 26 0-25 12-26 0" fill="#092142"/><path d="m58 28 14 3-13 1z" fill="#bafffc"/>
 <path d="M29 26v10" stroke="#fffffc" stroke-width="4" stroke-linecap="round"/></svg>`

function sort(rows,field){
 // Keep every registered team on screen. Pending scores can rank during play,
 // but a team with no submission has no place on a closed round's podium.
 const eligible=r=>r.n>0||r.playing>0||(field==='total'&&r.submitted)
 rows=rows.filter(r=>r.count).sort((a,b)=>Number(eligible(b))-Number(eligible(a))||b[field]-a[field]||a.i-b.i)
 for(const row of rows)row.pos=eligible(row)?1+rows.filter(r=>eligible(r)&&r[field]>row[field]).length:0
 return rows
}

// Keep the same lanes on screen. Network messages change targets, the display
// clock samples them every second and the browser interpolates between samples.
export function race(el,{s,g,colors,esc,previews}){
 const started=s.startedAt||Date.now()
 const total=Object.keys(s.members).length
 const initial=tally(s).filter(r=>r.count)
 const ceiling=s.method==='sum'?Math.max(...initial.map(r=>r.count))*100:s.method==='avg'?100:initial.length
 el.innerHTML=`<div class="r7Banner">
   <div class="r7Meta"><strong><i></i> LIVE</strong> ${s.round} / ${s.plan.length}차전 <span>·</span> ${methods[s.method][0]}</div>
   <h1>${esc(g.title)}</h1>
   <div class="r7Timer"><span>경기 시간</span><b>00:00</b></div>
  </div>
  <div class="r7Sub">
   <div class="r7Switch" aria-label="순위 기준"><button data-metric="points" aria-pressed="true">이번 경기</button><button data-metric="total" aria-pressed="false">누적 순위</button></div>
   <div class="r7Pulse" role="status"></div>
  </div>
  <div class="r7Lanes" data-size="${initial.length<=3?'xl':initial.length<=6?'md':'sm'}"></div>
  <div class="r7Foot"><span class="r7Count"></span><span>1초 간격 잠정 순위 · 마감 시 제출 점수만 반영</span></div>`
 el.querySelector('.r7Banner').style.setProperty('--art','url("'+g.art+'")')
 const board=el.querySelector('.r7Lanes')
 const lanes=new Map(),timer=el.querySelector('.r7Timer b'),pulse=el.querySelector('.r7Pulse'),count=el.querySelector('.r7Count')
 let metric='points',previous='',raf=0,stopped=false
 for(const row of initial){
  const lane=document.createElement('div')
  lane.className='r7Lane';lane.dataset.team=row.i
  lane.style.setProperty('--team',colors[row.i])
  lane.innerHTML=`<div class="r7No"></div><div class="r7Name"><b>${esc(row.name)}</b><small></small></div>
   <div class="r7Track" aria-hidden="true"><div class="r7Path"><div class="r7Bar"></div>${rocket}</div><div class="r7Finish"></div></div>
   <div class="r7Value"><b>0</b><span>점</span><small></small></div><i class="r7Gain" aria-hidden="true"></i>`
  board.append(lane)
  const q=sel=>lane.querySelector(sel)
  lanes.set(row.i,{lane,no:q('.r7No'),sub:q('.r7Name small'),value:q('.r7Value b'),other:q('.r7Value small'),gain:q('.r7Gain'),from:0,to:0,shown:0})
 }
 function update(){
  if(stopped)return
  const now=Date.now()
  set(timer,elapsed(Math.max(0,now-started)))
  for(const [id,p] of previews)if(now-p.time>16000)previews.delete(id)
  const rows=sort(tally(s,previews),metric)
  const sent=rows.reduce((n,x)=>n+x.n,0),active=rows.reduce((n,x)=>n+x.playing,0)
  set(count,'제출 '+sent+' / '+total+'명'+(active?'　플레이 중 '+active+'명':''))
  const signature=metric+JSON.stringify(rows)
  if(signature===previous)return
  const first=!previous
  previous=signature
  const lead=rows[0][metric],leaders=rows.filter(x=>x.pos===1)
  const leading=lead>0||sent===total
  set(pulse,sent===total?'전원 완료 · 순위를 공개하세요':!leading?'첫 득점을 기다리고 있어요':leaders.length>1?'공동 선두 '+leaders.length+'팀':rows.length>1?rows[0].name+' 선두 · '+fmt(lead-rows[1][metric])+'점 차':rows[0].name+' 도전 중')
  pulse.classList.toggle('complete',sent===total)
  const max=metric==='points'?ceiling:Math.max(ceiling,lead)
  let moving=false
  const before=rows.map(r=>lanes.get(r.i).lane.getBoundingClientRect())
  rows.forEach((r,i)=>{
   const item=lanes.get(r.i),{lane,no,sub,other,gain}=item
   const value=r[metric],delta=Math.round((value-item.to)*10)/10
   lane.classList.toggle('r7Long',value>=10000);lane.style.order=i;lane.dataset.points=r.points;lane.dataset.total=r.total
   lane.style.setProperty('--dist',100*Math.min(1,value/max)+'%')
   lane.classList.toggle('r7Lead',leading&&r.pos===1)
   set(no,leading&&r.pos?String(r.pos)+'위':'–')
   set(sub,r.n+' / '+r.count+'명 제출')
   set(other,metric==='points'?'누적 '+fmt(r.total)+'점':'이번 경기 '+fmt(r.points)+'점')
   item.from=item.shown;item.to=value
   if(delta&&!first&&!reduced.matches&&gain.animate){
    set(gain,(delta>0?'+':'')+fmt(delta))
    gain.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,offset:.2},{opacity:0,transform:'translateY(-20px)'}],{duration:860})
   }
   if(reduced.matches||first){item.shown=value;set(item.value,fmt(value))}
   else if(item.from!==value)moving=true
  })
  if(!first&&!reduced.matches){
   const after=rows.map(r=>lanes.get(r.i).lane.getBoundingClientRect())
   rows.forEach((r,i)=>{
    const lane=lanes.get(r.i).lane
    const dy=before[i].top-after[i].top,dx=before[i].left-after[i].left
    if(Math.abs(dy)+Math.abs(dx)>1)lane.animate?.([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,0)'}],{duration:570,easing:'cubic-bezier(.23,.86,.25,1)'})
   })
  }
  cancelAnimationFrame(raf)
  if(moving){
   const start=performance.now()
   const step=t=>{
    const fraction=Math.min(1,Math.max(0,(t-start)/550))
    for(const item of lanes.values())if(item.shown!==item.to){
     const value=item.from+(item.to-item.from)*(1-(1-fraction)**3)
     item.shown=fraction===1?item.to:(s.method==='avg'?Math.round(value*10)/10:Math.round(value))
     set(item.value,fmt(item.shown))
    }
    if(fraction<1&&!stopped)raf=requestAnimationFrame(step)
   }
   raf=requestAnimationFrame(step)
  }
 }
 const buttons=el.querySelectorAll('[data-metric]')
 for(const button of buttons)button.onclick=()=>{
  if(metric===button.dataset.metric)return
  metric=button.dataset.metric;previous=''
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  update()
 }
 const tick=setInterval(update,1000)
 update()
 return {update,stop(){stopped=true;cancelAnimationFrame(raf);clearInterval(tick)}}
}


// Rank the just-closed round from the immutable history, independently of totals.
export function results(s,g,colors,esc,myTeam){
 const match=s.history[s.history.length-1]
 if(!match)return ''
 const rows=sort(tally(s).map(r=>({...r,n:match.sent[r.i],points:match.points[r.i]})),'points')
 const valid=match.sent.some(n=>n>0)
 return `<div class="r7Results">
  <div class="r7Cap">ROUND ${digits(s.round)}　 /　 ${esc(g.title)}</div>
  <h2>${s.round}차전 순위</h2>
  ${valid?rows.map((row,i)=>`<div data-place="${row.pos}" class="r7Standing ${row.i===myTeam?'lrMine':''}" style="--team:${colors[row.i]};--delay:${.06*i}s">
   <strong>${row.pos?row.pos+'위':'미제출'}</strong><b>${esc(row.name)}</b><span>${fmt(row.points)}점</span>
  </div>`).join(''):'<p>제출된 결과가 없어 순위를 매기지 않았어요.</p>'}
  <small>${methods[s.method][0]} · ${match.sent.reduce((x,y)=>x+y,0)}명 제출</small></div>`
}

export function championship(el,{s,esc,music,host}){
 const winners=order(s).filter(x=>x.rank===1)
 const any=s.history.some(r=>r.sent.some(n=>n>0))
 if(!any||!winners.length){
  el.innerHTML='<div class="r7Empty"><h2>제출된 기록이 없어요</h2><p>참가 기록이 없어 우승팀을 선정하지 않았습니다.</p></div>'
  music.stop()
  return ()=>{}
 }
 const title=winners.length>1?'공동 우승':'최종 우승'
 const many=winners.length>2?' r7Many':''
 el.innerHTML=`<div class="lrChamp r7Final${many}">
  <div class="r7Rays"></div><div class="r7Cup" aria-hidden="true"></div>
  <div class="r7Congrat">
   <small>TEAM ORBIT　 /　 CHAMPIONS</small>
   <h3>${title}</h3>
   <h1>${winners.map(g=>esc(g.name)).join(' · ')}</h1>
   <div class="r7Sum">${s.history.length}차전 합계　<b>${fmt(winners[0].total)}점</b></div>
  </div>
  <button id="lrEncore" type="button" aria-label="우승 연출 다시 보기"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>다시 보기</button>
 </div>`
 const stopCup=cup(el.querySelector('.r7Cup'),reduced.matches)
 const surface=document.createElement('div')
 surface.className='r7Sky';surface.setAttribute('aria-hidden','true');el.append(surface)
 let clear=()=>{}
 const celebrate=()=>{
  clear()
  music.victory()
  clear=fireworks(surface,{boom:power=>music.boom(power),reduced:reduced.matches||(!host&&innerWidth<350&&navigator.hardwareConcurrency<3)})
 }
 el.querySelector('#lrEncore').onclick=()=>{scrollTo(0,0);celebrate()}
 celebrate()
 return ()=>{clear();stopCup();surface.remove()}
}

