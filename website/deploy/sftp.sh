#!/bin/bash
# Uploads the built site to the webspace. index.html goes last, so the page never points at files
# which are not there yet. Env: SFTP_HOST SFTP_USER LFTP_PASSWORD KNOWN_HOSTS, optional SFTP_DIR, DRY_RUN=true.
set -euo pipefail
dist=$(cd "${1:?usage: sftp.sh <dist folder>}" && pwd)
: "${SFTP_HOST:?missing}" "${SFTP_USER:?missing}" "${LFTP_PASSWORD:?missing}" "${KNOWN_HOSTS:?missing}"
[ -s "$dist/index.html" ] || { echo "no built site in $dist"; exit 1; }
[ -s "$dist/guard.php" ] && [ -s "$dist/rate.php" ] && [ -s "$dist/.htaccess" ] || { echo "incomplete browser guard"; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
printf '%s\n' "$KNOWN_HOSTS" > "$tmp/known_hosts"
connect=${SFTP_CONNECT:-"ssh -a -x -o UserKnownHostsFile=$tmp/known_hosts -o StrictHostKeyChecking=yes"}

run() {   # one lftp session; the commands come from stdin
  { printf 'set cmd:fail-exit yes\nset net:max-retries 3\nset net:timeout 30\n'
    printf 'set sftp:connect-program "%s"\n' "$connect"
    printf 'open -u "%s" --env-password "sftp://%s"\n' "$SFTP_USER" "$SFTP_HOST"
    printf 'cd "%s"\n' "${SFTP_DIR:-.}"
    cat; } > "$tmp/cmds"
  lftp -f "$tmp/cmds"
}

# Never write into a folder which does not already hold this website.
echo "get index.html -o $tmp/remote.html" | run || { echo "no index.html in the folder on the server, nothing uploaded"; exit 1; }
grep -q GrandTheftMenu "$tmp/remote.html" || { echo "the folder on the server is not the website's folder, nothing uploaded"; exit 1; }

# The web root is shared. Keep locally configured policies and redirects on the host.
echo "get .htaccess -o $tmp/remote.conf" | run
awk -f "$(dirname "$0")/server-rules.awk" "$tmp/remote.conf" "$dist/.htaccess" > "$tmp/site.conf"

dry=; [ "${DRY_RUN:-}" = true ] && dry=--dry-run
# Only upload directories owned by this site, even when dist contains other apps.
for dir in assets downloads fonts ui; do
  echo "mirror -R $dry --verbose --ignore-time --no-perms --parallel=3 \"$dist/$dir\" \"$dir\""
done | run
if [ -n "$dry" ]; then echo "dry run: index.html and the clean-up skipped"; exit 0; fi
# The PHP guard is not fingerprinted and can change without changing size.
echo "put \"$dist/guard.php\" -o guard.php" | run
echo "put \"$dist/rate.php\" -o rate.php" | run
echo "put \"$dist/index.html\" -o index.html" | run
if ! cmp -s "$tmp/remote.conf" "$tmp/site.conf"; then
  echo "put \"$tmp/site.conf\" -o .htaccess" | run
fi

# Copies of older releases (about 200 MB each). Only files named like the build names them.
echo "cls -1 downloads/" | run > "$tmp/list"
sed 's#.*/##' "$tmp/list" | { grep -E '^[0-9a-f]{64}\.bin$' || true; } | while read -r name; do
  [ -e "$dist/downloads/$name" ] || echo "rm \"downloads/$name\""
done > "$tmp/old"
if [ -s "$tmp/old" ]; then echo "removing $(wc -l < "$tmp/old") old download copies"; run < "$tmp/old"; fi
echo "site uploaded"
