import bpy
from pathlib import Path
from mathutils import Vector as V
import numpy as np
d=Path(__file__).resolve().parent
output=d / 'HunterReviews'
output.mkdir(exist_ok=True)
for fname in ['Hunter','HunterRun','HunterBite','HunterHit','HunterIdle']:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.unit_settings.system='METRIC'
    sc.unit_settings.scale_length=.01
    sc.render.fps = 60 if fname=="HunterBite" else 30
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
    expected = dict(Hunter=30,HunterRun=20,HunterBite=51,HunterHit=12,HunterIdle=90)
    assert abs(act.frame_range[1] - act.frame_range[0] - expected[fname]) < .001
    if fname=='HunterBite':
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
    if fname=='Hunter':
        mesh=next(o for o in sc.objects if o.type=='MESH')
        print('dims',list(mesh.dimensions))
bpy.ops.wm.open_mainfile(filepath=str(d/'Hunter.blend'))
sc=bpy.context.scene
rig=sc.objects['Armature']
rig.hide_set(False)
sc.render.resolution_percentage=33
sc.cycles.samples=3
sc.camera.location=(313,-641,212)
sc.camera.rotation_euler=(V((-12,0,37))-sc.camera.location).to_track_quat('-Z','Y').to_euler()
for clip,frames in [('HunterWalk',[1,11]),('HunterRun',[1,5,8,12]),('HunterBite',[1,12,19,25,32]),('HunterHit',[4,8]),('HunterIdle',[1])]:
    act=bpy.data.actions[clip]
    rig.animation_data.action=act
    for t in frames:
        sc.frame_set(t)
        sc.render.filepath=str(output/(clip+str(t)+'.png'))
        bpy.ops.render.render(write_still=True)
