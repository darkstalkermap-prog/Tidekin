"""Round-trip both Veilwing clips onto the imported Beat mesh in Blender."""
import bpy
import numpy as np
from pathlib import Path

source = Path(__file__).resolve().parent / 'Real'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.scale_length = .01
scene.render.fps = 60
bind = {}
spans = {}
for clip, file, count in [('Beat', 'Veilwing.fbx', 18), ('Glide', 'VeilwingGlide.fbx', 100)]:
    previous = set(scene.objects)
    bpy.ops.import_scene.fbx(filepath=str(source / file), anim_offset=0)
    rig = next(o for o in scene.objects if o not in previous and o.type == 'ARMATURE')
    assert len(rig.data.bones) == 15
    if not bind:
        base = rig
        bind = {b.name: b.matrix_local.copy() for b in base.data.bones}
        body = next(o for o in scene.objects if o.type == 'MESH')
        assert len(body.data.vertices) > 1000
        assert all(abs(sum(g.weight for g in v.groups)-1.) < .001 for v in body.data.vertices)
    # The animation-only Glide FBX has no skin and Blender uses the first
    # animated pose for its rest transforms. Apply absolute joint poses to
    # the Beat skeleton so both clips deform one mesh using the same bind.
    assert set(bind) == set(rig.data.bones.keys())
    if rig != base:
        base.animation_data_clear()
        for bone in rig.data.bones:
            assert (bone.parent and bone.parent.name) == (base.data.bones[bone.name].parent and base.data.bones[bone.name].parent.name)
    lo, hi = map(round, rig.animation_data.action.frame_range)
    assert hi-lo+1 == count, (clip, lo, hi)
    levels = []
    for frame in range(lo, hi+1):
        scene.frame_set(frame)
        if rig != base:
            for b in rig.pose.bones:
                transform = b.matrix
                if b.parent:
                    transform = bind[b.parent.name] @ b.parent.matrix.inverted() @ transform
                base.pose.bones[b.name].matrix_basis = bind[b.name].inverted() @ transform
            bpy.context.view_layer.update()
            for b in rig.pose.bones:
                assert np.allclose(base.pose.bones[b.name].matrix, b.matrix, atol=.001), b.name
        mesh = body.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        verts = np.empty(3*len(mesh.vertices), dtype=np.float32)
        mesh.vertices.foreach_get('co', verts)
        assert np.isfinite(verts).all() and np.max(np.abs(verts)) < 100
        if frame == lo:
            first = verts
        levels.append([rig.pose.bones[f'{part}{side}Tip'].tail.z for part in ('Sail','Lace') for side in 'LR'])
    seam = np.max(np.abs(first-verts))
    levels = np.array(levels)
    spans[clip] = np.ptp(levels, axis=0)
    print(clip, 'frames', count, 'loop delta cm', seam, 'four tip excursions cm', spans[clip])
    assert seam < .01
    assert np.max(np.abs(levels[:, ::2]-levels[:, 1::2])) < .02
    assert np.min(spans[clip]) > 3.
assert np.all(spans['Beat'] > spans['Glide']*5.)
print('Veilwing QA passed on both baked clips.')

