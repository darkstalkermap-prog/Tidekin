import test from 'node:test'
import assert from 'node:assert/strict'
import {cell,validCell} from '../src/cell.js'
import {orbit,validOrbit} from '../src/orbit.js'

// Exercise the real clock, movement, aiming and draw paths without a browser.
function canvas(width=480,height=240){
  const noop=()=>{},gradient=()=>({addColorStop:noop})
  const g={
    createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
    createLinearGradient:gradient,createRadialGradient:gradient,
    measureText:text=>({width:text.length*6})
  }
  for(const name of ['putImageData','drawImage','fillRect','rotate','translate','scale','beginPath','closePath','ellipse','arc',
      'save','restore','clip','stroke','fill','fillText','lineTo','moveTo','quadraticCurveTo','setTransform','setLineDash','roundRect'])g[name]=noop
  const getContext=()=>g
  return {width,height,getContext,ownerDocument:{createElement:()=>({getContext})}}
}
function steer([x,y]){
  const length=Math.hypot(x,y)||1
  return {x:x/length,y:-y/length,held:true}
}

// Continue a reference run beside a copy that is repeatedly serialized and
// reconstructed. Check each frame to catch timer resets and delayed divergence.
function play(create,valid,checkpoints,drive){
  const original=create(canvas())
  let resumed,output=original.step(0)
  for(let i=0;i<850&&!output.done;i++){
    const input=drive(output,original.snapshot())
    output=original.step(.12,input)
    const state=original.snapshot()
    assert.equal(valid(state),true)
    if(resumed){
      assert.deepEqual(resumed.step(.12,input),output)
      assert.deepEqual(resumed.snapshot(),state)
    }
    if(checkpoints[0]?.(state,output)){
      checkpoints.shift()
      const stored=JSON.parse(JSON.stringify(state))
      assert.equal(valid(stored),true)
      resumed=create(canvas(),stored)
      // Updating another slot must never mutate either live run.
      if(create===cell){
        stored.history.push(9)
        stored.hero.x=999
        stored.predators[0].warn=9
      }else{
        stored.ship.x=999
        stored.camera.x=999
        stored.known.push(9)
        if(stored.approach)stored.approach.y=999
      }
      assert.deepEqual(resumed.snapshot(),state)
      assert.deepEqual(resumed.step(0),original.step(0))
    }
  }
  assert.equal(checkpoints.length,0,'missed a save point')
  assert.equal(output.done,true)
  assert.deepEqual(resumed.step(0),original.step(0))
  return output
}

test('Cell preserves blue plankton, predator reactions, meals and active divisions to shore',()=>{
  const result=play(cell,validCell,[
    s=>s.shield&&s.history.length===1,
    s=>s.hurt>0&&s.blocked,
    s=>s.stage===0&&s.split>0&&s.split<1,
    s=>s.stage===2&&s.split>0,
    s=>s.stage===3
  ],({aim},{mask,hero})=>steer(mask?aim:[161-hero.x,-72-hero.y]))
  assert.equal(result.meals,9)
  assert.ok(result.mask&1)
  assert.equal(result.gifts,[1,2,4].filter(bit=>result.mask&bit).length)
})

test('A cell can resume on a portrait device with the same current and a partially spent burst',()=>{
  const a=cell(canvas())
  a.step(.1,{tap:true,x:1})
  const save=a.snapshot()
  const b=cell(canvas(240,480),save)
  save.hero.y=999
  save.predators.length=0
  assert.deepEqual(a.snapshot(),b.snapshot())
  assert.ok(b.snapshot().burst>0)
  a.step(.1,{x:1})
  b.step(.1,{y:-1})
  assert.deepEqual(a.snapshot(),b.snapshot())
})

test('Orbit resumes buffered input, scans, reports and the final approach exactly once',()=>{
  // Tap just before reaching Orra. Hold the scanner only for later worlds.
  const result=play(orbit,validOrbit,[
    s=>s.buffer>0,
    s=>s.scan>0&&s.scan<1,
    s=>s.known.length===2&&s.report>0,
    s=>s.landing>1,
    (_,out)=>out.done
  ],({aim},{time,known})=>({...steer(aim),tap:time>.2&&time<.3,held:known.length>0}))
  assert.equal(result.progress,'4 / 4')
})

test('Reject corrupt snapshots, impossible progress, and data from a different mode',()=>{
  const c=cell(canvas()).snapshot(),o=orbit(canvas()).snapshot()
  for(const bad of [null,{},[],false,undefined,'',1,{time:NaN}]){
    assert.equal(validCell(bad),false)
    assert.equal(validOrbit(bad),false)
  }
  assert.equal(validCell(o),false)
  assert.equal(validOrbit(c),false)
  for(const patch of [{hero:null},{hero:{...c.hero,x:Infinity}},{predators:[]},
    {predators:[...c.predators.slice(1),{...c.predators[0],warn:.2,dash:.3}]},
    {mana:-1},{shield:true},{mask:2},{history:[0,0]},{history:[3]},{history:[0,1,2]},
    {split:1},{stage:3,history:[1]},{boosted:1}]){
    assert.equal(validCell({...c,...patch}),false)
  }
  for(const patch of [{ship:null},{ship:{...o.ship,heading:NaN}},{camera:{}},
    {known:[1,1]},{known:[4]},{known:[0]},{target:-1},{scan:12},{report:1},
    {landing:1},{approach:{x:0,y:0}},{known:[0,1,2,3],target:-1,landing:1}]){
    assert.equal(validOrbit({...o,...patch}),false)
  }
  assert.deepEqual(cell(canvas(),{...c,history:[-1]}).snapshot(),c)
  assert.deepEqual(orbit(canvas(),{...o,target:9}).snapshot(),o)
})
