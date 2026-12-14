import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,dist,fresh,ready,strike} from '../src/campaign.js'
import {closest,dash,motion,nextWave,pearls,points,stepMotion,stepRush,thresholds,tideHit,wildFamily} from '../src/rush.js'

const run=()=>{
 const s=wildFamily(42)
 s.rush.started=true
 return s
}
const move=([x,z],dx,dz)=>[x+dx,z+dz]
function collect(s){
 s.pos=closest(s)
 return stepRush(s,.125)
}
function grow(s,trait){
 const target=thresholds[s.rush.stage]
 assert.ok(s.rush.total<target)
 for(let i=s.rush.total;i<target-1;i++)assert.equal(collect(s),'pearl')
 assert.equal(collect(s),'grow')
 assert.ok(advance(s,trait))
 assert.ok(nextWave(s))
}

test('Waiting to start costs no time, and repeated contact pays for a pearl once',()=>{
 const s=wildFamily(42),r=s.rush
 s.pos=closest(s)
 assert.deepEqual(s.pos,[0,13])
 s.hp=80;s.breath=60
 assert.equal(stepRush(s,20),'')
 assert.equal(r.clock,75)
 assert.equal(r.total,0)
 r.started=true
 assert.equal(stepRush(s,.25),'pearl')
 assert.deepEqual([r.score,s.hp,s.breath],[100,85,82])
 assert.equal(stepRush(s,.25),'')
 assert.deepEqual([r.total,r.score,s.hp,s.breath],[1,100,85,82])
 assert.ok(dist(closest(s),s.pos)>1.53)
 assert.equal(pearls(wildFamily(42).rush).length,5)
})

test('Each goal at 3, 7 and 12 freezes the run until one inheritance is selected',()=>{
 const s=run(),r=s.rush
 assert.deepEqual(thresholds,[3,7,12])
 for(const [stage,trait] of ['legs','armor','wings'].entries()){
   assert.equal(nextWave(s),false)
   for(let i=r.total;i<thresholds[stage]-1;i++){
     assert.equal(collect(s),'pearl')
     assert.equal(ready(s),false)
   }
   assert.equal(collect(s),'grow')
   assert.equal(s.meals,3)
   assert.equal(ready(s),true)
   assert.equal(nextWave(s),false)
   assert.equal(advance(s,'invalid'),false)
   // A spare pearl and wave can overlap the player while the picker is open.
   s.pos=closest(s)
   r.wave=Math.hypot(...s.pos);r.waveHit=false
   const before=structuredClone(s)
   assert.equal(stepRush(s,7),'')
   assert.equal(tideHit(s,false,false),'')
   assert.deepEqual(s,before)
   assert.equal(advance(s,trait),true)
   assert.equal(advance(s,trait),false)
   assert.equal(nextWave(s),true)
   assert.equal(nextWave(s),false)
   assert.deepEqual([s.gen,r.stage,s.meals,s.rank[trait]],[stage+2,stage+1,0,1])
   assert.deepEqual(r.taken,[])
   assert.equal(r.wave,0)
 }
 assert.equal(r.best,8)
 assert.equal(r.score,6800)
 assert.equal(r.clock,73.5)
 assert.deepEqual(closest(s),[0,17])
})

test('Moving pearls remember their identity as the tide rises and the combo expires',()=>{
 const s=run(),r=s.rush
 grow(s,'fins')
 const [first,other]=pearls(r)
 s.pos=first.p
 assert.equal(stepRush(s,.1),'pearl')
 const score=r.score,tide=s.tide
 for(let i=0;i<51;i++){
   assert.equal(stepRush(s,.1),'')
   assert.ok(!pearls(r).some(p=>p.i===first.i))
 }
 assert.ok(s.tide>tide)
 assert.notDeepEqual(pearls(r)[0].p,other.p)
 assert.deepEqual([r.total,r.score,r.chain,r.streak,r.best],[4,score,0,0,4])
 assert.equal(collect(s),'pearl')
 assert.equal(r.last,100)
})

test('An advancing wave gives one dodge reward and a second wave can be braced',()=>{
 const s=run(),r=s.rush,m=motion()
 grow(s,'wings')
 s.pos=[0,14]
 // Let the first wave actually catch up from the centre of the pool.
 for(let frame=0;frame<180 && r.wave<12.6;frame++){
   assert.equal(stepRush(s,.05),'')
   assert.equal(tideHit(s,false,false),'')
 }
 assert.ok(r.wave>=12.6)
 assert.ok(dash(m,s,Math.PI))
 const score=r.score
 stepMotion(m,s,.05,move)
 stepRush(s,.05)
 assert.equal(tideHit(s,m.boost>0,false),'ride')
 assert.equal(tideHit(s,true,true),'')
 assert.deepEqual([r.perfect,r.score,s.hp],[1,score+75,100])
 let result=''
 s.breath=3
 for(let frame=0;frame<200 && !result;frame++){
   stepRush(s,.05)
   result=tideHit(s,false,true)
 }
 assert.equal(result,'ride')
 assert.deepEqual([r.perfect,s.hp],[2,100])
})

test('Low breath breaks a brace and combo, while inherited armor reduces the injury',()=>{
 for(const trait of ['armor','legs']){
   const s=run(),r=s.rush
   grow(s,trait)
   s.breath=2.9
   r.wave=Math.hypot(...s.pos)
   assert.equal(tideHit(s,false,true),'hurt')
   assert.equal(tideHit(s,false,true),'')
   assert.deepEqual([s.hp,r.chain,r.streak,r.best],[trait==='armor'?89:87,0,0,3])
   assert.equal(points(r,75),75)
   r.waveHit=false
   s.hp=1
   assert.equal(tideHit(s,false,false),'hurt')
   assert.equal(s.hp,0)
 }
})

test('Dash traits affect travel, leap height, recharge and gusts without skipping collision steps',()=>{
 function measure(traits,dt){
   const s=run(),m=motion()
   for(const trait of traits)grow(s,trait)
   const start=s.pos
   assert.ok(dash(m,s,Math.PI/2))
   const cooldown=m.cool
   m.targets.add(0)
   assert.equal(dash(m,s,0),false)
   assert.ok(m.targets.has(0))
   let peak=0
   for(let frame=0;frame<60 && m.boost>0;frame++)peak=Math.max(peak,stepMotion(m,s,dt,(p,x,z)=>{
     assert.ok(Math.hypot(x,z)<.45)
     return move(p,x,z)
   }))
   assert.equal(m.boost,0)
   assert.equal(s.heading,Math.PI/2)
   assert.equal(dash(m,s,0),false)
   stepMotion(m,s,cooldown,move)
   assert.ok(dash(m,s,0))
   assert.equal(m.targets.size,0)
   return {travel:dist(start,s.pos),peak,cooldown,gust:m.gust}
 }
 const base=measure([],1/60)
 const evolved=measure(['legs','fins','wings'],1/60)
 const slow=measure(['legs','fins','wings'],.075)
 assert.ok(evolved.travel>base.travel && evolved.peak>base.peak)
 assert.ok(evolved.cooldown<base.cooldown)
 assert.ok(base.gust===0 && evolved.gust>0)
 assert.ok(Math.abs(slow.travel-evolved.travel)<1e-6)
})

test('A hunter stays dead through rush evolution while the story repopulates its territory',()=>{
 for(const s of [run(),fresh()]){
   const h=s.hunters[0]
   s.pos=[...h.pos]
   for(let i=0;i<3;i++)assert.equal(strike(s,h),1)
   assert.equal(strike(s,h),2)
   assert.equal(strike(s,h),0)
   if(s.rush)grow(s,'armor')
   else {
     s.pos=[0,17];s.meals=3
     assert.ok(advance(s,'armor'))
   }
   assert.equal(h.hp,s.rush?0:100)
   assert.equal(s.kills,1)
 }
})

test('The final beacon pays its time and health bonus once, with timeout taking priority at zero',()=>{
 for(const ending of ['win','timeout']){
   const s=run(),r=s.rush
   for(const trait of ['legs','armor','wings'])grow(s,trait)
   const score=r.score
   s.hp=72
   s.pos=closest(s)
   r.clock=ending==='win'?14.25:.25
   r.wave=15.8
   assert.equal(stepRush(s,.25),ending)
   assert.equal(r.finished,ending)
   assert.equal(r.clock,ending==='win'?14:0)
   assert.equal(r.score,score+(ending==='win'?426:0))
   const final=structuredClone(s)
   assert.equal(tideHit(s,true,false),'')
   assert.equal(stepRush(s,1),'')
   assert.deepEqual(s,final)
 }
})


test('King Tide runs a separate faster clock and shorter combo with early waves',()=>{
 const night=wildFamily(9,true),day=wildFamily(9)
 for(const s of [night,day]){
   s.rush.started=true
   s.pos=[0,13]
   assert.equal(stepRush(s,.1),'pearl')
   s.pos=[0,17]
 }
 assert.equal(night.rush.chain,3.75)
 assert.equal(day.rush.chain,5)
 for(let i=0;i<135;i++){
   stepRush(night,.05)
   stepRush(day,.05)
 }
 assert.ok(night.rush.wave>0)
 assert.equal(day.rush.wave,0)
 assert.equal(stepRush(night,39),'timeout')
 assert.ok(day.rush.clock>60)
})

test('A story wave penalizes once, survives a reload and rewards a well-timed dash',async()=>{
 const {escapeSurge}=await import('../src/rush.js')
 const {deadline,startEscape}=await import('../src/campaign.js')
 const s=Object.assign(fresh(),{gen:4,towers:2,wood:2,charted:true})
 assert.ok(startEscape(s,'west'))
 s.remaining=deadline(s)-3
 s.pos=[0,34]
 assert.equal(escapeSurge(s,false),'delay')
 assert.equal(s.remaining,deadline(s)-5)
 const again=JSON.parse(JSON.stringify(s))
 again.pos=[0,48.5]
 assert.equal(escapeSurge(again,false),'')
 again.remaining=deadline(s)-10
 again.pos=[0,34]
 again.breath=20
 assert.equal(escapeSurge(again,true),'ride')
 assert.equal(again.breath,100)
 assert.equal(again.remaining,deadline(s)-10)
})
