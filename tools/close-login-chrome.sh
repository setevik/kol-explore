#!/usr/bin/env bash
# Wrap-up: close the KoL tab, then quit the pass-connector "login Chrome" (DevTools on 127.0.0.1:9222)
# and every helper process it spawned. Never touches the user's everyday Chrome: processes are matched
# by the login Chrome's own --user-data-dir, not by name.
#
# Usage: tools/close-login-chrome.sh        (exit 0 = closed and verified; 1 = something survived)
set -uo pipefail

PORT="${PASS_CONNECTOR_CDP_PORT:-9222}"
case "$(uname -s)" in
  Darwin) PROFILE="${PASS_CONNECTOR_CHROME_PROFILE:-$HOME/Library/Application Support/pass-connector/chrome-profile}" ;;
  *)      PROFILE="${PASS_CONNECTOR_CHROME_PROFILE:-$HOME/.config/pass-connector/chrome-profile}" ;;
esac
MATCH="--user-data-dir=$PROFILE"

# 1. Close the KoL tab(s) first (the doc rule: tab closes before anything else).
if curl -s --max-time 3 "127.0.0.1:$PORT/json/list" >/dev/null 2>&1; then
  for id in $(curl -s "127.0.0.1:$PORT/json/list" | python3 -c '
import json,sys
for t in json.load(sys.stdin):
    if t.get("type")=="page" and "kingdomofloathing" in t.get("url",""): print(t["id"])'); do
    echo "closing KoL tab $id: $(curl -s "127.0.0.1:$PORT/json/close/$id")"
  done
else
  echo "no DevTools on $PORT (login Chrome not running?)"
fi

pids() { pgrep -f -- "$MATCH" 2>/dev/null; }
# The browser process is the Chrome binary itself, without --type= (renderer/gpu/utility helpers carry one;
# the crashpad handler is a different binary). Matching only "no --type=" also caught the crashpad handler.
main_pid() { for p in $(pids); do ps -p "$p" -o command= | grep -v -- '--type=' | grep -qE '/(MacOS/Google Chrome|chrome|chromium[^/ ]*|google-chrome[^/ ]*) ' && echo "$p"; done; }

# 2. Ask the browser process to quit (SIGTERM = a normal Chrome shutdown; helpers exit with it).
MAIN=$(main_pid)
if [ -n "$MAIN" ]; then
  echo "quitting login Chrome (pid $(echo $MAIN))"
  kill -TERM $MAIN 2>/dev/null
fi

# 3. Wait up to 10 s for it and all helpers to go, then SIGKILL anything left of THIS profile only.
for _ in $(seq 1 20); do [ -z "$(pids)" ] && break; sleep 0.5; done
LEFT=$(pids)
if [ -n "$LEFT" ]; then
  echo "force-killing stragglers: $LEFT"
  kill -KILL $LEFT 2>/dev/null; sleep 1
fi

# 4. Verify: no processes of this profile, nothing listening on the port.
LEFT=$(pids); LISTEN=$(lsof -nP -iTCP:"$PORT" -sTCP:LISTEN -t 2>/dev/null)
if [ -z "$LEFT" ] && [ -z "$LISTEN" ]; then
  echo "OK: login Chrome and its helpers are gone; port $PORT is free"
else
  echo "FAILED: still running pids=[$LEFT] listening=[$LISTEN]"; exit 1
fi
