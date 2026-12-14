import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh} from '../src/campaign.js'
import {saveStore,autoKey} from '../src/saves.js'
import {saveMenu} from '../src/saveMenu.js'

function storage(){
 const entries=new Map()
 return {
   get length(){return entries.size},
   key:i=>[...entries.keys()][i],
   getItem:id=>entries.get(id)??null,
   setItem:(id,value)=>entries.set(id,value),
   removeItem:id=>entries.delete(id)
 }
}
const shore=()=>({state:fresh(7),mode:'shore'})

test('pre-menu families retain their exact data and can be copied before starting over',()=>{
 const db=storage(),store=saveStore(()=>db)
 const {state}=shore()
 delete state.population
 state.meals=2;state.eaten=[3,4]
 db.setItem(autoKey,JSON.stringify(state))
 assert.deepEqual(store.current().state,state)
 assert.equal(store.current().updated,0)
 const entry=store.saveAs(store.current(),'My first family')
 store.autosave(shore())
 const [auto,manual]=saveStore(()=>db).list().rows
 assert.equal(auto.auto,true)
 assert.deepEqual(manual.state,state)
 assert.equal(manual.id,entry.id)
 assert.equal(manual.name,'My first family')
 assert.ok(manual.updated>0)
})

test('named saves are detached, individually overwritable and independently removable',()=>{
 const db=storage(),store=saveStore(()=>db)
 db.setItem('tidekin.settings','{}')
 const data=shore()
 const a=store.saveAs(data,'a'),b=store.saveAs(data,'b')
 data.state.pos[1]=30
 data.state.population.exposure[0]=3
 const auto=store.autosave(data)
 const replacement=store.saveAs(data,a.name,a)
 assert.equal(replacement.id,a.id)
 assert.equal(db.length,4)
 assert.equal(b.state.pos[1],17)
 store.remove(replacement)
 assert.deepEqual(store.list().rows.map(e=>e.id),[autoKey,b.id])
 assert.equal(store.list().rows[1].state.population.exposure[0],0)
 store.remove(auto)
 assert.equal(store.current(),null)
 assert.equal(store.list().rows[0].id,b.id)
 store.remove(b)
 assert.deepEqual(store.list().rows,[])
 assert.equal(db.getItem('tidekin.settings'),'{}')
})

test('stale selections cannot replace or delete newer data in another tab',()=>{
 const db=storage(),a=saveStore(()=>db),b=saveStore(()=>db)
 const target=a.saveAs(shore(),'Pond')
 const other=shore()
 other.state.meals=1
 const next=b.saveAs(other,'Pond',target)
 assert.throws(()=>a.remove(target),/changed/)
 assert.throws(()=>a.saveAs(shore(),'Pond',target),/changed/)
 assert.equal(db.getItem(target.id),next.raw)
})

test('failed writes preserve existing records and report temporary progress',()=>{
 const db=storage(),store=saveStore(()=>db)
 const a=store.saveAs(shore(),'Pond')
 const original=store.autosave(shore())
 db.setItem=()=>{throw Error('no space')}
 const next=shore()
 next.state.meals=2
 assert.throws(()=>store.saveAs(next,'Pond',a),/could not save/)
 assert.equal(db.getItem(a.id),a.raw)
 assert.equal(store.autosave(next).temporary,true)
 assert.equal(store.current().state.meals,2)
 assert.equal(db.getItem(autoKey),original.raw)
 assert.match(store.list().error,/only in this tab/)
 const denied=saveStore(()=>{throw Error('blocked')})
 assert.match(denied.list().error,/unavailable/)
 assert.throws(()=>denied.saveAs(shore(),'Pip'),/could not save/)
})

test('invalid snapshots cannot erase a good save or block other families',()=>{
 const db=storage(),store=saveStore(()=>db)
 const a=store.saveAs(shore(),'Pip')
 for(const mode of ['cell','orbit','reef','cloud','wind','unknown']){
   assert.throws(()=>store.saveAs({...shore(),mode,progress:{}},'Pip',a),/cannot be saved/)
   assert.equal(db.getItem(a.id),a.raw)
 }
 db.setItem(autoKey,'broken')
 const {rows}=store.list()
 assert.equal(rows[0].state,undefined)
 assert.equal(rows[1].id,a.id)
 store.remove(rows[0])
 assert.equal(db.length,1)
})

test('menu escapes names and waits for confirmation to overwrite, load or delete',()=>{
 const db=storage(),store=saveStore(()=>db),current=shore()
 const name='<b>Pip & friends</b>'
 const target=store.saveAs(current,name)
 current.state.meals=2
 store.autosave(current)
 let html,loaded,quit=false
 const {command}=saveMenu({store,playing:()=>true,capture:()=>current,refresh:()=>{},
   load:entry=>{loaded=entry},modal:(id,title,text)=>{html=text},quit:()=>{quit=true}})
 command('saves')
 assert.ok(!html.includes(name))
 assert.match(html,/&lt;b&gt;Pip &amp; friends&lt;\/b&gt;/)
 for(const action of ['save-1','load-1','delete-1']){
   command(action)
   assert.match(html,/Cancel/)
   command('saves')
   assert.equal(db.getItem(target.id),target.raw)
   assert.equal(loaded,undefined)
 }
 command('save-1');command('confirm-save')
 command('load-1');command('confirm-load')
 assert.equal(loaded.state.meals,2)
 command('saves');command('delete-0');command('confirm-delete')
 assert.equal(quit,true)
 assert.equal(store.current(),null)
 assert.equal(store.list().rows[0].id,target.id)
})
