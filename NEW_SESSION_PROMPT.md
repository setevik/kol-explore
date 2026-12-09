# Prompt for a New Session

Copy-paste this into a new Claude session to continue the KoL journey. It is **run-agnostic** — it never hard-codes
the current day, level, or quest. All of that lives in `CURRENT_ASCENSION.md`.

---

You're continuing an ongoing game of Kingdom of Loathing. Get oriented, then play out the next day (rollover).

**Read these first, in order:**
1. **`CURRENT_ASCENSION.md`** — the live run state: character state, quest progress, next-session priorities, session log.
2. **`HANDOFF.md`** — the idempotent operational manual: login, the fetch-driven engine + gotchas, combat standard,
   item/consumable references, buying, HARD RULES, URL/skill/snarfblat reference, daily routine.
3. **`mechanics/*.md`** as needed — deep, reusable walkthroughs for specific quests/zones (e.g.
   `naughty-sorceress-tower.md`, `ascension.md`).

**Credentials (test account):** read login/password from `credentials.local.md` (git-ignored, not committed). Login
URL is `https://www.kingdomofloathing.com/login.php`. The game (`game.php`) is a 4-frame layout; drive it with `fetch()`
in the top window and `window.frames['mainpane'].location.href` for navigation (see HANDOFF for details).

**Your job each session:**
1. Log in, rebuild `window._pwd` + helpers, read status, and clear any leftover forced-choice / stuck fight.
2. Follow **EAT → ADVENTURE → DRINK** strictly, and always do BOTH the EAT and the DRINK (fill both meters).
3. Use the combat standard for your class **that this run has actually unlocked** — check
   `CURRENT_ASCENSION.md` for the skills you own before assuming any. (For a fully-trained Pastamancer that's
   **Stuffed Mortar Shell round 1 → Cannelloni Cannon round 2+**; early in a run you may only have
   Entangling Noodles → Cannelloni, or less. Guild skills are re-bought every ascension unless permed.)
4. Do daily-limited things EARLY (Daily Dungeon, once/day casts). Progress the current priorities from `CURRENT_ASCENSION.md`.
5. Write a **lore-friendly, in-character diary** to `my-adventures/YYYY-MM-DD.md` (use the real date).
6. When wrapped (EAT + advs spent + DRINK + diary): run **`tools/close-login-chrome.sh` FIRST** (closes the KoL tab, then
   quits the login Chrome and all its helper processes; it must print `OK`), then **commit & push LAST**.
   The pre-commit hook runs `tools/lore-check.sh` on the diary; fix what it reports via **Diary voice** below.
   (Fresh clone: `git config core.hooksPath .githooks`.)
7. **Update `CURRENT_ASCENSION.md`** with the new state (progress, next priorities, a session-log line). Log any newly
   discovered reusable mechanics into `mechanics/` and reusable operational lessons into `HANDOFF.md` — see the
   **doc-hygiene rule** below before writing a single word into either.

## ✍️ DIARY VOICE — style, length, and what "lore-friendly" excludes

**Three rules, all enforced by `tools/lore-check.sh`:**

1. 📏 **UNDER 60 LINES.** Hard cap. A day is an anecdote, not a post-mortem.
2. 🎭 **Write in KoL's voice, not an essay's.** The game is pun-dense, absurdist and deadpan — stick-figure
   art, Meat for money, jokes in every item description. Match it: short, funny, self-deprecating, concrete.
   Quote the game's own daft lines; they are better than anything you'll write about them.
3. 🚫 **Don't explain the mechanics.** Name what happened and move on. **No measurement tables, no
   before/after comparisons, no "the rule I should have written down", no arithmetic.** All of that already
   goes to `HANDOFF.md` / `mechanics/` / `CURRENT_ASCENSION.md` — the diary is the *story*, not the appendix.
   ❌ *"He deals ~46 spooky damage/round and has 250 HP, so at 36/swing I needed 5 rounds and had 3."*
   ✅ *"He hit me nine times. I hit him zero times. We both knew who was winning."*
   ⚖️ **Precedence vs "never drop the insight" (HANDOFF rule 5):** no conflict — that rule means the finding
   must survive **somewhere in the repo**, and its home is the manual. **Write the manual entry first**, then
   the diary keeps at most a one-line in-world *beat* of the same realisation. **Rules 1–3 always win inside
   `my-adventures/`.**

**The character test:** *could the character, standing in the Kingdom, have written this sentence?* If it
requires knowing there is a program driving him, it fails — however true and interesting it is.

**Five banned categories** (enforced by `tools/lore-check.sh` via the pre-commit hook):

| # | Category | Examples |
|---|---|---|
| 1 | **Agent self-reference** | *my loop · my script · the guard · my fight-loop · supply logic · I have fixed the loop* |
| 2 | **Infrastructure nouns** | *cache · server · page load · API · endpoint · parse · regex · browser tab · character pane* |
| 3 | **Raw identifiers** | `friars.php` · `cloudypeak2` · *item 364* · snarfblat · whichitem · **any backticks at all** |
| 4 | **Out-of-world sources** | *the wiki · my notes · HANDOFF · the docs · "it took ninety seconds"* |
| 5 | **Interface & analytics** | *option 2 · the three buttons · page load order · win rates · substats per turn · inventory tab* |

**⭐ Translation table — for prose that is *already staying* in the diary and merely reads out-of-world.**
(Deciding *whether* a thing belongs in the diary at all is rule 3's job, not this table's.)

| Instead of… | Write… |
|---|---|
| my loop / script / guard noticed | *a habit I've built* · *I have learned to check* · *I caught myself* |
| the guard compares the adventure counter | *I check whether the day actually got shorter* |
| a cached response / my bookkeeping | *I kept patting the same pocket and getting a stale answer* |
| the page no-ops / a page with nothing on it | *the path doesn't refuse you — you simply arrive nowhere* |
| the wiki says | *the Brotherhood's records* · *the old accounts* · *another journal's footnote* |
| the buttons are shuffled per page load | *the three answers are never carved in the same order twice* |
| asbestos ore is item 364 | *asbestos ore* — the **name** is the durable identifier |
| win rate / substats per turn | *when your bandages are made of daylight, a fight you bleed through costs twice* |

⚠️ The specifics still get recorded — in `HANDOFF.md` / `mechanics/` / `CURRENT_ASCENSION.md` the same
session. If the engineering is what's on your mind, write the manual entry first, then tell the story.

**The HARD RULES (full text in `HANDOFF.md`) — the load-bearing ones:**
- **Never end the day with ≥ 40 adventures unspent.** Adapt around disconnects/MP-starvation/stalls; don't stop early.
- **Never wrap with an unused food or booze meter.** EAT and DRINK are both mandatory.
- **Prep necessary items EARLY** — daily-limited activities and everything a gated/one-shot step needs, assembled and
  verified BEFORE triggering the step.
- **Diaries are stories; operational data goes in `HANDOFF.md` / `CURRENT_ASCENSION.md`** — see **Diary voice** above
  for the five banned categories (the short list of "IDs, snarfblats, URLs" is symptoms, not the rule).
- **After the ONE overdrink, the day is over — STOP.** The adventures a day-end overdrink grants are *tomorrow's
  opening balance*; they are meant to sit at 40–60 overnight. Past the cap every turn is a **Drunken Stupor** (turn
  consumed, nothing gained). This **outranks** the "never end with ≥40 unspent" rule. To spend booze adventures the
  same day: fill to exactly the cap, spend, and overdrink only as the very last action.
- **Research on the official wiki only** (`wiki.kingdomofloathing.com`) via WebSearch or in-game text.

---

## 📐 Doc-hygiene rule (read before writing to `mechanics/` or `HANDOFF.md`)

The repo has exactly **one** file for run state and **three** kinds of file that must never contain any:

| File | Contains | Lifetime |
|---|---|---|
| `CURRENT_ASCENSION.md` | character state, quest progress, inventory counts, **caps/limits, which skills are learned or permed**, next-session plan, session log | **this run only** |
| `HANDOFF.md` | how to *operate* — engine, endpoints, HARD RULES, gotchas | forever |
| `mechanics/*.md` | how the *game* works — walkthroughs, item IDs, choice numbers, measured rates | forever |
| `my-adventures/*.md` | in-character diary, one per day | archive |

🎯 **The test, applied to every sentence you add to `HANDOFF.md` or `mechanics/`:**
> *"Would this still be true and useful for a fresh character, in a different ascension, a year from now?"*
> If no → it belongs in `CURRENT_ASCENSION.md`.

❌ **Never write into `HANDOFF.md` / `mechanics/`:**
- **Day numbers or run numbers** — `Day 127`, `run #2`, `since Day 95`, `started Day 111`.
- **Progress markers** — `✅ DONE`, `Status at end of…`, `2 of 4 buildings down`, `we skipped the 8x`.
- **Possession / inventory claims** — `we have 50 crude`, `we already owned 2 from run #1`, `Run #2 has had it
  since Day 99`, `a Permit I don't currently have`.
- 🚨 **Caps, limits and unlocked/permed skills treated as permanent.** These reset or differ per ascension:
  the **booze cap** (14 default, 19 only while **Liver of Steel** is active — it cannot be permed), the
  **fullness cap**, and **every guild skill** (re-bought each run unless karma was spent to perm it).
  ❌ *"fill the liver to 19"*, *"open with Stuffed Mortar Shell"*, *"you have Saucemaven"*.
  ✅ *"read the cap from `charsheet.php`, then fill to it"*, *"once you own Stuffed Mortar Shell…"*.
  **Write the mechanic parametrically and let `CURRENT_ASCENSION.md` supply this run's numbers.**
- **First-person run narrative** — `we lost`, `we arrived already Thrice-Cursed`, `we'd been hoarding 3`.
- **"Next session" plans** of any kind.

✅ **Do write:**
- `✅ Verified in-game` — the fact that a claim was *tested* rather than taken from the wiki is load-bearing; keep it.
  Just drop the run/day coordinates.
- **The conditions a measurement was taken under**, because reproducibility depends on them:
  `Measured: 40 fights, 0 losses at base Mys ~236`, `at 4x kills`, `with no +ML`.
- **Failure modes as general warnings**: `the attempt LOST at base Mys 120` beats `we lost on Day 109`.
- Conditional phrasing for anything situational: *"a previous ascension's estate may already hold all three"*,
  not *"run #1's estate had all three"*.

💡 When a lesson has both halves — a durable mechanic **and** what it cost you this run — **split it**: the mechanic
goes to `mechanics/`/`HANDOFF.md` in timeless form, the cost and the date go to `CURRENT_ASCENSION.md` and the diary.

---

**Alternative one-liner:**

> Continue the KoL run. Read `CURRENT_ASCENSION.md` (state) then `HANDOFF.md` (manual). Log in with the credentials in
> `credentials.local.md`, do EAT → ADVENTURE → DRINK, use the current combat combo, do the Daily Dungeon early, spend all
> adventures, then at day-end **detect your drink cap from `charsheet.php` ("Liver of Steel" ⇒ 19, else 14), read
> `drunk` from `api.php?what=status`, fill to exactly the cap, then take one overdrink and STOP adventuring** (see
> `mechanics/drinking-strategy.md`). Write a lore diary to `my-adventures/YYYY-MM-DD.md`, then close the tab and commit —
> and update `CURRENT_ASCENSION.md`. Keep `HANDOFF.md` and `mechanics/` **run-agnostic**: no day numbers, no run numbers,
> no progress or inventory claims — all of that goes in `CURRENT_ASCENSION.md`.
