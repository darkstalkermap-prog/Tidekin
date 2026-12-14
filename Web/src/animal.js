import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

const V = THREE.Vector3, Q = THREE.Quaternion, Matrix = THREE.Matrix4;
const { clamp, smoothstep } = THREE.MathUtils;
const tau = Math.PI * 2;
const kinds = ['reed', 'hunter', 'shell'];
const sources = new Map();
const coats = {
  reed: { ReedHide:0x487665, ReedSaddle:0x253e44, ReedScale:0x82a68b,
    ReedCopper:0xd8753f, ReedHorn:0x70584c, ReedBelly:0xc4be95 },
  hunter: { HunterHide:0xa94f3e, HunterScute:0x411f24, HunterHorn:0xe1a15b,
    HunterBelly:0xe5b381 },
  shell: { ReedHide:0x8a7848, ReedSaddle:0x635044, ReedScale:0xa99158,
    ReedCopper:0xd59049, ReedHorn:0x4b3828, ReedBelly:0xddd099 },
};

// Blender's procedural pigments are absent from glTF. Bake a little
// countershading and mottling into the shared vertices in bind space.
function pigment(part, kind) {
  const material = part.material;
  const color = coats[kind][material.name];
  if (color === undefined) return;
  material.color.setHex(color);
  material.roughness = .64;
  const positions = part.geometry.attributes.position;
  const tint = new Float32Array(positions.count * 3);
  // Skin-bound parts emerge from under the hide as the animal matures.
  // Use one pigment map on both the wet gill fringe and its tail paddles.
  const joints=part.geometry.attributes.skinIndex;
  const fringe=kind==='reed' && part.isSkinnedMesh && material.name==='ReedCopper' ?
    part.skeleton.bones.map(b=>/^(Gill|Web)/.test(b.name)) : null;
  const mineral=new THREE.Color(0x428e89);
  for (let i=0; i<positions.count; i++) {
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const wave=Math.sin(.34*x + .21*y + .42*Math.sin(z*.58));
    const grain=Math.sin(2.4*y - x*1.13 + .79*z);
    const value=.86 + .10*wave + .075*grain + .16*smoothstep(y,9,49);
    if (fringe && fringe[joints.getX(i)]) {
      tint[3*i]=value*mineral.r/material.color.r;
      tint[3*i+1]=value*mineral.g/material.color.g;
      tint[3*i+2]=value*mineral.b/material.color.b;
    } else {
      tint[3*i]=value; tint[3*i+1]=value; tint[3*i+2]=value+.025;
    }
  }
  part.geometry.setAttribute('color',new THREE.BufferAttribute(tint,3));
  material.vertexColors=true;
}

let loading;
export async function loadAnimals() {
  if (!loading) {
    const loader = new GLTFLoader();
    loading = Promise.all(kinds.map(async kind => {
      const data = await loader.loadAsync('./assets/'+kind+'.glb');
      data.scene.traverse(part => { if (part.isMesh) pigment(part,kind); });
      sources.set(kind,data);
    })).catch(error => { loading = null; throw error; });
  }
  await loading;
}

// X follows each ray outward. Y is its width, Z is the cupped face.
// The luminous markings are shared between relatives, not re-tessellated.
const lanterns = [];
const light = new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
function luminousBlade(type) {
  if (lanterns[type]) return lanterns[type];
  const mesh=new THREE.BufferGeometry(), vertices=[], colors=[], triangles=[];
  const steps=32, sides=12, rgb=new THREE.Color();
  for (let i=0;i<=steps;i++) for (let j=0;j<sides;j++) {
    const u=i/steps, angle=tau*j/sides;
    const a=Math.cos(angle), b=Math.sin(angle), arc=Math.sin(Math.PI*u);
    const edge=Math.abs(a), band=u-.07*edge;
    const eye=Math.hypot((u-.68)*9,edge*1.38);
    let width, depth, bow, length, dye;
    if (type===0) {
      length=57;
      width=1.8-u+3.15*smoothstep(u,.73,.89);
      width*=1-smoothstep(u,.93,1);
      depth=.89*width;
      bow=16.8*u*u-6*arc;
      dye=u>.94 ? 0xd8fffd : u>.83 || (.51<u && u<.59) ? 0x3ffff8 :
        u>.76 ? 0xffb445 : Math.cos(u*59)>.4 ? 0x093f57 : 0x0ca6b4;
    } else {
      length=type===1 ? 48 : 44;
      width=type===1 ? (5.5+3*u)*arc :
        1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*smoothstep(u,.3,1)),.75);
      depth=1.25*arc;
      bow=(type===1?2.2*arc:5.3*u*u-2*arc)+.34*width*a*a;
      dye=eye<.48 || edge>.97 || u>.94 ? 0x64fff2 :
        eye<.96 || u<.17 || (band>.32 && band<.39) ? 0x12244c :
        eye<1.12 || band>.79 ? 0xffec9b : type===1 ? 0xf39a20 : 0xff4756;
    }
    vertices.push(length*u,(width+.035)*a,bow+(depth+.035)*b);
    rgb.setHex(dye).multiplyScalar(.89+.22*b+.19*edge);
    colors.push(rgb.r,rgb.g,rgb.b);
    if (i>0) {
      const p=(i-1)*sides+j, q=(i-1)*sides+(j+1)%sides;
      triangles.push(p,q,q+sides,p,q+sides,p+sides);
    }
  }
  mesh.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  mesh.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  mesh.setIndex(triangles);
  lanterns[type]=mesh;
  return mesh;
}

const up=new V(0,1,0), forward=new V(1,0,0), behind=new V(-1,0,0), across=new V(0,0,1);
const vx=new V(), vy=new V(), vz=new V(), basis=new Matrix();
function frame(q, axis, reference, bow=false) {
  vx.copy(axis).normalize();
  if (bow) {
    vy.crossVectors(reference,vx).normalize();
    vz.crossVectors(vx,vy);
  } else {
    vz.crossVectors(vx,reference).normalize();
    vy.crossVectors(vz,vx);
  }
  return q.setFromRotationMatrix(basis.makeBasis(vx,vy,vz));
}

function makeDisplay(bones,bind) {
  const groups=['Head','Chest','Tip'].map((key,i) => {
    const batch=new THREE.InstancedMesh(luminousBlade(i),light,[2,8,9][i]);
    batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    batch.frustumCulled=false;
    batch.visible=false;
    bones[key].add(batch);
    return {batch, mount:bind[key]};
  });
  const p=new V(), axis=new V(), scale=new V(), q=new Q(), matrix=new Matrix();
  return (stage,time,voice) => {
    for (let i=0;i<3;i++) {
      const { batch, mount }=groups[i];
      const size=smoothstep(stage,i,i+1);
      batch.visible=size>.005;
      if (!batch.visible) continue;
      for (let j=0;j<batch.count;j++) {
        const side=(j%2) ? 1 : -1;
        const pulse=Math.sin(time*4.2+.4*j);
        let length=1;
        if (i===0) {
          p.set(60.2,68.8,6.1*side);
          axis.set(-.055-.07*pulse,1+.26*voice,side*(.96+.08*pulse));
          frame(q,axis,behind,true);
        } else if (i===1) {
          const n=Math.floor(j*.5), angle=.12+.35*n+.052*pulse+.11*voice;
          length=1-.045*n;
          p.set(20-1.8*n,52.2+2*n,10.7*side);
          axis.set(.047,Math.sin(angle),side*Math.cos(angle));
          frame(q,axis,up);
        } else {
          const n=j-4, angle=n*(.265+.013*pulse+.016*voice);
          p.set(-106+.6*Math.abs(n),36,n*.11);
          length=1-.05*Math.abs(n);
          axis.set(-.39-.067*pulse,Math.cos(angle),Math.sin(angle));
          frame(q,axis,behind,true);
        }
        p.sub(mount.position).applyQuaternion(mount.inverse);
        q.premultiply(mount.inverse);
        scale.set(length*(1+.13*voice),1,1).multiplyScalar(size);
        batch.setMatrixAt(j,matrix.compose(p,q,scale));
      }
      batch.instanceMatrix.needsUpdate=true;
    }
  };
}

// Capture the unposed model axes before rotating centimetres in +X into
// the game's +Z metre frame. A bone's own local Y points down its length.
function skeleton(model) {
  const bones={}, bind={}, animated=[];
  model.updateMatrixWorld(true);
  model.traverse(part => {
    if (part.isMesh) {
      part.castShadow=true;
      part.receiveShadow=true;
      part.frustumCulled=false;
    }
    if (!part.isBone) return;
    const rotation=part.getWorldQuaternion(new Q());
    const position=part.getWorldPosition(new V());
    bones[part.name]=part;
    bind[part.name]={position,rotation,inverse:rotation.clone().invert()};
    animated.push({part,p:part.position.clone(),q:part.quaternion.clone(),s:part.scale.clone()});
  });
  return {bones,bind,animated};
}

function player(model,clips,animated) {
  const mixer=new THREE.AnimationMixer(model);
  const tracks={};
  for (const clip of clips) {
    const name=clip.name.replace(/^(Reed12|Shell07|Hunter06)/i,'').toLowerCase();
    tracks[name]=mixer.clipAction(clip);
  }
  let previous, lastName;
  return (dt,action) => {
    // Three's property mixer may skip tracks whose values didn't change.
    // Restore the last sample before applying this frame's additive pose.
    for (const a of animated) {
      a.part.position.copy(a.p); a.part.quaternion.copy(a.q); a.part.scale.copy(a.s);
    }
    const desired=tracks[action] || (action==='feed' && tracks.bite) ||
      (action==='bite' && tracks.feed) || tracks.idle;
    if (!desired) return;
    if (previous!==desired) {
      const moving=key=>key==='walk' || key==='run';
      const phase=previous && moving(lastName) && moving(action) ?
        previous.time / previous.getClip().duration : 0;
      desired.reset().setEffectiveWeight(1).play();
      desired.time=phase*desired.getClip().duration;
      if (previous) desired.crossFadeFrom(previous,action==='bite' ? .075 : .15,false);
      previous=desired;
      lastName=action;
    }
    desired.timeScale=action==='run' ? 2.5 : action==='walk' ? 1.88 : 1;
    mixer.update(dt);
    for (const a of animated) {
      a.p.copy(a.part.position); a.q.copy(a.part.quaternion); a.s.copy(a.part.scale);
    }
  };
}

// The shell plates and tail lobes use the animal's bind coordinates in cm.
// Their roots sit inside the body. Each moves with its own skeletal segment.
const inherited=new Map();
const matte=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,side:THREE.DoubleSide});
function outgrowth(kind) {
  if (inherited.has(kind)) return inherited.get(kind);
  const positions=[],colors=[],indices=[];
  const rgb=new THREE.Color();
  const fin=kind==='fluke', n=fin ? 24 : 12, steps=fin ? 17 : 9;
  const rows=kind==='hip' ? 3 : 2;
  for (const sign of [-1,1]) for (let row=0;row<rows;row++) {
    if (fin && row===1 && sign<0) continue;
    const start=positions.length/3;
    for(let i=0;i<=steps;i++){
      const t=i/steps, curve=Math.sin(t*Math.PI);
      for(let j=0;j<n;j++){
        const angle=tau*j/n, a=Math.cos(angle), b=Math.sin(angle);
        let x,y,z,tone;
        if (fin) {
          // A muscular leading edge tapers to a scalloped, flexible margin.
          const ribs=Math.cos(16*a+2.2*t);
          const width=(6.8*(1-t)+10.8*curve**.73)*(1+.032*ribs);
          const thin=1.95*(1-t)+.77*curve;
          if (row===0) {
            x=width*a-18*t*t;
            y=12*t*t+.86*curve+b*thin*(1+.2*ribs)+width*a*.29;
            z=.32+27*t+.88*a*curve;
          } else {
            // The central keel grows up from the existing tail blade.
            x=4+width*a*.91-14*t;
            y=22.5*t+.17*width*a;
            z=-b*thin*(1+.17*ribs);
          }
          const edge=t+.11*a+.04*ribs;
          tone=edge>.92||a>.91 ? 0xdab879 : edge>.75 ? 0x203e43 :
            edge>.66 ? 0x8abfa9 : edge>.27 ? 0x398686 : 0x295954;
          rgb.setHex(tone).multiplyScalar(.91+.12*b+.09*ribs);
        } else {
          // Keratin scales overlap in the direction of the tail. Ridges
          // on the outer faces weather to the same ochre as the cheek fans.
          const rear=kind==='hip';
          const span=(rear?20:14)-row*(rear?1.4:3.6);
          const width=(6.1*(1-t)+3.8*curve)*(rear?1:.91);
          const crown=b*(3.2*(1-t)+2.25*curve);
          x=(rear?7:3.7)-row*(rear?9.3:8.4)-10*t*t+width*a;
          y=-row*(rear?1.07:2.2)+6.5*curve+3.6*t-6.3*t*t+crown;
          z=3+span*t;
          const rim=t-.12*a;
          tone=rim>.97 ? 0xdbba89 : rim>.8 ? 0xbd925c :
            rim>.65 || a<-.83 ? 0x423b32 : a>.84 ? 0xa58860 : 0x6f5b42;
          rgb.setHex(tone).multiplyScalar(.99+.16*b+.12*Math.cos(a*8));
        }
        positions.push(x,y,sign*z);
        colors.push(rgb.r,rgb.g,rgb.b);
        if(i>0){
          const p=start+(i-1)*n+j,q=start+(i-1)*n+(j+1)%n;
          if(sign>0)indices.push(p,q,p+n,q,q+n,p+n);
          else indices.push(p,p+n,q,q,p+n,q+n);
        }
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  inherited.set(kind,geometry);
  return geometry;
}
function mountTrait(bone,anchor,kind,x,y,z) {
  const mesh=new THREE.Mesh(outgrowth(kind),matte);
  mesh.name=kind;
  mesh.position.set(x,y,z).sub(anchor.position).applyQuaternion(anchor.inverse);
  mesh.quaternion.copy(anchor.inverse);
  mesh.visible=false;
  mesh.castShadow=mesh.receiveShadow=true;
  bone.add(mesh);
  return mesh;
}

// The first inheritance needs enough length to emerge from the hide.
// Later ranks add breadth and reach. Each segment interpolates continuously.
function stage(rank,first,second,third) {
  return rank<=1 ? first*rank :
    rank<=2 ? first+(second-first)*(rank-1) : second+(third-second)*(rank-2);
}

function reedRig(model,bones,bind) {
  const display=makeDisplay(bones,bind);
  const hipScutes=mountTrait(bones.Pelvis,bind.Pelvis,'hip',-23,57,0);
  const tailScutes=mountTrait(bones.Tail1,bind.Tail1,'tail',-44,50,0);
  const fluke=mountTrait(bones.Tip,bind.Tip,'fluke',-96,33,0);
  const sides=['L','R'].map((letter,i) => {
    const sign=i ? -1 : 1;
    const lead=new V(-32,-2.3,sign*47);
    const centre=lead.clone().normalize().add(new V(-68,46.1,sign*20).normalize());
    const from=frame(new Q(),centre,lead).invert();
    return { sign, from, sail:bones['Sail'+letter], gill:bones['Gill'+letter],
      horn:bones['Ram'+letter], shield:bones['Shield'+letter], fan:bones['Fan'+letter] };
  });
  const limbs=['Fl','Fr','Hl','Hr'].map((key,index) => {
    const chain=['Upper','Lower','Hock','Foot'].map(suffix=>bones[key+suffix]);
    const axes=chain.map((b,i)=> i===3 ? new V(10,-1,0).normalize() :
      bind[chain[i+1].name].position.clone().sub(bind[b.name].position).normalize());
    const torso=[];
    for(let b=chain[0].parent;b?.isBone;b=b.parent) torso.unshift(b);
    return {chain, axes, torso, sign:index%2===0 ? 1 : -1, front:index<2, web:bones['Web'+key]};
  });
  const plates=[bones.PlateHip,bones.PlateBack,bones.PlateChest];
  const tail=[bones.Tail1,bones.Tail2,bones.Tail3,bones.Tip];
  const target=new V(), chord=new V(), parent=new Q(), world=new Q();
  const q=new Q(), r=new Q(), turn=new Q(), axis=new V();
  function bend(bone, about, amount) {
    axis.copy(about).applyQuaternion(bind[bone.name].inverse);
    bone.quaternion.multiply(q.setFromAxisAngle(axis,amount));
  }
  function limbPose(limb,open,fly,jump,beat,jumpTime) {
    const {chain,axes,front,sign:s}=limb;
    parent.copy(bind[chain[0].parent.name].rotation);
    const phase=beat + (s>0 ? 0 : Math.PI) + (front ? 0 : Math.PI+.4);
    const stretch=Math.cos(phase), pull=Math.sin(phase);
    const launch=1-smoothstep(jumpTime,.26,.52);
    const catchStep=smoothstep(jumpTime,.53,.8);
    function aim(i,x,y,z,roll=0) {
      target.set(x,y,z*s).normalize();
      const b=chain[i];
      world.setFromUnitVectors(axes[i],target).multiply(bind[b.name].rotation);
      if (roll) world.premultiply(turn.setFromAxisAngle(target,roll*s));
      q.copy(parent).invert().multiply(world);
      b.quaternion.slerp(q,open);
      parent.copy(world);
    }
    if (jump) {
      if (front) {
        aim(0,-.24+.32*launch+.43*catchStep,-.69,.47);
        aim(1,.91,-.23-.26*catchStep,.16);
        aim(2,-.52+.54*catchStep+.39*launch,-.81,.08);
        aim(3,.85,-.51+.36*catchStep,.14);
      } else {
        aim(0,.71-.96*launch,-.74,.58);
        aim(1,-.96,-.17-.18*launch,.11);
        aim(2,.51-.94*launch,-.85,.11);
        aim(3,.42-.86*launch,-.71,.18);
      }
    } else if (fly) {
      if (front) {
        aim(0,-.64,-.64,.44); aim(1,.96,-.17,-.2);
        aim(2,-.68,-.73,.04); aim(3,.62,-.79,.04);
      } else {
        aim(0,-.17,-.87,.47); aim(1,-.98,-.1,-.15);
        aim(2,-.89,-.46,-.04); aim(3,-.55,-.83,.04);
      }
    } else if (front) {
      aim(0,-.32+.34*stretch,-.63-.05*pull,.69+.24*pull);
      aim(1,.75+.36*stretch,-.29-.19*pull,.36-.22*stretch+.44*pull);
      aim(2,-.28+.67*stretch,-.70-.20*pull+.14*stretch,.43+.35*pull);
      aim(3,.59+.4*stretch,-.52-.18*pull,.5+.35*pull,.17-.38*pull);
    } else {
      aim(0,.16+.34*stretch,-.50+.08*pull,.83+.11*pull);
      aim(1,-.88+.33*stretch,-.20-.11*pull,.17+.255*pull);
      aim(2,-.53+.58*stretch,-.52-.08*pull,.42+.19*pull);
      aim(3,-.86+.54*stretch,-.7-.08*pull,.62+.32*pull,.17-.38*pull);
    }
  }
  return (growth,modes,time,jumpTime) => {
    const {legs,fins,wings,armor,star}=growth;
    const {swim,glide,sing}=modes;
    const jump=modes.jump*(1-smoothstep(jumpTime,.78,1));
    const open=Math.max(swim,glide,jump);
    const flight=glide>swim && glide>=jump;
    const spring=jump>=swim && jump>=glide && jump>.005;
    const beat=time*7.1;
    const wind=Math.sin(time*3.7);
    const breath=Math.sin(time*4.4);
    const note=Math.sin(time*14.26+.85*breath);
    const stride=1+stage(legs,.183,.319,.43);
    const shell=stage(armor,.65,.89,1.08);
    const paddle=stage(fins,.711,.959,1.14);
    hipScutes.visible=tailScutes.visible=shell>.005;
    hipScutes.scale.set(.68+.32*shell,shell,shell);
    tailScutes.scale.set(.66+.34*shell,shell,shell);
    fluke.visible=paddle>.005;
    fluke.scale.set(.41+.59*paddle,paddle,paddle*(1+.075*swim*Math.sin(beat)));
    const tilt=.048*wind+.12*swim*Math.cos(beat);
    fluke.quaternion.copy(bind.Tip.inverse).multiply(q.setFromAxisAngle(behind,tilt));
    const flap=smoothstep(jumpTime,.07,.36)*(1-smoothstep(jumpTime,.56,.92));
    for (const s of sides) {
      const side=s.sign;
      const fin=.018+paddle;
      s.gill.scale.setScalar(fin+swim*(.98-.78*fin));
      bend(s.gill,forward,side*(.04*wind+.11*swim+.08*sing));
      s.horn.scale.setScalar(.012+shell);
      s.shield.scale.setScalar(.014+shell);
      s.fan.scale.setScalar((1+.077*fins)*(1-.17*glide));
      bend(s.fan,up,side*(.29*sing+.055*sing*note-.18*glide));
      bend(s.fan,across,.13*sing+.035*wind);
      const base=.016+stage(wings,.607,.883,1.102);
      const wide=Math.max(glide,swim*.88,jump*flap*.83);
      let span=base+swim*.17*(1-base);
      span+=(1.78+.115*wings-span)*glide;
      s.sail.scale.setScalar(span*(1+.1*jump*flap));
      bend(s.sail,forward,side*base*(.045+.057*wind)*(1-wide));
      if (wide>.001) {
        const lift=.23+.084*Math.sin(time*3.2+.37*side)+.16*jump;
        target.set(-.4-.31*swim,lift,side);
        chord.set(1,.1+.035*wind,0);
        frame(q,target,chord).multiply(s.from);
        const b=bind[s.sail.name];
        r.copy(b.inverse).multiply(q).multiply(b.rotation);
        q.identity().slerp(r,wide);
        s.sail.quaternion.multiply(q);
      }
    }
    for (const plate of plates) plate.scale.set(1+.035*armor,1+.35*armor,1+.24*armor);
    for (const limb of limbs) {
      const [hip,,,pad]=limb.chain;
      // Grow the vertical reach without stretching the stride into the
      // other pair of feet. The lower legs pass outside the front elbows.
      const muscle=1+(stride-1)*.34;
      hip.scale.setScalar(muscle);
      world.identity();
      for (const bone of limb.torso) world.multiply(bone.quaternion);
      axis.copy(across).applyQuaternion(q.copy(world).invert());
      hip.position.addScaledVector(axis,limb.sign*(limb.front?4:17)*(stride-1));
      for (let i=0;i<3;i++) {
        world.multiply(limb.chain[i].quaternion);
        axis.copy(up).applyQuaternion(q.copy(world).invert());
        const segment=limb.chain[i+1].position;
        segment.addScaledVector(axis,segment.dot(axis)*(stride/muscle-1));
      }
      pad.scale.set(1+.067*fins+.22*swim,1+.021*legs+.12*swim,1);
      limb.web.scale.setScalar(.014+paddle+swim*(1-.83*paddle));
      if (open>.005) limbPose(limb,open,flight,spring,beat,jumpTime);
    }
    bones.Tip.scale.set(1+.11*paddle+.16*swim,1+.043*fins+.048*star,1+.19*paddle);
    for (let i=0;i<tail.length;i++) {
      const lag=beat-.76*(i+1);
      bend(tail[i],up,(.12+.052*i)*swim*Math.sin(lag)+.05*glide*Math.sin(time*3-.63*i));
      bend(tail[i],across,(i===0 ? -.14 : -.023)*open+.02*wind*open);
    }
    bend(bones.Tip,forward,.14*swim*fins*Math.cos(beat-2.4));
    bend(bones.Pelvis,up,.079*swim*Math.sin(beat));
    bend(bones.Spine,up,-.104*swim*Math.sin(beat));
    bend(bones.Neck,across,sing*(.22+.045*breath)-.14*open);
    bend(bones.Head,across,sing*(.13+.019*note)+.063*open);
    bend(bones.Jaw,across,sing*(-.24-.113*note)-.025*swim);
    display(star,time,sing);
  };
}

function groundContacts(kind, bones, bind) {
  const hunter=kind==='hunter', shell=kind==='shell';
  const length=hunter ? 12.9 : shell ? 10.1 : 14.35;
  const half= hunter ? 4.6 : shell ? 4.8 : 5.35;
  const height=hunter ? 3.4 : 3.15;
  return Object.values(bones).filter(b=>/Foot$|_toes$/.test(b.name)).map(bone=>{
    const probes=[[-3.5,.14,0],[2,0,0],[length,.08,0],
      [length-2.55,.11,half],[length-2.55,.11,-half],
      [length*.54,.02,half*.92],[length*.54,.02,-half*.92]];
    return { bone, points:probes.map(([x,y,z])=>new V(x,y-height,z).applyQuaternion(bind[bone.name].inverse)) };
  });
}

export function animal(kind='reed') {
  const source=sources.get(kind);
  if (!source) throw new Error('Call loadAnimals() before creating a '+kind);
  const model=clone(source.scene);
  const {bones,bind,animated}=skeleton(model);
  const play=player(model,source.animations,animated);
  const pose=kind==='reed' ? reedRig(model,bones,bind) : null;
  const root=new THREE.Group();
  const frame=new THREE.Group();
  root.add(frame);
  frame.add(model);
  const metres=2.5/({reed:197.83,hunter:222,shell:156}[kind]);
  frame.rotation.y=-Math.PI/2;
  frame.scale.setScalar(metres);
  const contacts=groundContacts(kind,bones,bind);
  const transform=new Matrix(), inverse=new Matrix();
  const growth={legs:0,fins:0,wings:0,armor:0,star:0};
  const modes={swim:0,glide:0,sing:0,jump:0};
  let elapsed=0, last='', age=0;
  function update(dt,action='idle',rank={},clock) {
    const delta=clamp(Number.isFinite(dt) ? dt : 0,0,.12);
    elapsed+=delta;
    const time=Number.isFinite(clock) ? clock : elapsed;
    const first=!last;
    age=action===last ? age+delta : 0;
    last=action;
    const adapt=first ? 1 : -Math.expm1(-delta*4.2);
    const response=first ? 1 : -Math.expm1(-delta*15);
    for (const key in growth) {
      const target=clamp(Number(rank?.[key]) || 0,0,3);
      growth[key]+=(target-growth[key])*adapt;
    }
    for (const key in modes) modes[key]+=(Number(action===key)-modes[key])*response;
    play(delta,action);
    if (pose) pose(growth,modes,time,action==='jump' ? age : 1);
    // Measure contact in model coordinates. The wrapper's world heading,
    // slope height and juvenile scale remain completely under game control.
    model.position.y=0;
    frame.updateMatrixWorld(true);
    inverse.copy(model.matrixWorld).invert();
    let min=Infinity;
    for (const {bone,points} of contacts) {
      transform.multiplyMatrices(inverse,bone.matrixWorld);
      const e=transform.elements;
      for (const p of points) min=Math.min(min,e[1]*p.x+e[5]*p.y+e[9]*p.z+e[13]);
    }
    if (Number.isFinite(min)) {
      const air=Math.max(modes.swim,modes.glide,modes.jump*(1-smoothstep(age,.77,1)));
      // Preserve natural suspension in the gallop and the air phase.
      const lift=Math.max(0,min+1.1)*smoothstep(min,.1,4);
      const planted=.36-min+(action==='run' ? lift : 0);
      const relaxed=pose ? 43*stage(growth.legs,.183,.319,.43) : 0;
      model.position.y=Math.max(planted,THREE.MathUtils.lerp(planted,relaxed,air));
    }
  }
  return {root,update};
}
