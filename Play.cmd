@echo off
cd /d "%~dp0"
if not exist Binaries\Win64\UnrealEditor-Tidekin.dll (
    call Build.cmd
    if errorlevel 1 (
        pause
        exit /b 1
    )
)
start "" "G:\Unreal Engine\UE_5.8\Engine\Binaries\Win64\UnrealEditor.exe" "%CD%\Tidekin.uproject" -game -windowed -ResX=1600 -ResY=900 -NoSplash
