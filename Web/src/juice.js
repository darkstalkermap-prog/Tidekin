import * as T from 'three'

const {sin,cos,PI,min,max,hypot}=Math
const tau=2*PI
const clamp=n=>min(1,max(0,n))
const [gold,cream,mint,lagoon,foam,orange,coral,rose]=[
  0xffc731,0xffef9c,0x55ffcf,0x09cfe3,0xbffaff,0xff851e,0xff482f,0xff5086
].map(c=>new T.Color(c))

// Two persistent draws. Motes face the eye, with their long axis following
// their projected velocity. The ribbons lie on the terrain or follow a dash.
function batch(parent,motes,capacity,steps) {
  const stride=motes ? 13 : 9
  const data=new T.InterleavedBuffer(new Float32Array(capacity*(steps+1)*2*stride),stride)
  data.setUsage(T.DynamicDrawUsage)
  const geo=new T.BufferGeometry()
  function attribute(name,n,offset) {
    geo.setAttribute(name,new T.InterleavedBufferAttribute(data,n,offset))
  }
  attribute('position',3,0)
  attribute('uv',2,3)
  attribute('ink',4,5)
  if (motes) attribute('stroke',4,9)
  const index=[]
  for (let i=0;i<capacity;i++) for (let j=0;j<steps;j++) {
    const n=(i*(steps+1)+j)*2
    index.push(n,n+1,n+2,n+1,n+3,n+2)
  }
  geo.setIndex(index)
  const material=new T.ShaderMaterial({
    transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,
    vertexShader:`
      attribute vec4 ink;
      ${motes?'attribute vec4 stroke;':''}
      varying vec4 tint;
      varying vec2 st;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        tint=ink;
        st=uv;
        ${motes?`
          vec2 velocity=(mat3(modelViewMatrix)*stroke.xyz).xy;
          float speed=length(velocity);
          vec2 axis=speed>.0001 ? velocity/speed : vec2(0.,1.);
          vec2 across=vec2(axis.y,-axis.x);
          p.xy+=across*uv.x*stroke.w+axis*uv.y*(stroke.w+speed);
        `:''}
        tint.a*=smoothstep(.38,1.42,-p.z);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 tint;
      varying vec2 st;
      void main(){
        ${motes?`
          vec2 q=abs(st);
          float d=length(q);
          float glow=max(0.,1.-d);
          float crossLight=max(0.,1.-max(q.x,q.y)-q.x*q.y*28.);
          float heat=1.-smoothstep(.045,.28,d);
          float strength=min(1.,glow*glow*.63+crossLight+heat);
        `:`
          float d=abs(st.x);
          float heat=1.-smoothstep(.08,.38,d);
          float strength=1.-smoothstep(.18,1.,d);
        `}
        gl_FragColor=vec4(mix(tint.rgb,vec3(1.,.997,.95),.84*heat*heat),strength*tint.a);
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(geo,material)
  mesh.name=motes?'Lantern sparks':'Tidal ripples'
  mesh.frustumCulled=false
  mesh.renderOrder=motes?5:4
  parent.add(mesh)
  function finish(n) {
    mesh.visible=n!==0
    geo.setDrawRange(0,n*steps*6)
    if (!n) return
    data.clearUpdateRanges()
    data.addUpdateRange(0,n*(steps+1)*2*stride)
    data.needsUpdate=true
  }
  return {buffer:data.array,finish}
}

export function createEffects(scene,ground) {
  const root=new T.Group()
  root.name='Shore effects'
  scene.add(root)
  const N=40, life=.29
  const sparks=Array.from({length:224},()=>({live:false}))
  const waves=Array.from({length:14},()=>({live:false}))
  const points=Array.from({length:N+1},()=>({time:-1}))
  const pending=Array.from({length:16},()=>({}))
  const glow=batch(root,true,sparks.length,1)
  const tracks=batch(root,false,waves.length+2,N)
  let head=0,rim=0,queued=0,count=0,clock=0,water=0,yaw=0,carry=0,seed=17
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
  const floor=(x,z)=>max(water,ground(x,z))
  function reset() {
    head=rim=queued=count=clock=carry=water=yaw=0
    seed=17
    for (const p of sparks) p.live=false
    for (const wave of waves) wave.live=false
    glow.finish(0)
    tracks.finish(0)
    root.visible=false
  }
  function burst(kind,p) {
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return
    // Copy the coordinate. Combat may move a creature before the next render.
    const event=pending[min(queued,pending.length-1)]
    event.kind=kind
    event.x=p[0]
    event.z=p[1]
    queued=min(pending.length,queued+1)
  }

  function spark(x,y,z,color,delay,duration,size,a,r,dr,spin,rise,gravity,stretch) {
    const p=sparks[head]
    head=(head+1)%sparks.length
    p.live=true
    p.x=x; p.y=y; p.z=z
    p.color=color
    p.age=-delay
    p.life=duration
    p.size=size
    p.a=a; p.r=r; p.dr=dr; p.spin=spin
    p.rise=rise
    p.gravity=gravity
    p.stretch=stretch
  }
  function wave(x,z,color,delay,duration,start,end,width,bearing=0,span=tau,lift=0) {
    const w=waves[rim]
    rim=(rim+1)%waves.length
    w.live=true
    w.x=x; w.z=z
    w.color=color
    w.age=-delay
    w.life=duration
    w.start=start; w.end=end; w.width=width
    w.bearing=bearing; w.span=span; w.lift=lift
  }
  function emit({kind,x,z}) {
    const y=floor(x,z)
    if (kind==='dash') {
      wave(x,z,mint,0,.42,.37,1.56,.105,yaw+PI,4.77)
      wave(x,z,cream,.042,.34,.47,1.12,.051,yaw+PI,3.2)
      for (let i=0;i<18;i++) {
        const a=yaw+PI+(random()-.5)*3.9
        spark(x,y+.11,z,i%4?mint:gold,0,.29+.24*random(),.052+.079*random(),
          a,.23,2.1+2.6*random(),0,1.05+random(),8,.042)
      }
    } else if (kind==='splash') {
      wave(x,z,foam,0,.83,.33,1.87,.084)
      wave(x,z,lagoon,.14,.78,.29,1.55,.054)
      for (let i=0;i<21;i++) {
        const speed=1.2+random()*2.6
        spark(x,y+.04,z,i%3?foam:lagoon,.04*random(),2*speed/10,.083+.06*random(),
          i*2.4,.28,.71+1.19*random(),0,speed,10,.027)
      }
    } else if (kind==='pickup') {
      wave(x,z,gold,0,.51,.26,1.23,.062)
      for (let i=0;i<17;i++) {
        const t=i/17
        spark(x,y+.22,z,i%4?gold:cream,t*.21,.57+.31*random(),.088+.097*random(),
          i*2.4,.43+random()*.21,-.62,3.2,1.9+random()*.93,1.7,.017)
      }
      spark(x,y+1.56,z,cream,.47,.42,.32,0,0,0,0,.71,0,0)
    } else if (kind==='hit' || kind==='counter' || kind==='hurt') {
      const parry=kind==='counter', pain=kind==='hurt'
      const color=parry?lagoon:pain?coral:orange
      const fleck=parry?cream:pain?rose:gold
      if (pain) wave(x,z,coral,0,.4,1.72,.48,.131,yaw,4.81)
      else wave(x,z,color,0,parry?.58:.36,.5,parry?2.45:1.46,parry?.118:.092)
      if (parry) {
        wave(x,z,gold,.055,.45,.48,1.83,.069)
        for (const sign of [-1,1]) wave(x,z,mint,0,.34,.72,1.26,.081,yaw+sign*1.6,2.8,.79)
      }
      const n=parry?31:pain?21:17
      for (let i=0;i<n;i++) {
        const a=i*tau/n+random()*.11
        if (pain) spark(x,y+.6+random()*.32,z,i%4?color:fleck,.073*random(),.29+.16*random(),
          .118+.067*random(),a,1.31,-1.89,1.37,random()*1.4,11,.048)
        else spark(x,y+(parry?.41:.63),z,i%3?color:fleck,0,.28+.21*random(),
          .085+.061*random(),a,.27,2.15+random()*2.9,parry?.89:0,random()*4-.21,8.3,.064)
      }
    } else if (kind==='evolve' || kind==='victory') {
      const win=kind==='victory'
      wave(x,z,mint,0,1.08,.51,win?3.68:2.23,.13)
      wave(x,z,gold,.12,.87,.3,win?2.87:1.84,.081)
      // Two rising strands curl around the body and narrow above the crest.
      for (let i=0;i<30;i++) for (let side=0;side<2;side++) {
        const t=i/30, a=side*PI+t*9.43
        spark(x,y+.1+t*1.92,z,side ? mint : gold,t*.85,.71+.25*random(),
          .102+.085*random(),a,1.16-.71*t,-.17,2.26,.55+.19*random(),.63,.015)
      }
      wave(x,z,cream,.7,.61,.57,win?3.54:2.72,.058)
      for (let i=0;i<(win?81:18);i++) {
        const a=2.39996*i, spread=win?1:.51
        spark(x,y+1.75,z,[gold,foam,rose,mint][i%4],.73+.24*random(),win?1.43:.78,
          .103+random()*.12,a,.16,spread*(1.31+random()*2.32),.23,spread*(1.68+random()*2.51),6.42,.017)
      }
      spark(x,y+1.84,z,cream,.68,.48,.51,0,0,0,0,.69,0,0)
    }
  }

  function drawSparks(dt) {
    const data=glow.buffer
    let n=0, k=0
    for (const p of sparks) {
      if (!p.live) continue
      p.age+=dt
      if (p.age<0) continue
      if (p.age>=p.life) { p.live=false; continue }
      const t=p.age, f=t/p.life, angle=p.a+p.spin*t, r=p.r+p.dr*t
      const dx=sin(angle),dz=cos(angle)
      const x=p.x+dx*r,z=p.z+dz*r,y=p.y+t*(p.rise-.5*p.gravity*t)
      if (y<floor(x,z)-.04) continue
      const envelope=min(1,.47+f*6,(1-f)*2.6)
      const size=p.size*envelope
      const stretch=p.stretch*envelope*(1-.78*f)
      const ax=stretch*(dx*p.dr+dz*p.spin*r),az=stretch*(dz*p.dr-dx*p.spin*r)
      const ay=stretch*(p.rise-p.gravity*t)
      for (let j=0;j<4;j++) {
        data[k++]=x; data[k++]=y; data[k++]=z
        data[k++]=(j&1)*2-1; data[k++]=(j>>1)*2-1
        data[k++]=p.color.r; data[k++]=p.color.g; data[k++]=p.color.b
        data[k++]=min(1,(1-f)*3.5)
        data[k++]=ax; data[k++]=ay; data[k++]=az; data[k++]=size
      }
      n++
    }
    glow.finish(n)
    return n
  }
  function remember(dt,x,z,boost) {
    while (count && clock-points[count-1].time>life) count--
    if (!boost) {
      carry=0
      return
    }
    const last=points[0]
    const length=count ? hypot(x-last.x,z-last.z) : 0
    if (length>3.7) { count=0; carry=0 }
    if (count && clock-last.time<.009 && length<.14) return
    if (count && length<.016) return
    const ahead=count ? Math.atan2(x-last.x,z-last.z) : yaw
    const sideX=cos(ahead), sideZ=-sin(ahead)
    if (count) {
      // Emit by distance so a short dash leaves the same trail at 30 or 90 Hz.
      for (let d=.21-carry;d<=length;d+=.21) {
        const t=d/length
        const u=last.x+(x-last.x)*t,v=last.z+(z-last.z)*t
        const side=(random()>.5?1:-1)*(.28+random()*.27)
        spark(u+sideX*side,floor(u,v)+.095,v+sideZ*side,random()<.28?gold:mint,
          -(1-t)*dt,.24+random()*.2,.074+.048*random(),ahead+PI,0,.56,0,1.27,5,.014)
      }
      carry=(carry+length)%.21
    }
    const p=points[N]
    for (let i=N;i>0;i--) points[i]=points[i-1]
    points[0]=p
    p.x=x; p.z=z
    p.sideX=sideX; p.sideZ=sideZ
    p.time=clock
    count=min(N+1,count+1)
  }

  function drawRibbons(dt) {
    const data=tracks.buffer
    let n=0, k=0
    function vertex(x,y,z,side,u,color,opacity) {
      data[k++]=x; data[k++]=y; data[k++]=z
      data[k++]=side; data[k++]=u
      data[k++]=color.r; data[k++]=color.g; data[k++]=color.b; data[k++]=opacity
    }
    for (const w of waves) {
      if (!w.live) continue
      w.age+=dt
      if (w.age<0) continue
      if (w.age>=w.life) {w.live=false; continue}
      const t=w.age/w.life
      const radius=w.start+(w.end-w.start)*t*(2-t)
      for (let i=0;i<=N;i++) {
        const f=i/N, a=w.bearing+w.span*(f-.5)
        const dx=sin(a),dz=cos(a)
        const edge=w.span===tau ? 1 : min(1,f*4,(1-f)*4)
        const opacity=clamp((1-t)*1.63)*(.84+.16*sin(a*6-t*7))*edge
        const width=w.width*(1-.66*t)*edge
        const h=.053+w.lift*sin(t*PI)
        const outer=radius+width,inner=radius-width
        const x=w.x+dx*inner,z=w.z+dz*inner
        const u=w.x+dx*outer,v=w.z+dz*outer
        vertex(x,floor(x,z)+h,z,-1,f,w.color,opacity)
        vertex(u,floor(u,v)+h,v,1,f,w.color,opacity)
      }
      n++
    }
    // A pair of tapering streamers follows the actual route round obstacles.
    if (count>1) for (let side=-1;side<=1;side+=2) {
      for (let i=0;i<=N;i++) {
        const p=points[min(i,count-1)]
        const age=clamp((clock-p.time)/life)
        const fade=(1-age)*clamp((count-1-i)*.65)
        const bend=side*(.425+.32*age+.055*sin(15*p.time))
        const x=p.x+p.sideX*bend,z=p.z+p.sideZ*bend
        const y=floor(x,z)+.26+.15*age+.062*sin(p.time*17+side)
        const width=.095*fade
        const sx=side*width*p.sideX,sz=side*width*p.sideZ
        vertex(x-sx,y-width*.64,z-sz,-1,age,lagoon,.94*fade)
        vertex(x+sx,y+width*.64,z+sz,1,age,mint,.94*fade)
      }
      n++
    }
    tracks.finish(n)
    return n
  }

  function update(dt,s,boost=false) {
    const delta=max(0,dt)
    clock+=delta
    yaw=s.heading||0
    water=3*(s.tide||0)
    for (let i=0;i<queued;i++) emit(pending[i])
    queued=0
    remember(delta,s.pos[0],s.pos[1],boost)
    const motes=drawSparks(delta)
    const ribbons=drawRibbons(delta)
    root.visible=motes+ribbons>0
  }

  reset()
  return {burst,update,reset}
}
