// Wild Rush uses a fresh family in memory. Only a completed run can set a record.
import {dist,fresh,deadline} from './campaign.js'
export const thresholds=[3,7,12]
export const colors=[0xffae28,0x1ae7ff,0xff499d,0x79ffbd]
export const waves=['Amber beach','Mirror pool','Thorn bank','Race home']
export const powers={
  legs:['Spring vault','Leap farther with each dash. Run faster between jumps.'],
  armor:['Shell breaker','Hit harder with bites and charges. Take less damage.'],
  fins:['Slipstream','Swim faster, heal in water and recharge dashes sooner.'],
  wings:['Gale burst','Your dash sends out a gust that stuns nearby hunters.']
}
const home=[0,17]
const {sin,cos,hypot,min,max,round}=Math
const rows=[
  [[0,13],[-5,12.5],[5,12.5],[-10,9],[10,9]],
  [[-8,5.6],[8,5.6],[-3.8,2.5],[3.8,2.5],[-6,-3],[6,-3],[0,-6.9]],
  [[-12,-6],[-8,-11],[-3.2,-13.3],[3.2,-13.3],[8,-11],[12,-6],[-14,.5],[14,.5]],
  [home]
]
const spawns=[[-10.5,9.3],[11,8],[-6,-11],[6,-11],[0,-17]]
export function wildFamily(seed=0,king=false){
 const s=fresh()
 s.rush={seed,king,clock:king?45:75,started:false,stage:0,score:0,chain:0,streak:0,best:0,total:0,taken:[],wave:0,waveHit:false,interval:6.5,perfect:0}
 s.hunters.forEach((h,i)=>{h.pos=[...spawns[i]];h.cool=1})
 return s
}
export function pearls(r){
 const {stage,seed,clock}=r
 const out=[]
 for(const [i,p] of rows[stage].entries()){
   if(r.taken.includes(i))continue
   const a=(stage===1?.83:stage===2?.38:0)*(r.king?1.6:1)
   out.push({i,p:[p[0]+a*sin(seed+i*3+clock*1.3),p[1]+a*cos(seed+i*3+clock)]})
 }
 return out
}
export function closest(s){
 let target=null,range=Infinity
 for(const obj of pearls(s.rush)){
   const d=dist(s.pos,obj.p)
   if(d<range){range=d;target=obj.p}
 }
 return target
}
export function points(r,amount){
 if(!r)return 0
 r.streak=r.chain>0?min(8,r.streak+1):1
 r.best=max(r.best,r.streak)
 r.chain=r.king?3.75:5
 const value=amount*r.streak
 r.score+=value
 return value
}
export function nextWave(s){
 const r=s.rush
 if(!r||r.total!==thresholds[r.stage]||s.gen!==r.stage+2)return false
 r.stage++;r.taken=[];r.interval=3.5;r.wave=0
 s.hp=min(100,s.hp+22)
 return true
}
export function stepRush(s,dt){
 const r=s.rush
 if(!r.started||r.finished||s.meals>=3)return ''
 r.clock=max(0,r.clock-dt)
 if(!r.clock){r.finished='timeout';return 'timeout'}
 r.chain=max(0,r.chain-dt)
 if(!r.chain)r.streak=0
 // Make the water climb gradually. The shore is still reachable on a slow run.
 s.tide=r.king?min(.42,.095+(45-r.clock)*.005+r.stage*.041):min(.34,(75-r.clock)*.003+r.stage*.042)
 if(r.stage>0||r.king){
   r.interval-=dt
   if(r.interval<=0){r.wave=.01;r.waveHit=false;r.interval=(r.king?7.3:9)-r.stage}
   if(r.wave>0){r.wave+=dt*(r.king?6.3:4.8);if(r.wave>26)r.wave=0}
 }
 for(const {i,p} of pearls(r)){
   if(dist(s.pos,p)>(r.stage===3?2.35:1.53))continue
   if(r.stage===3){
     r.finished='win';r.bonus=round(r.clock*15)+round(s.hp*3);r.score+=r.bonus
     return 'win'
   }
   r.taken.push(i);r.total++
   s.breath=min(100,s.breath+22);s.hp=min(100,s.hp+5)
   r.last=points(r,100)
   if(r.total===thresholds[r.stage]){s.meals=3;return 'grow'}
   return 'pearl'
 }
 return ''
}
export function tideHit(s,boost,guard){
 const r=s.rush
 if(!r.started||r.finished||s.meals>=3||!r.wave||r.waveHit||Math.abs(hypot(...s.pos)-r.wave)>.8)return ''
 r.waveHit=true
 if(boost||guard&&s.breath>=3){r.perfect++;r.last=points(r,75);return 'ride'}
 s.hp=max(0,s.hp-13+2*s.rank.armor)
 r.chain=r.streak=0
 return 'hurt'
}

// A surge crosses the escape paths about every seven seconds. Crossing the
// same crest twice never charges the family twice, even after a reload.
export function escapeSurge(s,guarded){
 if(!s.route)return ''
 const age=deadline(s)-s.remaining
 const cycle=Math.floor(age/7)
 s.crest=12+7.3*(age-cycle*7)
 if(s.safeWave===cycle)return ''
 const gap=hypot(...s.pos)-s.crest
 if(Math.abs(gap)>.97)return gap>0&&gap<6?'warning':''
 s.safeWave=cycle
 if(guarded){s.breath=100;return 'ride'}
 s.remaining=max(0,s.remaining-2)
 return 'delay'
}

export function motion(){
 return {cool:0,boost:0,span:0,turn:0,grace:0,targets:new Set(),flash:0,gust:0}
}
export function dash(m,s,yaw){
 if(m.cool>0||m.boost>0)return false
 m.cool=2.6-.42*s.rank.fins
 m.boost=m.span=.31+.045*s.rank.legs
 m.turn=yaw;m.targets.clear();m.grace=max(m.grace,m.span+.08)
 m.gust=s.rank.wings>0?3.5+1.4*s.rank.wings:0
 return true
}
export function stepMotion(m,s,dt,move){
 m.cool=max(0,m.cool-dt);m.grace=max(0,m.grace-dt);m.flash=max(0,m.flash-dt)
 if(!m.boost)return 0
 const step=min(m.boost,dt),rate=15+1.4*s.rank.legs
 // Short substeps retain collision and let a charge cross a narrow pickup cleanly.
 for(let left=step;left>0;left-=.022){
   const d=min(left,.022)*rate
   s.pos=move(s.pos,sin(m.turn)*d,cos(m.turn)*d)
 }
 s.heading=m.turn
 m.boost=max(0,m.boost-step)
 return sin(Math.PI*m.boost/m.span)*(.61+.37*s.rank.legs)
}
export function rushObjective(s,touch){
 const r=s.rush
 const close=r.wave&&!r.waveHit&&Math.abs(hypot(...s.pos)-r.wave)<4
 const hint=!r.started?(touch?'Steer with the stick. Dash through pearls.':'WASD or arrows to move · Space to dash'):
   close?'Wave! Dash through it or hold Brace.':
   r.stage===3?'Bring Pip to the green beacon on the beach!':
   ['Run through gold pearls. Dash into a hunter!','Catch blue pearls. Dash across the foam.','Grab pink pearls. Brace as hunters strike.'][r.stage]
 return [(r.king?'King Tide':waves[r.stage])+' · '+r.total+'/12',hint,Math.ceil(r.clock)+'s']
}
