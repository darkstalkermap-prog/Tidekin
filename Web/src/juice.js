import * as T from 'three'

const {sin,cos,PI,min,max,exp}=Math
const clamp=n=>min(1,max(0,n))
const colors=list=>list.map(n=>new T.Color(n))
const clay=colors([0x755039,0x4a3826,0x936747,0x594730])
const sand=colors([0xc7a477,0x946b46,0xb49269])
const drops=colors([0x8db8b3,0xbddfdb,0xe8f6ed])
const dry=colors([0x9d7634,0xb58743,0x8d8834,0xdfac54])
const green=colors([0x547134,0x8e9e41,0x447737])
const [silt,loam,pollen]=colors([0xdab98f,0xb29b72,0xd1b875])
const grit=0, dust=1, spray=2, seed=3, leaf=4

// Reuse one quad per speck of grit, soft dust puff or droplet. Only the
// fastest drops stretch along their direction of travel in the camera.
function flecks(root,capacity) {
  const g=new T.InstancedBufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
  g.setIndex([0,1,2,1,3,2])
  const data=new T.InstancedInterleavedBuffer(new Float32Array(12*capacity),12)
  data.setUsage(T.DynamicDrawUsage)
  for (const [name,offset] of [['center',0],['ink',4],['drift',8]])
    g.setAttribute(name,new T.InterleavedBufferAttribute(data,4,offset))
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 center,ink,drift;
      varying vec4 shade;
      varying vec2 uvLocal;
      varying float type;
      void main(){
        vec4 p=modelViewMatrix*vec4(center.xyz,1.);
        vec2 projected=(mat3(modelViewMatrix)*drift.xyz).xy;
        float speed=length(projected);
        vec2 along=speed>.0001?projected/speed:vec2(0.,1.);
        vec2 across=vec2(along.y,-along.x);
        p.xy+=across*position.x*center.w+along*position.y*(center.w+speed);
        uvLocal=position.xy;
        type=drift.w;
        shade=ink;
        shade.a*=smoothstep(.4,1.4,-p.z);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 shade;
      varying vec2 uvLocal;
      varying float type;
      void main(){
        vec2 q=uvLocal;
        float r=length(q);
        vec3 color=shade.rgb;
        float alpha;
        if(type<.5){
          float corner=max(abs(q.x+.15*q.y),abs(q.y-.17*q.x));
          alpha=1.-smoothstep(.66,.83,max(corner,r*.84));
          color*=.86+.16*q.y;
        }else if(type<1.5){
          float drift=.058*sin(6.*q.x+3.*q.y)*sin(7.*q.y-3.*q.x);
          alpha=1.-smoothstep(.04,1.,r+drift);
        }else if(type<2.5){
          alpha=1.-smoothstep(.61,.98,r);
          color*=.69+.36*r+.16*q.y;
        }else{
          alpha=1.-smoothstep(.31,.98,r);
        }
        gl_FragColor=vec4(color,alpha*shade.a);
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(g,material)
  mesh.name='Silt, soil and spray'
  mesh.frustumCulled=false
  mesh.renderOrder=4
  root.add(mesh)
  return {buffer:data.array,finish(n){
    mesh.visible=n!==0
    g.instanceCount=n
    if (!n) return
    data.clearUpdateRanges()
    data.addUpdateRange(0,12*n)
    data.needsUpdate=true
  }}
}

function leaves(root,capacity) {
  // A folded blade rolls and flutters in three dimensions as it falls.
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([
    0,0,-1, -.38,.08,-.46, .43,.14,-.49, .05,.21,0,
    -.36,.2,.34, .35,.24,.41, -.08,.48,1
  ],3))
  g.setIndex([0,1,3,0,3,2,1,4,3,2,3,5,4,6,3,5,3,6])
  g.computeVertexNormals()
  const mesh=new T.InstancedMesh(g,new T.MeshLambertMaterial({side:T.DoubleSide}),capacity)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false
  mesh.name='Windblown leaves'
  root.add(mesh)
  return mesh
}

// Broken wavelets have a darker trough on their inside and a narrow
// reflection on the leading edge. The depth of the water clips each end.
function ripples(root,capacity,segments) {
  const g=new T.BufferGeometry()
  const data=new T.InterleavedBuffer(new Float32Array(capacity*(segments+1)*3*7),7)
  data.setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0))
  g.setAttribute('color',new T.InterleavedBufferAttribute(data,4,3))
  const triangles=[]
  for(let i=0;i<capacity;i++)for(let j=0;j<segments;j++)for(let k=0;k<2;k++){
    const u=(i*(segments+1)+j)*3+k
    triangles.push(u,u+1,u+3,u+1,u+4,u+3)
  }
  g.setIndex(triangles)
  const mesh=new T.Mesh(g,new T.MeshBasicMaterial({
    vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true
  }))
  mesh.frustumCulled=false
  mesh.name='Surface ripples'
  mesh.renderOrder=3
  root.add(mesh)
  return {buffer:data.array,finish(n){
    mesh.visible=n!==0
    g.setDrawRange(0,n*segments*12)
    if (!n) return
    data.clearUpdateRanges()
    data.addUpdateRange(0,n*(segments+1)*21)
    data.needsUpdate=true
  }}
}

export function createEffects(scene,ground) {
  const root=new T.Group()
  root.name='Shore effects'
  scene.add(root)
  const segments=22
  const particles=Array.from({length:112},()=>({live:false}))
  const waves=Array.from({length:16},()=>({live:false}))
  const pending=Array.from({length:16},()=>({}))
  const debris=flecks(root,particles.length)
  const litter=leaves(root,particles.length)
  const surface=ripples(root,waves.length,segments)
  const transform=new T.Object3D()
  let head=0,rim=0,queued=0,water=0,yaw=0,rng=17,airborne=false,side=1

  function rand(a=0,b=1){
    rng=(Math.imul(rng,1664525)+1013904223)>>>0
    return a+(b-a)*(rng/4294967296)
  }
  const pick=palette=>palette[Math.floor(rand()*palette.length)]
  function reset(){
    head=rim=queued=water=yaw=0
    airborne=false;side=1;rng=17
    for(const p of particles)p.live=false
    for(const w of waves)w.live=false
    debris.finish(0)
    surface.finish(0)
    litter.count=0
    root.visible=false
  }
  function burst(kind,p){
    if(!Number.isFinite(p?.[0])||!Number.isFinite(p?.[1]))return
    const event=pending[min(queued,pending.length-1)]
    event.kind=kind;event.x=p[0];event.z=p[1]
    queued=min(pending.length,queued+1)
  }
  function speck(type,color,x,y,z,angle,speed,rise,size,duration,delay=0){
    const p=particles[head]
    head=(head+1)%particles.length
    p.live=true
    p.type=type;p.color=color;p.age=-delay;p.life=duration
    p.x=x;p.y=y;p.z=z
    p.vx=sin(angle)*speed;p.vy=rise;p.vz=cos(angle)*speed
    p.size=size;p.phase=rand(0,2*PI)
    p.spin=rand(4,9)
    p.drag=type===leaf?1.73:type===dust||type===seed?2.7:.41
    p.weight=type===leaf?3.25:type===seed?.64:type===dust?.46:9.81
  }
  function ripple(x,z,angle,power,delay){
    const w=waves[rim]
    rim=(rim+1)%waves.length
    w.live=true;w.x=x;w.z=z
    w.age=-delay;w.life=rand(.63,.94)
    w.a=angle;w.span=rand(2.5,3.46);w.speed=power*rand(1.21,1.72)
  }
  function displace(x,z,direction,power){
    const terrain=ground(x,z)
    if(terrain<water+.007){
      ripple(x,z,direction,power,0)
      ripple(x,z,direction+rand(-.41,.41),power*.82,.098)
      for(let j=0;j<Math.ceil(11*power);j++){
        const a=direction+rand(-1.25,1.25)
        speck(spray,pick(drops),x,water+.018,z,a,rand(.41,2.25)*power,
          rand(.62,2.92)*power,rand(.012,.039),.83,rand(0,.055))
      }
      return
    }
    const beach=terrain<.75
    for(let j=0;j<Math.ceil(6*power);j++){
      const a=direction+rand(-.99,.99)
      speck(grit,pick(beach?sand:clay),x,terrain+.041,z,a,rand(.67,2.44)*power,
        rand(.8,2.14)*power,rand(.013,.035),.62,rand(0,.04))
    }
    // A damp bank kicks up clods but very little airborne dust.
    if(terrain>water+.14)for(let j=0;j<3;j++)
      speck(dust,beach?silt:loam,x,terrain+.046,z,direction+rand(-.92,.92),
        rand(.79,1.69)*power,rand(.28,.59)*power,rand(.16,.29)*power,rand(.43,.78),j*.023)
    if(!beach&&power>.79)
      speck(leaf,pick(dry),x,terrain+.055,z,direction+rand(-.8,.8),rand(.81,1.69),
        rand(1.14,1.64)*power,rand(.047,.087),1.03)
  }
  function feet(x,z,forward,sign,power,direction){
    const dx=sin(yaw),dz=cos(yaw)
    displace(x+dx*forward+dz*sign*.263,z+dz*forward-dx*sign*.263,direction,power)
  }
  function breeze(x,z,kind){
    const fruit=kind==='pickup',win=kind==='victory'
    const y=max(water,ground(x,z)),spread=fruit?.21:win?1.62:.93
    // The same onshore breeze carries the small seeds farther than leaves.
    for(let i=0;i<(fruit?9:win?22:14);i++){
      const blade=i%4===0
      const u=x+rand(-spread,spread),v=z+rand(-spread,spread)
      const base=max(ground(u,v),water,y)
      const height=fruit?rand(.49,.82):win?rand(.51,1.56):rand(.14,.58)
      speck(blade?leaf:seed,blade?pick(fruit?green:dry):pollen,u,base+height,v,
        fruit?rand(-PI,PI):rand(.66,1.87),rand(.45,1.31),rand(.13,.76),
        blade?rand(.044,.083):rand(.009,.021),win?1.63:1.06,rand(0,fruit?.14:win?.72:.44))
    }
  }
  function emit({kind,x,z}){
    if(kind==='splash'){
      // This event is also a fast dry stride. Alternate the contact foot.
      if(airborne)return
      side=-side
      feet(x,z,-.39,side,.67,yaw+PI-side*.72)
    }else if(kind==='bound'){
      for(const s of [-1,1])feet(x,z,-.46,s,1.04,yaw+PI-s*.49)
    }else if(kind==='hit'||kind==='hurt'||kind==='counter'){
      const direction=kind==='hit'?yaw:yaw+PI
      for(const s of [-1,1])feet(x,z,kind==='hit'?-.33:.38,s,
        kind==='counter'?1.1:.86,direction+s*.82)
    }else if(kind==='pickup'||kind==='victory'||kind==='evolve')breeze(x,z,kind)
  }

  function drawDebris(dt){
    const data=debris.buffer
    let k=0,n=0
    for(const p of particles){
      if(!p.live)continue
      p.age+=dt
      if(p.age<0)continue
      if(p.age>=p.life){p.live=false;continue}
      const t=p.age, f=t/p.life, angle=p.phase+p.spin*t
      const drift=(1-exp(-p.drag*t))/p.drag
      const loose=p.type===leaf||p.type===seed||p.type===dust
      // Integrate linear drag analytically for consistent arcs at low frame rates.
      const x=p.x+p.vx*drift+(loose?.55*(t-drift):0)
      const z=p.z+p.vz*drift+(loose?.18*(t-drift):0)
      const y=p.y+p.vy*drift-p.weight*(t-drift)/p.drag
      const groundY=max(water,ground(x,z))
      if(y<=groundY){p.live=false;continue}
      const fade=clamp((1-f)*3)*clamp((y-groundY)*14)
      if(p.type===leaf){
        transform.position.set(x,y,z)
        transform.rotation.set(.49*sin(angle),angle,.65*cos(angle*1.7))
        transform.scale.setScalar(p.size*fade)
        transform.updateMatrix()
        litter.setMatrixAt(n,transform.matrix)
        litter.setColorAt(n++,p.color)
        continue
      }
      const cloud=p.type===dust
      const size=cloud?p.size*(.42+1.32*f):p.size
      const opacity=cloud?.28*(1-f):p.type===spray?.71:p.type===seed?.62:.94
      const elongate=p.type===spray?.012:p.type===grit?.003:0
      data[k++]=x;data[k++]=y;data[k++]=z;data[k++]=size
      data[k++]=p.color.r;data[k++]=p.color.g;data[k++]=p.color.b;data[k++]=opacity*fade
      data[k++]=elongate*p.vx
      data[k++]=elongate*(p.vy-p.weight*t)
      data[k++]=elongate*p.vz
      data[k++]=p.type
    }
    litter.count=n
    if(n)litter.instanceMatrix.needsUpdate=litter.instanceColor.needsUpdate=true
    debris.finish(k/12)
    return n+k
  }
  function drawWater(dt){
    const data=surface.buffer
    let n=0,k=0
    for(const w of waves){
      if(!w.live)continue
      w.age+=dt
      if(w.age<0)continue
      if(w.age>=w.life){w.live=false;continue}
      const t=w.age/w.life,radius=.12+w.speed*t*(1.25-.25*t)
      for(let j=0;j<=segments;j++){
        const f=j/segments,a=w.a+w.span*(f-.5)
        const dx=sin(a),dz=cos(a)
        const r=radius*(1+.029*sin(a*7+w.x)+.014*sin(a*16+w.z))
        const depth=water-ground(w.x+r*dx,w.z+r*dz)
        const alpha=clamp(depth*8)*sin(f*PI)*(1-t)*(.72+.27*cos(a*5+t*3))
        const width=.042+.056*(1-t)
        for(let i=0;i<3;i++){
          const d=r+(i-1)*width
          data[k++]=w.x+dx*d;data[k++]=water+.021;data[k++]=w.z+dz*d
          data[k++]=i===1?.87:.034
          data[k++]=i===1?.97:.22
          data[k++]=i===1?.92:.26
          data[k++]=alpha*(i===1?.63:i===0?.19:0)
        }
      }
      n++
    }
    surface.finish(n)
    return n
  }
  function update(dt,s,boost=false){
    const delta=max(0,dt)
    yaw=s.heading||0
    water=3*(s.tide||0)
    for(let i=0;i<queued;i++)emit(pending[i])
    queued=0
    // Only the takeoff and landing disturb the ground during a leap.
    if(airborne&&!boost)
      for(const sign of [-1,1])feet(s.pos[0],s.pos[1],.48,sign,.92,yaw+sign*1.21)
    airborne=boost
    root.visible=drawDebris(delta)+drawWater(delta)>0
  }

  reset()
  return {burst,update,reset}
}
