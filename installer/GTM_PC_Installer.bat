@echo off
setlocal DisableDelayedExpansion
title GrandTheftMenu PC-XBOX Installer
set "GTM_SELF=%~f0"
set "GTM_ARG=%~1"
powershell.exe -NoLogo -NoProfile -STA -ExecutionPolicy Bypass -Command "$lines=[IO.File]::ReadAllLines($env:GTM_SELF,[Text.Encoding]::UTF8); $idx=[Array]::IndexOf($lines,'#PS_'+'BEGIN#'); if($idx -lt 0){Write-Error 'Marker not found'; exit 2}; $s=($lines[($idx+1)..($lines.Length-1)] -join [Environment]::NewLine); & ([ScriptBlock]::Create($s))"
set "RC=%ERRORLEVEL%"
if not defined GTM_NO_PAUSE pause
exit /b %RC%
#PS_BEGIN#
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }

$repo = 'APOTHEKKER/GrandTheftMenu'
$headers = @{ 'User-Agent' = 'GTM-PC-Installer'; 'Accept' = 'application/vnd.github+json' }
$files = @('GTM\plugins\GTM_PC.asi', 'GTM\ImGui-LICENSE.txt', 'GTM\MinHook-LICENSE.txt', 'GTM\NotoSansSC-OFL.txt', 'GTM\IMZ-LICENSE.txt', 'GTM_Host.dll')
$knownProxy = 'D0DC566F7B29346BC190E65A1F2931B33A8E17753E24918E65D61D1B85BCAFCF'
$script:stage = 0

function Show-SplashLogo {
    if ([Console]::IsOutputRedirected -or [Console]::IsInputRedirected) { return }
    $e = [char]27
    $vtOk = $false
    try {
        if (-not ('Native.ConVT' -as [type])) {
            Add-Type -Namespace Native -Name ConVT -MemberDefinition @'
[DllImport("kernel32.dll", SetLastError=true)] public static extern IntPtr GetStdHandle(int nStdHandle);
[DllImport("kernel32.dll", SetLastError=true)] public static extern bool GetConsoleMode(IntPtr hConsoleHandle, out uint lpMode);
[DllImport("kernel32.dll", SetLastError=true)] public static extern bool SetConsoleMode(IntPtr hConsoleHandle, uint dwMode);
'@
        }
        $h = [Native.ConVT]::GetStdHandle(-11)
        $m = [uint32]0
        if ([Native.ConVT]::GetConsoleMode($h, [ref]$m)) {
            $vtOk = [Native.ConVT]::SetConsoleMode($h, $m -bor 4)
        }
    } catch { }

    try {
        $curW = [Console]::WindowWidth
        $curH = [Console]::WindowHeight
        if ($curW -lt 90 -or $curH -lt 48) {
            [Console]::SetWindowSize([Math]::Max($curW, 90), [Math]::Max($curH, 48))
        }
    } catch { }

    $art = @(
        '█████████████████████████████████████████████████████████████████████████████████████',
        '█████████████████████████████████████████████████████████████▁███████████████████████',
        '█████████████████████████████████████████████████████████████▖▆▖█████████████████████',
        '█████████████████████████████████████████████████████████████▊▝▖▖▖███████████████████',
        '█████████████████████████████████████████████████████████████▝▏▖▛▇▘▏█████████████████',
        '█████████████████████████████████████████████████▅▅▅▆▆▅▄▄▂▁██▉▖▖▎▆▘▋▂█████▂██▁▁▁▁████',
        '█████████████████████████████████████████████████▇▆▂▆▆▂▁▁▃▇▆▄▁▎▝▖▆▇▝▎██▁▃▅▄▅▇▁▂▂▄▆▎██',
        '████████████████████████████████████████████████████▝▅▞▅▃▄▁▖▄▇▄▖▍▄▃▉▌▛▅▇▄▇▛▛▆▆▃▅▅████',
        '████████████████████████████████████████████▊▇▄▄▄▄▇███▉▆▄▅▆▇▁▄▅▝▌▄▄▉▛▇▃▂▁▁▆▋▅▘███████',
        '█▁▂▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▁▂▃▃▃▃▃▃▃▂▃▃▃▃▃▃▃▃▃▂█▂▃▃▋▏▎██▊▊█▂▃▄▄▅▅▄▃▇▂▂▄▝▎▂▇▄▃▁▂▂▃▃▃▂▂▁▁█████',
        '▛▖▅▆▆▆▆▆▆▆▌▋▆▆▆▆▆▆▆▅▛▛▅▆▆▆▆▆▆▅▎▆▆▆▆▄▅▆▆▄▅▛▆▆▆▆▎██▊▊▅▇▁▂▖▂▖▁▁▅▉▆▃▃▋▏▄▅▝▇▃▄▃▄▅▂▅▇▆▅▃▁██',
        '▌▋███▂▂███▌▋███▂▂███▍▍███▂▖██▇▎▎██▊▂▖██▋▏▏██▛▂▎██▊▊▝▂▅▝▅▞▄▁▖▄▝▅▘▅▅▆▅▊▅▂▅▖▁▃▄▋▝▂▛▖▉▆▃█',
        '▌▋███▌▋███▌▋███▝▘███▍▆▆▃▃▃▍███▎▎██▊▏▏██▋▏▏██▉▎▎██▊▊▄▅▇▖▃▆▇▄▄▁▄▏▄▄▄▃▉▗▖▄▄▇▝▂▘▁▘▁▖▃▂▃▆▌',
        '▌▋███▌▋███▌▋███████▝▎▍▇███████▎▎██▊▏▏██▋▏▏██▉▎▎██▊▊█▁▄▘▅▅▂▂▅▘▅▅▛▛▃▏▂▃▅▃▖▏▅▇▅▖██▇███▉▆',
        '▌▋███▌▋███▌▋███▍▌███▍▍██▉▎▍███▎▎██▊▏▏██▋▏▏██▉▉▎██▊▊▛▘▖▛▂▃▄▄▘▄▉▋▘▋▊▎▎▄▄▝▝▎▖▁▏▙▖███████',
        '▌▋███▇▇███▌▋███▍▌███▍▍███▇▇███▎▎██▊▏▏██▋▏▏██▇▇▆██▊▊▍▃▖▉▄▝▍▅▁▛▃▍▇▎▌▞▘▆▃▄▝▛▝▋▏▏▉▖██████',
        '▌▞▄▃▃▃▃███▌▋███▍▌███▍▝▄▃▃▃▃▃▃▃▎▃▃▃▃▏▃▃▃▃▏▝▃▃▃▃▃▃▃▃▊▊▆▄▝▇▋▇▛▍▘▂▇▊▎▌▌▍▖▍▄▛▎▇▅▊▋▏▋██████',
        '▌▋▇▇▇▇▇███▌▝▅▅▅▟▋███▇▇▇▇▇▋▌▆▆▆▆▆▆▆▆▆▆▆▆▆▆▇▆▆▆▆▆▆▆▆▆▂▂▂▂▂▍▁▍▘▅██▍▉▘▇▖▃▎▘▊▟██▊▘▊▉██████',
        '▌▝▃▃▃▃▃▃▃▄▆▋▇▇▇▌▇▅▄▄▄▄███▝▄▄▄▃▇▞▂▃▄▄▄▄▄▃▖▅▂▃▄▄▄▄▄▄▖▇▋▅▅▅▖▄▟▅▅▅▅▏▊▏█▇▌▖▖▌▏███▇▅▉██████',
        '▙▁▁▁▁▁▁▁▁▌▍▇███▇▇▇▇▇▋▊███▁▁███▋▊▏██▁▁▁██▊▉▏██▁▁▁▁▁▊▋▇███▇▇▇▇▇▋▍▍▌███▆▞▎▌█████▇▇██████',
        '█████████▎▝▖███▛▄▄▄▄▘▊███▋▊███▊▊▏██▋▉▏██▊▉▏██▊▃▃▃▃▃▙▖███▛▄▄▄▄▘▍▍▎███▉▋▘██████████████',
        '█████████▝▊▋███▌▋▇▇▇▋▊███▋▊███▊▊▏██▆▆▏██▊▉▏███████▊▎▋███▌▋▇▇▇▋▍▝█████▆███████████████',
        '██████████▌▋███▌▋███▋▊███▋▊███▊▊▏██▛▄▄▄▄▘▉▏██▊▇▇▇▇▇▃▋███▌▋███▋▍▊█████████████████████',
        '██████████▌▋███▝▘███▋▊███▋▊███▊▊▏██▝▄▇▇▇▊▉▏██▊▋▄▄▄▄▌▋███▝▘███▋▍▌█████████████████████',
        '██████████▌▝▂▁▁▁▁▁▁▁▘▊▁▁▁▋▊▁▁▁▊▊▂▁▁▁▁▁▁▁▘▉▏▁▁▊▋████▏▝▂▁▁▁▁▁▁▁▘▎▍█████████████████████',
        '█▊▅▂▂▂▂▄▂▂▁▃▁▂▂▁▇▇▁▂▂▂▂▂▂▁▇▛▂▂▂▂▁▂▂▁▇▛▂▂▂▂▗▂▂▂▂▛▄▄▄▄▄▄▄▄▜▄▄▄▛▄▄▄▄▄▄▄▄▇▄▄▄▄▄▄▄▄▄▄▊████',
        '█▊▉▎██▝▇▇█▇▆▇██▇▋▉▘▇█████▇▋▊███▆▇██▇▖▋███▌▌███▌▝▎▄▃▃▄▄▄▄▝▌▆▉▛▘▃▃▃▃▄▄▌▉▎▝▃▃▄▄▃▃▛▋▏████',
        '▅▊▉▎██▊▅▎██▊▅▎██▊▉▏██▋▅▎██▊▊███▛▖███▋▋███▌▌███▌▎▎▃▄▄▄▅▅▃▝▍▎▌▘▏▄▄▄▆▅▃▊▉▎▃▅▄▅▅▄▄▃▋▏████',
        '▎▊▉▎██▊▉▎██▊▉▎██▊▉▏██▝▅▎██▊▊███▌▋███▋▋███▌▌███▌▌▆▝▎▄▄▄▃▃▉▆▘▃▆▘▄▃▄▃▛▆▆▄▆▌▄▃▄▛▘▉▌▆▊████',
        '▖▊▉▎██▊▉▎██▊▉▎██▊▉▏██▛▂▂▂▂▊▊███▌▋███▋▋███▌▌███▌▋▆▌▖▃▄▄▄▄▉▋▖▘▞▏▄▄▄▄▛▛▆▆▊▌▃▛▅▄▄▉▌▆█████',
        '▞▊▉▎██▊▉▎██▊▉▎██▊▉▏██▋▃▆▆▆▊▊███▌▋███▋▋███▝▘███▌▊█▖▝▌▃▄▃▃▄▝▖▌▘▄▄▃▄▌▘▇██▉▌▄▆▄▄▅▉▌▏█████',
        '▇▊▉▎██▊▉▎██▊▉▎██▊▉▏██████▁▊▊███▌▋███▋▋▖██████▁▌▋█▇▌▌▎▅▅▁▄▏▝▍▄▄▅▅▛▌▘███▏▌▃▄▄▄▄▉▌▏█████',
        '█▊▂▆▆▆▆▂▆▆▆▆▉▎██▊▂▂▆▆▆▆▆▆▆▄▂▆▆▆▆▂▆▆▆▆▄▇▆▆▆▆▆▆▇▘▘██▝▎▖▃▛▘▄▄▇▆▅▄▄▃▛▌████▊▌▅▄▄▄▅▉▌▏█████',
        '█▇▅▄▄▄▄▄▄▄▄▊▉▎███████▊▌▛▄▄▅▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▅▆████▌▝▌▄▃▄▄▄▃▄▃▄▌▘▇██▉▃▏▌▄▄▄▄▄▉▌▃▃████',
        '████████████▖▃▆▆▆▆▆▆▆▆▘▍███████████████████████████▇▖▌▖▅▄▄▄▅▄▄▛▌▘███▍▊▎▇▅▄▅▄▃▅▇▋▏████',
        '█████████████▇▄▅▅▅▅▅▅▅▅▘████████████████████████████▝▋▖▅▅▄▄▅▄▅▛▋████▍▊▎▅▄▄▄▄▄▅▄▋▏████',
        '█████████████████████████████████████████████████████▌▞▂▂▂▂▂▂▂▘▏████▍▊▂▂▂▂▂▂▂▂▂▂▏████',
        '█████████████████████████████████████████████████████▉▃▃▃▃▃▃▃▃▘█████▝▃▃▃▃▃▃▃▃▃▃▃▘████',
        '█████████████████████████████████████████████████████████████████████████████████████',
        '█████████████████████████████████████████████████████████████████████████████████████',
        '███████████████████████████████████████████████████▆█████████████████████████████████'
    )

    $consoleWidth = try { [Console]::WindowWidth } catch { 120 }
    $artWidth = 85
    $pad = [Math]::Max(0, [int](($consoleWidth - $artWidth) / 2))
    $padStr = ' ' * $pad

    if ($vtOk) {
        [Console]::Write("$e[48;2;255;255;255m$e[38;2;15;15;15m$e[2J$e[H")
        foreach ($line in $art) { [Console]::WriteLine("$padStr$line") }
        [Console]::WriteLine("")
        [Console]::WriteLine("$e[38;2;215;30;125m${padStr}GRAND THEFT MENU VI  /  PC-XBOX INSTALLER")
        [Console]::WriteLine("$e[38;2;140;30;160m${padStr}Xbox Series build 1.0.2.1  -  offline story mode")
        [Console]::WriteLine("")
        [Console]::WriteLine("$e[38;2;90;90;90m${padStr}Press any key to continue...$e[0m")
    } else {
        [Console]::BackgroundColor = [ConsoleColor]::White
        [Console]::ForegroundColor = [ConsoleColor]::Black
        [Console]::Clear()
        foreach ($line in $art) { [Console]::WriteLine("$padStr$line") }
        [Console]::WriteLine("")
        [Console]::ForegroundColor = [ConsoleColor]::Magenta
        [Console]::WriteLine("${padStr}GRAND THEFT MENU VI  /  PC-XBOX INSTALLER")
        [Console]::WriteLine("${padStr}Xbox Series build 1.0.2.1  -  offline story mode")
        [Console]::WriteLine("")
        [Console]::ForegroundColor = [ConsoleColor]::Gray
        [Console]::WriteLine("${padStr}Press any key to continue...")
    }

    try { $null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown') } catch { [void](Read-Host) }

    if ($vtOk) {
        [Console]::Write("$e[0m$e[2J$e[H")
    } else {
        [Console]::BackgroundColor = [ConsoleColor]::Black
        [Console]::ForegroundColor = [ConsoleColor]::Gray
        [Console]::Clear()
    }
}

function Select-Language {
    $languages = @('en', 'fr', 'de', 'zh', 'es', 'ru')
    $names = @('English', 'Francais', 'Deutsch', '中文（简体）', 'Espanol', 'Русский')
    Write-Host ''
    Write-Host '  +----------------------------------------------------------+' -ForegroundColor DarkCyan
    Write-Host '  |                 GRAND THEFT MENU                         |' -ForegroundColor Cyan
    Write-Host '  |       LANGUAGE / LANGUE / SPRACHE / 语言 / IDIOMA       |' -ForegroundColor White
    Write-Host '  +----------------------------------------------------------+' -ForegroundColor DarkCyan
    for ($i = 0; $i -lt $languages.Count; $i++) {
        Write-Host ("    [{0}] {1}" -f ($i + 1), $names[$i]) -ForegroundColor Cyan
    }
    while ($true) {
        Write-Host ''
        Write-Host '  Select / Choisir / Waehlen / 选择 / Elegir / Выбрать [1-6] (Enter = English): ' -NoNewline -ForegroundColor Gray
        $choice = Read-Host
        if ([string]::IsNullOrWhiteSpace($choice)) { return 'en' }
        if ($choice -match '^[1-6]$') { $index = ([int]$choice) - 1; return $languages[$index] }
        Write-Host '  Invalid choice. Please enter a number from 1 to 6.' -ForegroundColor Yellow
    }
}

function Say([string]$message, [string]$color = 'Gray') { Write-Host $message -ForegroundColor $color }

function Step([string]$message) {
    $script:stage++
    $total = 4
    $filled = [int][Math]::Min(20, [Math]::Round(($script:stage / $total) * 20))
    $bar = ('#' * $filled) + ('.' * (20 - $filled))
    Write-Host ''
    $color = if ($script:stage -eq $total) { 'Green' } else { 'Cyan' }
    Write-Host ("  [{0}/{1}] [{2}] {3}" -f $script:stage, $total, $bar, $message) -ForegroundColor $color
}

function Get-Hash([string]$path) {
    $stream = [IO.File]::OpenRead($path)
    $sha = [Security.Cryptography.SHA256]::Create()
    try { return [BitConverter]::ToString($sha.ComputeHash($stream)).Replace('-', '') }
    finally { $sha.Dispose(); $stream.Dispose() }
}

function Assert-Checksum([string]$file, [string]$entry, [string]$manifest) {
    if (-not (Test-Path -LiteralPath $manifest -PathType Leaf)) { throw "SHA-256 verification failed for $entry." }
    $pattern = '^([A-Fa-f0-9]{64})[ \t]+\*?' + [regex]::Escape($entry) + '$'
    $matchesForFile = @(Select-String -LiteralPath $manifest -Pattern $pattern)
    if ($matchesForFile.Count -ne 1 -or (Get-Hash $file) -ne $matchesForFile[0].Matches[0].Groups[1].Value) {
        throw "SHA-256 verification failed for $entry."
    }
}

function Save-Asset($asset, [string]$folder) {
    if ($null -eq $asset) { throw 'No stable GTM Host PC-XBOX release was found.' }
    $path = Join-Path $folder $asset.name
    Say "   Downloading $($asset.name)"
    Invoke-WebRequest -Uri $asset.browser_download_url -Headers $headers -OutFile $path -UseBasicParsing
    return $path
}

function Get-ReleasePayload([string]$folder) {
    $releases = Invoke-RestMethod -Uri "https://api.github.com/repos/$repo/releases?per_page=50" -Headers $headers
    $pattern = '^GTM_v[0-9]+\.[0-9]+\.[0-9]+_PC-XBOX\.zip$'
    $release = $releases | Where-Object {
        -not $_.draft -and -not $_.prerelease -and
        ($_.assets.name -match $pattern) -and ($_.assets.name -contains 'SHA256SUMS.txt')
    } | Sort-Object { [datetime]$_.published_at } -Descending | Select-Object -First 1
    if (!$release) { throw 'No stable GTM Host PC-XBOX release was found.' }
    $asset = $release.assets | Where-Object { $_.name -match $pattern } |
        Sort-Object { [version]($_.name -replace '^GTM_v|_PC-XBOX\.zip$','') } -Descending | Select-Object -First 1
    $manifest = Save-Asset ($release.assets | Where-Object name -eq 'SHA256SUMS.txt' | Select-Object -First 1) $folder
    $zip = Save-Asset $asset $folder
    Assert-Checksum $zip $asset.name $manifest

    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [IO.Compression.ZipFile]::OpenRead($zip)
    $payload = Join-Path $folder 'payload'
    try {
        foreach ($relative in ($files + 'SHA256SUMS.txt')) {
            $relativeNorm = $relative.Replace('\', '/')
            $entry = $archive.Entries | Where-Object {
                $fn = $_.FullName.Replace('\', '/')
                $fn -ceq $relativeNorm -or $fn -ceq ('payload/' + $relativeNorm) -or $fn.EndsWith('/' + $relativeNorm, [StringComparison]::OrdinalIgnoreCase)
            } | Select-Object -First 1
            if ($null -eq $entry) { throw "Invalid release archive entry: $relativeNorm" }
            $destination = Join-Path $payload $relative
            [IO.Directory]::CreateDirectory((Split-Path -Parent $destination)) | Out-Null
            [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $destination)
        }
    } finally { $archive.Dispose() }
    return $payload
}

function Resolve-GtmRunner([string]$path) {
    $selected = Get-Item -LiteralPath $path -ErrorAction Stop
    if (!$selected.PSIsContainer) {
        if ($selected.Extension -ine '.exe') { throw 'Select a runner executable or its folder.' }
        $exe = $selected
    } else {
        Say '   Searching this folder and all subfolders for supported runner executables...' 'DarkGray'
        $known = @('larp.exe','larp-amd.exe','Gimzzy.exe','GimzzyLarp.exe','vodka.exe','vodka-rdna.exe','MiniXS.exe','tequila.exe','vodka-continued.exe','victory-amd.exe')
        $candidates = @(Get-ChildItem -LiteralPath $selected.FullName -File -Filter '*.exe' -Recurse -ErrorAction SilentlyContinue)
        $matchesByName = @($candidates | Where-Object { $known -contains $_.Name })
        if ($matchesByName.Count -eq 1) { $exe = $matchesByName[0] }
        elseif ($matchesByName.Count -gt 1) { throw 'Select the runner executable. The folder contains no unique runner.' }
        elseif ($candidates.Count -eq 1) { $exe = $candidates[0] }
        else { throw 'Select the runner executable. The folder contains no unique runner.' }
    }
    $bin = $exe.Directory.FullName
    $root = if ($exe.Directory.Name -ieq 'bin') { $exe.Directory.Parent.FullName } else { $bin }
    return @{ Exe = $exe.FullName; Bin = $bin; Root = $root; Name = $exe.BaseName }
}

function Select-Runner {
    $folder = $env:GTM_ARG
    if (!$folder) {
        Say '  [1] Browse for a folder' 'Cyan'
        Say '  [2] Enter or drag in a path' 'Cyan'
        $choice = Read-Host 'Choice [1/2]'
        if ($choice -eq '1' -or !$choice) {
            try {
                Add-Type -AssemblyName System.Windows.Forms
                $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
                $dialog.Description = 'Select the folder of your runner (LarpCity, larp-amd, VODKA, Vodka Continued, vodka-rdna, MiniXS, TEQUILA or Gimzzy).'
                try {
                    if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { $folder = $dialog.SelectedPath }
                } finally { $dialog.Dispose() }
            } catch { Say '   Folder picker unavailable. Enter the path below.' 'Yellow' }
        }
        if (!$folder) { $folder = Read-Host 'Runner folder or executable' }
    }
    $folder = "$folder".Trim().Trim('"').Trim()
    if (!$folder -or !(Test-Path -LiteralPath $folder)) { throw "Folder or runner not found: $folder" }
    $runner = Resolve-GtmRunner $folder
    if ($runner.Name -ieq 'victory-amd') { throw 'This runner requires the separate VIctory installer.' }
    return $runner
}

function Invoke-GtmFeedback {
    # Optional: a GitHub star and a 0-6 rating. Never changes the result of the installation.
    if ($env:GTM_NO_PAUSE -or [Console]::IsInputRedirected) { return }
    $done = Join-Path $env:LOCALAPPDATA 'GTM\rated.txt'
    if (Test-Path -LiteralPath $done) { return }
    $answered = $false
    Write-Host ''
    Say '  <3  Enjoying Grand Theft Menu? Leave us a heart on GitHub.' 'Magenta'
    $open = Read-Host '   Open the page now? Then click "Star" at the top right. [y/N]'
    if ("$open".Trim() -match '^(y|yes|j|ja)$') {
        Start-Process "https://github.com/$repo"
        $answered = $true
    }
    $stars = "$(Read-Host '   Your rating from 0 to 6 stars (Enter = not now)')".Trim()
    if ($stars -match '^[0-6]$') {
        try {
            $reply = Invoke-WebRequest -UseBasicParsing -TimeoutSec 8 -Method Post -Uri 'https://grandtheftmenu.com/rate.php' `
                -Body @{ stars = $stars; source = 'installer'; lang = (Get-Culture).TwoLetterISOLanguageName }
            if ($reply.StatusCode -ne 204) { throw 'not stored' }
            Say '   Thank you for your rating!' 'Green'
            $answered = $true
        } catch { Say '   The rating could not be sent. Your installation is not affected.' 'Yellow' }
    }
    if ($answered) {
        [IO.Directory]::CreateDirectory((Split-Path -Parent $done)) | Out-Null
        [IO.File]::WriteAllText($done, 'done')
    }
}

function Assert-RunnerClosed($runner) {
    foreach ($process in @(Get-Process -Name $runner.Name -ErrorAction SilentlyContinue)) {
        if (!$process.Path -or $process.Path -eq $runner.Exe) { throw "Close $($runner.Name).exe in the selected installation before continuing." }
    }
}

Show-SplashLogo

Write-Host ''
Say '  +----------------------------------------------------------+' 'DarkCyan'
Say '    ____ _____ __  __   ____   ____' 'Cyan'
Say '   / ___|_   _|  \/  | |  _ \ / ___|' 'Cyan'
Say '  | |  _  | | | |\/| | | |_) | |' 'Cyan'
Say '  | |_| | | | | |  | | |  __/| |___' 'DarkCyan'
Say '   \____| |_| |_|  |_| |_|    \____|' 'DarkCyan'
Say '  GRAND THEFT MENU  /  PC-XBOX INSTALLER' 'White'
Say '  Xbox Series build 1.0.2.1  -  offline story mode' 'Yellow'
Say '  +----------------------------------------------------------+' 'DarkCyan'

$temp = $null
$lock = $null
$save = $null
$staged = [Collections.Generic.List[string]]::new()
$created = [Collections.Generic.List[string]]::new()
$moved = [Collections.Generic.List[object]]::new()
$complete = $false
try {
    Step 'Select your runner'
    $runner = Select-Runner
    Assert-RunnerClosed $runner
    Say "   $($runner.Exe)" 'Green'

    Step 'Checking GTM Host package'
    $payload = Join-Path (Split-Path -Parent $env:GTM_SELF) 'payload'
    if (!(Test-Path -LiteralPath $payload -PathType Container)) {
        $temp = Join-Path $env:TEMP ('GTM-Installer-' + [guid]::NewGuid().ToString('N'))
        [IO.Directory]::CreateDirectory($temp) | Out-Null
        $payload = Get-ReleasePayload $temp
    }
    $manifest = Join-Path $payload 'SHA256SUMS.txt'
    foreach ($relative in $files) {
        Assert-Checksum (Join-Path $payload $relative) ($relative.Replace('\','/')) $manifest
    }
    Say '   SHA-256 verification passed.' 'Green'

    Step 'Installing GTM Host'
    $mods = Join-Path $runner.Root 'mods'
    [IO.Directory]::CreateDirectory($mods) | Out-Null
    $lockPath = Join-Path $mods 'GTM.install.lock'
    $lock = [IO.FileStream]::new($lockPath, [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite,
        [IO.FileShare]::None, 1, [IO.FileOptions]::DeleteOnClose)
    Assert-RunnerClosed $runner
    $proxy = Join-Path $runner.Bin 'xinput1_4.dll'
    $legacy = Join-Path $runner.Bin 'shvi'
    $hasLegacy = (Test-Path -LiteralPath (Join-Path $legacy 'ScriptHookVI.dll') -PathType Leaf) -or
                 (Test-Path -LiteralPath (Join-Path $legacy 'shvi_core.dll') -PathType Leaf)
    $legacyItems = @()
    if (Test-Path -LiteralPath $proxy -PathType Leaf) {
        if ((Get-Hash $proxy) -ne $knownProxy) {
            if ($hasLegacy) { throw "The legacy loader in $proxy could not be identified." }
        } else {
            $legacyItems += @{ Path = $proxy; Backup = 'legacy\xinput1_4.dll' }
        }
    }
    if ($hasLegacy) { $legacyItems += @{ Path = $legacy; Backup = 'legacy\shvi' } }
    foreach ($name in @('ScriptHookVI.dll','shvi_core.dll','GTM_PC.asi')) {
        if (Test-Path -LiteralPath (Join-Path $mods $name)) { throw "Conflicting mod in $mods\$name." }
    }
    $changes = @()
    $id = [guid]::NewGuid().ToString('N')
    $save = Join-Path $runner.Root ('GTM-backups\' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + $id.Substring(0,8))
    foreach ($relative in $files) {
        $source = Join-Path $payload $relative
        $target = Join-Path $mods $relative
        if ((Test-Path -LiteralPath $target -PathType Leaf) -and (Get-Hash $target) -eq (Get-Hash $source)) { continue }
        $incoming = "$target.$id.tmp"
        $staged.Add($incoming)
        [IO.Directory]::CreateDirectory((Split-Path -Parent $target)) | Out-Null
        [IO.File]::Copy($source, $incoming)
        Assert-Checksum $incoming ($relative.Replace('\','/')) $manifest
        $changes += @{ Incoming = $incoming; Target = $target; Backup = "mods\$relative" }
    }
    $keepBackup = $false
    if (@($changes | Where-Object { Test-Path -LiteralPath $_.Target }).Count) {
        $answer = Read-Host '   Keep a backup of the previous GTM files? [y/N]'
        $keepBackup = "$answer".Trim() -match '^(y|yes|j|ja)$'
    }
    Assert-RunnerClosed $runner
    foreach ($item in $legacyItems) {
        $backup = Join-Path $save $item.Backup
        [IO.Directory]::CreateDirectory((Split-Path -Parent $backup)) | Out-Null
        Move-Item -LiteralPath $item.Path -Destination $backup
        $moved.Add(@{ Original = $item.Path; Backup = $backup })
    }
    foreach ($change in $changes) {
        if (Test-Path -LiteralPath $change.Target) {
            $backup = Join-Path $save $change.Backup
            [IO.Directory]::CreateDirectory((Split-Path -Parent $backup)) | Out-Null
            [IO.File]::Replace($change.Incoming, $change.Target, $backup)
            $moved.Add(@{ Original = $change.Target; Backup = $backup })
        } else {
            [IO.File]::Move($change.Incoming, $change.Target)
            $created.Add($change.Target)
        }
    }
    foreach ($relative in $files) {
        Assert-Checksum (Join-Path $mods $relative) ($relative.Replace('\','/')) $manifest
    }
    $complete = $true
    Step 'Installation complete'
    Say "   $mods" 'Green'
    if (!$keepBackup) {
        # Only this run's copies of the replaced GTM files; an old loader (legacy) always stays saved.
        Remove-Item -LiteralPath (Join-Path $save 'mods') -Recurse -Force -ErrorAction SilentlyContinue
        foreach ($dir in @($save, (Split-Path -Parent $save))) {
            if ((Test-Path -LiteralPath $dir) -and !(Get-ChildItem -LiteralPath $dir -Force)) { Remove-Item -LiteralPath $dir }
        }
    }
    if (Test-Path -LiteralPath $save) { Say "   Previous files saved in $save" }
    Say '   Start the runner normally, load story mode and press F5.'
    Say '   Run this installer again to update GTM Host and the menu together.'
} catch {
    Say "ERROR: $($_.Exception.Message)" 'Red'
    if (!$complete) {
        foreach ($path in $created) {
            try { [IO.File]::Delete($path) } catch { Say "Could not remove $path during rollback." 'Yellow' }
        }
        for ($i = $moved.Count - 1; $i -ge 0; $i--) {
            $entry = $moved[$i]
            try {
                if ([IO.File]::Exists($entry.Original)) {
                    $discard = "$($entry.Backup).rollback.tmp"
                    [IO.File]::Replace($entry.Backup, $entry.Original, $discard)
                    $staged.Add($discard)
                } else {
                    Move-Item -LiteralPath $entry.Backup -Destination $entry.Original
                }
            } catch { Say "Restore $($entry.Backup) to $($entry.Original)." 'Yellow' }
        }
    }
} finally {
    foreach ($path in $staged) {
        try { [IO.File]::Delete($path) } catch { Say "Temporary file remains: $path" 'Yellow' }
    }
    if ($lock) { $lock.Dispose() }
    if ($temp -and (Split-Path -Parent $temp) -eq $env:TEMP -and (Split-Path -Leaf $temp) -match '^GTM-Installer-[a-f0-9]{32}$') {
        Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue
    }
}
if ($complete) { try { Invoke-GtmFeedback } catch { } }
if (!$env:GTM_NO_PAUSE) {
    Write-Host ''
    Write-Host 'Press any key to close this window...' -NoNewline -ForegroundColor DarkGray
    try { $null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown') } catch { [void](Read-Host) }
}
if ($complete) { exit 0 }
exit 1