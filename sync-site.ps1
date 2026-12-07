# 把「遊戲製作\官方網站」同步到這個公開倉庫並推送，GitHub Pages 約 1 分鐘後更新。
# 用法：在 PowerShell 執行  & "$env:USERPROFILE\Desktop\meowrealm-site\sync-site.ps1" "更新說明（選填）"
param([string]$Message = "同步官方網站")
$ErrorActionPreference = 'Stop'
$repo = $PSScriptRoot
$src = Join-Path $env:USERPROFILE 'Desktop\遊戲製作\官方網站'
if (-not (Test-Path (Join-Path $src 'index.html'))) { throw "找不到網站來源：$src" }

# /MIR 讓內容和來源一致；排除的項目（倉庫自己的檔案）不會被複製也不會被刪除
robocopy $src $repo /MIR /XD .git .github /XF README.md .nojekyll sync-site.ps1 /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy 失敗（代碼 $LASTEXITCODE）" }

git -C $repo add -A
if (-not (git -C $repo status --porcelain)) { Write-Host '網站沒有變更，不需要推送。'; exit 0 }
git -C $repo status --short
git -C $repo commit -q -m $Message
git -C $repo push -q
if ($LASTEXITCODE -ne 0) { throw 'git push 失敗：確認網路，或先執行 gh auth login' }
Write-Host '已推送，約 1 分鐘後到 https://aden6861-byte.github.io/meowrealm/ 查看（瀏覽器按 Ctrl+F5 強制重新整理）。'
