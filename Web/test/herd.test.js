import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Scene} from 'three'
import {createHerd} from '../src/herd.js'
import {dist,fresh} from '../src/campaign.js'
import {world} from '../src/world.js'

function meadow(real=false) {
  const island=real ? world(new Scene()) : {resolve:(x,z)=>[x,z],ground:()=>0}
  const animal=()=>({root:new Group(),update(dt,action){this.action=action}})
  const shells=[animal(),animal(),animal()], partner=animal(), pip=animal()
  const camera=new Group(), state=fresh()
  state.hunters=[]
  partner.root.position.set(-2,0,18)
  pip.root.position.set(2,0,18)
  camera.position.set(0,2,22)
  const at=a=>[a.root.position.x,a.root.position.z]
  const place=(a,[x,z])=>a.root.position.set(x,island.ground(x,z),z)
  const herd=createHerd(shells,island,place,dist)
  let t=0
  function step(mode='shore',dt=1/60) {
    t+=dt
    herd(dt,t,mode,state,camera,partner,pip)
  }
  return {island,step,shells,state,camera,partner,pip,at}
}

test('The camera and leader can approach without hiding or teleporting a Shellback',()=>{
  const {step,shells,camera,state,at}=meadow()
  step('title')
  assert.ok(shells.every(a=>!a.root.visible))
  step()
  for (const approach of ['camera','leader']) {
    const [x,z]=at(shells[0])
    if (approach==='camera') camera.position.set(x,1.5,z)
    else {camera.position.set(x,2,z+4);state.pos=[x,z]}
    for (let frame=0;frame<90;frame++) {
      const previous=shells.map(at)
      step()
      shells.forEach((a,i)=>{
        assert.equal(a.root.visible,true)
        assert.ok(dist(previous[i],at(a))<.14)
      })
    }
    assert.ok(dist([x,z],at(shells[0]))>2)
  }
})

test('Grazers keep a clear route when the family runs across the herd',()=>{
  const {step,shells,state,partner,pip,at}=meadow()
  step()
  const [x,z]=at(shells[0])
  let near=Infinity, fled=false
  for(let i=0;i<200;i++){
    const u=x-9+i*.13
    state.pos=[u,z]
    partner.root.position.set(u-1.7,0,z+1.75)
    pip.root.position.set(u-1.2,0,z-1.55)
    step()
    for (const a of shells) {
      near=Math.min(near,dist(at(a),state.pos),dist(at(a),at(partner)),dist(at(a),at(pip)))
      if(a.action==='run') fled=true
    }
  }
  assert.ok(fled)
  assert.ok(near>=1.84,'closest family approach '+near)
})

test('Island grazing keeps bodies apart and probes clear of solid scenery',()=>{
  const {island,step,shells,at}=meadow(true)
  const actions=new Set()
  let overlap=0, closest=Infinity
  for (let frame=0;frame<1600;frame++){
    step('shore',1/30)
    shells.forEach((a,i)=>{
      const p=at(a), yaw=a.root.rotation.y
      for (const offset of [-.8,0,.85]){
        const d=offset*a.root.scale.x
        const x=p[0]+d*Math.sin(yaw), z=p[1]+d*Math.cos(yaw)
        overlap=Math.max(overlap,dist([x,z],island.resolve(x,z)))
      }
      for (let j=0;j<i;j++) closest=Math.min(closest,dist(p,at(shells[j])))
      assert.equal(a.root.position.y,island.ground(...p))
      actions.add(a.action)
    })
  }
  assert.ok(overlap<.08,'largest scenery penetration '+overlap)
  assert.ok(closest>1.8,'closest pair '+closest)
  assert.ok(actions.has('feed') && actions.has('walk'))
})
