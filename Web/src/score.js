// A call and response in D, with a faster B minor variation for the chase.
// Each character is an eighth note. A dash lets the previous mallet ring.
const pitch = { d:62, e:64, f:66, g:67, a:69, b:71, c:73, D:74, E:76, F:78 }
const chords = {
  D:[38,54,57,59], A:[45,52,55,61], B:[47,54,57,62],
  G:[43,50,55,59], E:[40,52,55,62], F:[42,52,57,61]
}
const theme = [
  ['D','d-fa-b-a'], ['A','-e--a-e-'], ['B','f-fab-a-'], ['G','g---e-d-'],
  ['D','d-fa-b-D'], ['B','--b-a-f-'], ['E','e-g-f-e-'], ['A','a------e'],
  ['D','f---a-f-'], ['F','-e--c---'], ['G','b-a-g-b-'], ['A','a---e---'],
  ['B','f-ab-D-b'], ['G','-g--b-a-'], ['E','e-g-b-g-'], ['A','e---a-c-'],
  ['D','D---a---'], ['G','-----g-b'], ['F','a-------'], ['B','----f-a-'],
  ['E','b---g--e'], ['G','d-------'], ['A','----e---'], ['A','----a-c-'],
  ['D','D-af-d-f'], ['A','-e--a-e-'], ['B','f-fab-D-'], ['G','b---g-e-'],
  ['F','f-ac-E-c'], ['G','b-a-g-b-'], ['A','a-e-f-c-'], ['D','D-------']
]
const flight = [
  ['B','b-f-b-D-'], ['G','-b-ga-b-'], ['D','a-f-a-D-'], ['A','c-e-a---'],
  ['B','b-f-b-DE'], ['G','D-b-g-b-'], ['E','e-gb-E-D'], ['A','c-a---ec']
]
const hz = key => 440 * 2 ** ((key-69)/12)

export function createScore(ctx) {
  function gain(destination,level=1) {
    const g=ctx.createGain()
    g.gain.value=level
    g.connect(destination)
    return g
  }
  const music=gain(ctx.destination,0), effects=gain(ctx.destination,.8)
  const bed=gain(music)
  const space=ctx.createDelay(.5)
  space.delayTime.value=.229
  space.connect(gain(bed,.125))
  function instrument(pan,echo=false) {
    const node=ctx.createStereoPanner()
    node.pan.value=pan
    node.connect(bed)
    if(echo)node.connect(space)
    return node
  }
  const keys=instrument(-.15,true), strings=instrument(.28,true)
  const hand=instrument(-.3), seeds=instrument(.39)
  const wave=partials=>ctx.createPeriodicWave(new Float32Array(partials.length+1),new Float32Array([0,...partials]))
  const wood=wave([1,.075,.012,.059])
  const pluck=wave([1,.46,.24,.125,.046,.026])
  const flute=wave([1,.135,.042])
  const sand=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*3),ctx.sampleRate)
  const samples=sand.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1

  // Sources own their envelopes and filters. One-shot sources always have
  // an end time, including those queued slightly ahead of the current frame.
  const voices=new Set()
  const recent=new Map()
  let playing=false,enabled=true,next=0,beat=0,bar=0,cycle=0,energy=0,line=theme[0]
  function voice(source,output,bus,t,volume,length,attack,offset=0) {
    const env=gain(bus,0)
    output.connect(env)
    const level=env.gain
    level.setValueAtTime(0,t)
    level.linearRampToValueAtTime(volume,t+attack)
    level.exponentialRampToValueAtTime(volume*.001,t+length)
    level.linearRampToValueAtTime(0,t+length+.009)
    const v={source,music:bus!==effects,end:t+length+.012}
    voices.add(v)
    source.onended=()=>{
      source.disconnect()
      if(source!==output)output.disconnect()
      env.disconnect()
      voices.delete(v)
    }
    if(offset)source.start(t,offset)
    else source.start(t)
    source.stop(v.end)
  }
  function tone(bus,t,frequency,amp,len,shape,attack=.004,end=frequency,bend=.063) {
    const src=ctx.createOscillator()
    if(shape)src.setPeriodicWave(shape)
    src.frequency.setValueAtTime(frequency,t)
    if(end!==frequency)src.frequency.exponentialRampToValueAtTime(end,t+Math.min(bend,len))
    voice(src,src,bus,t,amp,len,attack)
  }
  function noise(bus,t,lo,hi,amp,len,attack=.003) {
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
    src.buffer=sand
    filter.type='bandpass'
    filter.Q.value=.87
    filter.frequency.setValueAtTime(lo,t)
    filter.frequency.exponentialRampToValueAtTime(hi,t+len)
    src.connect(filter)
    voice(src,filter,bus,t,amp,len,attack,Math.random()*(sand.duration-len-.02))
  }
  function mallet(bus,t,n,amp,length) {
    const f=hz(n)
    tone(bus,t,f,amp,length,wood,.006)
    tone(bus,t,f*3.986,amp*.23,.095,null,.002)
  }
  function bass(t,n,amp,len) {
    const f=hz(n)
    tone(bed,t,f*1.046,amp,len,pluck,.007,f,.036)
  }
  function drum(bus,t,f,amp) {
    tone(bus,t,f*1.72,amp,.278,null,.003,f,.051)
    tone(bus,t,f*1.39,amp*.29,.162,null,.003,f*1.31)
    noise(bus,t,1850,550,amp*.29,.061)
  }
  function playBeat(t,step) {
    const k=beat
    if(!k)line=energy>.53?flight[bar%flight.length]:theme[bar]
    const [root,low,mid,high]=chords[line[0]]
    const phrase=line[1]
    const airy=energy<.35&&bar>=16&&bar<24
    if(k===0){
      // Breathing swells beneath the picked strings.
      if(bar%4===0)noise(strings,t,340,1360,.036,2.64,.93)
      tone(strings,t,hz(low),.027,step*7,flute,.22)
      tone(strings,t+.039,hz(high)*1.002,.025,step*7,flute,.29)
      bass(t,root,.103,step*2.9)
    }
    if(k===3)bass(t,root+7,.069,step*1.6)
    if(k===5)bass(t,root+(bar%2?12:0),.079,step*2.15)
    if(k===7&&energy>.32)bass(t,root+7,.068,step)

    if(k===1||k===4||k===7&&bar%2){
      const a=k===4?low:mid,b=k===4?mid:high
      tone(strings,t,hz(a),.037,step*1.8,pluck)
      tone(strings,t+.023,hz(b),.032,step*1.6,pluck)
    }
    const n=pitch[phrase[k]]
    if(n){
      const hold=phrase[k+1]==='-'
      const amp=(k===0?.115:k%2?.088:.101)*(1-.12*energy)
      mallet(keys,t,n,amp,step*(hold?3.2:1.98))
      if(hold&&(airy||cycle%2&&bar%4===1)){
        tone(strings,t+.038,hz(n)*.998,.042,step*3.85,flute,.121)
      }
    }else if(airy&&(k===2||k===5)){
      mallet(strings,t,k===2?mid+12:high+12,.05,step*2.6)
    }
    if(!airy||k===0){
      if(k===0||k===5)drum(bed,t,82,.102+energy*.028)
      if(k===3||k===6)drum(hand,t,k===3?169:201,.063+energy*.023)
      if(k%2||energy>.3)noise(seeds,t,4200,2150,k%2?.043:.024,.128)
    }
    if(energy>.24&&(k===2||k===4||k===7)){
      drum(hand,t+step*.52,k===4?224:142,.068*energy)
    }
    if(energy>.72){
      if(k===2||k===4)drum(bed,t,93,.087)
      if(k%2===0)noise(seeds,t+step*.51,3600,1900,.042,.088)
      if(k===6)mallet(strings,t,high+12,.052,.325)
    }
    if(++beat===8){
      beat=0
      if(++bar===theme.length){bar=0;cycle++}
    }
  }
  function fade(param,to,now,tau) {
    param.cancelScheduledValues(now)
    param.setTargetAtTime(to,now,tau)
  }
  function release(now,all) {
    for(const v of voices){
      if((all||v.music)&&v.end>now+.078){
        v.end=now+.078
        v.source.stop(v.end)
      }
    }
  }
  function update(mood,on) {
    const now=ctx.currentTime
    const run=on&&mood!=='quiet'&&ctx.state==='running'
    if(enabled!==on){
      enabled=on
      fade(effects.gain,on?.8:0,now,.01)
      if(!on){release(now,true);recent.clear()}
    }
    if(playing!==run){
      playing=run
      fade(music.gain,run?.48:0,now,run?.065:.011)
      if(run)next=now+.009
      else release(now,false)
    }
    if(!run)return
    const target=mood==='urgent'?1:mood==='chase'?.59:0
    // A long render or a hidden tab drops elapsed beats instead of replaying
    // a backlog. At these tempi the lookahead holds at most one beat.
    if(next<now)next=now+.009
    if(next<now+.105){
      energy+=(target-energy)*(target>energy?.27:.143)
      const step=30/(99+energy*32)
      playBeat(next,step)
      next+=step*(1+(beat%2?.086:-.086)*(1-energy*.6))
    }
  }
  function cue(kind) {
    if(!enabled||ctx.state!=='running')return
    const t=ctx.currentTime+.005
    if(t<(recent.get(kind)??0))return
    const roll=(notes,step,amp,len)=>notes.forEach((n,i)=>mallet(effects,t+i*step,n,amp,len))
    let wait=.095
    switch(kind){
      case 'dash':
        noise(effects,t,520,3000,.185,.36,.062)
        tone(effects,t,142,.056,.28,flute,.027,312,.247)
        wait=.23
        break
      case 'counter':
        drum(effects,t,128,.176)
        noise(effects,t,3500,780,.179,.159)
        roll([69,76,78],.058,.092,.51)
        break
      case 'hit':
        drum(effects,t,75+Math.random()*12,.214)
        noise(effects,t,2130,380,.245,.149)
        break
      case 'hurt':
        drum(effects,t,71,.163)
        tone(effects,t,295,.108,.421,pluck,.006,84,.261)
        noise(effects,t,1110,320,.162,.25)
        break
      case 'pickup':
        roll([74,81],.081,.106,.54)
        break
      case 'evolve':
        noise(effects,t,390,2570,.128,1.13,.269)
        roll([62,66,69,71,76,78],.109,.102,.896)
        tone(effects,t+.34,hz(62),.077,1.51,flute,.28)
        wait=.66
        break
      case 'victory':
        drum(effects,t,84,.182)
        roll([62,66,69],.132,.135,.77)
        for(const [at,n] of [[.495,71],[.69,69],[.949,74],[1.031,78],[1.14,81]]){
          mallet(effects,t+at,n,.11,1.33)
        }
        for(const n of [50,57,66,74])tone(effects,t+.93,hz(n),.065,2.05,flute,.085)
        noise(effects,t+.62,800,4030,.127,1.58,.395)
        wait=1.85
        break
      case 'alert':
        for(const at of [0,.158])tone(effects,t+at,430,.104,.257,flute,.009,334,.129)
        wait=.43
        break
      case 'miss':
        noise(effects,t,1750,380,.209,.245,.036)
        tone(effects,t,177,.052,.209,null,.012,103,.158)
        break
      default:return
    }
    recent.set(kind,t+wait)
    if(kind==='evolve'||kind==='victory'||kind==='alert'){
      fade(bed.gain,.54,t,.024)
      bed.gain.setTargetAtTime(1,t+wait,.26)
    }
  }
  function stop(){update('quiet',false)}
  return {update,cue,stop}
}
