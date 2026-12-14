@echo off
cd /d "%~dp0"
call "G:\Unreal Engine\UE_5.8\Engine\Build\BatchFiles\Build.bat" TidekinEditor Win64 Development "-Project=%CD%\Tidekin.uproject" -WaitMutex -MaxParallelActions=6
exit /b %ERRORLEVEL%
