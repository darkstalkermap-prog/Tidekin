"""Verify all four Shellback clips after FBX export and report contact errors.
Run with Blender in background mode after generating the assets.
"""
import bpy
import numpy as np
from pathlib import Path
base=Path(__file__).resolve().parent / 'Real'
bind_pose={}
for suffix,frames in [('Idle',91),('',31),('Run',31),('Feed',46)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.scale_length=.01
    bpy.ops.import_scene.fbx(filepath=str(base/('Shell07'+suffix+'.fbx')),anim_offset=0)
    arm=next(o for o in scene.objects if o.type=='ARMATURE')
    obj=next(o for o in scene.objects if o.type=='MESH')
    assert len(arm.data.bones)==29
    assert [m.name for m in obj.data.materials]==['Reed'+slot for slot in ('Hide','Belly','Saddle','Copper','Scale','Horn','Eye','Black','Ivory')]
    assert len(obj.data.polygons)<30000
    if not bind_pose:
        print("Evaluating actual render mesh",len(obj.data.vertices),"vertices",len(obj.data.polygons),"triangles")
        assert all(1<=len(v.groups)<=4 and abs(1-sum(g.weight for g in v.groups))<.0005 for v in obj.data.vertices)
        # Examine the actual vertices of each distal limb below the
        # fused shoulder and hip, including the full hoof outlines.
        ids={}
        for leg in ('Fl','Fr','Hl','Hr'):
            ids[leg]=np.array([v.index for v in obj.data.vertices if v.co.z<29.
                and any(g.weight>.5 and obj.vertex_groups[g.group].name.startswith(leg) for g in v.groups)],dtype=int)
            assert len(ids[leg])>100
        from mathutils.bvhtree import BVHTree
        triangles={}
        for leg in ids:
            own=set(ids[leg])
            triangles[leg]=[tuple(p.vertices) for p in obj.data.polygons if all(v in own for v in p.vertices)]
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
    mouth=np.array([v.index for v in obj.data.vertices if v.co.x>68. and v.co.z<38.])
    nibble=[]
    crossings=0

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
        nibble.append(co[mouth,2].min())
        for side in ('l','r'):
            front='F'+side
            rear='H'+side
            extent=co[ids[front],0].min()-co[ids[rear],0].max()
            if extent>0:
                continue
            # Broadphase over a single pair of fore/hind legs. Each
            # triangle list excludes the fused shoulder transition.
            coords=co.tolist()
            A=BVHTree.FromPolygons(coords,triangles[front],all_triangles=True)
            B=BVHTree.FromPolygons(coords,triangles[rear],all_triangles=True)
            touches=A.overlap(B)
            if touches:
                print('Crossing', suffix, i,side,len(touches))
                crossings+=len(touches)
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
    seam=np.abs(first-co).max()
    print(suffix or "Walk",frames,"min z",min(grounded),"max z",max(grounded),"loop delta",seam)
    if stride:
        print("Planted pairs",contact,"max ground slip (cm)",foot_skate)
        assert contact>20 and foot_skate<.002
    print('Intersections',crossings)
    assert crossings==0
    if suffix=='Feed':
        print('Lips above ground',min(nibble))
        assert 0.<min(nibble)<5.
        print('Feeding snout travel cm',round(max(head_height)-min(head_height),2))
        assert max(head_height)-min(head_height)>16.
    assert min(grounded)>-.14
    assert seam<.01
print('Four Shellback clips verified.')
