"""Import just the four authored sky, ridge and river sounds into Unreal."""
from pathlib import Path
import unreal as u

project = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
tools = u.AssetToolsHelpers.get_asset_tools()
assets = u.EditorAssetLibrary
for name in ('StarSong', 'FrostWind', 'RiverRun', 'Windray'):
    src = project / 'Art' / 'Sounds' / (name + '.wav')
    assert src.is_file(), src
    task = u.AssetImportTask()
    for prop, value in dict(filename=str(src), destination_path='/Game/Basin',
                            destination_name=name, replace_existing=True,
                            replace_existing_settings=True, automated=True, save=True).items():
        task.set_editor_property(prop, value)
    tools.import_asset_tasks([task])
    items = task.get_objects()
    assert len(items)==1 and isinstance(items[0],u.SoundWave), name
    sound = items[0]
    assert sound.get_path_name() == '/Game/Basin/'+name+'.'+name, sound.get_path_name()
    looping = name != 'Windray'
    sound.set_editor_property('looping',looping)
    assert assets.save_loaded_asset(sound,only_if_is_dirty=False), name
    assert sound.get_editor_property('looping') == looping, name
    u.log('TIDEKIN_SKY '+sound.get_path_name()+' loop='+str(looping))
