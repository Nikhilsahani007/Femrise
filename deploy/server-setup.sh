#!/usr/bin/env bash
# One-time setup for an AWS Lightsail Ubuntu 24.04 instance.
# Installs Node 22, Caddy (automatic HTTPS), a systemd service and nightly backups.
# Usage (on the server):  sudo DOMAIN=femrise.club bash server-setup.sh
#   DOMAIN is optional; without it the site is served on plain http://<static-ip>
set -euo pipefail

APP_DIR=/opt/femrise
APP_USER=femrise
DOMAIN="${DOMAIN:-}"

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y curl ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https

# Node.js 22
if ! command -v node >/dev/null || ! node -v | grep -q '^v22'; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

# Caddy
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi

# 1 GB swap so `next build` doesn't run out of memory on small instances
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 1G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --create-home --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR" /var/backups/femrise
chown -R "$APP_USER:$APP_USER" "$APP_DIR"

# Environment file (edit later: sudo nano /etc/femrise.env && sudo systemctl restart femrise)
if [ ! -f /etc/femrise.env ]; then
  cat > /etc/femrise.env <<EOF
NODE_ENV=production
PORT=3000
ADMIN_PASSWORD=$(openssl rand -base64 12)
ADMIN_SECRET=$(openssl rand -hex 32)
NEXT_PUBLIC_SITE_URL=${DOMAIN:+https://$DOMAIN}
NEXT_PUBLIC_GA_ID=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RESEND_API_KEY=
EMAIL_FROM=FemRise Club <hello@femrise.club>
EOF
  chmod 600 /etc/femrise.env
fi

cat > /etc/systemd/system/femrise.service <<EOF
[Unit]
Description=FemRise Club website
After=network.target

[Service]
User=$APP_USER
WorkingDirectory=$APP_DIR
EnvironmentFile=/etc/femrise.env
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable femrise

# Caddy: HTTPS on the domain if given, otherwise plain HTTP on port 80
SITE="${DOMAIN:-:80}"
[ -n "$DOMAIN" ] && SITE="$DOMAIN, www.$DOMAIN"
cat > /etc/caddy/Caddyfile <<EOF
$SITE {
  encode zstd gzip
  request_body max_size 40MB
  reverse_proxy 127.0.0.1:3000
}
EOF
systemctl reload caddy || systemctl restart caddy

# Nightly backup of data + uploads, keep 14 days
cat > /etc/cron.daily/femrise-backup <<'EOF'
#!/bin/sh
cd /opt/femrise && tar czf /var/backups/femrise/femrise-$(date +%F).tgz data/db.json public/uploads 2>/dev/null
find /var/backups/femrise -name '*.tgz' -mtime +14 -delete
EOF
chmod +x /etc/cron.daily/femrise-backup

echo "Setup done. Admin password: $(grep ADMIN_PASSWORD /etc/femrise.env | cut -d= -f2)"
