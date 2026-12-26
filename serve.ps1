# Small local web server for previewing the site. Only this computer can reach it.
param([int]$Port = 8080)
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'site')) + [IO.Path]::DirectorySeparatorChar
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.svg'='image/svg+xml'; '.woff2'='font/woff2'; '.webp'='image/webp'; '.png'='image/png'; '.jpg'='image/jpeg'; '.ico'='image/x-icon'; '.xml'='application/xml'; '.txt'='text/plain; charset=utf-8'; '.webmanifest'='application/manifest+json' }
# the same browser security rules as on the live site
$rules = @((Get-Content (Join-Path $PSScriptRoot 'vercel.json') -Raw -Encoding UTF8 | ConvertFrom-Json).headers | Where-Object { $_.source -eq '/(.*)' } | ForEach-Object { $_.headers })
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Smile N Shine is running at http://localhost:$Port/  (close this window to stop it)"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    foreach ($r in $rules) { $ctx.Response.Headers.Add($r.key, $r.value) }
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    if ($file.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -and [IO.File]::Exists($file)) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $type = $types[[IO.Path]::GetExtension($file).ToLower()]
      if (-not $type) { $type = 'application/octet-stream' }
      $ctx.Response.ContentType = $type
      $ctx.Response.Headers.Add('Cache-Control', $(if ($ctx.Request.Url.Query -like '*v=*' -or $path -like 'assets/fonts/*') { 'public, max-age=31536000, immutable' } else { 'no-cache' }))
      $ctx.Response.ContentLength64 = $bytes.Length
      if ($ctx.Request.HttpMethod -ne 'HEAD') { $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length) }
    } else {
      $ctx.Response.StatusCode = 404
      $bytes = [IO.File]::ReadAllBytes((Join-Path $root '404.html'))
      $ctx.Response.ContentType = 'text/html; charset=utf-8'
      $ctx.Response.ContentLength64 = $bytes.Length
      if ($ctx.Request.HttpMethod -ne 'HEAD') { $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length) }
    }
  } catch { Write-Host $_ } finally { try { $ctx.Response.Close() } catch {} }
}
