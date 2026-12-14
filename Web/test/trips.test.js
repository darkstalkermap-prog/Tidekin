import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Scene } from 'three'
import { trip } from '../src/trips.js'

// Exercise the real scene and movement code without a canvas or a GPU.
function play(id, controls, hz=30, aspect=16/9) {
  const hero={root:new Group(),update(){}}
  const camera=new PerspectiveCamera(49,aspect,.05,430)
  const run=trip(id,new Scene(),camera,hero)
  let state=run.step(0), returning=false
  const stages=[], actions=new Set()
  for(let frame=0; frame<60*hz; frame++){
    const {progress,action,hint}=state
    if(progress!==stages.at(-1)) stages.push(progress)
    actions.add(action)
    assert.ok(hint.length>0 && hint.length<=65,hint)
    assert.ok(action.length>0 && action.length<=10,action)
    assert.ok(hero.root.position.toArray().every(Number.isFinite))
    if(state.returning) returning=true
    if(returning) {
      assert.equal(action,'Done')
      assert.match(hint,/Returning to shore/)
    }
    if(state.done){
      assert.ok(returning)
      const at=hero.root.position.clone()
      for(let i=0;i<3;i++){
        assert.equal(run.step(1/hz,{tap:true,held:true,x:1,y:1}),state)
        assert.ok(at.equals(hero.root.position))
      }
      return {state,stages,actions}
    }
    state=run.step(1/hz,controls(state,frame/hz))
  }
  assert.fail(id+' did not finish. Last hint was '+state.hint)
}

test('Undertow presents three gardens and one final return, in order',()=>{
  const {stages,actions}=play('reef',({action})=>({y:1,tap:action==='Bloom'||action==='Return'}))
  assert.deepEqual(stages,['0 / 3 gardens','1 / 3 gardens','2 / 3 gardens','Final swim','Complete'])
  assert.deepEqual([...actions],['Swim','Bloom','Return','Done'])
})

test('Windways follows the flocks and closes the distance to the windray',()=>{
  const {stages,actions}=play('wind',({hint,action})=>({
    x:hint.includes('left')?-1:hint.includes('right')?1:0,
    held:action==='Lift',tap:action==='Free ray'
  }))
  const distances=stages.slice(0,-2)
  assert.ok(distances.length>80)
  distances.forEach((value,i)=>{
    assert.match(value,/^\d+ m to ray$/)
    if(i)assert.ok(parseInt(value)<parseInt(distances[i-1]))
  })
  assert.deepEqual(stages.slice(-2),['Rescue','Complete'])
  assert.ok(actions.has('Free ray'))
})

test('Seabirds circle above the glider and keep clear of the camera',()=>{
  const scene=new Scene(),camera=new PerspectiveCamera(49,9/16,.05,430)
  const hero={root:new Group(),update(){}}
  const glide=trip('wind',scene,camera,hero)
  const bodies=scene.getObjectByName('Windways terns')
  const eye=camera.position.clone(),bird=hero.root.position.clone()
  let initial
  for(let i=0;i<900;i++){
    const state=glide.step(.05,{held:true})
    if(state.returning)break
    if(state.action==='Lift')assert.ok(bodies.count>0)
    for(let j=0;j<bodies.count;j++){
      bird.fromArray(bodies.instanceMatrix.array,j*16+12)
      eye.copy(camera.position)
      assert.ok(bird.distanceTo(eye)>1.8)
      if(!i&&!j)initial=bird.clone()
      if(i===10&&!j)assert.ok(bird.distanceTo(initial)>1)
    }
  }
  scene.traverse(item=>assert.notEqual(item.geometry?.type,'TorusGeometry'))
})

test('Windways recovers from a missed approach without replaying the trip',()=>{
  let stalled=false
  play('wind',({hint},seconds)=>{
    if(hint.includes('catch the updraft')) stalled=true
    return {x:seconds<2?1:0,held:seconds>=6}
  })
  assert.ok(stalled)
})

test('Cloudroot awards only selected seeds, then waits for a call at the nest',()=>{
  const {state,stages,actions}=play('cloud',({hint})=>({
    x:hint.includes('left')?-1:hint.includes('right')?1:0,
    tap:!hint.includes('Landing')
  }))
  assert.ok(actions.has('Call'))
  assert.equal(state.seeds,3)
  assert.deepEqual(stages.map(s=>s.split(' ')[0]),['0','1','2','3','4','5','Nest','Home'])
})

for(const id of ['reef','wind','cloud']){
  test(id+' accepts a continuous primary press through changes of action',()=>{
    const {state}=play(id,(_,t)=>({tap:t===0,held:true}),20,9/16)
    if(id==='cloud') assert.equal(state.seeds,0)
  })
}
