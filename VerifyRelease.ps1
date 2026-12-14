# Run from PowerShell on the packaged Development build. All modes disable gameplay saves.
[CmdletBinding()]
param([switch]$CheckContinue,[switch]$CheckPacing,[switch]$CheckDesktop)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$release = Join-Path $root 'Releases\V17\Windows'
$exe = (Resolve-Path (Join-Path $release 'Tidekin.exe')).Path
$logs = New-Item -Path (Join-Path $root 'Saved\Logs') -ItemType Directory -Force
function Test-TidekinBuild {
    param([string]$Mode,[string]$Options,[string]$Marker,[string]$LogName=$Mode)
    $log = Join-Path $logs.FullName ("Release-" + $LogName + ".log")
    $start = Get-Date
    $arguments = "-$Mode $Options -unattended -RenderOffscreen -nosplash -windowed -ForceRes -abslog=""$log"""
    $game = Start-Process -FilePath $exe -ArgumentList $arguments -WorkingDirectory $release -WindowStyle Hidden -PassThru -Wait
    if ($game.ExitCode -ne 0 -or (Get-Item -LiteralPath $log).LastWriteTime -lt $start -or
        !(Select-String -LiteralPath $log -SimpleMatch $Marker -Quiet) -or
        (Select-String -LiteralPath $log -Pattern 'Ensure condition failed|Fatal error:|: Error:|BasinSmoke .* : FAILED' -Quiet)) {
        throw "$Mode failed. See $log"
    }
    Select-String -LiteralPath $log -Pattern 'result PASS|Starfall home|Cloudroot reunion|Undertow home|Herd meadow|Windways route|TidekinTrail result|Journey origin|Journey trials|Journey family|Journey output|restored generation' | ForEach-Object Line
}
$inputOptions = '-ResX=1920 -ResY=1080'
if ($CheckContinue) {
    $file = Join-Path $release 'Tidekin\Saved\SaveGames\Tidekin01.sav'
    $original = (Get-FileHash -LiteralPath $file).Hash
    $inputOptions += ' -TidekinResume'
}
$displayFolder=(New-Item -ItemType Directory -Force -Path (Join-Path $root 'Saved\DisplayTest')).FullName
Test-TidekinBuild 'StarJourney' ('-TidekinJourney -TidekinDisplayTest -ResX=1600 -ResY=900 -UserDir="' + $displayFolder + '"') 'Display check result PASS' 'Display'
Test-TidekinBuild 'StarJourney' '-TidekinJourney -ResX=1920 -ResY=1080 -benchmark -fps=30' 'StarJourney result PASS'
Test-TidekinBuild 'CanopyJourney' '-TidekinJourney -ResX=1920 -ResY=1080 -benchmark -fps=30' 'CanopyJourney result PASS'
Test-TidekinBuild 'ReefJourney' '-TidekinJourney -ResX=1920 -ResY=1080 -benchmark -fps=30' 'ReefJourney result PASS'
Test-TidekinBuild 'HerdJourney' '-TidekinJourney -ResX=1920 -ResY=1080 -benchmark -fps=30' 'HerdJourney result PASS'
Test-TidekinBuild 'WindJourney' '-TidekinJourney -ResX=1920 -ResY=1080 -benchmark -fps=30' 'WindJourney result PASS'
Test-TidekinBuild 'TidekinAlternate' '-TidekinJourney -nullrhi -nosound -benchmark -fps=30' 'Journey result PASS'
Test-TidekinBuild 'TidekinTrail' '-TidekinJourney -nullrhi -nosound -benchmark -fps=30' 'TidekinTrail result: PASSED'
Test-TidekinBuild 'TidekinTrail' '-TidekinJourney -TidekinRange -nullrhi -nosound -benchmark -fps=30' 'TidekinTrail result: PASSED' 'Range'
if ($CheckPacing) {
    foreach ($rate in 15,60,120) {
        Test-TidekinBuild 'TidekinTrail' "-TidekinJourney -TidekinRange -nullrhi -nosound -benchmark -fps=$rate" 'TidekinTrail result: PASSED' "Highlands$rate"
        Test-TidekinBuild 'StarJourney' "-TidekinJourney -nullrhi -nosound -benchmark -fps=$rate" 'StarJourney result PASS' "Grove$rate"
        Test-TidekinBuild 'CanopyJourney' "-TidekinJourney -nullrhi -nosound -benchmark -fps=$rate" 'CanopyJourney result PASS' "Climb$rate"
        Test-TidekinBuild 'ReefJourney' "-TidekinJourney -nullrhi -nosound -benchmark -fps=$rate" 'ReefJourney result PASS' "Dive$rate"
        Test-TidekinBuild 'HerdJourney' "-TidekinJourney -nullrhi -nosound -benchmark -fps=$rate" 'HerdJourney result PASS' "Escort$rate"
        Test-TidekinBuild 'WindJourney' "-TidekinJourney -nullrhi -nosound -benchmark -fps=$rate" 'WindJourney result PASS' "Flight$rate"
    }
    # Check the full timed crossing on each path as well. The default
    # alternate journey above already covers Moonwood at 30 Hz.
    foreach ($rate in 30,60) {
        Test-TidekinBuild 'TidekinJourney' "-TidekinTrials -nullrhi -nosound -benchmark -fps=$rate" 'Journey result PASS' "Dawn$rate"
    }
    Test-TidekinBuild 'TidekinAlternate' '-TidekinJourney -nullrhi -nosound -benchmark -fps=60' 'Journey result PASS' 'Moon60'
}
Test-TidekinBuild 'BasinSmoke' $inputOptions 'BasinSmoke result PASS'
Test-TidekinBuild 'TidekinJourney' '-TidekinTrials -NoVSync -ResX=2560 -ResY=1440' 'Journey result PASS'
if ($CheckDesktop) {
    # Keep 900p captures separate from the gallery. Let the real clock drive this pass.
    $output = (New-Item -ItemType Directory -Force -Path (Join-Path $root 'Saved\DesktopClimb')).FullName
    $desktop = '-TidekinJourney -ResX=1600 -ResY=900 -ExecCmds="t.MaxFPS 90" -UserDir="' + $output + '"'
    Test-TidekinBuild 'CanopyJourney' $desktop 'CanopyJourney result PASS' 'DesktopClimb'
    $starOutput = (New-Item -ItemType Directory -Force -Path (Join-Path $root 'Saved\DesktopStarfall')).FullName
    Test-TidekinBuild 'StarJourney' ($desktop.Replace($output,$starOutput)) 'StarJourney result PASS' 'DesktopStarfall'
}
if ($CheckContinue -and ((Get-FileHash -LiteralPath $file).Hash -ne $original)) {
    throw 'Save file changed during the release check'
}

