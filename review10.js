// The review stays non-blocking, so submissions can be confirmed even
// when the teacher is deciding whether to close the round.
export function reviewPanel({root,s,previews,colors,esc,complete,online}){
 const round=s.round
 const box=document.createElement('dialog')
 box.id='lrReview';box.setAttribute('aria-labelledby','rvHeading')
 box.innerHTML=`<header><div><small>${round}차전 · 교사용</small><h2 id="rvHeading">점수 제출 현황</h2></div>
 <button id="lrBack" type="button" aria-label="전광판으로 돌아가기">×</button></header>
 <div class="rvProgress"><strong id="rvCount" role="status"></strong><span id="rvWaiting"></span></div>
 <progress max="1" value="0" aria-label="제출 비율"></progress>
 <div id="rvList" tabindex="0" aria-label="미제출 참가 번호"></div>
 <footer><p id="rvHelp"></p><div><button type="button" id="lrWaitMore">전광판으로</button>
 <button type="button" id="lrConfirmEnd"></button></div></footer>`
 const q=x=>box.querySelector(x)
 const confirm=q('#lrConfirmEnd'),list=q('#rvList')
 let cached='',clock
 function update(){
  if(!box.open||s.phase!=='play'||s.round!==round){destroy();return}
  const groups=s.teams.map(()=>({n:0,waiting:[]}))
  const now=Date.now()
  let active=0,missing=0,total=0
  for(const [key,player] of Object.entries(s.members)){
   const group=groups[player.t]
   total++;group.n++
   if(player.score!=null)continue
   missing++
   const p=previews.get(key)
   const playing=p?.round===round&&Number.isInteger(p.points)&&now-p.time<16000
   if(playing)active++
   group.waiting.push({n:player.n,playing})
  }
  const key=JSON.stringify([groups,online()])
  if(key===cached)return
  cached=key
  q('#rvCount').textContent=(total-missing)+' / '+total+'명 제출'
  q('#rvWaiting').textContent=missing?'미제출 '+missing+'명 중 '+active+'명 진행 중':'제출 완료'
  q('progress').value=total?(total-missing)/total:0
  list.innerHTML=missing?groups.map(({n,waiting},i)=>{
   if(!waiting.length)return ''
   return '<section style="--team:'+colors[i]+'"><div><b>'+esc(s.teams[i])+'</b><small>'+(n-waiting.length)+' / '+n+'명 제출</small></div>'+
   '<div>'+waiting.map(row=>'<span'+(row.playing?' class="rvActive"':'')+'>'+row.n+'번'+(row.playing?' · 진행 중':'')+'</span>').join('')+'</div></section>'
  }).join(''):'<div class="rvAll"><strong>✓</strong>모든 학생이 점수를 제출했어요.</div>'
  q('#rvHelp').textContent=!online()?'연결을 복구하고 있어요. 연결되면 마감할 수 있습니다.':
   missing?'아직 제출하지 않은 학생의 번호입니다. 지금 마감하면 미제출 학생은 0점으로 처리돼요.':
   round===s.plan.length?'마지막 경기입니다. 누적 점수와 우승팀을 발표합니다.':'마감하면 이번 경기 순위가 공개됩니다.'
  confirm.disabled=!online()
  confirm.textContent=missing?'미제출 '+missing+'명 0점 처리':round===s.plan.length?'우승 발표':'순위 공개'
 }
 function destroy(){clearInterval(clock);box.close();box.remove()}
 q('#lrBack').onclick=q('#lrWaitMore').onclick=destroy
 box.onclose=()=>{clearInterval(clock);box.remove()}
 confirm.onclick=()=>{
  if(!online()||s.phase!=='play'||s.round!==round)return
  destroy();complete()
 }
 root.append(box);box.showModal();update()
 clock=setInterval(update,750)
 return {update,destroy}
}
