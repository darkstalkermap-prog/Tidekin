import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,award,branches,fresh,lesson,ready,valid} from '../src/campaign.js'
import {encounter,forms,habitat,restorePopulation,validPopulation,siblingRank} from '../src/selection.js'

const reload=s=>JSON.parse(JSON.stringify(s))
const sum=a=>a.reduce((n,x)=>n+x,0)
const equalBirths=[12,12,12,12]

test('Each pressure favors its local form and changes the frequencies of the next 48 young',()=>{
  // Save order is legs, fins, plates, sails. These expectations include
  // the four arrivals and the rounding of fractional offspring.
  const seasons=[
    [[12,false,0,0],'trails','legs',[10,5,6,7],[17,9,10,12]],
    [[12,true,0,0],'water','fins',[5,11,5,7],[9,18,9,12]],
    [[0,false,0,3],'hunters','armor',[7,6,11,7],[11,9,17,11]],
    [[12,false,2,0],'heights','wings',[7,6,5,10],[12,10,9,17]]
  ]
  for(const [conditions,place,favored,survivors,young] of seasons){
    const s=fresh(42)
    encounter(s,...conditions)
    const result=branches(s)
    assert.equal(habitat(s),place)
    assert.equal(result.habitat,place)
    assert.deepEqual(result.born,equalBirths)
    assert.deepEqual(result.survivors,survivors)
    assert.deepEqual(result.young,young)
    assert.equal(result.options[0],favored)
    assert.equal(new Set(result.options).size,2)
    assert.equal(sum(result.young),48)
  }
})

test('Resting does not select a form. Distance and pursuit accumulate independently and saturate',()=>{
  const s=fresh(0)
  encounter(s,0,true,0)
  encounter(s,0,false,4)
  encounter(s,.001,false,0)
  assert.equal(habitat(s),'mixed')
  assert.deepEqual(branches(s).young,equalBirths)
  encounter(s,100,false,0)
  encounter(s,100,true,0,10)
  encounter(s,100,false,3)
  assert.deepEqual(s.population.exposure,[14,30,30,30])
  const full=reload(s.population)
  encounter(s,100,true,0,10)
  assert.deepEqual(s.population,full)
})

test('The alternative branch reflects survivor abundance across different families',()=>{
  const count=1024,draws={legs:0,fins:0,armor:0,wings:0}
  // Spread seeds across the full 32-bit range. No wall clock or random input.
  for(let i=0;i<count;i++){
    const s=fresh(i*2**32/count)
    encounter(s,10,false,0)
    const {options}=branches(s)
    assert.equal(options[0],'legs')
    draws[options[1]]++
  }
  // Among the remaining survivors there are 5 finned, 6 plated and 7 sailed.
  for(const [trait,n] of Object.entries({legs:0,fins:5,armor:6,wings:7})){
    assert.ok(Math.abs(draws[trait]/count-n/18)<.025,trait)
  }
})

test('Opening, modifying or reloading previews cannot reroll a season or spend a meal',()=>{
  const s=fresh(0xffffffff)
  encounter(s,7,true,0,1)
  const offered=branches(s)
  assert.equal(advance(s,offered.options[0]),false)
  s.meals=3
  const saved=reload(s),preview=branches(s)
  preview.options.reverse()
  for(const values of [preview.born,preview.survivors,preview.young])values.fill(0)
  assert.deepEqual(branches(s),offered)
  assert.deepEqual(branches(reload(s)),offered)
  const unavailable=forms.find(k=>!offered.options.includes(k))
  for(const k of [unavailable,'star','unknown','constructor']){
    assert.equal(advance(s,k),false)
    assert.deepEqual(s,saved)
  }
})

test('Choosing either survivor changes the heir but leaves wild reproduction unchanged',()=>{
  const s=fresh(83)
  s.meals=3
  encounter(s,18,true,0,2)
  const {options,young}=branches(s)
  const families=options.map(k=>{
    const copy=reload(s)
    assert.ok(advance(copy,k))
    const p=copy.population
    assert.deepEqual(p.born,young)
    assert.deepEqual(p.exposure,[0,0,0,0])
    assert.notEqual(p.seed,s.population.seed)
    assert.equal(p.records[0].followed,k)
    assert.notEqual(p.records[0].young,p.born)
    assert.equal(copy.rank[k],1)
    assert.equal(copy.meals,0)
    assert.equal(advance(copy,k),false)
    return copy
  })
  assert.notDeepEqual(families[0].rank,families[1].rank)
  assert.equal(families[0].population.seed,families[1].population.seed)
  assert.deepEqual(branches(families[0]),branches(families[1]))
})

test('Both siblings inherit their parent’s existing traits, then diverge and remain distinct on reload',()=>{
  const s=fresh(17)
  s.rank.legs=1
  s.meals=3
  encounter(s,20,true,0)
  const [a,b]=branches(s).options
  const adult=reload(s.rank)
  assert.ok(advance(s,a))
  const shared=reload(s)
  assert.deepEqual(shared.rank,{...adult,[a]:adult[a]+1})
  assert.deepEqual(siblingRank(shared),{...adult,[b]:adult[b]+1})
  assert.equal(shared.population.records[0].sibling,b)
  assert.notDeepEqual(siblingRank(shared),shared.rank)
})

test('An imported family cannot be left without a branch when only a rare uncapped form remains',()=>{
  const s=fresh(17)
  Object.assign(s.rank,{legs:3,armor:3,wings:3})
  s.population.born=[18,1,14,15]
  s.meals=3
  encounter(s,80,false,0)
  assert.deepEqual(branches(s).options,['fins'])
  assert.ok(advance(s,'fins'))
  assert.equal(s.gen,2)
})

test('A first expedition influences the next cohort without altering adult anatomy',()=>{
  for(const [id,trait] of [['reef','fins'],['wind','wings'],['cloud','legs']]){
    const s=fresh(123)
    s.meals=2
    const adult=reload(s.rank),population=reload(s.population)
    assert.ok(award(s,id))
    assert.deepEqual(s.rank,adult)
    assert.deepEqual(s.population,population)
    assert.equal(branches(s).options[0],trait)
    assert.equal(lesson(s),id)
    assert.ok(advance(s,trait))
    assert.equal(s.meals,2)
    assert.equal(s.rank[trait],1)
    assert.equal(award(s,id),false)
    assert.equal(ready(s),false)
    assert.equal(s.population.records.length,1)
  }
})

test('Meal and expedition credits apply in order across three different seasons',()=>{
  let s=fresh(7)
  s.meals=3
  encounter(s,10,false,0)
  assert.ok(award(s,'reef'))
  for(const trait of ['legs','fins','wings']){
    if(trait==='wings'){
      encounter(s,0,false,0,6)
      assert.ok(award(s,'wind'))
    }
    const before=branches(s)
    assert.equal(before.options[0],trait)
    assert.ok(advance(s,trait))
    s=reload(s)
    assert.ok(valid(s)&&validPopulation(s.population))
    assert.deepEqual(s.population.born,before.young)
    assert.deepEqual(s.population.records.at(-1).born,before.born)
  }
  assert.deepEqual(s.population.records.map(r=>[r.gen,r.habitat]),[[2,'trails'],[3,'water'],[4,'heights']])
  assert.deepEqual(s.taught,['reef','wind'])
  const final=reload(s.population)
  encounter(s,200,true,0,20)
  assert.equal(ready(s),false)
  assert.equal(advance(s,'armor'),false)
  assert.deepEqual(s.population,final)
})

test('A legacy family keeps its body, pending hunt medal and existing meals on migration',()=>{
  const s=fresh(20)
  delete s.population
  Object.assign(s,{time:91.5,gen:2,meals:3,huntMedal:true})
  s.rank.fins=1
  const same=reload(s)
  assert.ok(valid(s))
  assert.equal(habitat(same),'mixed')
  const moving=reload(s)
  encounter(moving,10,true,0)
  assert.equal(habitat(moving),'water')
  const p=restorePopulation(s)
  assert.ok(validPopulation(p))
  assert.deepEqual(p.records,[])
  assert.deepEqual(p,restorePopulation(same))
  assert.equal(s.rank.fins,1)
  assert.equal(ready(s),true)
  assert.ok(advance(s,branches(s).options[0]))
  assert.equal(s.huntMedal,false)
  assert.equal(s.meals,3)
  assert.ok(advance(s,branches(s).options[0]))
  assert.deepEqual(p.records.map(r=>r.gen),[3,4])
  assert.equal(s.meals,0)
})

test('Capped forms remain in the population but cannot be offered or inherited again',()=>{
  const s=fresh(0)
  s.rank.legs=3
  s.meals=3
  encounter(s,25,false,0)
  const b=branches(s)
  assert.ok(b.young[0]>b.born[0])
  assert.ok(!b.options.includes('legs'))
  assert.equal(advance(s,'legs'),false)
  assert.equal(s.meals,3)
  assert.ok(advance(s,b.options[0]))
  assert.equal(s.rank.legs,3)
})

test('Older families need room for every remaining generation, even with just one form left',()=>{
  const s=fresh(3)
  Object.assign(s.rank,{legs:3,fins:3,armor:3,wings:1})
  assert.equal(valid(s),false)
  s.rank.wings=0
  assert.ok(valid(s))
  for(let generation=2;generation<=4;generation++){
    s.meals=3
    assert.deepEqual(branches(s).options,['wings'])
    assert.ok(advance(s,'wings'))
    assert.equal(s.gen,generation)
    assert.ok(valid(s))
  }
  assert.equal(ready(s),false)
})

test('Rare forms can return in the next generation even after no local survivors',()=>{
  const s=fresh(125)
  s.population.born=[18,1,14,15]
  encounter(s,80,false,0)
  const result=branches(s)
  assert.equal(result.survivors[1],0)
  assert.ok(!result.options.includes('fins'))
  assert.equal(result.young[1],1)
  assert.equal(sum(result.young),48)
})

test('Invalid census totals, negative exposure and impossible survivor counts are rejected',()=>{
  const s=fresh(17)
  s.meals=3
  assert.ok(advance(s,branches(s).options[0]))
  for(const corrupt of [
    p=>p.born[1]++,
    p=>p.exposure[0]=-1,
    p=>p.records[0].survivors[0]=p.records[0].born[0]+1,
    p=>p.records[0].young[3]=0,
    p=>p.records[0].followed='unknown'
  ]){
    const copy=reload(s.population)
    corrupt(copy)
    assert.equal(validPopulation(copy),false)
  }
})
