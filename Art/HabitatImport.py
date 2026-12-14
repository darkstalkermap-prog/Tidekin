"""Import the original terrain, props, animation materials and noise tile with UE 5.8."""
from pathlib import Path
import unreal as u

folder='/Game/Basin/Habitat'
tools=u.AssetToolsHelpers.get_asset_tools()
assets=u.EditorAssetLibrary
edit=u.MaterialEditingLibrary
src=Path(__file__).parent/'Habitat'
def setp(obj,**params):
    for k,v in params.items():obj.set_editor_property(k,v)
    return obj

def import_asset(path,**kwargs):
    task=setp(u.AssetImportTask(),filename=str(path),destination_path=folder,
        destination_name=path.stem,replace_existing=True,automated=True,save=True,**kwargs)
    tools.import_asset_tasks([task])
    a=assets.load_asset(folder+'/'+path.stem)
    assert a,path.stem
    return a

tile=import_asset(src/'Silt.tga')
setp(tile,srgb=False,compression_settings=u.TextureCompressionSettings.TC_MASKS)
assets.save_loaded_asset(tile)

def material(name,wet=False,wind=False):
    if assets.does_asset_exist(folder+'/'+name):
        mat=assets.load_asset(folder+'/'+name)
        edit.delete_all_material_expressions(mat)
    else:
        mat=tools.create_asset(name,folder,u.Material,u.MaterialFactoryNew())
    setp(mat,two_sided=True,used_with_instanced_static_meshes=True)
    def node(cls,x,y,**kw):
        return setp(edit.create_material_expression(mat,cls,x,y),**kw)
    def link(a,b,pin):
        assert edit.connect_material_expressions(a,'',b,pin),pin
    def prop(e,pin):
        assert edit.connect_material_property(e,'',getattr(u.MaterialProperty,'MP_'+pin)),pin
    tc=node(u.MaterialExpressionTextureObject,-1200,280,texture=tile,
            sampler_type=u.MaterialSamplerType.SAMPLERTYPE_MASKS)
    xyz=node(u.MaterialExpressionWorldPosition,-1200,0)
    col=node(u.MaterialExpressionVertexColor,-1200,170)
    clock=node(u.MaterialExpressionTime,-1200,600)
    def shader(txt,inputs,y):
        op=node(u.MaterialExpressionCustom,-780,y,code=txt,
                inputs=[setp(u.CustomInput(),input_name=k) for k in inputs],
                output_type=u.CustomMaterialOutputType.CMOT_FLOAT3)
        for k,v in inputs.items():link(v,op,k)
        return op
    args={'PosWS':xyz,'Shade':col,'Grain':tc}
    if wet:args['Sec']=clock
    hlsl="""
float2 geom = (PosWS.xy + PosWS.z * float2(0.41,0.72));
float3 pigment = pow(saturate(Shade.rgb),2.2);
"""
    if not wet:
        hlsl+="""
float3 soil = Texture2DSample(Grain,GrainSampler,geom/275.).rgb - 0.50;
float3 silt = Texture2DSample(Grain,GrainSampler,geom/63.).rgb - 0.50;
float smear = Texture2DSample(Grain,GrainSampler,geom/float2(1760.,860.)).g;
float relief = clamp(1.+soil.r*0.35 + soil.g*0.83 + soil.b*1.12 + silt.g*.38 + silt.b*.63 + (smear-0.5)*0.73,0.12,1.75);
return pigment * relief * float3(0.95+0.12*smear,1.,1.06-0.15*smear);
"""
    else:
        hlsl+="""
float3 ripple = Texture2DSample(Grain,GrainSampler,geom / float2(157.,407.) + Sec*float2(.05,-.02)).rgb;
float3 wave = Texture2DSample(Grain,GrainSampler,geom / float2(293.,597.) + Sec*float2(-.03,.04)).rgb;
return pigment * (0.57 + ripple.g*.49 + wave.g*.35) + .07 * saturate((ripple.g + wave.g - 1.42)*2.1);
"""
    base=shader(hlsl,args,100)
    prop(base,'BASE_COLOR')
    prop(node(u.MaterialExpressionConstant,-260,-70,r=.19 if wet else .83),'ROUGHNESS')
    ambient=node(u.MaterialExpressionMultiply,-200,270,const_b=.17 if wet else .085)
    link(base,ambient,'A')
    prop(ambient,'EMISSIVE_COLOR')
    if wet:
        norm=shader("""
float2 uv = PosWS.xy / float2(210.,510.);
float2 rip = Texture2DSample(Grain,GrainSampler,uv + Sec * float2(.03,-.02)).rg;
float2 waves = Texture2DSample(Grain,GrainSampler,uv.yx*0.85 + Sec * float2(-.041,.09)).gr;
return normalize(float3( (rip + waves - 1.) * float2(.20,.09),1.));
""",{'PosWS':xyz,'Sec':clock,'Grain':tc},570)
        prop(norm,'NORMAL')
    if wind:
        # Only exposed blade tips and high branches flutter. This field is
        # anchored in world space so a gust crosses neighbouring instances.
        gust=shader("""
float primary = sin(dot(PosWS.xy,float2(0.007,0.005)) - Sec*1.6);
float local = sin(dot(PosWS.xy,float2(-0.027,0.009)) - Sec*2.9);
float amount = primary*0.74 + local*0.26;
return float3(amount*6.5,amount*2.5,local*0.6);
""",{'PosWS':xyz,'Sec':clock},610)
        sway=node(u.MaterialExpressionMultiply,-180,580)
        link(gust,sway,'A')
        assert edit.connect_material_expressions(col,'A',sway,'B')
        prop(sway,'WORLD_POSITION_OFFSET')
    edit.recompile_material(mat)
    assets.save_loaded_asset(mat)
    return mat

terrain=material('M_Habitat')
water=material('M_Lagoon',True)
leaves=material('M_Breeze',wind=True)
canopy={'Mangrove','Russet','Redspire','Sedge','Grass','Straw','Fern','SilkRush'}

for path in sorted(src.glob('*.fbx')):
    options=setp(u.FbxImportUI(),import_materials=False,import_textures=False,import_as_skeletal=False,
                 automated_import_should_detect_type=False,mesh_type_to_import=u.FBXImportType.FBXIT_STATIC_MESH)
    setp(options.get_editor_property('static_mesh_import_data'),combine_meshes=True,auto_generate_collision=False,
        generate_lightmap_u_vs=False,convert_scene=True,force_front_x_axis=False,convert_scene_unit=True,
        vertex_color_import_option=u.VertexColorImportOption.REPLACE,
        normal_import_method=u.FBXNormalImportMethod.FBXNIM_IMPORT_NORMALS)
    mesh=import_asset(path, options=options, factory=u.FbxFactory())
    mesh.set_material(0,water if path.stem in {'Lagoon','MineralPool'} else leaves if path.stem in canopy else terrain)
    assets.save_loaded_asset(mesh, False)
    print('Habitat  ',path.stem,mesh.get_bounding_box().max)
