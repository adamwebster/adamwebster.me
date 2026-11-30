#!/usr/bin/env bash
# Builds the site and publishes it to the server over SSH.
#
#   npm run deploy               build, upload and switch the live site
#   npm run deploy -- --dry-run  build and list what would change
#   npm run deploy -- --rollback put the previous version back
#
# The server is read from .env.deploy, which is not committed:
#
#   DEPLOY_HOST=user@example.com
#   DEPLOY_DIR=/path/to/the/folder/the/web/server/serves
#
# On Windows this runs inside WSL. If Node is only installed in Windows, the
# build and git use the Windows programs, so nothing is installed twice.
#
# Beside that folder the script keeps <folder>-next while uploading, and
# <folder>-previous for rolling back.
set -euo pipefail
cd "$(dirname "$0")/.."

fail() {
  echo "Deploy stopped: $*" >&2
  exit 1
}

confirm() {
  local answer
  read -r -p "$1 [y/N] " answer || true
  [[ $answer == [yY] ]] || fail "nothing was changed on the live site."
}

mode=deploy
case "${1:-}" in
  '') ;;
  --dry-run) mode=dry-run ;;
  --rollback) mode=rollback ;;
  *) fail "unknown option '$1'. Use --dry-run or --rollback." ;;
esac

# The file may have Windows line endings.
[[ -f .env.deploy ]] && source <(tr -d '\r' <.env.deploy)
host=${DEPLOY_HOST:-}
dir=${DEPLOY_DIR:-}
dir=${dir%/}
[[ -n $host && -n $dir ]] ||
  fail "set DEPLOY_HOST and DEPLOY_DIR in .env.deploy (see README.md)."
# Folders are renamed on the server, so only a plain, deep path is accepted.
[[ $dir =~ ^(/[A-Za-z0-9._-]+){2,}$ && $dir != *..* ]] ||
  fail "DEPLOY_DIR must be a full path such as /var/www/site, not '$dir'."

# Packages installed by Windows only work with the Windows Node, and the
# Windows git understands the line endings in a Windows checkout.
if ! command -v node >/dev/null && command -v cmd.exe >/dev/null; then
  # Given no input, so that they cannot swallow an answer meant for a question.
  run_npm() { cmd.exe /c npm "$@" </dev/null; }
  run_git() { git.exe "$@" </dev/null; }
else
  run_npm() { npm "$@"; }
  run_git() { git "$@"; }
fi

# One connection is shared, so a password is only asked for once.
sockets=$(mktemp -d /tmp/deploy.XXXXXX)
ssh_options=(-o ControlMaster=auto -o "ControlPath=$sockets/%C" -o ControlPersist=120)
cleanup() {
  ssh "${ssh_options[@]}" -O exit "$host" >/dev/null 2>&1 || true
  rm -rf "$sockets"
}
trap cleanup EXIT

on_server() {
  ssh "${ssh_options[@]}" "$host" bash -s -- "$dir"
}

if [[ $mode == rollback ]]; then
  confirm "Swap the live site on $host with the previous version?"
  on_server <<'REMOTE'
set -eu
dir=$1
[ -f "$dir-previous/index.html" ] || { echo "There is no previous version."; exit 1; }
[ ! -e "$dir-swap" ] || { echo "$dir-swap is in the way. Check it first."; exit 1; }
mv "$dir" "$dir-swap"
mv "$dir-previous" "$dir" || { mv "$dir-swap" "$dir"; exit 1; }
mv "$dir-swap" "$dir-previous"
echo "Rolled back. Run the same command again to undo."
REMOTE
  exit
fi

# Publishing something other than the committed master is allowed, but asked.
if [[ $mode == deploy ]]; then
  branch=$(run_git branch --show-current)
  [[ $branch == master ]] ||
    confirm "You are on '$branch', not master. Deploy it anyway?"
  [[ -z $(run_git status --porcelain) ]] ||
    confirm "There are uncommitted changes. Deploy them anyway?"
  if run_git fetch --quiet origin master 2>/dev/null; then
    behind=$(run_git rev-list --count HEAD..origin/master | tr -d '\r')
    [[ $behind == 0 ]] ||
      confirm "origin/master has $behind commits you don't. Deploy anyway?"
  fi
fi

run_npm run lint
run_npm run typecheck
rm -rf out
run_npm run build
[[ -s out/index.html && -s out/404.html ]] || fail "the build in out/ is incomplete."

if [[ $mode == dry-run ]]; then
  echo "Compared with the live site (nothing is changed):"
  rsync -rcvzn --delete -e "ssh ${ssh_options[*]}" out/ "$host:$dir/"
  exit
fi

confirm "Publish this build to $host?"
rsync -az --delete --chmod=D755,F644 -e "ssh ${ssh_options[*]}" out/ "$host:$dir-next/"

on_server <<'REMOTE'
set -eu
dir=$1
[ -s "$dir-next/index.html" ] || { echo "The upload is incomplete."; exit 1; }
rm -rf "$dir-previous"
if [ -e "$dir" ]; then mv "$dir" "$dir-previous"; fi
mv "$dir-next" "$dir" || { mv "$dir-previous" "$dir"; exit 1; }
echo "The new version is live."
REMOTE
