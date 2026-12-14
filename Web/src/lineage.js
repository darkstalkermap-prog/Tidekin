import {traits} from './campaign.js'
import {habitat,forms} from './selection.js'
import {sketch} from './sketch.js'

const notes={
 trails:['Open paths','Long-legged young kept up on long trips between feeding grounds.'],
 water:['Deep water','Young with broad fins could reach food on the far bank.'],
 hunters:['Hunting grounds','Thick plates helped the young survive Bankstalker bites.'],
 heights:['Windy slopes','Young with wide sails could ride the updrafts across gaps.'],
 mixed:['Mixed coast','Several different builds survived along this stretch of coast.']
}
const descriptions={
 legs:['Longer strides','Farther strides','Tall running legs'],
 armor:['Thicker plates','Overlapping plates','Heavy armor'],
 wings:['Wider sails','Broad sails','Full wind sails'],
 fins:['Broader fins','Deep fins','Full tide fins']
}
export function seasonText(record){
 return notes[record.habitat][1]
}
export function branchTitle(s,k){
 return descriptions[k][s.rank[k]]||traits[k][0]
}
export function branchCard(s,k){
 return '<button class="heir" data-go="pick-'+k+'">'+sketch(k)+'<div>'+branchTitle(s,k)+
   '<small>'+traits[k][1]+'</small></div></button>'
}
export function seasonNow(s){
 if(s.gen>=4)return 'Four generations on Orra'
 return notes[habitat(s)][0]+' · Generation '+s.gen
}

// Both the chosen branch and the wider population are recorded. Changing
// which family the player follows does not change the wild birth counts.
export function fieldNotes(s){
 const {born,records}=s.population
 const live={
   mixed:'The young already differ at birth. Some have longer legs. Others have wider fins, sails or thicker plates.',
   water:'Your family has been crossing deep water. Young with broad fins have an easier swim.',
   hunters:'Bankstalkers have been closing in. Young with thick plates are more likely to survive a bite.',
   heights:'Your family has been traveling high on the slopes. Here the wind can lift a youngster with wide sails.',
   trails:'Your family has been foraging on dry ground. Long-legged young can travel farther between meals.'
 }
 const ranks=forms.filter(k=>s.rank[k]).map(k=>traits[k][0].toLowerCase())
 const present=s.gen<4?live[habitat(s)]:'Your family has reached the fourth generation.'
 const intro='<p>'+present+(ranks.length?' Your family carries '+new Intl.ListFormat('en').format(ranks)+'.':'')+'</p>'
 const history=records.slice().reverse().map(r=>{
   const i=forms.indexOf(r.followed)
   const feeding=r.food==='lily'?' Pip shared a pond lily in the rain.':r.food==='pod'?' Your family brought a seedpod down together.':''
   const companion=r.sibling?' Your sibling inherited '+traits[r.sibling][0].toLowerCase()+'.':''
   return '<li>'+sketch(r.followed)+'<div><small>Generation '+r.gen+' &nbsp; · &nbsp; '+notes[r.habitat][0]+'</small><strong>'+traits[r.followed][0]+'</strong>'+
    '<p>'+seasonText(r)+feeding+' Across the coast, '+r.survivors[i]+' of '+r.born[i]+' with '+traits[r.followed][0].toLowerCase()+' survived.'+companion+'</p></div></li>'
 }).join('')
 const table='<table class="census"><caption>Young born on the coast</caption><thead><tr><th>Trait</th><th>First record</th><th>Now</th></tr></thead><tbody>'+
   forms.map((k,i)=>'<tr><th scope="row">'+sketch(k)+traits[k][0]+'</th><td>'+(records[0]?.born[i]??born[i])+'</td><td>'+born[i]+'</td></tr>').join('')+'</tbody></table>'
 return intro+(history?'<ol class="ancestry">'+history+'</ol>':'')+table+
  '<p class="aside">Each season, survivors raise the next generation. Four of the 48 young come from neighboring habitats, bringing rare traits back to the coast.</p>'
}
