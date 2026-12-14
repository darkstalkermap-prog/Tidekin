"""Run via Import.cmd. Build the shared tint material and import our Blender meshes."""
from pathlib import Path
import unreal as u

root = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
folder = '/Game/Basin'
tools = u.AssetToolsHelpers.get_asset_tools()
assets = u.EditorAssetLibrary
if not assets.does_asset_exist(folder + '/M_Wild'):
    mat = tools.create_asset('M_Wild', folder, u.Material, u.MaterialFactoryNew())
    edit = u.MaterialEditingLibrary
    tint = edit.create_material_expression(mat, u.MaterialExpressionVectorParameter, -400, 0)
    tint.set_editor_property('parameter_name', 'Tint')
    tint.set_editor_property('default_value', u.LinearColor(0.45, 0.35, 0.2, 1))
    edit.connect_material_property(tint, '', u.MaterialProperty.MP_BASE_COLOR)
    # A little ambient fill keeps the underside readable with GI off.
    mul = edit.create_material_expression(mat, u.MaterialExpressionMultiply, -200, 230)
    mul.set_editor_property('const_b', 0.095)
    edit.connect_material_expressions(tint, '', mul, 'A')
    edit.connect_material_property(mul, '', u.MaterialProperty.MP_EMISSIVE_COLOR)
    rough = edit.create_material_expression(mat, u.MaterialExpressionConstant, -200, -120)
    rough.set_editor_property('r', 0.83)
    edit.connect_material_property(rough, '', u.MaterialProperty.MP_ROUGHNESS)
    edit.recompile_material(mat)
    assert assets.save_loaded_asset(mat)

mat = assets.load_asset(folder + '/M_Wild')
if not mat.get_editor_property('used_with_instanced_static_meshes'):
    mat.set_editor_property('used_with_instanced_static_meshes', True)
    u.MaterialEditingLibrary.recompile_material(mat)
    assert assets.save_loaded_asset(mat)

for name in ['Body', 'Leg', 'Predator']:
    path = root / 'Art' / 'Export' / (name + '.fbx')
    if not path.exists():
        u.log_warning('Missing ' + str(path))
        continue
    task = u.AssetImportTask()
    options = u.FbxImportUI()
    for k, v in dict(import_materials=False, import_textures=False, import_as_skeletal=False,
                     automated_import_should_detect_type=False,
                     mesh_type_to_import=u.FBXImportType.FBXIT_STATIC_MESH).items():
        options.set_editor_property(k, v)
    data = options.get_editor_property('static_mesh_import_data')
    for k,v in dict(combine_meshes=True, auto_generate_collision=False, generate_lightmap_u_vs=False,
                    convert_scene=True, force_front_x_axis=False, convert_scene_unit=True,
                    normal_import_method=u.FBXNormalImportMethod.FBXNIM_IMPORT_NORMALS).items():
        data.set_editor_property(k, v)
    for k, v in dict(filename=str(path), destination_path=folder, destination_name=name,
                     replace_existing=True, automated=True, save=True, options=options,
                     factory=u.FbxFactory()).items():
        task.set_editor_property(k, v)
    tools.import_asset_tasks([task])
    mesh = assets.load_asset(folder + '/' + name)
    assert mesh, name
    bounds = mesh.get_bounding_box()
    u.log('TIDEKIN_IMPORT ' + name + ' ' + str(bounds.min) + ' .. ' + str(bounds.max) + ' ' +
          str([str(m.material_slot_name) for m in mesh.get_editor_property('static_materials')]))


