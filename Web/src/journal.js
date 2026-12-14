import {adventureName,completed,gates,goal,storyStep} from './campaign.js'

import {canForage,harvestName,special,otherGrove} from './forage.js'

export const button=(id,t,tip='',strong=false)=>'<button data-go="'+id+'" class="'+(strong?'sun':'')+'">'+t+(tip?'<small>'+tip+'</small>':'')+'</button>'
const objectives=['Raise four generations','Build both watchtowers','Read the tide','Reach high ground']

export function chapters(s){
 const at=storyStep(s)
 const detail=['Generation '+s.gen+' / 4',s.towers+' / 2 towers',s.charted?'Seen from the watchtower':'Watch from the village',s.route?'Call Pip on the ridge':'Choose one ridge']
 return '<ol class="chapters">'+objectives.map((label,i)=>
   '<li class="'+(i<at?'done':i===at?'current':'')+'"><b>'+(i<at?'✓':i+1)+'</b><div>'+label+
   '<small>'+(i<at?'Complete':detail[i])+'</small></div></li>').join('')+'</ol>'
}
export function journey(s,fruit){
 const g=goal(s,fruit,'')
 if(!g)return 'You saved Pip. Explore freely or view the ending.'
 if(special(g)){
   const task=s.forage.progress===1?(s.gen===2?'Share the seeds before the lily closes.':'Crack the fallen pod for Pip.'):g[3]
   return g[1]+'. '+task+' This can feed Pip twice.'
 }
 if(s.gen<4)return 'Generation '+s.gen+' of 4. Pip needs '+['three more meals','two more meals','one more meal'][s.meals]+' to grow. Finishing a new adventure can also sustain a generation.'
 return g[3]
}
export function guideText(s,mode,fruit){
 const tip={
   cell:'Feed on three golden clusters in each pool. Hold Swim while steering to move faster. Blue plankton protects you from a sting.',
   orbit:'Steer to each world and scan inside its ring. After four scans you will return to the coast.',
   star:'Find three tall flowers and sing beside each one. Their petals open in response to your call.',
   reef:'Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.',
   wind:'Follow the circling seabirds. Hold Lift in the updrafts, then use Free ray.',
   cloud:'Jump between the crowns. When you reach the nest, use Call to bring Fern home.'
 }
 const focus=mode==='shore'&&s.track==='star'?'star':mode
 const heading=mode==='title'?(s.won?'Your family is safe':'Get Pip to high ground'):focus==='shore'?'Your next step':focus==='cell'?'Begin as a cell':focus==='orbit'?'Orbital survey':adventureName(focus)
 return '<div class="nextstep"><strong>'+heading+'</strong><p>'+(tip[focus]||(mode==='title'&&s.gen===1&&!s.meals&&!s.trips.length?'Start on shore with Pip or begin life in the tidal pools. The water rises when you choose a ridge.':journey(s,fruit)))+'</p></div>'+
  chapters(s)+
  '<p><strong>Find your way.</strong> Use WASD or the left stick. Drag to look. Press Q or tap Follow to face your destination. Hold ↑ or Follow for help walking there. Open the map with M.</p>'+
  '<p><strong>Care for Pip.</strong> Find orange sunfruit. Press E or tap Feed and wait while Pip eats. If danger approaches, step away to leave the fruit for later. Press R or tap Call Pip to bring Pip close.</p>'+
  '<p><strong>Seasonal food.</strong> During the rains, stop beside a lily and choose Float. Stay still until it opens, then Share. In the wind, Call your sibling under a golden pod and Crack it after it falls. Each find can replace two meals. Switch back to sunfruit on the map.</p>'+
  '<p><strong>First swim.</strong> Swim together in the pond to prepare for the Long Tide. If Pip hesitates later, call or wait nearby. Families with tide fins can enter the water right away.</p>'+
  '<p><strong>Natural selection.</strong> Young are born with different traits. Broad fins help in the pond, long legs on the open shore and sails on windy slopes. Thick plates help where hunters stalk the family.</p>'+
  '<p><strong>Follow a descendant.</strong> Share three meals or complete a new habitat. Choose which survivor to follow. Your sibling travels beside you with a different trait. Open the Family journal on the Map or press J to see how the population changed.</p>'+
  '<p><strong>Watch the banks.</strong> Hunters hear running and smell food. Walk quietly with Brace (B or right click) or slip into deep water. When one crouches, move aside or brace just before it lunges. Bite with F or left click. Hold Shift or Run to sprint. Press Space or double-tap Run for a short bound on land.</p>'+
  '<p><strong>The Long Tide.</strong> Bring reeds to the village twice to build the towers. Watch the water, choose one ridge, then call Pip at the top. If a path floods, swim or climb around it.</p>'+
  '<p><strong>Saved games.</strong> Pause with P or the pause button. Choose Saved games to name a new save, load a family or delete a save. Continue follows your latest autosave on this device.</p>'+
  button('back','Got it','',true)
}
export function otherTrail(s){
 if(!canForage(s))return ''
 const grove=otherGrove(s)?s.forage.tree?button('other-grove','Cross to the western grove','A quieter trail beyond the pond.'):
   button('other-grove','Take the eastern trail',s.hunters[0].hp>0?'A Bankstalker hunts near this tree.':'The den by this tree is empty.'):''
 return s.forage.trail&&s.track!=='star'?grove+button('fruit-trail','Find sunfruit'):
   button('season-trail','Find '+harvestName(s).toLowerCase(),s.gen===2?'Look for pink buds in the pond.':'Look for a golden pod in the trees.')
}
export function adventureList(s){
 const cleared=completed(s)
 const conditions={star:'Lantern call',reef:'Deep water',wind:'Windy slopes',cloud:'Long climbs'}
 const card=id=>id==='star'?button(id,'Starfall Grove <span>'+s.star+' / 3</span>','Sing to three flowers · Lantern call'):
   button(id,gates[id].name,gates[id].tip+' · '+conditions[id])
 const done=cleared.map(id=>'<div class="earned"><div><b>✓ '+adventureName(id)+'</b><small>'+conditions[id]+'</small></div>'+
  (id==='star'?'':button('replay-'+id,'Replay'))+'</div>').join('')
 return '<div class="divider">Other habitats</div>'+
  (cleared.length<4?'<p class="aside">'+(s.gen<4?'A first visit can support a generation. Pip keeps any meals you shared.':'Optional. Your family can finish the story without these.')+'</p>':'')+
  ['star',...Object.keys(gates)].filter(id=>!cleared.includes(id)).map(card).join('')+done+(s.towers===2?button('orbit','Orbital survey','Optional journey · Observe four worlds from space.'):'')
}
export function prompt(s,g,close,touch){
 const [_,name,act]=g
 const approach=touch?'Hold Follow':'Hold ↑'
 const use=touch?'Tap '+act:'Press E'
 if(special(g)){
   const f=s.forage,rain=s.gen===2
   if(!close)return [rain?'The rains have come':name,approach+' to find '+(rain?'a pink pond lily.':'a golden seedpod.'),'']
   if(f.progress===1)return [rain?'The lily has opened':'A fallen pod',use+(rain?' to feed Pip the seeds.':' to open the husk for Pip.'),'']
   if(f.index!==-1)return [rain?'The water is settling':'Your sibling answers',rain?'Stay still while the petals unfold.':'Watch the branch above your sibling.','']
   return [name,use+(rain?' and stay still beside the bud.':' to bring your sibling over.'),'']
 }
 const labels={Feed:'share sunfruit',Sing:'sing to the flower',Gather:'gather reeds',Build:'build the '+(s.towers?'tide mill':'watchtower'),Watch:'look out over the water',Escape:'choose a ridge',Call:'call Pip to safety'}
 const destinations={Feed:'a sunfruit shrub',Sing:'the next flower',Gather:'the reed beds',Build:'the village',Watch:'the watchtower',Escape:'the village',Call:'the ridge'}
 const detail=act==='Feed'?['Pip is hungry','Pip is growing','One more meal'][s.meals]:name
 const hint=close?use+' to '+labels[act]+'.':approach+' to find '+destinations[act]+'.'
 return [detail,hint,'']
}
