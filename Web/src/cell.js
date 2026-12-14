const {sin,cos,atan2,min,max,sqrt,hypot,PI,exp,abs}=Math
const tau=2*PI
const meals=[
  [-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],
  [382,110],[130,-180],[-415,-61],[-85,192]
]
const gifts=[[161,-72],[-219,135],[-26,-191]]
const clamp=x=>min(1,max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const axes=(a,s)=>[s*cos(a),s*sin(a)]
const distance=(a,b)=>hypot(a.x-b.x,a.y-b.y)
const splitSpan=1.92
function confine(p) {
  const r=hypot(p.x/572,p.y/237)
  if(r>1) {p.x/=r;p.y/=r}
}
function mix(a,b,k){return a+(b-a)*k}

// Bake the diffraction pattern once, then drift and stretch two separate
// layers. All gameplay, including neighbour motion, stays in pool space.
function ripples(doc) {
  const tile=doc.createElement('canvas'),w=tile.width=512,h=tile.height=320
  const g=tile.getContext('2d'), pixels=g.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const x=i*.056,y=j*.071
    const p=x+.63*sin(1.52*y+.41*cos(2*x))+.39*sin(.63*x-.72*y)
    const q=y+.93*cos(.61*x+.54*sin(y*2))+.41*cos(1.53*x-.36*y)
    const t=abs(sin(p*1.63)+cos(q*2.19)+.3*cos(2*p+q))
    const lace=exp(-t*9)+.18*exp(-t*2)
    const f=4*(j*w+i)
    pixels.data[f]=78
    pixels.data[f+1]=237
    pixels.data[f+2]=231
    pixels.data[f+3]=min(255,18+lace*146+17*sin(.65*p-q))
  }
  g.putImageData(pixels,0,0)
  return tile
}

const between=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi
const inPool=p=>!!p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&
  hypot(p.x/572,p.y/237)<=1.000001&&Number.isFinite(p.angle)
const stalkerState=({x,y,angle,cool,warn,dash})=>({x,y,angle,cool,warn,dash})

export function validCell(s) {
  if(!s||!Number.isInteger(s.stage)||!between(s.stage,0,3)||
     !between(s.time,0,Number.MAX_SAFE_INTEGER)||!Number.isInteger(s.seed)||!between(s.seed,0,0xffffffff)||
     !inPool(s.hero)||!between(s.hero.vx,-228,228)||!between(s.hero.vy,-228,228))return false
  if(!Array.isArray(s.predators)||s.predators.length!==3)return false
  for(const p of s.predators){
    if(!inPool(p)||!between(p.cool,-s.time,5)||!between(p.warn,0,.95)||
       !between(p.dash,0,.74)||(p.warn&&p.dash))return false
  }
  const flags=[s.boosted,s.spent,s.shield,s.loss,s.adapted,s.blocked]
  if(!flags.every(v=>typeof v==='boolean')||!between(s.mana,0,1)||
     !between(s.hurt,0,4.8)||!between(s.bloom,0,.74)||!between(s.burst,0,.46)||
     !between(s.seedFlash,0,1.92)||!between(s.split,0,splitSpan))return false
  if(!Number.isInteger(s.mask)||!between(s.mask,0,(1<<min(3,s.stage+1))-1)||
     (s.shield&&!(s.mask&(1<<s.stage))))return false
  if(!Array.isArray(s.history)||s.history.length>3||new Set(s.history).size!==s.history.length)return false
  for(const i of s.history)if(!Number.isInteger(i)||i<0||i>2)return false
  return (s.split>0)===(s.history.length===3)&&(s.stage<3||s.history.length===0)
}

export function cell(canvas,saved) {
  const g=canvas.getContext('2d')
  const tile=ripples(canvas.ownerDocument||document)
  const hero={x:-130,y:20,vx:0,vy:0,angle:0}
  const predators=[[235,-5],[-270,92],[67,-167]].map(([x,y])=>({
    x,y,homeX:x,homeY:y,angle:PI,cool:2,warn:0,dash:0
  }))
  let seed=7362
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const dust=Array.from({length:222},()=>{
    const a=tau*rnd(),d=sqrt(rnd())
    return [cos(a)*d*617,sin(a)*d*273,1+rnd()*2.5,tau*rnd()]
  })
  const sparks=[],trail=[]
  const clusters=meals.map(([x,y])=>({x,y}))
  const blue={x:0,y:0}
  let time=0,stage=0,mask=0,hurt=0,split=0,burst=0,bloom=0,mana=1,seedFlash=0
  let boosted=false,spent=false,shield=false,loss=false,adapted=false,blocked=false
  const history=[]
  // Save pool coordinates. Targets follow the simulation clock, while
  // orientation and canvas size are recalculated on the receiving device.
  function snapshot(){
    return {time,stage,mask,hurt,split,burst,bloom,mana,seedFlash,seed,
      boosted,spent,shield,loss,adapted,blocked,hero:{...hero},
      history:[...history],predators:predators.map(stalkerState)}
  }
  if(validCell(saved)){
    ({time,stage,mask,hurt,split,burst,bloom,mana,seedFlash,seed,
      boosted,spent,shield,loss,adapted,blocked}=saved)
    const {x,y,vx,vy,angle}=saved.hero
    Object.assign(hero,{x,y,vx,vy,angle})
    history.push(...saved.history)
    predators.forEach((p,i)=>Object.assign(p,stalkerState(saved.predators[i])))
  }
  let w,h,scale,ox,oy,portrait
  function dimensions(){
    w=canvas.width||1
    h=canvas.height||1
    portrait=h>w*1.12
    ox=w*.5
    oy=h*(portrait?.458:.466)
    scale=portrait?min(w*.94/548,h*.568/1236):min(w*.965/1236,h*.60/554)
  }
  function scatter(p,color,n,size=1){
    for(let i=0;i<n;i++){
      const a=rnd()*tau,d=rnd()*114+28
      sparks.push({x:p.x,y:p.y,vx:d*cos(a),vy:d*sin(a),r:(2+rnd()*3)*size,life:.66+rnd()*.53,color})
    }
  }
  function resetHazards(){
    for(const o of predators)Object.assign(o,{x:o.homeX,y:o.homeY,warn:0,dash:0,cool:2.36})
  }
  function targets(){
    for(let j=0;j<3;j++){
      const i=min(2,stage)*3+j,p=clusters[i],s=.39*time+j*2.15
      p.x=meals[i][0]+19*cos(s)+6*cos(.8*time-j)
      p.y=meals[i][1]+19*sin(s)+6*sin(.8*time-j)
    }
    const i=min(stage,2)
    blue.x=gifts[i][0]+9*cos(.61*time+i)
    blue.y=gifts[i][1]+9*sin(.61*time+i)
  }
  function update(dt,input){
    time+=dt
    hurt=max(0,hurt-dt)
    seedFlash=max(0,seedFlash-dt)
    bloom=max(0,bloom-dt)
    for(let i=sparks.length-1;i>=0;i--){
      const p=sparks[i]
      p.x+=p.vx*dt;p.y+=p.vy*dt
      p.vx*=exp(-dt*2.31);p.vy*=exp(-dt*2.31)
      if((p.life-=dt)<=0)sparks.splice(i,1)
    }
    if(stage===3)return
    if(split>0){
      split=max(0,split-dt)
      if(!split){
        stage++;history.length=0
        mana=1;shield=false;spent=false;trail.length=0;hurt=0;adapted=false
        resetHazards()
        scatter(hero,'#b5ffe8',22,1.2)
      }
      return
    }
    targets()
    const x=input.x||0,y=-(input.y||0),dx=portrait?y:x,dy=portrait?-x:y
    const norm=hypot(dx,dy)
    burst=max(0,burst-dt)
    if(mana>.38 || (!input.held && !burst && mana>.08)) spent=false
    boosted=!!(input.held||burst)&&norm>.04&&!spent

    mana=clamp(mana+dt*(boosted?-.53:.19))
    if(!mana)spent=true
    const speed=(boosted?151:79)/max(1,norm)
    const vx=dx*speed+12*sin(.011*hero.y+.42*time)+5*sin(.013*hero.x+.67*time)
    const vy=dy*speed+9*cos(.009*hero.x-.47*time)
    hero.vx=mix(hero.vx,vx,1-exp(-7.75*dt))
    hero.vy=mix(hero.vy,vy,1-exp(-7.75*dt))
    hero.x+=hero.vx*dt;hero.y+=hero.vy*dt;confine(hero)
    const diff=atan2(hero.vy,hero.vx)-hero.angle
    if(hypot(hero.vx,hero.vy)>7)
      hero.angle+=atan2(sin(diff),cos(diff))*(1-exp(-dt*10))
    if(!trail.length||time-trail[0].birth>.036) {
      trail.unshift({x:hero.x,y:hero.y,birth:time})
      if(trail.length>25)trail.pop()
    }
    if(!(mask&(1<<stage)) && distance(hero,blue)<39) {
      mask|=1<<stage;mana=1;spent=false;shield=true;seedFlash=1.92
      scatter(blue,'#64caff',8)
    }
    for(let j=0;j<3;j++){
      if(history.includes(j))continue
      const p=clusters[stage*3+j]
      if(distance(hero,p)>39)continue
      history.push(j);bloom=.74;mana=min(1,mana+.34)
      scatter(p,'#ffdd77',7)
      if(history.length===3){
        split=splitSpan;boosted=false;burst=0;hero.vx=0;hero.vy=0
        return
      }
    }
    for(let i=0;i<=stage;i++){
      const o=predators[i]
      o.cool-=dt
      if(o.dash>0){
        o.x+=cos(o.angle)*252*dt
        o.y+=sin(o.angle)*252*dt
        o.dash=max(0,o.dash-dt)
      }else if(o.warn>0){
        o.warn=max(0,o.warn-dt)
        if(!o.warn){o.dash=.74;o.cool=4.6}
      }else{
        const d=distance(hero,o)
        const hunting=o.cool<=0&&d<221&&hurt<=0
        const x=hunting?hero.x:o.homeX+104*cos(time*.53+2.1*i)
        const y=hunting?hero.y:o.homeY+90*sin(time*.53+2.1*i)
        o.angle=atan2(y-o.y,x-o.x)
        const pace=hunting?44:34
        o.x+=cos(o.angle)*pace*dt;o.y+=sin(o.angle)*pace*dt
        if(hunting&&d<169)o.warn=.95
      }
      confine(o)
      if(hurt<=0&&distance(o,hero)<38){
        // After losing a cluster, the membrane toughens for this pool.
        // Further stings still knock the cell away, but keep its progress.
        blocked=shield
        loss=!shield&&!adapted&&history.length>0
        if(loss){history.pop();adapted=true}
        const a=atan2(hero.y-o.y,hero.x-o.x)
        o.x-=72*cos(a);o.y-=72*sin(a);confine(o)
        hero.vx=228*cos(a);hero.vy=228*sin(a)
        o.cool=5;o.warn=o.dash=0;hurt=4.8
        scatter(hero,shield?'#64d6ff':'#ff8c9b',19)
        shield=false;bloom=0
      }
    }
  }

  // Translucent layers are drawn back to front in one microscope.
  function fill(color){g.fillStyle=color;g.fill()}
  function stroke(color,size=1){g.strokeStyle=color;g.lineWidth=size;g.stroke()}
  function spot(x,y,r,color,ry=r,angle=0) {
    g.beginPath()
    g.ellipse(x,y,r,ry,angle,0,tau)
    fill(color)
  }
  function ring(x,y,r,color,size=1,ry=r,angle=0){
    g.beginPath()
    g.ellipse(x,y,r,ry,angle,0,tau)
    stroke(color,size)
  }
  function glow(x,y,r,tint,mid){
    const fx=g.createRadialGradient(x,y,0,x,y,r)
    fx.addColorStop(0,tint)
    if(mid)fx.addColorStop(.39,mid)
    fx.addColorStop(1,'rgba(0,0,0,0)')
    spot(x,y,r,fx)
  }
  function bubble(x,y,r,tint){
    spot(x,y,r,tint)
    ring(x,y,r,'#8ce8e662',max(.6,r*.061))
    spot(x-r*.37,y-r*.54,r*.26,'#f0ffffa8',r*.11,-.49)
    spot(x+r*.45,y+r*.58,r*.1,'#c2fffb78')
  }
  function water(){
    const base=g.createRadialGradient(ox*.88,oy,.01,ox,oy,max(w,h)*.78)
    base.addColorStop(0,'#087877');base.addColorStop(.38,'#044151')
    base.addColorStop(.75,'#012338');base.addColorStop(1,'#011421')
    g.fillStyle=base;g.fillRect(0,0,w,h)
    g.save()
    g.globalCompositeOperation='screen'
    g.globalAlpha=.24
    g.drawImage(tile,-w*(.19+.066*sin(time*.087)),-h*(.19+.07*cos(time*.093)),w*1.42,h*1.42)
    g.globalAlpha=.13
    g.drawImage(tile,-w*(.28+.05*sin(time*.14)),-h*(.34+.13*sin(time*.11)),w*1.9,h*1.9)
    g.globalAlpha=1
    glow(w*.22,h*.18,w*.54,'#70f5dc31','#128a9e13')
    g.restore()
  }
  function pool(){
    g.save()
    g.scale(1,.423)
    const rim=g.createRadialGradient(0,0,371,0,0,682)
    rim.addColorStop(0,'#109d930a');rim.addColorStop(.59,'#0b918812')
    rim.addColorStop(.72,'#66edd32a');rim.addColorStop(.79,'#88fff536')
    rim.addColorStop(.81,'#113f593d');rim.addColorStop(1,'#00293100')
    spot(0,0,686,rim)
    for(let j=0;j<5;j++){
      g.beginPath()
      for(let n=0;n<=156;n++){
        const a=tau*n/156
        const d=591+7*j+(2+j)*sin(7*a+time*.76)+4*cos(9*a-time*.53+1.2*j)
        g.lineTo(d*cos(a),d*sin(a))
      }
      stroke(j===1?'#90fbe875':'#94ffe524',j===1?2:1.5)
    }
    g.restore()
    for(let i=0;i<dust.length;i++){
      const [x,y,r,a]=dust[i], t=time*.37+a
      const u=x+19*cos(t)+8*sin(t*1.83),v=y+12*sin(t)
      if(i<24){
        g.globalAlpha=.36
        bubble(u,v,r*3.36,'#5cd8e73a')
        g.globalAlpha=1
      }else{
        g.globalAlpha=.22+.16*cos(t*2.7)
        spot(u,v,r,'#aeffef',r*.38,a+.12*sin(t))
      }
    }
    g.globalAlpha=1
    // Out-of-focus chains of plankton, refracted around the outer rim.
    for(let i=0;i<27;i++){
      const a=i*2.39996+time*.004,d=653+47*sin(8*i)
      const x=d*cos(a),y=d*.43*sin(a)
      g.save()
      g.translate(x,y);g.rotate(atan2(.43*cos(a),-sin(a)))
      g.globalAlpha=.36
      glow(0,0,49,'#2cf1cc56')
      for(let k=0;k<6;k++){
        const m=k*8.5-22,v=3*sin(.81*k+time+i)
        spot(m,v,4.4,'#51d89a8e',7.1)
        ring(m,v,4.2,'#a9ffc963',1,7)
      }
      g.restore()
    }
  }
  function food(p,azure,i){
    const t=time*2.41+i, pulse=sin(t)*.5+.5
    const high=azure?'#a1ecff':'#ffe58d'
    const low=azure?'#177dff':'#f98716'
    g.save()
    g.translate(p.x,p.y)
    g.globalCompositeOperation='screen'
    glow(0,0,54+pulse*9,azure?'#1986ffda':'#ffa625bd',azure?'#307cff54':'#ffb72f60')
    ring(0,0,22+pulse*4,azure?'#a6e7ff87':'#ffd87573',1.22)
    g.restore()
    g.save()
    g.translate(p.x,p.y)
    g.rotate(.36*time+i)
    const count=azure?4:7
    for(let j=0;j<count;j++){
      const a=tau*j/count,d=11.1+2*sin(1.7*t+j)
      const [x,y]=axes(a,d)

      spot(x,y,azure?11:7.8,low,azure?5.47:6.9,a)
      ring(x,y,azure?11:7.8,high,1.37,azure?5.47:6.9,a)
      spot(x-1,y-1,4.6,high)
      spot(x-2.1,y-2,1.98,'#ffffff')
    }
    spot(0,0,8,high)
    spot(-1,-1,5.46,'#fffde0')
    for(let j=0;j<7;j++){
      const [x,y]=axes(j*2.39996+t*.19,28+4*sin(t+j))
      spot(x,y,1.31+.6*cos(j+t),high)
    }
    g.restore()
  }

  function hunter(p,i){
    const spin=time*1.74+i*2.13
    g.save()
    g.translate(p.x,p.y);g.rotate(p.angle)
    // The tendrils draw in before a strike, then stream out behind it.
    const draw=p.warn?1-p.warn/.95:0
    const stretch=p.dash?sin(PI*p.dash/.74):0
    glow(0,0,47+draw*9,'#b6205c92','#df546432')
    g.scale(1-.24*draw+.26*stretch,1+.16*draw-.14*stretch)
    for(let k=0;k<12;k++){
      const a=tau*k/12+spin*.16
      const r=35.5+4.2*sin(spin*2.8+3*k)
      const endX=r*cos(a)-9,endY=r*sin(a)
      g.beginPath();g.moveTo(16*cos(a-.22),16*sin(a-.22))
      g.quadraticCurveTo(28*cos(a+.29),28*sin(a+.29),endX,endY)
      g.quadraticCurveTo(22*cos(a+.29),22*sin(a+.29),16*cos(a+.31),16*sin(a+.31))
      fill(k%2?'#cc205e':'#ff558d')
      stroke('#ff98b3b3',1)
      spot(endX,endY,2.58,'#ffb4c6')
    }
    const skin=g.createRadialGradient(-6,-6,1,0,0,24)
    skin.addColorStop(0,'#f9559e');skin.addColorStop(.56,'#94154f')
    skin.addColorStop(1,'#ff73a2')
    spot(0,0,23,skin,20)
    ring(0,0,23,'#ffe1f1',1.46,20)
    for(let j=0;j<8;j++) {
      const a=tau*j/8-spin*.69
      spot(16*cos(a),13*sin(a),2.25,'#ffadc2c8')
    }
    spot(4,0,11,'#55103f',9)
    ring(4,0,11,p.warn?'#ffefbc':'#ff5e8c',2.8,9)
    spot(8,0,4,p.warn?'#ffffff':'#ff63a7',6)
    g.restore()
  }

  function organism(size,phase,twin=false){
    const at=time+phase
    g.save()
    g.scale(size,size)
    const palette=stage===0?'#64ffcb':stage===1?'#8bf6fc':'#79ffd2'
    const wave=sin(at*5.5)
    const speed=boosted?17:8
    // Tapered flagellum and, after division, a pair of balancing cilia.
    const tails=stage?3:1
    for(let s=0;s<tails;s++){
      const sign=s===0?0:s===1?-1:1
      const length=sign?48:82
      g.beginPath()
      for(let k=0;k<=24;k++){
        const u=k/24
        const x=-26-u*length
        const y=sin(at*speed-u*8.42+phase)*(1+u*12)+sign*(11+13*u)
        const dy=4.3*(1-u)+.61
        g.lineTo(x,y-dy)
      }
      for(let k=24;k>=0;k--){
        const u=k/24
        g.lineTo(-26-u*length,sin(at*speed-u*8.42+phase)*(1+u*12)+sign*(11+13*u)+4.3*(1-u)+.61)
      }
      g.closePath()
      fill(sign?'#43e3d78f':'#4ef2d6e0');stroke('#b8fff5be',1.24)
    }
    if(!twin && bloom>0)ring(0,0,43+(1-bloom/.74)*54,'#fff2b660',1.89)
    if(!twin && shield) {
      ring(0,0,51+wave*2,'#71cdffc0',2.46,40)
      glow(0,0,79,'#025bfe40','#26a9ff34')
    }
    glow(0,0,72,hurt>3.8?'#ff4e8444':'#24fddb5c','#41dfb549')
    function shape(a,k=1){
      const r=1+.043*cos(3*a+2.92*at)+.059*sin(2*a-at*3.28)+.019*sin(a*7+time*4)
      return [k*r*(38*cos(a)+4),k*r*(27+3*cos(a))*sin(a)]
    }
    for(let j=0;j<28;j++){
      const a=tau*j/28
      const [x,y]=shape(a),[u,v]=shape(a+.14*sin(7*at+j*.4),1.25+.065*wave)
      g.beginPath();g.moveTo(x,y)
      g.quadraticCurveTo(mix(x,u,.5)+1.8*sin(at*4),mix(y,v,.5),u,v)
      stroke('#a7ffea9c',1.13)
      if(stage>1&&j%2===0)spot(u,v,1.68,palette)
    }
    const plasma=g.createRadialGradient(3,-7,1,4,0,42)
    plasma.addColorStop(0,'#48ddbe97');plasma.addColorStop(.64,'#107584c7')
    plasma.addColorStop(.92,'#7fffe2df');plasma.addColorStop(1,'#ffffff')
    for(let layer=0;layer<2;layer++){
      g.beginPath()
      for(let j=0;j<=66;j++){
        const [x,y]=shape(j*tau/66,layer?.87:1)
        g.lineTo(x,y)
      }
      g.closePath()
      if(!layer)fill(plasma)
      stroke(hurt>3.85?'#ffc3be':layer?'#9cfffaa6':palette,layer?1.51:3)
    }
    for(let j=0;j<33;j++){
      const a=j*2.3999+at*.34
      const [x,y]=shape(a,.51+.22*sin(j*1.92+time*.86))
      spot(x,y,1.8+sin(j*4+time),j%4?'#beffe1ae':'#fff5a8')
    }
    for(let j=0;j<5;j++){
      const a=j*tau/5+at*.58
      const [x,y]=shape(a,.655)
      const rot=a+sin(at*2+j)*.42
      spot(x,y,6.1,'#104e62bf',3.38,rot+PI/2)
      ring(x,y,6.1,'#83dfeb',1,3.38,rot+PI/2)
      for(let k=-1;k<=1;k++)spot(x-2.83*k*sin(rot),y+2.83*k*cos(rot),1.12,'#65ffcb')
    }
    const cx=4+2.71*sin(at*2),cy=2.83*cos(at*1.67)
    bubble(cx,cy,13.07,'#132d5aea')
    ring(cx,cy,13.11,palette,1.7)
    for(let k=0;k<3;k++) {
      const a=tau*k/3+at
      const [x,y]=axes(a,6.16)
      spot(cx+x,cy+y,4.12,history.length>k?'#ffe68a':'#7fafaeba')
      spot(cx+x-1.24,cy+y-1.12,1.59,'#ffffffc7')
    }
    g.beginPath();g.ellipse(2,0,33,23,.04,3.85,5.28)
    stroke('#efffffc7',2.71)
    g.restore()
  }


  function paint(){
    g.setTransform(1,0,0,1,0,0)
    g.globalAlpha=1;g.globalCompositeOperation='source-over'
    water()
    g.save()
    g.translate(ox,oy)
    if(portrait)g.rotate(PI/2)
    g.scale(scale,scale)
    g.lineCap=g.lineJoin='round'
    pool()
    for(const dot of trail){
      const u=clamp(1-(time-dot.birth)/.89)
      spot(dot.x,dot.y,(boosted?18:12)*u,boosted?'#74ffe02f':'#89fede14')
    }
    if(!split&&stage<3){
      for(let j=0;j<3;j++)if(!history.includes(j))food(clusters[stage*3+j],false,j)
      if(!(mask&(1<<stage)))food(blue,true,4)
    }
    if(stage<3){
      g.globalAlpha=split?clamp(split/splitSpan):1
      for(let j=0;j<=stage;j++)hunter(predators[j],j)
      g.globalAlpha=1
    }
    for(const p of sparks){
      g.globalAlpha=clamp(p.life)
      spot(p.x,p.y,p.r*clamp(p.life*2),p.color)
    }
    g.globalAlpha=1
    g.save()
    g.translate(hero.x,hero.y)
    g.rotate(hero.angle)
    const size=1+.074*stage+.032*history.length+.12*bloom
    if(split){
      const u=1-split/splitSpan,t=ease((u-.19)/.69)
      const swell=sin(u*PI)
      glow(0,0,147*swell+.05,'#edffdcce','#86ffe295')
      g.save()
      g.translate(0,18*t)
      g.rotate(t*.27)
      organism(size*(1+.14*swell),0)
      g.restore()
      g.save()
      g.globalAlpha=ease(u/.34)*(1-ease((u-.72)/.28))
      g.translate(14*t,-84*t)
      g.rotate(-t*.62)
      organism(max(.03,size*ease(u/.54)*.93),1.48,true)
      g.restore()
      ring(0,0,38+120*t,'#b8ffe36e',2.3)
    }else{
      organism(size,0)

    }
    g.restore()
    g.restore()
  }
  targets()
  function step(dt,input={}){
    dimensions()
    if(input.tap&&!spent&&!split&&stage<3)burst=.46
    let left=min(.12,max(0,dt))
    while(left>1e-7){
      const h=min(1/60,left)
      update(h,input)
      left-=h
    }
    targets()
    paint()
    let best=Infinity,aim=[0,0]
    if(stage<3&&!split)for(let k=0;k<3;k++){
      if(history.includes(k))continue
      const p=clusters[stage*3+k],d=distance(p,hero)
      if(d>=best)continue
      best=d
      const dx=(p.x-hero.x)*scale,dy=(p.y-hero.y)*scale
      aim=portrait?[-dy,dx]:[dx,dy]
    }
    const done=stage===3
    const title=done?'Ready for shore':['First light','The shallows','Open water'][stage]
    const hint=done?'Your first lineage is ready.'
      :split?(stage===2?'Your young are ready for shore.':'Your cell is dividing.')
      :hurt>3.3?(loss?'You lost a meal. Find another cluster.'
        :blocked?'The blue plankton softened the sting.'
        :adapted?'Your membrane has grown tougher.':'Your membrane is recovering.')
      :seedFlash>0?'Blue plankton helps your family grow fins.'
      :predators.some((o,i)=>i<=stage&&o.warn>0)?'The pink tendrils pull in. Swim aside.'
      :spent?'Drift for a moment to rest.'
      :shield?'Feed on the golden clusters.'
      :time<6?'Swim to the golden clusters. Avoid pink tendrils.'
      :'Golden clusters feed you. Blue plankton protects you.'
    const progress=done||split?'':history.length+' / 3 meals'
    const bonus=(mask&1)+((mask>>1)&1)+((mask>>2)&1)
    return {title,hint,action:'Swim',progress,aim,done,gifts:bonus,mask,meals:stage*3+history.length}
  }
  return {step,snapshot}
}


