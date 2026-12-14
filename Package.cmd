@echo off
setlocal
cd /d "%~dp0"
call "G:\Unreal Engine\UE_5.8\Engine\Build\BatchFiles\RunUAT.bat" BuildCookRun -project="%CD%\Tidekin.uproject" -nop4 -platform=Win64 -clientconfig=Development -build -cook -map=/Engine/Maps/Entry -stage -pak -archive -archivedirectory="%CD%\Releases\V16" -unattended -utf8output -noP4 -nocompileeditor -NoSubmit
exit /b %ERRORLEVEL%
