import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,dist,fresh,ready} from '../src/campaign.js'
import {scent,skirmish} from '../src/hunt.js'
import {dash,motion,stepMotion,wildFamily} from '../src/rush.js'

// A flat patch of shore beside the first den. Keep the same movement and
// contact order as gameplay, including the last partial step of each dash.
function encounter({rush=false,gap=4,dt=1/60}={}){
  const s=rush?wildFamily(42):fresh(), m=motion(), h=s.hunters[0]
  if(rush)s.rush.started=true
  s.pos=[h.pos[0],h.pos[1]+gap]
  h.cool=0
  const events=[]
  const move=([x,z],dx,dz)=>[x+dx,z+dz]
  function tick(input={}){
    stepMotion(m,s,dt,move)
    return skirmish(s,m,dt,input,move,(kind,foe,killed,amount)=>events.push({kind,foe,killed,amount}))
  }
  function until(done,input={}){
    for(let frame=0;frame<Math.ceil(3/dt)&&!done();frame++)tick(input)
    assert.ok(done(),'Expected combat transition within three seconds')
  }
  return {s,m,h,tick,until,events}
}

test('A sideways dash clears the announced lane without redirecting the lunge',()=>{
  for(const dt of [1/60,.075]){
    const {s,m,h,tick,until,events}=encounter({dt})
    assert.equal(tick(),h)
    const endpoint=[...h.aim]
    assert.ok(endpoint[1]>s.pos[1])
    assert.ok(dash(m,s,Math.PI/2))
    until(()=>h.lunge>0)
    assert.equal(m.grace,0,'the dodge must work after invulnerability expires')
    assert.deepEqual(h.aim,endpoint)
    until(()=>h.lunge===0)
    assert.ok(dist(h.pos,endpoint)<1e-6)
    assert.ok(h.cool>0)
    assert.equal(s.hp,100)
    assert.deepEqual(events.map(e=>e.kind),['alert'])
  }
})

test('A late brace counters, staggers, restores breath and refunds the dash',()=>{
  const {s,h,m,until,events}=encounter({rush:true})
  s.breath=40
  m.cool=2.6
  until(()=>h.lunge>0)
  assert.ok(m.cool>0)
  until(()=>!h.lunge,{guard:true})
  assert.equal(s.hp,100)
  assert.equal(s.breath,56)
  assert.equal(h.hp,67)
  assert.ok(h.stun>1)
  assert.equal(s.rush.score,100)
  assert.equal(events.at(-1).kind,'counter')
  assert.ok(dash(m,s,0))
})

test('Holding brace early blocks for chip damage. An unblocked rush hit breaks the streak',()=>{
  for(const guard of [true,false]){
    const {s,h,m,until,events}=encounter({rush:true})
    s.rank.armor=2
    s.rush.chain=4
    s.rush.streak=3
    until(()=>s.hp<100,{guard})
    assert.equal(s.hp,guard?96:82)
    assert.equal(h.hp,100)
    assert.ok(m.grace>0&&m.flash>0)
    assert.equal(events.at(-1).kind,guard?'block':'hurt')
    assert.equal(s.rush.streak,guard?3:0)
    assert.equal(s.rush.chain,guard?4:0)
  }
})

test('One dash strikes a hunter once, interrupts the windup and scores one combo hit',()=>{
  const {s,m,h,tick,until,events}=encounter({rush:true})
  tick()
  assert.ok(h.attack>0)
  s.rush.streak=1
  s.rush.chain=3
  assert.ok(dash(m,s,Math.PI))
  until(()=>h.hp<100)
  assert.ok(m.boost>0)
  tick({bite:true})
  until(()=>!m.boost)
  assert.equal(h.hp,67)
  assert.equal(h.attack,0)
  assert.ok(h.stun>0)
  assert.equal(s.rush.streak,2)
  assert.equal(s.rush.score,110)
  assert.deepEqual(events.filter(e=>e.kind==='dash').map(e=>e.amount),[110])
  assert.equal(dash(m,s,Math.PI),false)
})

test('Bite cooldown prevents repeat damage. A shore kill grants one evolution and keeps meals',()=>{
  const {s,h,tick,events}=encounter({gap:2.6,dt:.05})
  s.meals=2
  h.hp=52
  tick({bite:true})
  for(let i=0;i<10;i++)tick({bite:true})
  assert.equal(h.hp,26)
  assert.equal(s.breath,90)
  assert.equal(tick({bite:true}),null)
  assert.equal(h.hp,0)
  assert.equal(h.attack,0)
  assert.equal(h.lunge,0)
  assert.equal(s.kills,1)
  assert.ok(ready(s))
  assert.ok(advance(s,'legs'))
  assert.equal(s.meals,2)
  assert.equal(advance(s,'legs'),false)
  for(let i=0;i<40;i++)assert.equal(tick(),null)
  assert.equal(h.death,0)
  assert.equal(events.filter(e=>e.killed).length,1)
  assert.equal(s.hp,100)
})

test('A lethal rush dash removes the threat and grants score without campaign growth',()=>{
  const {s,h,m,tick,until,events}=encounter({rush:true})
  h.hp=33
  tick()
  assert.ok(dash(m,s,Math.PI))
  until(()=>!h.hp)
  assert.equal(tick(),null)
  assert.equal(s.rush.score,180)
  assert.equal(s.kills,1)
  assert.equal(ready(s),false)
  assert.equal(events.filter(e=>e.killed).length,1)
})

test('A lethal lunge ends combat before a simultaneous bite can revive the player',()=>{
  for(const rush of [false,true]){
    const {s,h,tick,until,events}=encounter({rush,gap:2.4})
    s.hp=1
    h.hp=5
    until(()=>h.lunge>0)
    assert.equal(tick({bite:true}),null)
    assert.equal(s.hp,0)
    assert.equal(tick({bite:true}),null)
    assert.equal(h.hp,5)
    assert.equal(s.kills,0)
    assert.equal(ready(s),false)
    assert.equal(s.rush?.score??0,0)
    assert.deepEqual(events.map(e=>e.kind),['alert','hurt'])
  }
})

test('Scent calls the nearest live hunter once and respects other objectives',()=>{
  const {s,h}=encounter({gap:10})
  assert.equal(scent(s),true)
  assert.ok(h.alert>0)
  assert.equal(scent(s),false)
  assert.equal(scent(wildFamily()),false)
  for(const state of [{track:'star'},{gen:4},{won:true}]){
    assert.equal(scent(Object.assign(encounter().s,state)),false)
  }
})
