import * as THREE from 'three'

const { PI, sin, cos, min, max, sqrt } = Math
const tau = 2 * PI
const v = (x=0, y=0, z=0) => new THREE.Vector3(x,y,z)
const up = v(0,1,0)
const at = (p,x,y,z) => v(p.x+x,p.y+y,p.z+z)
const radial = (p,r,a,h=0) => at(p,r*cos(a),h,r*sin(a))
const tint = (color,s=1) => new THREE.Color(color).multiplyScalar(s)

// Independent batches for geometry that grows, spins or disappears together.
class Shape {
  positions = []
  colors = []
  face(a,b,c,A,B=A,C=A) {
    this.positions.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
    for (const t of [A,B,C]) {
      const color = t.isColor ? t : tint(t)
      this.colors.push(color.r,color.g,color.b)
    }
  }
  join(a,b,closed=true) {
    for (let i=0; i<a.length-(closed ? 0 : 1); i++) {
      const j=(i+1)%a.length
      const [p,P]=a[i], [q,Q]=a[j], [r,R]=b[j], [s,S]=b[i]
      if (!p.equals(q)) this.face(p,s,q,P,S,Q)
      if (!r.equals(s)) this.face(q,s,r,Q,S,R)
    }
  }
  pole(p,q,r,s,base,tip=base,n=7,cap=false) {
    const axis=q.clone().sub(p).normalize()
    const u=v().crossVectors(axis.y**2>.96 ? v(0,0,1) : up,axis).normalize()
    const w=u.clone().cross(axis)
    const row=(center,radius,color) => Array.from({length:n},(_,i) => {
      const a=tau*i/n
      return [center.clone().addScaledVector(u,radius*cos(a)).addScaledVector(w,radius*sin(a)),
        tint(color,.89+.11*cos(i*2.4))]
    })
    const top=row(q,s,tip)
    this.join(row(p,r,base),top)
    if (cap) for (let i=0;i<n;i++) this.face(q,top[(i+1)%n][0],top[i][0],tip)
  }
  // Closed ring profiles make ribbed berries, lamp glass and flower hearts.
  bulb(p,profile,n=10,lobes=0) {
    let prev
    for (const [h,r,color] of profile) {
      const row=Array.from({length:n},(_,j) => {
        const a=tau*j/n, rib=lobes ? cos(a*lobes) : 0
        return [radial(p,r*(1+.07*rib),a,h),tint(color,.97+.09*rib)]
      })
      if (prev) this.join(prev,row)
      prev=row
    }
  }
  // Folded blades have a raised vein, darker margins and an arched tip.
  blade(p,a,length,height,width,bend,base,tip,twist=0,steps=5) {
    let prev
    for (let i=0;i<=steps;i++) {
      const t=i/steps, wave=i===steps ? 0 : sin(t*PI)
      const angle=a+twist*t, span=width*wave**.68
      const center=radial(p,length*t,angle,height*t+bend*wave)
      const color=tint(base).lerp(tint(tip),t*t*.46+t*.54)
      const edge=s=>radial(center,s*span,angle+PI/2,-span*(.36+s*twist))
      const row=[[edge(-1),tint(color,.66)],[center,tint(color,1.17)],[edge(1),tint(color,.82)]]
      if (prev) this.join(prev,row,false)
      prev=row
    }
  }
  geometry() {
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.positions,3))
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

// Stems, leaves and fruit share the same local coordinates. A spent shrub
// keeps the woody forks and the short pedicels that held its fruit.
function sunfruit() {
  const bush=new Shape(), fruit=new Shape()
  const base=v(0,-.085,0), fork=v(-.033,.225,.017), tip=v(.046,.558,-.014)
  bush.pole(base,fork,.054,.042,0x4a3926,0x785137,7)
  bush.pole(fork,tip,.043,.021,0x795134,0x738139,6)
  function shoot(origin,a,reach,h,i) {
    const end=radial(origin,reach,a,h)
    bush.pole(origin,end,.017,.006,0x43532b,0x87923f,5)
    for (let side=-1;side<=1;side+=2) {
      const joint=origin.clone().lerp(end,side<0?.58:.72)
      bush.blade(joint,a+side*.83,.225,.035+.052*sin(i),.071,.071,
        0x214b33,side>0 ? 0x85ab50 : 0x70a255,side*.17,4)
    }
    bush.blade(end,a,.183,.05+.083*cos(i*4),.063,.05,0x3f743a,0xb7c764,-.17,4)
  }
  // Lower, arching shoots spread laterally near the soil. The young
  // growth higher up has smaller, brighter blades.
  for (let i=0;i<8;i++) {
    const a=2.39996*i
    const foot=base.clone().lerp(fork,.58+.14*sin(a))
    if (i%2===0) {
      bush.pole(foot,radial(base,.124,a),.028,.023,0x5a3f26,0x795237,5)
      bush.blade(foot,a,.273,.075,.081,.069,0x17462c,0x72964a,.12,4)
    }
    shoot(fork,a,.31+.053*cos(3*a),.106+.09*sin(5*a),i)
  }
  for (let i=0;i<3;i++) {
    const a=i*tau/3+.18
    const joint=fork.clone().lerp(tip,.21+i*.24)
    const bend=radial(joint,.19,a+.14,.19)
    const crown=radial(bend,.116,a,.175)
    bush.pole(joint,bend,.028,.018,0x714834,0x687331,6)
    bush.pole(bend,crown,.019,.009,0x5a7229,0x818631,5)
    shoot(bend,a+1.24,.19,.095,i+5)
    bush.blade(crown,a+2.15,.212,.074,.069,.066,0x386230,0x9cbd4a,.2)
    bush.blade(crown,a-1.4,.161,.097,.053,.042,0x406b32,0xb8c963,-.27)

    // Three pendent berries per bunch, ripening from apricot to russet.
    for (let j=0;j<3;j++) {
      const angle=a+(j-1)*1.55
      const r=.092+.013*cos(i*2+j)
      const point=radial(crown,j===1?.219:.155,angle,-.044-.024*j-.019*cos(i+j))
      const center=at(point,0,-r*.95,0)
      bush.pole(crown,point,.009,.006,0x708329,0x748139,4)
      const ripe=(i+j)%3
      const low=[0xa7351b,0xa13b14,0xb04f15][ripe]
      const skin=[0xe95624,0xf57b16,0xff9624][ripe]
      const blush=[0xff9728,0xffb32e,0xffca53][ripe]
      fruit.bulb(center,[[-1.09*r,0,low],[-.67*r,.74*r,low],[-.18*r,r,skin],
        [.48*r,.94*r,blush],[.91*r,.58*r,blush],[.98*r,0,skin]],10,5)
      for (let k=0;k<4;k++) {
        const b=k*PI/2+angle
        fruit.face(radial(point,.022,b-.88,.005),radial(point,.022,b+.88,.005),
          radial(point,r*.69,b,-r*.12),0x4d6928,0x586831,0x80912c)
      }
    }
  }
  shoot(tip,2.31,.13,.264,14)
  shoot(tip,.56,.095,.206,15)
  return {bush,fruit}
}

function blossom(index) {
  const flower=new Shape()
  const [root,hue,light]=[
    [0x11437c,0x22e8d0,0xbbfff2],
    [0x9b2642,0xff8e23,0xffed95],
    [0x652287,0xff499c,0xffddf6]
  ][index]
  const lip=tint(hue,1.57)
  for (let j=0;j<11;j++) {
    const a=j*tau/11
    flower.blade(v(),a,1.05+.13*sin(3*a),.13+.12*cos(5*a),.29,.16,root,lip,.18,7)
    flower.blade(v(0,.036,0),a+.26,.78,.42+.16*sin(a*4),.204,.028,lip,light,-.12,6)
    flower.blade(v(0,.058,0),a,.48,.63+.078*cos(6*a),.139,-.029,root,lip,.092)
    const point=radial(v(),.32,a,.67+.085*sin(4*a))
    flower.pole(v(0,.15,0),point,.013,.019,0xe56625,0xffda49,4)
    flower.bulb(point,[[-.065,0,0xefa522],[0,.044,0xffcd2e],[.06,0,0xfffa85]],6)
  }
  flower.bulb(v(),[[.05,0,root],[.29,.27,lip],[.51,.19,0xff8d17],
    [.69,.143,tint(0xffbd23,2)],[.86,0,tint(0xfffdad,2)]],12,6)
  return flower
}

// One side of a moth. A second instance mirrors the wingbeat round the thorax.
function moth() {
  const wing=new Shape(), p=v()
  const body=v(0,0,.097), tip=v(.222,.035,.159), tail=v(.149,.02,-.129)
  const shoulder=v(.137,.036,.189), edge=v(.176,.027,.003), eye=v(.152,.03,.091)
  wing.face(p,body,shoulder,0xe66935,0xffb643,0xfffaac)
  wing.face(p,shoulder,edge,0xff8135,0xffffca,0xffed85)
  wing.face(shoulder,tip,edge,0xfcfff0,0x56ffe5,0xfff3a2)
  wing.face(p,edge,tail,0xe6815c,0xfff3a2,0x42ffea)
  wing.face(p,tail,v(.043,0,-.087),0xffdd68,0x68ffff,0xfff2a0)
  wing.face(at(eye,.027,.005,0),at(eye,-.024,.005,.03),at(eye,-.01,.005,-.037),0x375080)
  wing.pole(v(.007,0,-.074),body,.011,.016,0x663849,0xffac4c,4)
  wing.pole(body,v(.041,.044,.154),.004,.001,0xffdc84,0xffffff,3)
  return wing
}

function reeds() {
  const bundle=new Shape(), origin=v()
  for (let j=0;j<13;j++) {
    const a=j*2.39996, r=.166*sqrt(j/12)
    const foot=radial(origin,r*1.17,a,-.13)
    const mid=radial(origin,r,a,.76)
    const end=radial(origin,r*2.16+.04,a,1.38+.32*sin(a*3+.2))
    bundle.pole(foot,mid,.062,.054,0x8f5821,0xffcc56,6)
    bundle.pole(mid,end,.054,.033,0xc18237,0xffe592,6,true)
    bundle.blade(mid,a,r*2.6+.18,.37,.061,.13,0x85842f,0xf9d770,.26)
    if (j%3===0) bundle.bulb(end,[[-.13,.044,0xb04622],[.045,.065,0xfa9431],[.19,0,0xffeb81]],6)
  }
  for (const h of [.26,.77]) {
    bundle.pole(v(0,h-.08,0),v(0,h+.08,0),.259,.25,0x11465c,0x39c7c2,12)
    for (const d of [-.065,.06])
      bundle.pole(v(0,h+d-.012,0),v(0,h+d+.015,0),.263,.263,0xefc65d,0xffebac,12)
  }
  return bundle
}

// A lighthouse and a tide mill. The four piles under each platform touch
// the actual hillside, while the two decks share a level horizon.
function lookout(ground,x,z,deckY,mill) {
  const frame=new Shape(), moving=new Shape(), origin=v()
  const deck=v(0,deckY,0)
  const paint=mill ? 0x11788c : 0xac3e30, trim=mill ? 0x62efd1 : 0xffaf4b
  const beam=0x693823, pine=0xb97139, straw=0xf3bd61
  const pillar=(i,t) => radial(origin,1.52-.44*t,i*PI/2+PI/4,deckY*t)
  const pole=(p,q,r,color=beam,s=r)=>frame.pole(p,q,r,s,color,pine,6,true)
  for (let i=0;i<4;i++) {
    const a=i*PI/2+PI/4, foot=pillar(i,0)
    foot.y=ground(x+foot.x,z+foot.z)-ground(x,z)-.18
    pole(foot,pillar(i,1),.19,beam,.124)
    frame.pole(foot,at(foot,0,.56,0),.265,.239,0x40383a,0x956349,8,true)
    for (let k=0;k<2;k++) {
      const lo=.21+k*.39, hi=lo+.34
      pole(pillar(i,lo),pillar(i+1,hi),.073)
      pole(pillar(i,hi),pillar(i+1,lo),.073)
      pole(pillar(i,lo),pillar(i+1,lo),.091)
      const knot=pillar(i,lo)
      frame.pole(at(knot,0,-.071,0),at(knot,0,.074,0),.219,.21,paint,trim,7)
    }
    pole(pillar(i,.68),radial(deck,1.69,a,-.12),.096)
  }
  // Ladder, deck and perimeter railing.
  for (const s of [-1,1]) pole(v(s*.32,.12,-1.18),at(deck,s*.32,.53,-1.31),.05)
  for (let y=.25;y<deckY;y+=.38) {
    const edge=-1.18-.13*y/deckY
    pole(v(-.36,y,edge),v(.36,y,edge),.044,pine)
  }
  frame.pole(at(deck,0,-.46,0),at(deck,0,-.15,0),1.24,1.79,beam,pine,12)
  frame.pole(at(deck,0,-.16,0),deck,1.82,1.82,paint,straw,12,true)
  for (let j=0;j<12;j++) {
    const a=tau*j/12, b=tau*(j+1)/12, post=radial(deck,1.68,a)
    pole(post,at(post,0,.78,0),.051)
    pole(at(post,0,.69,0),radial(deck,1.68,b,.69),.05,pine)
    if (j===8 || j===9) continue
    frame.face(radial(deck,1.83,a,-.13),radial(deck,1.83,b,-.13),
      radial(deck,1.93,(a+b)*.5,-.73),paint,paint,trim)
  }
  let hub
  if (mill) {
    frame.pole(deck,at(deck,0,1.94,0),1.11,.83,beam,pine,10,true)
    frame.pole(at(deck,0,1.81,0),at(deck,0,2.97,0),1.45,.18,paint,trim,10,true)
    pole(at(deck,0,2.22,0),at(deck,0,3.44,0),.092)
    // Keep the full blade sweep outside the railing and pennants below it.
    hub=at(deck,0,1.51,-2.18)
    frame.pole(at(deck,0,1.51,0),hub,.18,.19,beam,straw,8,true)
    for (const side of [-1,1])
      pole(at(deck,side*.65,.12,-1.11),at(hub,0,-.04,.34),.074)
    const point=(r,a,d=0)=>v(r*cos(a),r*sin(a),d)
    for (let j=0;j<5;j++) {
      const a=tau*j/5
      moving.pole(origin,point(2.12,a),.071,.035,beam,straw,6,true)
      const p=point(.46,a), q=point(2.05,a), r=point(1.93,a+.38,.11), s=point(.75,a+.23,.08)
      moving.face(p,q,s,paint,trim,0x156590)
      moving.face(s,q,r,0x156590,trim,0xffecb3)
      moving.face(q,point(2.18,a+.18,.042),r,0xffd564)
    }
    moving.pole(v(0,0,-.21),v(0,0,.18),.231,.28,straw,paint,10,true)
    moving.pole(v(0,0,-.248),v(0,0,-.20),.167,.188,trim,straw,10,true)
  } else {
    frame.pole(deck,at(deck,0,.54,0),1.1,.75,beam,straw,10,true)
    for (let i=0;i<6;i++) {
      const p=radial(deck,1.08,tau*i/6)
      pole(p,at(p,0,2.64,0),.09,beam,.064)
    }
    hub=at(deck,0,1.43,0)
    moving.bulb(origin,[[-.89,0,paint],[-.56,.54,0xf37418],[.21,.68,0xffd23d],
      [.65,.31,0xfff297],[.89,0,0xffffff]],12,6)
    for (let i=0;i<6;i++) {
      const a=tau*i/6
      moving.pole(radial(origin,.59,a,-.49),radial(origin,.72,a,.26),.026,.022,straw,0xfffbdf,5)
    }
    for (let k=0;k<2;k++) {
      const roof=at(deck,0,2.34+k*.71,0)
      frame.pole(at(roof,0,-.09,0),roof,1.83-.5*k,1.94-.5*k,beam,straw,12)
      frame.pole(roof,at(roof,0,.99,0),1.94-.5*k,.63-.49*k,paint,trim,12,true)
    }
    const mast=at(deck,0,5.32,0)
    pole(at(deck,0,3.73,0),mast,.072)
    frame.face(mast,at(mast,-1.46,-.41,.27),at(mast,0,-.89,0),straw,0x27c6b5,0x166680)
  }
  return {frame,moving,hub}
}

export function groves(scene,ground) {
  const fruit=[
    [0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],
    [-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],
    [0,-29],[4,32],[-1.2,26.5]
  ]
  const blooms=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]]
  const bundles=[[-10,21],[12,27]]
  const group=new THREE.Group()
  group.name='Sunfruit and lantern groves'
  scene.add(group)
  const lit=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
  const luminous=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})
  const position=(x,z,h=0)=>v(x,ground(x,z)+h,z)
  const tmp=new THREE.Object3D()
  function mount(shape,name,material=lit,count=0) {
    const geometry=shape.geometry()
    const item=count ? new THREE.InstancedMesh(geometry,material,count) : new THREE.Mesh(geometry,material)
    item.name=name
    if (count) {
      item.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      item.frustumCulled=false
    }
    item.receiveShadow=material===lit
    group.add(item)
    return item
  }
  function stamp(mesh,index,x,y,z,pitch,yaw,roll,sx,sy=sx,sz=sx) {
    tmp.position.set(x,y,z)
    tmp.rotation.set(pitch,yaw,roll,'YXZ')
    tmp.scale.set(sx,sy,sz)
    tmp.updateMatrix()
    mesh.setMatrixAt(index,tmp.matrix)
  }
  const plants=new Shape(), shadowPoints=[], shadowTone=[]
  function shade(x,z,r) {
    const mark=(x,z,alpha)=>{
      shadowPoints.push(x,ground(x,z)+.034,z)
      shadowTone.push(.012,.029,.015,alpha)
    }
    for (let j=0;j<12;j++) {
      mark(x,z,.57)
      for (const a of [j*tau/12,(j+1)*tau/12]) mark(x+r*cos(a),z+r*.94*sin(a),0)
    }
  }
  function foliage(x,z,phase,scale) {
    const base=position(x,z,.035)
    for (let j=0;j<12;j++) {
      const a=phase+j*2.39996, inner=j>=7
      const radius=(inner ? .32 : .61)*scale*(1+.22*sin(a*5))
      const height=(inner ? .39 : .145)*scale+.065*sin(a*3)
      // Follow the bank on the uphill side so the tips emerge above the soil.
      const h=max(height,ground(x+radius*cos(a),z+radius*sin(a))-base.y+.09)
      plants.blade(base,a,radius,h,(inner ? .096 : .142)*scale,.143*scale,
        inner ? 0x145435 : 0x0e3e34,inner ? 0xbad950 : j%2 ? 0x46b067 : 0x9ac437,.12*cos(a),4)
    }
    shade(x,z,.75*scale)
  }
  const plant=sunfruit()
  const shrubs=mount(plant.bush,'Sunfruit shrubs',lit,fruit.length)
  const berries=mount(plant.fruit,'Ripe sunfruit',lit,fruit.length)
  // Bend all parts at the same root in the breeze. Side shoots flutter
  // independently, with much less motion near the woody base.
  const stemTime={value:0}
  const branchMaterial=lit.clone()
  branchMaterial.onBeforeCompile=shader=>{
    shader.uniforms.stemTime=stemTime
    shader.vertexShader='uniform float stemTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float t=stemTime*1.48+dot(origin.xz,vec2(.38,.27));
      float breeze=sin(t)+.35*sin(1.92*t+origin.x);
      float lift=max(0.,position.y);
      transformed.x+=.034*lift*lift*breeze;
      transformed.z+=.012*lift*breeze;
      transformed.y+=.035*lift*length(position.xz)*sin(3.13*t+position.x*6.+position.z*4.);
    `)
  }
  shrubs.material=berries.material=branchMaterial
  const stems=fruit.map(([x,z],i)=>{
    const size=1.07+.078*sin(i*2.74+1)
    const point=position(x,z)
    shade(x,z,.77*size)
    return {point,size,yaw:i*2.39996,spent:false,flex:0}
  })
  const flowers=blooms.map(([x,z,s],i)=>{
    foliage(x,z,i,1.92*s)
    const root=position(x,z,-.12), waist=at(root,-.12*s,.79*s,.085*s)
    const top=at(root,0,1.78*s,0)
    plants.pole(root,waist,.128*s,.083*s,0x1d5434,0x67a345)
    plants.pole(waist,at(top,0,.095,0),.087*s,.13*s,0x67a345,0x82b746)
    for (let j=0;j<6;j++)
      plants.blade(waist,j*tau/6,.89*s,.49*s,.162*s,.14*s,0x135c3f,0x7dc97a,.25)
    const petals=mount(blossom(i),'Star blossom '+(i+1))
    petals.position.copy(top)
    return {petals,top,s,open:0}
  })
  mount(plants,'Star blossom foliage')
  // Keep contact shadows for movable objects in the same island batch.
  // Only their alpha needs changing when the player builds or gathers reeds.
  const shadowRanges=[]
  function optionalShade(x,z,r,active) {
    const start=shadowTone.length
    shade(x,z,r)
    shadowRanges.push({start,end:shadowTone.length,active,shown:true})
  }
  bundles.forEach(([x,z],i)=>optionalShade(x,z,.84,state=>(state.wood ?? 0)===i))
  for (let i=0;i<2;i++) {
    const x=i ? 3.1 : -3.1
    optionalShade(x,38,2.62,state=>state.towers>i)
    for (let j=0;j<4;j++) {
      const a=j*PI/2+PI/4
      optionalShade(x+1.52*cos(a),38+1.52*sin(a),.74,state=>state.towers>i)
    }
  }
  const shadows=new THREE.BufferGeometry()
  shadows.setAttribute('position',new THREE.Float32BufferAttribute(shadowPoints,3))
  shadows.setAttribute('color',new THREE.Float32BufferAttribute(shadowTone,4))
  const contacts=new THREE.Mesh(shadows,new THREE.MeshBasicMaterial({
    transparent:true,depthWrite:false,vertexColors:true,side:THREE.DoubleSide,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
  }))
  contacts.name='Plant contact shadows'
  group.add(contacts)

  const swarm=mount(moth(),'Lantern moths',luminous,30)
  const fleck=new Shape()
  fleck.bulb(v(),[[-1,0,0xb2854b],[0,.74,0xe6bc75],[1,0,0xeeddb1]],5)
  const pollen=mount(fleck,'Golden pollen',lit,3*12)
  const sheaf=mount(reeds(),'Gathering bundle')
  const towers=[-3.1,3.1].map((x,i)=>{
    const z=38, base=position(x,z)
    const parts=lookout(ground,x,z,6.81-base.y,!!i)
    const tower=mount(parts.frame,i ? 'Tide mill' : 'Lantern tower')
    tower.position.copy(base)
    tower.castShadow=true
    const rotor=mount(parts.moving,i ? 'Woven rotor' : 'Lantern',i ? lit : luminous)
    tower.add(rotor)
    rotor.position.copy(parts.hub)
    return {tower,rotor,height:0}
  })

  let lastTime
  function update(time,state={}) {
    const dt=lastTime===undefined ? Infinity : max(0,min(.15,time-lastTime))
    lastTime=time
    const tide=3*(state.tide || 0)
    let seeds=0, ripe=0, wings=0
    for (let i=0;i<stems.length;i++) {
      const stem=stems[i], {point:p,size,yaw}=stem
      const spent=!!state.eaten?.includes(i)
      if (spent&&!stem.spent) stem.flex=1
      stem.spent=spent
      stem.flex*=Math.exp(-5.8*dt)
      const recoil=stem.flex*.078*sin((1-stem.flex)*10)
      stamp(shrubs,i,p.x,p.y,p.z,recoil,yaw,-recoil*.57,size)
      if (!spent) stamp(berries,ripe++,p.x,p.y,p.z,recoil,yaw,-recoil*.57,size)
    }
    stemTime.value=time
    shrubs.instanceMatrix.needsUpdate=true
    for (let i=0;i<flowers.length;i++) {
      const flower=flowers[i], {petals,top,s}=flower
      const active=state.star>i
      flower.open+=(Number(active)-flower.open)*(1-Math.exp(-dt*3.2))
      const open=flower.open, width=s*(.98+.33*open+.021*sin(2*time+i))
      petals.scale.set(width,s*(1.31-.19*open),width)
      petals.rotation.set(.19+.07*sin(time*1.33+i),i*1.13+.32*open,.063*cos(time*1.51+i))
      for (let k=0;k<5;k++) {
        const phase=k*2.4+i*.85, a=time*(.73+.054*k)+phase
        const r=s*(1.13+.34*open+.28*sin(2.43*a))
        const x=top.x+cos(a)*r, z=top.z+sin(a)*r
        const y=max(tide,top.y)+s*(1.14+.22*sin(a*4.7)+.14*k)+.052*sin(13*a)
        const flap=.17+.93*sin(time*(24+1.2*k)+phase)
        const size=.72+.12*sin(phase)+.18*open
        for (let side=-1;side<=1;side+=2)
          stamp(swarm,wings++,x,y,z,.14*cos(3*a),-a,side*flap,size*side,size,size)
      }
      if (open>.003) for (let k=0;k<12;k++) {
        const t=(time*.31+k*.412)%1, a=time*.84+k*2.4
        const r=s*(.23+.28*t)
        stamp(pollen,seeds++,top.x+r*cos(a)+1.76*t,top.y+s*(.72+.63*t+.19*sin(a*2)),
          top.z+r*sin(a)+.61*t,a,time,0,.026*open*sin(PI*t))
      }
    }
    const target=bundles[state.wood ?? 0]
    sheaf.visible=!!target
    if (target) {
      const [x,z]=target, y=ground(x,z)
      sheaf.position.set(x,y,z)
      sheaf.rotation.set(.037*cos(2*time),.31,.079+.035*sin(2.1*time))
    }
    for (let i=0;i<2;i++) {
      const site=towers[i], {tower,rotor}=site
      const built=state.towers>i
      site.height=built ? min(1,site.height+dt*1.2) : 0
      const h=site.height
      tower.visible=built
      tower.scale.y=max(.001,h*h*(3-2*h))
      if (i) rotor.rotation.z=time*.61
      else {
        rotor.rotation.y=time*.57
        rotor.scale.setScalar(1+.049*sin(time*3.77)+.018*sin(time*7.31))
      }
    }
    const contactColor=shadows.attributes.color
    for (const range of shadowRanges) {
      const shown=range.active(state)
      if (range.shown===shown) continue
      range.shown=shown
      for (let i=range.start+3;i<range.end;i+=4) contactColor.array[i]=shown ? shadowTone[i] : 0
      contactColor.needsUpdate=true
    }
    berries.count=ripe
    swarm.count=wings
    pollen.count=seeds
    berries.instanceMatrix.needsUpdate=swarm.instanceMatrix.needsUpdate=pollen.instanceMatrix.needsUpdate=true
  }
  update(0)
  lastTime=undefined
  return {update,fruit,group}
}
