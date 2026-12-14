import * as T from 'three'

const {sin,cos,PI,min,max}=Math, tau=PI*2
const polar=(a,r,h)=>[r*sin(a),h,r*cos(a)]
const dye=(c,k=1)=>new T.Color(c).multiplyScalar(k)

// Each row is a cross section. Adjacent rows form a folded blade, a
// ring around the centre of a pad, or the profile of a pollen head.
class Surface {
  p=[]
  c=[]
  face(a,b,c){
    for(const [p,tint,alpha] of [a,b,c]){
      this.p.push(...p)
      this.c.push(tint.r,tint.g,tint.b)
      if(alpha!==undefined)this.c.push(alpha)
    }
  }
  join(left,right){
    if(left)for(let i=1;i<left.length;i++){
      const a=left[i-1], b=left[i], c=right[i], d=right[i-1]
      if(a[0]!==b[0])this.face(a,d,b)
      if(c[0]!==d[0])this.face(b,d,c)
    }
    return right
  }
  bulb(x,y,z,r,h,low,high,n=6){
    const tip=[x,y+h,z],foot=[x,y-h,z]
    const row=(w,k,c)=>Array.from({length:n+1},(_,i)=>{
      const a=tau*i/n
      return [[x+w*r*sin(a),y+k*h,z+w*r*cos(a)],dye(c,.91+.12*cos(2*a))]
    })
    let ring=this.join(Array(n+1).fill([foot,dye(low)]),row(1,-.35,low))
    ring=this.join(ring,row(.8,.52,high))
    this.join(ring,Array(n+1).fill([tip,dye(high,1.28)]))
  }
  geometry(alpha=false){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,alpha?4:3))
    if(!alpha)g.computeVertexNormals()
    return g
  }
}

function pad(){
  const leaf=new Surface()
  const base=[0,0,0]
  // A notch down to the petiole, raised radial veins and a reddish rim.
  let last=Array(33).fill([base,dye(0x9cb746)])
  for(const [r,h,color] of [[.24,.028,0x77a833],[.62,.012,0x378148],[.93,.03,0x518d36],[1,.06,0x9bb440],[1,.007,0x7a3828]]){
    const row=[]
    for(let j=0;j<=32;j++){
      const a=.17+(tau-.34)*j/32
      const vein=j%4===0
      const radius=r*(1+.027*sin(5*a)+.018*cos(9*a))
      const height=h+r*(.024*sin(3*a)+.013*sin(7*a))+(vein?.025:0)
      row.push([polar(a,radius,height),dye(color,vein?1.38:.87+.11*cos(j*9))])
    }
    last=leaf.join(last,row)
  }
  for(const [x,z,r] of [[.25,.26,.058],[.37,.21,.026],[-.43,-.42,.042]])
    leaf.bulb(x,.043,z,r,r*.7,0x3d9393,0xd4ffff,5)
  return leaf.geometry()
}

function petal(){
  const blade=new Surface()
  let previous
  const tones=[0xf39139,0xfc8470,0xffcdab,0xfff6d9,0xfffef0,0xffebf2,0xffbfcd,0xf7749e]
  for(let i=0;i<tones.length;i++){
    const t=i/(tones.length-1),bow=sin(PI*t)
    const centre=[.022*bow,.094*t*t-.088*bow,.66*t]
    // The long pale centre crease catches the sky. Blushed sides curl
    // inward as the petal closes around the seed pod.
    const row=[-1,-.7,0,.7,1].map(u=>{
      const pigment=dye(tones[i],1.19).lerp(dye(0xf63875),.75*u**4)
      if(!i||i===tones.length-1)return [centre,pigment]
      return [[centre[0]+u*.168*bow**.8,centre[1]+bow*(.063*u*u+.012*u),centre[2]],pigment]
    })
    previous=blade.join(previous,row)
  }
  return blade.geometry()
}

function heart(){
  const cup=new Surface()
  cup.bulb(0,.068,0,.071,.24,0x22543b,0x8bb441,7)
  cup.bulb(0,.19,0,.163,.091,0x296337,0xafbe3c,9)
  cup.bulb(0,.323,0,.147,.146,0xd74c15,0xffac14,10)
  for(let i=0;i<19;i++){
    const a=i*2.39996,r=i<12?.193:.119
    const [x,y,z]=polar(a,r,.478-.033*cos(i*3.49)+(i<12?0:.067))
    const p=polar(a,.07,.3)
    const stem=(u,h)=>[x+u*cos(a),y+h,z-u*sin(a)]
    cup.face([p,dye(0xe6541a)],[stem(-.019,0),dye(0xffb412)],[stem(.019,0),dye(0xffed61)])
    cup.bulb(x,y,z,.032,.055,0xf38503,0xffe336,5)
  }
  cup.bulb(0,.49,0,.078,.04,0xffb915,0xfffe8a,8)
  return cup.geometry()
}

// Pool water is drawn at y=0 in transparent pass 2. Leave soft shadows
// and thin, discontinuous wakes just ABOVE that sheet, below the leaves.
function wake(){
  const marks=new Surface()
  let last=Array(25).fill([[0,0,0],dye(0x062f34),.72])
  for(const r of [.95,1.19]){
    last=marks.join(last,Array.from({length:25},(_,i)=>
      [polar(tau*i/24,r,0),dye(0x063b39),r<1?.52:0]))
  }
  for(let i=0;i<5;i++){
    let previous
    for(let j=0;j<=7;j++){
      const a=i*tau/5+.94*j/7,r=1.25+.05*sin(6*a+i)
      const strength=sin(PI*j/7)
      previous=marks.join(previous,[-1,1].map(u=>
        [polar(a,r+u*.031*strength,0),dye(0xbaf5e7),strength*.62]))
    }
  }
  return marks.geometry(true)
}

const leaves=[[0,.62,.52],[1.69,.6,.44],[3.18,.69,.56],[4.78,.72,.41],[2.2,1.31,.29],[5.29,1.26,.23]]
// Number of petals, attachment radius, opening angle, length and width.
const whorls=[[11,.124,.089,1.07,1.14],[9,.103,.44,.96,1],[7,.082,.85,.82,.82]]
export function lilies(scene){
  const pool=new T.Group()
  pool.name='Rain lilies'
  scene.add(pool)
  const lit=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const shimmer=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide})
  shimmer.forceSinglePass=true
  function batch(name,g,n,material=lit){
    const mesh=new T.InstancedMesh(g,material,n*3)
    mesh.name=name
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false
    pool.add(mesh)
    return mesh
  }
  const pads=batch('Notched leaves',pad(),leaves.length)
  const shadows=batch('Pool ripples',wake(),leaves.length,shimmer)
  shadows.renderOrder=3
  const flowers=batch('Lily stamens',heart(),1)
  const petals=batch('Rose petals',petal(),whorls.reduce((sum,w)=>sum+w[0],0))
  const tmp=new T.Object3D()
  function set(mesh,x,y,z,yaw,pitch,w,h=w,d=w){
    tmp.position.set(x,y,z)
    tmp.rotation.set(pitch,yaw,0,'YXZ')
    tmp.scale.set(w,h,d)
    tmp.updateMatrix()
    mesh.setMatrixAt(mesh.count++,tmp.matrix)
  }
  function update(time,sites=[]){
    pool.visible=sites.length>0
    if(!pool.visible)return
    for(const mesh of pool.children)mesh.count=0
    for(let i=0;i<min(3,sites.length);i++){
      const {x,z,open}=sites[i]
      const phase=x*.9+z*1.37
      const pulse=sin(time*1.64+phase),bob=.024*pulse
      const spin=phase+.041*sin(time*.73+phase)
      for(const [a,r,size] of leaves){
        const angle=spin+a,beat=sin(time*1.75+phase+3*a)
        const radius=r+.022*beat
        const u=x+radius*sin(angle), v=z+radius*cos(angle)
        set(pads,u,.029+.009*beat,v,angle+1,.028*beat,size)
        set(shadows,u,.006,v,angle+beat*.15,0,size*(1+.036*beat))
      }
      const spread=min(1,max(0,open))
      set(flowers,x,bob,z,spin,0,.73+.27*spread,.87+.13*spread,.73+.27*spread)
      for(const [n,base,tilt,length,width] of whorls){
        const t=min(1,max(0,spread*1.23-.23*tilt))
        for(let j=0;j<n;j++){
          const a=spin+tau*j/n+n
          const angle=1.55+(tilt-1.55)*t+t*(.06*sin(4*a)+.025*sin(time*2+3*a))
          const k=length*(1+.04*cos(j*2.8))
          set(petals,x+sin(a)*base,.22+bob+.053*tilt,z+cos(a)*base,a,-angle,width*(.63+.37*t),k,k)
        }
      }
    }
    for(const mesh of pool.children)mesh.instanceMatrix.needsUpdate=true
  }
  update(0)
  return {update}
}
