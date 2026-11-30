# Ship the current git commit to the Lightsail server, build it and restart.
# Usage:  .\deploy\deploy.ps1 -HostIp 1.2.3.4 -Key "$HOME\.ssh\femrise-lightsail.pem"
# Data (data/db.json) and uploads (public/uploads) on the server are never overwritten.
param(
  [Parameter(Mandatory)] [string]$HostIp,
  [Parameter(Mandatory)] [string]$Key,
  [string]$User = "ubuntu"
)
$ErrorActionPreference = "Stop"
$tmp = Join-Path $env:TEMP "femrise-release.tgz"

git archive --format=tar.gz -o $tmp HEAD
if ($LASTEXITCODE) { throw "git archive failed" }

$ssh = @("-i", $Key, "-o", "StrictHostKeyChecking=accept-new")
scp @ssh $tmp "$($User)@$($HostIp):/tmp/femrise-release.tgz"
if ($LASTEXITCODE) { throw "upload failed" }

$remote = @'
set -e
sudo tar xzf /tmp/femrise-release.tgz -C /opt/femrise --exclude=data/db.json
sudo chown -R femrise:femrise /opt/femrise
cd /opt/femrise
sudo -u femrise npm ci --no-audit --no-fund
sudo -u femrise env $(sudo cat /etc/femrise.env | xargs) npm run build
sudo systemctl restart femrise
sleep 3 && curl -fsS -o /dev/null -w "Site responded: HTTP %{http_code}\n" http://127.0.0.1:3000/
'@
ssh @ssh "$User@$HostIp" $remote
if ($LASTEXITCODE) { throw "remote build/restart failed" }
Remove-Item $tmp
