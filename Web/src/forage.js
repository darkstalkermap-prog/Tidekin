import {siblingRank} from './selection.js'

const lilies=[[0,4.5],[-4.7,-1.1],[4.4,-2.6]]
export const trees=[[-24,5.5],[19,6.5]]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const within=n=>Number.isFinite(n)&&n>=0&&n<=1
const grow=(v,step)=>Math.min(1,v+step)
export const climate=s=>s.gen===2?'rain':s.gen===3?'wind':''
const places=s=>s.gen===2?lilies:trees
export const harvestName=s=>s.gen===2?'Pond lilies':'Windfall pods'

// The coast changes with the generation, even if the family follows a
// different trail. Retain the sunfruit objective in pre-season saves.
export function prepareForage(s,newSeason=false){
 if(!climate(s)){delete s.forage;return}
 const f=s.forage
 if(newSeason||!f||f.gen!==s.gen||typeof f.trail!=='boolean'||typeof f.shared!=='boolean'||
   !Number.isInteger(f.index)||f.index< -1||f.index>=places(s).length||
   !within(f.progress)||!within(f.reach)||f.index===-1&&(f.progress||f.reach||f.shared)){
   s.forage={gen:s.gen,trail:newSeason,shared:false,index:-1,progress:0,reach:0}
 }
 if(s.gen===3){
   const f=s.forage
   if(!Number.isInteger(f.fallen)||f.fallen<0||f.fallen>3)f.fallen=0
   if(f.index>=0){
     f.tree=f.index
     if(f.progress===1)f.fallen|=1<<f.tree
   }
 }
 if(s.gen===3&&![0,1].includes(s.forage.tree)){
   const east=distance(s.pos,trees[1]),west=distance(s.pos,trees[0])
   s.forage.tree=east+(s.hunters[0].hp>0?19:0)<west?1:0
 }
}
export const canForage=s=>!!(climate(s)&&s.forage&&!s.forage.shared&&!s.won)
export function chooseTrail(s,seasonal){
 if(!canForage(s))return false
 s.track=''
 s.forage.trail=seasonal
 return true
}

export function otherGrove(s){
 return canForage(s)&&s.gen===3&&s.forage.trail&&s.track!=='star'&&(s.forage.index===-1||s.forage.progress===1)
}
export function switchGrove(s){
 if(!otherGrove(s))return false
 const f=s.forage
 f.tree=1-f.tree
 const down=!!(f.fallen&(1<<f.tree))
 f.index=down?f.tree:-1
 f.reach=f.progress=down?1:0
 return true
}
export function seasonalGoal(s){
 if(!canForage(s)||!s.forage.trail)return null
 if(!Number.isInteger(s.forage.index)||s.forage.index>=places(s).length)return null
 const sites=places(s),f=s.forage,rain=s.gen===2
 let i=f.index
 if(!rain&&i<0)i=f.tree===1?1:0
 if(i<0)i=sites.reduce((best,p,n)=>distance(p,s.pos)<distance(sites[best],s.pos)?n:best,0)
 const act=rain?(f.progress===1?'Share':'Float'):(f.progress===1?'Crack':'Call')
 const hint=rain?'Float beside a pink lily. Share its seeds when it opens.':
    'Call your sibling beneath a wind tree. Crack the fallen pod for Pip.'
 return [sites[i],rain?harvestName(s):i?'Eastern bank':'Western grove',act,hint,i]
}
export const special=g=>Number.isInteger(g?.[4])

export function beginForage(s){
 const g=seasonalGoal(s)
 if(!g||distance(s.pos,g[0])>2.48||s.forage.index!==-1||s.track==='star')return false
 s.forage.index=g[4]
 return true
}

export function helperSpot(s){
 const f=s.forage
 if(!canForage(s)||!f.trail||s.track==='star'||f.index===-1||s.gen!==3||f.progress===1)return null
 const [x,z]=trees[f.index]
 return [x+(s.pos[0]>x?-1.05:1.05),z-1.05]
}

// Called only while on shore. Disturbing the pool closes a blossom.
// A fallen pod, on the other hand, stays put while the family takes cover.
export function tend(s,dt,pip,partner,disturbed){
 const f=s.forage
 if(!canForage(s)||f.index<0)return
 const p=places(s)[f.index],kin=siblingRank(s)
 const away=!f.trail||s.track==='star'||distance(s.pos,p)>2.6
 if(s.gen===2){
   if(away||disturbed){
     f.index=-1;f.progress=0
     return 'closed'
   }
   if(f.progress===1||distance(pip,p)>3.8)return
   f.progress=grow(f.progress,dt/(s.rank.fins||kin.fins?1.25:2.35))
   if(f.progress===1)return 'open'
 }else if(f.progress<1){
   if(!f.progress&&f.reach<1){
     if(away){f.index=-1;f.reach=0;return}
     if(distance(partner,helperSpot(s))>1.5)return
     f.reach=grow(f.reach,dt/((kin.wings||kin.legs) ? .88 : 1.6))
     if(f.reach===1)return 'shake'
   }else{
     f.progress=grow(f.progress,dt/.95)
     if(f.progress===1){
       f.fallen|=1<<f.index
       return 'landed'
     }
   }
 }
}

export function foodSites(s){
 if(!climate(s))return []
 const f=s.forage
 return places(s).map(([x,z],i)=>{
   const active=f?.index===i
   return s.gen===2?{x,z,open:active&&!f.shared?f.progress:0}:
     {x,z,drop:active?(f.shared?2:f.progress):(f?.fallen&(1<<i))?1:0}
 })
}

export function harvestMeal(s){
 const g=seasonalGoal(s)
 if(!g||s.forage.progress!==1||distance(s.pos,g[0])>2.48)return null
 const p=g[0],a=Math.atan2(p[0]-s.pos[0],p[1]-s.pos[1])
 return {seasonal:true,p,a,side:[p[0]-1.24*Math.cos(a),p[1]+1.24*Math.sin(a)],elapsed:0}
}

export function shareHarvest(s,meal,pip,dt){
 const f=s.forage
 if(!canForage(s)||!f.trail||f.progress!==1||distance(s.pos,meal.p)>2.5)return 'stop'
 if(distance(pip,meal.p)>1.95)return 'wait'
 meal.elapsed+=dt
 const span=s.gen===2?1.68:s.rank.armor||siblingRank(s).armor?1.35:2.55
 if(meal.elapsed<span)return 'eat'
 f.shared=true;f.trail=false
 s.meals=Math.min(3,s.meals+2)
 s.hp=Math.min(100,s.hp+22)
 // Time feeding in a sheltered pool or on an exposed slope also represents
 // habitat use by the local brood. Count the encounter just once.
 const i=s.gen===2?1:3,seen=s.population.exposure
 seen[i]=Math.min(30,seen[i]+16)
 return 'done'
}
