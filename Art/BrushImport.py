"""Create the bending grass material for the moving family, wildlife and camera."""
import unreal as u

folder='/Game/Basin/Habitat'
name='M_Brush07'
assets=u.EditorAssetLibrary
edit=u.MaterialEditingLibrary
if assets.does_asset_exist(folder+'/'+name):
    mat=assets.load_asset(folder+'/'+name)
    edit.delete_all_material_expressions(mat)
else:
    mat=u.AssetToolsHelpers.get_asset_tools().create_asset(name,folder,u.Material,u.MaterialFactoryNew())
mat.set_editor_property('two_sided',True)
mat.set_editor_property('used_with_instanced_static_meshes',True)

def node(cls,x,y,**params):
    obj=edit.create_material_expression(mat,getattr(u,'MaterialExpression'+cls),x,y)
    for k,v in params.items():
        obj.set_editor_property(k,v)
    return obj

def shader(source, args, y):
    inputs=[]
    for k in args:
        arg=u.CustomInput()
        arg.set_editor_property('input_name',k)
        inputs.append(arg)
    obj=node('Custom',-520,y,code=source,inputs=inputs,output_type=u.CustomMaterialOutputType.CMOT_FLOAT3)
    for k,v in args.items():
        assert edit.connect_material_expressions(v,'',obj,k)
    return obj

def connect(obj, slot):
    assert edit.connect_material_property(obj,'',getattr(u.MaterialProperty,'MP_'+slot))

pos=node('WorldPosition',-1120,0)
col=node('VertexColor',-1120,200)
time=node('Time',-1120,400)
tile=node('TextureObject',-1120,-200,texture=assets.load_asset(folder+'/Silt'),
          sampler_type=u.MaterialSamplerType.SAMPLERTYPE_MASKS)
base=shader("""
float2 xy=PosWS.xy+PosWS.z*float2(.41,.72);
float3 grain=Texture2DSample(Grain,GrainSampler,xy/218.).rgb-.5;
float3 silt=Texture2DSample(Grain,GrainSampler,xy/65.).rgb-.5;
return pow(saturate(Shade.rgb),2.2)*clamp(1.+dot(grain,float3(.43,.93,.97))+silt.g*.6,.22,1.7);
""",{'PosWS':pos,'Shade':col,'Grain':tile},-200)
connect(base,'BASE_COLOR')
connect(node('Constant',-190,-350,r=.8),'ROUGHNESS')
fill=node('Multiply',-200,150,const_b=.081)
assert edit.connect_material_expressions(base,'',fill,'A')
connect(fill,'EMISSIVE_COLOR')

args={'PosWS':pos,'Sec':time}
source="""
float breeze=.74*sin(dot(PosWS.xy,float2(.007,.005))-Sec*1.6)+.26*sin(dot(PosWS.xy,float2(-.027,.009))-Sec*2.9);
float3 offset=float3(breeze*6.5,breeze*2.5,.42*breeze);
float strength=0;
float2 away=float2(0,0);
float height=0;
"""
for i,(param,radius) in enumerate([('KinA',86),('KinB',86),('KinC',65),('Predator',110),('Grazer',84),('Lens',78)]):
    args[param]=node('VectorParameter',-1120,600+i*160,parameter_name=param,
                     default_value=u.LinearColor(50000,50000,0,1))
    source+="""
{
    float3 d=PosWS.xyz-PARAM.xyz;
    float q=saturate(1.-dot(d.xy,d.xy)/(RADIUS.*RADIUS.));
    float bend=q*q*(3.-2.*q);
    if (bend>strength) {
        away=d.xy*rsqrt(20.+dot(d.xy,d.xy));
        height=clamp(d.z,0.,86.);
        strength=bend;
    }
}
""".replace('PARAM',param).replace('RADIUS',str(radius))
source+="""
return offset+float3(away*min(height*.85,43.),-height*.89)*strength;
"""
gust=shader(source,args,420)
sway=node('Multiply',-170,540)
assert edit.connect_material_expressions(gust,'',sway,'A')
assert edit.connect_material_expressions(col,'A',sway,'B')
connect(sway,'WORLD_POSITION_OFFSET')
edit.recompile_material(mat)
assert assets.save_loaded_asset(mat,only_if_is_dirty=False)
u.log('BRUSH_READY '+mat.get_path_name())

