import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,PerspectiveCamera,Scene} from 'three'
import {trip,validTrip} from '../src/trips.js'

const json=data=>JSON.parse(JSON.stringify(data))
function create(id,data){
  const hero={root:new Group(),update(){}}
  const camera=new PerspectiveCamera(49,9/16,.05,430)
  const scene=new Scene()
  const run=trip(id,scene,camera,hero,data)
  const pose=()=>[hero.root,camera].flatMap(o=>[...o.position,...o.quaternion])
  return {run,pose,scene}
}

// Run a continuous control and a second copy reloaded at the checkpoints.
// Compare every subsequent frame, including transitions during a held press.
function journey(id,input,checkpoints){
  const live=create(id), pending=new Set(Object.keys(checkpoints))
  let copy
  for(let i=0;i<1800;i++){
    const controls=input(live.run.snapshot())
    const state=live.run.step(.05,controls)
    const saved=live.run.snapshot()
    assert.ok(validTrip(id,saved),JSON.stringify(saved))
    if(copy){
      assert.deepEqual(copy.run.step(.05,controls),state)
      assert.deepEqual(copy.run.snapshot(),saved)
      assert.deepEqual(copy.pose(),live.pose())
    }
    for(const key of pending){
      if(!checkpoints[key](saved))continue
      pending.delete(key)
      copy=create(id,json(saved))
      assert.deepEqual(copy.run.step(0),state,key+' redraw')
      assert.deepEqual(copy.run.snapshot(),saved,key+' changed on redraw')
      assert.deepEqual(copy.pose(),live.pose(),key+' camera or player pose')
    }
    if(state.done){
      assert.deepEqual([...pending],[])
      const finished=create(id,json(saved))
      const result=finished.run.step(.1,{tap:true,x:1})
      assert.deepEqual(result,state)
      assert.equal(finished.run.step(.1,{held:true}),result)
      assert.deepEqual(finished.run.snapshot(),saved)
      assert.deepEqual(finished.pose(),live.pose())
      return state
    }
  }
  assert.fail(id+' failed to return home')
}

test('Undertow restores lateral swimming, a partly held bloom, flowering and the final swim',()=>{
  journey('reef',s=>({x:.4*Math.sin(s.t),held:true,tap:s.t===0}),{
    swimming:s=>s.thrust>0&&s.side!==0,
    blooming:s=>s.hold>.23,
    opened:s=>s.leg===1&&s.pulse!==null&&s.growth[0]>0,
    returning:s=>s.leg===3&&s.pulse===null,
    finish:s=>s.finish>.3
  })
})

test('Windways restores an off-course approach, assisted flight and the windray release',()=>{
  journey('wind',s=>({x:s.t<1.5?1:0,held:s.t>=6}),{
    bank:s=>Math.abs(s.dx)>4,
    stalled:s=>s.waiting>.8,
    drifting:s=>s.k===3&&s.boost>0,
    release:s=>s.hold>.2,
    finish:s=>s.free>.8
  })
})

test('Cloudroot restores a buffered leap, side-crown takeoff, all three seeds and the nest call',()=>{
  const result=journey('cloud',s=>({
    x:s.step===1||s.step===4?1:s.step===3?-1:0,
    held:true,tap:s.flight&&s.step===0&&s.age>.8
  }),{
    queued:s=>s.buffered&&s.flight,
    landed:s=>s.buffered&&!s.flight,
    airborne:s=>s.step===1&&s.flight&&s.age>.3,
    side:s=>s.step===2&&s.flight&&s.picked.length===1,
    calling:s=>s.step===6&&s.hold>.2,
    finish:s=>s.finish>.45
  })
  assert.equal(result.seeds,3)
})

test('Snapshot arrays and restored data never alias live state',()=>{
  for(const id of ['reef','wind','cloud']){
    const {run}=create(id)
    const initial=run.snapshot()
    assert.ok(validTrip(id,initial))
    assert.deepEqual(json(initial),initial)
    const saved=run.snapshot(),restored=create(id,saved)
    for(const a of Object.values(saved))if(Array.isArray(a))a.push(999)
    assert.deepEqual(run.snapshot(),initial)
    assert.deepEqual(restored.run.snapshot(),initial)
  }
})

test('Invalid coordinates, impossible progress and mismatched expedition saves fail before scene changes',()=>{
  const bad={
    reef:[{leg:4},{pos:[1,2,3]},{growth:[1,0,0,0]},{side:Infinity},{origin:[0,3]}],
    wind:[{k:2},{k:9},{pos:[0,12,200]},{lean:NaN},{free:.3},{hold:.2}],
    cloud:[{picked:[2]},{step:5,picked:[2,2]},{step:6,flight:true},{finish:.5},{steer:2},{buffered:true}]
  }
  for(const [id,edits] of Object.entries(bad)){
    const data=create(id).run.snapshot()
    assert.equal(validTrip('unknown',data),false)
    for(const invalid of [null,[],{},false])assert.equal(validTrip(id,invalid),false)
    for(const changes of [...edits,{t:-1},{x:NaN},{version:2},{held:1},{id:'different'}]){
      assert.equal(validTrip(id,{...data,...changes}),false,JSON.stringify(changes))
    }
    const hero={root:new Group()},original=new Scene(),next=new Scene()
    original.add(hero.root)
    assert.throws(()=>trip(id,next,new PerspectiveCamera(),hero,{...data,...edits[0]}),RangeError)
    assert.equal(hero.root.parent,original)
    assert.equal(next.children.length,0)
  }
})
