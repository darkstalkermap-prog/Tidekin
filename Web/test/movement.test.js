import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,dist,fresh,nearest,ready} from '../src/campaign.js'
import {bound,meal,motion,share,stepMotion,crossing} from '../src/movement.js'

test('A shared pond swim carries over to flooded trails, including across a reload',()=>{
  const s=fresh()
  assert.equal(crossing(s,motion(),1,true,true,false),'learned')
  const again=JSON.parse(JSON.stringify(s))
  again.route='west'
  assert.equal(crossing(again,motion(),1,true,false,false),'follow')
})
test('The first crossing allows a reassuring call, swimming fins or a little patience',()=>{
  const s=fresh(),m=motion()
  s.route='east'
  assert.equal(crossing(s,m,.1,true,false,false),'listen')
  assert.equal(crossing(s,m,.1,true,false,false),'wait')
  assert.equal(crossing(s,m,.1,true,false,true),'follow')
  assert.equal(crossing(s,m,.1,true,false,false),'follow')
  assert.equal(crossing(s,motion(),3,true,false,false),'follow')
  s.rank.fins=1
  assert.equal(crossing(s,motion(),.1,true,false,false),'follow')
})

const shrubs=[[0,13],[-4.2,15],[4.7,16]]
const move=([x,z],dx,dz)=>[x+dx,z+dz]
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,
  'expected '+expected+', got '+actual)

test('Feeding uses the same ripe shrub as the family objective and gives Pip room',()=>{
  const s=fresh()
  assert.equal(meal(s,shrubs),null)
  s.pos=[-2.2,14.05]
  const target=meal(s,shrubs)
  assert.equal(target.i,nearest(s,shrubs))
  assert.equal(target.i,1)
  assert.ok(dist(target.side,target.p)<=1.85)
  assert.ok(dist(target.side,s.pos)>1.38)
  s.eaten.push(target.i)
  assert.equal(meal(s,shrubs).i,0)

  // Standing directly over a shrub leaves no direction vector to normalize.
  s.pos=[...shrubs[0]]
  const centered=meal(s,shrubs)
  assert.equal(centered.a,s.heading)
  assert.ok(centered.side.every(Number.isFinite))
  assert.ok(dist(centered.side,s.pos)>1.38 && dist(centered.side,s.pos)<1.85)
})

test('A late Pip gets the full feeding time and a shared shrub can only pay once',()=>{
  const s=fresh()
  s.pos=[0,15];s.hp=61
  const target=meal(s,shrubs)
  assert.equal(share(s,target,[0,14.86],4,false),'wait')
  assert.equal(target.elapsed,0)
  for(let frame=0;frame<98;frame++)
    assert.equal(share(s,target,target.side,1/60,false),'eat')
  assert.deepEqual([s.hp,s.meals,s.eaten],[61,0,[]])
  assert.equal(share(s,target,target.side,1/60,false),'done')
  assert.equal(share(s,target,target.side,2,false),'stop')
  assert.equal(meal(s,shrubs),null)
  assert.deepEqual([s.hp,s.meals,s.eaten],[76,1,[0]])
})

test('Threats and leaving the shrub interrupt even the last bite without consuming it',()=>{
  for(const disturbed of [true,false]){
    const s=fresh()
    s.pos=[0,15];s.hp=51
    const target=meal(s,shrubs)
    assert.equal(share(s,target,target.side,1.62,false),'eat')
    if(!disturbed)s.pos=[0,15.51]
    assert.equal(share(s,target,target.side,.06,disturbed),'stop')
    assert.deepEqual([s.hp,s.meals,s.eaten],[51,0,[]])
    s.pos=[0,15]
    const retry=meal(s,shrubs)
    assert.equal(retry.elapsed,0)
    assert.equal(share(s,retry,retry.side,.06,false),'eat')
  }
})

test('The third shared meal opens inheritance and harvested shrubs stay depleted',()=>{
  const s=fresh()
  s.hp=96
  for(const point of shrubs){
    s.pos=[...point]
    const target=meal(s,shrubs)
    assert.equal(ready(s),false)
    assert.equal(share(s,target,target.side,1.65,false),'done')
    assert.equal(s.hp,100)
  }
  const other=[[...s.pos]]
  assert.equal(ready(s),true)
  assert.equal(meal(s,[...shrubs,...other]),null)
  assert.equal(advance(s,'legs'),true)
  assert.equal(meal(s,shrubs),null)
  assert.deepEqual(s.eaten,[0,1,2])
  s.gen=4
  assert.equal(meal(s,[...shrubs,...other]),null)
})

test('A bound spends breath once and blocks a second takeoff until landing settles',()=>{
  const s=fresh(),m=motion()
  s.breath=15.99
  assert.equal(bound(m,s,.3,false),false)
  assert.equal(s.breath,15.99)
  s.breath=16
  assert.ok(bound(m,s,Math.PI/2,false))
  assert.equal(s.breath,0)
  s.breath=55
  assert.equal(bound(m,s,-.9,true),false)
  assert.equal(s.breath,55)
  assert.equal(m.turn,Math.PI/2)
  m.flash=.11
  near(stepMotion(m,s,.25,move),.43)
  assert.equal(m.flash,0)
  near(s.pos[0],4.35*.25)
  near(s.pos[1],17)
  assert.equal(stepMotion(m,s,.25,move),0)
  assert.equal(bound(m,s,0,true),false)
  stepMotion(m,s,.25,move)
  assert.equal(bound(m,s,0,true),false)
  stepMotion(m,s,.01,move)
  assert.equal(bound(m,s,0,true),true)
  assert.equal(s.breath,39)
})

test('Landing at half a second and distance travelled agree across frame rates',()=>{
  for(const fps of [20,30,60,120]){
    const s=fresh(),m=motion(),start=s.pos
    assert.ok(bound(m,s,Math.PI,true))
    for(let frame=1;frame<fps/2;frame++)
      assert.ok(stepMotion(m,s,1/fps,move)>0)
    assert.equal(stepMotion(m,s,1/fps,move),0)
    assert.equal(m.boost,0)
    near(m.settle,.26)
    near(dist(start,s.pos),6.45*.5)
  }
})

test('Legs raise the arc, wings prolong it and running covers more ground',()=>{
  function flight(legs,wings,running){
    const s=fresh(),m=motion(),start=s.pos
    Object.assign(s.rank,{legs,wings})
    assert.ok(bound(m,s,.71,running))
    const peak=stepMotion(m,s,m.span/2,move)
    assert.equal(stepMotion(m,s,m.span/2+.04,move),0)
    near(m.settle,.22)
    return {duration:m.span,peak,travel:dist(start,s.pos)}
  }
  const plain=flight(0,0,false),legs=flight(3,0,false)
  const wings=flight(3,3,false),run=flight(3,3,true)
  assert.ok(legs.peak>plain.peak && legs.travel>plain.travel)
  assert.ok(wings.duration>legs.duration && wings.travel>legs.travel)
  near(wings.peak,legs.peak)
  assert.ok(run.travel>wings.travel)
  near(run.duration,wings.duration)
})

test('A long frame still resolves obstacles along the entire bound',()=>{
  const s=fresh(),m=motion()
  s.rank.legs=3
  assert.ok(bound(m,s,Math.PI/2,true))
  let contacts=0
  const wall=([x,z],dx,dz)=>{
    assert.ok(Math.hypot(dx,dz)<=.026*m.pace+1e-9)
    assert.ok(x<=.8)
    if(x+dx>.8)contacts++
    return [Math.min(.8,x+dx),z+dz]
  }
  assert.equal(stepMotion(m,s,m.span,wall),0)
  assert.ok(contacts>1)
  near(s.pos[0],.8)
  near(s.pos[1],17)
})
