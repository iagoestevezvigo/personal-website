#!/usr/bin/env bash
set -Eeuo pipefail

# Run on the existing Ubuntu host with Node 22 selected in PATH.
app_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$app_dir"
[[ "$EUID" -eq 0 ]] || { echo 'Run as the server administrator.' >&2; exit 1; }
node -e 'if(Number(process.versions.node.split(".")[0])<22)process.exit(1)' || {
  echo 'Select Node.js 22 or newer before deploying.' >&2; exit 1;
}
[[ -z "$(git status --porcelain --untracked-files=no)" ]] || {
  echo 'Preserve and commit local changes before deploying.' >&2; exit 1;
}

export NEXT_PUBLIC_SITE_URL="https://iagoestevez.deangueira.com"
export NEXT_TELEMETRY_DISABLED=1
npm ci --include=dev --no-audit --no-fund
npm run build
npm test

# Validate the static export before changing anything served by Nginx.
python3 - <<'PY'
from pathlib import Path
origin = 'https://iagoestevez.deangueira.com'
for locale in ('en', 'es'):
    home = Path(f'out/{locale}/index.html').read_text()
    assert 'Mariela ERP' in home and 'Pampa Alerta' in home
    assert 'https://tufoot.deangueira.com' in home
    assert f'{origin}/{locale}/' in home
    for slug in ('tufoot', 'mariela-erp', 'pampa-alerta', 'focum', 'thirld-world-invasion', 'gaming-servers'):
        page = Path(f'out/{locale}/projects/{slug}/index.html').read_text()
        assert f'{origin}/{locale}/projects/{slug}/' in page, (locale, slug)
assert Path('out/404.html').is_file()
PY

deploy_base=/var/www/personal-website
release_id="$(date -u +%Y%m%dT%H%M%S%N)-$(git rev-parse --short=12 HEAD)"
release="$deploy_base/releases/$release_id"
current="$deploy_base/current"
backup="/root/backups/personal-website/$release_id"
configs=(/etc/nginx/sites-available/iagoestevez /etc/nginx/sites-available/deangueira-services)

install -d -m 755 "$deploy_base" "$deploy_base/releases"
install -d -m 700 "$backup"
[[ ! -e "$current" || -L "$current" ]] || {
  echo 'The release pointer is unexpectedly a real directory.' >&2; exit 1;
}
previous="$(readlink "$current" || true)"
mkdir "$release"
cp -a out/. "$release/"
printf '{"commit":"%s","release":"%s"}\n' "$(git rev-parse HEAD)" "$release_id" > "$release/_deployment.json"
active_root=/var/www/iagoestevez
if [[ -n "$previous" && -d "$current" ]]; then active_root="$(readlink -f "$current")"; fi
tar -czf "$backup/previous-webroot.tar.gz" -C "$active_root" .
for config in "${configs[@]}"; do cp -p "$config" "$backup/$(basename "$config")"; done
git rev-parse HEAD > "$backup/deployed-commit.txt"

rollback() {
  local result=$?
  trap - ERR
  set +e
  for config in "${configs[@]}"; do cp -p "$backup/$(basename "$config")" "$config"; done
  if [[ -n "$previous" ]]; then
    ln -s "$previous" "$deploy_base/rollback-link-$$"
    mv -Tf "$deploy_base/rollback-link-$$" "$current"
  elif [[ -L "$current" ]]; then
    unlink "$current"
  fi
  nginx -t && systemctl reload nginx
  echo "Deployment failed; the previous configuration was restored. Backup: $backup" >&2
  exit "$result"
}
trap rollback ERR

ln -s "$release" "$deploy_base/current-link-$$"
mv -Tf "$deploy_base/current-link-$$" "$current"
python3 - <<'PY'
from pathlib import Path
old = 'root /var/www/iagoestevez;'
new = 'root /var/www/personal-website/current;'
for name in ('iagoestevez', 'deangueira-services'):
    path = Path('/etc/nginx/sites-available') / name
    content = path.read_text()
    if content.count(old) == 1:
        path.write_text(content.replace(old, new))
    elif content.count(new) != 1:
        raise RuntimeError(f'Unexpected portfolio document root in {name}')
PY
nginx -t
systemctl reload nginx

# A successful reload signal does not mean the new workers are ready yet.
# Wait for this exact release, rather than accepting a 200 from old workers.
ready=0
for attempt in {1..15}; do
  if curl --fail --silent --show-error \
      --resolve iagoestevez.deangueira.com:443:127.0.0.1 \
      "$NEXT_PUBLIC_SITE_URL/_deployment.json" -o "$backup/readiness.json" 2>/dev/null && \
      python3 - "$backup/readiness.json" "$release_id" <<'PY'
import json, sys
try:
    with open(sys.argv[1]) as source:
        value = json.load(source)
    sys.exit(0 if value.get('release') == sys.argv[2] else 1)
except (OSError, ValueError):
    sys.exit(1)
PY
  then
    ready=1
    break
  fi
  sleep 1
done
[[ "$ready" -eq 1 ]] || { echo 'Nginx did not activate the new release in time.' >&2; false; }

# Verify the actual HTTPS virtual host, including the two new project pages.
for locale in en es; do
  for suffix in '' projects/mariela-erp/ projects/pampa-alerta/; do
    output="$backup/health-$locale-${suffix//\//_}.html"
    curl --fail --silent --show-error --retry 2 \
      --resolve iagoestevez.deangueira.com:443:127.0.0.1 \
      "$NEXT_PUBLIC_SITE_URL/$locale/$suffix" -o "$output"
  done
done
python3 - "$backup" <<'PY'
from pathlib import Path
import sys
base = Path(sys.argv[1])
for locale in ('en', 'es'):
    home = (base / f'health-{locale}-.html').read_text()
    assert 'Mariela ERP' in home and 'Pampa Alerta' in home
    assert 'https://tufoot.deangueira.com' in home
    for slug, name in [('mariela-erp', 'Mariela ERP'), ('pampa-alerta', 'Pampa Alerta')]:
        content = (base / f'health-{locale}-projects_{slug}_.html').read_text()
        assert name in content
        assert f'https://iagoestevez.deangueira.com/{locale}/projects/{slug}/' in content
PY
trap - ERR
printf 'DEPLOYED_URL=%s\nRELEASE=%s\nBACKUP=%s\n' "$NEXT_PUBLIC_SITE_URL" "$release" "$backup"
printf 'NEXT_VERSION=%s\n' "$(node -p 'require("next/package.json").version')"
