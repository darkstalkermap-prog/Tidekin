@echo off
setlocal
cd /d "%~dp0"
set "UE=G:\Unreal Engine\UE_5.8\Engine\Binaries\Win64\UnrealEditor-Cmd.exe"
if not exist "Saved\Logs" mkdir "Saved\Logs"
"%UE%" "%CD%\Tidekin.uproject" -game -nullrhi -nosound -unattended -nop4 -nosplash -stdout -abslog="%CD%\Saved\Logs\SimTests.log" -ExecCmds="Automation RunTests Tidekin.Sim" -TestExit="Automation Test Queue Empty" > "Saved\TestsOut.txt" 2>&1
if errorlevel 1 exit /b 1
findstr /c:"Test Completed" "Saved\Logs\SimTests.log"
findstr /c:"Result={Fail" "Saved\Logs\SimTests.log" >nul && exit /b 1
findstr /c:"130 tests performed" "Saved\Logs\SimTests.log" >nul || exit /b 1
"%UE%" "%CD%\Tidekin.uproject" -game -BasinSmoke -RenderOffscreen -windowed -ResX=1280 -ResY=720 -NoSplash -nosound -unattended -nop4 -stdout -abslog="%CD%\Saved\Logs\Smoke.log" > "Saved\SmokeOut.txt" 2>&1
if errorlevel 1 exit /b 1
findstr /c:"BasinSmoke result PASS" "Saved\Logs\Smoke.log" || exit /b 1
exit /b 0


