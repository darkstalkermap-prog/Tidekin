import {valid} from './campaign.js'
import {validCell} from './cell.js'
import {validOrbit} from './orbit.js'
import {validTrip} from './trips.js'

// Keep the old key and campaign fields so existing shore saves need no conversion.
// A manual save owns one key. A failed write can never leave a partial slot index.
export const autoKey='tidekin.coast.v1'
const prefix='tidekin.manual.v1.'
export const nameLimit=36
const unavailable='This browser could not save the game. Check storage permissions and free space, then try again.'

function validView(v){
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.hypot(...p)<75
 return v&&point(v.pip)&&point(v.partner)&&[v.facing,v.tilt,v.zoom,v.watch,v.warden,v.gather].every(Number.isFinite)&&
   v.zoom>=3.3&&v.zoom<=8&&v.tilt>=-.08&&v.tilt<=1.03&&(!Number.isInteger(v.meal)||Number.isFinite(v.ate))
}

function decode(id,raw){
 if(raw==null)return null
 const auto=id===autoKey
 try{
   const {saveInfo,...state}=JSON.parse(raw)
   const {mode='shore',progress=null,view=null,name,updated}=saveInfo??{}
   const validStage=mode==='shore'?progress===null:mode==='cell'?validCell(progress):
     mode==='orbit'?validOrbit(progress):validTrip(mode,progress)
   if(valid(state)&&state.hp>0&&validStage&&(!saveInfo||saveInfo.version===1)&&
      (auto||typeof name==='string'&&name.trim()&&name.length<=nameLimit)){
     return {id,auto,raw,state,mode,progress,view:validView(view)?view:null,name:auto?'Autosave':name,
       updated:Number.isSafeInteger(updated)&&updated>0&&updated<8.64e15?updated:0}
   }
 }catch{}
 return {id,auto,raw,name:auto?'Autosave':'Unreadable save',updated:0}
}

function encode(id,{state,mode,progress,view},name){
 const raw=JSON.stringify({...state,saveInfo:{version:1,name,updated:Date.now(),mode,progress,view}})
 const entry=decode(id,raw)
 if(!entry.state)throw Error('This game cannot be saved at this point. Resume play and try again.')
 return entry
}

export function saveStore(access=()=>localStorage){
 // Preserve Continue within the tab if the browser blocks local storage.
 let temporary=null
 function current(){
   if(temporary)return temporary
   try{return decode(autoKey,access().getItem(autoKey))}catch{return null}
 }
 function autosave(data){
   const entry=encode(autoKey,data)
   try{access().setItem(autoKey,entry.raw);temporary=null}
   catch{temporary=entry;entry.temporary=true}
   return entry
 }
 function list(){
   const rows=[],auto=current()
   let error=''
   try{
     const db=access()
     for(let i=0;i<db.length;i++){
       const key=db.key(i)
       if(key?.startsWith(prefix)){
         const entry=decode(key,db.getItem(key))
         if(entry)rows.push(entry)
       }
     }
   }catch{error='Saved games are unavailable. Allow this site to store data in your browser.'}
   rows.sort((a,b)=>b.updated-a.updated)
   if(auto)rows.unshift(auto)
   if(temporary)error='Your current progress is only in this tab. Check browser storage before closing it.'
   return {rows,error}
 }
 function check(entry){
   if(entry===temporary)return
   let raw
   try{raw=access().getItem(entry.id)}catch{throw Error('This browser could not access your saved games.')}
   if(raw!==entry.raw)throw Error('This save changed in another tab. Please select it again.')
 }
 function saveAs(data,name,target){
   name=name.trim()
   if(!name||name.length>nameLimit||name.toLowerCase()==='autosave')throw Error('Choose a name other than Autosave.')
   if(target){
     if(target.auto)throw Error('Choose a named save to overwrite.')
     check(target)
   }
   const id=target?.id??prefix+crypto.getRandomValues(new Uint32Array(4)).join('-')
   const entry=encode(id,data,name)
   try{access().setItem(id,entry.raw)}catch{throw Error(unavailable)}
   return entry
 }
 function remove(entry){
   check(entry)
   if(entry===temporary){temporary=null;return}
   try{access().removeItem(entry.id)}catch{throw Error('This browser could not delete that save.')}
 }
 return {current,autosave,list,saveAs,remove,check}
}
