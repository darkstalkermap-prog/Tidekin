const {atan2, cos, exp, hypot, max, min, PI, sin}=Math
const clip=(n,lo,hi)=>min(hi,max(lo,n))
const wrap=a=>atan2(sin(a),cos(a))
const bare={}

// Each Shellback keeps its own position and pace, even when a camera swings
// through the herd. A meadow current guides it back after a detour.
export function createHerd(shells,island,place,dist) {
  const starts=[[4.35,13.4],[-16,-5.1],[15,-8.6]]
  const herd=shells.map((animal,i)=>{
    const p=starts[i] || [20*sin(i*2.4),20*cos(i*2.4)]
    const scale=[.88,1.01,.95][i%3]
    animal.root.scale.setScalar(scale)
    return {animal,scale,p:island.resolve(...p),yaw:atan2(p[1],-p[0]),speed:0,
      lean:0,pitch:0,alert:0,side:i%2 ? -1 : 1,clock:i*4.73,blocked:0}
  })
  let lastX,lastZ
  // The island solver already includes a shoulder radius. Probing along
  // the spine covers the muzzle and tail as the animal rounds a trunk.
  function clear(x,z,yaw,scale) {
    const dx=sin(yaw)*scale, dz=cos(yaw)*scale
    for (const d of [.93,-.86,.44,-.4,0]) {
      const u=x+dx*d, w=z+dz*d, q=island.resolve(u,w)
      x+=q[0]-u
      z+=q[1]-w
    }
    return [x,z]
  }
  return function update(dt,elapsed,mode,s,camera,partner,pip) {
    for (const h of herd) h.animal.root.visible=mode==='shore'
    if (mode!=='shore') { lastX=lastZ=undefined; return }
    const step=clip(dt,0,.075), [px,pz]=s.pos
    const eye=camera.position, ax=eye.x-px, az=eye.z-pz, length2=ax*ax+az*az
    const vx=(px-(lastX??px))/(step||1), vz=(pz-(lastZ??pz))/(step||1)
    const sprint=hypot(vx,vz)
    const anticipate=sprint<15 ? .42 : 0
    lastX=px
    lastZ=pz
    const bodies=[[px,pz,2.18,5.3]]
    for (const friend of [partner,pip]) {
      const {position,scale,visible}=friend.root
      if (visible) bodies.push([position.x,position.z,1.02+scale.x,4.4])
    }
    for (const hunter of s.hunters || [])
      if (hunter.hp>0) bodies.push([...hunter.pos,2.3,6.2])
    for (let i=0;i<(s.towers||0);i++) bodies.push([i?3.1:-3.1,38,2.8,4.1])
    for (const [i,h] of herd.entries()) {
      const {animal,p,scale}=h, [x,z]=p, radius=hypot(x,z)
      h.clock+=step
      const feed=h.clock%(12.8+i*1.31)
      const axis=atan2(x,z)+PI/2
      const bank=17.2+2.67*sin(.32*h.clock+i)+i*1.55
      const stroll=axis+clip((radius-bank)*.38,-1.29,1.29)+.2*sin(h.clock*1.21)
      let dx=sin(stroll), dz=cos(stroll), alert=0
      function deter(u,w,range,strength) {
        const a=x-u,b=z-w,d=hypot(a,b)
        if (d>=range) return
        const pressure=1-d/range
        const push=strength*pressure*pressure
        dx+=push*(d>.001 ? a/d : h.side)
        dz+=push*(d>.001 ? b/d : 0)
        alert=max(alert,pressure)
      }
      for (const [u,w,,range] of bodies) deter(u,w,range,7)
      for (const mate of herd) if (mate!==h) deter(...mate.p,3.8,8)
      // A running family approaches faster than a grazer can turn. Step
      // sideways out of the predicted track before the two bodies meet.
      if (dist(p,s.pos)<7.5) {
        const ahead=clip(((x-px)*vx+(z-pz)*vz)/(vx*vx+vz*vz || 1),0,anticipate)
        if (ahead>0 && sprint>.05) {
          deter(px+vx*ahead,pz+vz*ahead,3.7,8)
          const across=((x-px)*vz-(z-pz)*vx)/sprint
          const side=Math.sign(across) || h.side
          const dodge=clip((3.95-Math.abs(across))*.48,0,1.48)
          dx+=side*vz*ahead*dodge
          dz-=side*vx*ahead*dodge
        }
      }
      const along=clip(((x-px)*ax+(z-pz)*az)/(length2||1),0,1)
      deter(eye.x,eye.z,3.95,8)
      // Prefer an open sight line along the orbit arm. The lens itself
      // has no collision response, so a fast camera never flings an animal.
      if (along>0 && along<1) deter(px+ax*along,pz+az*along,2.34,6)
      if (radius<13.65) deter(0,0,14.1,38)

      // Feel for a solid obstacle in advance and commit to passing one side.
      const course=atan2(dx,dz), probe=scale*(1.65+.13*h.speed)
      const u=x+probe*sin(course),w=z+probe*cos(course)
      const q=island.resolve(u,w), outwardX=q[0]-u, outwardZ=q[1]-w
      const depth=hypot(outwardX,outwardZ)
      h.blocked=max(0,h.blocked-step)
      let desired=course
      if (depth>.003) {
        const normal=atan2(outwardX,outwardZ)
        if (!h.blocked) h.side=Math.sign(wrap(course-normal)) || h.side
        h.blocked=.66
        desired=normal+h.side*1.34
      }
      h.alert=max(h.alert-step*.41,alert)
      const fleeing=h.alert>.25
      const feeding=!fleeing && feed>8.2+i*1.31
      const angle=wrap(desired-h.yaw)
      const turn=clip(angle,-1,1)*(fleeing ? 6.3 : 3.1)
      const yaw=h.yaw+(feeding ? 0 : turn*step)
      const speed=feeding ? 0 : fleeing ? 3.9+min(1.7,h.alert*2) : 1.62+.21*sin(h.clock*1.35)
      h.speed+=(speed*max(.12,cos(angle))-h.speed)*(1-exp(-step*(fleeing ? 11 : 6)))
      let nx=x+sin(yaw)*step*h.speed, nz=z+cos(yaw)*step*h.speed
      const stride=step*(anticipate ? clip(sprint+2,7.4,11.4) : 7.4)
      function separate(a,b,gap) {
        const dx=nx-a,dz=nz-b,d=hypot(dx,dz)
        if (d>=gap) return
        const push=min(gap-d,stride)
        nx+=push*(d>.001 ? dx/d : sin(yaw))
        nz+=push*(d>.001 ? dz/d : cos(yaw))
      }
      for (const [a,b,gap] of bodies) separate(a,b,gap)
      for (const mate of herd) if (mate!==h) separate(...mate.p,1.11*(scale+mate.scale))
      // Reject turns that would swing the hindquarters hard into a rock.
      const travel=hypot(nx-x,nz-z)
      if (travel>stride) {
        nx=x+(nx-x)*stride/travel
        nz=z+(nz-z)*stride/travel
      }
      const next=clear(nx,nz,yaw,scale)
      if (dist(next,p)<=stride+step*.7+.0001) {
        h.p=next
        h.yaw=yaw
      }
      const pace=dist(p,h.p)/(step||1)
      const afloat=island.ground(...h.p)<(s.tide||0)*3-.37
      const a=sin(h.yaw)*.55*scale, b=cos(h.yaw)*.55*scale
      const level=(dx,dz)=>island.ground(h.p[0]+dx,h.p[1]+dz)
      const grade=afloat ? 0 : atan2(level(a,b)-level(-a,-b),1.1*scale)
      const slope=afloat ? 0 : atan2(level(b,-a)-level(-b,a),1.1*scale)
      h.pitch+=(-clip(grade,-.48,.48)-h.pitch)*(1-exp(-16*step))
      h.lean+=(clip(slope,-.27,.27)-h.lean)*(1-exp(-14*step))
      place(animal,h.p)
      animal.root.rotation.set(h.pitch,h.yaw,h.lean,'YXZ')
      const action=pace>2.94 ? 'run' : pace>.24 ? 'walk' : feeding ? 'feed' : 'idle'
      animal.update(step,action,bare,elapsed)
    }
  }
}
