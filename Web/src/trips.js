import * as THREE from 'three'

// Shared local primitives. Static pieces of a habitat are batched by geometry,
// while fins, crowns and wings live on independently animated joints.
const pi = Math.PI, tau = 2 * pi, { sin, cos, abs, min, max } = Math
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const up = v(0, 1, 0), forward = v(0, 0, 1)
const clamp = (x, lo = 0, hi = 1) => min(hi, max(lo, x))
const settle = (rate, dt) => 1 - Math.exp(-dt * rate)
const ease = u => clamp(u) ** 2 * (3 - 2 * clamp(u))
const turn = (a, b, u) => a + Math.atan2(sin(b - a), cos(b - a)) * u
const group = (p, at = v()) => {
  const g = new THREE.Group()
  g.position.copy(at)
  p.add(g)
  return g
}
function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}

function blade() {
  const points = [], ids = []
  for (let i = 0; i <= 9; i++) {
    const t = i / 9, w = .018 + sin(pi * t) ** .74
    for (let j = -1; j <= 1; j++) {
      points.push(j * w, t, .19 * abs(j) * w + .3 * t * t - sin(pi * t) * .13)
    }
    if (i < 9) for (let a = 0; a < 2; a++) {
      const k = 3 * i + a
      ids.push(k, k + 1, k + 3, k + 3, k + 1, k + 4)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  g.setIndex(ids)
  g.computeVertexNormals()
  return g
}

function painter() {
  const forms = {
    egg: new THREE.SphereGeometry(1, 12, 8),
    chip: new THREE.IcosahedronGeometry(1, 0),
    crown: new THREE.IcosahedronGeometry(1, 1),
    stem: new THREE.CylinderGeometry(1, 1, 1, 7),
    taper: new THREE.CylinderGeometry(.33, 1, 1, 7),
    spike: new THREE.CylinderGeometry(.015, 1, 1, 8),
    leaf: blade()
  }
  const lit = new THREE.MeshLambertMaterial({side: THREE.DoubleSide})
  const gleam = new THREE.MeshBasicMaterial({side: THREE.DoubleSide})
  return function batch(parent, bright = false) {
    const lists = {}
    function add(type, color, p, shape, rx = 0, ry = 0, rz = 0) {
      const q = rx?.isQuaternion ? rx : new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'))
      const size = typeof shape === 'number' ? v(shape, shape, shape) : shape
      const pair = [new THREE.Matrix4().compose(p, q, size), new THREE.Color(color)]
      ;(lists[type] ??= []).push(pair)
    }
    function rod(color, a, b, r, type = 'stem') {
      const d = b.clone().sub(a)
      if (d.lengthSq() < 1e-7) return
      add(type, color, a.clone().lerp(b, .5), v(r, d.length(), r),
        new THREE.Quaternion().setFromUnitVectors(up, d.normalize()))
    }
    function leaf(color, p, yaw, tilt, height, width) {
      add('leaf', color, p, v(width, height, width), tilt, yaw)
    }
    function flush() {
      for (const [type, list] of Object.entries(lists)) {
        if (!list.length) continue
        const m = new THREE.InstancedMesh(forms[type], bright ? gleam : lit, list.length)
        for (let i = 0; i < list.length; i++) {
          m.setMatrixAt(i, list[i][0])
          m.setColorAt(i, list[i][1])
        }
        parent.add(m)
        list.length = 0
      }
    }
    return {add, rod, leaf, flush}
  }
}

// Positioned in the voyage's own scene. Color stops are rendered inside a
// dome so the horizon still reads on narrow mobile screens.
function atmosphere(scene, camera, sky, haze, floor, start, range) {
  scene.background = new THREE.Color(haze)
  scene.fog = new THREE.Fog(haze, start, range)
  const geometry = new THREE.SphereGeometry(1, 28, 22)
  const colors = [], verts = geometry.getAttribute('position')
  const upper = new THREE.Color(sky), low = new THREE.Color(floor), mid = new THREE.Color(haze)
  for (let i = 0; i < verts.count; i++) {
    const y = verts.getY(i)
    const c = mid.clone().lerp(y > 0 ? upper : low, clamp(abs(y) * 1.62) ** .74)
    colors.push(c.r, c.g, c.b)
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  const dome = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    side: THREE.BackSide, vertexColors: true, fog: false, depthWrite: false
  }))
  dome.scale.setScalar(min(camera.far * .83, max(90, range * 1.4)))
  dome.renderOrder = -10
  scene.add(dome)
  return () => dome.position.copy(camera.position)
}

function face(hero, dt, action, rank, time, at, yaw, pitch = 0, lean = 0) {
  hero.update(dt, action, rank, time)
  hero.root.position.copy(at)
  hero.root.rotation.set(pitch, yaw, lean, 'YXZ')
}
function lens(cam) {
  const film = Math.tan((cam.fov || 54) * pi / 360)
  return clamp(.51 / film * max(1, 1.04 / cam.aspect), .88, 1.94)
}
// A tap acts immediately. A player already holding the shared action button
// can keep holding when Swim becomes Bloom or Lift becomes Free ray.
function interaction(seconds,elapsed=0) {
  function act(dt,input,ready){
    elapsed=ready && input.held ? elapsed+dt : 0
    if(!ready || (!input.tap && elapsed<seconds)) return false
    elapsed=0
    return true
  }
  act.elapsed=()=>elapsed
  return act
}

function returning(title,hint,done) {
  return {title,hint,progress:'Complete',action:'Done',returning:true,done}
}
function petals(b, p, size, colors, n, pitch) {
  for (let k = 0; k < n; k++) {
    b.leaf(colors[k % colors.length], p, tau * k / n, pitch + .14 * sin(k * 2.4), size, size * .27)
  }
}

function dust(scene, paint, center, bounds, count, color, seed) {
  const g = group(scene, center), b = paint(g, true), rand = random(seed)
  for (let i = 0; i < count; i++) {
    const p = v(rand() - .5, rand() - .5, rand() - .5).multiply(bounds)
    b.add('chip', color, p, .014 + rand() * .032)
  }
  b.flush()
  return t => {
    g.position.y = center.y + .74 * sin(t * .54)
    g.rotation.y = .043 * t
  }
}

// A small ring of seed light expands once at a successful landing.
function signal(scene, paint, color) {
  const g = group(scene), b = paint(g, true)
  for (let k = 0; k < 24; k++) {
    const a = k * tau / 24
    b.add('chip', k % 3 ? color : 0xfff9cf, v(sin(a), .17 * sin(5 * a), cos(a)),
      v(.035, .052, .035), 0, a)
  }
  b.flush()
  let age = 2, base=0
  g.visible = false
  return {
    elapsed(){return g.visible?age:null},
    start(p,elapsed=0) { age = 0; base=p.y; g.position.copy(p); g.visible = true; this.update(elapsed) },
    update(dt) {
      if (!g.visible) return
      age += dt
      g.scale.setScalar(.56 + ease(age / .8) * 1.85)
      g.position.y = base + age * 1.45
      g.rotation.y = age
      g.visible = age < .89
    }
  }
}

function gardenFloor(scene) {
  const geo = new THREE.PlaneGeometry(122, 122, 86, 86)
  const xyz = geo.getAttribute('position'), shades = []
  const sand = new THREE.Color(0xe1c291), bed = new THREE.Color(0x25858c)
  geo.rotateX(-pi / 2)
  for (let i = 0; i < xyz.count; i++) {
    const x = xyz.getX(i), z = xyz.getZ(i)
    const wave = sin(z * .93 + x * .32 + 1.1 * cos(.61 * x))
    const y = .7 * sin(.25 * x + sin(.4 * z)) + .3 * cos(z * .47) + .17 * wave
    xyz.setY(i, y)
    const c = bed.clone().lerp(sand, clamp(.57 - y * .42 + wave * .14))
    shades.push(c.r, c.g, c.b)
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3))
  geo.computeVertexNormals()
  const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({vertexColors:true}))
  ground.position.set(-7,-1,12)
  scene.add(ground)
}

function shoal(scene, paint, origin, count, phase) {
  const g = group(scene), school = paint(g), tails = group(g), fins = paint(tails)
  const rand = random(14031 + phase)

  for (let i=0; i<count; i++) {
    const p = v((i % 4 - 1.5) * .95, rand() * 1.45, (i / 4 | 0) * 1.42 + rand() * .51)
    const color = i%3 === 0 ? 0xff6750 : 0xffc13d
    school.add('egg',color,p,v(.085,.18,.31))
    school.add('egg',0x193546,p.clone().add(v(0,0,.11)),v(.091,.185,.058))
    school.add('egg',0xfff6ce,p.clone().add(v(0,0,-.11)),v(.086,.18,.035))
    for (const s of [-1,1]) {
      school.add('chip',0x001820,p.clone().add(v(.062*s,.04,.215)),.035)
      school.leaf(0x19a798,p.clone().add(v(.026*s,0,.015)),s*2.6,1.65,.18,.036)
      fins.add('chip',color,p.clone().add(v(0,s*.07,-.369)),v(.024,.061,.16),s*.62)
    }

  }
  school.flush()
  fins.flush()
  return t => {
    const a = phase + t*.35
    g.position.copy(origin).add(v(5.4*sin(a),.67*sin(2*a),4.4*cos(a)))
    g.rotation.y = Math.atan2(5.4*cos(a),-4.4*sin(a))
    g.rotation.z = .09*sin(a)
    tails.position.x = .061*sin(14*t+phase)
  }
}

function reefFlower(scene, paint, p, index) {
  const root = group(scene,p), stem = paint(root), bell = group(root), wings = paint(bell), glow = paint(bell,true)
  const petalsBySite = [[0xff4670,0xffab7e],[0xa16ddd,0xf0adff],[0xff8723,0xffd863],[0x19caa1,0x8fffe9]]
  stem.rod(0x146e69,v(0,-5.8,0),v(),.21,'taper')
  for (let j=0; j<13; j++) {
    stem.leaf(j%2 ? 0x3db999 : 0x168e85,v(0,-4.9+j*.33,0),j*2.4,1,.95+(12-j)*.057,.28)
  }
  petals(wings,v(),1.65,petalsBySite[index],12,1.16)
  petals(wings,v(0,.25,0),1.21,petalsBySite[index].slice().reverse(),9,.78)
  glow.add('egg',index===3 ? 0xc9ffff : 0xffed8a,v(0,.59,0),v(.34,.57,.34))
  for (let j=0; j<10; j++) {
    const a=j*tau/10
    const tip=v(.53*cos(a),.9+.12*sin(3*a),.53*sin(a))
    wings.rod(0xffb742,v(),tip,.033,'taper')
    glow.add('chip',0xfffac9,tip,.09)
  }
  stem.flush()
  wings.flush()
  glow.flush()
  return (t,growth,bloomed,active) => {
    const size = (bloomed ? 1 : active ? .85 : .63) + growth*.37
    bell.rotation.y = t*.27
    bell.scale.set(size,.95+.12*sin(2*t+index),size)
    bell.rotation.z=.11*sin(t+index)
    bell.position.y=.13*cos(t*1.84+index)
  }
}

const reefStart=v(0,3,2.65), spring=v(4,2.75,-1.6)
const gardens=[spring,v(4,3.4,19),v(-15,4.1,28),v(-25,2.7,8),spring]
function reef(scene, camera, hero, paint, saved) {
  const sky = atmosphere(scene,camera,0x80e8e2,0x176e8c,0x0a425f,7,40)
  gardenFloor(scene)
  const rand=random(321), wall=paint(scene), light=paint(scene,true)
  const route=gardens
  const flowers=route.slice(1).map((p,i)=>reefFlower(scene,paint,p,i))
  const names=['rain bells','ember fans','storm lilies','blue spring']
  const schools=[shoal(scene,paint,v(-1,3,9),12,0),shoal(scene,paint,v(-7,4,23),9,4),shoal(scene,paint,v(-21,2,10),9,9)]
  const drift=dust(scene,paint,v(-9,4,12),v(50,10,48),275,0x95ede5,4)
  const pulse=signal(scene,paint,0xfff3b5)

  // Scalloped limestone shelves line the swim lane without spanning it.
  for (let i=0; i<78; i++) {
    const a=tau*i/78, r=i%3===0 ? 6 : 23+rand()*5
    const p=v(-10+sin(a)*r,-1,14+cos(a)*r)
    const h=1+rand()*4
    wall.add('crown',i%2?0x397579:0x426076,p,v(1.6+rand(),h,1.7+rand()),.1,a,.1)
    for (let k=0; k<4; k++) {
      const q=p.clone().add(v(rand()*2-1,h*.79,rand()*2-1))
      wall.leaf(k%2 ? 0x2abaa0 : 0x55ad70,q,k*2.4,.23+rand()*.65,1+rand()*2,.28)
      wall.add('chip',0x7a60ae,q,v(.33,.8,.33),0,0,k*.21)
    }
    if(i%2) continue
    const base=p.clone().add(v(0,h*.8,0))
    const c=i%4 ? 0xff5d55:0xeb9834
    for(let j=-2;j<=2;j++){
      const b=base.clone().add(v(.34*j, .85+rand()*.44,rand()*.7-.35))
      wall.rod(c,base,b,.11,'taper')
      for(const s of [-1,1]){
        const end=b.clone().add(v(.29*s,.35+rand()*.3,.12))
        wall.rod(c,b,end,.06,'taper')
        light.add('chip',0xffc694,end,.063)
      }
    }
  }
  for(let i=0;i<40;i++){
    const a=tau*i/40, r=6+rand()*4
    const p=v(-10+sin(a)*r,rand()*.55-1.3,13+cos(a)*r)
    wall.add('egg',0xec715b,p,v(.55,.18,.58),.25,a,.1)
    wall.add('egg',0xffcc71,p.clone().add(v(.17,.16,0)),v(.47,.13,.42),.25,a,.2)
  }
  wall.flush()
  light.flush()
  const shaft=new THREE.MeshBasicMaterial({color:0x81ffef,transparent:true,opacity:.045,
    blending:THREE.AdditiveBlending,depthWrite:false})
  const ray=new THREE.CylinderGeometry(.46,1.85,18,10,1,true)
  for(let i=0; i<16; i++){
    const sun=new THREE.Mesh(ray,shaft)
    sun.position.set(8-rand()*38,7,rand()*34)
    sun.rotation.z=-.32
    scene.add(sun)
  }

  // Each leg has its own camera bearing. Swimming forward always takes the
  // animal toward the next bloom, with free steering to either side.
  const pos=saved?v().fromArray(saved.pos):reefStart.clone()
  const origin=saved?v().fromArray(saved.origin):pos.clone()
  const collect=interaction(.52,saved?.hold)
  const growth=saved?saved.growth.slice():[0,0,0,0]
  let {leg=0,t=0,bearing=Math.atan2(4,16.35),yaw=bearing,side=0,thrust=0,finish=0}=saved||{}
  if(saved?.pulse!=null)pulse.start(route[leg].clone().add(v(0,.45,0)),saved.pulse)
  return {
    snapshot:()=>({leg,t,bearing,yaw,side,thrust,finish,pos:pos.toArray(),origin:origin.toArray(),
      hold:collect.elapsed(),growth:growth.slice(),pulse:pulse.elapsed()}),
    step(dt,input,preview){
      t+=dt
      const goal=route[leg+1]
      const delta=goal ? goal.clone().sub(pos) : v()
      const dir=goal ? goal.clone().sub(origin).setY(0).normalize() : v(sin(bearing),0,cos(bearing))
      const normal=v(-dir.z,0,dir.x)
      const gap=delta.dot(dir)
      let near=goal && delta.length()<3.35
      if(input.tap && goal && !near) thrust=.72
      thrust=max(0,thrust-dt)
      const push=input.held || thrust>0
      const ahead=clamp(input.y+(push?1:0),-1,1)
      if(goal&&!preview){
        bearing=turn(bearing,Math.atan2(dir.x,dir.z),settle(3.7,dt))
        const width=clamp(gap*.35+.26,.6,3.5)
        side=clamp(side+input.x*6.3*dt,-width,width)
        if(abs(input.x)<.1) side*=Math.exp(-1.65*dt)
        const maxGap=goal.clone().sub(origin).setY(0).length()
        const remaining=clamp(gap-ahead*dt*(push?8.6:5.55),2.45,maxGap)
        const y=pos.y
        pos.copy(goal).addScaledVector(dir,-remaining).addScaledVector(normal,side)
        pos.y=y+(goal.y+.3*sin(t*1.37)-y)*settle(2,dt)
        yaw=turn(yaw,bearing-input.x*.42+(ahead<-.1 ? pi:0),settle(6,dt))
        near=pos.distanceTo(goal)<3.35
      }else if(!goal)finish=min(1.1,finish+dt)

      face(hero,dt,'swim',input.rank,t,pos,yaw,.06*sin(t*2.91),.18*input.x)
      const span=lens(camera)
      const view=v(sin(bearing),0,cos(bearing))
      camera.position.copy(pos).addScaledVector(view,-5.35*span)
      camera.position.y+=2.51*span
      const focus=pos.clone().addScaledVector(view,3.3)
      focus.y+=.94
      camera.lookAt(focus)
      sky()
      if(!preview&&collect(dt,input,near)){
        pulse.start(goal.clone().add(v(0,.45,0)))
        origin.copy(pos)
        leg++
        side=0
        thrust=0
      }
      flowers.forEach((update,i)=>{
        growth[i]+= (Number(i<leg)-growth[i])*settle(4,dt)
        update(t,growth[i],i<leg,i===leg)
      })
      schools.forEach(f=>f(t))
      drift(t)
      pulse.update(dt)
      const next=route[leg+1]
      if(!next) return returning('Undertow','Gardens restored • Returning to shore',finish>=1.1)
      const distance=pos.distanceTo(next)
      const close=distance<3.35
      const home=leg===3
      const action=home?'Return':'Bloom'
      return {
        title:'Undertow',
        hint:close ? (input.held?'Keep holding ':'Tap ')+action+(home?' to finish':' to wake the '+names[leg]) :
          'Hold Swim to reach the '+names[leg]+' • '+Math.ceil(distance)+' m',
        progress:home?'Final swim':leg+' / 3 gardens',action:close?action:'Swim',done:false
      }
    }
  }
}

// The windray has a flexible mantle, paired paddles, two eyes and a long
// jointed tail. On release it banks over the final updraft and joins the glide.
function rayFriend(scene,paint) {
  const g=group(scene), trunk=paint(g), lights=paint(g,true)
  trunk.add('egg',0x155874,v(),v(.91,.34,1.25))
  trunk.add('egg',0xc6fff2,v(0,-.12,.04),v(.9,.26,1.2))
  const fins=[]
  for(const s of [-1,1]){
    trunk.add('egg',0x0b2033,v(s*.54,.17,.84),v(.13,.125,.18))
    lights.add('chip',0xf3f9d2,v(s*.56,.26,.89),.062)
    trunk.rod(0x39aaa5,v(s*.29,0,.9),v(s*.57,.12,1.55),.14,'taper')
    const side=group(g,v(s*.46,.04,.1)), b=paint(side), glint=paint(side,true)
    for(let i=0;i<12;i++){
      const u=i/11,w=1.03-.91*u
      const base=v(s*1.97*u,-.12*u,-.22*u-.53*u*u)
      b.add('egg',i%3 ? 0x238f9d : 0x3dafa6,base,v(.27,.205-.13*u,w))
      if(i%2===0)glint.add('egg',0x9cffe3,base.clone().add(v(0,.18-.107*u,w*.31)),v(.081,.037,.104))
    }
    b.flush()
    glint.flush()
    fins.push({side,s})
  }
  trunk.flush()
  lights.flush()
  const tail=[]
  let joint=g
  const tube=new THREE.CylinderGeometry(.065,.09,.55,7)
  const mat=new THREE.MeshLambertMaterial({color:0x21859e})
  for(let j=0;j<6;j++){
    joint=group(joint,v(0,0,j?-.52:-1.06))
    const seg=new THREE.Mesh(tube,mat)
    seg.position.z=-.27
    seg.rotation.x=pi/2
    joint.add(seg)
    tail.push(joint)
  }
  const lamp=paint(joint,true)
  lamp.add('egg',0xffdc86,v(0,0,-.58),v(.15,.09,.33))
  lamp.flush()
  return (pos,t,free)=>{
    g.position.copy(pos)
    g.rotation.set(.1*sin(2*t),pi-ease(free*.75)*pi,.24*cos(t*1.3))
    for(const {side,s} of fins) side.rotation.z=s*.46*sin(3.28*t)
    tail.forEach((p,i)=>{
      p.rotation.y=.16*sin(t*3.3-i*.5)
      p.rotation.x=.087*cos(t*3-i*.4)
    })
  }
}

function islandSea(scene, paint) {
  const shore=paint(scene), rand=random(820)
  for(let i=0;i<108;i++) {
    const s=(i%2?1:-1), far=i>34
    const x=s*((far ? 32 : 17)+rand()*(far ? 29:7))
    const z=rand()*171-15
    const w=rand()*3.5+1.6
    const h=rand()*(far ? 25 : 16)+7
    shore.add('taper',i%2?0x88544d:0x825a55,v(x,h*.38,z),v(w*1.3,h*1.21,w*1.23))
    for(let k=0;k<5;k++){
      const tint=[0xa15f41,0xae7350,0xc08054,0xffbb77,0x57784b][k]
      shore.add('crown',tint,v(x,h*(.19+k*.192),z),v(w*(1.3-k*.13),h*.25,w*(1.4-k*.15)))
    }
    for(let j=0;j<6;j++){
      const a=j*2.39996
      shore.add('crown',j%2?0x529069:0xa6c463,v(x+w*.59*sin(a),h*1.14,z+w*.53*cos(a)),v(w*.47,w*.32,w*.48))
    }
  }
  for(let i=0;i<118;i++){
    const p=v(rand()*61-30,.16,rand()*151-16)
    shore.add('chip',0x99e9dd,p,v(1+rand()*3,.083,.35))
  }
  shore.flush()
  const ocean=new THREE.Mesh(new THREE.PlaneGeometry(270,280),new THREE.MeshPhongMaterial({
    color:0x148d97,shininess:74,specular:0xd1ffff
  }))
  ocean.rotation.x=-pi/2
  ocean.position.z=53
  scene.add(ocean)
  const clouds=group(scene)
  const silk=paint(clouds,true)
  for(let i=0; i<34;i++){
    const p=v(rand()*91-45,21+rand()*15,rand()*144)
    for(let j=0;j<5;j++)silk.add('crown',0xffefdc,p.clone().add(v(j*3,sin(pi*j/4)*1.2,0)),v(4.5,1.3+rand(),3))
  }
  silk.flush()
  return t=>{clouds.position.x=1.2*sin(t*.37)}
}

// Long-winged terns wheel in the rising air. Shared geometry keeps the entire
// flock to three draw calls while both wings can bank and flap independently.
function seabirds(scene,route){
  const ivory=0xfff2d9, ash=0xa6c6c6, ink=0x163747, honey=0xff9e37
  const data=[],tones=[]
  const color=new THREE.Color()
  function triangle(a,b,c,tint) {
    data.push(...a,...b,...c)
    color.setHex(tint)
    for(let i=0;i<3;i++)tones.push(color.r,color.g,color.b)
  }
  function oval(x,y,z,w,h,d,tint){
    const ring=[]
    for(let i=0;i<=8;i++){
      const a=i*tau/8
      ring.push([x+w*cos(a),y+h*sin(a),z])
      if(i===0)continue
      triangle(ring[i-1],ring[i],[x,y,z+d],tint)
      triangle(ring[i],ring[i-1],[x,y,z-d],tint)
    }
  }
  const birds=[],rand=random(883)
  route.forEach((p,i)=>{
    const count=i%2?4:5
    for(let j=0;j<count;j++)birds.push({
      p,phase:j*tau/count+i*.49,spin:(i%2?1:-1)*(.95+rand()*.25),
      span:.89+.29*rand(),radius:3.9+1.8*rand(),rise:rand()*1.8
    })
  })
  const plumage=new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true})
  function part(name){
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(data,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3))
    geometry.computeVertexNormals()
    data.length=tones.length=0
    const mesh=new THREE.InstancedMesh(geometry,plumage,birds.length)
    mesh.name=name
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    mesh.frustumCulled=false
    scene.add(mesh)
    return mesh
  }
  oval(0,0,0,.145,.147,.51,ivory)
  oval(0,.076,.324,.117,.122,.203,ivory)
  oval(0,.14,.337,.115,.076,.178,ink)
  oval(0,.083,.481,.06,.044,.221,honey)
  for(const s of [-1,1]){
    triangle([0,.019,-.205],[s*.088,.038,-.21],[s*.198,.09,-.84],ivory)
    triangle([0,.019,-.205],[s*.198,.09,-.84],[0,.037,-.49],ash)
  }
  const bodies=part('Windways terns')
  const wings=[-1,1].map(s=>{
    // Each section runs from the leading edge back to the primary feathers.
    const joints=[[.06,.02,.14,-.18],[.56,.19,.18,-.13],[.84,.149,.095,-.16],
      [1.08,.12,-.05,-.255],[1.31,.13,-.32,-.335]]
    for(let i=1;i<joints.length;i++){
      const [a,b,c,d]=joints[i-1],[e,f,g,h]=joints[i]
      const A=[s*a,b,c],B=[s*a,b-.055,d],C=[s*e,f,g],D=[s*e,f-.055,h]
      triangle(A,C,B,i<4?ivory:ink)
      triangle(B,C,D,i<3?ash:ink)
    }
    return part('Tern wing')
  })
  const pose=new THREE.Object3D(),hinge=new THREE.Matrix4()
  return (time,player,eye)=>{
    let index=0
    for(const {p,phase,spin,span,radius,rise} of birds){
      if(p.z<eye.z-7||p.z>eye.z+86)continue
      const a=time*spin+phase,r=radius+.43*sin(time*.76+phase)
      const x=p.x+cos(a)*r, z=p.z+sin(a)*r*.88
      // Birds rise out of the glider's way, keeping the approach open.
      const lift=ease((7-Math.hypot(x-player.x,z-player.z))/5)
      const y=p.y+.16+rise+.58*sin(a+phase)+lift*3
      const clear=ease((6-Math.hypot(x-eye.x,z-eye.z))/4)
      pose.position.set(x,y+max(0,eye.y+2.7-y)*clear,z)
      const yaw=Math.atan2(-sin(a)*spin,.88*cos(a)*spin)
      pose.rotation.set(-.11*cos(a+phase)-.14*lift,yaw,Math.sign(spin)*.38+.12*sin(a),'YXZ')
      pose.scale.setScalar(span)
      pose.updateMatrix()
      bodies.setMatrixAt(index,pose.matrix)
      const flap=sin(time*9.4+phase)*(.032+.27*ease((sin(a*1.63)-.4)/.6)+.13*lift)
      for(let side=0;side<2;side++){
        hinge.makeRotationZ((side?1:-1)*flap).premultiply(pose.matrix)
        wings[side].setMatrixAt(index,hinge)
      }
      index++
    }
    for(const part of [bodies,...wings]){
      part.count=index
      part.instanceMatrix.needsUpdate=true
    }
  }
}
const thermals=[v(0,12,18),v(-4,14,34),v(1,16,51),v(5,12,68),v(-2,14,85),v(-5,15,101)]
const rescue=v(-4,15,113)
function wind(scene,camera,hero,paint,saved) {
  const sky=atmosphere(scene,camera,0x2e9ac7,0xffd9ac,0x86c7ba,20,91)
  const ocean=islandSea(scene,paint)
  const route=thermals
  const flock=seabirds(scene,route)
  const ray=rayFriend(scene,paint)
  const glints=dust(scene,paint,v(0,12,55),v(28,8,112),215,0xfff6cb,132)
  const pos=saved?v().fromArray(saved.pos):v(0,12,0)
  const last=rescue
  const release=interaction(.62,saved?.hold)
  let {t=0,k=0,dx=0,lean=0,boost=0,free=0,waiting=0}=saved||{}
  return {
    snapshot:()=>({t,k,dx,lean,boost,free,waiting,pos:pos.toArray(),hold:release.elapsed()}),
    step(dt,input,preview) {
      t+=dt
      let goal=route[k] || last
      const gap=goal.z-pos.z
      if(route[k] && input.tap) boost=1.24
      boost=max(0,boost-dt)
      const lifting=boost>0 || input.held
      const aim=goal.x-pos.x
      // The glider can circle near a rising current. After a pause, holding
      // Lift with the stick centered rides the current back to the middle.
      const stalled=route[k] && gap<=3.91 && Math.hypot(aim,goal.y-pos.y)>=2.14
      if(!preview)waiting=stalled && abs(input.x)<.1 ? waiting+dt : 0
      const assist=waiting>.65 && lifting
      const velocity=!route[k] || assist ? clamp(aim*2,-5,5) : -input.x*6.4
      dx+=(velocity-dx)*settle(7,dt)
      if(!free&&!preview){
        pos.x=clamp(pos.x+dx*dt,-11,11)
        // The thermal pulls the glider gently toward its center.
        if(abs(input.x)<.08 && abs(aim)<1.65)pos.x+=aim*settle(2.35,dt)
        const height=goal.y+(lifting || !route[k] ? .12 : -3.26)+.28*sin(t*1.87)
        pos.y+=(height-pos.y)*settle(lifting?2.2:1.08,dt)
        const aligned=Math.hypot(goal.x-pos.x,goal.y-pos.y)<2.14
        const speed=5.5+clamp(input.y,-1,1)*2.3
        // The current holds the glider until it catches the rising air.
        const boundary=route[k] ? goal.z-(aligned ? 0 : 3.9) : goal.z-3.5
        pos.z+=max(0,min(dt*speed,boundary-pos.z))
        if(route[k] && pos.z>=goal.z-.002 && aligned) {
          k++
          waiting=0
          boost=max(boost,.52)
        }
        if(release(dt,input,!route[k] && last.z-pos.z<4.35)){
          free=.001
        }
      } else if(free) {
        const advance=min(dt,2.2-free)
        free+=advance
        pos.z+=advance*4.3
      }
      lean+=(dx*.066-lean)*settle(6,dt)
      face(hero,dt,'glide',input.rank,t,pos,dx*.039,.035*sin(t*3)+(boost>0||input.held?-.083:.08),-lean)
      ocean(t)
      glints(t)
      const at=last.clone()
      if(free){
        at.x+=3.5*sin(free*1.8)
        at.y+=1.75*sin(free*1.12)
        at.z+=free*4.32
      }else at.y+=.42*sin(t*2.3)
      ray(at,t,free)
      const arm=lens(camera)
      camera.position.set(pos.x*.76,pos.y+2.46*arm,pos.z-6.3*arm)
      goal=route[k] || last
      camera.lookAt(pos.x*.65+goal.x*.35,pos.y+.42,pos.z+6)
      sky()
      flock(t,pos,camera.position)
      if(free) return returning('Windways','Windray freed • Returning to shore',free>=2.2)
      if(!route[k]){
        const reach=last.z-pos.z<4.35
        return {title:'Windways',progress:'Rescue',action:reach?'Free ray':'Glide',done:false,
          hint:reach ? input.held?'Keep holding to free the windray':'Tap Free ray to finish' :
            'Glide toward the windray beyond the flock'}
      }
      const offset=goal.x-pos.x
      let hint
      if(waiting>.65) hint=input.held?'Keep holding Lift and let the wind carry you':'Stop steering and hold Lift to catch the updraft'
      else if(abs(offset)>1.51) hint='Steer '+(offset>0?'left':'right')+' toward the seabirds and hold Lift'
      else if(pos.y<goal.y-1) hint='Hold Lift to climb toward the circling seabirds'
      else if(pos.y>goal.y+1.62) hint='Glide down toward the lower flock'
      else hint='Follow the circling seabirds • hold Lift'
      return {title:'Windways',hint,progress:Math.ceil(last.z-pos.z)+' m to ray',action:'Lift',done:false}
    }
  }
}

function cloudBird(scene,paint,scale) {
  const g=group(scene), plumage=paint(g), head=group(g,v(0,.59,.2)), face=paint(head)
  g.scale.setScalar(scale)
  plumage.add('egg',0x197f96,v(0,.41,0),v(.29,.28,.43))
  plumage.add('egg',0xffcd63,v(0,.36,.14),v(.253,.254,.39))
  face.add('egg',0xff8f28,v(0,.1,0),v(.253,.25,.26))
  face.add('egg',0xfff2c7,v(0,.04,.12),v(.21,.17,.18))
  face.rod(0xff9a16,v(0,.098,.17),v(0,.042,.57),.145,'spike')
  for(let j=-2;j<=2;j++)face.leaf(j%2 ? 0xffc338 : 0xf5533d,v(j*.038,.25,0),pi+j*.43,.88,.42-j*j*.032,.084)
  const wings=[]
  for(const s of [-1,1]){
    const side=group(g,v(s*.21,.54,0)), b=paint(side)
    face.add('egg',0x01243c,v(s*.207,.14,.145),v(.052,.08,.07))
    face.add('chip',0xfffef8,v(s*.236,.173,.188),.021)
    plumage.rod(0xdd6923,v(s*.14,.026,0),v(s*.1,.31,0),.037)
    plumage.add('egg',0xf8822b,v(s*.14,.036,.069),v(.056,.037,.137))
    plumage.leaf(0x156579,v(s*.07,.49,-.17),pi+s*.22,1.8,1.14,.095)
    plumage.add('egg',0xffb642,v(s*.295,.239,-1.2),v(.065,.033,.08))
    b.add('egg',0x0ebba0,v(s*.32,0,0),v(.45,.11,.24))
    for(let j=0;j<7;j++){
      const p=v(s*(.14+j*.085),0,0)
      const end=v(s*(.29+j*.136),-.03,-.49+j*.06)
      b.rod(j%2?0x11345e:0x276597,p,end,.084,'spike')
      b.add('chip',0xb4fff2,p.clone().lerp(end,.54).add(v(0,.052,0)),.04)
    }
    b.flush()
    wings.push({s,side})
  }
  face.flush()
  plumage.flush()
  return (p,t,yaw,flying)=>{
    g.position.copy(p)
    g.rotation.y=yaw
    for(const {side,s} of wings){
      side.rotation.order='YXZ'
      side.rotation.y=s*(1-flying)*1.3
      side.rotation.z=s*(-.24+(flying*.87+.068)*sin(13*t))
    }
    head.rotation.y=sin(2.67*t)*.3
    head.rotation.x=sin(4.2*t)*.14
  }
}

function crownIsland(b,point,r,rand) {
  const below=n=>point.clone().add(v(0,-n,0))
  b.add('taper',0x774b38,below(12),v(.69*r,22.5,.69*r))
  b.add('stem',0x755039,below(.63),v(.96*r,1.07,.96*r))
  b.add('stem',0x6fa647,below(.1),v(r,.2,r))
  b.add('stem',0xb0c960,below(.04),v(r*.8,.092,r*.8))
  for(let i=0;i<18;i++){
    const a=i*tau/18, axis=v(sin(a),0,cos(a))
    const edge=point.clone().addScaledVector(axis,r*.93)
    const tuft=edge.clone().add(v(0,-.42,0))
    b.add('crown',i%3===0?0x529247:0x357c55,tuft,v(.81,.46,.85))
    b.rod(0x7c4834,below(3.4),tuft,.41,'taper')
    b.leaf(i%2 ? 0x248160 : 0x80ac4d,tuft,a,1.77,1.15,.42)
    if(i%3===0) {
      const tip=tuft.clone().add(v(.45,-2-rand()*3,.4))
      b.rod(0x48835d,tuft,tip,.068)
      for(let j=1;j<=5;j++) b.leaf(0x68af54,tuft.clone().lerp(tip,j/5),a+j*2.4,2.51,.48,.15)
    }
    if(i%3===1){
      b.add('egg',i%2 ? 0xff6c46:0xffca43,edge.clone().add(v(0,.16,0)),v(.124,.24,.122))
      petals(b,edge,.42,[0xff8361,0xffcf57],5,.98)
    }
  }
}

const seedRoutes={2:1,4:-1,5:1}
function clouds(scene,camera,hero,paint,saved) {
  const sky=atmosphere(scene,camera,0x3b94cb,0xffdba0,0xddac89,13,59)
  const rand=random(78045), trees=paint(scene), mist=paint(scene,true)
  const pads=[v(0,0,0),v(0,1,8),v(-1,1.95,16),v(1.2,2.36,24),v(1.35,3.55,32),v(-.6,4.18,40),v(.5,5.1,48)]
  const routes=seedRoutes
  const seeds={}
  for(let n=0;n<pads.length;n++){
    const p=pads[n]
    crownIsland(trees,p,n===6 ? 3.5:2.48,rand)
    if(!routes[n]) continue
    const q=p.clone().add(v(-routes[n]*6.33,.45,0))
    crownIsland(trees,q,2.19,rand)
    const sprout=group(scene,q), gold=paint(sprout,true), rinds=paint(sprout)
    rinds.add('egg',0xff9b17,v(),v(.39,.67,.39))
    rinds.rod(0x4f9148,v(0,-1.45,0),v(0,-.29,0),.116,'taper')
    petals(rinds,v(0,-1.29,0),.9,[0x458f40,0x91c847],7,.81)
    gold.add('chip',0xffe886,v(0,.24,-.25),v(.27,.35,.25))
    petals(rinds,v(0,-.45,0),.67,[0xff9d22,0xffcc49],8,1.18)
    petals(rinds,v(0,.5,0),.52,[0x46ae78,0xb8c740],5,.92)
    rinds.flush(); gold.flush()
    seeds[n]={q,sprout}
  }
  for(let i=0;i<106;i++){
    const p=v((i%2 ? 1:-1)*(12.5+rand()*29),-4+rand()*16,rand()*95-14)
    const r=1.4+rand()*3.9
    trees.add('taper',0x59423c,p.clone().add(v(0,-19,0)),v(r*.66,38,r*.65))
    for(let k=0;k<6;k++){
      const a=k*tau/6
      trees.add('crown',k%2?0x257a68:0x488d58,p.clone().add(v(r*sin(a)*.74,rand()*1.6,r*cos(a)*.74)),v(r*.85,.49*r,r*.85))
    }
    trees.add('crown',i%3?0x759e43:0xd19c42,p.clone().add(v(0,r*.46,0)),v(r,.7*r,r))
    mist.add('crown',i%2 ? 0xffdfb6:0xffedd1,v(rand()*60-30,-9-rand()*4,rand()*77-13),v(9,5,5))
  }
  const nest=pads[6].clone().add(v(-.89,0,1.48))
  for(let j=0;j<15;j++){
    const a=tau*j/15
    trees.add('egg',j%2?0xb67038:0x986339,nest.clone().add(v(.86*sin(a),.15,.86*cos(a))),v(.46,.16,.12),0,a,.14*sin(j))
  }
  trees.flush();mist.flush()
  const fern=cloudBird(scene,paint,1.22), adult=cloudBird(scene,paint,1.53)
  const pulse=signal(scene,paint,0xffdf69), drift=dust(scene,paint,v(0,4,23),v(28,16,56),210,0xffe887,17)
  const leap=interaction(.53,saved?.hold)
  let {t=0,step=0,age=0,flight=false,buffered=false,finish=0,look=0,steer=0}=saved||{}
  // Reconstruct a jump from the crowns at its endpoints and the flight time.
  // Seed identities matter: side crowns have a different takeoff position.
  const picked=saved?saved.picked.slice():[]
  for(const i of picked)seeds[i].sprout.visible=false
  const pos=(picked.includes(step)?seeds[step].q:pads[step]).clone()
  const from=pos.clone(),to=v()
  let chosen=flight&&routes[step+1]===steer
  if(flight)to.copy(chosen?seeds[step+1].q:pads[step+1])
  if(saved?.pulse!=null)pulse.start(finish?nest:pos,saved.pulse)
  return {
    snapshot:()=>({t,step,age,flight,buffered,finish,look,steer,picked:picked.slice(),
      hold:leap.elapsed(),pulse:pulse.elapsed()}),
    step(dt,input,preview) {
      t+=dt
      const n=step+1
      // Accept a slightly early jump during landing, but never turn a
      // buffered jump into a call to Fern.
      if(flight && n<6 && age>.77 && input.tap) buffered=true
      if(!flight && !finish && !preview){
        const act=leap(dt,input,true) || buffered
        buffered=false
        if(step===6){
          if(act) {finish=.001;pulse.start(nest)}
        }else{
          if(abs(input.x)>.33) steer=Math.sign(input.x)
          const gold=routes[n] && routes[n]===steer
          to.copy(gold ? seeds[n].q:pads[n])
          look=turn(look,Math.atan2(to.x-pos.x,to.z-pos.z),settle(7,dt))
          if(act){
            chosen=!!gold
            flight=true
            from.copy(pos)
            age=0
          }
        }
      }
      if(flight){
        age=min(1,age+dt)
        const u=age*.72+.28*ease(age)
        pos.lerpVectors(from,to,u)
        pos.y+=age*(1-age)*11.2
        look=turn(look,Math.atan2(to.x-from.x,to.z-from.z),settle(15,dt))
        if(age>=1) {
          step=n
          flight=false
          age=0
          pos.copy(to)
          if(chosen) { picked.push(n); seeds[n].sprout.visible=false }
          pulse.start(pos)
          steer=0
        }
      }
      if(finish)finish=min(2.34,finish+dt)
      for(const [i,{q,sprout}] of Object.entries(seeds)){
        sprout.position.y=q.y+1.32
        sprout.rotation.z=.052*sin(2.1*t+Number(i))
        sprout.rotation.y=.6*sin(1.84*t)
      }
      const call=ease(finish/1.51)
      const parentPos=nest.clone().add(v(-5+cos(t)*3,4+.86*sin(t*2),3+sin(t)*3))
      parentPos.lerp(nest.clone().add(v(-1.24,0,0)),call)
      fern(nest,t,turn(pi,-pi/2,call),.18+.14*sin(t*1.33))
      adult(parentPos,t,turn(t+pi,pi/2,call),1-call)
      face(hero,dt,flight?'jump':'idle',input.rank,t,pos,look,flight?-.23*sin(age*tau):0)
      const zoom=lens(camera)
      const baseY=flight? from.y+(to.y-from.y)*age : pos.y
      const frame=flight ? to : pads[min(step+1,6)]
      camera.position.set(pos.x*.96,baseY+4.65*zoom,pos.z-6.2*zoom)
      const crop=clamp(camera.aspect*.2,.09,.32)
      camera.lookAt(pos.x+(frame.x-pos.x)*crop,baseY+.65+(flight ? .85*sin(pi*age) : 0),pos.z+3)
      sky(); drift(t); pulse.update(dt)
      const found=picked.length
      if(finish) return {
        ...returning('Cloudroot','Fern is safe • Returning to shore',finish>=2.34),
        progress:'Home • '+found+' seeds',seeds:found
      }
      const dir=routes[step+1]
      let hint='Tap Jump for the next crown, or hold to chain jumps'
      if(flight)hint=chosen?'Landing on an amber seed':'Landing on crown '+n+' of 6'
      else if(step===6)hint=input.held?'Keep holding to call Fern':'Tap Call to reunite Fern with her parent'
      else if(dir)hint=steer===dir?'Amber route selected • tap Jump':'Tap Jump, or steer '+(dir>0?'right':'left')+' first for a seed'
      return {title:'Cloudroot',progress:(step===6?'Nest':step+' / 6')+' • '+found+' seeds',
        seeds:found,hint,action:step===6?'Call':'Jump',done:false}
    }
  }
}

const within=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b
const stage=(x,last)=>Number.isInteger(x)&&within(x,0,last)
const xyz=p=>Array.isArray(p)&&p.length===3&&[0,1,2].every(i=>within(p[i],-150,150))
const pulseValid=(age,active)=>age===null||(active&&within(age,0,.89))
function validReef(s){
  if(!stage(s.leg,4)||!xyz(s.pos)||!xyz(s.origin)||!within(s.pos[1],2,5)||
     !within(s.bearing,-100,100)||!within(s.yaw,-1e6,1e6)||!within(s.side,-3.5,3.5)||
     !within(s.thrust,0,.72)||s.hold>=.52||!within(s.finish,0,1.1)||
     !pulseValid(s.pulse,s.leg>0)||!Array.isArray(s.growth)||s.growth.length!==4||
     !Array.from(s.growth).every((g,i)=>within(g,0,i<s.leg?1:0)))return false
  const pos=v().fromArray(s.pos),origin=v().fromArray(s.origin)
  if(s.leg?origin.distanceTo(gardens[s.leg])>=3.35:!origin.equals(reefStart))return false
  if(s.leg===4)return pos.equals(origin)&&!s.hold
  const goal=gardens[s.leg+1],dir=goal.clone().sub(origin).setY(0)
  const length=dir.length()
  dir.normalize()
  const delta=pos.sub(origin)
  return !s.finish&&within(delta.dot(dir),-1e-6,length-2.45+1e-6)&&
    abs(delta.z*dir.x-delta.x*dir.z-s.side)<1e-6
}
function validWind(s){
  if(!stage(s.k,6)||!xyz(s.pos)||!within(s.pos[0],-11,11)||!within(s.pos[1],8,17)||
     !within(s.dx,-6.4,6.4)||!within(s.lean,-.43,.43)||!within(s.boost,0,1.24)||
     !within(s.waiting,0,s.t)||s.hold>=.62||!within(s.free,0,2.2))return false
  const z=s.pos[2],prev=s.k?thermals[s.k-1].z-.002:0
  if(s.k<6)return !s.free&&!s.hold&&within(z,prev,thermals[s.k].z)
  const start=z-max(0,s.free-.001)*4.3
  return within(start,prev,rescue.z-3.5+1e-6)&&(!s.free&&!s.hold||start>=rescue.z-4.35-1e-6)
}
function validCloud(s){
  if(!stage(s.step,6)||typeof s.flight!=='boolean'||typeof s.buffered!=='boolean'||
     ![-1,0,1].includes(s.steer)||!within(s.look,-pi,pi)||!within(s.finish,0,2.34)||
     !within(s.age,0,1)||s.hold>=.53||!pulseValid(s.pulse,s.step>0)||
     !Array.isArray(s.picked)||s.picked.length>3)return false
  if(s.flight?(s.step>=6||s.age>=1):s.age!==0)return false
  if(s.buffered&&(s.flight?s.age<=.77||s.step>=5:s.step===0||s.step===6))return false
  if(s.finish&&s.step!==6)return false
  return Array.from(s.picked).every((n,i)=>stage(n,s.step)&&Object.hasOwn(seedRoutes,n)&&(!i||s.picked[i-1]<n))
}

export function validTrip(id,s){
  if(!s||typeof s!=='object'||Array.isArray(s)||s.version!==1||s.id!==id||
     !within(s.t,0,1e9)||!within(s.hold,0,.62)||typeof s.held!=='boolean'||!within(s.x,-1,1))return false
  if(id==='reef')return validReef(s)
  if(id==='wind')return validWind(s)
  if(id==='cloud')return validCloud(s)
  return false
}

export function trip(id,scene,camera,hero,saved) {
  const makers={reef,wind,cloud:clouds}
  if(!Object.hasOwn(makers,id))throw new RangeError('Unknown expedition '+id)
  if(saved!=null&&!validTrip(id,saved))throw new RangeError('Invalid expedition snapshot')
  if(hero.root.parent!==scene) scene.add(hero.root)
  const run=makers[id](scene,camera,hero,painter(),saved)
  let {x=0,held=false}=saved||{}
  const finished=saved&&(id==='wind'?saved.free===2.2:saved.finish===(id==='reef'?1.1:2.34))
  // Keep a completed result stable across the controller's return to shore.
  let result
  return {
    snapshot:()=>({version:1,id,x,held,...run.snapshot()}),
    step(dt,input={}) {
      if(result?.done)return result
      // A paused redraw must not cancel a half-held action or consume a jump.
      if(finished||(!dt&&!input.tap)){
        result=run.step(0,{x,y:0,held,rank:input.rank},true)
      }else{
        x=clamp(input.x||0,-1,1)
        held=!!input.held
        result=run.step(dt,{y:0,...input,x,held},false)
      }
      return result
    }
  }
}


