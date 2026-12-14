import * as T from 'three'
import {loadAnimals,animal} from './animal.js'
import {world,ground} from './world.js'
import {cell} from './cell.js'
import {orbit} from './orbit.js'
import {groves} from './groves.js'
import {trip} from './trips.js'
import {gates,traits,village,ridges,limit,dist,dens,fresh,valid,goal,advance,award,strike,deadline,land,completed,lesson,ready,adventureName,ridgeName,startEscape} from './campaign.js'
import {button,chapters,guideText,journey,adventureList,prompt} from './journal.js'
import {createHerd} from './herd.js'

const $=id=>document.getElementById(id), all=q=>document.querySelectorAll(q)
const {sin,cos,atan2,hypot,PI,min,max}=Math, V=T.Vector3
const put=(id,text)=>{if($(id).textContent!==text)$(id).textContent=text}
const show=(id,on)=>{$(id).hidden=!on}
const key='tidekin.coast.v1', config='tidekin.settings'
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function write(k,data){try{localStorage.setItem(k,JSON.stringify(data));return true}catch{return false}}
const opt={sound:true,quality:1,reverse:false,sensitivity:1,...read(config)}
let s=fresh(),saved=read(key),mode='title',page='',elapsed=0,saveIn=0,noticeTime=0,run=null,field=null
let renderer,camera,island,garden,scene,guide,hero,partner,pip,beasts,shells,updateHerd
let facing=0,tilt=.31,zoom=5,anim='',animTime=0,lastBite=0,warden=0,song=0,block=0,stepDelay=0
let ctx,backPage='',down={},press={},pointer=null,stick=null,joy=[0,0],last=0
const turn=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u
function notify(msg,time=3.5){put('notice',msg);noticeTime=time}
function save(){
  if(mode!=='shore'||s.hp<=0)return
  saved=JSON.parse(JSON.stringify(s))
  if(!write(key,saved)) notify('Storage unavailable. Keep this tab open to continue.')
  saveIn=5
}
function unlock(){
  if(!ctx && window.AudioContext)ctx=new AudioContext()
  if(ctx?.state==='suspended')ctx.resume()
}
function chime(notes,amp=.045,span=.3){
  if(!opt.sound||!ctx||ctx.state!=='running')return
  notes.forEach((hz,i)=>{
    const a=ctx.createOscillator(),g=ctx.createGain(),start=ctx.currentTime+i*.105
    a.type=hz<140?'triangle':'sine';a.frequency.setValueAtTime(hz,start)
    a.frequency.exponentialRampToValueAtTime(hz*(hz<140?.49:1.012),start+span)
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(amp,start+.022)
    g.gain.exponentialRampToValueAtTime(.0001,start+span)
    a.connect(g);g.connect(ctx.destination);a.start(start);a.stop(start+span+.02)
  })
}
const touch=matchMedia('(pointer:coarse)')
function onTouch(){return touch.matches||innerWidth<=850}
function resetInput(){down={};press={};pointer=stick=null;joy=[0,0];$('stick').firstElementChild.style.transform=''}
function lockMenus(open){
 for(const id of ['splash','toolbar','hud'])$(id).inert=open
}
function modal(id,title,content){
  lockMenus(true)
  page=id;resetInput();show('modal',true);$('sheet').dataset.page=id
  const exit=id==='help'?'back':id==='map'?'close':''
  const x=exit?'<button class="dismiss" aria-label="Close" data-go="'+exit+'">×</button>':''
  $('body').innerHTML=x+'<div class="section">Tidekin &nbsp; / &nbsp; '+(mode==='title'?'THE LONG TIDE':'GENERATION '+s.gen)+'</div><h2 id="dialog-heading">'+title+'</h2>'+content
  $('sheet').scrollTop=0
  $('sheet').focus({preventScroll:true})
}
function dismiss(){lockMenus(false);page='';show('modal',false);resetInput()}
function info(){
 backPage=page
 modal('help','How to play',guideText(mode==='title'&&valid(saved)?saved:s,mode,garden.fruit))
}
function settings(){
 if(page!=='settings')backPage=page
 modal('settings','Settings',
 button('full','Fullscreen <span>'+(document.fullscreenElement?'Exit':'Enter')+'</span>')+
 button('sound','Sound <span>'+(opt.sound?'On':'Off')+'</span>')+
 button('quality','Graphics <span>'+['Low','Balanced','High'][opt.quality]+'</span>')+
 button('reverse','Invert vertical look <span>'+(opt.reverse?'On':'Off')+'</span>')+
 button('sense','Look sensitivity <span>'+Math.round(opt.sensitivity*100)+'%</span>')+
 '<p>Autosaves on shore in this browser. Each device has a separate family.</p>'+button('back','Done','',true))
}
function pause(){
 if(mode==='title'||page)return
 save()
 modal('pause','Game paused',(mode==='shore'?'<p>'+journey(s,garden.fruit)+'</p>':'')+button('close','Resume','',true)+
 (mode==='shore'?(s.route?button('rest','Return to the pond'):button('map','Map & adventures')):(mode!=='cell'?button('leave','Return to shore') :''))+
 button('help','How to play')+button('settings','Settings')+button('title','Return to title'))
}
function map(){
 if(mode!=='shore'||s.route){if(s.route)notify('Finish the escape or use Pause to rest.');return}
 const target=goal(s,garden.fruit)
 const story=s.won?button('ending','Story complete','View your rescue and family record',true):
    button('main',s.track==='star'?'Return to the family story':'Follow the family story',journey(s,garden.fruit),true)
 modal('map','Your coast','<div class="atlas"><div>'+story+chapters(s)+
   '<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas></div><div>'+
   adventureList(s)+'</div></div>'+button('close','Back to shore'))
 const c=$('chart').getContext('2d')
 c.save();c.translate(380,210)
 for(let z=-72;z<72;z++)for(let x=-72;x<72;x++){
   const y=ground(x,z)
   if(hypot(x,z)>70)continue
   c.fillStyle=y<0?'#166682':y<.5?'#c6b682':y<3?'#397565':y<6?'#50816e':'#a7b397';c.fillRect(x*2.78,z*2.78,3,3)
 }
 c.textBaseline='middle';c.font='600 28px system-ui'
 function pin(p,name,color,dir=1){const [x,y]=p.map(a=>a*2.78);c.beginPath();c.arc(x,y,9,0,PI*2);c.fillStyle=color;c.fill();c.textAlign=dir===1?'left':'right';c.strokeStyle='#09282b';c.lineWidth=5;c.strokeText(name,x+dir*15,y);c.fillText(name,x+dir*15,y)}
 pin([0,-38],'Starfall','#e3c5ed');pin(village,'Village','#faf0bc');pin(ridges.east,'Dawn Spires','#fff3cc');pin(ridges.west,'Moonwood','#fff3cc',-1)
 if(target)pin(target[0],'Goal','#ffd062')
 pin(s.pos,'You','#acfdec',-1);c.restore()
}
function evolve(){
 save()
 const id=s.meals>=3?'':lesson(s)
 const reward=id?(id==='star'?'Lantern call':traits[gates[id].reward][0]):''
 const intro=id?adventureName(id)+' complete · '+reward+' earned':'Pip ate three sunfruit'
 modal('evolve','Generation '+(s.gen+1)+' of 4','<div class="nextstep"><strong>'+intro+'</strong><p>'+
   (s.gen===3?'One last trait. Next, gather reeds to build the village.':'Choose a trait. Another new adventure or three fruit earns your next evolution.')+
   '</p></div>'+
   Object.entries(traits).filter(([k])=>s.rank[k]<3).map(([k,[name,tip]])=>button('evolve-'+k,name+' <span>'+s.rank[k]+' → '+(s.rank[k]+1)+'</span>',tip)).join(''))
}
function ending(){
 const where=s.finish?' at '+ridgeName(s.finish):''
 modal('win','Above the tide','<div class="nextstep"><strong>Story complete</strong><p>You called Pip to safety'+where+'. The waters receded and your family survived.</p></div>'+
   chapters(s)+'<p>Escape time <strong>'+s.best.toFixed(1)+' s</strong> · Hunters defeated <strong>'+s.kills+'</strong> · Adventures <strong>'+completed(s).length+' / 4</strong></p>'+
   button('title','Finish & return to title','Your completed story is saved.',true)+button('roam','Explore freely','No timer or required quests.'))
}
function afterAdventure(id,first){
 if(ready(s)){evolve();return}
 const gift=id==='star'?'Lantern call':traits[gates[id].reward][0]
 modal('reward',adventureName(id)+' complete','<div class="nextstep"><strong>'+completed(s).length+' of 4 adventures complete</strong><p>'+
    (first?gift+' unlocked.':'Replay finished. You already earned this trait.')+'</p></div>'+
    '<p>'+journey(s,garden.fruit)+'</p>'+button(s.won?'roam':'main',s.won?'Explore freely':'Follow the family story','',true)+button('map','View map'))
}
function challenge(){
 modal('escape','The Long Tide','<p>Choose high ground. Lead Pip to the marker and call the family together. You have <strong>'+deadline(s)+' seconds</strong> from the moment you choose. Reach the gold diamond and use Call to finish. Only one ridge is required.</p>'+
 button('east','Dawn Spires','Cross the red stone ridge.')+button('west','Moonwood','Climb the forest trail.')+button('close','Choose later'))
}
function switchMode(next){
 mode=next;dismiss();show('splash',next==='title');show('hud',next!=='title')
 const film=next==='cell'||next==='orbit', coast=next==='shore'
 show('sea',!film);show('micro',film);show('stats',coast);show('target',false);show('nav',coast)
 $('hudbuttons').querySelector('[data-go="map"]').hidden=!coast
 document.querySelector('[data-go="pause"]').hidden=next==='title'
 $('moves').classList.toggle('single',!coast)
 for(const b of all('#moves button:not(#primary)'))b.hidden=!coast
 show('primary',true);show('pulse',false);notify('',0);lastBite=animTime=0
 if(next==='title'){
   const resume=document.querySelector('[data-go="continue"]')
   resume.hidden=!valid(saved)
   resume.textContent=saved?.won&&!saved.track?'View completed story':'Continue family'
   document.querySelector('[data-go="cell"]').classList.toggle('sun',!valid(saved))
 }
}
function shore(reset=true){
 if(run&&field){
   scene.add(hero.root)
   const disposed=new Set()
   field.traverse(obj=>{
     for(const x of [obj.geometry,...(Array.isArray(obj.material)?obj.material:[obj.material])]) if(x&&!disposed.has(x)){x.dispose();disposed.add(x)}
   })
 }
 run=field=null
 switchMode('shore')
 if(reset){facing=s.heading-PI;tilt=.32;zoom=5.35}
 hero.root.rotation.set(0,s.heading,0)
 const [x,z]=s.pos
 place(hero,s.pos);partner.root.rotation.y=pip.root.rotation.y=s.heading;place(partner,island.resolve(x-1.8,z+1.9));place(pip,island.resolve(x+1.6,z+2))
 partner.root.visible=pip.root.visible=true
 save()
 if(ready(s))evolve()
}
function begin(id){
 if(id==='continue'){
   if(!valid(saved))return
   s=JSON.parse(JSON.stringify(saved))
   if(s.won){s.route='';s.remaining=s.tide=0}
   if(s.star===3||s.route)s.track=''
   shore()
   if(s.won&&!s.track)ending()
   else if(!page&&goal(s,garden.fruit))aim()
   return
 }
 if(valid(saved)&&page!=='replace'){
    modal('replace','Start a new family?', '<p>This replaces the family saved in this browser when you reach shore.</p>'+button('new-'+id,'Start again')+button('close','Keep my family','',true));return
 }
 s=fresh();warden=block=song=0
 if(id==='cell'){switchMode(id);run=cell($('micro'))}
 else{shore();notify('Three evolutions unlock the village. Open Map to see your path.')}
}
function expedition(id){
 s.track='';save();switchMode(id)
 if(id==='orbit'){run=orbit($('micro'));return}
 field=new T.Scene();field.background=new T.Color(0x87d6e6);lighting(field)
 hero.root.scale.setScalar(1)
 run=trip(id,field,camera,hero)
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
 chime([434,640],.025,.15)
 if(['cell','shore','continue'].includes(k))begin(k)
 else if(k.startsWith('new-'))begin(k.slice(4))
 else if(k==='pause')pause()
 else if(k==='settings')settings()
 else if(k==='help')info()
 else if(k==='back'){dismiss();if(backPage==='pause')pause()}
 else if(k==='close')dismiss()
 else if(k==='map')map()
 else if(k==='title'){save();if(run&&mode!=='cell')shore();run=null;s=fresh();switchMode('title')}
 else if(k==='leave')shore()
 else if(k==='main'||k==='star'||k==='roam'){
   s.track=k==='star'&&s.star<3?'star':'';dismiss();aim();save()
 }else if(k==='ending'&&s.won)ending()
 else if(k==='lantern'){if(!page&&mode==='shore')call()}
 else if(k.startsWith('replay-')&&s.trips.includes(k.slice(7))){
   const id=k.slice(7)
   modal('replay','Replay '+gates[id].name+'?','<p>You already finished this adventure. Replaying it is optional and won’t advance the story.</p>'+
      button('map','Back to map','',true)+button('again-'+id,'Replay adventure'))
 }else if(k.startsWith('again-')&&s.trips.includes(k.slice(6)))expedition(k.slice(6))
 else if(gates[k]&&!s.trips.includes(k))expedition(k)
 else if(k==='retry'){s.route='';s.remaining=s.tide=0;s.pos=[0,35];s.hp=100;shore();challenge()}
 else if(k==='rest'){s.route='';s.remaining=s.tide=0;s.pos=[0,17];s.hp=s.breath=100;shore()}
 else if(ridges[k]&&startEscape(s,k)){dismiss();aim();save()}
 else if(k.startsWith('evolve-')){
   const trait=k.slice(7)
   if(advance(s,trait)){
     dismiss();chime([332,446,557,664]);aim();save()
     if(ready(s))evolve()
     else notify(traits[trait][0]+' inherited · '+(s.gen===4?'Gather reeds for your first tower.':(4-s.gen)+' more evolution'+(s.gen===3?'':'s')+' to unlock the village.'))
   }
 }else if(['sound','reverse','quality','sense'].includes(k)){
   if(k==='sense')opt.sensitivity=opt.sensitivity>=1.5?.5:opt.sensitivity+.25
   else opt[k]=k==='quality'?(opt[k]+1)%3:!opt[k]
   write(config,opt);resize();settings()
 }
}
function aim(){const p=scan()?.[0];if(!p)return;facing=atan2(s.pos[0]-p[0],s.pos[1]-p[1]);tilt=.33}
function resize(){
 const w=innerWidth,h=innerHeight,ratio=min(devicePixelRatio,[.75,1.2,1.8][opt.quality],Math.sqrt(2400000/(w*h)))
 renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 $('micro').width=Math.round(w*min(1.5,devicePixelRatio));$('micro').height=Math.round(h*min(1.5,devicePixelRatio))
}
function lighting(sc){
 const sky=new T.HemisphereLight(0xfffaf4,0xacc4b2,1.83),star=new T.DirectionalLight(0xffefc8,2.36)
 star.position.set(24,44,20);sc.add(star,sky)
}
function place(a,p,extra=0){a.root.position.set(p[0],max(ground(...p),s.tide*3-.37)+extra,p[1])}
function next(p,x,z,cap=70){
 let a=p[0]+x,b=p[1]+z
 const scale=min(1,cap/max(.01,hypot(a,b)))
 a*=scale;b*=scale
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
 const mesh=new T.Mesh(new T.PlaneGeometry(2*r,2.6*r),new T.MeshBasicMaterial({map:new T.CanvasTexture(texture),transparent:true,depthWrite:false}))
 mesh.rotation.x=-PI/2;mesh.scale.set(.64,1,1);mesh.position.y=.063;a.root.add(mesh)
}
function follow(a,x,z,dt,scale,rank={}){
 const p=a.root.position,d=hypot(x-p.x,z-p.z),move=min(d,dt*(5+min(10,d)))
 const dx=(x-p.x)/(d||1),dz=(z-p.z)/(d||1)
 a.root.scale.setScalar(scale)
 if(d>.25){place(a,next([p.x,p.z],dx*move,dz*move));a.root.rotation.y=turn(a.root.rotation.y,atan2(dx,dz),min(1,dt*8))}
 else place(a,[p.x,p.z])
 a.update(dt,d>2?'run':d>.25?'walk':'idle',rank,elapsed)
}
// Side trips start from the map. Passing a gate can never replace the
// diamond, even when returning to exactly the same place after a trip.
function scan(){return goal(s,garden.fruit)}
function inReach(g){return !!g&&dist(s.pos,g[0])<=(g[2]==='Feed'?2.48:2.95)}
function invoke(g,close){
 if(!g){map();return}
 const [p,,act]=g
 if(!close){aim();return}
 animTime=.75;anim='feed'
 if(act==='Feed'){
   const i=garden.fruit.indexOf(p)
   if(i<0||s.eaten.includes(i))return
   s.eaten.push(i);s.meals++;s.hp=min(100,s.hp+15)
   chime([498,631,756]);notify('Pip ate a sunfruit  ·  '+s.meals+' of 3')
   if(s.meals===3)evolve()
 }else if(act==='Sing'){
   anim='sing'
   if(Math.abs(song-.5)>.175){chime([210]);notify('Tap inside the green band.',1);return}
   s.notes++;song=0;chime([490,646,785])
   if(s.notes>=2+s.star){
     s.notes=0;s.rank.star=++s.star;s.hp=100;warden=12
     if(s.star===3){s.track='';save();afterAdventure('star',true);return}
     notify(['Star feelers  ·  Find fruit from farther away','Amber fins  ·  Cheaper sprints','Lantern plume  ·  R calls the flock'][s.star-1])
   }
 }else if(act==='Gather'){s.wood++;notify('Reeds gathered. Return to the village.');chime([380,590])}
 else if(act==='Build'){s.towers++;notify(s.towers===1?'First tower raised · Gather the second bundle.':'Both towers lit · Launch into orbit here.');chime([280,380,580,750])}
 else if(act==='Launch')expedition('orbit')
 else if(act==='Escape')challenge()
 else if(act==='Call'){
   if(pip.root.position.distanceTo(hero.root.position)>5){notify('Wait for Pip to reach you.');return}
   if(land(s)){save();guide.visible=false;chime([370,490,610,740,986]);ending()}
 }
 save()
}
function call(){if(s.star===3&&!s.ward){s.ward=24;warden=6;anim='sing';animTime=1.2;notify('Lantern call  ·  Family protected for 6 seconds');chime([510,730,984]);save()}}
function combat(dt,input){
 let victim=null,range=9
 lastBite=max(0,lastBite-dt)
 const brace=input.guard&&s.breath>2
 block=brace?block+dt:0
 const hit=(h,counter=false)=>{
   const result=strike(s,h,counter)
   if(!result)return
   anim='bite';animTime=.47;lastBite=.58
   hero.root.rotation.y=s.heading=atan2(h.pos[0]-s.pos[0],h.pos[1]-s.pos[1])
   chime([96,64],.11)
   if(result===2){h.death=1;notify('Bankstalker killed  ·  Food and breath restored');save()}
   else notify(counter?'Counter hit!':'Hit!  ·  Bite again or hold Brace',.95)
 }
 for(const [i,h] of s.hunters.entries()){
   const a=beasts[i],d=dist(h.pos,s.pos)
   if(h.hp<=0){
      h.death=max(0,(h.death||0)-dt)
      a.root.visible=h.death>0;a.root.rotation.z=1.33*(1-h.death);a.root.scale.setScalar(limit(h.death*3))
      continue
   }
   a.root.visible=d<36;a.root.rotation.z=0;a.root.scale.setScalar(1.13)
   if(d>=36)continue
   const near=d<9&&!s.route&&warden<=0&&dist(h.pos,dens[i])<16
   const want=near?s.pos:dens[i],gap=dist(h.pos,want)
   const angle=atan2(want[0]-h.pos[0],want[1]-h.pos[1])
   if(near||gap>.3)a.root.rotation.y=turn(a.root.rotation.y,angle,min(1,8*dt))
   h.cool=max(0,h.cool-dt)
   let action='idle'
   if(!near)h.attack=0
   if(near && h.attack>0){
      h.attack=max(0,h.attack-dt)
      action=h.attack<.38?'bite':'idle'
      if(h.attack===0){
         if(d<2.95){
            if(brace&&block<.85)hit(h,true)
            else{s.hp=max(0,s.hp-(brace?4:17-3*s.rank.armor));chime([81],.11)}
         }
         h.cool=1.4
      }
   }else if(near&&gap<2.45&&h.cool<=0){h.attack=.95;chime([130,89],.08)}
   else if(gap>(near?2.23:.36)){
      const v=min(gap,dt*(near?3.35:1.9))
      h.pos=next(h.pos,sin(angle)*v,cos(angle)*v)
      action=near?'run':'walk'
   }
   if(d<1.95){
     const u=(1.95-d)/(d||1)
     h.pos=next(h.pos,(h.pos[0]-s.pos[0])*u,(h.pos[1]-s.pos[1])*u)
   }
   place(a,h.pos);a.update(dt,action,{},elapsed)
   if(near&&d<range){victim=h;range=d}
 }
 if(victim&&input.bite&&lastBite===0){
   if(range>3.05)notify('Move closer to bite.',1)
   else if(s.breath<10)notify('Rest to recover breath.',1)
   else hit(victim)
 }
 show('target',!!victim&&victim.hp>0)
 if(victim){
   put('targetname',victim.attack>0?'Lunge! Brace now':range<3.05?'In range · Bite to kill':'Bankstalker · Stay alert')
   $('target').lastElementChild.firstElementChild.style.width=victim.hp+'%'
 }
}
function coastal(dt,input){
 s.time+=dt;s.ward=max(0,s.ward-dt);warden=max(0,warden-dt);animTime=max(0,animTime-dt)
 if(s.route){
   s.remaining=max(0,s.remaining-dt);s.tide=1-s.remaining/deadline(s)
   if(!s.remaining){
      modal('lost','The tide arrived','<p>Pip is safe at the village. Choose a ridge and try again. All your traits are intact.</p>'+button('retry','Try again','',true)+button('rest','Return to shore'));return
   }
 }
 let g=scan()
 let x=input.x,y=input.y
 if(g&&(down.ArrowUp||down.follow)&&!down.KeyW){
    aim();x=0;y=dist(s.pos,g[0])<1.5?0:1
 }
 const mov=min(1,hypot(x,y)),swim=ground(...s.pos)<s.tide*3-.31
 const fast=mov>.05&&input.speed&&s.breath>1&&!input.guard
 s.breath=limit(s.breath+dt*(fast?(-13+s.rank.legs+(s.rank.star>1?3:0)):input.guard?-4:14),0,100)
 if(mov>.05){
    const speed=(4.1+s.rank.legs*.54)*(swim?.64+.2*s.rank.fins:1)*(fast?1.62+s.rank.wings*.09:input.guard?.4:1)*mov
    const dir=facing+atan2(x,-y)
    s.heading=turn(s.heading,dir,1-Math.exp(-13*dt))
    s.pos=next(s.pos,dt*speed*sin(dir),dt*speed*cos(dir))
    stepDelay-=dt
    if(stepDelay<0){stepDelay=fast?.21:.37;chime([swim?149:70],.009,.13)}
 }
 if(swim)s.hp=min(100,s.hp+dt*(1.5+s.rank.fins))
 song=(song+dt/(1.75-s.star*.14))%1
 g=scan()
 if(input.tap)invoke(g,inReach(g))
 if(input.call)call()
 if(mode!=='shore'||page)return
 combat(dt,input)
 if(!s.hp){modal('lost','Return to the pond','<p>Your family pulled you out of danger. Rest at the pond, then try a counter just before the next bite.</p>'+button('rest','Rejoin Pip','',true));return}
 const [px,pz]=s.pos
 hero.root.rotation.y=s.heading;place(hero,s.pos)
 hero.update(dt,animTime?anim:input.guard?'brace':swim?'swim':fast?'run':mov?'walk':'idle',s.rank,elapsed)
 const dx=sin(s.heading),dz=cos(s.heading)
 follow(partner,px-1.45*dx+1.75*dz,pz-1.45*dz-1.75*dx,dt,.92,s.rank)
 follow(pip,px-dx-1.55*dz,pz-dz+1.55*dx,dt,.53+s.meals*.1,s.rank)
 // Keep followers outside each other's trunk and shoulder disks through pivots.
 for(const [a,b,gap] of [[partner,hero,1.75],[pip,hero,1.38],[pip,partner,1.41]]){
   const u=a.root.position,v=b.root.position,d=hypot(u.x-v.x,u.z-v.z)
   if(d<gap)place(a,next([v.x,v.z],gap*(u.x-v.x)/(d||1),gap*(u.z-v.z)/(d||1)))
 }
 garden.update(elapsed,s);island.update(elapsed,s.tide)
 aimCamera()
 g=scan()
 guide.visible=!!g;show('nav',!!g)
 const close=inReach(g)
 const singing=close&&g[2]==='Sing'
 show('pulse',singing)
 if(g){
   const p=g[0],d=dist(s.pos,p)
   guide.position.set(p[0],max(s.tide*3,ground(...p))+2.28+sin(elapsed*2.9)*.15,p[1])
   guide.rotation.y=elapsed*1.3
   if(singing)$('pulse').firstElementChild.style.left=(song*99)+'%'
   panel(...prompt(s,g,close,onTouch()),close?g[2]:'Follow')
   const bearing=atan2(p[0]-px,-(p[1]-pz))+facing
   $('bearing').style.transform='rotate('+(bearing-PI/2)+'rad)'
   put('meters',Math.round(d)+' m')
 }else panel('Story complete','Explore freely. Open Map for optional adventures.',completed(s).length+' / 4','Map')
 show('lantern',s.star===3);show('area',s.star!==3)
 $('lantern').disabled=s.ward>0
 put('lantern',s.ward>0?'Lantern · '+Math.ceil(s.ward)+'s':onTouch()?'Lantern call':'R · Lantern call')
 put('area',px>34?'Dawn Spires':px<-34?'Moonwood':pz<-25?'Starfall':pz>29?'The village':'Silt Basin')
 $('health').firstElementChild.style.width=s.hp+'%';$('breath').firstElementChild.style.width=s.breath+'%'
 put('gen','Gen '+s.gen+'  ·  '+s.kills+' kills')
 put('kb','WASD  Move    Drag  Look    Shift  Sprint    '+(g?close?'E  '+g[2]:'↑  Follow':'Free roam')+'    F  Bite    M  Map    H  Help')
 if((saveIn-=dt)<=0)save()
}
function aimCamera(){
 const center=hero.root.position.clone();center.y+=.96
 const back=new V(sin(facing)*cos(tilt),sin(tilt),cos(facing)*cos(tilt))
 let arm=zoom*(camera.aspect<1?1.18:1)
 for(let d=1.1;d<arm;d+=.32){
   const q=center.clone().addScaledVector(back,d),[a,b]=next([q.x,q.z],0,0,Infinity)
   if(ground(q.x,q.z)>q.y-.25||hypot(q.x-a,q.z-b)>.015){
      arm=max(1.65,d-.35);break
   }
 }
 camera.position.copy(center).addScaledVector(back,arm)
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
 hero.update(dt,'idle',{star:1,legs:1},elapsed)
 const c=hero.root.position.clone()
 c.y+=.54
 const radius=portrait?2.95/max(.38,camera.aspect):max(2.82,5.65/camera.aspect)
 camera.position.set(.21+.32*sin(t),c.y+.79,17+radius)
 camera.lookAt(c.x-(portrait?0:radius*camera.aspect*.189),c.y+(portrait?.04:0),17)
 garden.update(elapsed,{...s,eaten:[0,1,2,3,4]});island.update(elapsed,0)
 guide.visible=false;partner.root.visible=pip.root.visible=false
 beasts.forEach(a=>a.root.visible=false)
}
function mini(dt,input){
 const out=run.step(dt,input)
 panel(out.title,out.hint,out.progress,out.action)
 show('primary',!out.returning)
 put('kb',out.returning?'Returning to shore…':'WASD  Steer       Space  '+out.action+'       P  Pause')
 if(out.done){
   const id=mode;chime([392,523,659,784])
   if(id==='cell'){s=fresh();s.rank.fins=out.gifts>0?1:0;shore();notify('Welcome to shore! Feed Pip or try an adventure in Map.')}
   else if(id==='orbit'){s.charted=true;shore();challenge()}
   else{
      const first=award(s,id,out.seeds||0)
      shore()
      if(!page)afterAdventure(id,first)
   }
 }
}
function frame(ms){
 const dt=min(.075,(ms-last)*.001)||.016;last=ms
 if(!page||mode==='title'){
   elapsed+=dt
   if((noticeTime-=dt)<=0)put('notice','')
   let input={x:limit(joy[0]+!!down.KeyD-!!down.KeyA+!!down.ArrowRight-!!down.ArrowLeft,-1,1),y:limit(joy[1]+!!down.KeyW-!!down.KeyS+!!down.ArrowUp-!!down.ArrowDown,-1,1),
     tap:!!press.act,held:!!down.act,bite:!!press.bite,guard:!!down.guard,speed:!!down.speed,call:!!press.KeyR,rank:s.rank}
   press={}
   guide.visible=mode==='shore'
   if(mode==='title')heroShot(dt)
   else if(mode==='shore')coastal(dt,input)
   else mini(dt,input)
   if(mode==='shore'||mode==='title'){
     updateHerd(dt,elapsed,mode,s,camera,partner,pip)
     renderer.render(scene,camera)
   }else if(field)renderer.render(field,camera)
 }
 requestAnimationFrame(frame)
}
function bind(){
 const keys={KeyE:'act',Enter:'act',Space:'act',KeyF:'bite',ShiftLeft:'speed',ShiftRight:'speed',KeyB:'guard'}
 const push=k=>{if(!down[k])press[k]=true;down[k]=true}
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
   const k=e.code
   if(e.target.closest?.('button[data-go]')&&['Space','Enter'].includes(k))return
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter'].includes(k)&&!page&&mode!=='title')e.preventDefault()
   if(k==='F2'){e.preventDefault();if(!page)settings();else if(page==='settings')dismiss();return}
   if(k==='Escape'||k==='KeyP'){
     if(page){if(!['evolve','lost','win'].includes(page))dismiss()}
     else pause()
     return
   }
   if(page)return
   if(mode==='title'){
     if(k==='Digit1')command('cell');if(k==='Digit2')command('shore')
     if(k==='Enter'&&valid(saved)&&e.target.tagName!=='BUTTON')command('continue')
     return
   }
   if(k==='KeyM')map()
   else if(k==='KeyH')info()
   else if(k==='KeyQ'&&mode==='shore')aim()
   else push(keys[k]||k)
 })
 onkeyup=e=>down[keys[e.code]||e.code]=false
 onblur=()=>{resetInput();pause()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save();pause()}})
 window.addEventListener('pagehide',save)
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
   if(mode==='shore'){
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
 await loadAnimals()
 hero=animal();partner=animal();pip=animal()
 beasts=dens.map(()=>animal('hunter'));shells=Array.from({length:3},()=>animal('shell'))
 updateHerd=createHerd(shells,island,place,dist)
 for(const a of [hero,pip,partner,...beasts,...shells]){scene.add(a.root);shadow(a,1.04)}
 guide=new T.Mesh(new T.OctahedronGeometry(.3),new T.MeshBasicMaterial({color:0xffdb69}))
 scene.add(guide)
 bind();switchMode('title')
 show('beginnings',true);show('loading',false)
 requestAnimationFrame(frame)
}
start().catch(e=>{console.error(e);put('loading','Could not load Tidekin. Use a browser with WebGL 2 and reload this page.')})

