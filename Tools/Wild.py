"""Create original skin shader and import animated inhabitants and audio in UE5."""
from pathlib import Path
import unreal as u
root = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
folder = '/Game/Basin'
tools = u.AssetToolsHelpers.get_asset_tools()
assets = u.EditorAssetLibrary
ed = u.MaterialEditingLibrary

def setp(obj, **fields):
    for k,v in fields.items():
        obj.set_editor_property(k,v)
    return obj

def create_skin(name='M_Scales'):
    m=assets.load_asset(folder+'/'+name) if assets.does_asset_exist(folder+'/'+name) else tools.create_asset(name,folder,u.Material,u.MaterialFactoryNew())
    ed.delete_all_material_expressions(m)
    setp(m,used_with_skeletal_mesh=True)
    def node(typ,x,y,**kw):
        return setp(ed.create_material_expression(m,getattr(u,'MaterialExpression'+typ),x,y),**kw)
    def link(a,b,i):
        assert ed.connect_material_expressions(a,'',b,i), i
    def output(n,chan):
        assert ed.connect_material_property(n,'',getattr(u.MaterialProperty,'MP_'+chan))
    tint=node('VectorParameter',-920,-420,parameter_name='Tint',default_value=u.LinearColor(.13,.21,.15,1))
    rough=node('ScalarParameter',-420,380,parameter_name='Roughness',default_value=.58)
    amount=node('ScalarParameter',-920,470,parameter_name='Grain',default_value=1.)
    pos=node('PreSkinnedPosition',-1070,30)
    vertex=node('VertexInterpolator',-820,30)
    link(pos,vertex,'')
    code="""
    struct Ridge {
        float hash(float3 p) {
            p=frac(p*float3(.1031,.1030,.0973));
            p+=dot(p,p.yxz+33.33);
            return frac((p.x+p.y)*p.z);
        }
        float n(float3 p) {
            float3 k=floor(p), f=frac(p); f=f*f*(3.-2.*f);
            return lerp(lerp(lerp(hash(k),hash(k+float3(1,0,0)),f.x),
                lerp(hash(k+float3(0,1,0)),hash(k+float3(1,1,0)),f.x),f.y),
                lerp(lerp(hash(k+float3(0,0,1)),hash(k+float3(1,0,1)),f.x),
                lerp(hash(k+float3(0,1,1)),hash(k+1.),f.x),f.y),f.z);
        }
    };
    Ridge r;
    float3 p=PointCM;
    float macro=r.n(p*float3(.074,.16,.128));
    float fine=r.n(p*.56);
    float pores=r.n(p*3.);
    float freckle=smoothstep(.68,.82,fine+.11*(macro-.5));
    float3 q=p*float3(.78,1.26,1.13)+.3*fine;
    float ridge=smoothstep(.41,.5,max(abs(frac(q.x+.5*floor(q.z))-.5),abs(frac(q.z)-.5)));
    float fade=1.-smoothstep(.27,1.2,max(length(ddx(p)),length(ddy(p))));
    float mask=.66+.49*macro+.24*fine-.46*freckle+fade*(.34*(pores-.5)-ridge*.22);
    return Pigment*lerp(1.,mask,Grain)+Grain*float3(.037,.024,.009)*smoothstep(.64,.96,macro);
    """
    inputs=['PointCM','Pigment','Grain']
    if name=='M_LivingSkin':
        inputs.extend(['Pattern','Glow'])
        pattern=node('ScalarParameter',-930,560,parameter_name='Pattern',default_value=0.)
        glow=node('ScalarParameter',-930,630,parameter_name='Glow',default_value=0.)
        code=code.replace('return Pigment*', """
        // Skin detail follows rest coordinates. Break up the edge of the
        // flank bands with the same field as the underlying pigment.
        float wave=sin(p.x*.35+p.z*.158+macro*3.+fine*.36);
        float blotch=smoothstep(.48,.87,wave+.25*macro);
        float dapple=smoothstep(.48,.66,r.n(p*.145+3.7*macro));
        float lightmark=lerp(.62+blotch*.63,.69+.89*dapple,saturate(Pattern-1.));
        mask*=lerp(1.,lightmark,saturate(Pattern));
        return Pigment*""")
    expr=node('Custom',-410,-110,code=code,description='Embedded pigment and fine scales',
              inputs=[setp(u.CustomInput(),input_name=k) for k in inputs])
    link(vertex,expr,'PointCM')
    link(tint,expr,'Pigment')
    link(amount,expr,'Grain')
    if name=='M_LivingSkin':
        link(pattern,expr,'Pattern')
        link(glow,expr,'Glow')
    output(expr,'BASE_COLOR')
    output(rough,'ROUGHNESS')
    ambient=node('Multiply',-180,160,const_b=.048)
    link(expr,ambient,'A')
    if name=='M_LivingSkin':
        ambient.set_editor_property('const_b',.07)
        boost=node('Multiply',-100,430)
        link(expr,boost,'A')
        link(glow,boost,'B')
        raised=node('Add',60,170)
        link(ambient,raised,'A')
        link(boost,raised,'B')
        ambient=raised
    output(ambient,'EMISSIVE_COLOR')
    ed.recompile_material(m)
    assets.save_loaded_asset(m,False)

def import_file(src,name,options=None):
    t=setp(u.AssetImportTask(),filename=str(src),destination_path=folder,destination_name=name,
           replace_existing=True,replace_existing_settings=True,automated=True,save=True)
    if options:
        setp(t,options=options,factory=u.FbxFactory())
    tools.import_asset_tasks([t])
    objs=t.get_objects()
    u.log('WILD_IMPORT '+name+' '+str([a.get_path_name() for a in objs]))
    assert objs, name
    return objs

def fauna(source,*actions):
    prefix="Skimmer04" if source=="Skimmer" else source if source=="Shell" else source+"03"
    if source in ('Veilwing','Reed06','Reed07','Reed12','Shell07','Hunter06'): prefix=source
    path=root/'Art'/'Real'
    src=path/(source+'.fbx')
    if not src.exists():
        return
    opts=setp(u.FbxImportUI(),import_mesh=True, import_materials=False,import_textures=False,
        import_as_skeletal=True,automated_import_should_detect_type=False,create_physics_asset=False,
        import_animations=False,mesh_type_to_import=u.FBXImportType.FBXIT_SKELETAL_MESH)
    setp(opts.get_editor_property('skeletal_mesh_import_data'),convert_scene=True,force_front_x_axis=False,
        convert_scene_unit=True,normal_import_method=u.FBXNormalImportMethod.FBXNIM_IMPORT_NORMALS)
    import_file(src,prefix,opts)
    mesh=assets.load_asset(folder+'/'+prefix)
    sk=mesh.get_editor_property('skeleton')
    u.log('WILD_SLOTS '+prefix+' '+str([str(x.material_slot_name) for x in mesh.get_editor_property('materials')]))
    clips=('Beat','Glide') if source in ('Skimmer','Veilwing') else ('Walk','Idle','Run',*actions)
    for suffix in clips:
        clip=src if suffix in ('Walk','Beat') else path/(source+suffix+'.fbx')
        if not clip.exists(): continue
        opt=setp(u.FbxImportUI(),import_mesh=False,import_materials=False,import_textures=False,import_as_skeletal=True,
            automated_import_should_detect_type=False,import_animations=True,skeleton=sk,
            mesh_type_to_import=u.FBXImportType.FBXIT_ANIMATION)
        setp(opt.get_editor_property('anim_sequence_import_data'),use_default_sample_rate=False,custom_sample_rate=60)
        import_file(clip,prefix+suffix,opt)

import os
shell_only=os.getenv('TIDEKIN_SHELL_IMPORT')=='1'
reed_only=os.getenv('TIDEKIN_REED_IMPORT')=='1'
audio_only=os.getenv('TIDEKIN_AUDIO_IMPORT')=='1'
coast_only=os.getenv('TIDEKIN_COAST_IMPORT')=='1'
frontier=os.getenv('TIDEKIN_FRONTIER_IMPORT')=='1'
if not coast_only and not audio_only:
    if not shell_only: fauna('Reed12','Feed','Bite','Brace','Listen','Graze')
    if not reed_only: fauna('Shell07','Feed')
if not coast_only and not audio_only and not reed_only and not shell_only:
    create_skin('M_LivingSkin')
    for species,actions in [('Reed06',('Feed','Bite','Brace','Listen')),('Hunter06',('Bite','Hit','Roar')),('Veilwing',())]:
        fauna(species,*actions)
    if not frontier: create_skin()
for f in (root/'Art'/'Sounds').glob('*.wav'):
    if reed_only or shell_only: continue
    if audio_only and f.stem not in ('DawnWind','NightGrove','Nectar','WingRustle'): continue
    if audio_only or not assets.does_asset_exist(folder+'/'+f.stem):
        import_file(f,f.stem)
    if f.stem in ('Marsh','DawnWind','NightGrove'):
        wave=assets.load_asset(folder+'/'+f.stem)
        setp(wave,looping=True)
        assert assets.save_loaded_asset(wave,only_if_is_dirty=False), f.stem
        u.log('WILD_LOOP '+f.stem+' '+str(wave.get_editor_property('looping')))
if not coast_only and not frontier and not audio_only and not reed_only and not shell_only:
    fauna('Reed','Feed','Bite','Brace')
    fauna('Hunter','Bite','Hit')
    fauna('Shell','Feed')
if not frontier and not audio_only and not reed_only and not shell_only: fauna('Skimmer')
assets.save_directory(folder,only_if_is_dirty=frontier or coast_only or audio_only or reed_only or shell_only,recursive=False)


