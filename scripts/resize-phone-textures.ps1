Add-Type -AssemblyName System.Drawing

$assetsDir = "e:\portfolio-master\portfolio-master\app\assets"
$sizes = @(
    @{ Name = "erp-mobile-login.png"; Width = 375; Height = 812 },
    @{ Name = "erp-mobile-login-large.png"; Width = 750; Height = 1624 },
    @{ Name = "erp-mobile-dashboard.png"; Width = 375; Height = 812 },
    @{ Name = "erp-mobile-dashboard-large.png"; Width = 750; Height = 1624 }
)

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

$loginSource = Join-Path $assetsDir "ChatGPT Image Jun 12, 2026, 11_44_02 PM.png"
$dashboardSource = Join-Path $assetsDir "ChatGPT Image Jun 12, 2026, 11_46_55 PM.png"

Resize-Image $loginSource (Join-Path $assetsDir "erp-mobile-login.png") 375 812
Resize-Image $loginSource (Join-Path $assetsDir "erp-mobile-login-large.png") 750 1624
Resize-Image $dashboardSource (Join-Path $assetsDir "erp-mobile-dashboard.png") 375 812
Resize-Image $dashboardSource (Join-Path $assetsDir "erp-mobile-dashboard-large.png") 750 1624

Write-Output "Done: ERP phone textures resized to 375x812 and 750x1624"
