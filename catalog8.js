import * as sports from './games/sports.js?v=7'
import * as arcade from './games/arcade.js?v=7'
import * as retro from './games/retro.js?v=7'
import * as flight from './games/flight.js?v=7'
import {cloth,mount as clothRun} from './games/cloth.js?v=7'
import * as party from './stageDance8.js?v=8'
import * as signal from './signal8.js?v=8'
import * as voice from './voice8.js?v=8'
import * as moves from './motion8.js?v=8'
import * as stadium from './sports8.js?v=8'
import * as pad from './pad8.js?v=8'
import {duels} from './duels.js?v=8'
import {devices} from './devices.js?v=8'
import {cover} from './art8.js?v=8'
import {events} from './league.js?v=8'
import {trackFor,titles} from './music8.js?v=8'

const modules=[
 [voice,'마이크 파티'],[moves,'모션 파티'],[pad,'조이스틱'],[stadium,'스포츠',true],
 [sports,'스포츠',true],[arcade,'레이싱',true],[flight,'비행',true],[party,'파티·리듬'],
 [signal,'순발력'],[{games:duels},'순발력'],[{games:retro.games.filter(g=>g.id===71),mount:retro.mount},'아케이드'],
 [{games:[{...cloth,id:126}],mount:clothRun},'밸런스',true]
]
export const categories=['전체','3D 게임','2D 게임','흔들기','기울기','방향키','불기','함성','터치']
const first=[521,503,513,532,501,525,511,533,504,522,514,531,512,523,502,534,524,402,113,120,401,110,124,75,85,126,91]
const order=id=>first.includes(id)?first.indexOf(id):first.length+id
export const games=modules.flatMap(([mod,cat,dimension=false])=>mod.games.map(g=>{
 const id=g.id,mode=devices[id]?.mode
 const control=g.control||(mode==='shake'?'흔들기':mode?'기울기':'터치')
 const controls=[...new Set([control,'터치',...(mode==='both'?['흔들기']:[]),...([124,74].includes(id)?['방향키']:[])])]
 const art=id>=500?cover(id):id>=400?g.art:'assets/cards/'+id+'.webp'
 return {...g,cat,controls,control,art,dimension,icon:g.icon||['Zap','Music2','Rocket'][id-401],run:g.run||mod.mount}
})).sort((a,b)=>order(a.id)-order(b.id))
export const byId=id=>games.find(g=>g.id===+id)
export const editions=[
 ['K-POP 응원전','RHYTHM','비트를 타고 응원 파동을 모아 불꽃 무대를 완성해요.','assets/banner114.webp','#f799ff',[402,503,124,523,522]],
 ['챔피언스 컵','SPORTS','골문을 지키고, 링을 던지고, 짜릿한 역전 골을 노려요.','assets/banner120.webp','#80d7ff',[513,511,512,110,514]],
 ['센서 파티','MOTION','흔들고 기울이고 후 불어 다섯 가지 기록에 도전해요.',byId(521).art,'#ffc568',[521,524,502,525,504]],
 ['보물섬 원정대','ADVENTURE','바다부터 별빛 미로까지, 엄지로 길을 열고 보물을 모아요.',byId(532).art,'#6cfada',[501,532,531,533,534]]
].map(([title,kind,desc,art,color,list],i)=>({id:601+i,title,kind,desc,art,color,list,path:list,i,count:list.length+'종 플레이'}))
const sources={
 501:['https://www.youtube.com/watch?v=SHjQHdQwJAs','바람으로 움직이는 돛 실험'],
 502:['https://www.youtube.com/watch?v=qebYuCt5zJg','바람을 이용한 파티 놀이'],
 521:['https://www.youtube.com/watch?v=GPKXc91ZbBs','체육 시간의 팝콘 놀이'],
 532:['https://www.playworks.org/game-library/sharks-and-minnows/','바다 추격 놀이'],
 513:['https://www.playworks.org/game-library/hot-shot-soccer/','팀 축구 놀이']
}
export function programOf(g){
 const groups=events.filter(e=>e.picks.includes(g.id))
 const list=groups[0]?.ids||events[0].ids
 const tip=({불기:'마이크에 길게 바람을 보내지 말고 짧고 가볍게 불어요.',함성:'큰 소리보다 타이밍이 중요해요. 주변 소리가 크면 터치로 바꿔요.',방향키:'엄지를 패드 안에서 작게 움직여 방향을 바꾸세요.',흔들기:'휴대폰을 단단히 잡고 손목을 작게 움직여요.',기울기:'편한 자세로 동작을 켜고 각도를 맞춰요. 화면으로도 조작할 수 있어요.',터치:'다음 신호가 뜰 위치를 눈으로 먼저 따라가세요.'})[g.control]
 return {title:groups.slice(0,2).map(e=>e.name).join(' · '),people:'팀 대전 2~12팀',time:'약 '+g.mins+'분',
  info:groups[0]?.desc,tip,related:list.filter(id=>id!==g.id).slice(0,2),song:titles[trackFor(g.id)],source:sources[g.id]}
}
