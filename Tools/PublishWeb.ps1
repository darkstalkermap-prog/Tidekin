# Publish the browser files from the current remote main without touching the working tree.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
# git mktree treats CR as part of a filename. Write LF records on Windows too.
function New-TidekinWebTree([string[]] $Entries) {
    $start = [System.Diagnostics.ProcessStartInfo]::new('git','mktree')
    $start.UseShellExecute = $false
    $start.CreateNoWindow = $true
    $start.RedirectStandardInput = $true
    $start.RedirectStandardOutput = $true
    $process = [System.Diagnostics.Process]::Start($start)
    try {
        $process.StandardInput.Write(($Entries -join "`n") + "`n")
        $process.StandardInput.Close()
        $id = $process.StandardOutput.ReadToEnd().Trim()
        $process.WaitForExit()
        if ($process.ExitCode -or !$id) { throw 'Could not prepare the Pages tree.' }
        return $id
    } finally {
        $process.Dispose()
    }
}
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    git fetch --quiet origin refs/heads/main
    if ($LASTEXITCODE) { throw 'Could not fetch main.' }
    $source = git rev-parse --verify FETCH_HEAD
    if ($LASTEXITCODE) { throw 'Missing main commit.' }
    $web = @(git ls-tree "${source}:Web" -- assets shell.svg style.css tidekin.js THREE-LICENSE.txt)
    $root = @(git ls-tree $source -- .nojekyll index.html)
    if ($root.Count -ne 2 -or $web.Count -ne 5) { throw 'Incomplete web build on main.' }
    $webTree = New-TidekinWebTree $web
    $tree = New-TidekinWebTree ($root + "040000 tree $webTree`tWeb")
    $files = @(git ls-tree -r --name-only $tree)
    if ($LASTEXITCODE -or $files -notcontains 'index.html' -or $files -notcontains 'Web/tidekin.js' -or
        $files -notcontains 'Web/assets/reed.glb' -or ($files -match '\\r')) { throw 'Invalid Pages paths.' }
    $ref = 'refs/heads/gh-pages'
    $remote = git ls-remote --heads origin $ref
    if ($LASTEXITCODE) { throw 'Could not read the Pages branch.' }
    $parents = @()
    if ($remote) {
        git fetch --quiet origin $ref
        if ($LASTEXITCODE) { throw 'Could not fetch the Pages branch.' }
        $previous = git rev-parse --verify FETCH_HEAD
        if ($LASTEXITCODE) { throw 'Missing Pages commit.' }
        if ((git rev-parse "${previous}^{tree}") -eq $tree) {
            Write-Output "Already published at $previous"
            return
        }
        if ((git log -1 --format=%s $previous) -notlike 'Publish Tidekin web edition from *') {
            throw 'The Pages branch contains an independent change. Review it before publishing.'
        }
        $parents = @('-p',$previous)
    }
    $commit = git commit-tree $tree @parents -m "Publish Tidekin web edition from $source"
    if ($LASTEXITCODE) { throw 'Could not commit the web build.' }
    git push origin "${commit}:${ref}"
    if ($LASTEXITCODE) { throw 'Could not update the Pages branch.' }
    Write-Output "Published $source at $commit"
} finally {
    Pop-Location
}
