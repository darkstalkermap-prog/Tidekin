import test from 'node:test'
import assert from 'node:assert/strict'
import {award,goal,land,strike,valid,advance,fresh,startEscape,risingTide,nearest} from '../src/campaign.js'

test('Growing from cell to village and escaping with the next generation',()=>{
 for(const route of ['east','west']){
  const s=fresh(),fruit=Array.from({length:15},(_,i)=>[0,12+i])
  assert.equal(advance(s,'armor'),false)
  for(let i=0;i<3;i++){
   for(let j=0;j<3;j++){s.eaten.push(nearest(s,fruit));s.meals++}
   assert.equal(advance(s,'legs'),true)
  }
  assert.equal(s.gen,4)
  for(let i=0;i<2;i++){
   assert.equal(goal(s,fruit)[2],'Gather');s.wood++
   assert.equal(goal(s,fruit)[2],'Build');s.towers++
  }
  assert.equal(goal(s,fruit)[2],'Watch');s.charted=true
  assert.equal(goal(s,fruit)[2],'Escape')
  assert.ok(startEscape(s,route));risingTide(s,21)
  assert.equal(land(s,s.pos),false);s.pos=goal(s,fruit)[0]
  assert.ok(land(s,s.pos));assert.equal(s.tide,0);assert.ok(valid(JSON.parse(JSON.stringify(s))))
 }
})
test('Defeating a hunter stays saved without free healing or evolution',()=>{
 const s=fresh(),h=s.hunters[0]
 assert.equal(strike(s,h),0)
 s.pos=[16,13];s.hp=61
 for(let i=0;i<3;i++)assert.equal(strike(s,h),1)
 assert.equal(strike(s,h),2);assert.equal(strike(s,h),0)
 assert.equal(s.kills,1);assert.equal(s.hp,61);assert.equal(s.gen,1)
 assert.equal(JSON.parse(JSON.stringify(s)).hunters[0].hp,0)
})
test('Expeditions bank one generation each without changing adult anatomy',()=>{
 const s=fresh()
 for(const id of ['reef','cloud','wind']) {assert.ok(award(s,id));assert.equal(award(s,id),false)}
 award(s,'cloud',3);assert.equal(s.rank.legs,0);assert.equal(s.seeds,3)
 assert.ok(s.rank.fins===0&&s.rank.wings===0)
 for(const k of ['fins','legs','wings'])assert.ok(advance(s,k))
 assert.deepEqual(s.rank,{legs:1,fins:1,wings:1,armor:0,star:0})
})
test('Invalid save data cannot become a playable family',()=>{
 for(const item of [null,{}, {...fresh(),pos:[NaN,8]}, {...fresh(),hunters:[]}, {...fresh(),route:'bad'}])assert.equal(valid(item),false)
})

