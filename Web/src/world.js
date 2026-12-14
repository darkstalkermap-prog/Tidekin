import * as THREE from 'three'

// The walking surface is the same triangulation the GPU draws. Angles
// increase clockwise when viewed from above in the XZ plane.
const PI = Math.PI, TAU = PI * 2
const { sin, cos, abs, hypot, floor, min, max, sqrt, atan2 } = Math
const clamp = x => max(0, min(1, x))
const lerp = (a, b, t) => a + (b - a) * t
function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const gaussian = (x, z, width) => Math.exp(-(x * x + z * z) / (width * width))
function hash(x, z) {
  let v = Math.imul(x, 0x1b873593) ^ Math.imul(z, 0x85ebca6b)
  v = Math.imul(v ^ (v >>> 16), 0x7feb352d)
  return ((v ^ (v >>> 15)) >>> 0) / 4294967296
}
function noise(x, z) {
  const i = floor(x), j = floor(z)
  const a = smooth(0, 1, x - i), b = smooth(0, 1, z - j)
  return lerp(lerp(hash(i,j), hash(i+1,j), a), lerp(hash(i,j+1), hash(i+1,j+1), a), b)
}
function path(x, z) {
  const alongZ = abs(x + 1.14 * sin(z * .21) + .33 * cos(z * .62))
  const alongX = abs(z - 1.12 * sin(x * .28) + .52 * cos(x * .48))
  const east = abs(z + .66 * (abs(x) - 24)) + max(0, 23 - abs(x))
  return min(alongX, alongZ, east, abs(hypot(x,z) - 13.7) * 1.45)
}
function terrain(x, z, r) {
  if (r <= 9) return -3 * (1 - smooth(1, 9, r))
  const rolling = noise(.073*x, .073*z) - .46
  const fine = noise(.24*x, .24*z) - .5
  const hill = 1.48 + .93 * sin(x * .114 + .48 * cos(z*.19)) * sin(z * .168) +
    .82 * cos(.22*z + .108*x) + 1.82 * rolling + .44 * fine
  const trails = smooth(.25, 5, path(x,z))
  const ridge = 9.8 * gaussian(abs(x) - 55, z + 19, 13.6) +
    5.2 * gaussian(x + 13, z + 57, 16) + 4.6 * gaussian(x - 28, z - 52, 12)
  const bed = .49 + .24*rolling + .12*fine +
    smooth(12, 26, r) * (max(.04, hill) * (.57 + .49*trails) + ridge)
  const edge = 70.3 + 1.36 * (1 + sin(atan2(z,x)*9 + rolling*2))
  return bed * smooth(9,11,r) - (bed+3.3) * smooth(edge,edge+5,r)
}
const N=152, angle=TAU/N
const rings=[0,2,4,6,7,8,8.6,9,9.45,10,10.5]
for (let r=11;r<=83;r++) rings.push(r)
const heights=rings.map(r => Float32Array.from({length:N},(_,i)=>terrain(r*cos(i*angle), r*sin(i*angle),r)))
const cross=1/sin(angle)
export function ground(x,z) {
  const a = (atan2(z,x) + TAU) % TAU
  const i = min(N-1,floor(a / angle)), j=(i+1)%N
  const s = max(0,(x*sin((i+1)*angle)-z*cos((i+1)*angle))*cross)
  const t = max(0,(z*cos(i*angle)-x*sin(i*angle))*cross)
  const r=s+t
  if (r>=83) return -3.3
  let k
  if (r>=11) k=floor(r)
  else { k=0; while(r>=rings[k+1]) ++k }
  const A=heights[k], B=heights[k+1], u=(r-rings[k])/(rings[k+1]-rings[k])
  if (k && t<=rings[k]*(1-u)) {
    const v = t / rings[k]
    return A[i]*(1-u-v)+A[j]*v+B[i]*u
  }
  const v=s/rings[k+1]
  return B[i]*v+B[j]*(u-v)+A[j]*(1-u)
}

const V=(x,y,z)=>new THREE.Vector3(x,y,z)
const up=V(0,1,0)
const ray=a=>V(cos(a),0,sin(a))
const polar=(r,a,h=0)=>V(r*cos(a),h,r*sin(a))
const onLand=(x,z,h=0)=>V(x,ground(x,z)+h,z)
const add=(p,v)=>p.clone().add(v)
const rgb=n=>new THREE.Color(n)
const mix=(a,b,t)=>rgb(a).lerp(rgb(b),clamp(t))

// Batch the unique botanical shapes by material. Repeated plant species
// share instanced meshes and a common wind field.
class Carve {
  p=[]; c=[]
  face(a,b,c,A,B=A,C=A) {
    this.p.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
    for (const tone of [A,B,C]) {
      const v = tone.isColor ? tone : rgb(tone)
      this.c.push(v.r,v.g,v.b)
    }
  }
  join(prev,next) {
    for(let i=0;i<prev.length;i++){
      const j=(i+1)%prev.length, [a,A]=prev[i], [b,B]=prev[j], [c,C]=next[j], [d,D]=next[i]
      this.face(a,d,b,A,D,B)
      this.face(d,c,b,D,C,B)
    }
  }
  // A segment with its longitudinal grain following the branch.
  rod(p,q,r,s,base,tip=base,n=7) {
    const axis=q.clone().sub(p).normalize()
    const u=V(0,0,0).crossVectors(abs(axis.y)>.91?V(0,0,1):up,axis).normalize()
    const v=u.clone().cross(axis)
    const row=(o,R,tone)=>Array.from({length:n},(_,i)=>{
      const t=i*TAU/n, d=add(o,u.clone().multiplyScalar(R*cos(t))).addScaledVector(v,R*sin(t))
      return [d,rgb(tone).multiplyScalar(.90+.10*cos(i*7))]
    })
    // Expand the cut slightly into the next segment so an elbow cannot
    // expose a hollow tube when viewed from below.
    const run=p.distanceTo(q)
    const a=row(p.clone().addScaledVector(axis,-min(.13*run,.31*r)),r,base)
    const b=row(q.clone().addScaledVector(axis,min(.13*run,.31*s)),s,tip)
    this.join(a,b)
  }
  // Faceted, lobed crown with cool inner faces and sunlit tips.
  tuft(p,w,h,d,base,tip,n=7,phase=0) {
    let old
    for(let k=0;k<=3;k++) {
      const row=[]
      for(let j=0;j<n;j++) {
        const a=j*TAU/n+.29*k+phase
        const r=(!k || k===3) ? 0 : .85+.15*sin(4*a+phase)
        const v=add(p,V(w*r*cos(a),h*((k-1.5)*.61+.22*r*sin(3*a)),d*r*sin(a)))
        const color=mix(base,tip,k/3+.13*sin(19*a))
        row.push([v,color])
      }
      if(k===2) this.join(old,row)
      else if(k) for(let j=0;j<n;j++) {
        const l=(j+1)%n
        if(k===1) this.face(old[j][0],row[l][0],row[j][0],old[j][1],row[l][1],row[j][1])
        else this.face(old[j][0],row[j][0],old[l][0],old[j][1],row[j][1],old[l][1])
      }
      old=row
    }
  }
  blade(p,dir,width,bow,base,tip,N=3) {
    const side=dir.clone().cross(up).normalize()
    let a=p,b=p
    for(let i=1;i<=N;i++){
      const t=i/N, bend=sin(t*PI)
      const mid=p.clone().addScaledVector(dir,t).addScaledVector(up,bow*bend)
      const c=mid.clone().addScaledVector(side,-width*bend)
      const d=mid.clone().addScaledVector(side,width*bend)
      const A=mix(base,tip,(i-1)/N), B=mix(base,tip,t)
      if(i>1)this.face(a,c,b,A,B,A)
      if(i<N)this.face(c,d,b,B,B,A)
      a=c;b=d
    }
  }
  geometry() {
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3))
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3))
    g.computeVertexNormals()
    return g
  }
}

function earth() {
  const p=[],c=[],idx=[]
  for(let k=0;k<rings.length;k++) for(let i=0;i<N;i++) {
    const r=rings[k], t=i*angle, x=r*cos(t), z=r*sin(t), h=heights[k][i]
    p.push(x,h,z)
    const broad=noise(x*.095,z*.095), fine=noise(x*.55,z*.55)
    const grain=.45*broad+.30*fine+.25*hash(i,k)
    const beach=mix(0xc69460,0xffebb1,grain+.13)
    const wash=mix(0x096572,0x81dac5,smooth(4,9,r))
    const fern=mix(0x327044,0xa5bc46,grain)
    fern.lerp(mix(0x825939,0xe5a045,grain),smooth(19,49,x)*.89)
    fern.lerp(mix(0x183f50,0x3c8867,grain),smooth(17,39,-x)*.92)
    fern.lerp(mix(0x1b544e,0x6da84a,grain),smooth(16,38,-z)*.88)
    fern.lerp(mix(0x569841,0xdab549,grain),smooth(20,43,z)*.76)
    fern.lerp(mix(0x746051,0xc0b580,grain),smooth(5.2,10,h)*.74)
    const track=1-smooth(.63,2.41,path(x,z)+.9*(fine-.5))
    fern.lerp(mix(0xab7341,0xeac67c,grain),track*.87)
    const land=beach.clone().lerp(fern,smooth(11.2,16.35,r+2*(broad-.5)))
    land.lerp(beach,smooth(68,74,r+2*grain))
    land.lerp(wash,1-smooth(7,9.35,r))
    land.multiplyScalar(.87+.19*fine+.14*hash(73*i,k))
    c.push(land.r,land.g,land.b)
    if(k) {
      const a=(k-1)*N+i,b=(k-1)*N+(i+1)%N
      if(k>1)idx.push(a,b,a+N)
      idx.push(a+N,b,b+N)
    }
  }
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

function atmosphere(group,clock,flood,night) {
  // Height and wind fields share a single filtered texture. Sampling the
  // actual bed gives the rising water a foam edge around every new inlet.
  const dim=256, data=new Uint8Array(dim*dim*4)
  for(let j=0;j<dim;j++)for(let i=0;i<dim;i++){
    const k=(i+j*dim)*4
    data[k]=Math.round(clamp((ground((i+.5)*.625-80,(j+.5)*.625-80)+4)/20)*255)
    data[k+1]=hash(i,j)*255
    data[k+2]=hash(i+34,j+93)*255
    data[k+3]=255
  }
  const atlas=new THREE.DataTexture(data,dim,dim)
  atlas.wrapS=atlas.wrapT=THREE.RepeatWrapping
  atlas.minFilter=atlas.magFilter=THREE.LinearFilter
  atlas.needsUpdate=true
  const uniforms={field:{value:atlas},clock,flood,night}
  const shared=`
    uniform sampler2D field;
    uniform float clock, flood, night;
    const vec3 sun = vec3(-.375,.327,-.867);
    float n(vec2 p){return texture2D(field,p/256.).g;}
    vec3 skyColor(vec3 d){
      vec3 high=mix(vec3(.13,.58,.85),vec3(.024,.177,.55),smoothstep(.17,.96,d.y));
      float beam=max(0.,dot(d,sun));
      vec3 dawn=mix(vec3(.75,.92,.91),vec3(1.,.64,.37),pow(beam,4.));
      vec3 color=mix(dawn,high,smoothstep(-.06,.56,d.y));
      return color+vec3(1.,.74,.41)*(.75*pow(beam,39.)+.31*pow(beam,9.));
    }
  `
  const heavens=new THREE.Mesh(new THREE.SphereGeometry(1,24,14),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,uniforms,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,
    fragmentShader:shared+`
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        vec3 sky=skyColor(d);
        float sunDot=dot(d,sun);
        vec2 uv=d.xz*4./max(.11,d.y+.135)+vec2(.042*clock,-.012*clock);
        float f=n(uv)*.59+n(uv*2.38)*.25+n(uv*5.12)*.16;
        float puffs=smoothstep(.539,.69,f)*smoothstep(-.05,.24,d.y);
        vec3 cream=mix(vec3(.68,.81,.89),vec3(1.,.97,.88),smoothstep(.56,.72,f));
        sky=mix(sky,cream,puffs*.83);
        sky+=vec3(1.,.84,.58)*smoothstep(.9983,.9991,sunDot)*2.5;
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  heavens.frustumCulled=false
  heavens.renderOrder=-1000
  group.add(heavens)
  const sheet=new THREE.PlaneGeometry(520,520)
  sheet.rotateX(-PI/2)
  const sea=new THREE.Mesh(sheet,new THREE.ShaderMaterial({
    uniforms,transparent:true,side:THREE.DoubleSide,
    vertexShader:`
      uniform float flood;
      varying vec3 pos;
      void main(){
        pos=position+vec3(0.,flood,0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,
    fragmentShader:shared+`
      varying vec3 pos;
      void main(){
        vec2 p=pos.xz;
        float r=length(p);
        vec3 V=normalize(cameraPosition-pos);
        float dist=length(cameraPosition-pos);
        float bed=texture2D(field,p/160.+.5).r*20.-4.;
        float depth=mix(max(0.,flood-bed),4.,smoothstep(77.,80.,r));
        float a=clock*.32;
        vec2 grain=texture2D(field,p*vec2(.003,.016)+vec2(.002,-.003)*clock).gb-.5;
        float swell=sin(p.y*4.+a*2.+sin(p.x*.8))*.56+sin(p.x*2.7+a*3.+p.y*1.9)*.39;
        vec3 normal=normalize(vec3(.068*grain.x+.019*swell,1.,.11*grain.y+.051*swell));
        vec3 R=reflect(-V,normal);
        vec3 reflected=skyColor(R);
        float horizon=.10+.11*n(R.xz*12.+grain*.33)+.10*n(R.xz*26.);
        float palms=(1.-smoothstep(horizon-.065,horizon+.025,R.y))*(1.-smoothstep(16.,23.,r));
        reflected=mix(reflected,vec3(.018,.134,.10),palms*.86);
        vec3 blue=mix(vec3(.139,.788,.64),vec3(.009,.265,.354),smoothstep(.08,3.24,depth));
        blue=mix(blue,vec3(.019,.19,.32),smoothstep(71.,96.,r));
        float fresnel=.136+.74*pow(1.-max(.0,dot(V,normal)),3.7);
        vec3 tone=mix(blue,reflected,fresnel);
        float lace=abs(sin(6.1*p.x+1.53*swell+a)+cos(5.51*p.y-a+1.4*swell));
        tone+=vec3(.25,.48,.35)*(1.-smoothstep(.04,.17,lace))*.43*exp(-depth*.75);
        float glint=max(0.,dot(R,sun));
        tone+=vec3(1.,.82,.59)*(pow(glint,194.)*.7+pow(glint,870.)*2.5);
        float shore=1.-smoothstep(.0,.125,abs(depth-.105-.055*swell-.09*grain.x));
        float crest=smoothstep(.55,.77,swell+grain.x)*.19;
        tone=mix(tone,vec3(.84,1.,.95),min(.89,shore*.75+crest));
        tone=mix(tone,vec3(.69,.86,.89),smoothstep(45.,137.,dist));
        if(night>0.){
          vec3 indigo=mix(vec3(.018,.082,.175),vec3(.032,.026,.135),smoothstep(.15,3.2,depth));
          indigo+=vec3(.084,.68,.88)*(shore*.72+crest+.14*(1.-smoothstep(.05,.19,lace)));
          indigo+=vec3(.42,.83,1.)*pow(glint,102.)*.72;
          tone=mix(tone,indigo,night);
        }
        gl_FragColor=vec4(tone,mix(.59,.99,smoothstep(.03,.76,depth)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  sea.renderOrder=2
  sea.frustumCulled=false
  group.add(sea)
}

export function world(scene) {
  const group=new THREE.Group()
  group.name='Tidekin island'
  scene.add(group)
  let seed=0x172897
  function rand(a=0,b=1) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return lerp(a,b,seed/4294967296)
  }
  const clock={value:0},flood={value:0},night={value:0}
  atmosphere(group,clock,flood,night)
  const matte=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
  const light=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})
  const rock=new Carve(), tree=new Carve(), petals=new Carve(), gilt=new Carve(), far=new Carve()
  function mount(geom,mat=matte) {
    const g = geom instanceof Carve ? geom.geometry() : geom
    const m=new THREE.Mesh(g,mat)
    m.receiveShadow=true
    group.add(m)
    return m
  }
  // Fine sediment detail keeps the ground legible at creature height.
  const bed=earth(), uv=[],xyz=bed.attributes.position
  for(let i=0;i<xyz.count;i++)uv.push(xyz.getX(i)*.155,xyz.getZ(i)*.155)
  bed.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  const dust=new Uint8Array(128*128*4)
  for(let i=0;i<128*128;i++){
    const x=i%128,z=floor(i/128)
    const q=193+floor(30*hash(x,z)+31*noise(.15*x,.15*z))
    dust.set([q,q,q,255],4*i)
  }
  const sand=new THREE.DataTexture(dust,128,128)
  sand.wrapS=sand.wrapT=THREE.RepeatWrapping
  sand.generateMipmaps=true
  sand.magFilter=THREE.LinearFilter
  sand.minFilter=THREE.LinearMipmapLinearFilter
  sand.needsUpdate=true
  const soil=matte.clone()
  soil.map=sand
  mount(bed,soil)
  function scatter(shape,poses,wind=0,shadow=false) {
    if(!poses.length)return
    const mat=matte.clone()
    if(wind){
      mat.customProgramCacheKey=()=> 'breeze'+wind
      mat.onBeforeCompile=shader=>{
        shader.uniforms.breeze=clock
        shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll('WAVE',wind.toFixed(4)))
      }
    }
    const m=new THREE.InstancedMesh(shape.geometry(),mat,poses.length)
    const tmp=new THREE.Object3D()
    poses.forEach(([p,s,yaw,tone],i)=>{
      tmp.rotation.y=yaw
      tmp.scale.setScalar(s)
      tmp.position.copy(p)
      tmp.updateMatrix()
      m.setMatrixAt(i,tmp.matrix)
      m.setColorAt(i,rgb(tone))
    })
    m.receiveShadow=true
    m.castShadow=shadow
    group.add(m)
  }
  const barriers=[], shadowP=[], shadowC=[]
  const clear=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],
    [54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]]
  // Preserve the pickups and both material bundles near the village.
  for(const [x,z] of [[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],
    [-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],
    [-10,21],[12,27]]) clear.push([x,z,1.66])
  function space(x,z,r) {
    return clear.every(([u,v,s])=>(x-u)**2+(z-v)**2>(s+r)**2) &&
      barriers.every(([u,v,s])=>(x-u)**2+(z-v)**2>(s+r+.8)**2)
  }
  function shade(x,z,r,alpha=.36) {
    function mark(a,d,o) {
      const X=x+cos(a)*d,Z=z+sin(a)*d*.89
      shadowP.push(X,ground(X,Z)+.04,Z)
      shadowC.push(.018,.034,.021,o)
    }
    for(let j=0;j<8;j++){
      mark(0,0,alpha);mark(j*PI/4,r,0);mark((j+1)*PI/4,r,0)
    }
  }
  function solid(x,z,r) {
    barriers.push([x,z,r])
    shade(x,z,r*1.87,.54)
  }
  function resolve(x,z) {
    for(let k=0;k<3;k++) {
      let touched=false
      for(const [u,v,r] of barriers){
        const a=x-u,b=z-v, radius=r+.36, sq=a*a+b*b
        if(sq>=radius*radius)continue
        const t=(radius+.005)/(sqrt(sq)||1)
        x=u+(sq?a*t:radius+.005);z=v+b*t
        touched=true
      }
      if(!touched) break
    }
    return [x,z]
  }


  // A sequence of wind-worn columns. The last ring forms a narrow tilted cap.
  function column(mesh,p,r,h,base,tip,tilt,rough=1) {
    const n=7, phase=rand(0,TAU)
    let last
    for(let i=0;i<5;i++){
      const ring=[], u=[0,.38,.74,.95,1][i]
      for(let j=0;j<n;j++){
        const a=phase+j*TAU/n, R=[1.3,.96,.77,.48,.018][i]*r*(1+rough*.16*cos(j*3+phase))
        const v=add(p,polar(R,a,h*u+rough*h*.026*cos(j*7.97)*u))
        v.addScaledVector(tilt,u*u)
        ring.push([v,mix(base,tip,u*.97+.11*sin(j*4+phase))])
      }
      if(last)mesh.join(last,ring)
      last=ring
    }
  }
  for(let i=0;i<66;i++){
    const a=i*2.39996, d=rand(95,151)
    const hue=clamp((d-95)/60)
    const lo=mix(0x70a6a8,0xb3ced5,hue),hi=mix(0x508e92,0xacbeca,hue)
    column(far,polar(d,a,-8),rand(6,18),rand(15,38)+10*sin(9*a),lo,hi,polar(3,a))
  }
  mount(far,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false}))

  // The dawn plateau has iron-coloured flutes, bands of pale stone and
  // narrow quartz tips. The main pass crosses a natural tilted arch.
  for(let i=0;i<20;i++){
    const a=i*2.39996, r=rand(7,18)
    const x=43+r*cos(a), z=r*sin(a), width=rand(1.25,3.01)
    if(!space(x,z,width*1.23)||path(x,z)<2.2||hypot(x-45,abs(z)-5.8)<width*1.23+2.75)continue
    const p=onLand(x,z,-1.95), h=rand(5,14)
    solid(x,z,width*1.23)
    column(rock,p,width,h,0x803e30,0xffb754,polar(1.2,a))
    const q=add(p,polar(1.2,a,h-.5))
    column(rock,q,width*.37,rand(1,3),0xf6d35c,0xffedc2,polar(.38,a))
  }
  function arch(x,z,height,spread,stone) {
    const dx=stone?0:spread, dz=stone?spread:0
    const left=onLand(x-dx,z-dz,-1.2),right=onLand(x+dx,z+dz,-1.2)
    const top=max(left.y,right.y)+height
    solid(left.x,left.z,1.72)
    solid(right.x,right.z,1.72)
    // A continuous sweep with shared rings keeps the inside of the arch
    // closed, even from a camera looking directly up along the trunk.
    const center=t=>V(x-dx*cos(t),lerp(t<PI/2?left.y:right.y,top,sin(t)),z-dz*cos(t)+.52*sin(t))
    let prev
    for(let j=0;j<=26;j++){
      const a=PI*j/26,p=center(a)
      const dir=center(a+.004).sub(center(a-.004)).normalize()
      const U=V(0,0,0).crossVectors(dir,stone?V(1,0,0):V(0,0,1)).normalize()
      const W=U.clone().cross(dir)
      const ring=[]
      for(let k=0;k<10;k++){
        const t=k*TAU/10+.31*a
        const radius=(1.6-.99*sin(a))*(1+.085*sin(t*4+.73*j)+.047*cos(j*3.2))
        const q=p.clone().addScaledVector(U,radius*cos(t)).addScaledVector(W,radius*sin(t))
        ring.push([q,mix(stone?0x883928:0x3f3324,stone?0xf9c371:0x977443,.28+.31*sin(a)+.18*cos(4*t)+.11*sin(3.1*j))])
      }
      if(prev)tree.join(prev,ring)
      prev=ring
      if(j>=6 && j<=20 && j%2===0) {
        tree.tuft(p,1.3,.62,1.35,0x265d3a,stone?0xbcd750:0x8be17b,6)
        const end=p.clone().add(V(.15,-rand(.71,2.58),0))
        tree.rod(p,end,.062,.032,0x44793c,0xa2d85b,4)
        gilt.tuft(end,.12,.25,.12,0xf5833c,0xffec81,5)
      }
    }
  }
  arch(45,0,10.3,5.8,true)
  arch(0,-46,10.4,5.7,false)

  // Branching moon trees carry cyan seed lanterns. The flowering crowns
  // in the northern wood use the same boughs with a softer coral palette.
  function giant(x,z,size,moon) {
    if(!space(x,z,size*1.32)) return
    solid(x,z,size*1.25)
    const p=onLand(x,z,-.66)
    let last=p
    for(let j=1;j<=5;j++){
      const q=add(p,polar(size*.52,j*1.08,1.68*j*size))
      tree.rod(last,q,(1.28-j*.146)*size,(1.19-j*.146)*size,0x39293e,moon?0x554851:0x824735,8)
      last=q
    }
    for(let j=0;j<6;j++){
      const a=j*2.39996+x
      const toe=add(p,polar(size*1.97,a))
      toe.y=ground(toe.x,toe.z)-.24
      tree.rod(add(p,V(0,2.41*size,0)),toe,.52*size,.11*size,0x613e2d,0x4b4327,5)
      const fork=add(p,polar(2.06*size,a,size*(5.69+j*.4)))
      const end=add(p,polar(3.17*size,a+.19,size*(7.11+.48*j)))
      tree.rod(add(p,V(0,(4.3+j*.5)*size,0)),fork,.59*size,.32*size,0x432636,0x664939,5)
      tree.rod(fork,end,.35*size,.09*size,0x664939,0x915535,5)
      const low=moon?0x132959:0x74264e,high=moon?(j%2?0x37adad:0x5c8caf):(j%2?0xff7f76:0xffb27c)
      tree.tuft(end,3.06*size,1.97*size,3.06*size,low,high,8,a)
      tree.tuft(add(end,polar(size*1.5,a,1.37*size)),2.22*size,1.34*size,2.05*size,low,high,6,a)
      const drop=add(end,V(.14,-rand(1.45,3.4)*size,.14))
      tree.rod(end,drop,.053,.022,0x164c4b,0x79ad6d,4)
      gilt.tuft(drop,.15,.35,.15,moon?0x07ceff:0xff6f54,moon?0xc4fff4:0xffed96,5)
    }
  }
  for(const [x,z,s] of [[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])giant(x,z,s,true)
  for(const [x,z,s] of [[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])giant(x,z,s,false)

  // Elevated lookouts to either side of the island.
  for(const sign of [-1,1]){
    for(let j=0;j<7;j++){
      const a=TAU*j/7, x=sign*(54+cos(a)*6.6),z=-19+sin(a)*6.6
      if(!space(x,z,1)||x*sign<52)continue
      const p=onLand(x,z,-1.2), h=rand(3.41,5.07)
      solid(x,z,.81)
      column(rock,p,1,h,0x4c5557,0xc3b190,polar(.05,a))
      gilt.tuft(add(p,V(0,h+.13,0)),.26,.61,.26,sign>0?0xf89b22:0x19dae5,0xffffbb,5)
    }
  }

  // Basket-shaped houses are raised on dark timber stilts. Each roof
  // uses overlapping concentric skirts of reed and brightly dyed cloth.
  for(let j=0;j<8;j++){
    const a=TAU*j/8+.16, x=cos(a)*11.26,z=38+sin(a)*9.7
    if(!space(x,z,2.02)||abs(x)<3)continue
    const p=onLand(x,z,-.32)
    solid(x,z,2.48)
    tree.rod(add(p,V(0,-1.86,0)),add(p,V(0,.31,0)),1.87,1.96,0x433325,0x6f4e37,12)
    const facing=atan2(38-z,-x)
    tree.rod(p,add(p,V(0,3.36,0)),1.85,1.75,0x80482d,0xe1a659,12)
    for(let k=0;k<9;k++){
      const pole=add(p,polar(1.83,facing+PI/9+k*TAU/9,-.47))
      tree.rod(pole,add(pole,V(0,3.93,0)),.10,.086,0x4b301a,0x795236,5)
    }
    for(let k=0;k<3;k++){
      const w=2.72-.81*k, y=2.85+k*.67
      const color=k===1?(j%2?0x0e9188:0xba4b33):0xae6230
      tree.rod(add(p,V(0,y,0)),add(p,V(0,y+.92,0)),w,max(.11,w-1.18),color,0xffce67,14)
    }
    const door=add(p,polar(1.81,facing,1.37))
    tree.rod(add(door,V(0,-1.31,0)),add(door,V(0,.77,0)),.62,.54,0x211f24,0x693727,8)
    tree.tuft(add(door,V(0,.72,0)),.69,.63,.69,0x47272a,0x64352d,8)
    const mast=add(p,V(0,4.93,0))
    tree.rod(mast,add(mast,V(0,1.77,0)),.12,.067,0x593721,0x935837)
    gilt.face(add(mast,V(0,1.75,0)),add(mast,V(1.62,1.17,0)),add(mast,V(0,.81,0)),j%2?0xff713e:0x34ddc7)
    gilt.tuft(add(door,polar(.71,facing,1)),.19,.35,.19,0xff8530,0xffef80,6)
  }
  function lily(x,z,s,hue) {
    const p=onLand(x,z,-.1), tip=add(p,V(.15*s,1.77*s,.07*s))
    tree.rod(p,tip,.098*s,.053*s,0x104a31,0xb6c941,5)
    for(let j=0;j<8;j++){
      const t=TAU*j/8
      petals.blade(p,polar(s*1.46,t,.45*s),.29*s,.58*s,0x0d4939,0x83cb49)
      petals.blade(tip,polar(s*1.22,t,.25*s),.28*s,.31*s,hue,0xffcbc7)
      petals.blade(tip,polar(s*.83,t+.39,.59*s),.26*s,.12*s,0xffae35,hue)
    }
    gilt.tuft(add(tip,V(0,.31*s,0)),.31*s,.29*s,.31*s,0xff9734,0xfff078,6)
    shade(x,z,s*1.31)
  }
  for(const [x,z,s,tone] of [[0,-38,1.49,0xf250a6],[-14,-16,.97,0x12c8bd],[15,-22,1.04,0xf68734]]){
    for(const side of [-1,1]){
      const u=x+side*3.28,v=z-.92
      if(barriers.every(([a,b,r])=>hypot(u-a,v-b)>r+1.73)){
        solid(u,v,.63*s)
        lily(u,v,s,tone)
      }
    }
    for(let j=0;j<6;j++){
      const u=x+(j%2?1:-1)*rand(3.4,6),v=z+rand(-3.5,3.5),r=s*rand(.37,.56)
      if(barriers.every(([a,b,s])=>hypot(u-a,v-b)>s+r+1))lily(u,v,r,tone)
    }
  }


  // Low-cost habitat species. Leave long, winding gaps through the
  // meadow so the hunting camera can orbit close to the ground.
  const palm=new Carve(), pine=new Carve(), fern=new Carve(), blossom=new Carve(), stone=new Carve()
  const palms=[],wood=[],tufts=[],posies=[],pebbles=[]
  const bend=V(.52,2.54,.15),fronds=V(.67,4.49,0)
  palm.rod(V(0,-.41,0),bend,.34,.23,0x5b3828,0xa46d35,6)
  palm.rod(bend,fronds,.26,.18,0x85502b,0xb58948,6)
  for(let j=0;j<13;j++){
    const a=j*2.39996
    palm.blade(fronds,polar(2.37-.056*j,a,.21*j-1.43),.47,1.01,0x124c36,j%3?0x9cc846:0x50ba64,5)
  }
  pine.rod(V(0,-.5,0),V(0,4.7,0),.48,.29,0x4d322a,0x895d3a,7)
  for(let j=0;j<4;j++){
    const a=j*2.39996
    pine.tuft(polar(j===3?0:1.12,a,3.7+j*.69),1.93,1.85,1.92,0x164c46,j%2?0x99cf56:0x67bd59,6,a)
  }
  for(let j=0;j<7;j++){
    const a=j*2.39996
    fern.blade(V(0,-.025,0),polar(.64-.068*j,a,.23+.084*j),.13,.14,0x205030,j%2?0xbbdb53:0x70b751,2)
  }
  for(let j=0;j<5;j++){
    const a=TAU*j/5
    blossom.blade(V(0,.28,0),polar(.25,a,.17),.12,.055,0xffa23e,0xfff3c2,2)
  }
  blossom.rod(V(0,-.05,0),V(0,.35,0),.041,.038,0x0f472b,0xb3d742,3)
  stone.tuft(V(0,.17,0),.76,.63,.57,0x4b4547,0xc7b793,5)
  for(const [x,z,s] of [[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]]){
    if(!space(x,z,.49))continue
    solid(x,z,.45*s)
    palms.push([onLand(x,z),s,rand(0,TAU),0xffffff])
  }
  for(let j=0;j<308;j++){
    const a=rand(0,TAU), r=rand(19,69), x=r*cos(a),z=r*sin(a),s=rand(.82,1.67)
    if(!space(x,z,1.28*s)||path(x,z)<3.56||hash(floor(x/6),floor(z/6))<.19)continue
    const tropical=r<29||x>22||z>33
    solid(x,z,(tropical?.53:.67)*s)
    const dye=x < -22 ? 0x88ceff : z < -23 ? 0xffd3a9 : x>29 ? 0xffcf7f : 0xf3ffdc
    const list=tropical?palms:wood
    list.push([onLand(x,z),s,rand(0,TAU),dye])
    if(palms.length+wood.length>=134)break
  }
  for(let j=0;j<337;j++){
    const a=rand(0,TAU),r=rand(10,68)
    const u=r*cos(a),v=r*sin(a)
    if(path(u,v)<1.82||!space(u,v,.52))continue
    const s=rand(.45,1.49)
    for(let k=0;k<4;k++){
      const x=u+rand(-.91,.91), z=v+rand(-.88,.88)
      const dye=x<-20?0x8be6f0:x>20?0xffb34c:0xffffff
      tufts.push([onLand(x,z),rand(.41,.84)*s,rand(0,TAU),dye])
      if(k===1||k===2)posies.push([onLand(x,z),rand(.74,1.65)*s,a,k===1?0xff6958:0xffdd77])
    }
  }
  for(let i=0;i<273;i++){
    const a=rand(0,TAU), r=i%3?rand(8.1,11.66):rand(14,66)
    const x=r*cos(a), z=r*sin(a)
    if(path(x,z)<1.42||!space(x,z,.3))continue
    const s=rand(.11,.53)
    pebbles.push([onLand(x,z),s,rand(0,TAU),i%2?0xfff2cb:0xc2bcb7])
    shade(x,z,s*.94)
  }
  // Short, wind-swept ground cover with a clear centre on every path.
  for(let i=0;i<580;i++) {
    const a=rand(0,TAU),r=i<240?rand(11.1,21):rand(18,53)
    const x=cos(a)*r,z=sin(a)*r
    if(path(x,z)<1.51 || !space(x,z,.09))continue
    const s=rand(.27,.64)
    for(let j=0;j<3;j++){
      const u=x+rand(-.37,.37),v=z+rand(-.31,.31)
      tufts.push([onLand(u,v),s*rand(.7,1.26),j*2.4+a,j===1?0xffe680:0xadef99])
    }
    if(i%3===1)posies.push([onLand(x,z),s*1.73,a,0xffbc9e])
  }
  scatter(palm,palms,.019,true)
  scatter(pine,wood,.009,true)
  scatter(fern,tufts,.14)
  scatter(blossom,posies,.12)
  scatter(stone,pebbles)
  mount(rock).castShadow=true
  mount(tree).castShadow=true
  mount(petals)
  mount(gilt,light)
  const shadows=new THREE.BufferGeometry()
  shadows.setAttribute('position',new THREE.Float32BufferAttribute(shadowP,3))
  shadows.setAttribute('color',new THREE.Float32BufferAttribute(shadowC,4))
  mount(shadows,new THREE.MeshBasicMaterial({
    side:THREE.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
  }))
  // Gliding shorebirds and falling sparks mark the wind direction.
  const birds=new Carve()
  for(let i=0;i<13;i++){
    const p=polar(rand(16,49),rand(0,TAU),rand(11,21))
    for(const sign of [-1,1]) {
      const wing=add(p,V(.62*sign,.32,.09))
      birds.face(p,wing,add(p,V(0,.02,.31)),0x445454,0xffeacc,0xbdc6b2)
      birds.face(wing,add(p,V(1.23*sign,.21,.13)),add(wing,V(0,0,.17)),0xfff3d3)
    }
  }
  const flock=mount(birds,light)
  const seeds=new Float32Array(213*3)
  for(let i=0;i<213;i++){
    const a=rand(0,TAU),r=rand(11,46),x=cos(a)*r,z=sin(a)*r
    seeds.set([x,ground(x,z)+rand(.35,4.7),z],i*3)
  }
  const specks=new THREE.BufferGeometry()
  specks.setAttribute('position',new THREE.BufferAttribute(seeds,3))
  const halo=new Uint8Array(16*16*4)
  for(let i=0;i<16*16;i++){
    const k=1-clamp(hypot(i%16-7.5,floor(i/16)-7.5)/7.5)
    halo.set([255,255,255,255*k*k],i*4)
  }
  const sprite=new THREE.DataTexture(halo,16,16)
  sprite.magFilter=THREE.LinearFilter
  sprite.needsUpdate=true
  const motes=new THREE.Points(specks,new THREE.PointsMaterial({map:sprite,size:.13,color:0xffe293,transparent:true,opacity:.88,depthWrite:false}))
  group.add(motes)
  function update(t,tide=0,moonlit=false) {
    night.value=moonlit?1:0
    clock.value=t
    flood.value=3*clamp(tide)
    flock.rotation.y=t*.083
    flock.position.y=sin(t*.83)*.67
    motes.position.set(.68*sin(t*.39),.37*sin(t*.96),.29*cos(t*.71))
  }
  return {group,ground,resolve,update}
}

