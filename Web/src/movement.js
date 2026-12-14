import {dist,nearest} from './campaign.js'
const {min,max,sin,cos}=Math

export function motion(){
  return {boost:0,span:0,turn:0,flash:0,settle:0,pace:0,braced:0}
}

// Rates per second at full stick deflection. Clamp old save data to the
// playable ranks before applying a movement cost.
const level=n=>Number.isFinite(n)?min(3,max(0,n)):0
export function travel(rank,swimming,fast,guard){
  const legs=level(rank?.legs),fins=level(rank?.fins)
  const pace=swimming
    ? 3.65*(.64+.2*fins)-.10*legs
    : 3.65+.54*legs-.11*fins
  if(guard)return {speed:pace*.48,breath:-4}
  if(!fast)return {speed:pace,breath:14}
  const wings=level(rank?.wings),armor=level(rank?.armor)
  const speed=pace*(1.7+.09*wings-.075*armor)
  const breath=-13+legs-wings+(level(rank?.star)>1?3:0)
  return {speed,breath}
}

// A bound carries the animal in its takeoff direction. The ground resolver
// still checks the entire path, and the animal remains vulnerable in the air.
export function bound(m,s,yaw,running){
  if(m.boost||m.settle||s.breath<16)return false
  s.breath-=16
  m.turn=yaw
  m.span=m.boost=.5+.04*s.rank.legs+.08*s.rank.wings
  m.pace=(running?6.45:4.35)+.52*s.rank.legs
  s.heading=yaw
  return true
}
export function stepMotion(m,s,dt,move){
  m.flash=max(0,m.flash-dt)
  m.settle=m.settle-dt<1e-9?0:m.settle-dt
  if(!m.boost)return 0
  const step=min(m.boost,dt)
  for(let left=step;left>0;left-=.026){
    const d=min(left,.026)*m.pace
    s.pos=move(s.pos,sin(m.turn)*d,cos(m.turn)*d)
  }
  m.boost-=step
  if(m.boost<1e-9){m.boost=0;m.settle=max(0,.26-(dt-step))}
  const f=m.boost/m.span
  return 4*f*(1-f)*(.43+.115*s.rank.legs)
}

// Pip approaches the shrub from one side, leaving room for the parent.
export function meal(s,fruit){
  const i=nearest(s,fruit)
  if(i<0||dist(s.pos,fruit[i])>2.48||s.gen>=4||s.meals>=3)return null
  const p=fruit[i],dx=p[0]-s.pos[0],dz=p[1]-s.pos[1]
  const a=dx||dz?Math.atan2(dx,dz):s.heading
  const space=max(.81,1.52-dist(s.pos,p))
  return {i,p,a,side:[p[0]-space*cos(a),p[1]+space*sin(a)],elapsed:0}
}
export function share(s,meal,pip,dt,disturbed){
  if(disturbed||dist(s.pos,meal.p)>2.5||s.eaten.includes(meal.i))return 'stop'
  if(dist(pip,meal.p)>1.85)return 'wait'
  meal.elapsed+=dt
  if(meal.elapsed<1.65-1e-9)return 'eat'
  s.eaten.push(meal.i)
  s.meals++
  s.hp=min(100,s.hp+15)
  return 'done'
}

// A first swim in the pond prepares Pip for flooded trails. The first
// hesitation is brief even if the player doesn't call or changes course.
export function crossing(s,m,dt,adultWet,pipWet,called){
  if(s.swam||s.rank.fins||s.won)return 'follow'
  if(adultWet&&pipWet){
    s.swam=true
    return 'learned'
  }
  if(!s.route||!adultWet)return 'follow'
  if(called)m.waited=true
  if(m.waited)return 'follow'
  const before=m.hesitate||0
  m.hesitate=before+dt
  if(m.hesitate>=2.8){m.waited=true;return 'follow'}
  return before?'wait':'listen'
}
