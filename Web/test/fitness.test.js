import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh} from '../src/campaign.js'
import {skirmish} from '../src/hunt.js'
import {motion,travel} from '../src/movement.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`Expected ${b}, got ${a}`)
const walk=rank=>travel(rank,false,false,false)
const swim=rank=>travel(rank,true,false,false)
const run=rank=>travel(rank,false,true,false)

test('An unevolved family keeps the original walking, swimming and recovery rates',()=>{
  const {rank}=fresh()
  assert.deepEqual(walk(rank),{speed:3.65,breath:14})
  close(swim(rank).speed,3.65*.64)
  close(run(rank).speed,3.65*1.7)
  assert.equal(run(rank).breath,-13)
  assert.deepEqual(travel(rank,false,true,true),{speed:3.65*.48,breath:-4})
})

test('Long legs favor shore and fins favor water. Each can offset the other’s cost',()=>{
  for(let level=1;level<=3;level++){
    const legs={legs:level},fins={fins:level}
    close(walk(legs).speed-walk({}).speed,.54*level)
    close(run(legs).breath-run({}).breath,level)
    close(swim({}).speed-swim(legs).speed,.10*level)
    close(walk({}).speed-walk(fins).speed,.11*level)
    close(swim(fins).speed-swim({}).speed,.73*level)
    const mixed={...legs,...fins}
    assert.ok(walk(mixed).speed>walk({}).speed)
    assert.ok(swim(mixed).speed>swim({}).speed)
  }
})

test('Sails trade sprint endurance for speed. Strong legs and Starfall help with breath',()=>{
  for(const water of [false,true]){
    const plain=travel({},water,true,false)
    const sails=travel({wings:3},water,true,false)
    assert.ok(sails.speed>plain.speed)
    assert.equal(sails.breath,plain.breath-3)
    for(const extra of [{legs:3},{star:2}]){
      assert.equal(travel({wings:3,...extra},water,true,false).breath,plain.breath)
    }
    assert.deepEqual(travel({wings:3},water,false,false),travel({},water,false,false))
  }
})

test('Plates slow a sprint but protect against a real lunge and strengthen the bite',()=>{
  const move=([x,z],dx,dz)=>[x+dx,z+dz]
  for(let armor=0;armor<=3;armor++){
    const s=fresh(),m=motion(),hunter=s.hunters[0]
    s.rank.armor=armor
    s.pos=[hunter.pos[0],hunter.pos[1]+2.6]
    close(run(s.rank).speed,3.65*(1.7-.075*armor))
    assert.deepEqual(walk(s.rank),walk({}))
    assert.deepEqual(swim(s.rank),swim({}))
    for(let frame=0;frame<120&&s.hp===100;frame++){
      skirmish(s,m,1/60,{bite:frame===0},move,()=>{})
    }
    assert.equal(hunter.hp,100-26-5*armor)
    assert.equal(s.hp,100-17+3*armor)
  }
})

test('Every inherited combination can escape on land, swim and recover without sprinting',()=>{
  for(let legs=0;legs<=3;legs++)for(let fins=0;fins<=3;fins++)
  for(let wings=0;wings<=3;wings++)for(let armor=0;armor<=3;armor++)
  for(const star of [0,1,2,3]){
    const rank={legs,fins,wings,armor,star}
    assert.ok(run(rank).speed>4.45,'Cannot outrun a pursuing Bankstalker')
    for(const water of [false,true]){
      const base=travel(rank,water,false,false)
      const fast=travel(rank,water,true,false)
      const brace=travel(rank,water,false,true)
      assert.ok(base.speed>2&&fast.speed>base.speed)
      assert.ok(brace.speed>0&&brace.speed<base.speed)
      assert.equal(base.breath,14)
      assert.equal(brace.breath,-4)
      assert.ok(fast.breath<0&&fast.breath>=-16)
    }
  }
})

test('Missing and out-of-range travel ranks cannot immobilize the family',()=>{
  assert.deepEqual(run(),run({}))
  const old={legs:-1,armor:40,wings:NaN,fins:30}
  assert.deepEqual(run(old),run({armor:3,fins:3}))
  assert.deepEqual(swim(old),swim({fins:3}))
})
