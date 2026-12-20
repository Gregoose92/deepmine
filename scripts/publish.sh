#!/usr/bin/env bash
# Publie DeepMine sur GitHub Pages en une commande.
#
#   scripts/publish.sh [SOURCE] [LIBELLÉ]
#     SOURCE  copie de travail (défaut : /mnt/project-files/deepmine)
#     LIBELLÉ texte court pour le message de commit / la PR (défaut : « publication »)
#
# Étapes : sync app/ + assets + docs -> bump VERSION sw.js -> npm ci, test, build
#          -> commit + push d'une branche -> PR -> attend la CI -> fusion squash si verte.
#
# Variables utiles :
#   DRY_RUN=1   s'arrête après le build (aucun commit, aucun push)
#   NO_MERGE=1  ouvre la PR sans la fusionner
set -euo pipefail

SRC="${1:-/mnt/project-files/deepmine}"
LABEL="${2:-publication}"
REPO_SLUG="gregoose92/deepmine"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

say() { printf '\n== %s\n' "$*"; }
die() { printf '\nERREUR : %s\n' "$*" >&2; exit 1; }

[ -f "$SRC/app/index.html" ] || die "copie de travail introuvable : $SRC/app/index.html"

say "1. Synchronisation depuis $SRC"
git fetch -q origin main
git checkout -q -B work origin/main
BASE_SW=$(git show origin/main:app/public/sw.js)
rm -rf app assets docs design
cp -r "$SRC/app" "$SRC/docs" "$SRC/design" .
cp "$SRC/README.md" .
rm -f app/package.json
mkdir -p app/public/assets
cp -r "$SRC/assets/." app/public/assets/
rm -rf app/public/assets/recraft-tests
cp -r "$SRC/assets" . && rm -rf assets/recraft-tests
# Vite ne copie que app/public/ : sw.js, manifest, guard.js doivent y être
for f in sw.js manifest.webmanifest guard.js; do
  [ -f "app/$f" ] && mv "app/$f" "app/public/$f"
done
[ -f app/public/sw.js ] || die "sw.js absent de app/"

say "2. Bump de VERSION (sw.js) et SHELL limité aux fichiers du build"
BASE_SW="$BASE_SW" python3 - <<'PY'
import re, pathlib, os
p = pathlib.Path('app/public/sw.js'); s = p.read_text()
m = re.search(r"const VERSION = '(deepmine-shell-[0-9-]+)-([a-z])';", os.environ['BASE_SW'])
if not m: raise SystemExit("VERSION introuvable dans sw.js")
nxt = chr(ord(m.group(2)) + 1)
s = re.sub(r"const VERSION = '[^']+';", f"const VERSION = '{m.group(1)}-{nxt}';", s, count=1)
s = re.sub(r"const SHELL = \[.*?\];", "const SHELL = ['./', './index.html', './manifest.webmanifest', './guard.js'];", s, count=1, flags=re.S)
p.write_text(s)
print("VERSION ->", m.group(1) + '-' + nxt)
PY

say "3. Imports relatifs de src/"
bad=0
while IFS= read -r f; do
  d=$(dirname "$f")
  { grep -oE "from '\.[^']+'" "$f" || true; } | sed -E "s/from '//; s/'$//" | while read -r p; do
    [ -e "$d/$p" ] || { echo "MANQUANT $f -> $p"; exit 1; }
  done || bad=1
done < <(find app/src -name '*.js')
[ "$bad" = 0 ] || die "imports cassés"
echo "ok"

say "4. npm ci, tests, build"
npm ci --silent
npm test 2>&1 | grep -E '^# (tests|pass|fail)'
npm run build 2>&1 | grep -E 'built in|rror' || true
for f in index.html sw.js manifest.webmanifest guard.js; do
  [ -f "dist/$f" ] || die "dist/$f absent après build"
done
echo "dist OK"

if [ "${DRY_RUN:-0}" = 1 ]; then
  say "DRY_RUN : arrêt avant commit (dist/ prêt)"; exit 0
fi

BRANCH="claude/publish-$(date +%Y%m%d-%H%M%S)"
say "5. Commit et push sur $BRANCH"
git checkout -q -b "$BRANCH"
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Publie : $LABEL

Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01YKFDeA6BgnTyXVqeC1F6Ro"
timeout 120 git push -q "https://github.com/$REPO_SLUG.git" "$BRANCH"

say "6. Ouverture de la PR"
cat > /tmp/publish-pr-body.md <<BODY
<!-- claude-projects-attribution: {"github_login":"Gregoose92"} -->
_Requested by **greg** · [project thread](https://claude.ai/code/project/chan_01H9Exr9LwS5GkjzSvjNebxKDEU3SsuXWyGc4TSXm5nYB4)_

## Publication : $LABEL

Généré par \`scripts/publish.sh\` : synchro de \`app/\`, bump de VERSION (sw.js), tests et build.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
BODY
PR=$(gh api -X POST "repos/$REPO_SLUG/pulls" -f title="Publier : $LABEL" -f head="$BRANCH" -f base=main -F body=@/tmp/publish-pr-body.md --jq .number)
gh api -X POST "repos/$REPO_SLUG/issues/$PR/assignees" -f 'assignees[]=Gregoose92' >/dev/null || true
echo "PR #$PR : https://github.com/$REPO_SLUG/pull/$PR"

[ "${NO_MERGE:-0}" = 1 ] && { say "NO_MERGE : PR ouverte, pas fusionnée"; exit 0; }

say "7. Attente de la CI (max 10 min)"
SHA=$(git rev-parse HEAD)
for _ in $(seq 1 40); do
  STATE=$(gh api "repos/$REPO_SLUG/commits/$SHA/check-runs" --jq '[.check_runs[]|{s:.status,c:.conclusion}] | if length==0 then "pending" elif any(.s!="completed") then "pending" elif all(.c=="success" or .c=="skipped") then "success" else "failed" end')
  [ "$STATE" = pending ] || break
  sleep 15
done
echo "CI : $STATE"
[ "$STATE" = success ] || die "CI non verte ($STATE) : PR #$PR laissée ouverte"

say "8. Fusion squash"
gh api -X PUT "repos/$REPO_SLUG/pulls/$PR/merge" -f merge_method=squash --jq '"fusionnée : " + .sha'
say "Terminé. Le déploiement Pages se lance à la fusion (≈ 1–2 min)."
