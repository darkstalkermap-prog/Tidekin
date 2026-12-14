import {population,season,inherit} from './selection.js'

import {prepareForage,seasonalGoal} from './forage.js'

// Distances on the coast are in meters. Only campaign state goes in local storage.
export const gates = {
  reef:  {name:'Undertow', at:[0,10], tip:'Restore three coral gardens'},
  wind:  {name:'Windways', at:[34,18], tip:'Follow the seabirds to a stranded windray'},
  cloud: {name:'Cloudroot', at:[-34,-18], tip:'Leap to the nest and call Fern'}
}
export const traits={
  legs:['Spring legs','Longer strides save breath on land. In water, long legs drag.'],
  armor:['Stone plates','Thick plates soften bites and support a stronger jaw. Their weight slows a sprint.'],
  fins:['Tide fins','Broad fins help you swim and heal in water. On land, they slow your stride.'],
  wings:['Wind sails','Sails extend a bound and speed up a sprint. Running takes more breath.']
}
export const blooms=[[-14,-16],[15,-22],[0,-38]], reeds=[[-10,21],[12,27]],village=[0,38]
export const dens=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]]
export const ridges={east:[54,-19],west:[-54,-19]}
export const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export const limit=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
export function fresh(seed){
  return {version:1,population:population(seed),pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,
    rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:'',finish:'',seeds:0,wood:0,towers:0,
    time:0,tide:0,route:'',charted:false,swam:false,won:false,kills:0,ward:0,
    hunters:dens.map(at=>({pos:[...at],hp:100,attack:0,cool:0})),notes:0}
}
export function valid(s){
  const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.hypot(...p)<72
  return s?.version===1&&point(s.pos)&&Array.isArray(s.hunters)&&s.hunters.length===dens.length&&
    s.hunters.every(h=>point(h.pos)&&Number.isFinite(h.hp))&&Object.keys(fresh(0).rank).every(k=>Number.isInteger(s.rank?.[k])&&s.rank[k]>=0&&s.rank[k]<=3)&&
    Array.isArray(s.eaten)&&Array.isArray(s.trips)&&s.trips.every(k=>Object.hasOwn(gates,k))&&
    [s.time,s.gen,s.star,s.hp,s.meals,s.tide,s.towers,s.wood].every(Number.isFinite)&&s.star>=0&&s.star<=3&&
    Number.isInteger(s.gen)&&s.gen>=1&&s.gen<=4&&
    Object.keys(traits).reduce((slots,k)=>slots+3-s.rank[k],0)>=4-s.gen&&s.meals>=0&&s.meals<=3&&
    Number.isInteger(s.towers)&&s.towers>=0&&s.towers<=2&&
    Number.isInteger(s.wood)&&s.wood>=s.towers&&s.wood<=Math.min(2,s.towers+1)&&
    (!s.taught||Array.isArray(s.taught)&&s.taught.every(k=>completed(s).includes(k)))&&
    (!s.route||Object.hasOwn(ridges,s.route))
}
export function nearest(s,fruit){
  let n=-1,d=Infinity
  fruit.forEach((p,i)=>{const r=dist(s.pos,p); if(!s.eaten.includes(i)&&r<d){d=r;n=i}})
  return n
}
// A finished adventure can advance exactly one generation. Older saves keep
// their meals and receive credit for adventures already completed.
export function completed(s){
  return s.star===3?[...s.trips,'star']:s.trips
}
export const adventureName=id=>id==='star'?'Starfall Grove':gates[id].name
export const ridgeName=id=>id==='east'?'Dawn Spires':'Moonwood'
export function lesson(s){
  if(s.gen>=4)return ''
  return completed(s).find(id=>!s.taught?.includes(id))||''
}
export function ready(s){
  return s.gen<4&&(s.meals>=3||s.huntMedal===true||!!lesson(s))
}
export function goal(s,fruit,task=s.track){
  if(s.route)return [ridges[s.route],ridgeName(s.route),'Call','Reach high ground and call Pip when the family is together.']
  if(task==='star'&&s.star<3)return [blooms[s.star],'Starfall Grove','Sing','Stand by the next flower and sing to open it.']
  if(s.won)return null
  if(s.gen<4)return seasonalGoal(s)||[fruit[nearest(s,fruit)],['','Pip is hungry','Along the water’s edge','A growing family'][s.gen],'Feed','Share ripe sunfruit with Pip or explore a new habitat.']
  if(s.towers<2)return s.wood>s.towers?[village,'Return to the village','Build','Carry the reeds to the village and build a tower.']:
    [reeds[s.wood],'Gather reeds','Gather','Collect a bundle of reeds for the next tower.']
  if(!s.charted)return [village,'Read the tide','Watch','Watch the water from the village towers.']
  return [village,'The Long Tide','Escape','Choose an escape route at the village.']
}
export function storyStep(s){
  return s.won?4:s.gen<4?0:s.towers<2?1:!s.charted?2:3
}
export function startEscape(s,id){
  if(storyStep(s)!==3||!Object.hasOwn(ridges,id)||s.route)return false
  s.route=id;s.tide=0;s.track=''
  return true
}
// Meals, an unclaimed older encounter or a first expedition can each
// support a generation. Only use the environment of a trip when it counts.
function credit(s){return s.huntMedal||s.meals>=3?'':lesson(s)}
export function branches(s){return season(s,credit(s))}
export function advance(s,k){
  if(!Object.hasOwn(traits,k)||!ready(s)||s.rank[k]>=3)return false
  const id=credit(s)
  if(!inherit(s,k,id))return false
 if(s.forage?.shared)s.population.records.at(-1).food=s.gen===2?'lily':'pod'
  if(s.huntMedal)s.huntMedal=false
  else if(s.meals>=3)s.meals=0
  else s.taught=[...(s.taught||[]),id]
  s.gen++;s.breath=s.hp=100
 prepareForage(s,true)
  if(s.gen===4)s.meals=0
  s.hunters.forEach((h,i)=>{if(h.hp<=0 && dist(s.pos,dens[i])>6)Object.assign(h,{hp:100,pos:[...dens[i]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})})
  return true
}
export function award(s,id,seeds=0){
  if(id==='cloud') s.seeds=Math.max(s.seeds,seeds)
  if(!gates[id]||s.trips.includes(id))return false
  s.trips.push(id)
  s.hp=s.breath=100
  return true
}
export function strike(s,h,counter=false){
  if(!h||h.hp<=0||dist(s.pos,h.pos)>3.05||(!counter&&s.breath<10))return 0
  if(!counter)s.breath-=10
  h.hp=Math.max(0,h.hp-(counter?33:26)-s.rank.armor*5)
  if(h.hp)return 1
  h.attack=0;s.kills++
  return 2
}
// The water overtakes the low paths but the family can always swim to safety.
export function risingTide(s,dt){
  if(s.route)s.tide=limit(s.tide+dt/28)
}
export function land(s,pip){
  if(s.won||!s.route||!pip||dist(s.pos,ridges[s.route])>3||dist(s.pos,pip)>4)return false
  s.finish=s.route;s.route='';s.won=true;s.track='';s.tide=0;return true
}

