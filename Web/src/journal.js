import {adventureName,completed,gates,goal,storyStep,traits} from './campaign.js'

export const button=(id,t,tip='',strong=false)=>'<button data-go="'+id+'" class="'+(strong?'sun':'')+'">'+t+(tip?'<small>'+tip+'</small>':'')+'</button>'
const objectives=['Raise four generations','Build both watchtowers','Survey four worlds','Escape the Long Tide']

export function chapters(s){
 const at=storyStep(s)
 const detail=['Generation '+s.gen+' / 4',s.towers+' / 2 towers',s.charted?'Surveyed':'Launch from the village',s.route?'Call Pip on the ridge':'Choose one ridge']
 return '<ol class="chapters">'+objectives.map((label,i)=>
   '<li class="'+(i<at?'done':i===at?'current':'')+'"><b>'+(i<at?'✓':i+1)+'</b><div>'+label+
   '<small>'+(i<at?'Complete':detail[i])+'</small></div></li>').join('')+'</ol>'
}
export function journey(s,fruit){
 const g=goal(s,fruit,'')
 if(!g)return 'You saved Pip. Explore freely or view the ending.'
 if(s.gen<4)return 'Generation '+s.gen+' of 4 · '+s.meals+' / 3 fruit. Defeat a hunter or finish a new adventure to evolve now.'
 return g[3]
}
export function guideText(s,mode,fruit){
 const tip={
   cell:'Steer through three pools. Collect three gold clusters in each. Burst past pink hunters. Blue gifts absorb a sting.',
   orbit:'Steer to each world and scan inside its ring. After four scans, choose a ridge to escape the flood.',
   star:'At each flower, tap Sing as the marker crosses the green band. Sing two, then three, then four notes. A miss costs nothing.',
   reef:'Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.',
   wind:'Guide the windray through six hoops, then reach the ray and use Free ray.',
   cloud:'Jump between the crowns. When you reach the nest, use Call to bring Fern home.'
 }
 const focus=mode==='shore'&&s.track==='star'?'star':mode
 const heading=mode==='title'?(s.won?'Your family is safe':'Get Pip to high ground'):focus==='shore'?'Your next step':focus==='cell'?'Begin as a cell':focus==='orbit'?'Orbital survey':adventureName(focus)
 return '<div class="nextstep"><strong>'+heading+'</strong><p>'+(tip[focus]||(mode==='title'&&s.gen===1&&!s.meals&&!s.trips.length?'Start as a cell or go straight to shore. The flood waits until you choose an escape route.':journey(s,fruit)))+'</p></div>'+
  chapters(s)+
  '<p><strong>Wild Rush.</strong> Choose this at the title for a separate 75-second challenge. Grab 12 pearls and race to the green beacon. Your family save stays safe.</p>'+
  '<p><strong>Move</strong> with WASD or the left stick. Drag to look. Hold ↑ or the gold Follow button on shore. Press E or tap the gold action when you arrive.</p>'+
  '<p><strong>Grow.</strong> Feed Pip three times, defeat a hunter or finish a new adventure on the Map. Choose a trait and press Evolve. Generation four can build.</p>'+
  '<p><strong>Defend Pip.</strong> Use Bite (F or left click). Brace (B or right click) just before a lunge to counter. Use Space or tap Run to dash through a hunter or a wave.</p>'+
  '<p><strong>Finish.</strong> Gather and deliver reeds twice, then launch at the village. Scan four worlds, choose one ridge and call Pip at the top. You only need one rescue to finish.</p>'+
  button('back','Got it','',true)
}
export function adventureList(s){
 const cleared=completed(s)
 const rewards={star:'Lantern call',...Object.fromEntries(Object.entries(gates).map(([k,g])=>[k,traits[g.reward][0]]))}
 const card=id=>id==='star'?button(id,'Starfall Grove <span>'+s.star+' / 3</span>','Sing to three flowers · Lantern call'):
   button(id,gates[id].name,gates[id].tip+' · '+rewards[id])
 const done=cleared.map(id=>'<div class="earned"><div><b>✓ '+adventureName(id)+'</b><small>'+rewards[id]+' earned</small></div>'+
  (id==='star'?'':button('replay-'+id,'Replay'))+'</div>').join('')
 return '<div class="divider">Adventures <span>'+cleared.length+' / 4 complete</span></div>'+
  (cleared.length<4?'<p class="aside">'+(s.gen<4?'Finish a new adventure to earn an evolution instead of collecting three fruit.':'Optional. Your family can finish the story without these.')+'</p>':'')+
  ['star',...Object.keys(gates)].filter(id=>!cleared.includes(id)).map(card).join('')+done
}
export function prompt(s,g,close,touch){
 const [_,name,act]=g
 const step=storyStep(s)
 const approach=touch?'Hold Follow':'Hold ↑'
 const use=touch?'Tap '+act:'Press E'
 const labels={Feed:'feed Pip',Gather:'gather reeds',Build:'build tower '+(s.towers+1),Launch:'launch to orbit',Escape:'choose a ridge',Call:'call Pip to safety'}
 const destinations={Feed:'gold fruit',Gather:'the reeds',Build:'the village',Launch:'the launch site',Escape:'the village',Call:'high ground'}
 if(act==='Sing')return [name,close?(touch?'Tap Sing':'Press E')+' in green · '+s.notes+' / '+(s.star+2)+' notes':approach+' to reach the next flower.',s.star+' / 3 blooms']
 const progress=[s.meals+' / 3 fruit',s.towers+' / 2 towers','Launch',s.route?Math.ceil(s.remaining)+'s':'Ready']
 const title=step===0?'Gen '+s.gen+'/4 · '+name:(step+1)+'/4 · '+name
 return [title,close?use+' to '+labels[act]+'.':approach+' to reach '+destinations[act]+'.',progress[step]]
}
