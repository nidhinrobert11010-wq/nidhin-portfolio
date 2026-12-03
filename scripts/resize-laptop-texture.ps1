Add-Type -AssemblyName System.Drawing

$assetsDir = "e:\portfolio-master\portfolio-master\app\assets"
$source = Join-Path $assetsDir "Gemini_Generated_Image_mssqlgmssqlgmssq.png"

function Resize-Image($sourcePath, $destPath, $width, $height) {
    $img = [System.Drawing.Image]::FromFile($sourcePath)
    $targetRatio = $width / $height
    $sourceRatio = $img.Width / $img.Height

    if ($sourceRatio -gt $targetRatio) {
        $cropHeight = $img.Height
        $cropWidth = [int]($img.Height * $targetRatio)
        $cropX = [int](($img.Width - $cropWidth) / 2)
        $cropY = 0
    } else {
        $cropWidth = $img.Width
        $cropHeight = [int]($img.Width / $targetRatio)
        $cropX = 0
        $cropY = 0
    }

    $bitmap = New-Object System.Drawing.Bitmap $width, $height
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    $srcRect = New-Object System.Drawing.Rectangle $cropX, $cropY, $cropWidth, $cropHeight
    $destRect = New-Object System.Drawing.Rectangle 0, 0, $width, $height
    $graphics.DrawImage($img, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    $graphics.Dispose()
    $img.Dispose()
    $bitmap.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bitmap.Dispose()
}

Write-Output "Source: $source"
$src = [System.Drawing.Image]::FromFile($source)
Write-Output "Original size: $($src.Width)x$($src.Height)"
$src.Dispose()

Resize-Image $source (Join-Path $assetsDir "corporate-website.png") 1280 800
Resize-Image $source (Join-Path $assetsDir "corporate-website-large.png") 2560 1600

Write-Output "Done: laptop textures saved as corporate-website.png (1280x800) and corporate-website-large.png (2560x1600)"
