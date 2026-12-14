import bpy
import numpy as np
from pathlib import Path
bpy.ops.wm.open_mainfile(filepath=str(Path(__file__).resolve().parent/'Hunter.blend'))
sc=bpy.context.scene
rig=sc.objects['Armature']
for clip in ('HunterWalk','HunterRun','HunterBite','HunterHit','HunterIdle'):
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
    if clip=='HunterBite':
        assert snout[24]-min(snout)>19
        assert snout[24] > max(snout)-1

