# uso: foglio.ps1 <json> : { "out": "...", "titolo": "...", "alt": 640, "righe": [ { "etichetta": "PRIMA", "foto": [ ["file","didascalia"], ... ] }, ... ] }
param([string]$json)
Add-Type -AssemblyName System.Drawing
$cfg = Get-Content -Raw -Encoding UTF8 $json | ConvertFrom-Json
$A = [int]$cfg.alt; $pad = 16; $tit = 44; $did = 40; $etW = 90
$righe = @()
foreach ($r in $cfg.righe) {
  $imgs = @(); foreach ($f in $r.foto) { $im = [System.Drawing.Image]::FromFile($f[0]); $w = [int]($im.Width * $A / $im.Height); $imgs += ,@($im, $w, $f[1]) }
  $righe += ,@($r.etichetta, $imgs)
}
$larg = 0; foreach ($r in $righe) { $l = $etW + $pad; foreach ($i in $r[1]) { $l += $i[1] + $pad }; if ($l -gt $larg) { $larg = $l } }
$alt = $tit + $righe.Count * ($A + $did + $pad) + $pad
$bmp = New-Object System.Drawing.Bitmap ([int]$larg), ([int]$alt)
$g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'; $g.TextRenderingHint = 'AntiAlias'
$g.Clear([System.Drawing.Color]::FromArgb(24,26,34))
$fT = New-Object System.Drawing.Font('Segoe UI', 17, [System.Drawing.FontStyle]::Bold)
$fD = New-Object System.Drawing.Font('Segoe UI', 10)
$fE = New-Object System.Drawing.Font('Segoe UI', 14, [System.Drawing.FontStyle]::Bold)
$bi = [System.Drawing.Brushes]::White; $gr = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(200,200,210))
$g.DrawString($cfg.titolo, $fT, $bi, 14, 8)
$y = $tit
foreach ($r in $righe) {
  $col = if ($r[0] -eq 'PRIMA') { [System.Drawing.Color]::FromArgb(255,110,110) } else { [System.Drawing.Color]::FromArgb(90,220,140) }
  $g.DrawString($r[0], $fE, (New-Object System.Drawing.SolidBrush $col), 10, $y + $A/2 - 12)
  $x = $etW + $pad
  foreach ($i in $r[1]) {
    $g.DrawImage($i[0], (New-Object System.Drawing.Rectangle ([int]$x), ([int]$y), ([int]$i[1]), ([int]$A)))
    $g.DrawString($i[2], $fD, $gr, (New-Object System.Drawing.RectangleF ([single]$x), ([single]($y + $A + 3)), ([single]$i[1]), ([single]($did - 4))))
    $x += $i[1] + $pad
  }
  $y += $A + $did + $pad
}
$bmp.Save($cfg.out, [System.Drawing.Imaging.ImageFormat]::Png)
foreach ($r in $righe) { foreach ($i in $r[1]) { $i[0].Dispose() } }
$g.Dispose(); $bmp.Dispose(); "fatto " + $cfg.out
