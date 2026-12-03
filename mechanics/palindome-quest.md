# The Palindome / Dr. Awkward → Staff of Fats

Part of the Holy MacGuffin → Staff of Ed chain. The Palindome yields the **Staff of Fats**
(second Staff of Ed component, the first being the headpiece item 2323). This file also
covers the **Shen Copperhead / Red Zeppelin** unlock chain that gates the Palindome.

## Unlock chain

1. **Shen Copperhead quest** (3 snake artifacts) → **Copperhead Charm** (plain, item 7178).
   ✅ Verified: Shen's final hand-in (a single `"Yeah, Shen, I sure did."` button) cures the poison and gives the
   **plain** charm; **Ron on the Red Zeppelin drops the *(rampant)* one (7186)**. The meat-paste works whichever
   order you hold them in, but know which charm comes from which source before going hunting for one.
   Shen poisons you and demands a snake artifact; which one is fixed by the ascension-day you
   start his quest. He asks for **3 in a row** (same pool); after the 3rd you're cured and get
   the charm. The six possible artifacts, and where each drops:

   | Artifact | Snake | Zone |
   |---|---|---|
   | Stankara Stone | Batsnake | The Batrat and Ratbat Burrow |
   | The First Pizza | Frozen Solid Snake | Lair of the Ninja Snowmen |
   | Murphy's Rancid Black Flag | Burning Snake of Fire | Castle Top Floor |
   | The Eye of the Stars | The Snake With Like Ten Heads | The Hole in the Sky |
   | The Lacrosse Stick of Lacoronado | The Frattlesnake | Smut Orc Logging Camp |
   | The Shield of Brook | Snakeleton | The VERY Unquiet Garves |

2. **Clear ~80 Zeppelin protesters** (snarf **384**, off `place.php?whichplace=zeppelin`).
   Zone relabels "Massive Mob" → "Scattered Mob" and **"The Red Zeppelin (1)"** appears
   when done. NCs "Fire Up Above" / "Bench Warrant" (opt 1) multi-clear but seem
   once-ish per day; mostly it's 1 protester per fight.
3. **Red Zeppelin = snarf 385.** Adventure ~15 regular fights (red skeleton, etc.) → boss
   **Ron "The Weasel" Copperhead** appears as a normal combat.
   - Ron: ~42 dmg/round, **stun-immune**, moderate HP (~175). Enter at FULL HP. Burst
     Cannelloni + thrall/familiar; finish with a **photoprotoneutron torpedo** if needed.
   - Drops: **black snake skin** + **Copperhead Charm** (plain, item 7178).
4. **Forge Talisman o' Namsilat (item 486)**: meat-paste the two charms —
   `craft.php?mode=combine&action=craft&a=7178&b=7186&qty=1&pwd=HASH`.
5. **EQUIP the talisman** (accessory). Needs a FREE accessory slot — unequip one first:
   `inv_equip.php?which=2&action=unequip&type=acc1` then
   `inv_equip.php?which=2&action=equip&whichitem=486&pwd=HASH`.
6. **Palindome unlocks**: it appears in **The Nearby Plains** (`place.php?whichplace=plains`)
   ONLY while the talisman is equipped. **The Palindome interior = snarf 386.**
   - ⚠️ `place.php?whichplace=palindome` ALWAYS returns "isn't accessible to you right now"
     even when unlocked. Don't trust it — go via the Plains / snarf 386.

## Inside the Palindome (snarf 386)

Palindrome-themed: monsters (Evil Olive, etc.), NCs ("Do Geese See God?", "Rod Nevada,
Vendor"). Monsters are spell-vulnerable, slightly tanky (~5 rounds with Cannelloni), no
Beaten-Up issues with the stun combo.

### The 4 photographs (all four collected in ~30 turns)
- **photograph of God (2259)** — choice **129 "Do Geese See God?"**, option 1, 500 Meat.
- **photograph of a red nugget (7264)** — choice **873 "Rod Nevada, Vendor"**, option 1, 500 Meat.
- **photograph of a dog (7263)** — drops from **Bob Racecar / Racecar Bob**, but ⚠️ **only after ~10 native
  palindrome dudes have been killed**. Don't panic-farm for it early; it arrives on its own once the
  body count is up.
- **photograph of an ostrich egg (7265)** — from the noncombat **"Last Egg Gets Al"**; ⚠️ **not a monster drop**,
  so no amount of fighting produces it.

✅ **Re-verified menus (match these labels):** **873** `Accept (500 Meat)` · `Decline` — **129** `Buy the photograph
(500 meat)` · `Politely decline` — and **Last Egg Gets Al has no menu at all**: it is a plain noncombat that hands
over the egg photo, so a loop that only watches for choice numbers will not see it happen (check inventory by name).
Declining 129/873 costs no adventure; buying makes each one-time. ✅ Measured at Level 12 (Muscle ~189,
Lunging Thrust-Smack): **three of the four photos in 22 Palindome fights, 0 losses** (ML 136–155).

✅ **Sauceror, Level 12 (potion set re-bought as it lapsed):** three photos + Vol. I in 25 fights, then the **dog photo
in 30 more** with the *disposable instant camera* used on Bob Racecar. **bird rib bought in the mall (~2,500)** + lion
oil from storage → stew in the installed oven → Mega Gem → **Dr. Awkward died to one Saucegeyser.**
🐛 **Equip the Mega Gem into an explicit, free accessory slot** (`&slot=3`): an unslotted equip replaced the Talisman
and the office answered *"That place isn't accessible to you right now"*; re-equipping the Talisman then pushed the
Gem off again. Both must be worn at once.

### ✅ Choice 872 "Drawn Onward" — IT IS NOT A RANDOM NONCOMBAT (solved)
🚨🚨 **STOP GRINDING FOR IT.** ~190 turns were burned hunting 872 as a random noncombat
(56 straight fights with Sonata of Sneakiness + hair spray, still zero). **872 is not a wandering
encounter — Dr. Awkward's Office is a LOCATION**, and it only appears after you **read
`"I Love Me, Vol. I"` (item 7262)**, a Palindome drop that can sit unread in your bag for days.
✅ **The actual route:** `inv_use` the book → **`place.php?whichplace=palindome&action=pal_droffice`**
→ choice 872 fires immediately, no adventure spent hunting.
**LESSON: when a "noncombat" won't appear, check whether it's really a place//action link gated by an
unread book or unused item, before spending another turn.**
✅ **Where the book comes from (wiki, confirmed in-game):** the **5th Bob Racecar, Racecar Bob or Drab Bard** you
kill in the Palindome. ✅ The photograph of a dog followed after ~10 native palindrome dudes, in the same session.
🐛 **Match its name loosely.** The inventory page renders it as `&quot;I Love Me, Vol. I&quot;` — HTML-escaped
quotes and all — so a check like `/^"I Love Me, Vol\. I"$/` or an exact-name compare reads **"not held"** while it
sits in the bag. Match `/Love Me, Vol\. I\b/` (and exclude `Vol. 2`), or check item id **7262** via `api.php`.
💡 A **disposable instant camera** used against Bob Racecar / Racecar Bob also yields the dog photo (per the wiki)
— worth carrying if the dudes are slow to add up.
✅ **Bring a −combat / forced-noncombat source before you grind for it.** Treat "get the noncombat rate up"
as a prerequisite step, not an optimisation.

**Correct photo order (verified on the wiki):**
| Frame | Photo |
|---|---|
| #1 top | **photograph of God** (2259) |
| #2 | **photograph of a red nugget** (7264) |
| #3 | **photograph of a dog** (7263) |
| #4 bottom | **photograph of an ostrich egg** (7265) |

🚨 **Solving it makes you LOSE ALL HP and take Beaten Up (4 adventures) — this is SCRIPTED, not a defeat.**
Dr. Awkward's "ineptitude field" means you cannot fight him yet; he clubs you down and drops
**"2 Love Me, Vol. 2"**. Do not read that HP-0 + Beaten Up as a lost boss fight.

### Mr. Alarm → Whitey's Grove → Mega Gem  (ORDER CORRECTED)
🚨 **The old note in this file was backwards.** The real chain is:
1. **Drawn Onward (872)** → place photos → Dr. Awkward clubs you → he drops **"2 Love Me, Vol. 2"**.
2. **Read the book** → **Mr. Alarm's Office** opens on the *left side of the dome*.
3. **Talking to Mr. Alarm is what UNLOCKS WHITEY'S GROVE (zone 100).** Before that, `snarfblat=100`
   just answers *"You shouldn't be here."* (verified — so don't go shopping for stew ingredients first).
4. **wet stunt nut stew** = **bird rib + lion oil** (both from **Whitey's Grove**) + **stunt nuts**
   (drops in the Palindome — spares accumulate on their own).
5. Give the stew to Mr. Alarm → **Mega Gem**.

- Final: place/use the 4 photographs + Mega Gem → **Dr. Awkward** boss → **Staff of Fats**.
  Enter at FULL HP (hard hitter like Ron; keep torpedoes ready).

### ✅ The whole post-photo chain costs ZERO adventures (verified end to end)
1. **Read *I Love Me, Vol. I*** → `place.php?whichplace=palindome&action=pal_droffice` → *Drawn Onward* (872).
2. **The frames are a form, not buttons:** POST `choice.php` with `pwd`, `whichchoice=872`, `option=1`,
   **`photo1=2259` (God) · `photo2=7264` (red nugget) · `photo3=7263` (dog) · `photo4=7265` (ostrich egg)**.
   (`option=2` is `Leave`.) ✅ Correct order → *"Stop, spots!"* → **HP set to 0 and Beaten Up**, no fight, no adventure,
   *2 Love Me, Vol. 2* in the bag. A tiny house clears the Beaten Up.
3. **Read Vol. 2** → the place page gains **`action=pal_mroffice`** (Mr. Alarm; `pal_mrlabel`/`pal_drlabel` are just
   labels). First visit is plain text, no menu — he asks for **wet stunt nut stew**.
4. ✅ **Cook it instead of visiting Whitey's Grove if you hold the parts:** `craft.php?mode=cook` **bird rib + lion
   oil → wet stew**, then **wet stew + stunt nuts → wet stunt nut stew** (Palindome dudes drop stunt nuts; the rib
   and oil may already be in an old estate). Revisit `pal_mroffice` → **Mega Gem (2267)**, again no menu.
5. **Wear the Mega Gem AND keep the Talisman worn** (the office refuses you with *"You need to be wearing the Mega
   Gem…"* otherwise) → `pal_droffice` → **Dr. Awkward**: 200 HP, Attack 175, **Defense 157**, Initiative 0, no
   element, heals himself 23–50.
6. ⚠️ **The office first serves choice 131 — a menu of THREE palindrome battle cries** (`War, sir, is raw!` ·
   `Egad!  No bondage!` · `Eva, can I stack Rod's sad-ass, dork cats in a cave?`). The wiki gives them no
   different outcomes; ✅ `War, sir, is raw!` started the fight. A loop that auto-answers only single-button menus
   stops here, which is correct — just pick one.
⚠️ **Heal before step 5** — 872 leaves you at 0 HP and a tiny house only clears Beaten Up; a Turtle Tamer walked
   into Dr. Awkward at 22 HP and survived only thanks to `Shell Up`. ✅ Turtle Tamer, Level 12: all four photos + Vol. I
   in ~33 Palindome turns; bird rib, lion oil and stunt nuts came from storage; Awkward died in 2 rounds.
✅ **Disco Bandit, Level 12, whole Copperhead → Palindome branch in one day, 0 losses:** Shen's draw Eye of the Stars
(rocketship in 1 Top-Floor turn via Goth 675 → 677; 5 Hole fights) → Stankara Stone (4) → Black Flag (5); protesters
**43 turns** with 8 Flamin' Whatshisname in the bag (the noncombat numbers 856/857/858 vary, so key the rule by
label); Ron in 13 Zeppelin fights; photos + Vol. I in 34 Palindome turns; **bird rib ~2,500 + lion oil ~1,500 from
the mall**; Awkward in 4 rounds. 🐛 Meat paste is made with a POST to `craft.php` (`action=makepaste`,
`whichitem=25`, `qty`) — the GET form answers *Invalid input*.
✅ **Accordion Thief, Level 13, max HP ~105 (no potions in the Palindome): photos + Vol. I in 23 fights, 0 losses**
(the egg photo came on the 2nd turn). Bird rib (2262) ~2,494 and lion oil (2263) ~2,400 in the mall, so **Whitey's
Grove (100) is the cheap route:** both dropped in ~11 turns (white lions, whitesnakes). Its noncombats are
**73** (fence), **74** (dancing white guy) and **75** (rapids) — none blocks progress, so let the loop take any
option. Ids: wet stew 2265 · stunt nuts 2264 · *2 Love Me, Vol. 2* 7270 · Mega Gem 2267. Dr. Awkward died in **7
rounds** on potions (~360 HP) with frigid ninja stars + fires as `_bombs`.
7. ✅ **Measured (Level 12 Seal Clubber, Muscle ~189, dual-wield):** Club Foot → Lunging Thrust-Smack, **dead in
   2 rounds, 0 damage taken**. Drops **Staff of Fats** (+ Drowsy Sword). Meat-paste **headpiece of the Staff of Ed +
   Staff of Fats → Staff of Ed (2325)**, then `place.php?whichplace=desertbeach&action=db_pyramid1` plugs it in
   automatically (no menu) and **the Ancient Buried Pyramid opens with the Upper Chamber (406)**.

## Then: complete the Staff of Ed
```
headpiece of the Staff of Ed (2323) + Staff of Fats → STAFF OF ED
  → insert into pyramid socket (Desert Beach, db_pyramid1)
  → Upper / Middle / Lower Chambers → Ed the Undying → HOLY MACGUFFIN
```
The other two Staff components: **Eye of Ed** (Spookyraven cellar — see
`spookyraven-ghost-chain.md`) + **ancient amulet** (Hidden City — see
`hidden-temple-unlock.md`) combine into the **headpiece (2323)**. The pyramid endgame after
insertion is in `pyramid-lower-chamber-wheel.md`.

## Combat / automation notes
- **Entangle-first stun combo**: R1 Entangling Noodles (3004, stuns) → R2 Cannelloni (3005) →
  R3 Mortar (3007) → R4+ Cannelloni; Spaghetti (3020) at MP<8. Holds HP ~90-100% with ~0
  Beaten Ups — better than Mortar-first for a tanky-but-not-boss zone. (General combat
  standard lives in HANDOFF.)
- **`whichskill=4` is NOT Ravioli Shurikens** — the "4" in the combat dropdown is its mana
  cost. There is no skill id 4; use Spaghetti (3020) as the 0-MP fallback.
