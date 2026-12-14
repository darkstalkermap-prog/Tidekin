"""Verify all seven Reedrunner clips after FBX export and report contact errors.
Run with Blender in background mode after generating the assets.
"""
import bpy
import numpy as np
from pathlib import Path
base=Path(__file__).resolve().parent / 'Real'
bind_pose={}
poses=[]
for suffix,frames in [('Idle',91),('',31),('Run',31),('Feed',46),('Bite',19),('Brace',37),('Listen',37)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.scale_length=.01
    bpy.ops.import_scene.fbx(filepath=str(base/('Reed06'+suffix+'.fbx')),anim_offset=0)
    arm=next(o for o in scene.objects if o.type=='ARMATURE')
    obj=next(o for o in scene.objects if o.type=='MESH')
    assert len(arm.data.bones)==34
    assert len(obj.data.materials)==9
    if not bind_pose:
        bind_pose={b.name:np.asarray(b.matrix_local.copy()) for b in arm.data.bones}
    for b in arm.data.bones:
        assert np.allclose(bind_pose[b.name], np.asarray(b.matrix_local), atol=0.0001), b.name
    action=arm.animation_data.action
    start,end=map(int,action.frame_range)
    assert end-start+1==frames
    grounded=[]
    stride=116 if suffix=='' else 226 if suffix=='Run' else None
    contact=0
    foot_skate=0
    last={}
    head_height=[]
    for i in range(start,end+1):
        scene.frame_set(i)
        mesh=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        co=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',co)
        co=co.reshape((-1,3))
        assert np.isfinite(co).all()
        grounded.append(co[:,2].min())
        if i==start: first=co
        head_height.append(arm.pose.bones["Head"].tail.z)
        # Measure contact in world space with the same stride as in Fauna.cpp.
        if stride:
            for prefix in ('Fl','Fr','Hl','Hr'):
                b=arm.pose.bones[prefix+'Foot']
                p=b.head.copy()
                p.x+=(i-start)*stride/30
                if prefix in last and abs(last[prefix].z-3.15)<.0003 and abs(p.z-3.15)<.0003:
                    contact+=1
                    foot_skate=max(foot_skate,(p-last[prefix]).length)
                last[prefix]=p
        if suffix=='Bite' and i in (5,8,9):
            lip=arm.pose.bones["Jaw"].tail
            nose=arm.pose.bones["Head"].tail
            print("Jaw",i,"reach",round(lip.x,2),"mouth opening",round(nose.z-lip.z-4,2))
    seam=np.abs(first-co).max()
    print(suffix or "Walk",frames,"min z",min(grounded),"max z",max(grounded),"loop delta",seam)
    if stride:
        print("Planted pairs",contact,"max ground slip (cm)",foot_skate)
        assert contact>20 and foot_skate<.002
    if suffix=='Listen':
        print("Head height",min(head_height),max(head_height))
        assert max(head_height)-min(head_height)>7
    assert min(grounded)>-.1
    assert seam<.01
print("Seven matching clips with seamless endpoints and no visible floor penetration.")



# Optional thumbnails to compare poses after validating all FBX takes.
import sys
if '--preview' in sys.argv:
    bpy.ops.wm.open_mainfile(filepath=str(base/'Reed06.blend'))
    scene=bpy.context.scene
    scene.render.resolution_percentage=34
    scene.cycles.samples=3
    arm=scene.objects['Armature']
    for clip,frames in [('Listen',[13,23]),('Run',[1,6,17]),('Walk',[4,19]),('Bite',[5,9]),('Idle',[33]),('Feed',[22]),('Brace',[12])]:
        arm.animation_data.action=bpy.data.actions['Reed06'+clip]
        for frame in frames:
            scene.frame_set(frame)
            scene.render.filepath=str(base/('Reed06Check'+clip+str(frame)+'.png'))
            bpy.ops.render.render(write_still=True)
