import * as T from 'three'
import {ground} from './world.js'

const {sin,cos,PI,sqrt,min,max,floor}=Math
const counts=[{rain:620,rings:38,motes:96},{rain:1050,rings:66,motes:170},{rain:1520,rings:94,motes:240}]
const clamp=x=>min(1,max(0,x))
const wrap=x=>x-32*floor(x/32+.5)

// A fixed field of drops wraps around the observer in world space. Each
// streak projects along its velocity even as the camera turns or pitches.
function shower(root,random){
 const clock={value:0}
 function batch(name,capacity,order,vertex,fragment){
   const g=new T.InstancedBufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
   g.setIndex([0,1,2,1,3,2])
   const seeds=Float32Array.from({length:capacity*4},random)
   g.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4))
   const varying='varying vec2 local; varying float alpha;'
   const mat=new T.ShaderMaterial({
     transparent:true,depthWrite:false,uniforms:{clock},
     vertexShader:varying+'uniform float clock; attribute vec4 seed; void main(){local=position.xy;'+vertex+'}',
     fragmentShader:varying+'void main(){'+fragment+'\n#include <colorspace_fragment>\n}'
   })
   const mesh=new T.Mesh(g,mat)
   mesh.frustumCulled=false
   mesh.name=name
   mesh.renderOrder=order
   root.add(mesh)
   return mesh
 }
 const rain=batch('Sun shower',1520,5,`
   vec3 box=vec3(32.,12.,32.);
   vec3 velocity=vec3(1.42,-7.2-3.8*seed.w,.45);
   vec3 d=mod(seed.xyz*box+clock*velocity-cameraPosition+.5*box,box)-.5*box;
   vec4 p=viewMatrix*vec4(d+cameraPosition,1.);
   vec3 v=mat3(viewMatrix)*velocity;
   vec2 direction=v.xy-v.z*p.xy/min(-1.4,p.z);
   vec2 side=vec2(direction.y,-direction.x)/max(.01,length(direction));
   alpha=smoothstep(1.4,4.8,-p.z)*(1.-smoothstep(9.,16.,length(d)))
        *(1.-smoothstep(4.3,6.,abs(d.y)))*(.23+.22*seed.w);
   p.xy+=side*local.x*(.006-.00068*p.z)+direction*local.y*.017;
   gl_Position=projectionMatrix*p;
 `,`
   float fade=(1.-abs(local.x))*(1.-local.y*local.y);
   gl_FragColor=vec4(.76,.93,.99,alpha*fade);
 `)
 // Droplet impacts stay inside the pond's shallow rim. The wavefront
 // widens and fades before the next impact moves to another location.
 const rings=batch('Rain on the pond',94,3,`
   float cycle=clock*(1.1+.68*seed.w)+seed.z;
   float age=fract(cycle);
   vec2 uv=fract(seed.xy+floor(cycle)*vec2(.381966,.754878));
   float angle=uv.x*6.283185;
   vec2 center=vec2(cos(angle),sin(angle))*sqrt(uv.y)*8.39;
   float radius=.047+(.28+.17*seed.w)*age*(1.34-.34*age);
   vec2 p=center+vec2(position.x,-position.y)*radius;
   gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.016,p.y,1.);
   alpha=.55*(1.-age)*(1.-smoothstep(12.,32.,gl_Position.w));
 `,`
   float r=length(local);
   float edge=max(.065,fwidth(r));
   float crest=1.-smoothstep(.0,edge+.065,abs(r-.84));
   float trough=1.-smoothstep(.0,edge+.065,abs(r-.68));
   gl_FragColor=vec4(mix(vec3(.018,.16,.21),vec3(.88,1.,.91),crest),
                     alpha*(crest+.58*trough)*min(1.,.22/edge));
 `)
 return (t,camera,quality)=>{
   clock.value=t
   rain.geometry.instanceCount=quality.rain
   rings.visible=camera.position.x**2+camera.position.z**2<42**2
   rings.geometry.instanceCount=quality.rings
 }
}

function autumn(root,random){
 const blade=new T.BufferGeometry()
 blade.setAttribute('position',new T.Float32BufferAttribute([
    0,0,-1, -.08,.06,-.69, .08,.06,-.69,
   -.42,.13,-.21, .01,-.04,-.24, .48,.18,-.28,
   -.31,.12,.42, .05,-.01,.39, .35,.02,.33, .07,.26,1
 ],3))
 blade.setIndex([0,1,2,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8])
 blade.computeVertexNormals()
 const leaves=new T.InstancedMesh(blade,new T.MeshLambertMaterial({side:T.DoubleSide}),110)
 leaves.name='Autumn gusts'
 leaves.instanceMatrix.setUsage(T.DynamicDrawUsage)
 leaves.frustumCulled=false
 const colors=[0xe9a132,0xad5328,0xcd721b,0xe7bd49,0xa39237].map(c=>new T.Color(c))
 for(let i=0;i<110;i++)leaves.setColorAt(i,colors[i%colors.length])
 const dust=new T.BufferGeometry()
 const seeds=new T.BufferAttribute(new Float32Array(130*3),3).setUsage(T.DynamicDrawUsage)
 dust.setAttribute('position',seeds)
 const pollen=new T.Points(dust,new T.PointsMaterial({
   color:0xffebae,size:.053,transparent:true,opacity:.63,depthWrite:false
 }))
 pollen.material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     diffuseColor.a*=1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
     #include <opaque_fragment>
   `)
 }
 pollen.frustumCulled=false
 pollen.name='Windborne pollen'
 pollen.renderOrder=4
 root.add(leaves,pollen)
 const motes=Array.from({length:240},()=>({
   x:32*random(),z:32*random(),h:random(),phase:2*PI*random(),size:.078+.077*random()
 }))
 const tmp=new T.Object3D()
 return (t,camera,quality)=>{
   const count=quality.motes,eye=camera.position
   const gust=2.44*t+1.03*sin(1.27*t)+.33*sin(2.18*t)
   let n=0,m=0
   for(let i=0;i<count;i++){
     const a=motes[i],leaf=i%2===0&&n<110
     const sweep=.94*t+a.phase
     const dx=wrap(a.x+gust+.56*sin(sweep)-eye.x)
     const dz=wrap(a.z+.32*gust+1.07*cos(sweep)-eye.z)
     const range=sqrt(dx*dx+dz*dz)
     const fade=clamp((range-1.6)*.53)*clamp((16-range)*.38)
     const x=eye.x+dx,z=eye.z+dz
     const y=max(0,ground(x,z))+.32+4.2*a.h*a.h+.24*sin(1.9*sweep)+.56*(1+cos(1.37*t-.31*x))
     if(leaf){
       const spin=a.phase+t*(1.7+a.size*9)
       tmp.position.set(x,y,z)
       tmp.rotation.set(.55*sin(1.55*spin),spin,1.13*cos(spin*.79))
       tmp.scale.setScalar(a.size*max(.0001,fade))
       tmp.updateMatrix()
       leaves.setMatrixAt(n++,tmp.matrix)
     }else if(fade>.38)seeds.setXYZ(m++,x,y,z)
   }
   leaves.count=n
   leaves.instanceMatrix.needsUpdate=true
   dust.setDrawRange(0,m)
   seeds.needsUpdate=true
 }
}

export function weather(scene){
 let seed=0xa8472
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const rain=new T.Group(),wind=new T.Group()
 rain.visible=wind.visible=false
 scene.add(rain,wind)
 const fall=shower(rain,random),drift=autumn(wind,random)
 return {update(dt,time,camera,season,quality=1){
   rain.visible=season==='rain'
   wind.visible=season==='wind'
   const density=counts[quality]||counts[1]
   if(rain.visible)fall(time,camera,density)
   if(wind.visible)drift(time,camera,density)
 }}
}
