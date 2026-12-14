import {button} from './journal.js'
import {gates,ridgeName} from './campaign.js'
import {saveArt} from './saveArt.js'
import {nameLimit} from './saves.js'

const date=new Intl.DateTimeFormat(undefined,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

function progressText({state:s,mode,progress}){
 if(mode==='cell')return 'Cell stage · Tidal pool '+Math.min(3,progress.stage+1)+' of 3'
 if(mode==='orbit')return 'Orbital survey · '+progress.known.length+' of 4 worlds'
 const chapter=gates[mode]?.name||(s.won?'Story complete':s.route?'Crossing to '+ridgeName(s.route):
   s.track==='star'?'Starfall Grove':s.charted?'The Long Tide':s.gen===4?'Village · '+s.towers+' of 2 towers':
   'Shore · '+s.meals+' of 3 meals')
 return 'Generation '+s.gen+' · '+chapter
}

function card(row,actions=''){
 const {name,state,updated,temporary}=row
 const when=temporary?'In this tab only':updated?date.format(updated):'Earlier version'
 return '<article class="saveRow">'+(state?saveArt(state,row.mode):'')+
   '<div class="saveText"><strong dir="auto">'+escape(name)+'</strong>'+
   (state?'<div>'+progressText(row)+'</div><small>'+when+'</small>':'<div>Unable to read this save.</div>')+
   '</div>'+actions+'</article>'
}

export function saveMenu({store,modal,playing,capture,load,exit,refresh,quit}){
 let rows=[],source,selected,action
 function open(message='',problem=false){
   const entries=store.list()
   rows=entries.rows
   const inGame=playing(),auto=rows.find(row=>row.auto)
   source=inGame?capture():auto?.state?auto:null
   refresh(auto)
   const subtitle=inGame?'Save your current game in a new slot or overwrite a named save.':
     auto?.state?'Continue opens your autosave. Save it in a new slot or over a named save.':'Load a family to continue its story.'
   const list=rows.map((row,i)=>{
     const controls=(row.state?button('load-'+i,'Load'):'')+
       (source&&!row.auto&&row.state?button('save-'+i,'Save'):'')+
       button('delete-'+i,'Delete')
     return card(row,'<div class="slotActions">'+controls+'</div>')
   }).join('')
   modal('saves','Saved games',
     (rows.length||inGame?'<p>'+subtitle+'</p>':'')+
     (source?button('save-new',inGame?'Save as new':'Save a copy','',true):'')+
     (message?'<p role="status" class="'+(problem?'saveWarning':'saveNotice')+'">'+escape(message)+'</p>':'')+
     (entries.error?'<p class="saveWarning" role="alert">'+entries.error+'</p>':'')+
     (list||(!entries.error?'<div class="emptySaves"><strong>No saved games yet</strong><p>Start on shore or begin as a cell. Your first autosave will appear here.</p></div>':''))+
     '<div class="saveFooter"><small>Saved in this browser on this device.</small>'+button('save-back',inGame?'Back to pause':'Back to title')+'</div>')
 }
 function nameGame(){
   let n=1
   const names=new Set(rows.map(row=>row.name.toLowerCase()))
   while(names.has('family '+n))n++
   modal('saveName','Save as new',
     '<label for="saveName">Save name</label><input id="saveName" maxlength="'+nameLimit+'" autocomplete="off" enterkeyhint="done" dir="auto">'+
     '<p id="nameError" class="saveWarning" role="alert"></p><div class="grid">'+button('saves','Cancel')+button('create-save','Save','',true)+'</div>')
   const input=document.getElementById('saveName')
   input.value='Family '+n
   input.focus()
   input.select()
 }
 function create(){
   const input=document.getElementById('saveName'),name=input.value.trim()
   if(!name||rows.some(row=>row.name.toLowerCase()===name.toLowerCase())||name.toLowerCase()==='autosave'){
     document.getElementById('nameError').textContent=name?'That name is already in use. Choose another name.':'Enter a save name.'
     input.focus()
     return
   }
   if(!playing())store.check(source)
   store.saveAs(source,name)
   open('Saved “'+name+'”.')
 }
 function ask(kind,row){
   selected=row;action=kind
   if(kind==='load'&&(row.auto||!rows.some(r=>r.auto)&&!playing())){confirm();return}
   const [title,detail,label]=kind==='delete'?['Delete this save?',row.auto&&playing()?
      'Deleting the autosave ends this session and returns you to the title. Named saves will stay here.':'This permanently removes only the save shown above.','Delete']:
     kind==='save'?['Overwrite this save?',(playing()?'Your current game':'Your autosave')+' will replace the progress shown above.','Overwrite']:
     ['Load this game?','Loading replaces the autosave. Your named saves will stay here.','Load']
   modal('saveConfirm',title,card(row)+'<p>'+detail+'</p><div class="grid">'+button('saves','Cancel')+
     button('confirm-'+kind,label,'',kind!=='delete')+'</div>')
 }
 function confirm(){
   const row=selected
   if(action==='delete'){
     store.remove(row)
     if(row.auto&&playing()){quit();return}
     open('Deleted “'+row.name+'”.')
   }else if(action==='save'){
     if(!playing())store.check(source)
     store.saveAs(source,row.name,row)
     open('Updated “'+row.name+'”.')
   }else{
     store.check(row)
     if(!row.auto&&store.current()?.raw!==rows.find(r=>r.auto)?.raw)throw Error('The autosave changed in another tab. Please select a game again.')
     load(row)
   }
 }
 function command(k){
   try{
     if(k==='saves')open()
     else if(k==='save-back')exit()
     else if(k==='save-new')nameGame()
     else if(k==='create-save')create()
     else if(k==='confirm-'+action)confirm()
     else{
       const found=/^(load|save|delete)-(\d+)$/.exec(k)
       if(!found)return false
       ask(found[1],rows[Number(found[2])])
     }
   }catch(error){open(error.message,true)}
   return true
 }
 return {command}
}
