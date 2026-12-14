import * as T from 'three'

const {PI,sin,cos,max,min}=Math
const tau=PI*2
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const above=(p,x,y,z)=>v(p.x+x,p.y+y,p.z+z)
const tint=(c,k=1)=>new T.Color(c).multiplyScalar(k)
const up=v(0,1,0)

// Each moving part gets one batch. The extra vertex weight singles out
// free leaf tips so the breeze can ruffle them without moving their stems.
class Bough {
  points=[]
  colors=[]
  tips=[]
  face(...verts){
    for(const [p,c,w=0] of verts){
      this.points.push(p.x,p.y,p.z)
      this.colors.push(c.r,c.g,c.b)
      this.tips.push(w)
    }
  }
  bridge(a,b){
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length
      if(!a[i][0].equals(a[j][0]))this.face(a[i],b[i],a[j])
      if(!b[i][0].equals(b[j][0]))this.face(a[j],b[i],b[j])
    }
  }
  // Continuous tapered branches. Transport the bark grain through each bend.
  branch(path,n=6){
    let last,side=v(1,0,0)
    path.forEach(([p,r,tone],i)=>{
      const tangent=path[min(i+1,path.length-1)][0].clone().sub(path[max(0,i-1)][0]).normalize()
      if(Math.abs(side.dot(tangent))>.97)side=up.clone()
      const across=side.clone().cross(tangent).normalize()
      side=tangent.clone().cross(across)
      const ring=Array.from({length:n},(_,j)=>{
        const a=tau*j/n, d=r*(1+.075*sin(8*j))
        return [p.clone().addScaledVector(side,d*cos(a)).addScaledVector(across,d*sin(a)),
          tint(tone,.9+.18*sin(j*4))]
      })
      if(last)this.bridge(last,ring)
      last=ring
    })
  }
  blade(p,angle,length,dy,width,bow,base,tip){
    const dx=cos(angle),dz=sin(angle)
    let prev
    for(let i=0;i<=4;i++){
      const t=i/4,s=i===4?0:sin(PI*t),r=width*s
      const mid=above(p,dx*t*length,dy*t+bow*s,dz*t*length)
      const color=tint(base).lerp(tint(tip),t)
      const edge=k=>[above(mid,k*r*dz,-.52*r,-k*r*dx),tint(color,k===1?.91:.72),t]
      const row=[edge(-1),[mid,tint(color,1.14),t],edge(1)]
      if(prev)for(let j=0;j<2;j++){
        if(i>1)this.face(prev[j],row[j],prev[j+1])
        if(i<4)this.face(prev[j+1],row[j],row[j+1])
      }
      prev=row
    }
  }
  geometry(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.points,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    g.setAttribute('flutter',new T.Float32BufferAttribute(this.tips,1))
    g.computeVertexNormals()
    return g
  }
}

// Six fleshy valves with pale raised seams, a tucked blossom remnant,
// a collar of recurved sepals and a short stem up to the break point.
function seedpod(){
  const pod=new Bough()
  let prev
  for(const [h,r,tone] of [[-.5,0,0x8a3214],[-.42,.26,0xcd4712],[-.26,.43,0xef680b],
    [.025,.49,0xffa817],[.245,.4,0xffcf3c],[.42,.21,0xffac12],[.46,0,0xc46312]]){
    const row=Array.from({length:30},(_,j)=>{
      const a=tau*j/30+.13*h, rib=cos(6*a),d=r*(1+.09*rib)
      const color=tint(tone,.98+.06*rib)
      if(j%5===0)color.lerp(tint(0xffed89),.65)
      return [v(d*cos(a),h,d*sin(a)),color]
    })
    if(prev)pod.bridge(prev,row)
    prev=row
  }
  pod.branch([[v(0,.37,0),.083,0x5a4a21],[v(-.03,.52,0),.052,0xa09b3b],[v(0,.68,0),.019,0x98b846]])
  for(let i=0;i<6;i++){
    const a=i*tau/6+.52
    pod.blade(v(0,.42,0),a,.44,-.16,.094,.12,0x326339,0x99bd49)
    if(i%2)pod.blade(v(0,.48,0),a-.41,.37,.21,.074,.025,0x427445,0xe8d945)
  }
  return pod.geometry()
}

function fan(mesh,p,size,angle,index){
  // Overlapping windswept fans leave open windows under the crown.
  const top=index%2?0xd9cd50:0xb7d96b
  for(let j=0;j<17;j++){
    const a=j*2.4+angle,k=1+.16*sin(7*a),sun=j>=9
    const direction=Math.atan2(sin(a),cos(a)+.37)
    const root=above(p,.22*size*cos(a),.035*j*size,.22*size*sin(a))
    mesh.blade(root,direction,size*k*(.98+.26*cos(a)),
      size*(sun?.03:-.37)+.17*sin(4*a),size*(sun?.22:.29),size*(sun?.28:.19),
      sun?0x407144:0x10473f,sun?top:0x61a05c)
  }
  for(let j=0;j<5;j++){
    const a=angle+j*1.27,stem=above(p,.21*cos(a),.54*size,.21*sin(a))
    mesh.blade(stem,a,.73*size,.12+.15*sin(j),.137*size,.22*size,0x9e8b2b,j%2?0xff9b25:0xffdb69)
  }
  // Small still-green pods grow in trios behind the ripe fruit.
  if(index%2)for(let i=0;i<3;i++){
    const stem=above(p,.34*(i-1),-.2,.17)
    const end=above(stem,.08,-.58-.21*cos(4*i),.06)
    mesh.branch([[p,.026,0x524725],[stem,.021,0x918537],
      [end.clone().lerp(stem,.51),.098,0xdbbe38],[end.clone().lerp(stem,.22),.119,0xec8d23],[end,0,0xa04a1e]],5)
  }
}

const pivot=v(-.17,2.06,.09)
function crown(rise){
  const tree=new Bough()
  const base=v(0,-.17,0), fork=v(.19,1.13,-.22), high=v(1.46,2.67,-.68)
  tree.branch([[base,.28,0x72402a],[fork,.235,0x965030],[v(.75,1.61,-.48),.21,0xa66235],
    [high,.12,0x895831],[v(2.44,3.04,-.72),.075,0x84652e],[v(3.14,3.26,-.98),.024,0x777332]],9)
  const sprays=[
    [fork,-2.15,2.12,-.39,1.37],[fork,-.68,2.49,-1.82,1.52],
    [high,.54,3.63,-.31,1.41],[high,2.81,3.23,-.91,1.45],
    [high,2.27,2.72,1.05,1.39],[fork,1.12,2.51,-2.04,1.22],
    [base,-1.39,2.57,1.42,1.31]
  ]
  sprays.forEach(([origin,x,y,z,size],i)=>{
    const end=v(x,y,z),knee=origin.clone().lerp(end,.58)
    knee.y+=.37
    knee.x-=.28
    tree.branch([[origin,.124,0x663c29],[knee,.078,0x936033],[end,.03,0x938331]])
    fan(tree,end,size,i*.97,i)
  })
  // The pendant ends above the forage site, even on a sloping bank.
  const tip=v(-pivot.x,rise+2.95-pivot.y,2.8-pivot.z)
  const over=above(tip,-.18,.94,-.38), fork2=v(-.26,1.41,.86)
  tree.branch([[v(0,.22,0),.18,0x613721],[fork2,.133,0xab6133],[over,.08,0xb88440],
    [above(tip,.02,.6,0),.044,0x766632],[tip,.026,0x929232]],7)
  const spray=above(over,.74,.72,-.54)
  tree.branch([[over,.057,0x986434],[spray,.024,0x647238]])
  fan(tree,spray,1.15,.3,7)
  for(let i=0;i<5;i++)tree.blade(above(tip,0,.57,0),i*2.41,.48,-.13,.104,.13,0x1e5732,0xcbd649)
  return {tip,geometry:tree.geometry()}
}

function trunk(floor){
  const body=new Bough()
  body.branch([[v(0,-.38,0),.64,0x392b22],[v(0,.36,0),.49,0x553528],
    [v(-.25,1.18,.03),.34,0x9a502d],[pivot,.288,0x77402b],[above(pivot,0,.24,0),.25,0x814828]],10)
  for(let i=0;i<7;i++){
    const a=tau*i/7,x=cos(a),z=sin(a)
    body.branch([[v(-.17,.82,.03),.155,0x9b552c],[v(.42*x,.24,.42*z),.16,0x69402e],
      [v(.71*x,floor(.71*x,.71*z)+.048,.71*z),.099,0x533923],[v(x,floor(x,z)-.09,z),.041,0x45311f]])
  }
  return body.geometry()
}

// A ground-following contact shadow, sampled once for each fixed location.
function shade(parent,floor,z,r){
  const points=[],colors=[]
  for(let j=0;j<16;j++){
    points.push(0,floor(0,z)+.034,z)
    colors.push(.017,.031,.019,1)
    for(const a of [j*tau/16,(j+1)*tau/16]){
      const x=r*cos(a),w=z+.92*r*sin(a)
      points.push(x,floor(x,w)+.034,w)
      colors.push(.017,.031,.019,0)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  const shadow=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.63,
    side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
  parent.add(shadow)
  return shadow
}

export function windtree(scene,ground){
  const trees=[],pod=seedpod(),clock={value:0}
  const lit=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const foliage=lit.clone()
  foliage.onBeforeCompile=shader=>{
    shader.uniforms.gustTime=clock
    shader.vertexShader='uniform float gustTime; attribute float flutter;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float gust=gustTime*4.3+position.x*1.7+position.z;
      transformed.x+=flutter*.089*sin(gust);
      transformed.y+=flutter*.073*sin(gust*1.8);
      transformed.z+=flutter*.044*cos(gust);
    `)
  }

  function grow(x,z){
    const root=new T.Group(),base=ground(x,z-2.8)
    root.name='Wind tree'
    root.position.set(x,base,z-2.8)
    scene.add(root)
    const floor=(u,w)=>ground(x+u,z-2.8+w)-base
    const rise=floor(0,2.8)
    const {tip,geometry}=crown(rise)
    const stem=new T.Mesh(trunk(floor),lit),leaves=new T.Mesh(geometry,foliage)
    leaves.position.copy(pivot)
    const fruit=new T.Mesh(pod,lit)
    fruit.name='Golden seedpod'
    root.add(stem,leaves,fruit)
    const foot=shade(root,floor,0,1.62),contact=shade(root,floor,2.8,.87)
    const landing=v(0,rise+.528,2.8)
    const offset=v()
    function update(t,drop){
      const gust=sin(t*1.58+x*.44+z*.37)+.35*sin(t*3.06+z)
      leaves.rotation.set(.016*gust,.04*sin(1.75*t+x),-.045*gust)
      fruit.visible=contact.visible=drop<=1
      if(!fruit.visible)return
      // The stem tracks the moving branch until separation. The pod
      // accelerates downward, then bounces once and settles on its side.
      const u=min(1,drop/.78),bounce=max(0,(drop-.78)/.22)
      fruit.rotation.set(.07*sin(t*2.9),0,.14*gust)
      offset.set(0,-.68,0).applyQuaternion(fruit.quaternion)
      fruit.position.copy(tip).applyQuaternion(leaves.quaternion).add(pivot).add(offset)
      // Once released, the stem springs up and the fruit tumbles about
      // its own center. The motion follows drop, including after a reload.
      leaves.rotation.x-=.104*sin(drop*tau*2)*(1-drop)**2
      fruit.rotation.set(fruit.rotation.x*(1-u)+.2*drop,drop*2.31,fruit.rotation.z*(1-u)+drop*1.26)
      fruit.position.lerp(landing,u*u)
      fruit.position.y+=.13*4*bounce*(1-bounce)
      contact.material.opacity=.14+.53*u*u-.13*sin(PI*bounce)
    }
    function dispose(){
      scene.remove(root)
      stem.geometry.dispose()
      leaves.geometry.dispose()
      for(const mesh of [foot,contact]){
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    }
    return {root,x,z,update,dispose}
  }

  function update(time,sites){
    clock.value=time
    for(let i=0;i<2;i++){
      const site=sites[i]
      let tree=trees[i]
      if(!site){if(tree)tree.root.visible=false;continue}
      const {x,z,drop}=site
      if(!tree||tree.x!==x||tree.z!==z){
        tree?.dispose()
        trees[i]=tree=grow(x,z)
      }
      tree.root.visible=true
      tree.update(time,drop)
    }
  }
  return {update}
}
