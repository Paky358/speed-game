# foglio di foto affiancate (senza Edge): powershell -File montaggio.ps1 <uscita.png> <altezza> <titolo> <foto1|didascalia1> <foto2|didascalia2> ...
param([string]$out, [int]$alt, [string]$tit)
Add-Type -AssemblyName System.Drawing
$voci = $args | ForEach-Object { $p = $_ -split '\|', 2; ,@($p[0], $(if ($p.Length -gt 1) { $p[1] } else { [IO.Path]::GetFileNameWithoutExtension($p[0]) })) }
$imgs = $voci | ForEach-Object { [Drawing.Image]::FromFile($_[0]) }
$larg = 0; $ws = @(); foreach ($i in $imgs) { $w = [int]($i.Width * $alt / $i.Height); $ws += $w; $larg += $w + 12 }
$cap = 64; $top = 44
$bmp = New-Object Drawing.Bitmap ([int]($larg + 12)), ([int]($alt + $top + $cap + 12))
$g = [Drawing.Graphics]::FromImage($bmp); $g.Clear([Drawing.Color]::FromArgb(21, 22, 28)); $g.InterpolationMode = 'HighQualityBicubic'; $g.TextRenderingHint = 'AntiAlias'
$f1 = New-Object Drawing.Font 'Segoe UI', 15, ([Drawing.FontStyle]::Bold); $f2 = New-Object Drawing.Font 'Segoe UI', 10
$g.DrawString($tit, $f1, [Drawing.Brushes]::White, 12, 8)
$x = 12
for ($k = 0; $k -lt $imgs.Count; $k++) {
  $g.DrawImage($imgs[$k], $x, $top, $ws[$k], $alt)
  $g.DrawString($voci[$k][1], $f2, [Drawing.Brushes]::Gainsboro, (New-Object Drawing.RectangleF $x, ($top + $alt + 4), $ws[$k], $cap))
  $x += $ws[$k] + 12
}
$bmp.Save($out, [Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $bmp.Dispose(); $imgs | ForEach-Object { $_.Dispose() }
"ok $out"
