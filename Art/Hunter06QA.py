import bpy
from pathlib import Path
from mathutils import Vector as V
import numpy as np
d=Path(__file__).resolve().parent
output=d / 'Hunter06Reviews'
output.mkdir(exist_ok=True)
for fname in ['Hunter06','Hunter06Run','Hunter06Bite','Hunter06Hit','Hunter06Idle','Hunter06Roar']:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.unit_settings.system='METRIC'
    sc.unit_settings.scale_length=.01
    sc.render.fps = 60 if fname=="Hunter06Bite" else 30
    bpy.ops.import_scene.fbx(filepath=str(d/'Real'/(fname+'.fbx')),use_manual_orientation=False,anim_offset=1)
    rig=next(o for o in sc.objects if o.type=='ARMATURE')
    act=rig.animation_data.action
    print('Roundtrip',fname,len(rig.data.bones),tuple(act.frame_range),list(rig.scale))
    poses=[]
    for frame in [int(x) for x in act.frame_range]:
        sc.frame_set(frame)
        poses.append(np.array([np.array(p.matrix) for p in rig.pose.bones]))
    error = abs(poses[0]-poses[1]).max()
    print('Loop pose error',error)
    assert error < .001
    assert len(rig.data.bones) == 35
    assert all(abs(x - 1.0) < .001 for x in rig.scale)
    expected = dict(Hunter06=30,Hunter06Run=20,Hunter06Bite=51,Hunter06Hit=12,Hunter06Idle=90,Hunter06Roar=24)
    assert abs(act.frame_range[1] - act.frame_range[0] - expected[fname]) < .001
    if fname=='Hunter06Bite':
        assert abs(51/sc.render.fps-.85)<.001
        sc.frame_set(int(act.frame_range[0])+24)
        # Animation-only files use the first moving pose as their FBX bind pose.
        # Compare signed rotations against the rest opening of 0.066 radians.
        q1=rig.pose.bones['Jaw'].matrix_basis.to_quaternion()
        impact=q1.angle
        sc.frame_set(int(act.frame_range[0])+16)
        threat=(rig.pose.bones['Jaw'].matrix_basis.to_quaternion().angle)
        print('Jaw arc, anticipation / impact',threat,impact)
        q2=rig.pose.bones['Jaw'].matrix_basis.to_quaternion()
        assert q1.axis.dot(q2.axis)<-.97
        assert threat > .45 and abs(.066-impact) < .01
    if fname=='Hunter06Roar':
        sc.frame_set(int(act.frame_range[0])+8)
        bark=rig.pose.bones['Jaw'].matrix_basis.to_quaternion().angle
        print('Warning jaw excursion',bark)
        assert bark>.48
    if fname=='Hunter06':
        mesh=next(o for o in sc.objects if o.type=='MESH')
        print('dims',list(mesh.dimensions))
        assert [m.name for m in mesh.data.materials]==['Hunter'+s for s in ('Hide','Belly','Scute','Horn','Eye','Black','Tooth','Gum')]
        print('triangles',len(mesh.data.polygons),'weights max',max(len(v.groups) for v in mesh.data.vertices))
        assert len(mesh.data.polygons)<155000
        assert max(len(v.groups) for v in mesh.data.vertices)<=4
        assert all(abs(sum(g.weight for g in v.groups)-1)<.001 for v in mesh.data.vertices)
bpy.ops.wm.open_mainfile(filepath=str(Path(__file__).resolve().parent/'Hunter06.blend'))
sc=bpy.context.scene
rig=sc.objects['Armature']
for clip in ('Hunter06Walk','Hunter06Run','Hunter06Bite','Hunter06Hit','Hunter06Idle','Hunter06Roar'):
    act=bpy.data.actions[clip]
    rig.animation_data.action=act
    for joint in ('lower','ankle','toes'):
        m=(999,None,None)
        for t in range(1,int(act.frame_range[1])+1):
            sc.frame_set(t)
            for side in ('L','R'):
                a,b,c=[rig.pose.bones[f'{part}_{side}_{joint}'].head.copy() for part in ('rear','mid','front')]
                m=min(m,((a-b).length,t,'rear',side),((b-c).length,t,'front',side))
        print(clip,joint,m)
        assert m[0] > 12, (clip,joint,m)
    low,high=10000,-10000

    snout=[]
    for t in range(1,int(act.frame_range[1])+1):
        sc.frame_set(t)
        # Ground-clearance checks include claws, not just ankle pivots.

        dep=bpy.context.evaluated_depsgraph_get()
        body=sc.objects['Hunter'].evaluated_get(dep).data
        vals=np.empty(len(body.vertices)*3,dtype=np.float32)
        body.vertices.foreach_get('co',vals)
        ground=vals[2::3].min()
        low=min(low,float(ground))
        high=max(high,float(ground))
        snout.append(float(vals[0::3].max()))
    print(clip,'lowest/highest ground',low,high,'snout range',min(snout),max(snout),'max frame',np.argmax(snout)+1)
    assert low>-.2, (clip,'foot below ground',low)
    if clip=='Hunter06Bite':
        assert snout[24]-min(snout)>19
        assert snout[24] > max(snout)-1


    if clip in ('Hunter06Walk','Hunter06Run'):
        count,stride,stance=(30,58,.601) if clip.endswith('Walk') else (20,90,.445)
        errors=[]
        for f in range(count+1):
            sc.frame_set(f+1)
            for side,start in [('R',0),('L',.5)]:
                for name,phase in [('rear',0),('mid',.467),('front',.081)]:
                    step=(f/count+start+phase)%1
                    if step>=stance: continue
                    bone=rig.pose.bones[name+'_'+side+'_toes']
                    raw=bone.bone.head_local
                    expected=raw.x+stride*(stance*.5-step)
                    errors.append(max(abs(bone.head.x-expected),abs(bone.head.z-raw.z)))
        print(clip,'max planted toe error cm',max(errors))
        assert max(errors)<.005

rig.hide_set(False)
sc.render.resolution_percentage=33
sc.cycles.samples=3
sc.camera.location=(313,-641,212)
sc.camera.rotation_euler=(V((-12,0,37))-sc.camera.location).to_track_quat('-Z','Y').to_euler()
for clip,frames in [('Hunter06Walk',[1,11]),('Hunter06Run',[1,5]),('Hunter06Bite',[12,19,25]),('Hunter06Hit',[4]),('Hunter06Idle',[1]),('Hunter06Roar',[4,9,14,20])]:
    act=bpy.data.actions[clip]
    rig.animation_data.action=act
    for t in frames:
        sc.frame_set(t)
        sc.render.filepath=str(output/(clip+str(t)+'.png'))
        bpy.ops.render.render(write_still=True)
