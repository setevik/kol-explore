# KoL Operational Manual (idempotent)

> **This file is run-agnostic** — reusable how-to-operate knowledge that stays true across ascensions.
> **Current-run state lives in `CURRENT_ASCENSION.md`** (character state, quest progress, next priorities,
> session log). Deep game mechanics live in **`mechanics/*.md`**. Lore diaries live in **`my-adventures/`**.
>
> 📐 **This file must read as true for ANY character in ANY ascension.** Before adding a line, ask:
> *"would this still be true and useful for a fresh character, in a different ascension, a year from now?"*
> If no, it goes in `CURRENT_ASCENSION.md`. Concretely — **no day numbers, no run numbers, no `✅ DONE`/status
> markers, no inventory or possession claims, no "next session" plans.** Keep `✅ Verified in-game` (tested vs
> wiki-sourced is load-bearing) and keep the *conditions* of a measurement (`at base Mys ~236`, `with no +ML`).
> Full rule and examples: `NEW_SESSION_PROMPT.md` § Doc-hygiene.

---

## Login & session

- **Test account:** read test account login/password from `credentials.local.md` (it's not a secret and shouldn't be treated so). URL `https://www.kingdomofloathing.com/login.php`.
- 🔐 **Logging in with the Proton Pass connector (`fill_credentials`) — it only FILLS; you open the page and submit.**
  pass-connector works in its **own dedicated "login Chrome"** (separate profile, DevTools on `127.0.0.1:9222`),
  *not* Claude in Chrome and not the desktop app's browser; the session's cookies exist only there.
  ✅ **Recipe (verified):**
  1. `curl -s 127.0.0.1:9222/json/list` — if a KoL `game.php` tab is listed you are already logged in; skip to 4.
     ✅ If nothing answers on 9222 (ECONNREFUSED), the login Chrome isn't running: start it with
     `~/github/pass-connector/scripts/launch-chrome.sh` (it waits until DevTools answers).
  2. `node tools/kol-login-target.mjs` opens (or reuses) `login.php`, waits out KoL's `?loginid=` URL rewrite, and
     prints `{target, document, fields:{username,password}}` (CDP targetId + backendNodeIds).
     Call `fill_credentials` with `url: https://www.kingdomofloathing.com/login.php` and those ids → `filled`.
  3. `node tools/kol-login-target.mjs submit` → `game.php` should be listed.
     🚨 **`login.php` has a second form (a newsletter signup).** Clicking "the first form's submit button" posted
     the empty newsletter form to a third-party site instead of logging in — the script now submits only the form
     that owns the password input. Nothing was filled into the newsletter form, but never submit by "first form".
  4. Drive the game with `node tools/kol-cdp.mjs <file.js|"code">` (finds the KoL tab, runs the code with `await`
     in page context, prints JSON with `pwd`/hex masked). Helpers persist on `window` between calls. Load the
     engine from `tools/engine/` (see its README).
     🐛 **`kol-cdp.mjs` takes ONE file per call** (extra arguments are read as the timeout), and each engine file
     ends in a `return`, so concatenating them runs only the first. Load them one call at a time.
     🐛 **Reloading `fight.js` replaces `window.heal`** — re-run `tools/engine/potions.js` (the HP-potion heal
     wrapper + `pots(n)`) after it. Keep reusable helpers in `tools/engine/`, not the scratchpad, which gets cleared.
     🐛 **Never pair a combat item with itself when only one is left** — `whichitem=X&whichitem2=X` with one X in
     stock does nothing ("You twiddle your thumbs") and still costs the round. `fight.js` now throws a lone item
     alone; hand-written throw loops must check the count too (a 15-round fire loop on the Batsnake ended with the last fire
     still in the pack and the snake alive).
  ⚠️ **`fill_credentials` can answer `Request timed out` while the Touch ID prompt is still pending** — the broker
  (`pass-connector-broker fill`) keeps running and fills the form once the user approves. ✅ Measured: two timeouts,
  the user approved, the broker exited, and `kol-login-target.mjs submit` logged straight in. **Don't re-call the
  tool in a loop** (each call queues another prompt); ask the user to approve, wait for the broker to exit, then submit.
  ✅ If the broker has exited but `submit` still lands on login.php, that request never filled — re-read the field
  ids and call the tool once more.
  ⚠️ **If the connector's own code changes, the running extension keeps serving the OLD build** until the desktop app is
  fully quit (⌘Q) and reopened — toggling it is not enough. ✅ Tell: `ps -axo pid,lstart,command | grep pass-connector`
  shows a start time older than the build, and the tool list / error codes don't match the connector's README
  (e.g. an old tool name answering `fill_failed / invalid_url`).
  🧹 **Wrap-up: `tools/close-login-chrome.sh`** closes the KoL tab, then quits the login Chrome **and all its helper
  processes**, and verifies nothing of that profile survives and 9222 is free (exit 0 = clean).
  - It matches processes by the login Chrome's own `--user-data-dir` (pass-connector's `chrome-profile`), so the
    user's everyday Chrome is never touched. **Don't `pkill Chrome` / `killall "Google Chrome"`.**
  - It sends SIGTERM to the browser process (the one without `--type=`), a normal shutdown, and the helpers exit
    with it. Only leftovers of that profile get SIGKILL after 10 s.
  - Closing only the tab leaves a windowless debug Chrome and about 8 helpers running in the background until
    the next login. After the script, every login starts on step 1's ECONNREFUSED branch (`launch-chrome.sh`).
  - ⚠️ The login Chrome restores its last session on relaunch, so a stale KoL tab can come back with it. The
    script closes every KoL tab it finds before quitting.
- `game.php` uses a **4-frame layout**: `charpane`, `menupane`, `mainpane`, `chatpane`. Frame nav goes through
  `window.frames['mainpane'].location.href = 'path'`. Most actions are done by `fetch()` in the top-window context.
- **If the login form shows** (`input[name="loginname"]`): set `forms['Login'].loginname/password`, call `.submit()`.
  A direct `navigate` to game.php sometimes times out on the tool side but still lands the page — verify with a JS read.
- **Get the pwd hash:** scan a frame's HTML for `pwd=([0-9a-f]{20,})`; stash it on `window._pwd`. Almost every
  write action needs `&pwd=`.
  🚨 **A write action fetched WITHOUT `pwd` returns a normal-looking page and silently does nothing** — no error,
  no redirect, just the page's frame text with the action's own result missing. ✅ Measured: an island side-quest
  turn-in (`bigisland.php?place=lighthouse&action=pyro`) read as an empty page, the five quest items stayed in
  inventory, and **40 subsequent fights were spent at the wrong quest multiplier** before the cause was spotted.
  ✅ **Two defences:** (a) **scrape the action link off the page** instead of composing it — the game's own link
  already carries a `pwd`; (b) after any turn-in, **verify the item count dropped** (or that the quest log moved)
  rather than trusting the response text.
- **Session drops** (logouts / `api.php` returns an ~11KB HTML account page instead of JSON): re-login, re-grab pwd,
  rebuild helpers. Work in short bursts. The game session (cookies) persists even if the MCP tab drops from its group.

## The fetch-driven engine (rebuild each session; wiped on login/reload)

Drive combat/farming with `fetch()` GETs in page context — robust against extension disconnects and tab throttling.
Standard helpers: `G=(u)=>fetch(u,{credentials:'include'}).then(r=>r.text())`, a status reader
(`api.php?what=status&for=ClaudeCode` → JSON), an `inFight(t)` test (`/name=["']?whichskill/` or "Attack with your weapon"),
and a `getChoice(t)`.
🐛 **Write `getChoice` to tolerate quoted attributes.** The short form `/whichchoice value=(\d+)/` matches the common
button forms (`name=whichchoice value=872`) but **not** a choice whose form quotes them
(`name="whichchoice" value="872"`) — ✅ measured on the Palindome's *Drawn Onward* photo-frame form, where the helper
returned `null` on an open choice, so the page read as "nothing to answer" while it blocked every other action.
✅ Use: `/name=["']?whichchoice["']?[^>]*?value=["']?(\d+)/i` (and fall back to `/whichchoice=(\d+)/`).

**Gotchas (each of these has bitten us):**
- **Single-instance guard.** A `javascript_tool` call that launches a long async loop returns `{}` (blocked) but the
  loop keeps running in the page. Launching another overlaps them (double-spends advs). Guard with `window._running`.
- ⚠️ **When the connection is UNSTABLE (fetch drops every ~1 min), long async loops die after 1 iteration** with
  "Failed to fetch" and lose their progress. ✅ **Fix that works: run SHORT SYNCHRONOUS bursts** — a `for` loop of
  ~10–14 fights that writes results to `window._out` and returns; the tool call times out at 30s but the burst
  completes and you read `window._out` after. This reliably banked ~13 turns/burst when 40-turn loops kept dying.
  Pair with the meat-positive **Kitchen-on-0-MP-Spear** so no juice-buy round-trips are needed mid-burst.
- **Abort flag.** Put `if (window._abort) break;` at the top of the loop so you can stop a mis-targeted run cleanly.
  (Last-resort kill: overwrite `window.fetch` to reject, wait, then restore — crude, avoid if the flag exists.)
- **Async returns `{}`.** The tool often returns `{}` for an `async` IIFE before it resolves. **Write results to a
  `window._X` global inside the async, then read `window._X` in a second, synchronous call.**
- **Stuck-fight no-op.** `inv_use` / `inv_booze` / `shop` fetches return a generic page and **silently do nothing if
  you're stuck mid-combat** (a leftover fight from a prior loop). **Before any EAT/DRINK/buy step, check `fight.php`
  for an active fight** and finish it (MP-free **photoprotoneutron torpedoes, item 630** kill anything in a few rounds).
- **MP-starvation looks like invincibility.** At MP 0 every skill "twiddles your thumbs" and does nothing — a naive
  fight loop then looks like the monster can't be hurt. It can: **top MP between fights** and/or fall back to
  weapon attack (`fight.php?action=attack`) / torpedoes at low MP. Give the loop a round cap + torpedo/attack fallback.
- 🚨 **STALE HP SILENTLY BREAKS HEAL-GATES — GUARD WITH `hp <= maxhp`.** The classic symptom is a read like
  **`hp=23/15`** or `hp=37/12` (HP *above* max is impossible). A gate like `if (hp/maxhp < 0.6) heal()` then
  computes 153% health, **skips healing, and you walk into the next fight nearly dead** — which looks exactly like
  "the zone one-shots me" and produced a WRONG conclusion for two sessions. ✅ **Fix (works):**
  `STsafe = async () => { for (let i=0;i<5;i++){ await sleep(250); const s = await ST(); if (+s.hp <= +s.maxhp && +s.mp <= +s.maxmp) return s; } return await ST(); }`
  — re-read until the values are self-consistent. ✅ **Even better, avoid the gate:** at low level **one Lasagna
  Bandages (~16 HP) exceeds max HP**, so just cast it once unconditionally before each fight. The **charpane is
  ground truth** if you need to settle an argument (`Muscle:/Mysticality:/Moxie:` parse cleanly; the HP/MP pairs run
  together, so don't range-match them).
- **⚠️ `api.php` HP is STALE during rapid combat polling.** In a long fight (e.g. the Naughty Sorceress) where you poll
  `api.php?what=status` every round, the HP value caches per-`for=` string and lags reality — so a "heal at <X% HP" branch
  never fires. **✅ FIX (works): vary the `for=` param each round** — `api.php?what=status&for=CC${tick++}` returns fresh
  data every call. (Do NOT instead range-match charpane `X / Y` pairs for HP — maxHP/maxMP shift mid-fight and the ranges
  cross-match, giving a wrong/stuck value. api.php with a varying `for=` gives correct hp/maxhp directly, no parsing.)
- 🐛 **A SUCCESS REGEX MUST NOT MATCH ITS OWN NEGATION.** `/find the key/i` was used to detect the Haunted Kitchen's
  key drop — and it also matches the *failure* line *"To add insult to injury, you don't find the key, just…"*. The
  loop stopped after **one** fight declaring victory, with 20 of the 21 required drawers unsearched and no key in
  inventory. ✅ **Match the full positive sentence** (*"Fortunately, you find the key"*), **explicitly exclude the
  negated form** (`!/don't find the key/i`), and **confirm the outcome from inventory or the quest log** before
  acting on it. Same family as the Boss Bat bug below: short phrases recur inside their opposites.
- ⚠️ **Don't identify a monster by a substring that its minions also contain.** Matching `/Boss Bat/i` to detect the
  Boss Bat **false-positived on the "beefy bodyguard bat"**, whose description says *"the Boss Bat chose him as a
  bodyguard"* — we reported a kill that hadn't happened. **Match the full combat header** (`/fighting The Boss Bat/i`)
  **and confirm quest completion via `council.php` / `questlog.php`**, not the fight text alone.
- ⚠️ **A long farm loop can run through ROLLOVER.** If a loop is still going at rollover, adventures/full/drunk reset
  mid-run and **the DRINK step is silently missed** (it happened: the day ended with drunk 0). For any loop that could
  run near rollover, **do the DRINK step before starting it**, or cap the loop short.
  🚨 **A warning you have to remember to apply is not a guard** — this trap recurs even where the note above is
  already written down, because nothing in the routine checks the clock. ✅ **At login, record how long remains
  until rollover.** ✅ **`api.php?what=status` carries a `rollover`
  field — the Unix timestamp of the next rollover** (verified: it resolved to **03:30 UTC**, i.e. 8:30 PM Arizona;
  the wiki says only *"every night, at about X:30 PM (your time)"*, ~10 minutes of downtime):
  `hoursLeft = (+s.rollover - Date.now()/1000) / 3600`. **Before launching any loop, compare that to the loop's
  likely length** — if it is under ~45 minutes, DRINK first (fill + overdrink) and only then spend
  what is left. Rollover **logs the session out**; the symptom afterwards is `api.php` answering with an HTML
  page instead of JSON.
- **Concurrent frame reloads deadlock.** Don't reload the charpane frame (`_readChar`) while a fight/farm loop is also
  reloading frames — onload promises stall. Poll in-memory `window._X` while a loop runs; read the charpane only when idle.
- ⚠️ **Every farm loop's MP branch must check ALL restoratives you actually carry.** a desert
  loop checked only MMJ (518) and tiny houses (592), starved at 20 MP, and went **1W/8L** while
  **17 Mountain Stream sodas (357, 37 MP each)** sat unused in the bag. Keep one shared restore helper
  (`357 → 518 → 592`) rather than re-typing the ladder per loop.
- 🚨 **NEVER RUN A "IS THIS UNLOCKED / DONE YET?" TEST ON A PAGE THAT MIGHT BE A FIGHT.**
  `!/not yet clickable/.test(place.php)` reported the Red Zeppelin **open** while the character was actually standing
  in a leftover combat — a fight page simply doesn't contain the gating phrase, so *every* "absence of bad
  text" check silently passes. This is the same family as the win-string and Boss-Bat bugs. ✅ **Rule:
  `if (inFight(html)) return UNKNOWN;` before interpreting any page, and prefer testing for the
  PRESENCE of the thing you want** (the zone's `snarfblat=` link, the quest-log line) over the absence of a warning.
- 🚨 **AFTER *ANY* ABORT, DRAIN THE OPEN FIGHT FIRST — BEFORE topMP/heal/shop.** Aborting mid-combat leaves
  `fight.php` active, and a stuck fight makes `inv_use` / `inv_booze` / `shop` / `place.php` all return the
  fight page and **silently do nothing** — so the "restore MP" step no-ops and the next read shows
  *"You twiddle your thumbs"* (which looks like MP-starvation but is really a stuck fight). Hit this 3× in
  one session. ✅ Helper that works:
  `stopSafe = async () => { window._abort=true; await sleep(3000);
     window._abort=false;                       // ← MUST come BEFORE the drain, see below
     for (let i=0;i<3;i++){ let p=await G('fight.php'); if(!inFight(p)) break; await runFight(p,{noSkill:true}); }
     window._running=false; }`
  — and inside that finisher fall back to a **0-MP attack** (plain `action=attack`, or Spaghetti Spear 3020 for
  a Pastamancer) whenever MP is low, or it can't finish.
  🚨 **CLEAR `_abort` BEFORE DRAINING, NOT AFTER.** Every fight helper checks `window._abort` at the top of its
  round loop, so a finisher called while the flag is still set **returns `{res:'abort'}` immediately and drains
  nothing** — leaving the fight open. ✅ Measured: the drain "succeeded", then a mall buy of 14 items reported
  no purchases and the meat never moved, because the open fight was swallowing every request. The tell is a
  `fight.php` body containing *"You twiddle your thumbs"* — that is an unfinished fight, not MP starvation.
- 🚨 **THE FARM-LOOP DEATH SPIRAL (cost ~30 adventures): one loss cascades unless the loop checks BOTH
  Beaten Up AND healing-supply counts every iteration.** Mechanism: a loss applies **Beaten Up (−50% all stats)**
  → next fights are entered at half Mysticality/Muscle → more losses → more Beaten Up. Meanwhile a heal branch
  like `if (hp<45) use(scroll 595)` becomes a **silent no-op when the item hits 0** (inv_use just returns a page),
  so "heal to full" quietly stops happening and every fight starts at ~20 HP. ✅ Loop guards that fix it:
  (a) each iteration, read the charpane and **campground-rest if Beaten Up** (rest costs 1 adv but stops the cascade);
  (b) **verify item counts** (`api.php?what=inventory`) before trusting a heal/MP branch, and STOP the loop when the
  supply is gone; (c) count a fight as LOSS only on `/You lose the fight|black out|slink away/` — bare `/You lose/`
  false-positives on "You lose N hit points" (this old mistake got re-made; see also the Boss Bat note).

- 🎁 **WHEN A QUEST GATE IS AN ITEM DROP, THE BOTTLENECK IS +ITEM — NOT YOUR DAMAGE EITHER.** The sibling of the
  rule below, and it has the same tell: you are winning every fight and making no progress.
  ✅ **Measured on one character, one zone, one day: 22 fights produced 1 of the needed scroll; the next 14 fights
  produced 4** — the only change was stacking **Fat Leon's Phat Loot Lyric (+20%, free from the buffbot by kmail)**
  and a **+7% item accessory**. ⇒ **Before grinding for any named drop, spend the two minutes to put +item up.**
  It costs no turns and no meat, and it is the cheapest lever in the game.
  ⚠️ Verify the accessory is actually **worn** (see the accessory-slot trap under § Common URL patterns) — a
  silently-unequipped +item accessory is indistinguishable from bad luck.

- 🚧 **WHEN A QUEST GATE IS A *NONCOMBAT*, THE BOTTLENECK IS ENCOUNTER RATE — NOT YOUR DAMAGE.**
  One session spent **~120 turns in the Palindome at 150W/0L** waiting for one choice adventure that never
  came (2 noncombats all day). Winning harder does nothing for this. ✅ **Recognise the shape early:** if
  the quest log says "search/find X here" and the step is an NC, **stop after ~20 dry turns**, and go get a
  **−combat / forced-noncombat source** before spending another adventure. Also verify your own gear isn't
  adding +combat. Budget meat for it — turns are the scarcer currency.

## Combat standard — CLASS-SPECIFIC, so it lives with the class

🚨 **There is no universal combat standard; do not copy one class's doctrine into another's run.**
Read the file for the class this run is actually playing, and check `CURRENT_ASCENSION.md` for which skills
you have actually bought:

| Class | File |
|---|---|
| Pastamancer | `mechanics/pastamancer-class.md` |
| Seal Clubber | `mechanics/seal-clubber-class.md` |
| Turtle Tamer | `mechanics/turtle-tamer-class.md` |
| Sauceror | `mechanics/sauceror-class.md` |
| Disco Bandit | `mechanics/disco-bandit-class.md` |
| Accordion Thief | `mechanics/accordion-thief-class.md` |

General, class-agnostic combat rules live in three places:
- **`mechanics/combat-mechanics.md`** — the formulas: hit chance, damage dealt and taken, crits/fumbles, DA/DR and
  elemental resistance, initiative and running away, Monster Level, stun vs stagger, drops, free fights, Beaten Up.
- **`mechanics/noncombat-mechanics.md`** — how an adventure's encounter is chosen: the check order, the combat roll,
  sneaks and forced-noncombat caps, the adventure queue, delays, superlikelies, Lucky!, wandering monsters.
- **`mechanics/crimbo.md`** — December: the advent calendar (late doors still open), treat prices, Flea Market, event pattern.
- **`mechanics/combat-and-initiative.md`** — verified field notes: accuracy gates, defense debuffs, no-op combat items.

## api.php / charpane / tool-output caveats

- **`api.php?what=status&for=<name>`** → JSON (level, class, mysticality/muscle/moxie, hp/maxhp, mp/maxmp, meat,
  adventures, full, drunk, spleen, equipment{}). Needs the `for=` param. Can **freeze under heavy rapid polling** —
  poll lightly. `what=inventory` → `{itemId: qty}` (no names); it can be briefly **stale/cached** after a buy.
- **charpane** shows a live **"Score: N"** line for the 8-Bit Realm, plus the current quest and buffs. To read it,
  reload `charpane` and parse `document.body.innerText` (skips the CSS block that dominates the raw HTML).
- **Tool output-filter blocking:** returning raw page HTML/text that contains a `pwd=` / long hex / query string is
  masked as `[BLOCKED: Cookie/query string data]`, and some integer values as `[BLOCKED: Sensitive key]`. **Work around
  it by parsing in-page and returning only small parsed values** (booleans, item counts, a specific number/name) —
  strip `pwd=` and `[0-9a-f]{16,}` before returning any snippet.

## Buying (mall + fixed shops)

- 🧾 **Pull from Hagnk's:** `storage.php?action=pull&whichitem1=<id>&**howmany1**=<n>&pwd=<hash>`.
  ⚠️ **The quantity field is `howmany1`, not `quantity1`** — a wrong name pulls **nothing**, silently (it does
  not even error), which reads exactly like "Hagnk's is still locked".
- 💰 **Autosell:** POST `sellstuff_ugly.php` with `pwd`, `action=sell`, **`mode=1`** (1 = all · 2 = all but one ·
  3 = quantity, and it rejects anything else with *"That radio button has to be a 1, 2, or 3"*), plus the item
  checkbox **`item<ID>=<ID>`** — the value must be the id, not `on`, or you get *"You neglected to select any
  items."* The sell page lists each item's unit price next to it; read it there rather than guessing.
- 🚨 **A multi-item pull (`whichitem1..10`) STOPS at the first item missing from storage.** ✅ Measured twice: with the
  missing item first, nothing was pulled; with it seventh, the six before it landed and everything after it did not,
  with only *"You haven't got any of that item in your storage"* to show for it. ✅ **In Ronin, pull one item per
  request** and check each by inventory delta; the storage page's *"You may take N more items"* line confirms the total.
- 🎉 **RONIN ENDS AT ~1,000 TURNS — CHECK `api.php?what=status` → `roninleft`. When it's 0, the economy transforms:**
  Hagnk's is **fully open (UNLIMITED pulls, no 1/day/item cap, no meat cost to pull)**, and **mall buys go to
  INVENTORY and spend INVENTORY meat** like normal (no more Hagnk's-purse detour). ✅ **First thing after Ronin ends:
  raid your own storage** — a full prior-run inventory (400+ items) is now free to pull. Game-changers found there
  (verified in-game): **tiny houses (592) = FREE MP** (~23 MP each, no meat) — pull a stack and they REPLACE buying
  MMJ, which **solves the meat/MP death-spiral** (verified: backstage went 43W/0L on free tiny-house MP);
  **stolen sushi (6293)** food for weeks; **scroll of drastic healing (595)** full HP; **mining gear** (see below).
- 🚨 **DURING RONIN (roninleft > 0) THE MALL IS NOT A SUPPLY LINE.** Mall buys are paid from **Hagnk's meat** and delivered
  **into Hagnk's storage**, and you may pull only **ONE of each item per day**. So "buy 5 food, eat 5 food"
  is impossible in Ronin. **Check storage before buying** (you likely already own it from last run), and use
  **NPC shops** (guild store, general store) which deliver straight to inventory. Full rules + URLs:
  **`mechanics/ronin-softcore-rules.md`**.
- **Fixed shops** (fast, reliable): `shop.php?whichshop=<id>&action=buyitem&whichrow=<row>&quantity=<n>&pwd=<hash>`.
  Parse a shop's rows by splitting its HTML on `<tr>` and reading `whichrow=(\d+)` + the item `<b>name</b>` + `rel="itemid"`.
- **Mall:** search `mall.php?didadv=0&pudnuggler=<NAME>` (the search field is `pudnuggler`); results link to
  `mallstore.php?whichstore=ID&searchitem=ITEMID&searchprice=PRICE`. Load the cheapest store page, find the
  `<input name="whichitem">` radio for the item — **its value is `"<itemid>.<price>"`** (e.g. `"2620.180"`), so pick the
  radio whose value starts with the item id — then POST `mallstore.php` with
  `pwd, whichstore, buying=Yep., whichitem=<value>, quantity=N, searchitem=<itemid>, searchprice=<price>`.
  🐛 **The radio attributes are UNQUOTED, and the searched item's radio carries an extra `checked`:**
  `<input name=whichitem checked type=radio value=1650.100>` against `<input name=whichitem  type=radio value=…>`
  for every other row. A regex of the form `name=["']?whichitem["']?\s+type=radio\s+value=["']([\d.]+)["']`
  therefore **misses exactly the one item you searched for** and reports "not listed" about a row the page
  plainly renders. ✅ Match loosely and don't require quotes:
  `/name=whichitem[^>]*value=["']?([\d.]+)/g` — then confirm by finding the item's NAME in the stripped text.
  ⚠️ **Many mall listings are `(Limit 1 / day)` per store**, so a `quantity=5` order fills exactly one. The
  limit is stated in the row text next to the item name — read it there before sizing an order.
  ⚠️ Never loop mall buys gated on `api.php?what=inventory` — it caches and you'll overbuy. (Verified: 2 jerky for 360 meat.)
  🚨 **This cache bites ANY loop that polls inventory, not just buying** — see the rule below.

## Raising meat fast (when a skill/item is unaffordable)

Before farming meat for hours, check these — they found 2,749 meat in minutes in-game:
1. **Hagnk's holds a SEPARATE meat purse.** `storage.php?which=5` shows *"You have N meat in long-term storage"*.
   Withdraw it: POST `storage.php` with `pwd, amt=<n>, action=takemeat`.
   🚨 **IN RONIN, MEAT AND ITEMS SHARE ONE DAILY ALLOWANCE — 20 slots, and meat costs 1 slot per 1,000.**
   So **20,000 meat is not "the daily meat cap", it is the ENTIRE day's pulls**, and taking it leaves you unable
   to pull a single item. ✅ Measured on a fresh Softcore day: withdrawing **19,969 meat as the first action**
   made every later pull answer *"That action would exceed your item limit. I think you should only take 0"* and
   *"You may not take any more Meat or items out of storage today."* — which **cost that day's entire booze
   meter**, because in Ronin the mall delivers to storage too, so there was no other route to a bottle.
   ✅ **Order the day-open correctly: pull the ITEMS you need first (food, booze, restoratives), then take only
   the meat you actually need** — and read the remaining budget off the storage page, which states it in plain
   English (*"You may take 17 more items or 17,000 more Meat out of storage today."*). `api.php` has no pull field.
   ⚠️ Mall purchases silently spend the Hagnk's purse, so it drains without you noticing.
   Full rules: **`mechanics/ronin-softcore-rules.md`**.
2. **Autosell junk** via `sellstuff.php?justitems=0` (it lists each item's autosell price). Sell with a POST to
   **`sellstuff_ugly.php`**: `pwd, action=sell, mode=3, quantity=<n>, item<ID>=<ID>` (checkboxes are named
   `item<ID>`). **mode=1** = sell all, **mode=2** = all but one, **mode=3** = the `quantity` field. ✅ Verified:
   mode=3 quantity=2 sold exactly 2. Batch-sell many at once: repeat `item<ID>=<ID>` for each.
   ⚠️ **The `sellstuff.php` ROW PARSE MISALIGNS ID↔NAME** — the checkbox `value` and the `<b>name</b>` in the same
   `<tr>` don't reliably belong together (every item appeared twice with two different IDs). **Build an
   authoritative `{id: name}` map from the inventory pages first** (`inventory.php?which=1/2/3`, parse `table.item`
   `rel="id=<N>"` + `<b>`), decide what to sell by NAME there, then sell those exact IDs. Nearly sold class items otherwise.
   ✅ **SOLVED — the parse that actually works, and it gives you PRICES too.** The misalignment comes from
   scanning *forward across row boundaries*. `sellstuff.php?justitems=0` renders each item as a **checkbox `<td>`
   followed by a name/price `<td>`**, so **splitting on the checkbox tag** puts the id, the name, the quantity and
   the unit price in **one block**:
   ```js
   const rows = html.replace(/<script[\s\S]*?<\/script>/g,'')
     .split(/<input\s+type=checkbox\s+name=item/i).slice(1).map(c => ({
       id: +(c.match(/^(\d+)\s+value=(\d+)/)||[])[1],
       nm: ((c.match(/<b>([^<]+)<\/b>/)||[])[1]||'').trim(),
       q:  +(((c.match(/<\/a>\s*\((\d+)\)/)||[])[1])||1),   // absent ⇒ you own exactly 1
       pr: +((c.match(/<font size=1>\s*([\d,]+)\s*Meat/i)||[])[1]||'0').replace(/,/g,'')
     })).filter(r => r.id && r.nm);
   ```
   ✅ **Validate it in one line before trusting it:** every row should satisfy `id === value`, every row should
   have a non-zero price, and a few known items should match their wiki prices. Measured: **390 rows, `id===value`
   on all of them, 0 missing prices**, and spot-checks hit *suntan lotion 150 · canopic jar 87 · ketchup hound 120
   · PADL Phone 100* exactly. ⇒ **This replaces per-item wiki lookups entirely** — the sell page already knows
   every price you own.
   ✅ **`tools/engine/estate.js` does the whole raid:** `pullAll()` (every stack + Hagnk's meat) → `sellPlan(3, protectRe)`
   (keep 3, skip consumables and protected names) → `sellPlanRun(plan)`. ✅ Measured: 612 stacks pulled, 78 stacks sold
   for 25,194 meat, 0 adventures. ⭐ **A later `sellPlan(1, protectRe)` sweep (keep 1) is worth running when meat is short:**
   ✅ measured 204 stacks → **+50,680**, mostly dense meat stacks (1,000 each) and old potions; protect quest items,
   combat items, restoratives and booze by name.
   ✅ **Pull the whole estate in batches when Ronin ends:** `storage.php?action=pull` accepts **`whichitem1..10` /
   `howmany1..10` in one request** (✅ 657 stacks emptied in 66 requests). Read `api.php?what=storage` for the
   `{id: qty}` list first.
   ✅ **Then rank by `(qty − keep) × price`, and sell per-item with `mode=3&quantity=<surplus>`** — one POST each.
   `mode=1`/`mode=2` cannot express "keep exactly 3", and `mode=3`'s `quantity` applies to *every* checked item,
   so **one item per POST is the only way to keep a per-item reserve.**
   ✅ Measured end-to-end with the test-sale check above: predicted and gained matched **exactly** on both
   batches — **68,100 meat, 889 items, 98 stacks, 0 refusals, 0 adventures.**
   ⚠️ **Exclude your own supply lines from the plan by NAME before sorting** — a pure price sort will happily sell
   your in-combat heals, your MP restoratives (see § MP restore) and tonight's booze.

3. **Starter-package gems are worth a fortune.** The pork elf goodies sack (Toot Oriole / Letter from King Ralph)
   yields **porquoise (706) / hamethyst / baconstone — 500 meat autosell each**. Their only use is jewelrycrafting
   (a skill we don't have), so **selling them early is usually correct**.
4. 🚨 **AUDIT YOUR OWN JUNK DRAWER BEFORE YOU FARM ANYTHING — it beat a full day of farming .**
   ⭐ **After a previous ascension, the junk drawer is HAGNK'S, and it is enormous.** ✅ Measured the day after
   Ronin ended: a single pull-and-autosell pass over spare copies in storage raised **66,192 meat in minutes,
   for zero adventures** — against a character who had been rationing 611 meat. The big lines were
   Airship/castle drops that a prior run had farmed for months: *amulet of extreme plot significance* (205 ea),
   *glowing red eye* (165), *Penultimate Fantasy chest* (108), *super-spiky hair gel* (112), *titanium assault
   umbrella* / *Mohawk wig* / *ridiculously huge sword* (155), *magilaser blastercannon* (170), *energy drink IV*
   (211), *valuable trinket* (250).
   ✅ **Policy: keep 3 of each for future runs** (storage persists across ascensions, and several of these are
   quest shortcuts — the castle's amulet/wig/umbrella), **sell the rest.** Pull exactly the surplus, then sell
   exactly that count with `mode=3` so copies already in inventory survive.
   ✅ **Prices: read them straight off `sellstuff.php` (see the parse below) — not from the wiki**, which needs one
   request per item.
   ⚠️ **Do this BEFORE a day that needs meat, not after starving for a week.** The two days before this sale had
   lost fights purely for lack of MP restoratives.
   A long-running farm zone quietly buries you in drops. Months on the eXtreme Slope had left **166 gr8ps,
   140 t8r tots, 54 sk8boards and ~50 SPARE copies of each eXtreme outfit piece** — **41,195 meat, sold in
   minutes for ZERO adventures.** ✅ Method: build the authoritative `{id:name}` map from `inventory.php`,
   join it against the autosell prices on `sellstuff.php?justitems=0`, rank by `price × qty`, then sell with
   `sellstuff_ugly.php` (**mode=1** all · **mode=2** all-but-one, ideal for outfit pieces you must keep one of ·
   **mode=3** + `quantity`). **Verify with a 2-item test sale first** (2 gr8ps → 118 meat = 59 ea) to prove the
   ID↔price join before dumping a stack. Re-check every few days.
4. **Boss drops:** e.g. **dense meat stack (258)** ≈ 850 meat autosell each (it is NOT usable — don't try).

## Consumables & item reference

- ✅ **milk of magnesium (item 1650, ~100 meat in the mall)** — **"the next food item you eat gives +5 Adventures",
  once/day.** Use it immediately **before your BIGGEST food**. ⚠️ **It has NO visible effect** — the old **"Got Milk"
  effect is RETIRED**, so don't check the charpane for it and conclude the item failed (verified: burrito 16 → 21 adv).
  ⚠️ **Does not work with sushi** or Hobopolis food.
- ✅ **NPC shops sell bulk filler straight to inventory** (immune to the Ronin storage/pull trap):
  **General Store** (`shop.php?whichshop=generalstore`) — **fortune cookie row 645 (40 meat, 1 fullness)**,
  pickled egg 646, lukewarm tea 644. **Guild store** (`shop.php?whichshop=guildstore2`) — **magical mystery juice
  row 527 (100 meat, MP restore)**, MSG row 532.
- ⚠️ **FOOD HAS LEVEL REQUIREMENTS** — pick the best food whose level req you meet (`mechanics/pastamancer-food.md`).
  **stolen sushi (6293) needs Level 6.** Useful low-level options (verified on the wiki):
  **insanely spicy bean burrito (316)** = awesome, 3 fullness, **Level 4**, ~13 adv, **+27–32 Muscle** (→ +max HP,
  which a caster desperately needs); its **Mysticality** twin **insanely spicy enchanted bean burrito (319)** is
  **Level 5**; **gnocchetti di Nietzsche** = 6 fullness, ~24 adv, Level 6. Plain **orange (242, item id is 242 —
  NOT 332)** = crappy 1-fullness filler, ~1 adv — fine for topping the meter off.
- ⭐ **EAT (day open) — see `mechanics/eating-strategy.md`. Rank food by ADVENTURES PER FULLNESS, not by size.**
  ✅ **Measured, same character and same 15-fullness cap one day apart: 35 adventures from the "big item first"
  pattern vs 62 from the best adv-per-fullness combination** — the largest free daily gain found so far.
  **stolen sushi (6293) = 6 fullness / ~13 adv is only 2.2 adv/fullness**; several **1-fullness** items
  (*later tots*, *tomb aspic*, *hot honey ant* at 3–4 adv each) are **3.5**, and **herbal stuffing** (4 fullness,
  ~17.5 adv, Level 7) is **4.4**. ⚠️ "Eat the big item first, then 1-fullness fillers" is an **overshoot** rule,
  not an efficiency rule — once your combination sums to the cap exactly, order does not matter and only the
  ratio does. Target the cap exactly (full 15).
  ⚠️ In **Ronin** you can only pull 1 of each per day — so the pattern is **1 pulled big food + inventory filler**.
  ⚠️ Pastamancer pasta filling is still **unsolved** (dry noodles 304 + long-pork/lihc-eye/olive/bean all "no recipe");
  buy ready food instead.
- ⚠️ **DRINK CAP is DYNAMIC — read it from the charpane** (`Tipsiness: X / Y`, Y = cap): **14 default, 19 with
  Liver of Steel** (this-run-only skill; resets each ascension). 15+ (or 20+ with the skill) = falling-down drunk.
  Use a **look-ahead** check (`drunk + potency <= cap`), and know your sizes: ≈3 — vodka 238 · tequila 1004 ·
  whiskey 328 · boxed wine 1005 · accidental cider 2842 · swill 3831 · most basic cocktails;
  ≈2 — popskull 1774 · cooking sherry 2840; ≈1 — ice-cold Willer 81. Finish on the small ones.
- ⭐ **OPTIMAL DRINKING — see `mechanics/drinking-strategy.md`.** Two rules do most of the work:
  **(a) MIX EVERYTHING.** Anyone can mix "normal" cocktails (no Disco Bandit skill) once a **Queue Du Coq
  cocktailcrafting kit (General Store row 642, 1,000 meat, item 236)** is installed — and **mixing costs ZERO
  adventures** (the *"Shake! (1 Adventure)"* label applies only to fancy drinks). A raw bottle = **3 adv**;
  the same bottle + **soda water (row 650, 70 meat, item 1003)** = **5–6 adv**. ≈ **+12 adv/day, free**.
  POST `craft.php`: `mode=cocktail&action=craft&a=<id>&b=<id>&qty=<n>&pwd=`.
  **(b) SPEND YOUR ONE OVERDRINK.** You may cross the cap **exactly once** (once over, you *cannot drink again*),
  and booze adventures **bank overnight** — so after reaching 14, **drink one more, choosing your highest-adventure
  bottle**. Never do this before adventuring; it is a day-end move only.
- **DRINK (day end, after all adv spent):** **Fog Murderer (item 6682) = 6 drunkenness / 14–16 adv each** — the best
  no-skill bottle. ⚠️ **Do NOT hard-code a bottle count** (an old note here said "drink exactly 2 → drunk 12";
  that only ever fitted a 14 cap and it contradicts HARD RULE 1). **Read your cap, fill to exactly it, then take
  ONE overdrink** — the count of bottles falls out of the cap:
  **cap 14 → 2 × Fog Murderer + 2 × Imp Ale (470), then 1 overdrink (~45 adv).**
  **cap 19 → 3 × Fog Murderer + 1 × Imp Ale, then 1 overdrink (~60 adv).**
  ⚠️ **19 requires Liver of Steel, which is NOT permable and resets to 14 at every ascension** — assume 14 until
  `charsheet.php` proves otherwise. Whether this run has it lives in `CURRENT_ASCENSION.md`.
  **Buying:** the mall lists it at ~250–450 meat but usually **`(Limit 1 / day)` per store**, so buy **one from each
  of ~4–5 cheapest stores**. If the **Hidden Tavern** is unlocked this run it sells them without that limit:
  `shop.php?whichshop=hiddentavern&action=buyitem&whichrow=175`. Drink with
  `inv_booze.php?which=1&whichitem=6682&pwd=` (**not** `inv_use.php` — see `drinking-strategy.md`).
  (There is NO booze upgrade beyond this — Advanced Cocktailcrafting is Disco-Bandit-only; Pastamancer can't learn it.)
- ✅ **MP restore — ranked.** ⚠️ **Check for the dual HP+MP items first** (bottom two rows): a run that carries a
  stack of those needs no separate healing item and no MP ladder, which quietly removes the whole "MP economy"
  problem. Deep stacks of both turn up in a post-Ronin storage audit. ⚠️ Conflicting claims circulate about these; this is the
  reconciled version. **Both exist; neither is "gone".**
  | Item | MP | Where | Note |
  |---|---|---|---|
  | **magical mystery juice (518)** | ~25–28 | **guild store** `shop.php?whichshop=guildstore2` **row 527**, ~100 meat | Cheapest by far *when the guild sells it*. **Frequently absent from the MALL entirely** — a mall search can return zero listings while the guild still stocks it. Buy the day's supply here first. |
  | **Mountain Stream soda (357)** | ~37 | mall, tradeable | The fallback. **Price is volatile — observed anywhere from ~50 to ~294 each.** Always price-check before bulk-buying (see the commodity rule below). |
  | **tiny house (592)** | ~23 | drops / mall | Free when it drops, and **also clears Beaten Up**. |
| ⭐ **Monstar energy beverage (2389)** | **70–80** | drops / mall (~390) | ✅ The deepest single MP item; **out of combat only**. Estates and battlefield drops hoard them — **check inventory before buying anything else.** |
| ⭐ **phonics down (593)** | **46–50** | drops / mall | ✅ **Restores that much HP *and* MP from one item** — it is both halves of the recovery ladder at once, and it outclasses everything above it. |
| ⭐ **ancient Magi-Wipes (2616)** | **50–60** | drops / mall | ✅ **HP *and* MP.** ⚠️ It did **not** remove `Easily Embarrassed` — for a debuff use the antidote (588) below. |
- ⭐ **ALTERNATIVE rack, worked at a 19 cap (higher yield, but only if these are in stock — banks ~74 adv;
  rescale the bottle counts to your own cap):**
  ⚠️ Availability is the catch: recent sessions could not source Meade/corpse-on-the-beach and used the Fog
  Murderer rack above instead. Price-check both and take whichever is actually buyable.
  **Ye Olde Meade (6276) = 5 drunkenness / ~15 adventures** (✅ measured 16, Level 7), ~500–650 meat in the mall — the best filler found
  so far (3 adv per drunkenness). **3 × Meade (15) + 2 × bottle of popskull (1774, 2 each) = exactly 19.**
  Then spend the single overdrink on **corpse on the beach (3025) = 6 drunkenness / ~21 adventures**.
  ⚠️ Mall stores often hold only **1** of a bottle at the listed price — **iterate the cheapest few stores**
  rather than asking one store for qty 3 and assuming it worked (verify with `api.php?what=inventory`).
- **MP restore URLs:** all three use `inv_use.php?which=3&whichitem=<id>&pwd=` (592 tiny house · 357 soda ·
  518 magical mystery juice). Run them through one shared `topMP` ladder that checks **all** of them — see the
  restorative-ladder rule above.
- 🚨 **`scroll of drastic healing` is OUT-OF-COMBAT ONLY, and a fight loop that reaches for it STALLS.** ✅ Measured:
  a boss fight whose heal branch used the scroll got *"That can't be used in combat. (select an item)"* every round —
  **the round is consumed without acting**, HP froze, and the fight sat open for 11 rounds doing nothing until the
  loop hit its round cap. **In combat use `filthy poultice` (2369) / `gauze garter`; keep the scroll for between
  fights.** ✅ **Guard every combat item-use: if the response matches `/can't be used in combat/i`, stop using that
  item and fall back to an attack** — otherwise the loop repeats a refused action forever.
- **HP:** **scroll of drastic healing (595)** = full HP (does NOT clear Beaten Up); **Lasagna Bandages (3009)** heals
  ~16 HP/cast out of combat. Campground rest (`campground.php?action=rest`) clears Beaten Up (~+10 MP/adv — poor MP source).
- **Combat item:** **photoprotoneutron torpedo (630)** — MP-free reliable damage; boss insurance & stuck-fight finisher.
- **Antidote:** ✅ **soft green echo eyedrop antidote (588) removes ANY one effect, not just poison** (*"Wow! This thing
  will cure anything!"* — measured clearing `Easily Embarrassed`, effect id 433, before a boss; an ancient Magi-Wipe had
  just failed to). Use `whicheffect=<effects[key][4]>`. It cures poison via `uneffect.php?using=true&whichitem=588&whicheffect=<id>&pwd=`.
  ⚠️ **The effect id differs per poison level:** *Hardly Poisoned at All* **8** · *A Little Bit Poisoned* **282** ·
  *Somewhat Poisoned* **283** · *Really Quite Poisoned* **284** · *Majorly Poisoned* **264**. Read it from
  `api.php?what=status` → `effects[<key>][4]`; a blank or wrong id answers *"You have to pick an effect."*
  🚨 **Poison is a large, silent stat drain** (*Somewhat Poisoned* = all attributes −50% −7) — check `effects` before
  any boss (see the debuff precondition below). Some foods apply it (`eating-strategy.md`).
- **Free buffs:** the buffbot **"Buffy" (#1889009)** casts e.g. **Fat Leon's Phat Loot Lyric (+20% item)** — just kmail
  the buff name (`sendmessage.php` POST towho=1889009, message="Fat Leon's Phat Loot Lyric", sendmeat=1); auto-casts in seconds.
  ✅ **It also casts the defensive shells: `Ghostly Shell` and `Astral Shell` — measured at 455 adventures each**,
  free, one kmail per buff name. That is effectively a permanent damage-reduction layer for a whole day's
  questing. ⭐ **Ask for them before any champion/boss fight** (the NS tower's crowd champions, war bosses), and
  re-request whenever the charpane no longer lists them. ⚠️ They add damage reduction, **not max HP** — measured:
  max HP was unchanged at 375 with both up.

## 🐾 Familiars — check the terrarium every run (mechanics: `mechanics/familiars.md`)

🚨 **Familiars survive ascension, so a new run inherits every one ever hatched — and an unequipped familiar is
silently wasted.** **Add "which familiar is out?" to day one of every run**, and
re-ask it whenever the day's job changes (meat farm → leprechaun, drops → fairy, stat grind → volleyball).

- **Read state from `api.php?what=status`:** ✅ `familiar` = the active familiar's id (**`"0"` means none**),
  `familiarexp`, `famlevel`, `familiarpic`.
- **Terrarium page:** `familiar.php`. Each row reads `<Name>, the N-pound <Type> (X exp, Y kills) [favorite] [take
  with you]` — ⚠️ *kills* is lifetime, *exp* is what drives weight; they are different numbers.
- ✅ **Take a familiar along:** `familiar.php?action=newfam&newfam=<familiar id>&pwd=<hash>` (the id is the
  familiar-type number, e.g. Mosquito = 1 — scrape it from the `[take with you]` link, don't guess).
  Favorite toggle: `familiar.php?group=1&action=fave&famid=<id>&pwd=<hash>`.
- **Familiar equipment:** the terrarium page's form posts `familiar.php` with `action`, `whichfam`, `whichitem`
  (`famequip`) — ⚑ not yet exercised; verify the exact `action` value on first use.
- ⚑ **Putting the familiar away** isn't shown while none is out; confirm the link (likely `newfam=0` or a
  "put back" action) the first time you need it, and record it here.
- ⚠️ **Hatchlings hide in storage.** Match storage/inventory names against the wiki's *Category:Familiar
  Hatchlings* list (≈335 names) — or check an item's `desc_item.php` text — before assuming the account has
  nothing new to hatch. Hatching is permanent and one-per-type, so confirm what the familiar does first.
- ⚠️ **Mid-choice and mid-fight, familiar swaps are blocked** like any other gear change — do it at a clean state.

## Common URL patterns

- Adventure a zone: `adventure.php?snarfblat=<id>`. ⚠️ **Stat-gate warnings: the GET param `&ignorewarning=1`
  does NOT work** (Verified in-game — 12 fetches all bounced, no turns used). ✅ **The bypass is the "brave or
  foolish" POST:** `adventure.php` with `action=ignorewarning&whichzone=<id>` — add `nozonewarnings=1` once to
  disable all future zone warnings for the account (plain snarfblat GETs work after that).
- Combat action: `fight.php?action=skill&whichskill=<id>&pwd=` · `action=attack` · `action=useitem&whichitem=<id>`.
- Cast skill (out of combat): `runskillz.php?action=Skillz&whichskill=<id>&ajax=1&quantity=<n>&pwd=`.
- Eat / drink / use: `inv_eat.php?whichitem=<id>&pwd=` · `inv_booze.php?which=1&whichitem=<id>&pwd=` · `inv_use.php?which=3&whichitem=<id>&pwd=`.
- Choice: `choice.php?whichchoice=<id>&option=<n>&pwd=`. ⚠️ Resolve any leftover forced-choice at session start,
  before doing anything else (they silently bounce every navigation).
  🚨 **AN OPEN CHOICE BLOCKS EVERY OTHER ACTION, SILENTLY — INCLUDING EQUIPPING AND PULLING.** This is not just
  a session-start chore: it bites *mid-quest*, at exactly the moment you discover a choice needs an item you
  are not wearing. ✅ **Measured failure:** standing in a castle choice whose best option required an off-hand
  item, a `storage.php` pull reported **0 pulled**, `inv_equip.php` left the old off-hand on, and
  `place.php` returned an **empty page** — all with HTTP 200 and no error, while the choice itself still
  answered normally. The obvious reading ("the pull is broken") is wrong.
  ✅ **Rule: you cannot change gear or acquire items while a choice is open.** If a choice needs equipment you
  don't have on, take the cheapest exit, gear up **outside** the choice, and come back. Better: **equip for a
  zone's known gates BEFORE you enter it.**
- Equip: `inv_equip.php?which=2&action=equip&whichitem=<id>&pwd=` (unequip a slot first if all accessory slots are full:
  `...&action=unequip&type=acc2&pwd=`).
  🚨 **AN ACCESSORY EQUIP WITHOUT `&slot=N` SILENTLY FAILS ONCE ALL THREE ACCESSORY SLOTS ARE FULL.** The
  response is a normal 200 reading **"You may only equip N accessories at a time"** — no error, no redirect —
  and a later `charsheet.php` check is the only way to notice. ✅ **Measured:** a `+7% item drops` accessory
  reported success and was still not worn for the whole following 14-fight burst, so the bonus never applied.
  ✅ **Fix: always pass an explicit slot** — `inv_equip.php?which=2&action=equip&whichitem=<id>&slot=2&pwd=` —
  and **read the `Item unequipped: …` line** to learn what you displaced.
  ⚠️ **Count your accessories before assuming a slot is free:** several things that *sound* like other slots are
  accessories (e.g. **boots and belts**), so a loadout can look like it has room when all three are taken.
  ⭐ Equipping belongs to the same family as the pwd-less write and the wrong-verb consume: **it reports success
  and does nothing.** Verify from `charsheet.php`'s Equipment block (as § "Quest gear is a loan" already requires).

## Item endpoints — pick the right verb or the call silently no-ops

Each consumption type has its OWN endpoint. Using the wrong one usually returns a **normal 200 with the standard
`updateInv(...)`/charpane boilerplate and no error at all**, so the script "succeeds" while nothing happens.
Always confirm with a before/after diff (inventory count, `adventures`, `full`/`drunk`), never with HTTP status.

| Action | Endpoint |
|---|---|
| Use an item | `inv_use.php?which=3&whichitem=<id>&pwd=<hash>&ajax=1` |
| **Eat** | `inv_eat.php?which=1&whichitem=<id>&pwd=<hash>&ajax=1` |
| **Drink** | **`inv_booze.php`**?which=1&whichitem=<id>&pwd=<hash>&ajax=1 — ⚠️ `inv_use.php` does NOT drink |
| **Use N of one item at once** | **`multiuse.php?whichitem=<id>&action=useitem&quantity=<N>&pwd=<hash>`** |
| Equip | `inv_equip.php?which=2&action=equip&whichitem=<id>&pwd=<hash>&ajax=1` |
| **Autosell** | **`sellstuff_ugly.php`** POST: `action=sell`, `mode=3`, `quantity=N`, **`item<id>=<id>`** — ⚠️ posting to `sellstuff.php` does nothing |
| **Hatch a familiar** | **`inv_familiar.php`**?pwd=<hash>&which=3&whichitem=<id> — ⚠️ `inv_use.php` on a hatchling answers *"This item is not implemented yet. Try again later."* |

🐛 **`multiuse.php` is the one people forget.** Some recipes are defined by **how many you use at once**
(bubblin' crude: 9 → oil lamp, 12 → jar of oil, …). `inv_use.php` **ignores `quantity`/`numitems` and uses the
whole stack**, so with 50 crude you get *"That much oil doesn't congeal into anything good"* forever, with
nothing consumed. If an item's wiki page has a **"When Used — Using N:"** list, reach for `multiuse.php`.

⚠️ **Off-hand collisions.** Equipping a new off-hand silently unequips whatever was there. That is sometimes the
*point* (the oil lamp displacing the Necrotelicomnicon is how A-boo Peak becomes winnable) and sometimes a
regression (it also cost ~40 max MP when oil slacks replaced bullet-proof corduroys). **Read the
`Item unequipped: …` line in the response** and decide deliberately.

## 🗺️ A quest's zones may hang off the QUEST page, not the map

Don't conclude a quest's areas are missing because the region map doesn't list them. The Deep Fat Friars'
three groves are **not on `woods.php` at all** — they are linked only from **`friars.php`**. Before farming or
declaring a zone unavailable, **fetch the quest's own hub page and scrape its `adventure.php?snarfblat=` links**:

```js
const links = [...(await G('/friars.php')).matchAll(/adventure\.php\?snarfblat=(\d+)/g)].map(m=>m[1]);
```

## 🚨 `api.php?what=inventory` IS CACHED — bust it, or your farm loop will never see the drop

The status endpoint is fine (the helper already varies `for=`), but **any loop that polls inventory with a
constant URL gets a stale answer**. Symptom: you farm a zone, the drops are landing, and the loop reports
`got: 0` forever and grinds past its own stop condition.

❌ `const have = async () => JSON.parse(await G('/api.php?what=inventory&for=q'))[id]` — constant URL, cached.
✅ **Always append a unique token:**
```js
window.invQty = async (id) =>
  +(JSON.parse(await G('/api.php?what=inventory&for=q'+Date.now()+Math.random()))[id] || 0);
```
Measured cost: a 7-turn Goatlet run that reported zero goat cheese while cheese was dropping (the very next
manual fight showed *"goat cheese (1 of 3 found.)"*).

## 🔢 VERIFY AN ITEM ID BEFORE YOU TRUST IT — a wrong ID reads as "I already have this"

A stale/guessed item id in a doc is worse than no id: a lookup of the wrong id returned **8**, reading as
"8 asbestos ore already held" — the quest step then refused the turn-in. **Asbestos ore is 364**, not 747.
(The same guess had also mislabelled 363/364 as miner's gear — they are *linoleum ore* and *asbestos ore*.)

✅ **Confirm from the wiki in one Bash call before relying on an id:**
```bash
curl -s -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" \
  "https://wiki.kingdomofloathing.com/Asbestos_ore" \
| python3 -c "import sys,re; h=sys.stdin.read(); m=re.search(r'itemid[^0-9]{0,20}(\d+)',h,re.I); print(m.group(1))"
```
✅ **Prefer name-matching over id-matching when reading YOUR OWN inventory** (ids drift between notes), but
**prefer ids when checking quantities via `api.php`** (names there are absent). When a doc records an id,
record the **name beside it** so a future run can re-verify cheaply.

## 📝 DON'T OVERWRITE A CORRECT NOTE WITH A TEMPORARY OBSERVATION

✅ **Verified failure mode:** `mechanics/` correctly recorded the Icy Peak link as **`cloudypeak2`**, warning
that the pre-gear name `cloudypeak` *silently no-ops*. Mid-quest the map still showed `cloudypeak` (the gear step
was unfinished), the doc was "corrected" to match — and once the gear step completed, the map reverted to
`cloudypeak2` and the edit was simply wrong. Durable knowledge had been replaced by a snapshot of transient state.

✅ **Before editing an existing note, ask: is what I just saw a permanent fact, or this run's current state?**
State belongs in `CURRENT_ASCENSION.md`. If a doc and your observation disagree, **add the condition** ("before
the gear step it appears as X; after, as Y") rather than replacing the entry.
✅ **Scrape identifiers from the page instead of hard-coding them** — it sidesteps the whole class of error:
```js
const link = [...pl.matchAll(/place\.php\?whichplace=\w+&action=(\w+)/g)]
  .map(m=>m[1]).find(a => /peak/i.test(a));
```

## 📉 WIN RATE IS THE WRONG EFFICIENCY METRIC WHEN HEALING COSTS ADVENTURES

A class that heals with a **turn** (Seal Clubber's `Hibernate`) pays for damage taken in the same currency as
progress. **75 fights, 0 losses** in the Ninja Snowmen looked excellent and was mediocre: **22 of the day's
adventures went on healing** (≈30% overhead), for Muscle 107 → 110.

✅ **Measure `progress per TOTAL adventure, including heals`**, not win rate:
```js
// track hib/cocoon counts alongside wins, and report both
{ win: 75, lose: 0, hib: 22, muscleGain: 3 }   // -> ~97 turns for +3 Muscle
```
⇒ **Prefer a zone you win in 1–2 rounds while taking little damage over a higher-ML zone you also always win
but that costs a heal every 3rd fight.** Compare candidate zones on **HP lost per win**, not just win rate.

## 🚫 NEVER ENTER A BOSS OR CHAMPION FIGHT WITH A STAT DEBUFF UP — CHECK `effects` IN THE PREP STEP

🚨 **A debuff silently halves the character you thought you were bringing.** ✅ Measured twice in one run, both
times unnoticed until afterwards: **`Apathy`** (picked up in the Daily Dungeon) took **Muscle 253 → 197 and max HP
384 → 300**, and on the second occasion the same character walked into a champion fight in that state and was
one-shot. The status line looked normal; nothing in the fight said "you are debuffed".

✅ **Make it a precondition, not a memory exercise** — the prep step already reads `api.php?what=status`, so have
it refuse the fight:
```js
const bad = Object.values(st.effects||{}).filter(e => /Apathy|Beaten Up|Sunburned|Really Quite Poisoned|Tetanus/i.test(e[0]));
if (bad.length) return 'DEBUFFED: ' + bad.map(e => e[0]+' ('+e[1]+')').join(', ');   // wait it out or cure it
```
⚠️ **Most stat debuffs simply expire** (Apathy ran 8–10 turns) — spend those turns on ordinary fights and come
back, rather than "trying once more while it wears off". ⭐ And when a stat reading surprises you, **read
`effects` before blaming gear** — a debuff and a bad accessory swap look identical in the numbers.

## ⚔️ LOOK UP A BOSS'S STATS BEFORE YOU FIGHT IT — it costs ~90 seconds and decides the fight

Two bosses in one day made the case by themselves:

| | Researched first? | Result |
|---|---|---|
| Clownlord Beelzebozo | ✅ (HP 40, Att 27) | **Won in 1 round** — the lookup showed the fight was free |
| Bonerdagon | ❌ (assumed ~180 HP) | **Lost in 3 rounds** — actually 120 HP, but deals **spooky** damage whose once-daily counter had already been spent |

✅ **Fetch it in one Bash call** (the wiki 403s WebFetch but not a browser UA):
```bash
curl -s -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" \
  "https://wiki.kingdomofloathing.com/<Monster_Name>" \
| python3 -c "import sys,re; h=re.sub(r'<script.*?</script>','',sys.stdin.read(),flags=re.S); \
t=re.sub(r'<[^>]+>','|',h); i=t.find('Hit Points'); print(re.sub(r'\|+',' | ',t[i:i+240]))"
```
**Read three things: HP (how many swings you need), damage-per-round + Initiative (how many you get), and
ELEMENT (which resistance counters it).** Then decide whether to fight *today* or to come back with the
counter up. A boss you cannot yet beat is not a fight to retry — it is a shopping list.

⚠️ Prefer `curl` over opening a browser tab for the wiki: same content, far cheaper, and it does not disturb
the game tab's session.

## 🧪 A BOSS YOU CAN'T OUT-STAT IS A SHOPPING TRIP — STACK MALL STAT POTIONS

Cheap mall potions with **different effect names stack**, and at high level their bonuses are in the hundreds,
not single digits. ✅ Measured on a Level 14 Muscle class (base Muscle 182), one of each, applied in order:

| Potion (item id) | ~mall | Effect | Muscle after |
|---|---|---|---|
| — | | (start) | 238 |
| Ben-Gal™ Balm (2595) | 100 | Go Get 'Em, Tiger! (3 turns) | 265 |
| Ferrigno's Elixir of Power (418) | 950 | Incredibly Hulking | 625 |
| blood of the Wereseal (687) | 500 | Temporary Lycanthropy (moon-dependent) | 715 |
| philter of phorce (421) | 400 | Phorcefullness | 896 |
| potion of temporary gr8ness (426) | 100 | Gr8ness | 1,075 |
| tomato juice of powerful power (420) | 100 | Tomato Power | 1,165 |

Max HP rose with it (**399 → ~1,820**). About **2,150 meat for the set**, lasting 3–15 turns. The **Moxie** set works
the same way: **Connery's Elixir of Audacity (1038)**, **serum of sarcasm (419)** and **pressurized potion of
pulchritude (3563)** took Moxie **313 → 1,045**.
⭐ **For a Mysticality or Moxie class the same set is a MAX-HP potion** (max HP follows Muscle). ✅ A Level 9
Sauceror went **Muscle 51 → 307, max HP 57 → 313**; the Bonerdagon (which had one-shot it at 45 HP) then died in
2 rounds without landing a hit, and the three yetis plus Groar fell inside the same potion window.
💰 **Per meat, the two 100-meat potions are the best value** (✅ Level 12 Sauceror: gr8ness +95 max HP, tomato juice
+47), Ferrigno's is the biggest single jump (+190 for 950), and Ben-Gal / Wereseal / philter add little for their
price. For a long grind, refresh only the cheap ones plus Ferrigno's.
⚠️ **The 100-meat tomato juice / Gr8ness listings sit in one store with a per-day limit** — after the first buys
`mallBuy` returns 0 at a 150 cap while the listing still shows 100. The next listings were ~322 (tomato) and
~1,170 (Gr8ness). ✅ The store page itself says **`Limit 1 / day`** — buy those one at a time (`want=1`).
✅ A melee character at ML 130+ burned ~25 Ferrigno's + tomato juice in two days.
💰 **Selling in the mall needs your own store: `managestore.php` → *Buy a Store* costs 50,000 meat** (one-time).
⚠️ **`t8r tots` (359, the eXtreme Slope drop, ~116) is NOT `later tots` (12234, the 3.5-adv snack, ~7,500+)** — check
item ids before valuing a stack.
🐛 **`burst`'s stopFn runs BEFORE its heal step**, so a stop rule that reads max HP sees a lapsed potion and stops
the loop before the heal can re-use one. Call `await heal()` inside the stopFn, then test max HP.
⇒ **Before a stat-gated boss or contest, buy the set and fight inside its duration**, ideally at once, because
fights cost no turns but recovery and walking around do. Try this before grinding levels or retrying a lost fight.

## 🧙 CHECK A SKILL'S **TYPE AND COST** BEFORE BUILDING A LOOP AROUND IT

Two bugs in one day came from assuming what a skill was:

1. **A PASSIVE skill cannot be cast.** `runskillz.php` on one silently returns the skills page and spends no
   MP — no error, no effect. A loop "casting" a passive every iteration looks like it is working and is doing
   nothing. (Most Seal Clubber "of the [animal]" skills are passive; a caster's intuition does not transfer.)
2. **A wrong MP cost silently disables your healing.** A heal step written as
   `if (mp >= 12) cocoon(); else hibernate();` looks safe — but **Cannelloni Cocoon costs 20 MP, not 12**, so
   at 12–19 MP it attempted the cocoon, failed, and *skipped the fallback*, leaving the character unhealed.

✅ **One call answers both, for any skill:**
```js
const d = (await G('/desc_skill.php?whichskill='+id+'&self=true')).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
d.match(/Type:\s*(\w+)\s+MP Cost:\s*(\S+)/);   // -> ["...", "Passive"|"Noncombat"|"Combat", "N/A"|"20"|...]
```
✅ **Make every heal step verify it actually healed**, so a wrong constant fails loudly instead of quietly:
```js
await heal(); s = await ST(tag);
if (+s.hp / +s.maxhp < 0.5) { abort('HEAL FAILED hp '+s.hp+' mp '+s.mp); }
```

## 🎲 CHOICE BUTTON ORDER IS RANDOMIZED — match on the LABEL, never on the option number

Verified live and stated outright by the wiki for the class Nemesis riddle (choice 1049): **the option numbers
are shuffled on every page load.** The same answer was `option=2` on one fetch and `option=3` on the next.
Any note of the form "choice 1049 → option 1" is therefore wrong roughly (n−1)/n of the time.

✅ **Scrape label→option in the SAME response you are about to answer, then pick by text:**
```js
const blocks = p.split(/<form/).slice(1).map(b => ({
  opt:   (b.match(/name=["']?option["']? value=["']?(\d+)/)||[])[1],
  label: (b.match(/type=["']?submit["']?[^>]*value=(["'])(.*?)\1/i)||[])[2]   // matched-quote backreference
})).filter(x => x.opt && x.label);
const pick = blocks.find(b => /Boredom/i.test(b.label));   // decide by MEANING
```
🐛 **Labels contain apostrophes, so the quote must be matched, not a character class.** The older pattern
`value=["']([^"']+)["']` stops at the first quote of *either* kind, so `value="Let's roll"` and
`value="Let's don't"` both parse as **`Let`** — two identical labels, and a rule looking for "Let's roll"
finds nothing and halts (or worse, a loose rule picks the wrong one). ✅ Measured on the Hidden Bowling
Alley's choice 788. Use the backreference form above: `value=(["'])(.*?)\1`.
🚨 **A RENDERED OPTION IS NOT AN AVAILABLE OPTION — AND A SILENTLY-REFUSED PICK LEAVES THE CHOICE OPEN.**
Some menus display every option unconditionally and simply **do nothing** when you pick one whose requirement
you don't meet. The choice then stays unanswered, and because **an unanswered choice is re-served by every later
`adventure.php` at no turn cost**, the symptom is "this noncombat keeps firing" rather than "my pick failed".
✅ Measured: the Hidden Apartment's elevator renders `Go to the Thrice-Cursed Penthouse` while you are only
Twice-Cursed; 21 loop iterations produced 8 adventures of fighting and zero progress.
✅ **Two defences:** (a) **verify the requirement from game state** (the charpane effect, an inventory count)
rather than from the presence of the label; (b) **after answering, confirm the choice actually cleared** —
`if (getChoice(await G('/choice.php'))) abort('pick was refused')`.
🐛 **KEY EVERY CHOICE RULE BY CHOICE NUMBER, not by label alone.** A rule written as `o.find(x => /^Open it/i.test(x.label))`
for *Never Gonna Make You Up* (881, whose only option is `Open it`) also matches **`Open it and see what's inside`** on a
*different* choice in the same zone (105, *Having a Medicine Ball*) — and it **did**: the loop answered that
unresearched noncombat with "Open it and see what's inside", which chained into a third menu (107). ✅ Measured in the
Haunted Bathroom; the "choice did not clear" check is what stopped it there. The same zone's 105 also offers
*Say "Guy made of bees."*, which every fifth time summons a **99,999-HP** monster — a loose label rule is one bad match
away from a guaranteed loss. Shape rules as `if (ch === '881') pick = …` and let every unlisted choice number stop the
loop for inspection.
🐛 **A SHOP-LIKE CHOICE RE-SERVES ITSELF AFTER A PURCHASE.** Menus that sell something (*Buy a tree for 100 Meat*,
*Sell him a bar skin*) stay open after the buy so you can buy again, and a chained auto-answer that re-reads the
same choice number picks the purchase again every pass.
✅ **Rules for any "buy" label: answer it once, then pick the exit label (`Take your leave`) — and never let a
chain answer the same choice number twice in a row.**
⚠️ Record answers in `mechanics/` as **label text**, never as an option index.
⚠️ A single-option choice (`blocks.length === 1`) is just a "continue" button — safe to auto-answer. Some intros
are **several screens under the same choice number**, so a "same choice twice in a row" guard must exempt
single-option screens. **Stop and
inspect anything with 2+ options** you don't have a recorded answer for; blind `opts[0]` is how you fail a
puzzle you could have looked up in 90 seconds.

## 🔢 ROW PARSING — split into row blocks FIRST, then read id and name from the same block

🎯 **Never pair an identifier with a name found by scanning FORWARD across a row boundary.** The pattern
`id …[\s\S]{0,400}?<b>(name)</b>` pairs each id with the **NEXT** row's name (the id sits at the end of the
preceding block), producing a plausible-looking but entirely wrong table — with no error to warn you.
Bites on **inventory, the equipped-slot list, and `shop.php` rows** alike; on a shop it buys the wrong item.
(Same rule as the choice-button fix above: split on the delimiter, then match within the block.)

```js
// inventory.php?which=N and storage.php?which=N share one row shape
const invList = async (which) => (await G('/inventory.php?which='+which))
  .replace(/<script[\s\S]*?<\/script>/g,'')
  .split(/<table class='item'/).slice(1).map(c => ({
    id: +(c.match(/id="ic(\d+)"/)||[])[1],
    nm: ((c.match(/<b[^>]*>([^<]+)<\/b>/)||[])[1]||'').replace(/&nbsp;/g,' ').trim(),
    q:  +((c.match(/rel="[^"]*&n=(\d+)/)||[])[1]||1)          // quantity lives in the rel attribute
  })).filter(x => x.id);

// shop.php — find by NAME, then use .row
const rows = sh.replace(/<script[\s\S]*?<\/script>/g,'').split(/<tr[^>]*rel=|<tr>/i)
  .filter(b => /whichrow=/.test(b))
  .map(b => ({ row:(b.match(/whichrow=(\d+)/)||[])[1],
               name:((b.match(/<b>([^<]+)<\/b>/)||[])[1]||'').trim() }))
  .filter(x => x.row && x.name);
```

Inventory tabs: **1 = food/booze/potions · 2 = equipment · 3 = misc/quest.**
⚠️ The FIRST `whichitem=` on a page is inside a `<script>` — strip `<script>` blocks before parsing.
⚠️ **Equipped items do not appear in the inventory list** — read the worn set from `charsheet.php` instead.

## 📖 READ YOUR OWN `mechanics/` FILE BEFORE FARMING A QUEST — you have probably already solved it

✅ **Measured cost of not doing this: 22 turns.** `mechanics/friars-blessings.md` already contained the exact
zone→item mapping from a previous run. Farming from memory instead put the mapping backwards, and the Dark Elbow
was ground for an item it does not drop (while it handed over the *eldritch butterknife* the whole time). With the
documented mapping, the other two items took **6 turns combined**.

✅ **Before spending a single turn on a named quest, `grep mechanics/ -l` for it and read the file.** These docs
exist precisely so that a later run doesn't re-pay a cost already paid. Treat "I think I remember how this
works" as a prompt to open the file, not a substitute for it.

✅ **Belt-and-braces for multi-item quests:** even with the mapping in hand, make the loop's stop-condition the
set of **ALL still-missing items**, so a wrong mapping costs one turn instead of twenty:

```js
const got = async () => { const n = await invNames(); return targets.filter(t => n[t.toLowerCase()]); };
// stop as soon as got().length > 0 — and LOG which zone actually produced which item
```

## 🚨 Don't infer "locked" from a map's alt-text — try the zone

`place.php` map images carry alt-text like `The Smut Orc Logging Camp (1)` / `Oil Peak with Flame (1)`. The
trailing **`(N)` is NOT an unlock flag**, and its *absence* does not mean the zone is closed. A castle top
floor rendered as plain `Castle in the Clouds (Top Floor)` — no `(1)` — while being fully adventureable, and
believing the punctuation cost **~24 turns** grinding the floor below for an unlock noncombat that had already
fired days earlier.

✅ **Alt-text IS reliable for *completion* state** when the label itself changes (`Twin Peak` →
`Twin Peak with Flame`) — that's a different string, not a suffix.
🚨 **The inverse bites too: a room drawn on a map with a `(1)` title can be LOCKED.** ✅ Verified on Spookyraven
Manor's first floor: the map titled *The Haunted Billiards Room (1)*, *Kitchen (1)*, *Library (1)*, *Conservatory
(1)*, yet only the Pantry's `snarfblat=` link was on the page — and 388 and 391 both answered *"You shouldn't be
here."* **for free**. A loop pointed at them spins without spending turns, and a **once-per-day buff taken for
that zone is simply lost**. ✅ **The signal is the link, not the picture:** scrape `adventure.php?snarfblat=` from
the place page, and treat a room with an image but no link as closed. The locked rooms on that map link to
**`place.php?whichplace=manor1&action=manor1lock_<room>`** instead — the game spells out the word "lock".
⚠️ **A zone bouncing *"You shouldn't be here."* is a definitive LOCKED signal — stop on the first one**, don't wait
for the generic three-free-encounters guard, and **don't take a duration buff for a zone until its link is live.**
(Recoverable this time only because the free bounces consumed none of the buff's 20 adventures.)
✅ **To test whether a zone is open, adventure into it** — but do it inside a wrapper that **handles a fight**,
because an open zone answers with a monster and abandoning it leaves a stuck fight (see the
"never run an unlocked-yet test on a page that might be a fight" rule above). Budget the one turn; it is far
cheaper than grinding a phantom gate.

⚠️ **Corollary for "N turns until X" wiki notes:** counters like *"occurs on the 11th adventure in this zone"*
count **cumulative turns for the character**, not turns this session. If you have ever adventured there before,
the noncombat may already be spent — check whether the thing it unlocks is open before farming for it.

## ⚠️ Quest gear is a loan — swap back the moment the step is done

Items bought or equipped for a single gated step (a **Mohawk wig** for one Giant-castle noncombat, a tuning
book for one boss) are usually **worse than your real gear in every other respect**. Leaving one on is
invisible: no warning, no message, just a quietly lower max HP/MP or the wrong damage element. One such wig
carried ~40 max HP out of a championship fight and turned a 2-round win into three losses.
✅ **After any one-shot step, re-equip and then read `charsheet.php`'s Equipment block to confirm** — and
before any boss/champion, verify max HP/MP match what you expect.

🚨 **The exception: OUTFITS. "Swap back the moment the step is done" means AFTER the step, never during it.**
An outfit's set bonus and — critically — any **disguise** it provides need **every piece worn at once**, and
several outfit pieces are worse than your normal gear, which makes swapping one back very tempting. It breaks
the disguise **silently**, and the failure surfaces later as a zone or boss refusing you. **Wear the complete
set until its purpose is served, then re-derive the whole loadout slot by slot** (you lose the set bonus too,
so it is not a piece-for-piece comparison). Full rule: `mechanics/equipment-strategy.md` § "Outfits are
all-or-nothing".

## 💸 Check the unit price before bulk-buying a commodity

Mall prices on common restoratives swing hard. A routine "buy 20 Mountain Stream sodas" ran at **~248 meat each
instead of the usual ~50** and took a 6,000-meat balance down to **17** in one call, with no warning — `buyMany`
happily spends whatever the cheapest listing costs.
✅ **Scrape the first few `searchprice=` values and eyeball them before committing to a quantity**, and size the
order against your balance:

```js
const rows=[...s.matchAll(/searchitem=357&searchprice=(\d+)/g)].map(m=>+m[1]).slice(0,3);  // sanity-check first
```

⚠️ Do this especially **before** a day whose plan needs meat for something else (endgame potions, a boss's
consumables, the evening's booze). Restoratives are the easiest thing to over-buy because they always feel
necessary.

⭐ **Rank MP restoratives by MEAT PER MP, and re-rank every session — the order flips.** ✅ Measured inside a
single session: **Mountain Stream soda (357)** was **250 meat** at day-open (~6.8 meat/MP) and **424** an hour
later once the cheap listings were bought out (~11.5), which promoted **tiny house (592) at 214 for ~23 MP**
(~9.3) to the best buy — *and* a tiny house **also clears Beaten Up**, which a soda does not.
⚠️ **The same item can be the right buy and the wrong buy on consecutive days**, so a note saying "soda is the
cheap one" is a note that will mislead you. Price all of them, divide by the MP they restore, and buy the
winner. A separate calculation decides whether to buy **Beaten Up removal** at all: a tiny house saves the
1 adventure a `Hibernate`/rest would cost, so it is worth its price only when your **meat-per-turn is higher
than the house's price** (at a ~110 meat/turn farm, a 214-meat house costs two turns of meat to save one turn —
buy it for the MP, not for the convenience).

## ⭐ Endgame meat farm: the Giant castle Ground Floor

At L16 with a working nuke, **`adventure.php?snarfblat=323`** yields a measured **~105–120 meat per turn**
(80–180 per fight, 4 giant types, ~150 HP each, no elemental alignment) at **0 losses over 86 fights**. It also
re-drops the **electric boning knife** (choice 1026 → "Investigate the noisy drawer") that the Wall of Bones
needs. ✅ **Re-measured: ~150 meat/turn, 0 losses over ~120 fights** (Level 14 Moxie class, dance combo).
⚠️ **Its noncombats need exit rules or a loop stalls:** 1026 without the drawer → `Leave through a vent`; **672 / 673 /
674** → `Go out the Way You Came In` / `Get out of this Junk` / `Seek the Egress Anon`. Match `/Egress|Get out|Leave|Way You Came/`. That makes it the default "I need several thousand meat before a boss" zone once the castle is open.

## 🚨 Ask the QUEST LOG whether you already have the quest item

Before grinding for any quest objective, fetch **`questlog.php?which=1`**. It states possession in plain English
(*"You found the wand of Nagamar. Take it back to the Tower…"*) and is authoritative.

🐛 **Do not decide possession by text-scraping one inventory tab.** Items land in different tabs —
`which=1` consumables · `which=2` **equipment** · `which=3` misc/quest — and a weapon-shaped quest item scanned
for in `which=3` reads as absent while you are carrying it. **~44 adventures were burned farming for an item
already held**, while the quest log had been saying so the whole time.

✅ **Rules of thumb:**
- **Quest state → quest log.** **Counts of a known item → `api.php?what=inventory` keyed by numeric id.**
  Only fall back to scraping `inventory.php` HTML when you don't yet know the id, and then **search every tab**.
- **After any quest step completes, re-read the quest log before deciding what to do next** — the objective may
  already have moved on.
- ⚠️ **A side quest's reward already in your gear means the quest is done.** Before spending turns on an "open"
  side quest, look up its reward and check you don't already own it; prefer the quest log over a hand-kept status line.
- The same applies to "is this zone/step done?": prefer the quest log or a place page's own text over inference.

## 🥊 `inFight()` can false-negative — test for the combat FORM

Some fight pages (notably late-tower boss forms and post-fight cutscenes) contain neither `whichskill` nor
"Attack with your weapon", so a helper testing only those reports "no fight" on a page that **is** a fight —
which then leaves a live fight open while the script wanders off.
✅ **Most reliable test: `/<form name=attack/`.** Combine it with the old checks rather than replacing them:
`inFight = t => /<form name=attack/.test(t) || /name=["']?whichskill/.test(t) || /Attack with your weapon/i.test(t)`

## 🧭 Class-specific vs class-agnostic — read before reusing combat advice

Per-class doctrine now lives in `mechanics/<class>-class.md`, but this file was originally written around a
**Mysticality caster** and residue remains. When starting a run as a new class, treat the following as
**suspect until re-derived**, and put the replacements in that class's own file:

- **The combat standard** — there is no universal one. ("Mortar → Cannelloni", spell-damage tuning and the
  Necrotelicomnicon element rules are Pastamancer-only; see `mechanics/pastamancer-class.md`.)
- **The MP economy** — the `topMP` restorative ladder, "keep MP topped", MP-per-fight budgeting.
  ⚠️ **Muscle classes run on FURY and cap out around MP 4 at Level 3**; a low max MP is the design, not a
  problem to solve. Check `api.php?what=status` for the class resource field (`fury`, `soulsauce`,
  `pastathrall`, …) to see what actually powers the class.
- **Healing assumptions** — a permed heal skill may be unusable for many levels if it costs more MP than the
  class will have.

✅ **Genuinely class-agnostic** (safe to reuse as-is): the fetch engine and all endpoints, the quest
walkthroughs in `mechanics/*-quest.md`, Ronin/pull rules, the drinking algorithm, doc hygiene, and every
"verify the outcome, don't trust the win-string" style lesson.

⭐ **Guild stores are keyed to the stat group, not the class:** `guildstore1` Moxie · `guildstore2`
Mysticality · `guildstore3` Muscle. Wrong shop ⇒ *"Uh Oh! Only … may shop here."*

## 🚨 A guard must FAIL CLOSED — read state from `api.php`, not the charpane

🐛 **A safety check that returns a permissive value on parse failure is worse than no check at all.**
A drink loop used a charpane scrape for current drunkenness:
```js
const m = charpaneText.match(/(?:Tipsiness|Drunkenness):\s*(\d+)/);
return m ? +m[1] : 0;          // ← parse failure reports "sober"
```
The regex intermittently missed, the helper reported **0**, the look-ahead `drunk + potency <= CAP` therefore
always passed, and the rack **overshot the cap (16 against a cap of 14)** while the log showed drunkenness
bouncing 0 → 6 → 8 → 0 → 10 → 0. HARD RULE 1's look-ahead was in place and did nothing, because the number
feeding it was wrong.

✅ **Two rules:**
1. **Read consumption state from `api.php?what=status`** — it exposes **`full`, `drunk`, `spleen`,
   `adventures`, `hp`, `mp`** as reliable fields. **Never scrape the charpane for a number the API already
   gives you.** (The charpane is still the right source for things the API lacks, e.g. active effects and the
   drunk-blur CSS.)
2. **On failure, return the value that STOPS the loop, or throw.** For a cap check that means "assume you are
   at/over the cap", never "assume zero". Same for HP gates, ronin checks, and pull budgets.

⚠️ Related: `api.php` has **no cap field** — cap detection still comes from `charsheet.php` ("Liver of Steel"
⇒ 19, else 14). So the *cap* is scraped and the *current value* is not; don't conflate them.

🐛 **`charsheet.php` does not print elemental resistance in any parseable "Protection"/"Resist" form.** ✅ Verified:
the stripped page contains neither word, so a regex like `/Hot Protection:\s*…\((\d+)\)/` can never match — and a
`|| '0'` fallback then reports **zero resistance while Brother Smothers's Blessing (+3 all) is plainly active** in
the charpane's Effects line. That is this rule's failure mode in its purest form: the number was never read at all.
✅ **Before building a decision on a scraped number, prove the scrape can succeed once** (dump the surrounding text
and look), and **make a no-match return `null`, not `0`**, so the caller has to notice.

## 📝 Log EVERY noncombat, including the plain ones

A loop that records only fights and choice menus is blind to **plain noncombats** (no buttons, just text) — and
several quest steps are exactly that. ✅ Measured: a quest's three required noncombats fired unnoticed, and ~60
more turns went into "waiting" for them. Log the first line of every non-fight, non-choice page.

## 🔁 A loop MUST verify the adventure counter actually moved

🚨 **The most expensive engine bug in this project keeps recurring in new costumes.** Several encounters
**cost no adventure and repeat forever**, so a loop that keeps re-entering the same zone spins indefinitely
while *looking* busy:

- the **rat faucet** in the Tavern cellar (*"Leave it alone"* is free, and the square never leaves the list);
- **room-hop options inside a multi-room zone** — the Giant castle's top floor moves you between the four
  giants' rooms via `Check Behind the Giant Poster` / `Look Behind the Poster` / `Gimme Steam` / `Go through the
  Crack` **for no adventure**, so a rule that prefers "the interesting-looking exit" ping-pongs forever. Prefer
  a **terminal** option (one that hands you an item and ends the encounter);
- a **choice whose pick was silently refused** (see the rendered-vs-available rule above);
- the **Treasury harem-girl salary** once you have already been paid today (*"little lady, you've already been
  paid once today"*);
- **falling-down drunk** (every zone returns a free-ish Drunken Stupor — see HARD RULE 1);
- any **one-time intro noncombat** you re-trigger before answering it.

✅ **The universal guard — snapshot `adventures` before and after each iteration:**
```js
const before = await ST(tag);
… do the encounter …
if (!wasFight) {                                     // see the exemption below
  await sleep(600);                                  // let the status endpoint catch up
  const after = await ST(tag+'x');
  if (+after.adventures >= +before.adventures) {     // no turn was spent
    if (++free >= 3) { abort('zone returning FREE encounters — change zone or answer the blocker'); }
  } else free = 0;                                   // consecutive, not cumulative
}
```
This catches **every** variant at once, including ones not listed here, and it is far more reliable than
special-casing each choice number. **Bake it into the standard burst helper rather than adding it after
the fact.**

🚨 **BUT THE GUARD MUST EXEMPT COMPLETED FIGHTS, OR IT KILLS HEALTHY LOOPS.** `api.php`'s `adventures` value
**lags** right after a fight resolves, so a before/after comparison around a *fight* intermittently reads
"no turn spent" when a turn plainly was. ✅ Measured: a castle loop at **0 losses** aborted twice with
*"zone returning FREE encounters"* after 3 and 12 perfectly normal fights. **A completed fight is proof a turn
was spent** — every free-encounter trap in the list above is a *noncombat*. Three fixes, use all of them:
**(a) only police non-combat iterations**, **(b) re-read after a short sleep**, **(c) require the free
iterations to be CONSECUTIVE** (reset the counter on any turn that did cost an adventure).

🐛 **"Consecutive" means a FIGHT iteration must reset the counter too, not just a paid noncombat.** In zones
where a monster's follow-up menu is served by the **next** `adventure.php` request (the Haunted Bedroom's
nightstand drawers), the rhythm is *fight (turn) → drawer menu (free) → fight → menu (free)…*. A guard that
resets `free` only when a *noncombat* costs a turn never resets in that rhythm, and aborted a healthy 3-win loop
after the third drawer menu. ✅ `if (wasFight) free = 0; else { …compare adventures… }`.

⚠️ Related tell: a burst reporting *N iterations* but **empty monster map, empty item map, and an unchanged
adventure count** is always this bug — see the Drunken Stupor note in HARD RULE 1.

## 🫀 There is a THIRD consumption meter: SPLEEN

Alongside `full` (food) and `drunk` (booze), `api.php?what=status` reports **`spleen`**. Spleen items are
consumed through their **own endpoint** and count against their own daily cap (**15** by default).

- **Use a spleen item: `inv_spleen.php?which=3&whichitem=<id>&pwd=<hash>&ajax=1`.**
  🐛 **`inv_use.php` on a spleen item returns *"This item is not implemented yet. Try again later."*** — which
  reads like a broken item rather than the wrong verb. If an item refuses to `inv_use` with that message,
  **check the inventory row for an `inv_spleen.php` link** before concluding it's unusable.
- ✅ **Spleen items are a real HP/MP battery, especially for classes with no heal skill.**
  **Medicinal Herb's medicinal herbs (item 1274)** — the Muscle guild store's 100-meat staple — heals **~22 HP
  for 1 spleen**, i.e. roughly a full heal at low level, ~15 times a day.
- ⚠️ **It is a capped daily resource like the other two.** Don't burn spleen on trivial top-ups if a hard fight
  is coming, and note that some stat/effect items also cost spleen.
- 🚨 **When it runs out, your healing stops dead** — *"Your spleen can't handle any more toxins today."*
  On a class whose only heal is a spleen item this ends the day's fighting, and a heal helper will then
  silently no-op. ✅ **Make the healer return failure when the item can't be consumed, and have the caller
  fall back to `campground.php?action=rest` (1 adventure, ~10 HP) or stop** — never let it loop.

## HARD RULES (do every session)

1. **Order is EAT → ADVENTURE → DRINK.** Both meters are mandatory — never wrap a day with an unused `full` (0/15)
   or `drunk` (0/14) meter (each point ≈ 2–3 rollover adventures).

   🚨 **DRINK LAST IS NOT A STYLE CHOICE — IT IS THE SAFETY RAIL. (This has cost a whole day.)**
   At **(cap+1)+ you are "falling-down drunk"**: every zone returns only **Drunken Stupor**
   (`The Too-Much Booze Blues` — "you spend a couple of hours battling fierce pink elephants"), which **consumes
   the adventure AND drains substats**, and **cannot be cured** — drunkenness only resets at rollover.
   - 🎯 **READ THE CAP, DON'T HARD-CODE IT.** The adventuring cap is **14 by default** but **19 with Liver of Steel**
     (see below) — and it **RESETS to 14 every ascension** (Liver of Steel can't be permed). So the number changes.
     ✅ **Robust check (works at any drunkenness): `charsheet.php` contains the text "Liver of Steel" → cap 19, else 14.**
     (Verified in-game. `api.php?what=status` has NO cap field — only `drunk`.) The charpane's `Tipsiness: X / Y`
     line (Y = cap) also works **but only shows when drunk > 0**, so it can't be read at day-start; use charsheet, or
     drink your first safe bottle then read `Tipsiness`.
     🍸 **Liver of Steel = +5 cap (14→19).** Earn it by finishing the **Azazel quest** (steel margarita) — see
     `mechanics/friars-blessings.md`. Whenever it's active, **fill the booze meter to 19**; stopping at 14 silently
     throws away ~+9 adventures/day.
   - **Drink at the END** and an overshoot is harmless: the surplus adventures simply bank to tomorrow.
   - **Drink at the START** and the identical overshoot **locks you out of the entire day**. We drank first
     (to "guarantee" the meter after missing it), hit **drunk 16**, and stranded **190 adventures**.
   - ✅ **Guard with LOOK-AHEAD, not `drunk < cap`.** A loop that checks `if (drunk >= cap) break` *before* drinking
     will still overshoot on a 3-drunk bottle. **Only drink if `drunk + size <= cap`** (sizes: vodka/tequila/whiskey/
     rum/cider/swill ≈ 3, sherry/popskull ≈ 2, Imp Ale/Willer ≈ 1). Prefer small bottles to land exactly on the cap.
   - **Then take your ONE overdrink** (the single drink allowed to cross the cap — see `drinking-strategy.md`):
     spend it on your highest-adventure bottle; those adventures still bank.
     - 🚨 **THE OVERDRINK MUST BE A *MEASURED* BOTTLE — never spend it on one you've only guessed at.**
       The overdrink slot is **uncapped**: it may exceed the cap by any amount, so its *size* is free and only its
       **absolute adventure yield** matters. That makes it the one slot where the biggest bottle you own is always
       correct — and the one slot you cannot afford to gamble, because you get exactly one per day.
       ❌ **Measured failure:** filled to exactly 14 correctly, then overdrank on a **gin-soaked blotter paper**
       chosen because *the name sounded strong* — **1 drunk / 1 adventure**, against a **Ye Olde Meade measured at
       5 drunk / 16 adventures** that had been spent inside the cap an hour earlier.
     - ✅ **The two-bucket rule:** during the fill, pour the most **efficient** booze (best adv-per-drunk, to
       maximise yield inside a fixed cap) and **reserve your largest measured-yield bottle for the overdrink**
       (where size is free). If nothing is measured, **measure during the fill** — every drink already reports its
       own delta — and overdrink with the best number you actually observed, never with an unopened unknown.
   - If you fear missing DRINK during a long farm loop, **cap the loop / drink at a checkpoint** — do NOT reorder
     the day.
   - 🚨 **AFTER THE OVERDRINK, THE DAY IS OVER — STOP ADVENTURING. (Cost 60 adventures.)**
     This is the failure mode that survives "drink last": advs all spent, filled to exactly 19, ONE overdrink taken
     (→ drunk 25) — all correct — and then, because the overdrink grants **+60 adventures on the spot**, HARD RULE 2
     ("don't end the day with ≥40 unspent") pulls you straight back out to a quest zone.
     At drunk 25 every one of those 60 turns was a **Drunken Stupor**: turn consumed, zero monsters, zero meat,
     zero drops.
     - ⚖️ **Rule precedence: this beats HARD RULE 2.** Adventures granted by the *overdrink* are **not** "unspent
       adventures" — they are **tomorrow's opening balance** and are *supposed* to sit at 40–60 overnight. Seeing a
       big adv count right after the final bottle is the EXPECTED state, not a problem to fix.
     - ✅ **The safe ordering if you want to spend booze adventures today:** spend advs → **fill to exactly cap
       (do NOT overdrink)** → spend those advs → **overdrink as the very last action of the session**, then wrap.
     - 🔍 **How to detect you're already falling-down drunk** (do this before any post-drink adventuring):
       `charpane.php` starts serving the drunk-blur CSS (`.blur1`/`.blur2`/`.blur3`/`.blur4` text-shadow classes).
       Cheaper still: just compare `drunk` to the cap before adventuring.
     - 🔍 **How to notice you already wasted turns:** a burst that reports N "wins" but an **empty monster map, empty
       item map, and flat meat** is not a lucky streak — it's Drunken Stupor. See the fight-loop lesson below:
       never trust a win counter that isn't corroborated by drops/meat/substat.
2. **Don't end the day with ≥ 40 adventures unspent.** Banked advs roll over but waste daily potential — keep
   adventuring until near 0. Disconnects / MP starvation / a stalled quest are reasons to **adapt** (re-login, tiny-house
   MP, switch to a sustainable zone like the Airship snarf 81), NOT to stop. Only stop early if genuinely out of advs,
   Beaten-Up with no recovery and <3 advs, or the user says so.
3. **Prep daily-limited & one-shot things EARLY — but TIME DURATION BUFFS TO THEIR TARGET.**
   Do the **Daily Dungeon** at day-open (1 run/day). Cast once/day **summons** at open. Before a gated/one-shot
   quest step (e.g. the NS contest desk), assemble ALL required items/gear/buffs FIRST, verify, then trigger.
   If too broke for what a step needs, farm meat first (with a +item buff up).
   - 🚨 **Distinguish two kinds of "daily":**
     **(a) CONSUMABLES / one-shot acquisitions** (a daily pull, a daily purchase, a once/day summon that yields
     items) — take these **at day-open**; they sit in inventory and never expire.
     **(b) DURATION BUFFS measured in adventures** (e.g. a **20-adventure** Friar blessing) — these are
     **once-per-day but short**. Taking one at login and then grinding 60 turns *wastes it entirely*. Take them
     **immediately before the fight/step they are for**, as the last action of your prep.
   - ❌ **Measured failure:** **Brother Smothers's Blessing** (+3 all-elemental res, **20 adv**) taken at day-open
     "because it's daily", then 63 turns of Cyrpt clearing — so it had been expired ~40 turns by the time the
     **Bonerdagon** (~46 **spooky** damage/round, exactly what the blessing counters) came up. Lost in 3 rounds,
     and the blessing is once/day, so there was no second attempt that day.
   - ✅ **Test to apply:** *does it expire?* If yes, ask *what is it for?* and take it at that moment.
4. **Wrap order:** EAT + advs spent + DRINK all done → write the lore diary (`my-adventures/YYYY-MM-DD.md`) →
   **`tools/close-login-chrome.sh` FIRST** (closes the KoL tab, quits the login Chrome and its helpers) →
   **commit & push LAST**.
5. **Diaries are lore-friendly stories**; **this manual + CURRENT_ASCENSION.md hold the operational data.**
   🚨 **The banned set is FIVE CATEGORIES, not a list of examples** — the old wording ("item IDs, snarfblats,
   choice numbers, URLs") named only symptoms, passed eleven days of out-of-character diaries, and had to be
   fixed retroactively across 17 files:
   **(1) agent self-reference** (*my loop · my script · the guard*) · **(2) infrastructure nouns** (*cache ·
   server · page load · API · parse*) · **(3) raw identifiers** (*`friars.php`, item 364 — and **any backtick
   at all***) · **(4) out-of-world sources** (*the wiki · my notes · the docs*) · **(5) interface & analytics**
   (*option 2 · the buttons · win rates · substats per turn*).
   ✅ **Enforced mechanically: `tools/lore-check.sh` + the `.githooks/pre-commit` hook** block a commit that
   leaks, and name the line. Install per clone with `git config core.hooksPath .githooks`; override a genuine
   exception with `LORE_CHECK_SKIP=1`.
   ✅ **Never let the rule cost you the insight — but "keep it" means keep it IN THE REPO, not in the diary.**
   ⚠️ This is the one place two rules look like they disagree, so the precedence is fixed:
   - **The insight always survives** — as a rule in `HANDOFF.md`/`mechanics/`, or as state in
     `CURRENT_ASCENSION.md`. Never delete a finding because it was awkward to phrase in character.
   - **The diary gets the story beat, not the derivation** — one in-world line, or nothing. Diaries are
     capped at 60 lines and ban measurement tables, arithmetic and rule-statements (see **Diary voice**).
   - ⇒ *"Re-frame it"* is for prose that is **already staying in the diary** and merely reads out-of-world.
     It is **not** a licence to keep an appendix, and it never overrides the length or no-mechanics rules.
   Example, one finding split correctly: `mechanics/` gets *"Hibernate costs 1 adventure; pulled poultices
   cost 0 — measured 22 adventures/day saved"*; the diary gets *"Yesterday I spent twenty-two hours of a
   perfectly good day asleep. Today, none."*
   The check found 4 leaks a careful manual read had missed — the argument for running it, not trusting the read.
6. **Research on the OFFICIAL wiki only** (`wiki.kingdomofloathing.com`). ✅ **Best method: `curl` in Bash with a browser
   user-agent — it returns HTTP 200 and the full page.** (WebFetch is 403'd — the server blocks *its* bot user-agent, not
   the network; the Coldfront mirror 301-redirects to a malformed `Main_Pageindex.php/...` URL, so skip it.) Pattern:
   `curl -sS -A "Mozilla/5.0 ... Chrome/120 Safari/537.36" "https://wiki.kingdomofloathing.com/<Page_Name>"` then strip tags
   in python. Item pages expose `Level required:`, `Size:`, `Type:`, avg Adventures, etc. `WebSearch` (allowed_domains) and
   in-game text are fallbacks.

## Operational notes (extension / throttling)

- The Chrome extension drops every ~8–12 min (service-worker sleep). It usually reconnects; if not, ask the user to
  wake Chrome. Keeping the KoL tab foregrounded avoids background-tab timer throttling.
- Detect defeat via the **"Beaten Up" effect** in the reloaded charpane (or HP→0) — NOT by matching "you lose N hit
  points" (that's normal damage text).

## Key snarfblat / zone reference (verified)

- **113 The Haunted Pantry** (ML 1–2, safe at any level; guild-challenge poltersandwich, choice 544) ·
  **Bat Hole: 30 Entryway · 31 Guano Junction (needs Stench Resistance) · 32 Batrat & Ratbat Burrow ·
  33 Beanbat Chamber · 34 Boss Bat's Lair** (verified via `place.php?whichplace=bathole`; the old
  "snarf 33–35" note was wrong) — see `mechanics/bat-hole-boss-bat.md`.
- 15 Spooky Forest · 20 The "Fun" House · 81 **Penultimate Fantasy Airship** — ⚠️ **ML 90–100, NOT an easy
  meat farm below ~L11** (the "easy Airship" memory is late-run-#1 colored; Burly Sidekick/Protagonist ML 100
  hit a L10 caster for ~40/round). ✅ **A Muscle class at base Mus ~96 with a one-handed weapon ran 55 fights
  here for 0 losses**, so the "not below ~L11" warning is about the *class and gear*, not the level number —
  re-measure rather than assuming either way.
  Its **choice 182 "Random Lack of an Encounter"** offers four options; ⚠️ **match them by LABEL, and note that
  the labels are flavour text that does not say what the option does:**
  **`Check the cargo hold` = the free Penultimate Fantasy chest — the safe default in a farm loop.**
  `Investigate the crew quarters` picks a fight with one of those ML 90–100 crew (good drops: Mohawk wig,
  titanium assault umbrella, tiny houses) — **never auto-pick it**; the remaining two trade HP for substats.
  L10 quest: 4 "Spirit" noncombats, then **"F-F-Fantastic!" (choice 681) → give El Cid the spirits →
  S.O.C.K.** ⭐ **Reaching the Airship at all costs ZERO adventures if storage holds an enchanted bean** —
  a previous ascension's estate very often does. Pull one, `inv_use` it while the giant-garbage Council quest is
  active, and the beanstalk grows on the spot; **check storage before farming the Beanbat Chamber for one.**
  · **83 The Hole in the Sky**
  (stars/lines; atop the beanstalk — NOT 84) · 126 Themthar Hills (Nunnery) · 136 Sonofa Beach · 140 wartime battlefield ·
  297 Twin Peak (Great Overlook Lodge) · **325 the Daily Dungeon** (inside the Dungeoneers' Assoc.; NOT 322) ·
  322/323/324 Giant Castle basement/ground/top · 355 The Shore · **565 Vanya's Castle** (8-Bit Realm; also 563/564/566).
- Places: `place.php?whichplace=` → `beanstalk` `giantcastle` `plains` `woods` `forestvillage` (Crackpot Mystic =
  `&action=fv_mystic`) `8bit` (Treasure House = `&action=8treasure`) `nstower` `mountains` `nemesiscave` `highlands`
  **`bathole`**. ✅ **`place.php` is the source of truth for a zone's snarfblat** — the wiki's "Zone Num" and old
  notes have both been wrong; confirm there before writing a snarf into a loop.
- **Guild:** `guild.php` · trainer `guild.php?place=trainer` · challenge `guild.php?place=challenge` ·
  guild store `shop.php?whichshop=guildstore2`. Buy a skill: POST `guild.php` with
  `action=buyskill&skillid=<SHORT id, e.g. 3005→5>&pwd=`.
- **Skill MP cost / description:** `desc_skill.php?whichskill=<id>&self=true` prints "MP Cost: N".

## Daily routine template

1. Log in; rebuild `window._pwd` + helpers; read status (level/stats/meat/adv/full/drunk/MP) **and `familiar`** —
   if it's `"0"`, pick one from the terrarium for the day's job (see § Familiars).
2. Check for & clear any leftover forced-choice or stuck fight.
3. **EAT** to full 14–15 (sushi first, then topper).
4. **Daily Dungeon** run (hero-key token) + any once/day casts, EARLY.
5. Spend the day's adventures on the current priorities (see `CURRENT_ASCENSION.md`); keep MP topped (tiny houses),
   heal to full between fights, refarm meat at the Airship (81) when the war chest runs low.
6. When advs ≈ 0: verify not mid-fight → **detect the cap** (`charsheet.php` → "Liver of Steel" ⇒ 19, else **14**)
   → **fill to exactly it with a look-ahead guard, then ONE overdrink — and STOP adventuring** (HARD RULE 1).
   Bottle counts follow the cap; see `mechanics/drinking-strategy.md`.
7. Write the lore diary → `tools/close-login-chrome.sh` → commit & push.

- ⚠️ **`burst`'s `topMP(40)` eats tiny houses for MP.** On a long potion-buffed grind (max HP ~470, heals by
  Cannelloni Cocoon), the stack of tiny houses goes to MP and then Beaten Up can't be cleared: measured, 5 houses
  gone in ~10 battlefield turns, then `cannot heal` / `beaten up` stops. Stock a dedicated MP restorative (see the
  MP-restore note) alongside the houses before a long grind.
- ⚠️ **`burst` refuses to adventure below 50% HP** (`cannot heal hp`) and then returns with `w:0 l:0` every call —
  a caller looping `burst(z,1)` sees silent no-ops, not an error. In a weak-monster zone (8-Bit Realm) with no
  restoratives left, adventure + `runFight` directly instead, with your own HP floor.
