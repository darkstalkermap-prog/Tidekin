// The coast is built from overlapping swells, wind through the reeds and
// animal voices. Nothing runs on a musical grid or needs a downloaded sample.
const {sin, PI, exp, min, max} = Math
const tau = 2*PI
const between = (lo,hi)=>lo+Math.random()*(hi-lo)
const pick = list=>list[Math.floor(Math.random()*list.length)]
const grain = ()=>Math.random()*2-1

// One bed of air and one of water. Air has less energy in the high bands.
// Every gust and breaker uses a different slice, direction and filter sweep.
function textures(ctx,rate) {
  const frames=Math.ceil(rate*14)
  const air=ctx.createBuffer(1,frames,rate), water=ctx.createBuffer(1,frames,rate)
  const a=air.getChannelData(0), w=water.getChannelData(0)
  let deep=0,mid=0,bright=0
  for(let i=0;i<frames;i++){
    const x=grain()
    deep=.997*deep+.095*x
    mid=.965*mid+.28*x
    bright=.58*bright+.89*x
    a[i]=(deep+mid+bright+.16*x)*.158
    w[i]=x
  }
  return {air,water}
}

// Draw a continuous pitch contour for each animal breath. The chirps run
// through a narrow throat. The larger animals have rougher, irregular folds.
// The short source buffers are reused at slightly different speeds.
function throat(ctx,rate,kind) {
  const duration={tern:.51,wren:.19,dove:.71,contact:.68,young:.45,hurt:.33,growl:.83}[kind]
  const sound=ctx.createBuffer(1,Math.ceil(duration*rate),rate)
  const out=sound.getChannelData(0)
  let phase=0,sway=0,rasp=0,peak=.01
  for(let i=0;i<out.length;i++){
    const u=i/out.length,t=i/rate
    const arch=sin(PI*u), breath=sin(PI*u**.77)
    const x=grain()
    sway+=.016*(x-sway)
    rasp+=.34*(x-rasp)
    let hz,amp,rough,air
    switch(kind){
      case 'wren':
        hz=1790+975*sin(PI*u**1.4)-690*u+46*sin(158*t)
        amp=arch**1.25
        rough=.08
        air=.036
        break
      case 'tern':
        hz=790+424*sin(PI*u**.58)-157*u+27*sin(62*t+u)
        amp=breath*(.83+.17*sin(57*t))
        rough=.22
        air=.08
        break
      case 'dove':
        hz=365+41*arch-96*u+7*sin(51*t)
        amp=breath**1.6
        rough=.14
        air=.055
        break
      case 'growl':
        hz=72+21*sin(PI*u**.72)-23*u+6*sin(69*t)+4*sin(112*t)
        amp=breath**.76*(.76+.13*sin(113*t)+.11*sin(67*t+.8))
        rough=1
        air=.58
        break
      case 'hurt':
        hz=189+152*sin(PI*u**.42)-85*u+12*sin(67*t)
        amp=breath**1.4
        rough=.74
        air=.38
        break
      default: {
        const calf=kind==='young'
        hz=(calf?347:193)*(1+.29*arch+.12*sin(6*u)-.17*u+.042*sin(36*t))
        amp=breath*(.84+.16*sin(27*t))
        rough=calf ? .31 : .49
        air=.21
      }
    }
    phase+=tau*hz*(1+sway*rough*2.4)/rate
    const vowel=sin(phase)+rough*(.81*sin(2*phase+.7)+.55*sin(3*phase-.37)+.27*sin(5*phase+.24))
    const grainy=kind==='growl' ? .48*sin(.5*phase)*sin(4*phase+rasp)+.22*sin(7*phase) : 0
    const voice=amp*(vowel+grainy+air*rasp*(.72+.25*sin(phase)))
    out[i]=voice
    peak=max(peak,Math.abs(voice))
  }
  for(let i=0;i<out.length;i++)out[i]/=peak
  return sound
}

// A shower is many tiny impacts on leaves with occasional resonant drops
// in the pond. Bake them once so their density never consumes extra voices.
function patter(ctx,rate){
  const buffer=ctx.createBuffer(1,rate*8,rate), out=buffer.getChannelData(0)
  for(let at=0;at<out.length;at+=Math.ceil(rate*between(.002,.021))){
    const pond=Math.random()<.1, pitch=between(710,2230)
    const span=Math.floor(rate*(pond?between(.029,.067):between(.006,.028)))
    const volume=between(.04,.31)
    let last=0
    for(let i=0;i<span&&at+i<out.length;i++){
      const u=i/span, x=grain()
      const impact=pond?sin(tau*pitch*i/rate*(1+.14*u))+.27*x:x-.6*last
      out[at+i]+=volume*impact*min(1,22*u)*(1-u)**3
      last=x
    }
  }
  return buffer
}

export function createScore(ctx) {
  const rate=min(24000,ctx.sampleRate)
  const {air,water}=textures(ctx,rate)
  const calls=new Map(), recent=new Map(), voices=new Set()
  const bus=(volume,destination=ctx.destination)=>{
    const node=ctx.createGain()
    node.gain.value=volume
    node.connect(destination)
    return node
  }
  const outdoors=bus(0), tension=bus(0), actions=bus(.88)
  const weather=bus(0,outdoors)
  let climate='',weatherAt=0,rain
  let enabled=true, mood='quiet', foot=1
  let breaker=0,breeze=0,wildlife=0,squall=0

  function fade(param,t,level,seconds){
    param.cancelScheduledValues(t)
    param.setTargetAtTime(level,t,seconds)
  }
  function hush(t,all){
    for(const v of voices){
      if(!all && v.mix===actions)continue
      v.src.stop(t+.08)
      voices.delete(v)
    }
  }

  // No permanent oscillators, timers or looping sources. Even if the tab
  // is throttled, a scheduled sound always reaches silence and cleans up.
  function play(mix,t,buffer,speed,length,pan,level,envelope,filter,priority=false){
    // Leave a few sources for movement and two for a growl or pain call.
    if(voices.size>=(priority ? 24 : mix===actions ? 22 : 16))return
    const src=ctx.createBufferSource(), amp=ctx.createGain()
    const space=ctx.createStereoPanner()
    space.pan.value=pan
    space.connect(mix)
    src.buffer=buffer
    src.playbackRate.value=speed
    let eq
    if(filter){
      const [from,to,width]=filter
      eq=ctx.createBiquadFilter()
      eq.type='bandpass'
      eq.Q.value=width
      eq.frequency.setValueAtTime(from,t)
      eq.frequency.exponentialRampToValueAtTime(to,t+length)
      src.connect(eq).connect(amp)
    }else src.connect(amp)
    amp.connect(space)
    const volume=amp.gain
    volume.setValueAtTime(0,t)
    for(const [fraction,value] of envelope)
      volume.linearRampToValueAtTime(level*value,t+length*fraction)
    volume.linearRampToValueAtTime(0,t+length)
    const v={src,mix}
    voices.add(v)
    src.onended=()=>{
      voices.delete(v)
      src.disconnect()
      eq?.disconnect()
      amp.disconnect()
      space.disconnect()
    }
    const offset=between(0,max(0,buffer.duration-length*speed-.002))
    src.start(t,offset)
    src.stop(t+length+.005)
  }

  const swell=[[.13,.36],[.29,.86],[.39,1],[.55,.67],[.61,.74],[.78,.28],[.92,.08]]
  const wash=[[.18,.26],[.36,.82],[.4,1],[.54,.69],[.75,.35],[.92,.05]]
  const brush=[[.045,.88],[.12,1],[.28,.6],[.58,.23],[.85,.04]]
  const speech=[[.02,1],[.92,1]]
  function rush(mix,t,sample,seconds,level,pan,start,end,q=.83,curve=brush){
    play(mix,t,sample,between(.84,1.1),seconds,pan,level,curve,[start,end,q])
  }
  function call(mix,kind,t,pan,level,speed=1){
    if(!calls.has(kind))calls.set(kind,throat(ctx,rate,kind))
    const buffer=calls.get(kind)
    play(mix,t,buffer,speed,buffer.duration/speed,pan,level,speech,null,kind==='growl'||kind==='hurt')
  }
  function surf(t,first){
    const pan=between(-.52,.52), weight=between(.83,1.15)
    const length=between(5.4,8.25)
    rush(outdoors,t,air,length,.151*weight,pan,between(108,170),between(225,342),.62,
      first ? [[.04,.68],[.21,1],[.47,.76],[.71,.26],[.87,.09]] : swell)
    rush(outdoors,t+length*.14,water,length*.58,.068*weight,pan*.56,1720,586,.61,wash)
    rush(outdoors,t+length*.32,air,length*.61,.068*weight,-pan,1260,332,.8,wash)
    breaker=t+length*between(.49,.74)
  }
  function reeds(t){
    const pan=pick([-1,1])*between(.39,.81)
    const time=between(7.2,10.7)
    rush(outdoors,t,air,time,.077,pan,between(280,530),720,.76,swell)
    rush(outdoors,t+.43,air,time*.73,.046,-pan,1260,between(1890,2970),.87,wash)
    breeze=t+time*between(.52,.79)
  }
  function distant(t){
    const pan=between(-.85,.85), speed=between(.88,1.13)
    const kind=pick(['tern','wren','dove'])
    const volume=kind==='wren' ? .024 : kind==='dove' ? .048 : .033
    call(outdoors,kind,t,pan,volume,speed)
    if(kind==='wren'){
      // A short trill and, occasionally, a reply from across the water.
      const gap=between(.161,.29)
      call(outdoors,kind,t+gap,pan,volume*.74,speed*between(.91,1.16))
      if(Math.random()<.47)call(outdoors,kind,t+gap*1.87,pan,volume*.49,speed*.9)
    }
    if(Math.random()<.36)
      call(outdoors,kind,t+between(.93,2.14),-pan*.76,volume*.48,speed*between(.8,1.04))
    wildlife=t+between(5.1,13.4)
  }
  function unease(t){
    // An extra undertow and occasional wind through a hollow trunk.
    const time=between(4.3,7.1), pan=between(-.43,.43)
    rush(tension,t,air,time,.34,pan,between(90,130),between(62,88),1.28,swell)
    rush(tension,t+.21,air,time*.89,.17,-pan,between(237,319),126,2.7,wash)
    if(mood==='urgent')rush(tension,t+.37,water,time*.77,.082,-pan,810,2020,.58,swell)
    squall=t+time*between(.44,.61)
  }

  function conditions(t){
    const pan=pick([-1,1])*between(.35,.68)
    if(climate==='rain'){
      rain??=patter(ctx,rate)
      const time=between(4.3,5.9)
      play(weather,t,rain,between(.84,1.13),time,pan,.198,swell)
      rush(weather,t,water,time,.036,-pan,between(2300,3450),1550,.56,wash)
      weatherAt=t+time*between(.43,.57)
    }else{
      // Wind reaches the exposed crown before the lower branches answer.
      const time=between(3.7,6.5)
      rush(weather,t,air,time,.185,pan,184,between(410,710),.72,swell)
      rush(weather,t+.37,air,time*.83,.115,-pan,2020,589,.76,wash)
      weatherAt=t+time+between(.6,4.2)
    }
  }

  function update(request,on=true,season=''){
    const now=ctx.currentTime
    if(on!==enabled){
      enabled=on
      fade(actions.gain,now,on ? .88 : 0,.012)
      if(!on){hush(now,true);recent.clear()}
    }
    const next=on && ctx.state==='running' ? request : 'quiet'
    if(next!==mood){
      if(next==='quiet'){
        fade(outdoors.gain,now,0,.014)
        fade(tension.gain,now,0,.014)
        hush(now,false)
      }else{
        const opening=mood==='quiet'
        fade(outdoors.gain,now,next==='calm' ? 1.17 : next==='urgent' ? 1.28 : .98,.67)
        fade(tension.gain,now,next==='urgent' ? .95 : next==='chase' ? .64 : 0,.56)
        if(opening){
          surf(now+.008,true)
          breeze=now+.12
          wildlife=now+between(1.8,5.6)
          squall=now
        }
      }
      mood=next
    }
    const climateNow=next!=='quiet'&&(season==='rain'||season==='wind')?season:''
    if(climateNow!==climate){
      climate=climateNow
      fade(weather.gain,now,0,.06)
      for(const v of voices)if(v.mix===weather)v.src.stop(now+.3)
      weatherAt=now+.31
      if(climate)weather.gain.setTargetAtTime(1,weatherAt,.24)
    }
    if(mood==='quiet')return
    // Schedule from the audio clock rather than frame count. A stalled frame
    // can skip an event, but a tab coming back can never replay a backlog.
    if(now>=breaker)surf(now+.008,false)
    if(now>=breeze)reeds(now+.008)
    if(climate&&now>=weatherAt)conditions(now+.008)
    if(mood==='calm'){
      if(now>=wildlife)distant(now+.008)
    }else{
      if(now>=squall)unease(now+.008)
      wildlife=max(wildlife,now+3.7)
    }
  }

  // These are sounds the animal makes in the world. Actions that exist
  // only in a menu or at the end of an expedition are deliberately silent.
  function cue(kind){
    if(!enabled || ctx.state!=='running')return
    const t=ctx.currentTime+.004
    if(t<(recent.get(kind)??0))return
    const pitch=between(.92,1.08)
    const pan=between(-.11,.11)
    let rest=.1
    switch(kind){
      case 'step': {
        foot=-foot
        const side=foot*.09, depth=between(.8,1.16)
        rush(actions,t,air,.14,.359*depth,side,264*pitch,103,.66)
        rush(actions,t+.013,water,.15,.134*depth,side,1670*pitch,516,.84)
        break
      }
      case 'splash': {
        foot=-foot
        const side=foot*.17
        rush(actions,t,air,.285,.236,side,435*pitch,145,.56)
        rush(actions,t+.014,water,.32,.174,side,2500*pitch,643,.78)
        rush(actions,t+between(.055,.108),water,.16,.082,-side*.61,2050,3610,.77)
        rest=.14
        break
      }
      case 'shake':
        rush(actions,t,air,.47,.24,pan,328*pitch,972,.76)
        rush(actions,t+.024,water,.41,.121,pan+.21,1550,3970,.88)
        rush(actions,t+between(.13,.21),water,.46,.085,pan-.24,3480,880,.64)
        rest=.41
        break
      case 'landed':
        rush(actions,t,air,.23,.48,pan,185*pitch,71,.64)
        rush(actions,t+.006,water,.125,.112,pan,1300,303,.85)
        rush(actions,t+between(.103,.15),air,.156,.18,pan+.13,244,116,.76)
        rest=.25
        break
      case 'feed':
        rush(actions,t,water,.115,.13,pan,1630,390,.75)
        rush(actions,t+.081,air,.27,.17,pan,631,261,.63)
        rush(actions,t+between(.17,.23),water,.085,.093,pan,2120,750,.98)
        rest=.29
        break
      case 'pickup':
        rush(actions,t,air,.149,.117,pan,880,1900,.6)
        rest=.21
        break
      case 'bound':
        rush(actions,t,air,.32,.216,pan,483,1380,.8,wash)
        rush(actions,t+.016,water,.19,.086,-pan,1550,602,.65)
        rest=.22
        break
      case 'young':
        call(actions,'young',t,.27,.092,pitch)
        rest=1.45
        break
      case 'call':
        call(actions,'contact',t,0,.156,pitch)
        call(actions,'young',t+between(.54,.81),pick([-.34,.34]),.071,pitch*1.07)
        rest=1.02
        break
      case 'alert':
        call(actions,'growl',t,pan,.242,pitch)
        rush(actions,t,air,.76,.178,pan,587,235,1.12,wash)
        rest=.72
        break
      case 'hurt':
        call(actions,'hurt',t,pan,.157,pitch)
        rush(actions,t+.018,air,.26,.162,pan,751,251,.74)
        rest=.29
        break
      case 'counter':
      case 'hit':
        rush(actions,t,air,.231,.51,pan,372*pitch,96,.64)
        rush(actions,t+.009,water,.14,.197,pan,1770*pitch,310,.76)
        if(kind==='counter')rush(actions,t+.068,air,.29,.203,-pan,932,188,.87)
        rest=.18
        break
      case 'miss':
        rush(actions,t,air,.202,.164,pan,1520*pitch,382,.67,wash)
        rest=.19
        break
      case 'evolve':
        rush(actions,t,air,1.12,.155,-.25,479,1295,.72,swell)
        rush(actions,t+.11,water,.94,.074,.25,1790,812,.65,wash)
        rest=1.13
        break
      case 'victory':
      default:
        return
    }
    recent.set(kind,t+rest)
  }
  function stop(){update('quiet',false)}
  return {update,cue,stop}
}
