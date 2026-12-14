"""Verify all eight Reedrunner clips after FBX export and report contact errors.
Run with Blender in background mode after generating the assets.
"""
import bpy
from mathutils import Vector
import numpy as np
import sys
sys.stdout.reconfigure(line_buffering=True)

from pathlib import Path
base=Path(__file__).resolve().parent / 'Real'
bind_pose={}
# Verify that the 34 existing joint frames are compatible, not just their names.
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.unit_settings.scale_length=.01
bpy.ops.import_scene.fbx(filepath=str(base/'Reed07.fbx'),anim_offset=0)
previous={b.name:np.asarray(b.matrix_local.copy()) for obj in bpy.context.scene.objects if obj.type=='ARMATURE' for b in obj.data.bones}
assert len(previous)==34
limits=np.array([[1e6]*3,[-1e6]*3])

from mathutils.bvhtree import BVHTree

def limb_geometry(mesh):
    # Select the distal portions. The upper shoulders form a fused
    # surface and must not be treated as separate colliding solids.
    ids={}
    for leg in ('Fl','Fr','Hl','Hr'):
        ids[leg]=[v.index for v in mesh.data.vertices if v.co.z<34. and
                  any(g.weight>.5 and mesh.vertex_groups[g.group].name.startswith((leg,'Web'+leg)) for g in v.groups)]
        assert len(ids[leg])>100
    links={k:{j:i for i,j in enumerate(verts)} for k,verts in ids.items()}
    faces={k:[tuple(m[v] for v in f.vertices) for f in mesh.data.polygons if all(v in m for v in f.vertices)] for k,m in links.items()}
    return ids,faces

def overlaps(co,ids,faces):
    total=0
    for side in ('l','r'):
        f,r='F'+side,'H'+side
        if co[ids[f],0].min()>co[ids[r],0].max():
            continue
        a,b=[BVHTree.FromPolygons(co[ids[k]].tolist(),faces[k]) for k in (f,r)]
        total+=len(a.overlap(b))
    return total

for suffix,frames in [('Idle',91),('',31),('Run',31),('Feed',46),('Bite',19),('Brace',37),('Listen',37),('Graze',61)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.scale_length=.01
    bpy.ops.import_scene.fbx(filepath=str(base/('Reed12'+suffix+'.fbx')),anim_offset=0)
    arm=next(o for o in scene.objects if o.type=='ARMATURE')
    obj=next(o for o in scene.objects if o.type=='MESH')
    assert len(arm.data.bones)==46
    assert len(obj.data.materials)==9
    if not bind_pose:
        print("Evaluating actual render mesh",len(obj.data.vertices),"vertices",len(obj.data.polygons),"triangles")
        assert all(1<=len(v.groups)<=4 and abs(1-sum(g.weight for g in v.groups))<.0005 for v in obj.data.vertices)
        ids,triangles=limb_geometry(obj)
        bind_pose={b.name:np.asarray(b.matrix_local.copy()) for b in arm.data.bones}
        assert all(np.allclose(frame,bind_pose[k],atol=.0001) for k,frame in previous.items())
        print("Verified all 34 ancestral bind frames")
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
    scent=[]
    crossings=0

    for i in range(start,end+1):
        scene.frame_set(i)
        mesh=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        co=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',co)
        co=co.reshape((-1,3))
        assert np.isfinite(co).all()
        grounded.append(co[:,2].min())
        limits[0]=np.minimum(limits[0],co.min(axis=0))
        limits[1]=np.maximum(limits[1],co.max(axis=0))
        if i==start: first=co
        head_height.append(arm.pose.bones["Head"].tail.z)
        # FBX infers tip lengths from children. Follow the modeled nose through
        # the skinning matrix instead of measuring the importer-chosen tip.
        head=arm.pose.bones['Head']
        scent.append(head.matrix @ head.bone.matrix_local.inverted() @ Vector((78,0,59.45)))
        if stride:
            crossings+=overlaps(co,ids,triangles)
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
        print('Intersections',crossings)
        assert crossings==0
    if suffix=='Graze':
        print('Scent trace low/high (cm)', min(v.z for v in scent),max(v.z for v in scent),
              'left/right',min(v.y for v in scent),max(v.y for v in scent))
        assert 0<min(v.z for v in scent)<10 and min(v.y for v in scent)<-7 and max(v.y for v in scent)>7
    if suffix=='Listen':
        print("Head height",min(head_height),max(head_height))
        assert max(head_height)-min(head_height)>7
    assert min(grounded)>-.1
    assert seam<.01
print("Animated bounds:",limits)
print("Eight matching clips with seamless endpoints and no visible floor penetration.")



# Exercise direct walk-run transitions on the shared studio rig. These
# tests represent neutral proportions on a static, flat, dry surface.
# Include the runtime paw spacing, sole sampling and elbow solve, but
# exclude frame-history locking and the terrain grade correction.
from mathutils import Vector as V, Matrix as M
from math import sqrt
def solve(rig,amount):
    pose=rig.pose.bones
    new={}
    for k in ('Fl','Fr','Hl','Hr'):
        hips,knee,ankle,pad=[pose[k+s] for s in ('Upper','Lower','Hock','Foot')]
        foot=pad.matrix @ pad.bone.matrix_local.inverted()
        gap=min((foot @ (pad.bone.head_local+V((x,0,z-3.15)))).z for x,z in [(-3.5,.15),(2.,0.),(13.81,.12)])
        sign=1 if k.endswith('r') else -1
        shift=(8 if k.startswith('H') else -3)*4*amount*(1-amount)*sign
        movement=V((0.,shift,max(0.,-gap)))
        # Rig-space paired elbow solver. Keep heel roll and toe orientation.
        upper=hips.matrix.copy()
        lower=knee.matrix.copy()
        end=ankle.matrix.translation
        origin=upper.translation
        thigh=lower.translation-origin
        shin=end-lower.translation
        axis=end+movement-origin
        length=max(.01,axis.length)
        axis=axis/length
        pole=(thigh-axis*thigh.dot(axis)).normalized()
        a,b=thigh.length,shin.length
        reach=max(abs(a-b)+.01,min(a+b-.01,length))
        x=(a*a-b*b+reach*reach)/(2*reach)
        y=sqrt(max(0.,a*a-x*x))
        target=origin+axis*(x*length/reach)+pole*y
        moved=thigh.rotation_difference(target-origin).to_matrix().to_4x4() @ upper
        moved.translation=origin
        new[hips.name]=moved
        moved=shin.rotation_difference(end+movement-target).to_matrix().to_4x4() @ lower
        moved.translation=target
        new[knee.name]=moved
        new[ankle.name]=M.Translation(movement) @ ankle.matrix
        new[pad.name]=M.Translation(movement) @ pad.matrix
    for key,matrix in new.items():
        b=pose[key]
        parent=new.get(b.parent.name,b.parent.matrix)
        b.matrix_basis=b.bone.matrix_local.inverted() @ b.parent.bone.matrix_local @ parent.inverted() @ matrix

bpy.ops.wm.open_mainfile(filepath=str(base/'Reed12.blend'))
sc=bpy.context.scene
rig=bpy.data.objects['Armature']
obj=bpy.data.objects['Reed12']
ids,faces=limb_geometry(obj)
actions=[]
for action in ('Walk','Run'):
    poses=[]
    rig.animation_data.action=bpy.data.actions['Reed12'+action]
    for frame in range(1,32):
        sc.frame_set(frame)
        poses.append([b.matrix_basis.copy() for b in rig.pose.bones])
    actions.append(poses)
rig.animation_data_clear()
for amount in np.linspace(0,1,21):
    cross=0
    lowest=999.
    highest=-999.
    for frame in range(60):
        i=frame//2
        for j,b in enumerate(rig.pose.bones):
            a,b2=[clip[i][j].lerp(clip[i+1][j],.5*(frame%2)) for clip in actions]
            b.matrix_basis=a.lerp(b2,amount)
        bpy.context.view_layer.update()
        solve(rig,amount)
        bpy.context.view_layer.update()
        geo=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        co=np.empty(len(geo.vertices)*3,dtype=np.float32)
        geo.vertices.foreach_get('co',co)
        co=co.reshape(-1,3)
        assert np.isfinite(co).all()
        # Fit adds the same half-centimeter sole clearance in-game.
        height=co[:,2].min()+.52
        lowest=min(lowest,height)
        highest=max(highest,height)
        cross+=overlaps(co,ids,faces)
    print('Gallop weight',round(float(amount),2),'crossings',cross,'ground clearance cm',round(float(lowest),3),round(float(highest),3),flush=True)
    assert cross==0 and lowest>=0 and highest<1.5
print("All 1,260 transition poses cleared the ground and the opposite lower limb.")

# Optional thumbnails to compare poses after validating all FBX takes.
import sys
if '--preview' in sys.argv:
    bpy.ops.wm.open_mainfile(filepath=str(base/'Reed12.blend'))
    scene=bpy.context.scene
    scene.render.resolution_percentage=34
    scene.cycles.samples=3
    arm=scene.objects['Armature']
    for clip,frames in [('Graze',[21,38]),('Listen',[13]),('Run',[1,6,13,17,21,26]),('Walk',[4]),('Bite',[5]),('Idle',[33]),('Feed',[22])]:
        arm.animation_data.action=bpy.data.actions['Reed12'+clip]
        for frame in frames:
            scene.frame_set(frame)
            scene.render.filepath=str(base/('Reed12Check'+clip+str(frame)+'.png'))
            bpy.ops.render.render(write_still=True)
