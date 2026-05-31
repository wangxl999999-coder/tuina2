Add-Type -AssemblyName System.Drawing
$size = 81
$basePath = "d:\my\zhongqq\tuina2\images"

$iconDefs = @(
  @("tab-home", "#999999"),
  @("tab-home-active", "#4CAF50"),
  @("tab-gift", "#999999"),
  @("tab-gift-active", "#4CAF50"),
  @("tab-cart", "#999999"),
  @("tab-cart-active", "#4CAF50"),
  @("tab-mine", "#999999"),
  @("tab-mine-active", "#4CAF50")
)

foreach ($def in $iconDefs) {
  $name = $def[0]
  $color = $def[1]
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)
  $brush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($color))

  if ($name -like "*home*") {
    $pts = @(
      (New-Object System.Drawing.Point(40, 10)),
      (New-Object System.Drawing.Point(70, 35)),
      (New-Object System.Drawing.Point(70, 70)),
      (New-Object System.Drawing.Point(50, 70)),
      (New-Object System.Drawing.Point(50, 50)),
      (New-Object System.Drawing.Point(30, 50)),
      (New-Object System.Drawing.Point(30, 70)),
      (New-Object System.Drawing.Point(10, 70)),
      (New-Object System.Drawing.Point(10, 35))
    )
    $g.FillPolygon($brush, $pts)
  } elseif ($name -like "*gift*") {
    $g.FillRectangle($brush, 20, 35, 40, 35)
    $g.FillRectangle($brush, 15, 30, 50, 10)
    $g.FillEllipse($brush, 25, 15, 15, 18)
    $g.FillEllipse($brush, 40, 15, 15, 18)
  } elseif ($name -like "*cart*") {
    $pts = @(
      (New-Object System.Drawing.Point(10, 20)),
      (New-Object System.Drawing.Point(25, 20)),
      (New-Object System.Drawing.Point(30, 55)),
      (New-Object System.Drawing.Point(65, 55)),
      (New-Object System.Drawing.Point(70, 25)),
      (New-Object System.Drawing.Point(30, 25))
    )
    $g.FillPolygon($brush, $pts)
    $g.FillEllipse($brush, 32, 58, 10, 10)
    $g.FillEllipse($brush, 55, 58, 10, 10)
  } elseif ($name -like "*mine*") {
    $g.FillEllipse($brush, 28, 8, 24, 24)
    $g.FillEllipse($brush, 15, 40, 50, 35)
  }

  $savePath = Join-Path $basePath "$name.png"
  $bmp.Save($savePath, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  Write-Host "Created $name.png"
}

Write-Host "All icons created!"
