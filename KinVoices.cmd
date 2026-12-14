@echo off
setlocal
cd /d "%~dp0"
if not exist "Saved\Logs" mkdir "Saved\Logs"
"G:\Unreal Engine\UE_5.8\Engine\Binaries\Win64\UnrealEditor-Cmd.exe" "%CD%\Tidekin.uproject" -run=pythonscript -script="%CD%\Tools\KinVoices.py" -abslog="%CD%\Saved\Logs\KinVoices.log" -nullrhi -nosound -unattended -nop4 -stdout -NoSplash > "%CD%\Saved\KinVoicesReport.txt" 2>&1
exit /b %ERRORLEVEL%
