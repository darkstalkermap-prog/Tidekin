@echo off
cd /d "%~dp0"
if not exist "Saved" mkdir "Saved"
"G:\Unreal Engine\UE_5.8\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "%CD%\Tidekin.uproject" -run=pythonscript -script="%CD%\Art\BrushImport.py" -ini:Engine:[ConsoleVariables]:Interchange.FeatureFlags.Import.FBX=0 -abslog="%CD%\Saved\Logs\Brush.log" -nullrhi -nosound -unattended -nop4 -stdout -NoSplash > "%CD%\Saved\BrushReport.txt" 2>&1
exit /b %ERRORLEVEL%



