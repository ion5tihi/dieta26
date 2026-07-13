param(
    [string]$OutputRoot = (Join-Path $PSScriptRoot '..\public')
)

Add-Type -AssemblyName System.Drawing

$neutral = [System.Drawing.ColorTranslator]::FromHtml('#f6f7f4')
$green = [System.Drawing.ColorTranslator]::FromHtml('#245c43')

function New-DietaIcon {
    param(
        [int]$Size,
        [string]$Path,
        [bool]$Maskable = $false
    )

    $bitmap = [System.Drawing.Bitmap]::new($Size, $Size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $background = if ($Maskable) { $green } else { $neutral }
    $foreground = if ($Maskable) { $neutral } else { $green }
    $graphics.Clear($background)

    $marginRatio = if ($Maskable) { 0.20 } else { 0.10 }
    $margin = [single]($Size * $marginRatio)
    $diameter = [single]($Size - (2 * $margin))
    $brush = [System.Drawing.SolidBrush]::new($foreground)
    $graphics.FillEllipse($brush, $margin, $margin, $diameter, $diameter)

    $textColor = if ($Maskable) { $green } else { $neutral }
    $textBrush = [System.Drawing.SolidBrush]::new($textColor)
    $font = [System.Drawing.Font]::new(
        'Segoe UI',
        [single]($Size * 0.32),
        [System.Drawing.FontStyle]::Bold,
        [System.Drawing.GraphicsUnit]::Pixel
    )
    $format = [System.Drawing.StringFormat]::new()
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center
    $bounds = [System.Drawing.RectangleF]::new(0, [single](-$Size * 0.015), $Size, $Size)
    $graphics.DrawString('26', $font, $textBrush, $bounds, $format)

    $directory = Split-Path -Parent $Path
    [System.IO.Directory]::CreateDirectory($directory) | Out-Null
    $bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)

    $format.Dispose()
    $font.Dispose()
    $textBrush.Dispose()
    $brush.Dispose()
    $graphics.Dispose()
    $bitmap.Dispose()
}

New-DietaIcon -Size 48 -Path (Join-Path $OutputRoot 'favicon.png')
New-DietaIcon -Size 192 -Path (Join-Path $OutputRoot 'icons\pwa-192x192.png')
New-DietaIcon -Size 512 -Path (Join-Path $OutputRoot 'icons\pwa-512x512.png')
New-DietaIcon -Size 512 -Path (Join-Path $OutputRoot 'icons\pwa-maskable-512x512.png') -Maskable $true
