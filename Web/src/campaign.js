// Distances on the coast are in meters. Only campaign state goes in local storage.
export const gates = {
  reef:  {name:'Undertow', at:[0,10], reward:'fins', tip:'Restore three coral gardens'},
  wind:  {name:'Windways', at:[34,18], reward:'wings', tip:'Guide a windray through six hoops'},
  cloud: {name:'Cloudroot', at:[-34,-18], reward:'legs', tip:'Leap to the nest and call Fern'}
}
export const traits={
  legs:['Spring legs','Run faster and spend less breath.'],
  armor:['Stone plates','Take less damage and bite harder.'],
  fins:['Tide fins','Move faster in water and heal when you drink.'],
  wings:['Wind sails','Get a tailwind while sprinting and more time to escape.']
}
export const blooms=[[-14,-16],[15,-22],[0,-38]], reeds=[[-10,21],[12,27]],village=[0,38]
export const dens=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]]
export const ridges={east:[54,-19],west:[-54,-19]}
export const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export const limit=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
export function fresh(){
  return {version:1,pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,
    rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],seeds:0,wood:0,towers:0,
    time:0,tide:0,route:'',remaining:0,charted:false,won:false,best:0,kills:0,ward:0,
    hunters:dens.map(at=>({pos:[...at],hp:100,attack:0,cool:0})),notes:0}
}
export function valid(s){
  const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.hypot(...p)<72
  return s?.version===1&&point(s.pos)&&Array.isArray(s.hunters)&&s.hunters.length===dens.length&&
    s.hunters.every(h=>point(h.pos)&&Number.isFinite(h.hp))&&Object.keys(fresh().rank).every(k=>Number.isFinite(s.rank?.[k]))&&
    Array.isArray(s.eaten)&&Array.isArray(s.trips)&&s.trips.every(k=>Object.hasOwn(gates,k))&&
    [s.time,s.gen,s.star,s.hp,s.meals,s.tide,s.towers,s.wood,s.remaining].every(Number.isFinite)&&s.star>=0&&s.star<=3&&
    (!s.route||Object.hasOwn(ridges,s.route))
}
export function nearest(s,fruit){
  let n=-1,d=Infinity
  fruit.forEach((p,i)=>{const r=dist(s.pos,p); if(!s.eaten.includes(i)&&r<d){d=r;n=i}})
  return n
}
export function goal(s,fruit,task){
  if(s.route) return [ridges[s.route],s.route==='east'?'Dawn Spires':'Moonwood','Call','Lead Pip to the ridge. Call when you arrive.']
  if(task==='star'&&s.star<3) return [blooms[s.star],'Starfall Grove','Sing','Find the next flower and echo its pulse.']
  if(gates[task])return [gates[task].at,gates[task].name,'Enter',gates[task].tip]
  if(s.gen<4) return [fruit[nearest(s,fruit)],'Raise Pip','Feed','Find gold fruit. Feed Pip three times to evolve.']
  if(s.towers<2)return s.wood>s.towers?[village,'Found a village','Build','Carry the reeds to the watchtower site.']:
    [reeds[s.wood],'Gather reeds','Gather','Find a reed bundle to build a watchtower.']
  if(!s.charted)return [village,'Reach orbit','Launch','Launch from the village to survey four worlds.']
  return [village,s.won?'The coast remembers':'The Long Tide','Escape',s.won?'Try the other ridge or explore the island.':'Choose an escape route at your village.']
}
export function advance(s,k){
  if(!traits[k]||s.gen>=4||s.meals<3||s.rank[k]>=3) return false
  s.rank[k]++; s.gen++; s.meals=0; s.breath=s.hp=100
  s.hunters.forEach((h,i)=>{if(h.hp<=0 && dist(s.pos,dens[i])>6)Object.assign(h,{hp:100,pos:[...dens[i]],attack:0,cool:2})})
  return true
}
export function award(s,id,seeds=0){
  if(id==='cloud') s.seeds=Math.max(s.seeds,seeds)
  if(!gates[id]||s.trips.includes(id))return false
  s.trips.push(id)
  const k=gates[id].reward
  s.rank[k]=Math.min(3,s.rank[k]+1)
  s.hp=s.breath=100
  return true
}
export function strike(s,h,counter=false){
  if(!h||h.hp<=0||dist(s.pos,h.pos)>3.05||(!counter&&s.breath<10))return 0
  if(!counter)s.breath-=10
  h.hp=Math.max(0,h.hp-(counter?33:26)-s.rank.armor*5)
  if(h.hp)return 1
  h.attack=0;s.kills++;s.hp=Math.min(100,s.hp+24);s.breath=Math.min(100,s.breath+14)
  return 2
}
export function deadline(s){return 38+3*s.trips.length+2*s.rank.wings+s.seeds}
export function land(s){
  if(!s.route||s.remaining<=0||dist(s.pos,ridges[s.route])>3)return false
  s.best=Math.min(s.best||Infinity,deadline(s)-s.remaining)
  s.route='';s.won=true;s.remaining=s.tide=0;return true
}

