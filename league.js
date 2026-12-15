// Tournament rules and starter schedules. The host owns the match history.
export const events=[
 ['학교 축제','리듬과 순발력',114,[401,402,110,403,113,114,240,239,86,124,109,244,82,68,91,42,124,71,93,233,78,44,65,245,108,80,100,250]],
 ['체육대회','손끝으로 겨루는 운동회',110,[85,108,100,110,120,401,45,84,90,88,238,109,112,124,123,113,239,402,403,126,83,232,237,75,71,53,244]],
 ['AI 박람회','AI 상식부터 로봇 탐험까지',104,[72,43,101,104,69,55,75,48,267,37,107,265,63,103,40,52,260,262,401,403,56,74,106,93,121,91,117]],
 ['학급 친목','기억력과 마음 맞히기',68,[68,82,52,91,401,87,42,94,64,402,238,232,240,233,236,57,66,119,237,114,244,239,106,102,73,109,241]],
 ['수학·퀴즈 대회','계산과 논리로 승부',39,[230,265,39,244,241,267,103,107,233,247,243,116,242,246,72,262,268,201,202,204,40,234,248,249,250,77,51]],
 ['수련회·보물찾기','암호부터 황금 상자까지',125,[301,125,302,303,92,77,56,37,81,63,115,121,67,80,103,117,62,70,104,97,60,53,123,75,126,41,89]],
 ['AI 데블스 팀플','연산·심리·최후의 암호',41,[39,201,202,203,204,41,103,51,56,76,89,107,46,121,74,52,59,267,250,117,116,37,77,65,123,81,50]],
 ['팀만나면','짧은 미니게임으로 한판',38,[401,239,237,402,403,230,231,232,233,234,235,236,238,240,241,242,243,244,245,246,247,248,249,250,109,91,114]],
 ['AI 퀴즈 마블','사진·멜로디·보드 퀴즈',40,[260,261,262,265,40,263,264,266,267,268,232,86,39,43,72,99,107,230,231,234,235,241,245,247,236,244,233]],
 ['송년회','한 해를 마무리하는 파티',42,[402,119,82,114,102,401,403,68,93,87,44,124,86,91,239,94,109,240,64,78,110,100,115,106,57,244,261]]
].map(([name,desc,art,ids])=>({name,desc,art,ids:[...new Set(ids)]}))
export const methods={
 sum:['점수 합산','팀원이 얻은 점수를 모두 더합니다. 인원이 비슷할 때 추천해요.'],
 avg:['평균 합산','매 차전 팀 총점을 등록 인원으로 나눠 소수 첫째 자리까지 합산합니다.'],
 rank:['순위점','차전별 팀 평균 순으로 참가 팀 수부터 1점까지 지급합니다. 동률은 같은 순위, 전원 미제출은 0점입니다.']
}
export function template(event,n){return events[event].ids.slice(0,n)}
// Only a host's animated preview supplies a progress Map.
// Official standings and finish() always use confirmed submissions alone.
export function tally(s,progress=null){
 const groups=s.teams.map((name,i)=>({name,i,count:0,n:0,playing:0,sum:0,points:0}))
 for(const [id,m] of Object.entries(s.members)){
  const g=groups[m.t];g.count++
  if(Number.isInteger(m.score)){g.n++;g.sum+=m.score}
  else if(progress&&s.phase==='play'){
   const p=progress.get(id)
   if(p&&p.round===s.round&&Number.isInteger(p.points)&&p.points>=0&&p.points<=100){
    g.playing++
    g.sum+=p.points
   }
  }
 }
 const entered=groups.filter(g=>g.count)
 for(const g of entered){
  const avg=g.sum/g.count
  g.points=s.method==='rank'?((g.n||g.sum>0)?entered.length-entered.filter(x=>x.sum*g.count>g.sum*x.count).length:0):s.method==='avg'?Math.round(avg*10)/10:g.sum
 }
 for(const g of groups)g.total=Math.round(10*(s.total[g.i]+(s.phase==='play'?g.points:0)))/10
 return groups
}
export function order(s){
 const rows=tally(s).sort((a,b)=>(+!!b.count)-(+!!a.count)||b.total-a.total||a.i-b.i)
 for(const r of rows)r.rank=r.count?1+rows.filter(x=>x.count&&x.total>r.total).length:0
 return rows
}
export function start(s){
 if(!['wait','done'].includes(s.phase)||!Object.keys(s.members).length||s.round>=s.plan.length)return false
 s.game=s.plan[s.round++];s.phase='play';s.startedAt=Date.now()
 for(const m of Object.values(s.members))delete m.score
 return true
}
export function finish(s){
 if(s.phase!=='play'||s.history.length!==s.round-1)return false
 const rows=tally(s)
 s.history.push({id:s.game,points:rows.map(x=>x.points),sent:rows.map(x=>x.n)})
 s.total=rows.map(x=>x.total)
 s.phase=s.round===s.plan.length?'end':'done'
 return true
}
export function report(s,game){
 const safe=t=>'"'+String(t).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const table=[['차전','종목',...s.teams],...s.history.map((r,i)=>[i+1,game(r.id).title,...r.points]),['총점',methods[s.method][0],...s.total],['순위','',...tally(s).map(g=>order(s).find(x=>g.i===x.i).rank||'미참가')]]
 return '\ufeff'+table.map(r=>r.map(safe).join(',')).join('\r\n')
}
