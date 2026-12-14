import {dens,dist,strike} from './campaign.js'
import {ground} from './world.js'

const {min,max,ceil,atan2,sin,cos}=Math
const face=(p,q)=>atan2(q[0]-p[0],q[1]-p[1])
const approach=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
const timer=n=>Number.isFinite(n)?max(0,n):0
const deep=(x,z)=>ground(x,z)<-.55
const windup=1.05, flight=.31

// Test the full line, not just its endpoints. The same collision resolver
// used for walking accounts for tree trunks, rocks and built structures.
function clear(a,b,move){
 const n=max(1,ceil(dist(a,b)/.34))
 for(let i=1;i<=n;i++){
   const dx=(b[0]-a[0])*i/n,dz=(b[1]-a[1])*i/n
   const x=a[0]+dx,z=a[1]+dz
   if(deep(x,z))return false
   if(move){
     const [u,v]=move(a,dx,dz)
     if((x-u)**2+(z-v)**2>.0001)return false
   }
 }
 return true
}
function remember(h,p,seconds){
 h.lastSeen=[...p]
 h.alert=seconds
}
function forget(h){
 h.alert=0
 h.lastSeen=null
}
function cancel(h){
 h.attack=h.lunge=0
 h.aim=null
}

// Feeding leaves a smell at the meal, not a live fix on the family.
export function scent(s){
 if(s.route||s.hp<=0||deep(...s.pos))return false
 let found=false
 for(const h of s.hunters){
   if(h.hp<=0||dist(h.pos,s.pos)>14||!clear(h.pos,s.pos))continue
   remember(h,s.pos,5.5)
   found=true
 }
 return found
}

function crouch(h,s){
 const a=face(h.pos,s.pos),d=dist(h.pos,s.pos)+.95
 h.aim=[h.pos[0]+sin(a)*d,h.pos[1]+cos(a)*d]
 h.delay=h.attack=windup
 h.angle=a
 h.behavior='crouch'
 h.action='brace'
}

// Older saves may contain an alert timer without a remembered position,
// or an attack without a lane. Neither should start a blind charge.
function prepare(h,dt){
 h.action='idle'
 h.behavior='idle'
 h.death=max(0,timer(h.death)-dt)
 h.cool=max(0,timer(h.cool)-dt)
 h.stun=max(0,timer(h.stun)-dt)
 h.alert=max(0,timer(h.alert)-dt)
 if(!h.alert||!point(h.lastSeen)||dist(h.lastSeen,h.pos)>24)forget(h)
 h.attack=timer(h.attack)
 h.lunge=timer(h.lunge)
 if(!point(h.aim)||dist(h.aim,h.pos)>6.5||h.attack>windup||h.lunge>flight)cancel(h)
 else if(h.attack)h.delay=windup
 if(!h.hp){cancel(h);forget(h)}
}

function follow(h,dest,speed,dt,move){
 const d=dist(h.pos,dest)
 if(d<.24)return
 const a=face(h.pos,dest),step=min(d,dt*speed)
 h.angle=approach(h.angle,a,min(1,dt*8))
 // Turn along the bank if the shortest way back to the den crosses water.
 const side=sin(a-face(h.pos,[0,0]))<0?-1:1
 for(const offset of [0,side*.85,side*1.68,-side*1.68]){
   const p=move(h.pos,sin(a+offset)*step,cos(a+offset)*step)
   if(dist(p,h.pos)<step*.12)continue
   if(deep(...p)&&!deep(...h.pos))continue
   h.pos=p
   h.action=speed>3?'run':'walk'
   return
 }
}

export function skirmish(s,m,dt,input,move,event){
 if(s.hp<=0)return null
 const guard=input.guard&&s.breath>2&&!m.boost
 m.braced=guard?timer(m.braced)+dt:0
 m.bite=max(0,timer(m.bite)-dt)
 m.recover=max(0,timer(m.recover)-dt)
 const safe=s.route||input.protected
 const hidden=deep(...s.pos)
 const loud=input.moving&&input.speed&&!guard
 const radius=loud?13:guard||!input.moving?4:input.wading?9:6.5
 let close=null,range=Infinity,threat=null
 if(input.feeding&&!safe)scent(s)
 function hit(h,kind){
   const before=h.hp
   const result=strike(s,h,kind==='counter')
   if(!result)return
   if(kind==='bite'){
     m.bite=.51
     s.heading=face(s.pos,h.pos)
   }else{
     h.stun=1.55
     h.behavior='recover'
     m.recover=.45
   }
   if(!h.hp){h.death=1;cancel(h);forget(h)}
   else remember(h,s.pos,2.2)
   event(kind,h,!h.hp,before-h.hp)
 }
 for(const [i,h] of s.hunters.entries()){
   prepare(h,dt)
   if(h.hp<=0)continue
   const home=dens[i],gap=dist(h.pos,s.pos)
   if(!Number.isFinite(h.angle))h.angle=face(h.pos,home)
   const inTerritory=dist(home,h.pos)<18||gap<3.05
   const visible=!safe&&!hidden&&inTerritory&&gap<=radius&&clear(h.pos,s.pos,move)
   if(safe||!inTerritory)forget(h)
   else if(visible)remember(h,s.pos,2.2)
   if(safe||h.stun)cancel(h)
   if(h.stun){
     h.behavior='recover'
   }else if(h.attack){
     // The hunter commits to the announced landing point even if prey turns.
     h.attack=max(0,h.attack-dt)
     h.action='brace'
     h.behavior='crouch'
     if(!h.attack)h.lunge=flight
   }else if(h.lunge){
     h.behavior='lunge'
     h.action='bite'
     const f=min(1,dt/h.lunge),a=h.pos
     const p=[a[0]+(h.aim[0]-a[0])*f,a[1]+(h.aim[1]-a[1])*f]
     h.lunge=max(0,h.lunge-dt)
     if(clear(a,p,move))h.pos=p
     else h.lunge=0
     if(!hidden&&dist(h.pos,s.pos)<2.3&&clear(h.pos,s.pos,move)){
       h.lunge=0
       if(!m.recover){
         if(guard&&m.braced<=.55)hit(h,'counter')
         else{
           m.recover=.94
           m.flash=.24
           const lost=min(s.hp,guard?4:max(7,17-3*s.rank.armor))
           s.hp-=lost
           event(guard?'block':'hurt',h,false,lost)
           if(!s.hp)return null
         }
       }
     }
     if(!h.lunge){h.cool=1.15;cancel(h)}
   }else if(visible&&gap<=4.6&&!h.cool){
     crouch(h,s)
     event('alert',h)
   }else if(visible){
     const pursue=gap<5.25||loud
     h.behavior=pursue?'pursue':'stalk'
     if(gap>2.28)follow(h,s.pos,pursue?4.45:2.05,dt,move)
   }else if(h.alert>0){
     // After losing contact, investigate only the last sound or smell.
     h.behavior='search'
     follow(h,h.lastSeen,2.25,dt,move)
   }else if(dist(h.pos,home)>.36){
     h.behavior='return'
     follow(h,home,1.85,dt,move)
   }

   if(!h.hp||safe||hidden)continue
   const d=dist(h.pos,s.pos)
   if(d<1.86&&!m.boost&&!h.attack&&!h.lunge){
     const a=d===0?h.angle+Math.PI:face(s.pos,h.pos)
     const p=move(h.pos,(1.86-d)*sin(a),(1.86-d)*cos(a))
     if(!deep(...p))h.pos=p
   }
   if((h.attack||h.lunge)&&(!threat||h.attack<threat.attack))threat=h
   if(d<range&&(d<=3.05||visible)&&clear(h.pos,s.pos,move)){
     range=d
     close=h
   }
 }
 if(input.bite&&!m.bite&&!m.boost&&!safe){
   if(!close||range>3.05)event('miss')
   else if(s.breath<10)event('tired')
   else hit(close,'bite')
 }
 return threat?.hp>0?threat:close?.hp>0?close:null
}
