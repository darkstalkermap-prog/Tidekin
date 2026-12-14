import test from 'node:test'
import assert from 'node:assert/strict'
import {advance, award, branches, completed, risingTide, fresh, gates, goal, land, lesson, ready, ridges, startEscape, storyStep, valid} from '../src/campaign.js'
import {adventureList, chapters, prompt} from '../src/journal.js'

const fruit=[[0,13],[6,15],[-4,10]]
test('A completed expedition never becomes the shore objective again at its own gate',()=>{
 for(const [id,gate] of Object.entries(gates)){
   const family=fresh()
   family.pos=[...gate.at]
   award(family,id)
   assert.equal(goal(family,fruit)[2],'Feed')
   const cards=adventureList(family)
   assert.ok(!cards.includes('data-go="'+id+'"'))
   assert.ok(cards.includes('data-go="replay-'+id+'"'))
   const k=branches(family).options[0]
   assert.equal(k,{reef:'fins',cloud:'legs',wind:'wings'}[id])
   assert.ok(advance(family,k))
   assert.equal(award(family,id),false)
   assert.equal(ready(family),false)
   assert.equal(advance(family,k),false)
 }
})

test('Three different adventures reach the village with no meal grind',()=>{
 const s=fresh()
 for(const id of ['cloud','wind','reef']){
   assert.equal(storyStep(s),0)
   award(s,id)
   assert.equal(lesson(s),id)
   assert.ok(advance(s,branches(s).options[0]))
 }
 assert.equal(s.gen,4)
 assert.equal(storyStep(s),1)
 assert.equal(goal(s,fruit)[2],'Gather')
 assert.equal(startEscape(s,'east'),false)
 assert.ok(valid(s))
})

test('A 0.17 save gets credit once per completed quest, retaining partially fed progress',()=>{
 const s=fresh()
 delete s.taught;delete s.track;delete s.finish;delete s.population
 s.meals=2;s.star=3;s.trips=['reef']
 assert.ok(valid(s))
 assert.ok(advance(s,'fins'))
 assert.equal(s.meals,2)
 const reload=JSON.parse(JSON.stringify(s))
 assert.equal(lesson(reload),'star')
 assert.ok(advance(reload,branches(reload).options[1]))
 assert.equal(ready(reload),false)
 assert.equal(reload.meals,2)
 assert.equal(completed(reload).length,2)
 reload.meals++
 assert.ok(advance(reload,branches(reload).options[0]))
 assert.equal(reload.gen,4)
 assert.equal(reload.meals,0)
})

test('Tracking Starfall survives a reload and stops at the last bloom',()=>{
 const s=fresh()
 s.track='star';s.star=2;s.notes=3
 const again=JSON.parse(JSON.stringify(s))
 assert.ok(valid(again))
 const g=goal(again,fruit)
 assert.equal(g[2],'Sing')
 assert.match(prompt(again,g,true,true)[1],/Tap Sing/)
 again.star=3;again.notes=0
 assert.equal(goal(again,fruit)[2],'Feed')
 assert.equal(lesson(again),'star')
 assert.ok(advance(again,branches(again).options[0]))
 assert.equal(ready(again),false)
})

test('Escaping either ridge ends the story and clears all automatic objectives across reloads',()=>{
 for(const id of Object.keys(ridges)){
   const s=Object.assign(fresh(),{gen:4,wood:2,towers:2,charted:true})
   assert.equal(storyStep(s),3)
   assert.equal(startEscape(s,'unknown'),false)
   assert.ok(startEscape(s,id))
   assert.equal(startEscape(s,id),false)
   s.pos=ridges[id]
   // Even at full flood a family can swim to the ridge and finish together.
   s.remaining=0
   risingTide(s,600)
   assert.equal(s.tide,1)
   assert.ok(valid(s))
   assert.equal(land(s,[0,0]),false)
   assert.equal(land(s),false)
   assert.ok(land(s,s.pos))
   const again=JSON.parse(JSON.stringify(s))
   assert.ok(valid(again))
   assert.equal(again.finish,id)
   assert.equal(storyStep(again),4)
   assert.equal(goal(again,fruit),null)
   assert.equal(startEscape(again,'east'),false)
   assert.equal(land(again,again.pos),false)
   assert.equal(chapters(again).match(/class="done"/g).length,4)
   again.track='star'
   assert.equal(goal(again,fruit)[2],'Sing')
   again.star=3
   assert.equal(goal(again,fruit),null)
 }
})
