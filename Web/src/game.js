import * as T from 'three'
import {loadAnimals,animal} from './animal.js'
import {world,ground} from './world.js'
import {cell} from './cell.js'
import {orbit} from './orbit.js'
import {groves} from './groves.js'
import {trip} from './trips.js'
import {gates,village,ridges,limit,dist,dens,fresh,goal,advance,award,risingTide,land,branches,ready,adventureName,ridgeName,startEscape} from './campaign.js'
import {button,chapters,guideText,journey,adventureList,prompt,otherTrail} from './journal.js'
import {createHerd} from './herd.js'
import {motion,travel,bound,stepMotion,meal,share,crossing} from './movement.js'
import {skirmish,scent} from './hunt.js'
import {createEffects} from './juice.js'
import {createScore} from './score.js'
import {encounter,restorePopulation,siblingRank} from './selection.js'
import {fieldNotes,branchCard,branchTitle,seasonText,seasonNow} from './lineage.js'
import {createPreview} from './preview.js'
import {saveStore,autoKey} from './saves.js'
import {saveMenu} from './saveMenu.js'
import {lilies} from './lilies.js'
import {windtree} from './windtree.js'
import {weather} from './weather.js'
import {climate,prepareForage,chooseTrail,trees,switchGrove,special,beginForage,helperSpot,tend,foodSites,harvestMeal,shareHarvest} from './forage.js'

const $=id=>document.getElementById(id), all=q=>document.querySelectorAll(q)
const {sin,cos,atan2,hypot,PI,min,max}=Math, V=T.Vector3
const put=(id,text)=>{if($(id).textContent!==text)$(id).textContent=text}
const show=(id,on)=>{$(id).hidden=!on}
const store=saveStore(),config='tidekin.settings'
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function write(k,data){try{localStorage.setItem(k,JSON.stringify(data));return true}catch{return false}}
const opt={sound:true,music:true,guidance:0,quality:1,reverse:false,sensitivity:1,...read(config)}
let s=fresh(),saved=store.current(),mode='title',page='',elapsed=0,saveIn=0,noticeTime=0,run=null,field=null
let renderer,camera,island,garden,pond,orchard,skies,scene,hero,partner,pip,beasts,shells,updateHerd
let facing=0,tilt=.31,zoom=5,anim='',animTime=0,warden=0,feeding=null,orient=0,gather=0,watch=0,sharing=0,stepDelay=0
let lookout=0,lamps,action=motion(),nearHunter=false,effects,score,preview,chosen='',comparing=false
function cue(id){if(opt.sound)score?.cue(id)}
function signal(id,p){effects.burst(id,p);cue(id)}
function audio(){
 const mood=(page&&page!=='win')||mode==='title'||document.hidden||!opt.music?'quiet':nearHunter?'chase':s.route?'urgent':'calm'
 score?.update(mood,opt.sound,mode==='shore'?climate(s):'')
}
let ctx,backPage='',down={},press={},pointer=null,stick=null,joy=[0,0],last=0,lastRun=-Infinity
const turn=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u
function notify(msg,time=3.5){put('notice',msg);noticeTime=time}
function capture(){
 const view=mode==='shore'?{facing,tilt,zoom,warden,watch,gather,pip:pipPosition(),
   partner:[partner.root.position.x,partner.root.position.z],meal:feeding?.seasonal?'seasonal':feeding?.i,ate:feeding?.elapsed}:null
 return {state:s,mode,view,progress:run?.snapshot()??null}
}
function save(){
 if(mode==='title'||s.hp<=0||page.startsWith('save'))return
 saveIn=5
 try{
   saved=store.autosave(capture())
   if(saved.temporary)notify('Storage unavailable. Keep this tab open to continue.')
 }catch(error){notify(error.message)}
}
const saves=saveMenu({store,modal,playing:()=>mode!=='title',capture,load:loadGame,refresh:refreshTitle,
 exit(){dismiss();if(mode!=='title')pause()},
 quit(){toTitle(false)}
})
function unlock(){
  if(!ctx && window.AudioContext){ctx=new AudioContext();score=createScore(ctx);audio()}
  if(ctx?.state==='suspended')ctx.resume()
}
const touch=matchMedia('(pointer:coarse)')
function onTouch(){return touch.matches||innerWidth<=850}
function resetInput(){lastRun=-Infinity;down={};press={};pointer=stick=null;joy=[0,0];$('stick').firstElementChild.style.transform=''}
function lockMenus(open){
 for(const id of ['splash','toolbar','hud'])$(id).inert=open
}
function modal(id,title,content){
  lockMenus(true)
  page=id;resetInput();show('modal',true);$('sheet').dataset.page=id
  const exit=id==='saves'?'save-back':id.startsWith('save')?'saves':id==='help'?'back':id==='map'?'close':id==='lineage'?'map':''
  const x=exit?'<button class="dismiss" aria-label="Close" data-go="'+exit+'">×</button>':''
  $('body').innerHTML=x+'<div class="section">Tidekin &nbsp; / &nbsp; '+(mode==='title'?'THE LONG TIDE':id==='evolve'?'NATURAL SELECTION':'GENERATION '+s.gen)+'</div><h2 id="dialog-heading">'+title+'</h2>'+content
  $('sheet').scrollTop=0
  $('sheet').focus({preventScroll:true})
}
function dismiss(){
 if(page==='win'){show('hud',true);show('toolbar',true);$('modal').classList.remove('outlook')}
 if(page==='evolve'&&preview)preview.reset()
 comparing=false;lockMenus(false);page='';show('modal',false);resetInput()
}
function info(){
 backPage=page
 modal('help','How to play',guideText(mode==='title'&&saved?.state?saved.state:s,mode,garden.fruit))
}
function settings(){
 if(page!=='settings')backPage=page
 modal('settings','Settings',
 button('full','Fullscreen <span>'+(document.fullscreenElement?'Exit':'Enter')+'</span>')+
 button('sound','Sound <span>'+(opt.sound?'On':'Off')+'</span>')+
 button('music','Coast ambience <span>'+(opt.music?'On':'Off')+'</span>')+
 button('guidance','Trail hints <span>'+['Brief','Always','On request'][opt.guidance]+'</span>')+
 button('quality','Graphics <span>'+['Low','Balanced','High'][opt.quality]+'</span>')+
 button('reverse','Invert vertical look <span>'+(opt.reverse?'On':'Off')+'</span>')+
 button('sense','Look sensitivity <span>'+Math.round(opt.sensitivity*100)+'%</span>')+
 '<p>Open Saved games from the title or pause menu to keep a named copy. Progress stays in this browser.</p>'+button('back','Done','',true))
}
function pause(){
 if(mode==='title'||page)return
 save()
 modal('pause','Game paused',(mode==='shore'?'<p>'+journey(s,garden.fruit)+'</p>':'')+button('close','Resume','',true)+button('saves','Saved games <span>›</span>','Save, load or delete a game')+
 (mode==='shore'?(s.route?button('rest','Return to the pond'):button('map','Map & adventures')):(mode!=='cell'?button('leave','Return to shore') :''))+
 button('help','How to play')+button('settings','Settings')+button('title','Return to title'))
}
function map(){
 if(mode!=='shore')return
 const target=goal(s,garden.fruit)
 const story=s.route?button('close','Continue to '+ridgeName(s.route),'Follow the high ground and call Pip on the ridge.',true):s.won?button('ending','Story complete','Remember the crossing',true):
    button('main',s.track==='star'?'Return to the family story':'Follow the family story',journey(s,garden.fruit),true)
 modal('map','Your coast','<div class="atlas"><div>'+story+otherTrail(s)+
   '<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas>'+chapters(s)+
   button('lineage','Family journal <span>›</span>',seasonNow(s))+
   '</div><div>'+
   (s.route?'<p>The low trails are flooding. Pip can swim. Stay close on the crossing.</p>':adventureList(s))+'</div></div>'+button('close','Back to shore'))
 const c=$('chart').getContext('2d')
 c.save();c.translate(380,210)
 for(let z=-72;z<72;z++)for(let x=-72;x<72;x++){
   const y=ground(x,z)
   if(hypot(x,z)>70)continue
   c.fillStyle=y<s.tide*3?'#166682':y<s.tide*3+.5?'#c6b682':y<3?'#397565':y<6?'#50816e':'#a7b397';c.fillRect(x*2.78,z*2.78,3,3)
 }
 c.textBaseline='middle';c.font='600 28px system-ui'
 const labels=[]
 function pin(p,name,color,dir=1){
   const [x,y]=p.map(a=>a*2.78)
   const width=c.measureText(name).width
   // Offset nearby labels, keeping the marker at the real location.
   for(const dy of [0,40,-40,80,-80]){
     const u=x+dir*16,v=y+dy,lo=dir===1?u:u-width,hi=lo+width
     if(Math.abs(v)>193||labels.some(b=>lo<b.hi+8&&hi>b.lo-8&&Math.abs(v-b.v)<35))continue
     labels.push({lo,hi,v})
     if(dy){
       c.beginPath();c.moveTo(x,y);c.lineTo(x,v);c.lineTo(u,v)
       c.lineWidth=2;c.strokeStyle=color;c.stroke()
     }
     c.fillStyle=color;c.textAlign=dir===1?'left':'right';c.strokeStyle='#09282b';c.lineWidth=5
     c.strokeText(name,u,v);c.fillText(name,u,v)
     break
   }
   c.beginPath();c.arc(x,y,9,0,PI*2);c.fillStyle=color;c.fill()
 }
 pin([0,-38],'Starfall','#e3c5ed');pin(village,'Village','#faf0bc');pin(ridges.east,'Dawn Spires','#fff3cc');pin(ridges.west,'Moonwood','#fff3cc',-1)
 if(special(target)&&s.gen===3){
   for(const [i,p] of trees.entries())pin(p,i?'East':'West',target[4]===i?'#ffd062':'#d5e4c8',i?1:-1)
 }else if(target&&!s.route&&target[0]!==village)pin(target[0],special(target)?'Lilies':target[2]==='Feed'?'Sunfruit':target[2],'#ffd062')
 pin(s.pos,'You','#acfdec',s.pos[0]>0?1:-1);c.restore()
}
function journal(){
 if(mode!=='shore')return
 modal('lineage','Family journal',fieldNotes(s)+button('map','Back to map','',true))
}
function evolve(){
 const outcome=branches(s)
 save()
 chosen=outcome.options[0]
 comparing=false
 modal('evolve','Generation '+(s.gen+1)+' of 4',
  '<div class="growView"><div><canvas id="creature" aria-label="Drag to turn the descendant"></canvas>'+
  '<div class="compare"><span>Drag to turn</span><button id="compare">Hold to see parent</button></div></div>'+
  '<div class="traits"><p class="season">'+seasonText(outcome)+'</p>'+
  '<div class="offspring">'+outcome.options.map(k=>branchCard(s,k)).join('')+'</div>'+
  button('inherit','Follow this branch','',true)+'</div></div>')
 pick(chosen)
 $('compare').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);comparing=true}
 $('compare').onlostpointercapture=()=>{comparing=false}
 $('compare').onkeydown=e=>{if(['Enter','Space'].includes(e.code))comparing=true}
 $('compare').onkeyup=$('compare').onblur=()=>{comparing=false}
}
function pick(id){
 chosen=id
 for(const b of all('.traits [data-go^="pick-"]'))b.setAttribute('aria-pressed',String(b.dataset.go==='pick-'+id))
 document.querySelector('[data-go="inherit"]').textContent='Follow the young with '+branchTitle(s,id).toLowerCase()
}
function ending(){
 const refuge=ridgeName(s.finish||'east')
 lookout=0
 effects.reset()
 show('hud',false);show('toolbar',false)
 $('modal').classList.add('outlook')
 modal('win','Above the tide','<p>The low paths lie underwater. Here at '+refuge+', Pip answers your call. Your family is safe.</p><div class="grid">'+
   button('title','Finish the story','',true)+button('roam','Explore the coast')+'</div>')
}
// Frame the reunion on the chosen ridge without changing the saved position.
function ridgeView(dt){
 elapsed+=dt;lookout+=dt
 const [x,z]=ridges[s.finish]||ridges.east
 const out=atan2(-x,38-z), side=out+PI/2
 const dx=sin(side),dz=cos(side)
 for(const [a,d,yaw,k] of [[partner,-2.06,.19,.92],[hero,0,.39,1],[pip,1.51,-.67,.58]]){
   a.root.visible=true
   a.root.rotation.set(0,out+yaw,0)
   a.root.scale.setScalar(k)
   place(a,[x+dx*d,z+dz*d])
   a.update(dt,(a===hero&&lookout<.94||a===pip&&lookout>.78&&lookout<1.91)?'sing':'idle',a===partner?siblingRank(s):s.rank,elapsed+d)
 }
 for(const a of [...beasts,...shells])a.root.visible=false
 const portrait=camera.aspect<.85
 const distance=max(5.5,6/camera.aspect)+.85*(1-Math.exp(-lookout*.39))
 const angle=out+(x<0?.63:-.16)+.06*sin(lookout*.18)
 const high=ground(x,z)
 camera.position.set(x-sin(angle)*distance,high+distance*.41,z-cos(angle)*distance)
 camera.lookAt(x,high+(portrait?-1.74:-.01),z)
 daylight(1);garden.update(elapsed,{...s,tide:1})
 renderShore()
}
function afterAdventure(id,first){
 if(ready(s)){evolve();return}
 const note=id==='star'?'Your family learned the lantern call.':'Your family made it home from '+adventureName(id)+'.'
 modal('reward',adventureName(id),'<p>'+(first?note:'The family remembers this place.')+'</p>'+
    '<p>'+journey(s,garden.fruit)+'</p>'+button(s.won?'roam':'main',s.won?'Explore freely':'Follow the family story','',true)+button('map','View map'))
}
function challenge(){
 modal('escape','The Long Tide','<p>From the watchtower you see the tide turning. The low paths will flood first. Lead Pip to either ridge, then call your family together. You can swim if the water overtakes you.</p>'+
 button('east','Dawn Spires','A low crossing by the red stone ridge. A good route for swimmers.')+button('west','Moonwood','The higher forest trail stays dry longer.')+button('close','Stay in the village'))
}
function switchMode(next){
 mode=next;dismiss();action=motion();nearHunter=false;feeding=null
 gather=watch=sharing=0;orient=next==='shore'&&opt.guidance!==2?9:0
 effects.reset()
 $('vignette').style.opacity='0'
 camera.fov=49;camera.updateProjectionMatrix()
 show('splash',next==='title');show('hud',next!=='title')
 const film=next==='cell'||next==='orbit', coast=next==='shore'
 show('sea',!film);show('micro',film);show('stats',coast);show('target',false);show('nav',false);show('objective',true);show('kb',true)
 $('hudbuttons').querySelector('[data-go="map"]').hidden=!coast
 document.querySelector('[data-go="pause"]').hidden=next==='title'
 $('moves').classList.toggle('single',!coast)
 for(const b of all('#moves button:not(#primary)'))b.hidden=!coast
 show('primary',true);notify('',0);animTime=0
 if(next==='title'){seasons(0,'');refreshTitle(store.current())}
}
function refreshTitle(entry){
 saved=entry
 const resume=document.querySelector('[data-go="continue"]')
 resume.hidden=!saved?.state
 resume.textContent=saved?.mode==='shore'&&saved.state.won&&!saved.state.track?'View completed story':
   saved?.mode==='cell'?'Continue as a cell':saved?.mode&&saved.mode!=='shore'?'Continue adventure':'Continue family'
 document.querySelector('[data-go="shore"]').classList.toggle('sun',resume.hidden)
}
function clearRun(){
 if(run&&field){
   scene.add(hero.root)
   const disposed=new Set()
   field.traverse(obj=>{
     for(const x of [obj.geometry,...(Array.isArray(obj.material)?obj.material:[obj.material])]) if(x&&!disposed.has(x)){x.dispose();disposed.add(x)}
   })
 }
 run=field=null
}
function shore(view){
 restorePopulation(s)
 prepareForage(s)
 clearRun()
 switchMode('shore')
 facing=s.heading-PI;tilt=.32;zoom=5.35
 if(view){
   facing=view.facing;tilt=view.tilt;zoom=view.zoom;warden=view.warden
   watch=view.watch;gather=view.gather
   if(view.meal==='seasonal'){
     feeding=harvestMeal(s)
     if(feeding&&Number.isFinite(view.ate))feeding.elapsed=limit(view.ate,0,2.55)
   }else if(Number.isInteger(view.meal)){
     const snack=meal(s,garden.fruit)
     if(snack&&snack.i===view.meal)feeding={...snack,elapsed:view.ate}
   }
 }
 hero.root.rotation.set(0,s.heading,0)
 const [x,z]=s.pos
 place(hero,s.pos);partner.root.rotation.y=pip.root.rotation.y=s.heading;place(partner,view?.partner??island.resolve(x-1.8,z+1.9));place(pip,view?.pip??island.resolve(x+1.6,z+2))
 partner.root.visible=pip.root.visible=true
 save()
 if(ready(s))evolve()
}
function toTitle(persist=true){
 if(persist)save()
 clearRun()
 s=fresh();switchMode('title')
}
function loadGame(entry){
 if(!entry?.state)return
 clearRun()
 s=JSON.parse(JSON.stringify(entry.state))
 if(s.won){s.route='';s.tide=0}
 if(s.star===3||s.route)s.track=''
 warden=0
 if(entry.mode!=='shore'){
   restorePopulation(s)
   expedition(entry.mode,entry.progress)
   return
 }
 shore(entry.view)
 if(s.won&&!s.track)ending()
 else if(!entry.view&&!page&&opt.guidance!==2&&goal(s,garden.fruit))aim()
}
function begin(id){
 if(id==='continue'){loadGame(store.current());return}
 if(saved&&page!=='replace'){
   modal('replace','Start a new family?',
     '<p>Starting over replaces your autosave. Named saves stay safe.</p>'+
     button('saves','Saved games','Keep a copy of your autosave first.')+
     button('new-'+id,'Replace autosave')+button('close','Cancel','',true))
   return
 }
 s=fresh();warden=0
 if(id==='cell')expedition(id)
 else shore()
}
function expedition(id,progress){
 s.track=''
 clearRun()
 switchMode(id)
 if(id==='cell')run=cell($('micro'),progress)
 else if(id==='orbit')run=orbit($('micro'),progress)
 else{
   field=new T.Scene();field.background=new T.Color(0x87d6e6);lighting(field)
   hero.root.scale.setScalar(1)
   run=trip(id,field,camera,hero,progress)
 }
 save()
}
async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
  else throw Error()
 }catch{modal('full','Fullscreen unavailable','<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>'+button('close','Close'))}
}
function command(k){
 unlock()
 if(k==='full'){fullscreen();return}
 if((k==='saves'||page.startsWith('save'))&&saves.command(k))return
 if(k.startsWith('pick-')&&page==='evolve')pick(k.slice(5))
 else if(['cell','shore','continue'].includes(k))begin(k)
 else if(k.startsWith('new-'))begin(k.slice(4))
 else if(k==='pause')pause()
 else if(k==='settings')settings()
 else if(k==='help')info()
 else if(k==='back'){dismiss();if(backPage==='pause')pause()}
 else if(k==='close')dismiss()
 else if(k==='map')map()
 else if(k==='lineage')journal()
 else if(k==='title')toTitle()
 else if(k==='leave')shore()
 else if(k==='other-grove'&&switchGrove(s)){
   feeding=null;dismiss();aim();save()
 }
 else if(k==='fruit-trail'||k==='season-trail'){
   if(chooseTrail(s,k==='season-trail')){feeding=null;dismiss();aim();save()}
 }
 else if(k==='main'||k==='star'||k==='roam'){
   if(k==='star')feeding=null
   s.track=k==='star'&&s.star<3?'star':'';dismiss();aim();save()
 }else if(k==='ending'&&s.won)ending()
 else if(k==='lantern'){if(!page&&mode==='shore')call()}
 else if(k.startsWith('replay-')&&s.trips.includes(k.slice(7))){
   const id=k.slice(7)
   modal('replay','Replay '+gates[id].name+'?','<p>You already finished this adventure. Replaying it is optional and won’t advance the story.</p>'+
      button('map','Back to map','',true)+button('again-'+id,'Replay adventure'))
 }else if(k.startsWith('again-')&&s.trips.includes(k.slice(6)))expedition(k.slice(6))
 else if(gates[k]&&!s.trips.includes(k))expedition(k)
 else if(k==='orbit'&&s.towers===2&&!s.route)expedition('orbit')
 else if(k==='rest'){
   if(page==='lost'&&s.gen===3&&s.forage?.tree===1)switchGrove(s)
   s.route='';s.tide=0;s.pos=[0,17];s.hp=s.breath=100;shore()
 }
 else if(ridges[k]&&startEscape(s,k)){dismiss();aim();cue('call');save()}
 else if(k==='inherit'&&page==='evolve'){
   if(advance(s,chosen)){
     dismiss();signal('evolve',s.pos);warden=2.35
     aim();save()
     if(ready(s))evolve()
     else if(s.gen===2)notify('Rain stirs the pond. Pink lilies are rising through the water.',4)
     else if(s.gen===3)notify('Two trees bear seedpods. Choose a trail on the map.',4)
     else if(s.gen===4)notify('Your family can now build watchtowers. Gather reeds by the village.')
   }
 }else if(['sound','music','reverse','quality','sense','guidance'].includes(k)){
   if(k==='sense')opt.sensitivity=opt.sensitivity>=1.5?.5:opt.sensitivity+.25
   else if(k==='guidance'){opt.guidance=(opt.guidance+1)%3;orient=0}
   else opt[k]=k==='quality'?(opt[k]+1)%3:!opt[k]
   write(config,opt);audio();resize();settings()
 }
}
function aim(){
 orient=7
 const g=scan()
 if(!g)return
 const [p]=g
 facing=atan2(s.pos[0]-p[0],s.pos[1]-p[1])
 tilt=special(g)?s.gen===2?.42:.16:.33
}
function resize(){
 const w=innerWidth,h=innerHeight,ratio=min(devicePixelRatio,[.75,1.2,1.8][opt.quality],Math.sqrt(2400000/(w*h)))
 renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 $('micro').width=Math.round(w*min(1.5,devicePixelRatio));$('micro').height=Math.round(h*min(1.5,devicePixelRatio))
}
function lighting(sc){
 const sky=new T.HemisphereLight(0xfffaf4,0xacc4b2,1.83),star=new T.DirectionalLight(0xffefc8,2.36)
 star.position.set(24,44,20);sc.add(star,sky)
 if(sc===scene)lamps={sky,star}
}
function place(a,p,extra=0){a.root.position.set(p[0],max(ground(...p),s.tide*3-.37*a.root.scale.x)+extra,p[1])}
function next(p,x,z,cap=70){
 let a=p[0]+x,b=p[1]+z
 const scale=min(1,cap/max(.01,hypot(a,b)))
 a*=scale;b*=scale
 if(s.gen===3)for(const [tx,tz] of trees){
   const dx=a-tx,dz=b-tz+2.8,d=hypot(dx,dz)
   if(d<1.1){a=tx+1.1*dx/(d||1);b=tz-2.8+1.1*(d?dz/d:1)}
 }
 for(let i=0;i<s.towers;i++){
  const u=i?3.1:-3.1, d=hypot(a-u,b-38)
  if(d<1.82){a=u+1.82*(a-u)/(d||1);b=38+1.82*(b-38)/(d||1)}
 }
 return island.resolve(a,b)
}
function shadow(a,r){
 const texture=document.createElement('canvas');texture.width=texture.height=64
 const c=texture.getContext('2d'), fade=c.createRadialGradient(32,32,1,32,32,32)
 fade.addColorStop(0,'rgba(12,27,13,.72)');fade.addColorStop(.55,'rgba(12,27,13,.36)');fade.addColorStop(1,'rgba(12,27,13,0)')
 c.fillStyle=fade;c.fillRect(0,0,64,64)
 const mesh=new T.Mesh(new T.PlaneGeometry(2*r,2.6*r,6,8),new T.MeshBasicMaterial({map:new T.CanvasTexture(texture),transparent:true,depthWrite:false}))
 mesh.rotation.x=-PI/2;mesh.scale.set(.64,1,1);a.root.add(mesh)
 // Drape the shadow over the same ground triangles the feet stand on.
 const points=mesh.geometry.attributes.position,local=new T.Matrix4()
 mesh.updateMatrix()
 a.shade=()=>{
   if(!a.root.visible)return
   a.root.updateMatrix()
   const e=local.multiplyMatrices(a.root.matrix,mesh.matrix).elements
   mesh.visible=e[9]>.2&&ground(e[12],e[14])>=s.tide*3-.03
   if(!mesh.visible)return
   for(let i=0;i<points.count;i++){
     const x=points.getX(i),y=points.getY(i)
     const h=ground(e[12]+x*e[0]+y*e[4],e[14]+x*e[2]+y*e[6])
     points.setZ(i,(h+.023-e[13]-x*e[1]-y*e[5])/e[9])
   }
   points.needsUpdate=true
 }
}
function renderShore(){
 hero.shade();pip.shade();partner.shade()
 beasts.forEach(a=>a.shade());shells.forEach(a=>a.shade())
 renderer.render(scene,camera)
}
function follow(a,x,z,dt,scale,rank,look=null,pose=''){
 const p=a.root.position,d=hypot(x-p.x,z-p.z)
 const move=min(d,dt*min(11,1.25+d*2.4))
 const dx=(x-p.x)/(d||1),dz=(z-p.z)/(d||1)
 const stepping=d>.18
 a.root.scale.setScalar(scale)
 if(stepping)place(a,next([p.x,p.z],dx*move,dz*move))
 else place(a,[p.x,p.z])
 const eat=look&&hypot(look[0]-p.x,look[1]-p.z)<=1.85
 if(stepping||eat){
   const yaw=eat?atan2(look[0]-p.x,look[1]-p.z):atan2(dx,dz)
   a.root.rotation.y=turn(a.root.rotation.y,yaw,1-Math.exp(-dt*7))
 }
 const afloat=ground(p.x,p.z)<s.tide*3-.31
 a.update(dt,pose||(afloat?'swim':eat?'feed':d>1.75?'run':stepping?'walk':'idle'),rank,elapsed+(a===pip?.71:1.39))
}
function scan(){return goal(s,garden.fruit)}
function inReach(g){return !!g&&dist(s.pos,g[0])<=(special(g)||g[2]==='Feed'?2.48:2.95)}
function pipPosition(){const p=pip.root.position;return [p.x,p.z]}
function invoke(g,close){
 if(!g){map();return}
 if(!close){aim();return}
 const act=g[2]
 orient=opt.guidance===2?0:6
 if(special(g)){
   if(s.forage.progress===1){
     feeding=harvestMeal(s)
     if(feeding)cue(s.gen===2?'young':'feed')
   }else if(beginForage(s)){
     aim();gather=4;anim='sing';animTime=.85
     cue(s.gen===2?'young':'call')
     save()
   }
   return
 }
 if(act==='Feed'){
   feeding=meal(s,garden.fruit)
   if(feeding)cue('call')
   return
 }
 animTime=.95;anim='feed'
 if(act==='Sing'){
   anim='sing';cue('call')
   s.notes=0;s.rank.star=++s.star;s.hp=100;warden=12
   if(s.star===3){s.track='';save();afterAdventure('star',true);return}
   notify(s.star===1?'Star feelers stir in the wind.':'Amber fins let you run farther.')
 }else if(act==='Gather'){
   s.wood++;cue('feed');notify('Carry the reeds back to the village.')
 }else if(act==='Build'){
   s.towers++;cue('step')
   notify(s.towers===1?'One more bundle for the tide mill.':'The watchtower looks out over both ridges.')
 }else if(act==='Watch'){
   animTime=0;watch=.001;facing=0;tilt=.32;notify('The birds are leaving the low ground.',3)
 }else if(act==='Escape')challenge()
 else if(act==='Call'){call();return}
 save()
}
function call(){
 if(feeding||watch||page)return
 const g=scan()
 if(special(g)&&g[2]==='Call'&&inReach(g)){invoke(g,true);return}
 if(s.route&&inReach(g)){
   if(land(s,pipPosition())){cue('call');save();ending();return}
   notify('Wait for Pip to reach you, then call again.')
 }
 if(gather>5)return
 if(action.hesitate&&!action.waited)notify('Pip follows your voice.',1.5)
 gather=6;anim='sing';animTime=1.12;cue('call')
 if(s.star===3&&s.ward<=0){s.ward=24;warden=6;save()}
}
function impact(kind,h,dead){
 if(kind==='alert'){cue('alert');return}
 if(kind==='miss'||kind==='tired'){
   if(kind==='miss'){anim='bite';animTime=.44;action.bite=.38;cue(kind)}
   else notify('You need to catch your breath.',1.5)
   return
 }
 if(kind==='hurt'||kind==='block'){
   feeding=null;signal('hurt',s.pos)
   return
 }
 if(kind==='bite'){anim='bite';animTime=.44}
 if(kind==='counter')signal('counter',s.pos)
 else signal('hit',h.pos)
 if(dead)save()
}
function combat(dt,input){
 const victim=skirmish(s,action,dt,{...input,protected:warden>0||watch>0},next,impact)
 nearHunter=!!victim
 for(const [i,h] of s.hunters.entries()){
   const a=beasts[i],d=dist(h.pos,s.pos)
   a.root.visible=h.hp>0?d<36:h.death>0
   if(!a.root.visible)continue
   place(a,h.pos)
   a.crouch??=0
   a.crouch+=(Number(h.behavior==='crouch')-a.crouch)*(1-Math.exp(-dt*9))
   a.root.rotation.set(.09*a.crouch,h.angle||0,h.hp?0:1.33*(1-h.death),'YXZ')
   a.root.scale.setScalar(1.13*(h.hp?1:limit(h.death*3)))
   a.root.scale.y*=1-.16*a.crouch
   a.update(dt,h.action||'idle',{},elapsed+i*.47)
 }
 show('target',nearHunter)
 if(victim)put('target',victim.behavior==='crouch'?'The Bankstalker crouches.':victim.behavior==='recover'?'It pulls back.':'A Bankstalker is close.')
}
function moveFamily(dt,disturbed){
 const [px,pz]=s.pos,dx=sin(s.heading),dz=cos(s.heading)
 const close=gather||nearHunter
 const offset=close?1.18:1.72,lead=close?-.88:feeding?0:.24+.42*sin(elapsed*.82)
 const helping=helperSpot(s)
 const kin=siblingRank(s)
 if(helping){
   const f=s.forage,site=trees[f.index]
   const stomp=sin(PI*f.reach)
   follow(partner,...helping,dt,.92,kin,[site[0],site[1]-2.8],stomp>.03?'jump':'')
   if(stomp>0){
     partner.root.position.y+=stomp*(.54+.14*kin.legs+.09*kin.wings)
     partner.root.rotation.x=-stomp*.21
   }else partner.root.rotation.x=0
 }else{
   partner.root.rotation.x=0
   follow(partner,px-1.42*dx+1.8*dz,pz-1.42*dz-1.8*dx,dt,.92,kin)
 }
 const pos=feeding?.side||[px+lead*dx-offset*dz,pz+lead*dz+offset*dx]
 const wet=p=>ground(...p)<s.tide*3-.31
 const state=crossing(s,action,dt,wet(s.pos),wet(pipPosition()),gather>0)
 if(state==='listen'||state==='wait'){
   if(state==='listen'){
     cue('young')
     notify('Pip hesitates at the water. '+(onTouch()?'Tap Call Pip.':'Press R to call.'),2.8)
   }
   const p=pipPosition()
   place(pip,p)
   pip.root.rotation.y=turn(pip.root.rotation.y,atan2(px-p[0],pz-p[1]),1-Math.exp(-8*dt))
   pip.update(dt,'sing',s.rank,elapsed)
 }else{
   follow(pip,...pos,dt,.53+s.meals*.1,s.rank,feeding?.p)
   if(state==='learned'){
     cue('young')
     if(!nearHunter)notify(s.route?'Pip paddles after you.':'Pip has learned to swim beside you.')
     save()
   }
 }
 // Keep followers outside each other's trunk and shoulder disks through pivots.
 for(const [a,b,gap] of [[partner,hero,1.75],[pip,hero,1.38],[pip,partner,1.41]]){
   const u=a.root.position,v=b.root.position,d=hypot(u.x-v.x,u.z-v.z)
   if(d<gap)place(a,next([v.x,v.z],gap*(u.x-v.x)/(d||1),gap*(u.z-v.z)/(d||1)))
 }
 const sibling=partner.root.position
 const event=tend(s,dt,pipPosition(),[sibling.x,sibling.z],disturbed)
 if(event){
   orient=opt.guidance===2?0:6
   if(event==='open')cue('young')
   else if(event==='closed')notify('The petals folded. Float again when the water is still.')
   else if(event==='shake'||event==='landed')cue(event)
   save()
 }
 if(!feeding)return
 const seasonal=feeding.seasonal
 const result=seasonal?shareHarvest(s,feeding,pipPosition(),dt):share(s,feeding,pipPosition(),dt,false)
 if(result==='done'){
   signal('feed',feeding.p);effects.burst('pickup',feeding.p)
   feeding=null;orient=opt.guidance===2?0:5
   const smelled=(!seasonal||s.gen===3)&&scent(s)
   save()
   if(ready(s)){evolve();return}
   if(seasonal){
     aim()
     notify(smelled?'Pip is nearly full. A Bankstalker caught the scent.':'One meal left. Pip can finish with sunfruit.',4)
   }else if(smelled)notify('A Bankstalker has picked up the scent. Move quietly or cross the pond.',4)
 }else if(result==='stop')feeding=null
}
function coastal(dt,input){
 s.time+=dt;s.ward=max(0,s.ward-dt);warden=max(0,warden-dt);animTime=max(0,animTime-dt)
 orient=max(0,orient-dt);gather=max(0,gather-dt)
 risingTide(s,dt)
 if(watch){
   watch+=dt
   if(watch>=3.4){watch=0;s.charted=true;save();challenge();return}
 }
 let g=scan(),x=input.x,y=input.y
 const assist=g&&(down.ArrowUp||down.follow)&&!down.KeyW
 if(assist&&!watch&&!feeding){
    aim();x=0;y=dist(s.pos,g[0])<(special(g)?1.95:1.6)?0:1
 }
 if(feeding){
   feeding.brake=(feeding.brake||0)+dt
   if(assist||feeding.brake<.22){x=0;y=0}
 }
 if(watch){x=0;y=0;input={}}
 const mov=min(1,hypot(x,y)),swim=ground(...s.pos)<s.tide*3-.31
 if(feeding&&(mov>.08||input.guard||input.bite||input.jump))feeding=null
 const fast=mov>.05&&input.speed&&s.breath>1&&!input.guard
 const dir=mov>.05?facing+atan2(x,-y):s.heading
 const from=s.pos
 if(input.jump&&!swim&&!input.guard&&bound(action,s,dir,fast)){
   signal('bound',s.pos);animTime=0
 }
 const inFlight=action.boost>0
 const lift=stepMotion(action,s,dt,next)
 const pace=travel(s.rank,swim,fast,input.guard)
 if(!inFlight)s.breath=limit(s.breath+dt*pace.breath,0,100)
 if(mov>.05&&!inFlight){
    const speed=pace.speed*mov
    s.heading=turn(s.heading,dir,1-Math.exp(-10*dt))
    s.pos=next(s.pos,dt*speed*sin(dir),dt*speed*cos(dir))
    stepDelay-=dt
    if(stepDelay<0){
      stepDelay=fast?.23:input.guard?.52:.37
      if(swim)signal('splash',s.pos)
      else if(!input.guard){cue('step');if(fast)effects.burst('splash',s.pos)}
    }
 }else if(feeding)s.heading=turn(s.heading,feeding.a,1-Math.exp(-7*dt))
 else if(special(g)&&s.forage.index!==-1&&inReach(g)&&!nearHunter){
   s.heading=turn(s.heading,atan2(g[0][0]-s.pos[0],g[0][1]-s.pos[1]),1-Math.exp(-5*dt))
 }
 encounter(s,dist(from,s.pos),swim,ground(...s.pos),nearHunter?dt:0)
 if(swim)s.hp=min(100,s.hp+dt*(1.5+s.rank.fins))
 g=scan()
 if(input.tap&&!feeding&&!inFlight)invoke(g,inReach(g))
 if(input.call)call()
 if(mode!=='shore'||page)return
 combat(dt,{...input,speed:fast,moving:mov>.05||inFlight,wading:swim,feeding:!!feeding})
 if(!s.hp){modal('lost','Back to the pond','<p>Your family pulls you out of danger. Rest by the pond with Pip. Bankstalkers won’t follow you into deep water.</p>'+button('rest','Rejoin Pip','',true));return}
 hero.root.rotation.y=s.heading;place(hero,s.pos,lift)
 hero.update(dt,inFlight?(s.rank.wings?'glide':'jump'):feeding?'feed':animTime?anim:input.guard?'brace':swim?'swim':fast?'run':mov?'walk':'idle',s.rank,elapsed)
 moveFamily(dt,mov>.08||inFlight||input.bite)
 if(page)return
 garden.update(elapsed,s)
 daylight(s.tide)
 aimCamera(dt)
 seasons(dt,climate(s))
 shorePanel()
 if((saveIn-=dt)<=0)save()
}
function seasons(dt,season){
 const sites=season?foodSites(s):[]
 pond.update(elapsed,season==='rain'?sites:[])
 orchard.update(elapsed,season==='wind'?sites:[])
 skies.update(dt,elapsed,camera,season,opt.quality)
}
function daylight(tide){
 const season=mode==='shore'?climate(s):''
 const rain=season==='rain',wind=season==='wind'
 const dusk=.12+.38*tide+(rain?.28:0)
 lamps.sky.intensity=1.73-dusk*.54
 lamps.sky.color.setHex(rain?0xd6f2ff:wind?0xffefd3:0xfffaf4)
 lamps.star.intensity=(rain?1.57:2.08)-dusk*.64
 if(rain)lamps.star.color.setRGB(.8,.93,1)
 else if(wind)lamps.star.color.setRGB(1,.76,.44)
 else lamps.star.color.setRGB(1,.87-.21*dusk,.65-.18*dusk)
 scene.fog.color.setHex(rain?0xacc7cf:wind?0xf3d9be:0xc1e0de)
 scene.fog.density=rain?.023:.016
 island.update(elapsed,tide,dusk,rain?1:wind?-1:0)
}
function shorePanel(){
 const g=scan(),close=inReach(g)
 const waiting=close&&special(g)&&s.forage.index!==-1&&s.forage.progress<1
 const hints=opt.guidance===1||orient>0
 const guiding=!!g&&hints&&!feeding&&!watch&&!nearHunter
 show('nav',guiding&&!close)
 show('objective',!watch&&(guiding||close||!!feeding))
 show('kb',!watch&&!waiting&&(hints||nearHunter||close))
 show('primary',!waiting&&!feeding)
 if(feeding)panel(feeding.seasonal?(s.gen===2?'Sharing lily seeds':'Opening the husk'):'Sharing sunfruit','Stay close while Pip eats.','','Feed')
 else if(g){
   panel(...prompt(s,g,close,onTouch()),close?g[2]:'Follow')
   const p=g[0],bearing=atan2(p[0]-s.pos[0],-(p[1]-s.pos[1]))+facing
   $('bearing').style.transform='rotate('+(bearing-PI/2)+'rad)'
   put('meters',Math.round(dist(s.pos,p))+' m')
 }else panel('','','','Map')
 const lantern=s.star===3&&s.ward<=0
 show('lantern',!watch)
 $('lantern').disabled=gather>5||!!feeding
 put('lantern',(onTouch()?'':'R · ')+(lantern?'Lantern call':'Call Pip'))
 show('health',s.hp<99||nearHunter);show('breath',s.breath<97)
 $('health').firstElementChild.style.width=s.hp+'%';$('breath').firstElementChild.style.width=s.breath+'%'
 $('vignette').style.opacity=String(action.flash>0?action.flash*1.6:s.hp<28?.16:0)
 put('kb',feeding?'Move to leave the food for later':nearHunter?'B  Brace    F  Bite    Shift  Run    Space  Bound':close?'E  '+g[2]+'     R  Call Pip     M  Map':'WASD  Move    Drag  Look    '+(g?'Q  Face goal    ↑  Follow    ':'')+'M  Map    H  Help')
}
function aimCamera(dt){
 sharing+=(Number(!!feeding)-sharing)*(1-Math.exp(-dt*3))
 const survey=limit(watch/2.9),rise=survey*survey*(3-2*survey)
 const pod=s.gen===3&&s.forage?.trail&&s.forage.index>=0&&s.track!=='star'
 const drop=pod?s.forage.progress*limit((5-dist(s.pos,trees[s.forage.index]))/2):0
 const angle=facing+.6*sharing+.54*drop*(1-sharing)
 const pitch=min(1.03,tilt+.24*drop)
 const center=hero.root.position.clone();center.y=max(ground(...s.pos),s.tide*3-.37)+.96
 center.y+=rise*9.5-.27*sharing
 const portrait=limit((1-camera.aspect)*1.85)
 const focus=limit(.23*portrait+.26*sharing)
 center.x+=(pip.root.position.x-center.x)*focus
 center.z+=(pip.root.position.z-center.z)*focus
 center.z-=rise*8
 const back=new V(sin(angle)*cos(pitch),sin(pitch),cos(angle)*cos(pitch))
 let arm=(zoom-.42*sharing+6*rise)*max(1,min(2.04,.825/camera.aspect))
 for(let d=1.1;d<arm;d+=.32){
   const q=center.clone().addScaledVector(back,d),[a,b]=next([q.x,q.z],0,0,Infinity)
   if(ground(q.x,q.z)>q.y-.25||hypot(q.x-a,q.z-b)>.015){
      arm=max(1.65,d-.35);break
   }
 }
 camera.position.copy(center).addScaledVector(back,arm)
 // Keep the horizontal clearance already measured and pivot above tight turns.
 const safe=min(zoom,3.86)*max(1,min(1.5,.71/camera.aspect))
 const lift=arm<safe?Math.sqrt(max(0,safe*safe-(arm*cos(pitch))**2))-arm*sin(pitch):0
 action.lift=max(lift,(action.lift||0)*Math.exp(-dt*5))
 camera.position.y+=action.lift
 camera.position.y=max(camera.position.y,ground(camera.position.x,camera.position.z)+.55,s.tide*3+.55)
 camera.lookAt(center)
}
function panel(title,hint,progress,action){
 put('chapter',title);put('hint',hint);put('count',progress);put('primary',action)
}
function heroShot(dt){
 const portrait=camera.aspect<.8,t=elapsed*.19
 const pos=[0,17];place(hero,pos)
 hero.root.rotation.set(0,-.93+.085*sin(t),0)
 hero.update(dt,'idle',{legs:1},elapsed)
 pip.root.visible=true
 pip.root.scale.setScalar(.49)
 place(pip,[-1.16,18.22])
 pip.root.rotation.set(0,1.98+.14*sin(t*2.7),0)
 pip.update(dt,'idle',{},elapsed+.8)
 const c=hero.root.position.clone()
 c.y+=.54
 const radius=portrait?3.94/max(.38,camera.aspect):max(3.48,7.21/camera.aspect)
 camera.position.set(.21+.32*sin(t),c.y+.79,17+radius)
 camera.lookAt(c.x-(portrait?.52:radius*camera.aspect*.22),c.y+(portrait?.04:0),17)
 garden.update(elapsed,{...s,eaten:[0,1,2,3,4]});daylight(0)
 partner.root.visible=false
 beasts.forEach(a=>a.root.visible=false)
}
function mini(dt,input){
 const out=run.step(dt,input)
 panel(out.title,out.hint,out.progress,out.action)
 show('primary',!out.returning)
 put('kb',out.returning?'Returning to shore…':'WASD  Steer       Space  '+out.action+'       P  Pause')
 if(out.done){
   const id=mode
   if(id==='cell'){s=fresh();s.rank.fins=out.gifts>0?1:0;shore();cue('call')}
   else if(id==='orbit'){shore();notify('The Long Tide follows the eclipse.')}
   else{
      const first=award(s,id,out.seeds||0)
      shore()
      if(!page)afterAdventure(id,first)
   }
 }else if((saveIn-=dt)<=0)save()
}
function frame(ms){
 const dt=min(.075,(ms-last)*.001)||.016;last=ms
 if(!page||mode==='title'){
   elapsed+=dt
   if((noticeTime-=dt)<=0)put('notice','')
   let input={x:limit(joy[0]+!!down.KeyD-!!down.KeyA+!!down.ArrowRight-!!down.ArrowLeft,-1,1),y:limit(joy[1]+!!down.KeyW-!!down.KeyS+!!down.ArrowUp-!!down.ArrowDown,-1,1),
     tap:!!press.act,held:!!down.act,jump:!!press.jump,bite:!!press.bite,guard:!!down.guard,speed:!!down.speed,call:!!press.KeyR,rank:s.rank}
   press={}
   if(mode==='title')heroShot(dt)
   else if(mode==='shore')coastal(dt,input)
   else mini(dt,input)
   if(mode==='shore'||mode==='title'){
     updateHerd(dt,elapsed,mode,s,camera,partner,pip)
     if(mode==='shore'){
       effects.update(dt,s,action.boost>0)
     }
     renderShore()
   }else if(field)renderer.render(field,camera)
 }else if(page==='win')ridgeView(dt)
 else if(page==='evolve'){
   // Low-memory browsers may refuse a second WebGL context. The choices
   // still work with the main game renderer alone.
   if(preview!==false){
     try{
       if(!preview)preview=createPreview()
       preview.render($('creature'),dt,s.rank,chosen,comparing)
     }catch(error){
       console.warn('Evolution preview unavailable',error)
       preview=false
     }
   }
   if(preview===false){show('creature',false);show('compare',false)}
 }
 audio()
 requestAnimationFrame(frame)
}
function bind(){
 const keys={KeyE:'act',Enter:'act',Space:'act',KeyF:'bite',ShiftLeft:'speed',ShiftRight:'speed',KeyB:'guard'}
 const binding=key=>key==='Space'&&mode==='shore'?'jump':keys[key]||key
 const push=k=>{if(!down[k])press[k]=true;down[k]=true}
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
   const k=e.code
   if(e.target.id==='saveName'){
     if(!e.isComposing&&(e.key==='Enter'||e.key==='Escape')){
       e.preventDefault();command(e.key==='Enter'?'create-save':'saves')
     }
     return
   }
   if(e.target.closest?.('button[data-go]')&&['Space','Enter'].includes(k))return
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter'].includes(k)&&!page&&mode!=='title')e.preventDefault()
   if(k==='F2'){e.preventDefault();if(!page)settings();else if(page==='settings')dismiss();return}
   if(k==='Escape'||k==='KeyP'){
     if(page.startsWith('save'))command(page==='saves'?'save-back':'saves')
     else if(page==='lineage')map()
     else if(page){if(!['evolve','lost','win'].includes(page))dismiss()}
     else pause()
     return
   }
   if(page==='evolve'&&e.target.id!=='compare'){
     if(/^Digit[12]$/.test(k)){
       const choice=all('.traits [data-go^="pick-"]')[Number(k.slice(-1))-1]
       if(choice)command(choice.dataset.go)
     }
     if(k==='Enter'){e.preventDefault();command('inherit')}
     return
   }
   if(page)return
   if(mode==='title'){
     if(k==='Digit1')command('cell');if(k==='Digit2')command('shore')
     if(k==='Enter'&&saved?.state&&e.target.tagName!=='BUTTON')command('continue')
     return
   }
   if(k==='KeyM')map()
   else if(k==='KeyH')info()
   else if(k==='KeyJ'&&mode==='shore')journal()
   else if(k==='KeyQ'&&mode==='shore')aim()
   else push(binding(k))
 })
 onkeyup=e=>{down[binding(e.code)]=false;if(e.code==='Space'){down.jump=down.act=false}}
 onblur=()=>{resetInput();pause();audio()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save();pause()}})
 window.addEventListener('storage',e=>{
   if(mode==='title'&&(e.key===autoKey||!e.key))refreshTitle(store.current())
 })
 window.addEventListener('pagehide',()=>{save();score?.stop()})
 document.addEventListener('fullscreenchange',()=>{resize();if(page==='settings')settings()})
 document.addEventListener('contextmenu',e=>e.preventDefault())
 document.addEventListener('click',e=>{const b=e.target.closest('button[data-go]');if(b&&(!page||b.closest('#sheet'))){b.blur();command(b.dataset.go)}})
 document.addEventListener('pointerdown',e=>{
   unlock()
   if(page||mode==='title')return
   const b=e.target.closest('button')
   if(b){
     if(b.dataset.bind){
        b.setPointerCapture(e.pointerId)
        if(b.id==='primary'&&mode==='shore'&&b.textContent==='Follow')down.follow=true
        if(b.dataset.bind==='speed'){
          if(e.timeStamp-lastRun<320){press.jump=true;lastRun=-Infinity}
          else lastRun=e.timeStamp
        }
        push(b.dataset.bind)
     }
     return
   }
   if(e.target.closest('#stick')){stick=e.pointerId;$('stick').setPointerCapture(stick);drive(e);return}
   if(e.button===2){push('guard');return}
   pointer={x:e.clientX,y:e.clientY,id:e.pointerId,d:0}
 })
 function drive(e){
   const r=$('stick').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1
   const mag=max(.59,hypot(x,y));joy=[x/mag,-y/mag]
   $('stick').firstElementChild.style.transform='translate('+joy[0]*36+'px,'+(-joy[1]*36)+'px)'
 }
 document.addEventListener('pointermove',e=>{
   if(stick===e.pointerId){drive(e);return}
   if(pointer?.id!==e.pointerId)return
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
   pointer.x=e.clientX;pointer.y=e.clientY;pointer.d+=Math.abs(dx)+Math.abs(dy)
   if(mode==='shore'&&!watch){
     facing-=dx*.006*opt.sensitivity
     tilt=limit(tilt+dy*.004*(opt.reverse?-1:1),-.08,1.03)
   }
 })
 function release(e){
   const b=e.target.closest('button')
   if(b?.dataset.bind)down[b.dataset.bind]=false
   if(b?.id==='primary')down.follow=false
   if(e.button===2)down.guard=false
   if(stick===e.pointerId){stick=null;joy=[0,0];$('stick').firstElementChild.style.transform=''}
   if(pointer?.id===e.pointerId){if(pointer.d<8&&e.type==='pointerup')press[mode==='shore'?'bite':'act']=true;pointer=null}
 }
 document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release)
 window.addEventListener('wheel',e=>{if(!page)zoom=limit(zoom+e.deltaY*.004,3.3,8)})
 window.addEventListener('resize',resize)
}
async function start(){
 renderer=new T.WebGLRenderer({canvas:$('sea'),antialias:true,powerPreference:'high-performance'})
 camera=new T.PerspectiveCamera(49,1,.05,430)
 resize()
 scene=new T.Scene();scene.background=new T.Color(0xb7e3ea);scene.fog=new T.FogExp2(0xc1e0de,.016)
 lighting(scene);island=world(scene);garden=groves(scene,ground)
 pond=lilies(scene);orchard=windtree(scene,ground);skies=weather(scene)
 effects=createEffects(scene,ground)
 await loadAnimals()
 hero=animal();partner=animal();pip=animal()
 beasts=dens.map(()=>animal('hunter'));shells=Array.from({length:3},()=>animal('shell'))
 updateHerd=createHerd(shells,island,place,dist)
 for(const a of [hero,pip,partner,...beasts,...shells]){scene.add(a.root);shadow(a,1.04)}
 bind();switchMode('title')
 show('beginnings',true);show('loading',false)
 requestAnimationFrame(frame)
}
start().catch(e=>{console.error(e);put('loading','Could not load Tidekin. Use a browser with WebGL 2 and reload this page.')})

