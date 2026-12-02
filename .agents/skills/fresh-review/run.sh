#!/usr/bin/env bash
set -euo pipefail

root=$(git rev-parse --show-toplevel)
path=.agents/skills/fresh-review
test "$(git -C "$root" branch --show-current)" = main
test -z "$(git -C "$root" status --porcelain)"
git -C "$root" fetch --quiet origin main
test "$(git -C "$root" rev-parse HEAD)" = "$(git -C "$root" rev-parse origin/main)"
exec node "$root/$path/run.mjs" "$@"
