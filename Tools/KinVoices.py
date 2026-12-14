"""Import only the four non-looping Tidekin family answers."""
from pathlib import Path
import unreal as u

project = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
tools = u.AssetToolsHelpers.get_asset_tools()
assets = u.EditorAssetLibrary
for name in ('Hatchling', 'KinBond', 'WestAnswer', 'EastAnswer'):
    src = project / 'Art' / 'Sounds' / (name + '.wav')
    assert src.is_file(), src
    task = u.AssetImportTask()
    for prop, value in dict(filename=str(src), destination_path='/Game/Basin',
                            destination_name=name, replace_existing=True,
                            replace_existing_settings=True, automated=True, save=True).items():
        task.set_editor_property(prop, value)
    tools.import_asset_tasks([task])
    items = task.get_objects()
    assert len(items) == 1 and isinstance(items[0], u.SoundWave), name
    sound = items[0]
    assert sound.get_path_name() == '/Game/Basin/'+name+'.'+name, sound.get_path_name()
    sound.set_editor_property('looping', False)
    assert assets.save_loaded_asset(sound, only_if_is_dirty=False), name
    assert not sound.get_editor_property('looping'), name
    u.log('TIDEKIN_KIN '+sound.get_path_name()+' loop=False')
