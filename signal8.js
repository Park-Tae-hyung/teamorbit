import {scene9,bot9,burst9} from './duels.js?v=9'
export const games = [
 [91,'팀 시그널','순서대로 신호를 터치하고 팀원 간 호흡을 분석하세요.',2,'Activity','팀원끼리 색을 하나씩 맡아요. 혼자서 모든 색을 맡아도 돼요.','현재 강조된 모양을 누르세요. 센서를 켜면 주황색 마름모는 기기를 흔들어서 입력해도 돼요.','3라운드 동안 정확도와 평균 반응 속도를 측정해요. 틀려도 같은 신호에 다시 도전할 수 있어요.'],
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
export function mount(ctx){
 const {root,game,signal,sound}=ctx
 root.innerHTML='<div class="st-scene b9signal">'+scene9(91,ctx.teamColor)+'<section class="st-main"></section></div>'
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
  if(finished||signal.aborted)return
  const value=clamp(Math.round(score))
  if(value!==lastScore){lastScore=value;ctx.progress?.(value)}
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
 reflex()
 function reflex(){
  const symbols=['●','▲','◆','■'],colors=['#6ef5fa','#b593ff','#ffb560','#ff789d']
  const pad=i=>`<span style="color:${colors[i]}">${symbols[i]}</span>`
  let r=0,hits=0,misses=0,elapsed=0,averages=[],last,lastHit,combo=0
  const lengths=[5,7,9],required=sum(lengths)
  const names=['동그라미','세모','마름모','네모']
  const face=i=>'<div class="s9pilot" style="--bot:'+colors[i]+'">'+bot9(colors[i],i)+'<strong>'+symbols[i]+'</strong></div>'
  const score=(accuracy,avg)=>accuracy*0.7+30*clamp(1-(avg-500)/2000,1)
  const logs=[[],[],[],[]]
  useShake('.st-pad[data-s="2"]')
  function round(){
   let prompts=[],index=0,errors=0
   prompts.push(...shuffle([0,1,2,3]))
   while(prompts.length<lengths[r])prompts.push(shuffle([0,1,2,3].filter(i=>i!==prompts.at(-1)))[0])
   function play(){
    const draw=()=>{
     const items=main.querySelectorAll('.st-prompts b')
     if(index>0&&items[index-1].className!=='passed'){
      items[index-1].className='passed'
      items[index-1].textContent='✓'
     }
     items[index].className='on'
     main.querySelector('.st-hint').textContent='성공 '+index+' / '+prompts.length+'　·　실수 '+errors+'회'+(ctx.sensors?.enabled?.()?'　·　마름모는 흔들기 가능':'')
     main.querySelector('.s9strip span').textContent=combo+' COMBO'
     main.querySelector('.s9strip b').textContent=lastScore+'점'
    }
    show('빛나는 신호를 이어요','<div class="s9strip"><span></span><b></b></div><div class="st-prompts">'+prompts.map(n=>'<b>'+pad(n)+'</b>').join('')+'</div>'+
     grid(2,symbols.map((n,i)=>btn(i,face(i)+'<span>'+names[i]+'</span>','st-pad')))+hint(''),k=>{
      const button=main.querySelector('[data-s="'+k+'"]')
      if(+k===prompts[index]){combo++;burst9(button,colors[+k])}
      else{
       combo=0
       if(!matchMedia('(prefers-reduced-motion: reduce)').matches)button.animate?.([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:200})
      }
      if(+k===prompts[index]){const now=performance.now();logs[+k].push(now-lastHit);lastHit=now;index++;hits++;sound('hit')}else{errors++;misses++;sound('lose')}
      const time=performance.now()-last
      const accuracy=Math.round(100*hits/(hits+misses)),avg=hits?Math.round((elapsed+time)/hits):0
      // Weight accuracy and speed by the number of signals actually cleared.
      progress(score(accuracy,avg)*hits/required)
      if(index<prompts.length)return draw()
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
    draw()
   }
   show('패드를 나눠 맡으세요',grid(4,symbols.map((s,i)=>`<div class="st-ready">${face(i)}<small>${names[i]}</small></div>`))+hint('이번에는 '+prompts.length+'개의 신호를 순서대로 눌러요.')+action('신호 시작'),()=>{last=lastHit=performance.now();play()},ticker(3,r))
  }
  round()
 }
}
