// One season follows a local population of 48 young. Each carries a
// heritable variation before the family starts exploring. Positions in
// these arrays are stable save data, in the order below.
export const forms=['legs','fins','armor','wings']
export const habitats=['trails','water','hunters','heights']
const visits={reef:1,wind:3,cloud:0}
const total=a=>a.reduce((n,x)=>n+x,0)
const initial=()=>[12,12,12,12]
const blank=()=>[0,0,0,0]
const nextSeed=seed=>(Math.imul(seed,1664525)+1013904223)>>>0

export function population(seed=Math.floor(Math.random()*4294967296)){
 return {seed:seed>>>0,born:initial(),exposure:blank(),records:[]}
}

function vector(a,check){
 return Array.isArray(a)&&a.length===forms.length&&a.every(check)
}
const cohort=a=>vector(a,n=>Number.isInteger(n)&&n>=1)&&total(a)===48
export function validPopulation(p){
 return p&&Number.isInteger(p.seed)&&p.seed>=0&&p.seed<=4294967295&&cohort(p.born)&&
   vector(p.exposure,n=>Number.isFinite(n)&&n>=0&&n<=30)&&
   Array.isArray(p.records)&&p.records.length<=3&&p.records.every(r=>
     r&&Number.isInteger(r.gen)&&r.gen>=2&&r.gen<=4&&forms.includes(r.followed)&&
     (!r.sibling||forms.includes(r.sibling))&&
     [...habitats,'mixed'].includes(r.habitat)&&cohort(r.born)&&cohort(r.young)&&
     vector(r.survivors,(n,i)=>Number.isInteger(n)&&n>=0&&n<=r.born[i]))
}

// Old families keep their adult anatomy. Don't invent records for seasons
// they played before the coast population existed.
export function restorePopulation(s){
 if(!validPopulation(s.population))s.population=population((s.time*1000+s.gen*9137)>>>0)
 // Inconsistent imported saves can have only one very rare uncapped form.
 // Restore a founding cohort if all remaining candidates could be lost.
 if(s.gen<4&&!forms.some((k,i)=>s.rank[k]<3&&s.population.born[i]>=2))
   s.population.born=initial()
 return s.population
}

// Distances across different ground and time spent under direct pursuit
// stand in for the conditions the surrounding population experienced.
// Waiting at a shrub or swimming in place cannot change a generation.
export function encounter(s,distance,swimming,elevation,pursuedSeconds=0){
 if(s.gen>=4||s.won)return
 const seen=(s.population||restorePopulation(s)).exposure
 const habitat=swimming?1:elevation>=1.6?3:0
 if(distance>0)seen[habitat]=Math.min(habitat===0?14:30,seen[habitat]+distance*(swimming?1.36:habitat===3?1.16:.47))
 if(pursuedSeconds>0)seen[2]=Math.min(30,seen[2]+pursuedSeconds*5)
}

export function habitat(s){
 const seen=(s.population||restorePopulation(s)).exposure,peak=Math.max(...seen)
 return peak<.35?'mixed':habitats[seen.indexOf(peak)]
}

// Expected survival in each habitat (rows) for each inherited form (columns).
// A tradeoff is local. There is no universal ranking of bodies.
const survival=[
 [.88,.39,.48,.61], // carrying food across open ground
 [.40,.91,.43,.54], // pond and flooded channels
 [.60,.49,.92,.54], // bankstalker territory
 [.56,.44,.38,.90]  // exposed slopes
]

// Each survivor contributes equally to the regional breeding population.
// Four new arrivals, one from each neighboring habitat, keep rare variants
// in circulation. Apportion the other 44 births with largest remainders.
function offspring(alive){
 const size=total(alive)
 if(!size)return initial()
 const share=alive.map(n=>44*n/size)
 const born=share.map(n=>1+Math.floor(n))
 const order=forms.map((_,i)=>i).sort((i,j)=>(share[j]%1)-(share[i]%1))
 const extra=48-total(born)
 for(let i=0;i<extra;i++)born[order[i]]++
 return born
}

// Always derive the same survivors and the same pair of playable branches
// from the stored season. Browsing the journal or reloading cannot reroll it.
export function season(s,trip=''){
 const p=restorePopulation(s),seen=p.exposure.slice()
 if(Object.hasOwn(visits,trip))seen[visits[trip]]+=52
 const amount=Math.max(...seen)<.35?0:total(seen)
 const chances=forms.map((_,i)=>amount
   ? (seen.reduce((n,a,j)=>n+a*survival[j][i],0)+1.2)/(amount+2)
   : .6)
 const alive=p.born.map((n,i)=>Math.round(n*chances[i]))
 const eligible=forms.map((_,i)=>i).filter(i=>alive[i]&&s.rank[forms[i]]<3)
 // Follow the line best suited to these conditions, or another survivor
 // drawn in proportion to its abundance. The player never controls which
 // wild families reproduce by picking a different protagonist.
 eligible.sort((a,b)=>chances[b]-chances[a]||alive[b]-alive[a])
 const first=eligible.shift()
 let ticket=nextSeed(p.seed)/4294967296*total(eligible.map(i=>alive[i]))
 const other=eligible.find(i=>(ticket-=alive[i])<0)
 const options=[first,other].filter(i=>i!==undefined).map(i=>forms[i])
 const peak=Math.max(...seen)
 const dominant=seen.indexOf(peak)
 const habitat=peak<.35||chances[dominant]<Math.max(...chances)?'mixed':habitats[dominant]
 return {options,habitat,born:p.born.slice(),survivors:alive,young:offspring(alive)}
}

// The other surviving branch stays beside the player. Derive both from
// the same parent, even when a lineage already has several traits.
export function siblingRank(s){
 const last=s.population?.records?.at(-1)
 if(!last?.sibling||last.gen!==s.gen)return s.rank
 const rank={...s.rank}
 rank[last.followed]=Math.max(0,rank[last.followed]-1)
 rank[last.sibling]=Math.min(3,rank[last.sibling]+1)
 return rank
}

export function inherit(s,trait,trip){
 const {options,...outcome}=season(s,trip)
 if(!options.includes(trait))return false
 const p=s.population
 p.records.push({...outcome,gen:s.gen+1,followed:trait,sibling:options.find(k=>k!==trait)||''})
 p.seed=nextSeed(p.seed)
 p.born=outcome.young.slice()
 p.exposure=blank()
 s.rank[trait]++
 return true
}
