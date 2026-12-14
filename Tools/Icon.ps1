# Tidekin badge. Draw at each target size to keep the edge readable in Explorer.
Add-Type -AssemblyName System.Drawing
$dir=Join-Path $PSScriptRoot '..\Build\Windows'
[void](New-Item -Force -ItemType Directory -Path $dir)
$files=foreach($n in @(16,24,32,40,48,64,128,256)) {
    $bmp=[Drawing.Bitmap]::new($n,$n)
    $g=[Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.ScaleTransform($n/256.0,$n/256.0)
    $g.FillEllipse([Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(9,39,43)),4,4,248,248)
    $warm=[Drawing.Color]::FromArgb(247,171,90)
    $mint=[Drawing.Color]::FromArgb(161,232,191)
    $g.DrawArc([Drawing.Pen]::new($mint,9),21,21,214,214,130,281)
    $g.FillEllipse([Drawing.SolidBrush]::new($warm),103,52,50,50)
    $pen=[Drawing.Pen]::new($mint,15)
    $pen.StartCap='Round'
    $pen.EndCap='Round'
    $g.DrawBezier($pen,61,132,116,86,158,164,200,111)
    $g.DrawBezier($pen,74,169,111,134,151,200,185,149)
    $g.DrawBezier($pen,128,128,132,178,117,200,103,218)
    $ms=[IO.MemoryStream]::new()
    $bmp.Save($ms,[Drawing.Imaging.ImageFormat]::Png)
    [pscustomobject]@{Size=$n;Data=$ms.ToArray()}
    $g.Dispose()
    $bmp.Dispose()
    $ms.Dispose()
}
$w=[IO.BinaryWriter]::new([IO.File]::Create((Join-Path $dir 'Application.ico')))
$w.Write([uint16]0)
$w.Write([uint16]1)
$w.Write([uint16]$files.Count)
$pos=6+16*$files.Count
foreach($f in $files) {
    $w.Write([byte]($f.Size%256))
    $w.Write([byte]($f.Size%256))
    $w.Write([uint16]0)
    $w.Write([uint16]1)
    $w.Write([uint16]32)
    $w.Write([int]$f.Data.Length)
    $w.Write([int]$pos)
    $pos+=$f.Data.Length
}
foreach($f in $files){$w.Write([byte[]]$f.Data)}
$w.Dispose()

