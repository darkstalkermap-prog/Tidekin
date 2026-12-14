const { PI, sin, cos, abs, atan2, hypot, min, max, floor, sqrt, exp } = Math
const tau=2*PI
const clamp=x=>min(1,max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,k)=>a+(b-a)*k
const planets=[
  {name:'Orra',type:'Ocean world',x:-225,y:126,r:137,color:'#72f2ed',news:'Salt water has reached the delta.'},
  {name:'Cinder',type:'Volcanic moon',x:-552,y:-532,r:78,color:'#ff9961',news:'The Long Tide follows this eclipse.'},
  {name:'Halcyon',type:'Ringed giant',x:479,y:-435,r:162,color:'#ffdaa2',news:'The rings reveal the flood path.'},
  {name:'Rime',type:'Ice moon',x:631,y:442,r:82,color:'#abceff',news:'The ice splits at the peak of the tide.'}
]

// Deterministic band-limited turbulence. The same fields describe dust,
// folded cloud bands and the molten fractures on Cinder.
function hash(x,y) {
  let n=Math.imul(x,0x1b873593)^Math.imul(y,0x85ebca6b)
  n=Math.imul(n^(n>>>16),0x7feb352d)
  return ((n^(n>>>15))>>>0)/2147483648-1
}
function field(x,y){
  const i=floor(x),j=floor(y),u=smooth(x-i),v=smooth(y-j)
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)
}
function mist(x,y,n=4) {
  let light=0,k=.65
  for(let i=0;i<n;i++){
    light+=k*field(x,y)
    const next=1.82*x-1.1*y+3.71
    y=1.1*x+1.82*y+16.4
    x=next
    k*=.52
  }
  return light
}
function surface(doc,w,h,paint){
  const tile=doc.createElement('canvas')
  tile.width=w;tile.height=h
  const ctx=tile.getContext('2d')
  const data=ctx.createImageData(w,h)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)
    paint(data.data,4*(y*w+x),2*(x+.5)/w-1,2*(y+.5)/h-1)
  ctx.putImageData(data,0,0)
  return tile
}
function nebula(doc){
  return surface(doc,466,336,(p,k,x,y)=>{
    const u=x*2.12+.34*y,v=y*2.73+.63*x
    const curl=mist(u*1.7,v*1.43)
    const haze=mist(u*3+curl*1.32,v*3-curl*.54,6)
    const dust=mist(u*9+haze,v*9-haze,3)
    const streak=y+.32*x+.18*curl+.14*sin(u*2.11)-.18
    const arm=exp(-16*streak*streak)
    const gas=arm*clamp(.38+haze+.51*dust)+.22*clamp(.46+.72*curl)
    const dark=1-.68*smooth((-dust-.22)*2.1)*arm
    const glow=smooth(.45-.75*x+curl)
    const core=exp(-33*(streak+.027*haze)**2)*smooth(.2+1.4*haze)
    const warmth=exp(-3*((x-.67)**2+(y+.34)**2))
    p[k]=5+gas*dark*(84-71*glow)+89*core+46*warmth
    p[k+1]=11+gas*dark*(32+110*glow)+68*core+15*warmth
    p[k+2]=30+gas*dark*(83+60*glow)+84*core+31*warmth
    p[k+3]=255
  })
}

function globe(doc,i,resolution){
  const side=Math.round([412,212,392,206][i]*resolution)
  const sky=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][i]
  return surface(doc,side,side,(p,k,x,y)=>{
    const r2=x*x+y*y
    if(r2>=1)return
    const z=sqrt(1-r2)
    const u=x*(1.34-.41*z),v=y*(1.34-.41*z)
    const light=-.694*x-.53*y+.484*z
    const day=smooth((light+.071)*3.55)
    const shade=.115+.94*max(0,light)**.69+.092*day
    const a=mist(3*u+9.01*i,3*v-1.27)
    const b=mist(9*u+.54*a,9*v-.91*a,4)
    const grain=mist(53*u,54*v,3)
    let R,G,B,glow=0
    if(i===0){
      const altitude=mist(2.95*u+.46*b+1.65,2.7*v+.29*a-2.06,7)-.105
      const coast=smooth(altitude*51+.45),shoal=smooth((altitude+.21)*5.7)
      const ice=smooth((abs(v+.13*u)+.12*a-.908)*11)
      const ridge=smooth((altitude+.33*grain-.34)*3.84)
      const deep=mix(0,1,clamp(.42+.28*a+.15*grain))
      R=mix(5+16*shoal,59+41*a+83*ridge,coast)
      G=mix(37+41*deep+100*shoal,121+35*b+22*ridge,coast)
      B=mix(92+53*deep+55*shoal,70+33*b+44*ridge,coast)
      const dx=u-.26,dy=v+.21
      const twist=5.74*exp(-17*(dx*dx+dy*dy))
      const q=dx*cos(twist)-dy*sin(twist)+.09*b
      const t=dx*sin(twist)+dy*cos(twist)+.14*a
      const cloud=mist(q*5.35,t*12.46,6)
      const vapor=clamp(ice+.84*smooth((cloud+.27*grain-.13)*1.71)+.18*smooth((cloud+.19)*1.25))
      R=mix(R,246,vapor);G=mix(G,249,vapor);B=mix(B,237,vapor)
      const glitter=exp(-73*((x+.37)**2+(y+.26)**2))*(1-coast)*(1-vapor)
      R+=119*glitter;G+=97*glitter;B+=83*glitter
      glow=coast*(1-day)*smooth((field(u*147,v*147)+b-.69)*3.5)*(1-vapor)
    }else if(i===1){
      const fracture=abs(mist(5.6*u+.67*a,5.6*v+1.2*b,5)+.08*grain)
      const ember=exp(-fracture*23)*smooth((b+.47)*1.81)
      const rock=.39+.28*a+.23*b+.22*grain
      R=82+144*rock;G=32+59*rock;B=38+42*rock
      glow=1.81*ember+.53*exp(-fracture*7)
    }else if(i===2){
      const t=y+.16*x,px=x-.24,py=(t-.21)*1.88
      const vortex=6.9*exp(-23*(px*px+py*py))
      const f=(px*sin(vortex)+py*cos(vortex))/1.88+.21+.052*b+.024*grain
      const stripe=mist(u*2+2.,f*24,5)
      const band=.5+.5*sin(f*36+1.71*stripe)
      const lightDust=.41+.21*sin(f*82)+.29*a+.23*stripe
      const blaze=smooth((band+.3*stripe-.42)*2)
      R=158+64*lightDust+37*blaze
      G=78+93*lightDust+51*blaze
      B=58+83*lightDust+47*blaze
      const vein=smooth((sin(17*f+3.11)+stripe-.7)*2.16)
      R=mix(R,110,vein);G=mix(G,171,vein);B=mix(B,176,vein)
    }else{
      const cracks=abs(mist(u*5+.32*a,v*6+.57*a,5))
      const ice=clamp(.86+.36*a+.28*b+.27*grain-.74*exp(-cracks*28))
      R=31+204*ice;G=87+161*ice;B=164+90*ice
    }
    const rim=(1-z)**3*(.12+.81*day)
    const night=.39*(1-day)
    p[k]=R*shade+rim*sky[0]+255*glow
    p[k+1]=G*shade+rim*sky[1]+132*glow+9*night
    p[k+2]=B*shade+rim*sky[2]+19*glow+37*night
    p[k+3]=255*clamp((1-r2)*side*.33)
  })
}

const scanSpan=1.49,arrival=4.85
const between=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi
const planetIndex=i=>Number.isInteger(i)&&i>=0&&i<planets.length
const position=p=>({x:p.x,y:p.y})
const onChart=p=>!!p&&between(p.x,-946,946)&&between(p.y,-862,812)

export function validOrbit(s){
  if(!s||!between(s.time,0,Number.MAX_SAFE_INTEGER)||!onChart(s.ship)||
     !between(s.ship.vx,-200,200)||!between(s.ship.vy,-200,200)||!Number.isFinite(s.ship.heading)||
     !s.camera||!between(s.camera.x,-1024,1024)||!between(s.camera.y,-1024,1024)||
     !between(s.scan,0,scanSpan)||!between(s.landing,0,arrival)||
     !between(s.report,0,1.65)||!between(s.buffer,0,.33))return false
  if(!Array.isArray(s.known)||s.known.length>planets.length||
     new Set(s.known).size!==s.known.length||(!s.known.length&&s.report>0))return false
  for(const i of s.known)if(!planetIndex(i))return false
  if(s.landing>0){
    return s.known.length===planets.length&&s.target===-1&&s.scan===0&&s.buffer===0&&onChart(s.approach)
  }
  if(s.approach!==null||!planetIndex(s.target)||s.known.includes(s.target))return false
  const p=planets[s.target],gap=hypot(p.x-s.ship.x,p.y-s.ship.y)-p.r
  return gap>=29-1e-6&&(!s.scan||(gap<=91&&s.buffer===0))
}

export function orbit(canvas,saved) {
  const g=canvas.getContext('2d')
  const doc=canvas.ownerDocument||document
  const resolution=clamp(min(canvas.width,canvas.height)/666)*.41+.59
  const nebulaMap=nebula(doc),discs=planets.map((_,i)=>globe(doc,i,resolution))
  const ship={x:0,y:0,vx:0,vy:0,heading:2.63}
  const camera={x:-68,y:39}
  const wake=[],known=new Set()
  let seed=72013
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const stars=Array.from({length:700},()=>[random(),random(),random(),tau*random()])
  const grains=Array.from({length:245},()=>[random()*tau,1.22+random()*.66,.26+.92*random()])
  let w,h,scale,cx,cy,unit
  let time=0,scan=0,landing=0,last=-1,report=0,buffer=0,target=0
  let approach=null,done=false
  // Preserve discovery order for the last survey report. A landing is
  // already in motion, so resume its original curve instead of retargeting.
  function snapshot(){
    return {time,scan,landing,report,buffer,target,ship:{...ship},camera:position(camera),
      known:[...known],approach:approach&&position(approach)}
  }
  if(validOrbit(saved)){
    ({time,scan,landing,report,buffer,target}=saved)
    const {x,y,vx,vy,heading}=saved.ship
    Object.assign(ship,{x,y,vx,vy,heading})
    Object.assign(camera,position(saved.camera))
    for(const i of saved.known){known.add(i);last=i}
    approach=saved.approach&&position(saved.approach)
    done=landing>=arrival
  }
  function resize(){
    w=max(1,canvas.width);h=max(1,canvas.height)
    scale=min(w/519,h/548)
    unit=min(w/480,h/604)
    cx=w*.5;cy=h*.458
  }
  const gap=p=>hypot(p.x-ship.x,p.y-ship.y)-p.r
  function closest(){
    let best=Infinity,index=-1
    for(let i=0;i<4;i++){
      const d=gap(planets[i])
      if(!known.has(i)&&d<best){best=d;index=i}
    }
    return index
  }
  function beginLanding(){
    approach={x:ship.x,y:ship.y}
    landing=.001
  }
  function update(dt,input){
    time+=dt
    buffer=max(0,buffer-dt)
    report=max(0,report-dt)
    if(landing){
      landing=min(arrival,landing+dt)
      const f=smooth(landing/(arrival-.41)),p=planets[0]
      const x=mix(approach.x,p.x,f),y=mix(approach.y,p.y-p.r*.71,f)
      ship.x=x+146*sin(f*PI)
      ship.y=y-221*sin(f*PI)
      const tangent=PI*cos(f*PI)
      const dir=atan2(p.y-p.r*.71-approach.y-221*tangent,p.x-approach.x+146*tangent)
      const turn=dir-ship.heading
      ship.heading+=atan2(sin(turn),cos(turn))*(1-exp(-dt*5.61))
      camera.x=mix(camera.x,ship.x,1-exp(-dt*4))
      camera.y=mix(camera.y,ship.y+p.r*.28,1-exp(-dt*4))
      done=landing>=arrival
      return
    }
    if(scan>0) {
      scan=max(0,scan-dt)
      if(!scan){
        last=target
        known.add(last)
        report=1.65
        target=closest()
        buffer=0
        if(target<0) beginLanding()
      }
      return
    }
    const x=input.x||0,y=-(input.y||0),len=hypot(x,y)
    const pace=113*(.44+.56*smooth((gap(planets[target])-29)/104))
    const drive=pace/max(1,len)
    ship.vx=mix(ship.vx,drive*x,1-exp(-dt*7.4))
    ship.vy=mix(ship.vy,drive*y,1-exp(-dt*7.4))
    if(len>.01){
      const delta=atan2(y,x)-ship.heading
      ship.heading+=atan2(sin(delta),cos(delta))*(1-exp(-dt*11))
    }
    ship.x=max(-946,min(946,ship.x+ship.vx*dt))
    ship.y=max(-862,min(812,ship.y+ship.vy*dt))
    for(const [index,p] of planets.entries()){
      const d=hypot(ship.x-p.x,ship.y-p.y)
      if(d<p.r+29) {
        const ax=(ship.x-p.x)/max(.01,d),ay=(ship.y-p.y)/max(.01,d)
        ship.x=p.x+ax*(p.r+29);ship.y=p.y+ay*(p.r+29)
        const inward=min(0,ship.vx*ax+ship.vy*ay)
        ship.vx-=ax*inward;ship.vy-=ay*inward
        // Let a direct approach to a distant target slide around an
        // already charted world instead of stalling against its horizon.
        if(known.has(index)&&inward<0) {
          const tangent=ship.vy*ax-ship.vx*ay
          const nudge=min(-inward,max(0,72-abs(tangent)))*(tangent<0?-1:1)
          ship.vx-=ay*nudge;ship.vy+=ax*nudge
        }
      }
    }
    if(!wake.length||time-wake[0].t>.045) {
      wake.unshift({x:ship.x,y:ship.y,t:time})
      if(wake.length>23)wake.pop()
    }
    const near=closest()
    if(near!==target&&gap(planets[near])+19<gap(planets[target]))target=near
    const p=planets[target],d=gap(p)
    const pan=min(.36,101/(p.r+d))
    const response=1-exp(-dt*4.31)
    camera.x=mix(camera.x,ship.x+(p.x-ship.x)*pan,response)
    camera.y=mix(camera.y,ship.y+(p.y-ship.y)*pan,response)
    // A press just outside the ring and a button held throughout the
    // approach both arm the scanner. Only uncharted worlds are targets.
    if(d<=91&&(buffer>0||input.held)){
      buffer=0;scan=scanSpan
      ship.vx=ship.vy=0
    }
  }
  function solid(x,y,r,color,ry=r,a=0){
    g.fillStyle=color;g.beginPath();g.ellipse(x,y,r,ry,a,0,tau);g.fill()
  }
  function arc(x,y,r,color,width=1,from=0,to=tau){
    g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,r,from,to);g.stroke()
  }
  function glow(x,y,size,color) {
    const f=g.createRadialGradient(x,y,0,x,y,size)
    f.addColorStop(0,color+'d3');f.addColorStop(.29,color+'58');f.addColorStop(1,color+'00')
    solid(x,y,size,f)
  }
  function polygon(color,coords) {
    g.beginPath()
    for(let i=0;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1])
    g.closePath();g.fillStyle=color;g.fill()
  }
  function backdrop(){
    g.setTransform(1,0,0,1,0,0)
    g.globalAlpha=1
    g.globalCompositeOperation='source-over'
    g.drawImage(nebulaMap,(-.145-.000091*camera.x)*w,(-.149-.000091*camera.y)*h,w*1.30,h*1.3)
    g.globalCompositeOperation='screen'
    const wrap=x=>x-floor(x)
    for(let i=0;i<stars.length;i++){
      const [u,v,p,phase]=stars[i]
      const parallax=.013+.109*p**4
      const x=wrap(u-camera.x*parallax*scale/w)*w,y=wrap(v-camera.y*parallax*scale/h)*h
      const size=(.31+1.27*p**3)*unit
      const tint=i%5===0?'#ffcd99':i%4===0?'#85baff':'#e2faff'
      g.globalAlpha=.45+.39*sin(1.53*time+phase)
      if(i%26===0) {
        glow(x,y,12*size,tint)
        solid(x,y,.56*size,tint,6*size)
        solid(x,y,5*size,tint,.57*size)
      }
      solid(x,y,size,tint)
    }
    const sunX=w*(.84-.000057*camera.x),sunY=h*(.23-.000069*camera.y)
    g.globalAlpha=.87
    glow(sunX,sunY,172*unit,'#e76c34')
    glow(sunX,sunY,41*unit,'#ffa94d')
    solid(sunX,sunY,46*unit,'#ffb4706e',1.39*unit)
    solid(sunX,sunY,8.36*unit,'#fff2b6')
    solid(sunX,sunY,7.4*unit,'#fffef4')
    g.globalAlpha=1
    g.globalCompositeOperation='source-over'
  }
  function rings(r,front){
    g.save()
    g.rotate(-.21)
    g.scale(1,.274)
    for(let j=0;j<43;j++){
      const d=(1.227+j*.016)*r
      if((j>=24&&j<27)||j===31||j===6)continue
      const color=j<7?'#ffe3ac':j>26?'#71d5dc':'#f5c49a'
      g.globalAlpha=.19+.59*hash(j,191)**2
      arc(0,0,d,color,(j===23?.024:.0164)*r,front?0:PI,front?PI:tau)
    }
    g.globalAlpha=.64
    for(const [a,d,size] of grains) {
      const spin=a+time*.149/d
      if(front!==(sin(spin)>0))continue
      solid(r*d*cos(spin),r*d*sin(spin),size,'#ffedce',size*2)
    }
    g.restore()
  }
  function body(i){
    const p=planets[i],r=p.r
    g.save()
    g.translate(p.x,p.y)
    if(i===2)rings(r,false)
    const aura=g.createRadialGradient(0,0,r*.79,0,0,r*1.38)
    aura.addColorStop(0,p.color+'bd');aura.addColorStop(.35,p.color+'59')
    aura.addColorStop(.48,p.color+'17');aura.addColorStop(1,p.color+'00')
    solid(0,0,r*1.38,aura)
    g.drawImage(discs[i],-r,-r,r*2,r*2)
    arc(0,0,r*.996,p.color+'7a',1.63,PI*.85,1.63*PI)
    if(i===2)rings(r,true)
    if(!landing){
      const active=i===target, found=known.has(i), range=gap(p)<=91
      const color=found?'#69f8cb':active?'#ffdb87':'#b4e8fb'
      const d=r+12+2.26*sin(time*1.9)
      if(active) {
        g.setLineDash([1.3,5])
        arc(0,0,r+91,range?'#aaf9de9c':'#f5d79e6d',1.35)
        g.setLineDash([])
      }
      for(let j=0;j<4;j++){
        const a=j*PI*.5+.47+(active?time*.12:0)
        arc(0,0,d,color,active?2.04:1.05,a,a+(active?.53:.23))
      }
      if(found){
        solid(0,-r-16,10.8,'#071928')
        arc(0,-r-16,11,color,1.6)
        g.beginPath();g.moveTo(-5,-r-16);g.lineTo(-1,-r-12);g.lineTo(5,-r-20)
        g.lineWidth=2;g.strokeStyle=color;g.stroke()
      }
      if(active&&scan){
        const f=1-scan/scanSpan
        g.save()
        g.beginPath();g.arc(0,0,r,0,tau);g.clip()
        const y=mix(-r,r,f)
        const band=g.createLinearGradient(0,y-r*.67,0,y)
        band.addColorStop(0,'#69fff000');band.addColorStop(1,'#8ffff578')
        g.fillStyle=band;g.fillRect(-r,y-r*.67,r*2,r*.67)
        g.fillStyle='#defffb';g.fillRect(-r,y-1.5,2*r,3)
        for(let j=-3;j<=3;j++){
          g.beginPath();g.ellipse(0,0,abs(j)*r*.277+.1,r,.17,0,tau)
          g.strokeStyle='#85fad746';g.lineWidth=.84;g.stroke()
        }
        g.restore()
        arc(0,0,r+7,'#acffda',3.6,-PI/2,tau*f-PI/2)
      }
    }
    g.restore()
  }


  function craft() {
    g.save()
    g.translate(ship.x,ship.y)
    if(scan) {
      const f=1-scan/scanSpan
      for(let j=0;j<3;j++){
        const wave=(3*f+j)/5
        arc(0,0,16+wave*179,'#82ffc670',1.54)
      }
    }
    g.rotate(ship.heading)
    const power=landing?1:clamp(hypot(ship.vx,ship.vy)/90)
    const s=1.18+.034*sin(time*3.1)
    g.scale(s,s)
    glow(-11,0,37,'#29d6e3')
    for(const d of [-1,1]){
      g.save()
      g.scale(1,d)
      const flame=15+power*26+sin(time*27)*2
      polygon('#19bef075',[-9,4,-flame,7,-9,10])
      polygon('#affffc',[-11,5,-flame*.8,7,-11,8.8])
      polygon('#085069',[-16,1,12,1,-7,19,-18,21,-11,11])
      polygon('#dff7ea',[14,2,-9,18,-15,19,-6,7])
      polygon('#ef9c40',[8,3,-14,18,-6,8])
      polygon('#277888',[-11,5,8,6,-6,10,-15,10])
      solid(-11,7,4,'#99f9ff',1.59)
      solid(-14,17,1.13,'#fff9d0')
      g.restore()
    }
    polygon('#4b87a0',[-12,-4,7,-6,25,0,7,6,-12,4])
    polygon('#fffbdd',[-6,-3,7,-5,25,0,2,0])
    polygon('#e99e49',[-8,-2,10,0,-8,3,-17,0])
    solid(7,0,7,'#09374f',3.56)
    solid(9,-.9,3.6,'#69efe9',1.32)
    g.restore()
  }
  function pointer(p,screenX,screenY){
    const dx=p.x-ship.x,dy=p.y-ship.y,d=hypot(dx,dy)
    const angle=atan2(dy,dx)
    const ux=dx/d,uy=dy/d
    const boundary=min(
      ux>0?(w*.88-screenX)/ux:(w*.12-screenX)/ux,
      uy>0?(h*.691-screenY)/uy:(h*.228-screenY)/uy
    )
    const reach=min(max(66*unit,boundary),min(141*unit,(d-p.r)*scale*.62))
    const x=screenX+ux*reach,y=screenY+uy*reach
    const can=gap(p)<=91,color=can?'#81ffe0':'#ffdb8c'
    if(!can){
      g.save()
      g.translate(x,y)
      g.rotate(angle)
      g.scale(unit,unit)
      glow(0,0,20,'#ffc548')
      polygon(color,[-8,-8,10,0,-8,8,-4,0])
      g.restore()
    }
    const label=can?'Scan '+p.name:p.name+' \u00b7 '+Math.ceil((gap(p)-91)*8)+' km'
    const font=max(10,14.3*unit)
    g.font='600 '+font+'px system-ui,sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    const labelW=g.measureText(label).width+font*1.46
    const labelX=max(labelW*.5+6,min(w-labelW*.5-6,x))
    const labelY=max(h*.208,min(h*.703,(can?screenY:y)+(dy<0?-1:1)*(can?51:28)*unit))
    g.fillStyle='#051624d9'
    g.beginPath();g.roundRect(labelX-labelW/2,labelY-font,labelW,font*2,font*.88);g.fill()
    g.fillStyle=color;g.fillText(label,labelX,labelY)
  }
  function draw(){
    backdrop()
    const descend=smooth((landing-2.53)/2.25)
    const zoom=scale*(1+descend*3.81)
    g.save()
    g.translate(cx,cy);g.scale(zoom,zoom);g.translate(-camera.x,-camera.y)
    g.lineCap='round'
    if(!landing){
      for(let i=1;i<wake.length;i++){
        const p=wake[i],q=wake[i-1]
        g.globalAlpha=.49*clamp(1-(time-p.t))
        g.strokeStyle='#6bfbe5'
        g.lineWidth=1.25+2.81*(1-i/wake.length)
        g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()
      }
      g.globalAlpha=1
    }
    for(let i=0;i<4;i++) {
      const p=planets[i],r=p.r*2.2
      if(abs(p.x-camera.x)<w/(2*zoom)+r&&abs(p.y-camera.y)<h*.64/zoom+r)body(i)
    }
    if(landing)g.globalAlpha=1-smooth((landing-3.37)/.73)
    craft()
    g.restore()
    if(!scan&&!landing)pointer(planets[target],cx+(ship.x-camera.x)*scale,cy+(ship.y-camera.y)*scale)
    if(landing>3.31){
      g.fillStyle='rgba(189,246,239,'+smooth((landing-3.31)/1.54)+')'
      g.fillRect(0,0,w,h)
    }
  }
  function step(dt,input={}){
    resize()
    if(input.tap&&!scan&&!landing)buffer=.33
    let left=min(.12,max(0,dt))
    while(left>1e-7&&!done){
      const d=min(left,1/60)
      update(d,input);left-=d
    }
    draw()
    const p=planets[target]
    const ready=!!p&&!scan&&gap(p)<=91
    const title=landing?'Return to Orra':scan?p.name:'Planetary survey'
    const hint=landing?(landing<1.71?planets[last].news:'Survey complete \u00b7 returning to the coast')
      :scan?'Reading '+p.name+' \u00b7 '+p.type.toLowerCase()
      :ready?'In range \u00b7 scan '+p.name+' now'
      :report?planets[last].news
      :input.held?'Scan armed \u00b7 fly into the ring around '+p.name
      :'Fly to '+p.name+' \u00b7 tap or hold Scan inside the ring'
    return {
      title,hint,progress:known.size+' / 4',action:'Scan',done,ready,
      aim:scan||landing?[0,0]:[(p.x-ship.x)*scale,(p.y-ship.y)*scale]
    }
  }
  return {step,snapshot}
}

