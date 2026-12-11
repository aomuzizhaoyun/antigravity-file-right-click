param([switch]$Rollback)
$ErrorActionPreference = 'Stop'
$install = Join-Path $env:LOCALAPPDATA 'Programs\antigravity'
$archive = Join-Path $install 'resources\app.asar'
$version = (Get-Item -LiteralPath (Join-Path $install 'Antigravity.exe')).VersionInfo.ProductVersion
if ($version -notin '2.38.0.0','2.39.0.0') { throw "Unsupported Antigravity version: $version" }
if (Get-Process Antigravity -ErrorAction SilentlyContinue) { throw 'Exit Antigravity completely before continuing.' }
function Get-Hash([string]$File) { (Get-FileHash -LiteralPath $File).Hash }

$current = Get-Hash $archive
$backupDir = Join-Path $env:LOCALAPPDATA "AntigravityFileContextMenu\$version"
$stage = $archive + '.file-menu.' + [guid]::NewGuid().ToString('N')
if ($Rollback) {
    $backup = Join-Path $backupDir "$current.asar"
    if (-not (Test-Path -LiteralPath $backup -PathType Leaf)) { throw 'No backup matches the installed archive.' }
    Copy-Item -LiteralPath $backup -Destination $stage
} else {
    & node (Join-Path $PSScriptRoot 'build-native-patch.cjs') $archive $stage
    if ($LASTEXITCODE -ne 0) { throw 'Patch validation failed.' }
    $hash = Get-Hash $stage
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    $backup = Join-Path $backupDir "$hash.asar"
    if (-not (Test-Path -LiteralPath $backup)) { Copy-Item -LiteralPath $archive -Destination $backup }
    if ((Get-Hash $backup) -ne $current) { throw 'Backup hash mismatch.' }
}
$expected = Get-Hash $stage
if ((Get-Hash $archive) -ne $current) { throw 'The installed archive changed during preparation.' }
[IO.File]::Replace($stage, $archive, ($stage + '.previous'))
if ((Get-Hash $archive) -ne $expected) { throw "Verification failed. Recovery copy: $stage.previous" }
Write-Output 'Archive verified. You can start Antigravity now.'
