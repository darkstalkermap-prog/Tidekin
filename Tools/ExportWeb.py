"""From the project root, run Blender in background mode with --python Tools/ExportWeb.py."""
import bpy,os
for f,key,amount in [('Real/Reed12','reed',.18),('Hunter06','hunter',.36),('Real/Shell07','shell',.42)]:
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath("Art/"+f+".blend"),load_ui=False)
    rig=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
    mesh=max((o for o in bpy.context.scene.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices))
    print("Export",mesh.name,mesh.dimensions[:],len(mesh.data.vertices),[a.name for a in bpy.data.actions], [b.name for b in rig.data.bones])
    bpy.ops.object.select_all(action='DESELECT')
    rig.hide_viewport=False; rig.hide_set(False);rig.select_set(True)
    mesh.select_set(True)
    bpy.context.view_layer.objects.active=mesh
    print('Mods',list(mesh.modifiers.keys()))
    if not mesh.data.shape_keys:
        mod=mesh.modifiers.new("Web LOD","DECIMATE")
        mod.ratio=amount
        bpy.ops.object.modifier_move_to_index(modifier=mod.name,index=0)
        bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.ops.export_scene.gltf(filepath=os.path.abspath("Web/assets/"+key+".glb"),use_selection=True,export_format='GLB',export_animations=True,export_animation_mode='ACTIONS',export_force_sampling=True,export_skins=True,export_yup=True,export_texcoords=False,export_frame_step=2)
