import * as T from 'three'
import {colors,pearls,closest} from './rush.js'
import {dist} from './campaign.js'

const tau=Math.PI*2
const {max,sin,cos}=Math
export function shoreline(scene,ground){
 const group=new T.Group()
 scene.add(group)
 const plain=(color,opacity=1)=>new T.MeshBasicMaterial({color,side:T.DoubleSide,transparent:true,opacity,depthWrite:false})
 function mesh(root,g,m){
   const node=new T.Mesh(g,m)
   root.add(node)
   return node
 }
 const core=new T.ShaderMaterial({
  uniforms:{tint:{value:new T.Color(colors[0])}},
  vertexShader:`varying vec3 n;
    void main(){
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`uniform vec3 tint;
    varying vec3 n;
    void main(){
     vec3 q=normalize(n);
     float light=dot(q,normalize(vec3(-.52,.83,.55)));
     float rim=pow(1.-max(0.,q.z),2.);
     float spec=pow(max(0.,dot(q,normalize(vec3(-.42,.53,1.)))),56.);
     float under=pow(max(0.,dot(q,normalize(vec3(.14,-1.,.35)))),4.);
     vec3 color=tint*(.38+.72*max(0.,light)+1.6*under)+vec3(.9,1.,1.)*(.035+spec+rim*.92);
     gl_FragColor=vec4(color,1.);
     #include <colorspace_fragment>
    }`
 })
 const rim=plain(0xfff4c2,.94),pool=plain(0xffce4f,.92)
 const sphere=new T.SphereGeometry(.52,24,18), ring=new T.TorusGeometry(.77,.031,6,42)
 const disc=new T.RingGeometry(.83,.94,42).rotateX(-Math.PI/2)
 const board=document.createElement('canvas');board.width=board.height=96
 const c=board.getContext('2d'),fade=c.createRadialGradient(48,48,0,48,48,48)
 fade.addColorStop(0,'#fff');fade.addColorStop(.24,'rgba(255,255,255,.95)')
 fade.addColorStop(.61,'rgba(255,255,255,.22)');fade.addColorStop(1,'rgba(255,255,255,0)')
 c.fillStyle=fade;c.fillRect(0,0,96,96)
 const glow=new T.SpriteMaterial({map:new T.CanvasTexture(board),depthWrite:false,transparent:true,opacity:.65,blending:T.AdditiveBlending})
 const jewels=Array.from({length:8},()=>{
   const orb=new T.Group();group.add(orb)
   const gem=mesh(orb,sphere,core)
   const arc=mesh(orb,ring,rim)
   const moon=mesh(orb,new T.OctahedronGeometry(.105),rim)
   const wake=mesh(group,disc,pool)
   const mist=new T.Sprite(glow);orb.add(mist);mist.scale.setScalar(3.75)
   return {orb,gem,arc,moon,wake}
 })
 // Steer toward an off-screen pearl without sacrificing manual control.
 const arrow=new T.Shape()
 arrow.moveTo(-.42,-.27);arrow.lineTo(0,.08);arrow.lineTo(.42,-.27)
 arrow.lineTo(.32,-.4);arrow.lineTo(0,-.16);arrow.lineTo(-.32,-.4);arrow.closePath()
 const wing=new T.ShapeGeometry(arrow).rotateX(-Math.PI/2)
 const trail=Array.from({length:3},()=>{
   const glyph=mesh(group,wing,plain(0xfff5c4))
   const border=mesh(glyph,wing,plain(0x043534,.8))
   border.scale.set(1.24,1,1.35);border.position.y=-.026
   glyph.renderOrder=3;border.renderOrder=2
   return glyph
 })
 const gate=new T.Group()
 group.add(gate)
 const beam=mesh(gate,new T.CylinderGeometry(.51,1.85,7,32,1,true),plain(0x67ffc9,.21));beam.position.y=3.5
 for(let i=0;i<3;i++){
   const halo=mesh(gate,disc,i===2?rim:pool)
   halo.scale.setScalar(2.15-.34*i)
   halo.position.y=.08+i*.24
 }
 const scallop=new T.BufferGeometry(),segments=128
 const points=new T.BufferAttribute(new Float32Array((segments+1)*9),3)
 points.setUsage(T.DynamicDrawUsage)
 scallop.setAttribute('position',points)
 const index=[]
 for(let i=0;i<segments;i++)for(let j=0;j<2;j++){
   const a=i*3+j
   index.push(a,a+1,a+3,a+1,a+4,a+3)
 }
 scallop.setIndex(index)
 const wave=mesh(group,scallop,plain(0x8cffff,.81))
 wave.frustumCulled=false
 const lanes=Array.from({length:5},()=>{
   const lane=new T.Group()
   group.add(lane)
   const plate=mesh(lane,new T.PlaneGeometry(1.95,1).rotateX(-Math.PI/2),plain(0xff3d1d,.49))
   const fill=mesh(lane,new T.PlaneGeometry(1.15,1).rotateX(-Math.PI/2),plain(0xffd563,.95))
   for(const edge of [-1,1]){
     const stripe=mesh(lane,new T.PlaneGeometry(.09,1).rotateX(-Math.PI/2),plain(0xffefb4,.9))
     stripe.position.set(edge,0,.5)
   }
   const mark=mesh(lane,new T.RingGeometry(.91,1.07,32).rotateX(-Math.PI/2),plain(0xff6336))
   return {lane,plate,fill,mark}
 })
 function update(s,t){
   const r=s.rush,items=r?pearls(r):[]
   const y=p=>max(s.tide*3,ground(...p))+.12
   group.visible=true
   if(r){
      core.uniforms.tint.value.set(colors[r.stage])
      pool.color.set(colors[r.stage]);glow.color.copy(pool.color)
   }
   gate.visible=r?.stage===3
   const at=r&&closest(s)
   const dx=at?at[0]-s.pos[0]:0,dz=at?at[1]-s.pos[1]:0
   const length=Math.hypot(dx,dz)||1
   for(let n=0;n<trail.length;n++){
     const glyph=trail[n],d=2.05+n*.67
     glyph.visible=!!at&&length>d+1
     if(!glyph.visible)continue
     const x=s.pos[0]+d*dx/length,z=s.pos[1]+d*dz/length
     glyph.position.set(x,y([x,z])+.12,z)
     glyph.rotation.y=Math.atan2(-dx,-dz)
     glyph.material.opacity=.74+.26*cos(t*8-n*1.6)
     glyph.material.color.copy(pool.color).lerp(rim.color,.53)
   }
   for(const [i,{orb,gem,arc,moon,wake}] of jewels.entries()){
     const p=items[i]?.p
     wake.visible=orb.visible=!!p
     if(!p)continue
     const h=y(p)
     if(gate.visible)gate.position.set(p[0],h,p[1])
     orb.position.set(p[0],h+1.08+.14*sin(t*3+i*2),p[1])
     orb.scale.setScalar(gate.visible?1.5:1)
     wake.position.set(p[0],h,p[1]);wake.scale.setScalar(1.18+.15*sin(t*4+i))
     arc.rotation.set(.72+.38*sin(t+i),.25,t*.84)
     moon.position.set(.75*sin(t*2+i),.6*cos(t*2+i),.44*cos(t*2+i))
     gem.rotation.y=t
   }
   const radiusNow=r?.wave||(s.route?s.crest:0)
   wave.visible=!!radiusNow
   if(wave.visible){
     for(let i=0;i<=segments;i++){
       const a=i*tau/segments
       for(let j=0;j<3;j++){
         const radius=max(.01,radiusNow+(j-1)*.59)
         const x=sin(a)*radius,z=cos(a)*radius
         points.setXYZ(i*3+j,x,y([x,z])+(j===1?.48+.22*sin(i*.48+t*8):0),z)
       }
     }
     wave.material.color.set(r?.waveHit?0xaddeda:0x68faff)
     wave.material.opacity=r?.waveHit?.39:.88
     points.needsUpdate=true
   }
   for(const [i,{lane,plate,fill,mark}] of lanes.entries()){
     const h=s.hunters[i]
     lane.visible=h.hp>0&&h.attack>0&&!!h.aim
     if(!lane.visible)continue
     const p=h.pos,v=h.aim,d=max(.5,dist(v,p)),alpha=1-h.attack/(h.delay||1)
     const bottom=y(p)+.06
     lane.position.set(p[0],bottom,p[1])
     lane.rotation.set(-Math.atan2(y(v)+.06-bottom,d),Math.atan2(v[0]-p[0],v[1]-p[1]),0,'YXZ')
     lane.scale.z=d
     plate.position.z=.5;fill.scale.z=max(.001,alpha)
     fill.position.set(0,.025,alpha*.5)
     mark.position.z=1;mark.scale.z=1/d
     plate.material.color.set(alpha>.63?0xff210c:0xff6431)
   }
 }
 return {update,hide:()=>{group.visible=false}}
}
