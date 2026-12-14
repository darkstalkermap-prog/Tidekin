import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,goal,valid,branches,advance,ready} from '../src/campaign.js'
import {prepareForage,chooseTrail,switchGrove,beginForage,helperSpot,tend,foodSites,harvestMeal,shareHarvest,climate} from '../src/forage.js'
import {saveStore} from '../src/saves.js'
import {otherTrail,prompt} from '../src/journal.js'
import {fieldNotes} from '../src/lineage.js'

const fruit=[[0,13],[4,16],[-4,16]]
function family(gen){
 const s=fresh(52)
 s.gen=gen
 prepareForage(s,true)
 const [p]=goal(s,fruit)
 s.pos=[p[0],p[1]+1.9]
 return s
}
const act=s=>goal(s,fruit)[2]
function resume(s){
 const contents=new Map()
 const store=saveStore(()=>({getItem:key=>contents.get(key),setItem:(key,data)=>contents.set(key,data)}))
 store.autosave({state:s,mode:'shore'})
 const copy=store.current().state
 prepareForage(copy)
 assert.ok(valid(copy))
 assert.deepEqual(copy,s)
 return copy
}

test('old families keep the fruit path and can switch trails without losing meals',()=>{
 for(const gen of [2,3]){
   const s=fresh()
   s.gen=gen;s.meals=1
   prepareForage(s)
   assert.equal(act(s),'Feed')
   assert.match(otherTrail(s),/season-trail/)
   assert.equal(chooseTrail(s,true),true)
   assert.equal(act(s),gen===2?'Float':'Call')
   assert.match(prompt(s,goal(s,fruit),true,true)[1],/Tap/)
   assert.match(otherTrail(s),/fruit-trail/)
   s.track='star'
   assert.equal(act(s),'Sing')
   chooseTrail(s,false)
   assert.equal(act(s),'Feed')
   assert.equal(s.meals,1)
 }
})

test('lilies respond to still water, close on movement and resume from partial bloom',()=>{
 const s=family(2)
 const [p]=goal(s,fruit)
 assert.equal(climate(s),'rain')
 assert.equal(beginForage(s),true)
 assert.equal(harvestMeal(s),null)
 tend(s,1,[60,0],p,false)
 assert.equal(s.forage.progress,0)
 tend(s,1,p,p,false)
 assert.ok(s.forage.progress>0)
 const copy=resume(s)
 assert.equal(tend(s,.1,p,p,true),'closed')
 assert.equal(s.forage.index,-1)
 assert.equal(s.forage.progress,0)
 assert.equal(tend(copy,1.5,p,p,false),'open')
 assert.equal(act(copy),'Share')
 assert.equal(foodSites(copy).filter(site=>site.open===1).length,1)
})

test('an unchosen sibling with fins helps settle the pond',()=>{
 const s=family(2),p=goal(s,fruit)[0]
 s.rank.legs=1
 const solo=structuredClone(s)
 s.population.records.push({gen:2,sibling:'fins',followed:'legs'})
 for(const r of [s,solo]){beginForage(r);tend(r,1.3,p,p,false)}
 assert.equal(act(s),'Share')
 assert.equal(act(solo),'Float')
 assert.equal(s.rank.fins,0)
})

test('a falling pod survives a save and stays available after a retreat',()=>{
 const s=family(3)
 assert.equal(climate(s),'wind')
 assert.equal(beginForage(s),true)
 assert.equal(tend(s,2,s.pos,[0,0],false),undefined)
 assert.equal(s.forage.reach,0)
 assert.equal(tend(s,2,s.pos,helperSpot(s),false),'shake')
 tend(s,.4,s.pos,helperSpot(s),false)
 const copy=resume(s),old=copy.pos
 copy.pos=[0,17]
 assert.equal(tend(copy,1,copy.pos,copy.pos,false),'landed')
 assert.equal(act(copy),'Crack')
 assert.equal(harvestMeal(copy),null)
 copy.pos=old
 assert.ok(harvestMeal(copy))
 assert.equal(beginForage(copy),false)
})

test('both foods count once, carry environmental exposure and enter the family history',()=>{
 for(const gen of [2,3]){
   const s=family(gen),p=goal(s,fruit)[0]
   beginForage(s)
   tend(s,3,p,helperSpot(s),false)
   tend(s,2,p,p,false)
   const meal=harvestMeal(s)
   assert.equal(shareHarvest(s,meal,[55,55],5),'wait')
   assert.equal(shareHarvest(s,meal,p,4),'done')
   assert.equal(shareHarvest(s,meal,p,4),'stop')
   assert.equal(otherTrail(s),'')
   assert.deepEqual(s.eaten,[])
   assert.equal(act(s),'Feed')
   assert.equal(s.meals,2)
   assert.equal(ready(s),false)
   const copy=resume(s)
   copy.meals++
   const outcome=branches(copy)
   assert.equal(outcome.habitat,gen===2?'water':'heights')
   assert.ok(advance(copy,outcome.options[0]))
   assert.match(fieldNotes(copy),gen===2?/pond lily/:/seedpod/)
   assert.equal(act(copy),gen===2?'Call':'Gather')
   assert.equal(copy.meals,0)
 }
})

test('a last meal is capped and the next generation resets the chosen site',()=>{
 const s=family(2)
 s.meals=2
 beginForage(s)
 tend(s,4,s.pos,s.pos,false)
 shareHarvest(s,harvestMeal(s),s.pos,2)
 assert.equal(s.meals,3)
 assert.ok(advance(s,branches(s).options[0]))
 assert.equal(s.forage.index,-1)
 assert.equal(s.forage.shared,false)
 assert.equal(s.forage.reach,0)
 assert.ok(valid(s))
})

test('two groves offer separate routes and keep their fallen pods across a retreat',()=>{
 const s=family(3)
 assert.equal(s.forage.tree,0)
 assert.match(otherTrail(s),/Bankstalker/)
 assert.ok(switchGrove(s))
 assert.equal(s.forage.tree,1)
 const [p]=goal(s,fruit)
 s.pos=[p[0]-1.85,p[1]]
 beginForage(s)
 assert.equal(switchGrove(s),false)
 tend(s,2,p,helperSpot(s),false)
 tend(s,1,p,p,false)
 assert.equal(act(s),'Crack')
 assert.ok(switchGrove(s))
 assert.equal(act(s),'Call')
 const copy=resume(s)
 assert.equal(foodSites(copy)[1].drop,1)
 assert.ok(switchGrove(copy))
 assert.equal(act(copy),'Crack')
 assert.equal(shareHarvest(copy,harvestMeal(copy),p,3),'done')
 assert.equal(switchGrove(copy),false)
 assert.equal(foodSites(copy)[1].drop,2)
})

test('bad saved site indices and impossible times recover without losing the family',()=>{
 for(const data of [{index:10},{reach:-2},{progress:4},{progress:NaN},{index:1.5}]){
   const s=family(3)
   Object.assign(s.forage,data)
   prepareForage(s)
   assert.equal(act(s),'Feed')
   assert.equal(s.gen,3)
 }
})
