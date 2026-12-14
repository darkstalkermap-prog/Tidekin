import * as T from 'three'
import {animal} from './animal.js'

const {sin,cos,PI,max,min,abs}=Math
const tau=PI*2
const V=T.Vector3
const {clamp}=T.MathUtils
const roles=['legs','armor','fins','wings']
const tones=[0xffb957,0xff9a54,0x50fbdc,0xffda74]

function seeded(seed) {
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}

// A soft late-afternoon backdrop behind the model. Draw it once, offscreen.
// The blurred trunks at the edges keep the silhouette easy to read.
function glade() {
  const canvas=document.createElement('canvas')
  const w=canvas.width=960, h=canvas.height=560
  const g=canvas.getContext('2d'), rand=seeded(7531)
  const gradient=g.createLinearGradient(0,0,0,h)
  ;['#365754','#8bb99b','#ffdf92','#548f78','#10383e'].forEach((c,i)=>gradient.addColorStop(i/4,c))
  g.fillStyle=gradient
  g.fillRect(0,0,w,h)
  const sun=g.createRadialGradient(693,104,0,693,104,361)
  sun.addColorStop(0,'#fff5bd')
  sun.addColorStop(.43,'#ffe49699')
  sun.addColorStop(1,'#ffd67900')
  g.fillStyle=sun
  g.fillRect(0,0,w,h)
  const ellipse=(x,y,rx,ry,color,spin=0)=>{
    g.fillStyle=color
    g.beginPath()
    g.ellipse(x,y,rx,ry,spin,0,tau)
    g.fill()
  }
  g.save()
  g.filter='blur(7px)'
  for(let layer=0;layer<3;layer++) {
    const dark=['#5786774f','#2b64596b','#123f3d98'][layer]
    for(let i=0;i<14;i++) {
      const x=i%2 ? -20+rand()*(605-layer*225) : w+20-rand()*(605-layer*225)
      const radius=9+rand()*8+layer*5
      g.strokeStyle=dark
      g.lineWidth=radius
      g.beginPath()
      g.moveTo(x,400)
      g.quadraticCurveTo(x+rand()*110-55,220,x-40,-50)
      g.stroke()
      for(let j=0;j<5;j++) {
        ellipse(x-75+rand()*139,-62+rand()*156,65,41,dark,rand()*.8-.4)
      }
    }
    for(let i=0;i<39;i++) {
      ellipse(rand()*w,349+layer*52+rand()*67,129,31+rand()*25,dark,rand()*.19-.09)
    }
  }
  for(let i=0;i<7;i++) {
    const x=530+rand()*300
    g.fillStyle='#ffeb9c17'
    g.beginPath()
    g.moveTo(x,-30)
    g.lineTo(x-345,406)
    g.lineTo(x-253,406)
    g.lineTo(x+28,-30)
    g.fill()
  }
  g.restore()
  for(let i=0;i<120;i++) {
    const x=rand()*w, y=rand()*h
    const big=rand()>.6
    const radius=big ? 4+rand()*11 : 1+rand()*2
    ellipse(x,y,radius,radius,big?'#fff4a919':'#fffac47b')
  }
  const shade=g.createRadialGradient(w/2,211,165,w/2,211,534)
  shade.addColorStop(0,'#0b242900')
  shade.addColorStop(1,'#03202ae3')
  g.fillStyle=shade
  g.fillRect(0,0,w,h)
  const bg=new T.CanvasTexture(canvas)
  bg.colorSpace=T.SRGBColorSpace
  return bg
}

function pedestal(stage) {
  const rand=seeded(821)
  // Layers of slate capped by a thin mat of moss. Keep the middle plane
  // flat so the foot samples used by the walking rig still land on it.
  const stone=new T.CylinderGeometry(1.37,1.19,.38,54,9)
  const verts=stone.getAttribute('position'), color=new T.Color()
  const colors=[]
  for(let i=0;i<verts.count;i++) {
    let x=verts.getX(i), y=verts.getY(i)-.19, z=verts.getZ(i)
    const a=Math.atan2(z,x)
    const edge=1+.029*sin(3*a+.3)+.019*cos(11*a)+.012*sin(19*a)+.016*sin(35*y)
    if(Math.hypot(x,z)>.9){
      y-=.015+.008*sin(13*a)
      x*=edge; z*=edge
    }
    verts.setXYZ(i,x,y,z)
    color.setHex(y>-.048?0x587343:y>-.104?0x455644:y>-.19?0x2d4842:0x1c3637)
    color.multiplyScalar(.82+rand()*.35)
    colors.push(color.r,color.g,color.b)
  }
  stone.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  stone.computeVertexNormals()
  const matte=new T.MeshLambertMaterial({vertexColors:true})
  const ledge=new T.Mesh(stone,matte)
  ledge.receiveShadow=true
  stage.add(ledge)
  const sand=new T.RingGeometry(0,1.31,74,13)
  sand.rotateX(-PI/2)
  const base=sand.getAttribute('position'), ground=[]
  const ochre=new T.Color(0xb39c67), leaf=new T.Color(0x789655)
  for(let i=0;i<base.count;i++){
    const x=base.getX(i),z=base.getZ(i),r=Math.hypot(x,z)
    const edge=clamp((r-.48)*1.7,0,1)
    const shadow=1-.59*Math.exp(-6.3*x*x-2.5*z*z)
    color.copy(ochre).lerp(leaf,edge).multiplyScalar(shadow*(.76+rand()*.32))
    ground.push(color.r,color.g,color.b)
    base.setY(i,.001-edge*(.007+rand()*.009))
  }
  sand.setAttribute('color',new T.Float32BufferAttribute(ground,3))
  const floor=new T.Mesh(sand,matte)
  floor.receiveShadow=true
  stage.add(floor)

  const clumps=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),174)
  const blade=new T.Object3D()
  let count=0
  function add(x,z,y,sx,sy,sz,tilt,heading,dye){
    blade.position.set(x,y,z)
    blade.rotation.set(tilt,heading,0,'YXZ')
    blade.scale.set(sx,sy,sz)
    blade.updateMatrix()
    clumps.setMatrixAt(count,blade.matrix)
    clumps.setColorAt(count++,color.setHex(dye))
  }
  for(let i=0;i<29;i++){
    const a=tau*i/29, r=1.14+.18*rand(), x=cos(a)*r, z=sin(a)*r
    add(x,z,-.026,.061+rand()*.092,.074,.09,0,-a,i%3?0x376144:0x3e5146)
    for(let j=0;j<4;j++){
      const h=.039+.052*rand(),b=j*2.4
      add(x+.035*sin(b),z+.035*cos(b),h*.45,.023,h,.012,.42+rand()*.83,b,j%2?0x559556:0x95ba59)
    }
    if(i%3===0)add(x,z,.105,.029,.041,.027,.38,-a,i%2?0xffac44:0xffedac)
  }
  clumps.count=count
  stage.add(clumps)
}

function lights(scene) {
  scene.add(new T.HemisphereLight(0xfff4e0,0xb4dede,1.57))
  const key=new T.DirectionalLight(0xffe4b3,2.47)
  key.position.set(3.5,5,3)
  key.castShadow=true
  key.shadow.mapSize.set(512,512)
  Object.assign(key.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.normalBias=.009
  key.shadow.bias=-.00056
  scene.add(key)
  const edge=new T.DirectionalLight(0xffcb77,3.11)
  edge.position.set(.24,2,-4)
  const fill=new T.DirectionalLight(0xa1ecfe,.93)
  fill.position.set(-3,.65,2)
  scene.add(edge,fill)
}

// Read the existing skin weights to pick out the changing body parts. The
// material and attribute used by this little pulse belong to the preview
// alone, so inspecting a mutation never changes the family on the coast.
function displayParts() {
  const cached=new WeakMap()
  const focus={value:new T.Vector4()}
  const sheen={value:new T.Color()}
  const patterns=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/, /^(Ram|Shield|Plate)/, /^(Gill|Tip|Web)/, /^Sail/]
  function highlight(part) {
    if(!part.isSkinnedMesh)return
    let pair=cached.get(part.geometry)
    if(!pair){
      const geometry=part.geometry.clone()
      const material=part.material.clone()
      const ids=geometry.attributes.skinIndex, weights=geometry.attributes.skinWeight
      const linked=part.skeleton.bones.map(b=>patterns.findIndex(re=>re.test(b.name)))
      const marks=new Float32Array(ids.count*4)
      for(let i=0;i<ids.count;i++)for(let j=0;j<4;j++){
        const k=linked[ids.getComponent(i,j)]
        if(k>=0)marks[4*i+k]+=weights.getComponent(i,j)
      }
      geometry.setAttribute('traitLink',new T.BufferAttribute(marks,4))
      material.onBeforeCompile=shader=>{
        shader.uniforms.traitFocus=focus
        shader.uniforms.traitLight=sheen
        shader.vertexShader='attribute vec4 traitLink; varying vec4 marking;\n'+
          shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmarking=traitLink;')
        shader.fragmentShader='varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;\n'+
          shader.fragmentShader.replace('#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=traitLight*dot(marking,traitFocus);')
      }
      pair={geometry,material}
      cached.set(part.geometry,pair)
    }
    part.geometry=pair.geometry
    part.material=pair.material
  }
  return {
    highlight,
    glow(index,time){
      focus.value.set(0,0,0,0).setComponent(index,1)
      const pulse=(.078+.233*Math.exp(-time*1.79)+.052*cos(time*3.4))*(index===0?.61:1)
      sheen.value.setHex(tones[index]).multiplyScalar(pulse)
    }
  }
}

// Measure a sample of posed vertices in camera space. Both views share the
// same framing, including the optional Starfall fans and the raised tail.
function measure() {
  const point=new V(), box=new T.Box3(), matrix=new T.Matrix4(), instance=new T.Matrix4()
  const sample=(model,camera)=>{
    box.makeEmpty()
    // The skinned mesh refreshes its inverse bind matrix in updateMatrixWorld.
    // Include the turntable before sampling, even on the very first frame.
    model.parent.updateMatrixWorld(true)
    model.traverseVisible(o=>{
      if(!o.isMesh)return
      const attr=o.geometry.attributes.position
      if(o.isInstancedMesh){
        for(let k=0;k<o.count;k++){
          o.getMatrixAt(k,instance)
          matrix.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld).multiply(instance)
          for(let j=0;j<attr.count;j+=4)box.expandByPoint(point.fromBufferAttribute(attr,j).applyMatrix4(matrix))
        }
      }else{
        matrix.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld)
        for(let i=0;i<attr.count;i+=9)box.expandByPoint(o.getVertexPosition(i,point).applyMatrix4(matrix))
      }
    })
    return box
  }
  return sample
}

export function createPreview() {
  const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-2,2,1,-1,.1,16)
  camera.position.set(0,1.13,6)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  scene.background=glade()
  const stage=new T.Group()
  scene.add(stage)
  lights(scene)
  pedestal(stage)
  const parts=displayParts(), bounds=measure()
  let canvas,ctx,events,drag=null,angle=0,clock=0,age=0,wait=0
  let family='',choice='',current,next,nextRank,previousCompare,view=null

  function detach(){
    events?.abort()
    events=null
    drag=null
    canvas=ctx=null
  }
  function bind(element){
    detach()
    canvas=element
    ctx=element.getContext('2d')
    events=new AbortController()
    const options={signal:events.signal}
    element.style.touchAction='pan-y'
    element.style.cursor='grab'
    element.addEventListener('pointerdown',e=>{
      if(!e.isPrimary)return
      drag={id:e.pointerId,start:e.clientX,angle}
      element.setPointerCapture(e.pointerId)
      element.style.cursor='grabbing'
    },options)
    element.addEventListener('pointermove',e=>{
      if(drag?.id===e.pointerId) angle=drag.angle+(e.clientX-drag.start)*tau/max(1,element.clientWidth)
    },options)
    element.addEventListener('lostpointercapture',()=>{
      drag=null
      element.style.cursor='grab'
    },options)
  }
  function remove(rig){
    if(!rig)return
    stage.remove(rig.root)
    const seen=new Set()
    rig.root.traverse(o=>{
      if(o.isSkinnedMesh && !seen.has(o.skeleton)){
        seen.add(o.skeleton)
        o.skeleton.dispose()
      }else if(o.isInstancedMesh)o.dispose()
    })
  }
  function reset(){
    detach()
    clock=age=angle=wait=0
    previousCompare=undefined
    view=null
  }

  function render(element,dt,rank,trait,compare=false){
    if(!element)return
    const width=element.clientWidth, height=element.clientHeight
    if(!width || !height)return
    const quality=min(2,max(1.5,window.devicePixelRatio||1),960/width)
    const w=Math.round(width*quality),h=Math.round(height*quality)
    const familyKey=roles.concat('star').map(name=>rank[name]||0).join(',')
    const changed=familyKey!==family || choice!==trait
    const resize=canvas!==element || element.width!==w || element.height!==h
    wait+=clamp(Number(dt)||0,0,.12)
    if(!resize && !changed && previousCompare===compare && wait<1/24)return
    const delta=wait
    wait=0
    clock+=delta
    if(canvas!==element)bind(element)
    if(resize){
      element.width=w
      element.height=h
      renderer.setSize(w,h,false)
      view=null
    }
    if(changed){
      family=familyKey
      choice=trait
      remove(current)
      remove(next)
      current=animal('reed')
      next=animal('reed')
      next.root.traverse(parts.highlight)
      stage.add(current.root,next.root)
      nextRank={...rank,[trait]:min(3,(rank[trait]||0)+1)}
    }
    age=changed || previousCompare!==compare ? 0 : age+delta
    previousCompare=compare
    // Keep both idle clips in phase so the pose stays put when comparing.
    current.update(delta,'idle',rank,clock)
    next.update(delta,'idle',nextRank,clock)
    const index=max(0,roles.indexOf(trait))
    const bearing=[1.05,.91,.94,1.13][index]
    stage.rotation.y=bearing+angle+.079*sin(clock*.71)
    parts.glow(index,age)
    next.root.visible=true
    const box=bounds(next.root,camera)
    current.root.visible=compare
    next.root.visible=!compare
    const aspect=w/h
    const wide=max(1.89,(box.max.x-box.min.x)/.85,(box.max.y-box.min.y)*aspect/.745)
    const x=(box.max.x+box.min.x)/2
    const y=(box.max.y+box.min.y)/2-wide/aspect*.045
    if(!view || drag || changed)view={x,y,wide}
    else {
      const response=1-Math.exp(-delta*7)
      view.x+=(x-view.x)*response
      view.y+=(y-view.y)*response
      view.wide+=(wide-view.wide)*response
    }
    view.wide=max(view.wide,
      max(view.x-box.min.x,box.max.x-view.x)*2.15,
      max(view.y-box.min.y,box.max.y-view.y)*aspect*2.18)
    camera.left=view.x-view.wide/2
    camera.right=view.x+view.wide/2
    camera.top=view.y+view.wide/aspect/2
    camera.bottom=view.y-view.wide/aspect/2
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    ctx.drawImage(renderer.domElement,0,0,w,h)
  }
  return {render,reset}
}
