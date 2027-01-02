#!/bin/sh
# Puts the newly found list (new/) in the place of the old one (data/, a copy of $BRANCH).
# It installs nothing and has no key: all it does is look the list over and save it.
set -e
cp data/state.json before.json
if [ "$(git -C data rev-parse HEAD)" != "$FROM" ]; then echo "The list was changed while this was looking: leaving that one alone."; exit 1; fi
find data -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r new/. data/
node save.mjs before.json data
cd data
git add -A
if git diff --cached --quiet; then echo "Nothing new"; exit 0; fi
# A second copy, from a few days back, that a bad list can't touch.
if git fetch -q --depth=1 origin "$BRANCH-backup" 2>/dev/null; then age=$(( ($(date +%s) - $(git log -1 --format=%ct FETCH_HEAD)) / 86400 )); else age=99; fi
if [ "$age" -ge 3 ]; then git push -q -f origin "HEAD:refs/heads/$BRANCH-backup"; echo "Kept a copy of the list as it was."; fi
git config user.name "shorts-robot"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
# Always a single commit, so the project never grows.
git checkout -q --orphan new
git commit -qm "The ready list"
git push -q --force-with-lease="$BRANCH:$FROM" origin "new:$BRANCH"
echo "Saved."
