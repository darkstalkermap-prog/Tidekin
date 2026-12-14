import test from 'node:test'
import assert from 'node:assert/strict'
import {dist,fresh,ready} from '../src/campaign.js'
import {scent,skirmish} from '../src/hunt.js'
import {ground} from '../src/world.js'

const open=([x,z],dx,dz)=>[x+dx,z+dz]
function encounter(gap=4,dt=1/60,move=open){
  const s=fresh(),m={boost:0},h=s.hunters[0]
  s.pos=[h.pos[0],h.pos[1]+gap]
  const events=[]
  function tick(input={}){
    return skirmish(s,m,dt,input,move,(kind,foe,killed,amount)=>events.push({kind,foe,killed,amount}))
  }
  function until(done,input={}){
    for(let frame=0;frame<Math.ceil(6/dt)&&!done();frame++)tick(input)
    assert.ok(done(),'Expected behavior change within six seconds')
  }
  return {s,m,h,tick,until,events}
}

test('Running carries farther than walking. Quietly leaving the last sound breaks contact',()=>{
  const {s,h,tick,until}=encounter(10)
  assert.equal(tick({moving:true}),null)
  assert.equal(tick({speed:true}),null)
  assert.equal(tick({moving:true,speed:true}),h)
  assert.equal(h.behavior,'pursue')
  const heard=[...s.pos]
  s.pos[0]+=5
  tick({moving:true})
  assert.equal(h.behavior,'search')
  assert.deepEqual(h.lastSeen,heard)
  until(()=>!h.alert,{moving:true})
  assert.equal(h.behavior,'return')
  assert.equal(h.lastSeen,null)
  assert.equal(s.hp,100)
})

test('A walking family draws cautious stalking. Bracing is quieter and splashing is louder',()=>{
  const stalk=encounter(6)
  stalk.tick({moving:true})
  assert.equal(stalk.h.behavior,'stalk')
  assert.equal(encounter(6).tick({moving:true,guard:true}),null)
  const bank=encounter(8)
  assert.equal(bank.tick({moving:true,wading:true}),bank.h)
})

test('A feeding attracts investigation at the meal site without revealing the new location',()=>{
  const {s,h,tick,until}=encounter(12)
  const meal=[...s.pos]
  assert.equal(scent(s),true)
  s.pos[0]-=10
  tick()
  assert.equal(h.behavior,'search')
  assert.deepEqual(h.lastSeen,meal)
  until(()=>!h.alert)
  assert.ok(dist(h.pos,meal)<1)
  assert.equal(s.hp,100)
  const second=encounter(12)
  second.tick({feeding:true})
  assert.equal(second.h.behavior,'search')
  assert.equal(scent(encounter(16).s),false)
})

test('The deep pond separates two shallow banks, even when prey runs or feeds',()=>{
  const {s,h,tick}=encounter()
  h.pos=[2.1,6.6]
  s.pos=[-2.1,6.6]
  assert.ok(ground(...h.pos)>-.55&&ground(...s.pos)>-.55&&ground(0,6.6)<-.55)
  assert.equal(scent(s),false)
  assert.equal(tick({moving:true,speed:true}),null)
  assert.equal(h.lastSeen,null)
  assert.equal(h.attack,0)
})

test('The hunter stops at deep water during a committed charge',()=>{
  const {s,h,tick,until}=encounter()
  h.pos=[0,8.4]
  s.pos=[0,7.1]
  tick()
  assert.ok(h.attack>0)
  s.pos=[0,6.4]
  until(()=>h.lunge>0)
  until(()=>!h.lunge)
  assert.ok(ground(...h.pos)>=-.55)
  assert.equal(s.hp,100)
})

test('A solid obstacle blocks a bite and stops a charge even after the warning',()=>{
  let wall=false
  const {s,h,tick,until,events}=encounter(2.6,.05,(p,x,z)=>{
    const q=open(p,x,z)
    if(wall&&q[1]>14&&q[1]<15)q[1]=p[1]<14?14:15
    return q
  })
  tick()
  wall=true
  tick({bite:true})
  assert.equal(events.at(-1).kind,'miss')
  until(()=>h.lunge>0)
  until(()=>!h.lunge)
  assert.ok(h.pos[1]<=14)
  assert.equal(h.hp,100)
  assert.equal(s.hp,100)
})

test('A sideways leap clears the committed lane. Leaping in reach neither hits nor protects',()=>{
  for(const dt of [1/60,.075]){
    const {s,m,h,tick,until}=encounter(4,dt)
    assert.equal(tick(),h)
    assert.equal(h.action,'brace')
    const endpoint=[...h.aim]
    s.pos[0]+=4
    until(()=>h.lunge>0)
    assert.deepEqual(h.aim,endpoint)
    until(()=>!h.lunge)
    assert.ok(dist(h.pos,endpoint)<1e-6)
    assert.equal(s.hp,100)
    assert.ok(h.cool>0)
    assert.equal(m.boost,0)
  }
  const direct=encounter(2.4)
  direct.until(()=>direct.h.lunge>0)
  direct.m.boost=.24
  direct.tick()
  assert.ok(direct.s.hp<100)
  assert.equal(direct.h.hp,100)
})

test('A late brace counters and stuns. Holding too soon only reduces the wound',()=>{
  const late=encounter()
  late.until(()=>late.h.lunge>0)
  late.until(()=>!late.h.lunge,{guard:true})
  assert.equal(late.s.hp,100)
  assert.ok(late.h.stun>1)
  assert.equal(late.events.at(-1).kind,'counter')
  assert.equal(late.events.at(-1).amount,100-late.h.hp)
  const early=encounter()
  early.until(()=>early.s.hp<100,{guard:true})
  assert.equal(early.s.hp,96)
  assert.equal(early.h.hp,100)
  assert.equal(early.events.at(-1).kind,'block')
})

test('Bite cooldown prevents repeat hits. A dead hunter is no threat and grants no evolution',()=>{
  const {s,h,tick,events}=encounter(2.6,.05)
  s.meals=2
  h.hp=52
  tick({bite:true})
  for(let i=0;i<10;i++)tick({bite:true})
  assert.equal(h.hp,26)
  assert.equal(tick({bite:true}),null)
  assert.equal(h.hp,0)
  assert.equal(h.attack,0)
  assert.equal(h.lunge,0)
  assert.equal(s.kills,1)
  assert.equal(ready(s),false)
  assert.equal(s.meals,2)
  for(let i=0;i<40;i++)assert.equal(tick(),null)
  assert.equal(h.death,0)
  assert.equal(events.filter(e=>e.killed).length,1)
})

test('A lethal lunge prevents a queued bite from reviving the player',()=>{
  const {s,h,tick,until,events}=encounter(2.4)
  s.hp=1
  h.hp=5
  until(()=>h.lunge>0)
  assert.equal(tick({bite:true}),null)
  assert.equal(s.hp,0)
  assert.equal(h.hp,5)
  assert.deepEqual(events.map(e=>e.kind),['alert','hurt'])
})

test('Old hunters missing cooldown and lane data do not blindly track or charge',()=>{
  const {s,h,tick}=encounter(10)
  s.hunters[0]={hp:h.hp,pos:h.pos,alert:14,attack:.3,lunge:.2}
  assert.equal(tick(),null)
  const old=s.hunters[0]
  assert.equal(old.alert,0)
  assert.equal(old.attack,0)
  assert.equal(old.lunge,0)
  assert.ok(Number.isFinite(old.cool)&&old.pos.every(Number.isFinite))
})
