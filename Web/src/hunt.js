import {dens,dist,strike} from './campaign.js'
import {points} from './rush.js'

const {min,max,hypot,atan2,sin,cos}=Math
const face=(p,q)=>atan2(q[0]-p[0],q[1]-p[1])
const approach=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u

// Once the hunter crouches, the end of its charge no longer tracks the player.
function crouch(h,s){
 const a=face(h.pos,s.pos)
 const d=dist(h.pos,s.pos)+1.08
 h.aim=[h.pos[0]+sin(a)*d,h.pos[1]+cos(a)*d]
 h.delay=s.rush?.king?.73:s.rush?.stage>=2?.86:1.08
 h.attack=h.delay
 h.angle=a
}
function stagger(h,n){
 h.stun=n;h.attack=h.lunge=0;h.cool=max(1,h.cool||0)
}
export function scent(s){
 if(s.rush||s.gen>=4||s.track||s.won)return false
 let best=Infinity,foe
 for(const h of s.hunters){
   const d=dist(h.pos,s.pos)
   if(h.hp>0&&d<best&&d<23){foe=h;best=d}
 }
 if(!foe||foe.alert>0)return false
 foe.alert=14
 return true
}

// The renderer consumes the pose, warning and impact events produced by this step.
export function skirmish(s,m,dt,input,move,event){
 if(s.hp<=0)return null
 const r=s.rush
 let close=null,range=12,threat=null
 const guard=input.guard&&s.breath>2
 m.braced=guard?(m.braced||0)+dt:0
 m.bite=max(0,(m.bite||0)-dt)
 const hit=(h,kind)=>{
   const result=strike(s,h,kind!=='bite')
   if(!result)return
   if(kind==='bite'){
     m.bite=.51;s.heading=face(s.pos,h.pos)
   }else{
     stagger(h,kind==='counter'?1.6:.91)
     if(kind==='counter'){m.cool=0;m.grace=.45;s.breath=min(100,s.breath+16)}
   }
   if(result===2){
     h.death=1
     stagger(h,0)
     if(!r&&s.gen<4&&!s.track&&!s.won)s.huntMedal=true
   }
   const amount=result===2?180:kind==='counter'?100:kind==='dash'?55:0
   const earned=amount?points(r,amount):0
   event(kind,h,result===2,earned)
 }
 for(const [i,h] of s.hunters.entries()){
   h.action='idle'
   h.death=max(0,(h.death||0)-dt)
   if(h.hp<=0)continue
   const gap=dist(h.pos,s.pos)
   if(!Number.isFinite(h.angle))h.angle=face(h.pos,s.pos)
   h.alert=max(0,(h.alert||0)-dt)
   h.cool=max(0,h.cool-dt)
   h.stun=max(0,(h.stun||0)-dt)
   const near=!s.route&&!input.protected&&(r?
      r.started&&gap<(r.king?17:12)+r.stage*2.3&&(r.king||i<=r.stage+1||r.stage>=2):
      (h.alert>0||gap<9&&dist(h.pos,dens[i])<16))
   if(!near){h.attack=h.lunge=0}
   // A one-shot gust accompanies wind sails. A single dash can strike each foe once.
   if(m.gust>0&&gap<m.gust){stagger(h,.9);event('gust',h)}
   if(m.boost>0&&gap<=2.56&&!m.targets.has(i)){
     m.targets.add(i);hit(h,'dash')
     if(!h.hp)continue
   }
   if(gap<range&&!s.route){range=gap;close=h}
   if(h.stun)continue
   if(near&&h.attack>0&&h.aim){
     h.attack=max(0,h.attack-dt)
     h.action='brace'
     if(!h.attack){h.lunge=.29;h.length=dist(h.aim,h.pos)}
     else if(!threat||h.attack<threat.attack)threat=h
   }else if(near&&h.lunge>0){
     const step=min(h.lunge,dt)*h.length/.29
     h.lunge=max(0,h.lunge-dt)
     h.action='bite'
     h.pos=move(h.pos,sin(h.angle)*step,cos(h.angle)*step)
     if(dist(h.pos,s.pos)<2.45){
       h.lunge=0
       if(!m.grace){
         if(guard&&m.braced<=.59)hit(h,'counter')
         else{
           m.grace=.94;m.flash=.24
           const lost=guard?4:max(7,(r?24:17)-3*s.rank.armor)
           s.hp=max(0,s.hp-lost)
           if(r&&!guard)r.streak=r.chain=0
           event(guard?'block':'hurt',h,false,lost)
           if(!s.hp)return null
         }
       }
     }
     if(!h.lunge)h.cool=1.05
   }else if(near&&gap<=4.9&&!h.cool){
     crouch(h,s);event('alert',h);threat=h
   }else{
     const dest=near?s.pos:r?null:dens[i]
     if(!dest)continue
     const d=dist(h.pos,dest)
     if(near||d>.35)h.angle=approach(h.angle,face(h.pos,dest),min(1,dt*10))
     if(d>(near?2.28:.36)){
       const v=min(d,dt*(near?(r?(r.king?4.26:3.5)+.49*r.stage:4.3):2.05))
       h.pos=move(h.pos,sin(h.angle)*v,cos(h.angle)*v)
       h.action=near?'run':'walk'
     }
   }
 }
 m.gust=0
 if(input.bite&&!m.bite&&!m.boost){
   if(!close||range>3.05)event('miss')
   else if(s.breath<10)event('tired')
   else hit(close,'bite')
 }
 for(const h of s.hunters){
   const d=dist(h.pos,s.pos)
   if(!h.hp||d>=1.86||m.boost)continue
   const a=d===0?h.angle+Math.PI:face(s.pos,h.pos)
   h.pos=move(h.pos,(1.86-d)*sin(a),(1.86-d)*cos(a))
 }
 return threat?.hp>0?threat:close?.hp>0&&dist(close.pos,s.pos)<8.2?close:null
}
