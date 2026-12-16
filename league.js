// Each event opens with a short set. Longer matches draw from the rest of the active catalog.
const schedule=[
 ['학교 축제','리듬에 맞춰 응원하고 불꽃으로 마무리',114,[401,402,521,531,503,511,109,523,113,124,504,522]],
 ['체육대회','골키퍼부터 허들까지 손안의 운동장',110,[513,85,108,110,100,512,514,120,45,84,90,88,112,511]],
 ['AI 박람회','기울기와 소리로 우주를 탐험해요',113,[533,525,502,75,91,523,403,113,83,71,512,74,522]],
 ['학급 친목','간단한 동작으로 웃음이 터지는 시간',91,[521,524,401,504,109,501,531,511,126,91,402,514]],
 ['K-POP 응원전','별을 누르고 박자를 맞춰 함께 응원해요',114,[402,503,124,523,522,109,401,504,521,91]],
 ['수련회','산호초와 미로를 지나 보물을 찾아요',92,[532,534,501,531,504,126,75,71,74,525,403,512]],
 ['겨울 운동회','빙판과 별빛을 가르는 겨울 스포츠',120,[120,525,514,504,84,512,126,402,110,100]],
 ['교직원 워크숍','볼링과 컬링으로 즐기는 친선전',100,[100,511,120,524,501,90,513,84,401,91]],
 ['가족 한마당','남녀노소 즐기는 동물 친구들의 모험',126,[531,504,502,524,521,501,532,514,511,401]],
 ['송년회','한 해의 마지막을 장식할 파티 스테이지',114,[522,402,504,523,521,511,110,109,503,124]]
]
const pool=[...new Set(schedule.flatMap(row=>row[3]))].sort((a,b)=>(a*37%101)-(b*37%101))
export const events=schedule.map(([name,desc,art,picks],i)=>{
 const n=i*7%pool.length
 return {name,desc,art,picks,ids:[...new Set([...picks,...pool.slice(n),...pool.slice(0,n)])]}
})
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
 for(const g of groups){
  g.total=Math.round(10*(s.total[g.i]+(s.phase==='play'?g.points:0)))/10
  // A confirmed zero counts. Registration and live previews alone do not.
  g.submitted=g.count>0&&(g.n>0||s.history.some(round=>round.sent[g.i]>0))
 }
 return groups
}
export function order(s){
 const rows=tally(s).sort((a,b)=>Number(b.submitted)-Number(a.submitted)||(+!!b.count)-(+!!a.count)||b.total-a.total||a.i-b.i)
 for(const r of rows)r.rank=r.submitted?1+rows.filter(x=>x.submitted&&x.total>r.total).length:0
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
 const ranks=order(s).sort((a,b)=>a.i-b.i).map(g=>g.rank||(g.count?'미제출':'미참가'))
 const table=[['차전','종목',...s.teams],...s.history.map((r,i)=>[i+1,game(r.id).title,...r.points]),['총점',methods[s.method][0],...s.total],['순위','',...ranks]]
 return '\ufeff'+table.map(r=>r.map(safe).join(',')).join('\r\n')
}
