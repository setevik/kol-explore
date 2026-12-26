# Ascension Mechanics (KoL endgame / replay system)

> Researched from the KoL wiki. The wiki IS fetchable via `curl` with a browser user-agent (only WebFetch is 403'd on
> wiki.kingdomofloathing.com). **Verify exact numbers in-game when actually ascending** — some figures below are from
> summaries and KoL tweaks them over time.

## ✅ Verified endpoints (re-verified on a later ascension — drive it all by POST)

No screenshots needed; every step is a plain form POST. **Read each form's own hidden `action` value rather
than guessing it** — the Bureau's is `ascend`, *not* `reincarnate`, and a wrong action silently returns you to
"Beyond the Pale" with nothing committed (harmless, but confusing).

| Step | Request |
|---|---|
| Step through the gash | POST `ascend.php` — `action=ascend`, `pwd`, `confirm=on`, `confirm2=on` |
| Collect karma | GET `afterlife.php?action=pearlygates` (once; re-visiting says *"Taking more than your share of Karma is bad Karma"*) |
| Perm a skill | POST `afterlife.php` — `action=scperm` (100 karma) or `action=hcperm` (200), `whichskill=<id>` |
| Buy an astral pet | POST `afterlife.php` — `action=buyarmory`, `whichitem=<id>` (10 karma) |
| Reincarnate (preview) | POST `afterlife.php` — `action=ascend` + `asctype`/`whichclass`/`gender`/`whichsign`/`whichpath` → returns a **read-back confirmation page** |
| Reincarnate (commit) | repeat the same POST **plus `confirmascend=1`** (and `lamepathok=1`) |

**Field values:** `asctype` 1 Casual / **2 Normal** / 3 Hardcore · `whichclass` **1 Seal Clubber · 2 Turtle
Tamer · 3 Pastamancer · 4 Sauceror · 5 Disco Bandit · 6 Accordion Thief** · `whichsign` 1–10 (**4 Platypus
= +Muscle, 5 Opossum = +Mysticality, 6 Marmot = +Moxie**; 7/8/9 Wombat/Blender/Packrat open the Gnomish
Gnomad Camp) · `whichpath` **22 = Standard (the default!)**, **0 = Unrestricted**, plus ~53 challenge paths.

⚠️ **`whichpath` defaults to Standard (22), which restricts you to recent content.** If your notes rely on
older items/zones, explicitly send **`whichpath=0` (Unrestricted)** — otherwise much of `mechanics/` silently
stops applying. Pair each radio with the label that follows it; don't trust list order alone.

🐛 **THE PERMERY PAIRS EACH FORM WITH THE *NEXT* SKILL'S NAME — NEVER READ A PERM TARGET OFF THAT PAGE.**
✅ Measured: the block whose `whichskill` value was **1017** (*Double-Fisted Skull Smashing*) rendered the text
**"Cavalcade of Fury"**, and the block for **1005** (*Lunging Thrust-Smack*) rendered *"Snarl of the Timberwolf"*.
The name sits *after* the form, so a forward scan pairs it with the wrong id — the same row-boundary bug as
`sellstuff.php` and the shop rows. **Perming is irreversible and costs 100 karma**, so this is the worst place
in the game to mis-pair an id.
✅ **Confirm every target independently before posting:**
`desc_skill.php?whichskill=<id>&self=true` prints the authoritative name. Do it for each id, every time.
(The page has **two forms per skill** — `scperm` and `hcperm` — so 34 skills renders 68 forms.)

🚨 **`whichpath` ARRIVES WITH STANDARD (22) PRE-`checked`, AND THE READ-BACK NEVER MENTIONS THE PATH.**
✅ Verified: **`0` = "Unrestricted [older paths]"** and it is the **last** radio on the page; `22` = Standard and
carries the `checked` attribute. The confirmation page names the difficulty, the moon sign, the class, the astral
pet and the permed skills — **but not the path** — so **you cannot verify the path before committing.**
✅ **Two defences:** (a) submitting an older path additionally requires **`lamepathok=1`**, so *needing* that
field is indirect evidence your path took; (b) **read `api.php?what=status` → `path` immediately after rebirth**
(`"0"` = Unrestricted) and treat a `22` there as a run to abandon early rather than discover later.

✅ **Ascending mid-game-day still grants a FULL fresh allowance** — measured: a character who had already spent
its day and taken its overdrink (drunk 20, 14 banked) was reborn with **40 adventures**, `full`/`drunk` reset to
0 and `roninleft` back to **1000**. ⇒ **there is no reason to wait for rollover to ascend.**

✅ **What survives into the new run** (measured on the charsheet/terrarium right after rebirth): **every permed
skill** (including ones permed in *earlier* ascensions, and they work across a class change), **all familiars**,
and — in **Softcore** — the **entire estate and meat balance, moved to Hagnk's** (a 19,969-meat purse arrived
intact). The new character starts with **meat 0** and a handful of class starting gear, so **day 1's first act
should be a storage withdrawal**, not farming.

🐛 **The armory (`afterlife.php?place=armory`) forms carry `whichitem` ids but no parseable names** — get the id
from the wiki (✅ **astral shorts = 5033**) and post `action=buyarmory&whichitem=<id>`; the response names the item
(*"You acquire an item: astral shorts"*), which is the confirmation. The Bureau's preview form is the commit body:
✅ re-verified `action=ascend&confirmascend=1&whichsign&gender&whichclass&whichpath=0&asctype=2` + `lamepathok=1`.

⚠️ **Pick the astral pet for the loadout you will actually run.** Each is 10 karma, and two of the seven occupy
contested slots: the **astral bludgeon is 2-handed** and the **astral shield / astral statuette are off-hand**,
so any of them **cancels a dual-wield perm while worn**. Match the pet to the new class's mainstat — the
enchantments are stat-specific (**Muscle**: bludgeon, shield · **Mysticality**: chapeau, bracer, statuette ·
**Moxie**: shorts, longbow) — and read the slot before the stat bonus.

✅ **The Bureau's `gender` is a `<select>` (1 Male, default · 2 Female)**, not a radio, and the preview page's own
form carries exactly the fields the commit needs: `action=ascend&confirmascend=1&whichsign&gender&whichclass&
whichpath&asctype` — read them off that form instead of rebuilding the body by hand.
⚑ After rebirth the new class's **starting combat skill can show `(P)`** on the charsheet (Salsaball did, for a
Sauceror) without any karma spent — don't count it as a perm you bought.

✅ **Always read the confirmation page before committing.** It reads your choices back in plain English
("*You are about to step into a Normal incarnation, and be born under the The Platypus Moon Sign as a Seal
Clubber… You have marked the following skills permanent: …*"), which is the cheapest possible check on an
irreversible action.

🐛 **Karma balance is NOT in the page text** — `/(\d+)\s*Karma/` matches the **button labels**
("Make Permanent (100 Karma)", "Purchase (10 Karma)"), not your balance. ✅ **Read it from the Astral Spirit's
`charpane.php`, where it occupies the slot meat normally uses** (a bare number under the stats).

💰 **A Normal win pays 111 karma: base 100 + 11 for the Instant Karma** you always get for beating the final
boss. ✅ **Verified in-game:** the Astral Spirit's charpane read **102 before collecting and 213 after** — a
delta of exactly **111**. That is **one softcore perm (100) and almost nothing else** — so treat a perm as roughly *one per
ascension*, not a shopping trip. **Karma banks across ascensions**, so an unspent remainder is never wasted.
🐛 **Do not read the Pearly Gates balance as the grant.** A balance of ~211 after collecting is what
*pre-existing banked karma + 111* looks like; recording that as "a Normal win paid 211" doubles your apparent
budget and will have you planning perms you cannot afford. **211 is the HARDCORE per-run figure** (see § Karma).

## ✅ Verified in-game flow (first ascension)
1. **Free King Ralph** (break the prism, `nstower&action=ns_11_prism`) → the **Astral Gash** appears (`ascend.php`).
2. **Step through the gash:** `ascend.php` form — check both `confirm`+`confirm2` boxes, submit "Ascend" → you're in
   **Valhalla ("Beyond the Pale")**, a Level ∞ Astral Spirit. ⚠️ Direct-navigating `ascend.php` redirects; drive the
   **mainpane frame** (or the visible UI). Frame DOM reads can be flaky — use screenshots for the irreversible clicks.
3. **The Mini-Pearly Gates** (`afterlife.php?action=pearlygates`) → the Gatekeeper grants your **karma** (111 for a Normal win).
   Four shops open: **Permery** (`?place=permery`), **Deli** (`?place=deli`, consumables), **Pet Heaven / armory**
   (`?place=armory`, astral gear-pets), **Bureau of Reincarnation** (`?place=reincarnate`).
4. **Permery FIRST:** each known skill has a **"Make Permanent (100 Karma)"** button — click the one next to the skill you
   want (e.g. **Pastamastery**). Screenshot to map buttons→skills (DOM introspection returned empty).
5. **Astral pet (armory):** each "pet" = a piece of **equipment** for the new run, **10 karma** each. For a Mys caster the
   **astral chapeau** is the pick. (Deli consumables cost more karma; skip if broke.)
6. **Bureau of Reincarnation:** one form with selects **`asctype`** (1 Casual/2 Normal/3 Hardcore), **`whichclass`**
   (3 = Pastamancer), **`gender`**, **`whichsign`** (moon sign) + a **path** radio (Standard vs Thrifty vs older).
   **Moon signs → stat:** 1 Mongoose/2 Wallaby/3 Vole grouping; **4 Platypus = +Muscle, 5 Opossum = +Mysticality,
   6 Marmot = +Moxie**; 7/8/9 = Wombat/Blender/Packrat; 10 Bad Moon. Pick **Opossum (5)** for a Pastamancer.
   **Standard path** gives **+50 bonus karma** (2026 yearly). Submit "Once More Unto the Breach!" → a confirmation page
   (check the "yes, skip the Deli" box if broke) → "…for Real!" → reborn at **Level 1**.

## What ascension is
"Beating" KoL = defeating the **Naughty Sorceress** and freeing **King Ralph XI**. Instead of the game ending, you may
step through an **astral gash** into **Valhalla** ("Beyond the Pale") and **start a brand-new life from Level 1** — resetting
stats, level, and most of your inventory — but carrying forward a few permanent perks (permed skills, familiars, account
unlocks). This is the core replay loop: each ascension you can pick a new class, new path, and bank one more permanent skill.

## Prerequisites to ascend
- Complete **all Council of Loathing quests**, which unlocks the final **Naughty Sorceress Quest** at **Level 13**.
- Climb the **Naughty Sorceress' Tower**. The tower door needs **six keys**: Boris's key, Jarlsberg's key, Sneaky Pete's
  key, Richard's star key, a **skeleton key**, and a **digital key**. Multiple tower floors/guardians, then the NS herself.
- **Free King Ralph** (break the prism) after beating her. *Then* the astral gash opens.
- You may go **Beyond the Pale only once per day** (since 2023-01-30).

## Valhalla / Beyond the Pale (the reward room)
In Valhalla you **cannot** access inventory, receive items/buffs from others, or adventure. You talk to NPCs (e.g. "Al")
and spend **Karma**. Choices made here set up your *next* run:
- **Change class** (or keep Pastamancer) — each class has its own guild skills & quest flavor.
- **Pick a Moon Sign** — affects starting stat/skill leanings, which gear-shop/guild perks you get, and some zone access
  (e.g. Gnomish Gnomad Camp wants a Wombat/Blender/Packrat sign — relevant to our long-dead cocktailcrafting goal).
- **Pick a difficulty** and optionally a **challenge path** (below).
- **Perm a skill** at **Jermery's Permery**, and buy an **astral pet** (a familiar) + an **astral consumables pack** for the
  new run.

## Difficulty types (sets how much of your old stuff you can use)
On ascending, your inventory + closet are dumped into **Hagnk's Ancestral Mini-Storage**. How much you can pull back:
- **Casual** — keep **full free access** to all your stuff. BUT: **no leaderboard eligibility** and **not enough karma to
  perm a skill**. (Easy mode; bad for progression.)
- **Normal (a.k.a. Softcore)** — you're in **Ronin** for the first **1,000 adventures**. During Ronin you may pull at most
  **20 items OR 20,000 meat per day** from Hagnk's (mixable: each item pulled costs 1,000 of your meat allowance, and vice
  versa). After 1,000 turns Ronin ends and Hagnk's opens fully. Leaderboard-eligible, earns karma.
- **Hardcore** — **no outside access at all** (no Hagnk's except items flagged **"free pull"**, no mall, no stash, no
  player gifts/buffs) until you **free King Ralph**. Most restrictive, most karma.

## 🧠 WHICH SKILL TO PERM — a class-independent framework

🚨 **THE RULE THAT OVERRIDES EVERYTHING: a permed skill is only worth karma if its MECHANIC works on a
*different* class.** Perming is how you move power between classes, so a skill that silently stops working the
moment you change class is 100 karma set on fire — and nothing in Valhalla warns you.

### The four tests, in order
1. **Does the mechanic work off-class at all?** 🚫 **Skills that read from a class-exclusive resource meter do
   NOT** — see the blocklist below. Check `api.php?what=status` for the class resource field (`fury`,
   `soulsauce`, `pastathrall`, …); if the skill spends or fills one, walk away.
2. **Is it a PASSIVE?** A passive costs no MP, no turn and no decision, forever. An active skill re-imposes an
   MP budget on every future run that leans on it.
3. **Can an item, buff or purchase replace it?** If yes, it is not worth 100 karma. (An elemental attack can be
   replaced — fires of unknown origin, an oil lamp. A heal can. *Dual-wielding cannot.*)
4. **Is this class your only window?** A skill's **`Class:`** line on the wiki says whether you will ever be
   able to perm it again. ⭐ **Under a one-ascension-per-class plan every run is a ONE-TIME window**, so the
   question is never "is this good?" but "is this better than what the next five classes will offer?"

### 🚫 BLOCKLIST — skills that cannot usefully be permed (class-resource skills)
✅ **Verified for Fury, stated outright by the wiki:**
> *"Only Seal Clubbers with the Wrath of the Wolverine skill can build up Fury. Other classes are unable to do
> so, **even if Wrath of the Wolverine has been made permanent**."*

⇒ **Never spend karma on the Seal Clubber Fury package: Wrath of the Wolverine · Ire of the Orca ·
Cavalcade of Fury · Furious Wallop · Batter Up!** ⚠️ **This holds even though Fury can be the most powerful
thing a Seal Clubber run owns** — a full meter one-rounds bosses that win five times otherwise. The class's
best combo is **rented, not ownable**, and that is exactly the trap: the skill you most *want* to keep is the
one you cannot.
⚑ **Treat every other class's resource meter as blocked until proven otherwise** (`soulsauce`, `pastathrall`,
and the rest). Confirm from the resource's own wiki page, which is where the restriction is documented — not
from the skill page, which usually doesn't mention it.

### Where the per-class evaluation lives
**Each class file ranks its own tree for perm value** (e.g. `mechanics/seal-clubber-class.md` § "Worth perming").
Keep the *reasoning* there, and this run's actual decision + karma arithmetic in `CURRENT_ASCENSION.md`.

### 🎵 The Ode to Booze off-class
📖 Any class can cast a permed Ode (50 MP) with an accordion: **toy accordion** (Armory and Leggery, 150 meat) = 5 turns a cast,
**antique accordion** (Uncle P's, ~2,400 meat) = 10. +1 adventure per drunkenness point, so ~+19 a night. Buy the antique one before ascending
and pull it once max MP reaches 50.

### 💰 Budgeting perms
**A Normal win pays 111** (100 + the Instant Karma), and a softcore perm costs **100** ⇒ **plan on roughly ONE
perm per ascension.** Karma banks, so the real choice each run is *"perm now, or carry it forward"*.
⭐ **When a run offers nothing that passes all four tests, perm nothing** — held karma is optionality, and an
extra 100 banked is a free hand next ascension.
⚠️ **`scperm` (100) is correct for a Softcore/Normal plan;** `hcperm` (200) only extends access into *Hardcore*
runs. Don't pay double for a restriction you don't play under.
⚠️ **Read your real balance from the Astral Spirit's `charpane.php` before spending** (it sits where meat
normally goes) — the page's "(100 Karma)" strings are button labels, not your balance.

## Karma (the perm currency)
**Earning** (spent in Valhalla): base per completion = **11 Casual / 111 Normal / 211 Hardcore.**
- ⭐ **KARMA BANKS across ascensions** — unspent karma persists and is available at future Valhalla visits. So you can
  **save up and perm multiple skills at once** (or stockpile for expensive Hardcore perms). This is what makes "farm karma"
  a real strategy: each finished run adds to a running total.
- **+11 karma per Instant Karma discarded** at ascension. You **always** get an Instant Karma for beating the final boss
  **at Level 13** (any difficulty), plus an extra one if the run is leaderboard-qualifying. Some optional/skippable bosses
  also drop Instant Karma items (~9 instant karmas ≈ one softcore perm, since 9×11≈100).
- **Special challenge path** (if started while "current"): **+50 (Normal)** / **+100 (Hardcore)**.

**Spending:**
- **100 karma → make a skill Permanent** for future **Casual/Normal** runs.
- **200 karma total → make it Hardcore Permanent** (kept even in Hardcore). You can pay **100 now** (softcore perm), then
  **+100 later** to upgrade. **A Hardcore perm is just a karma cost — you do NOT need to be in a Hardcore run to buy one**;
  Hardcore runs are simply the most karma-efficient way to *earn* the karma (211 vs 111).
- Astral pet + astral consumables pack cost a small remainder each. So one Normal run (111) ≈ one softcore perm + pet +
  pack; one Hardcore run (211) ≈ one HC perm + pet + pack. **Roughly ONE perm's worth of karma per ascension** — but since
  karma banks, you can also skip perming for a run and save toward a bigger purchase.

## 🔎 Reading what you ALREADY have (do this before planning a karma spend)

Two cheap fetches answer "what will a day-1 character actually start with?" — the only question that matters
when deciding what to perm. **The answers are run state and belong in `CURRENT_ASCENSION.md`, not here.**

- **Permed skills → `charsheet.php`.** Permanent skills are marked **`(P)`** in the skills list, with the legend
  *"(P) = Permanent skill"* at the bottom. 🚨 **Two traps, and BOTH produce false positives:**
  1. **Don't flatten the HTML to text** — stripping tags puts each `(P)` on its own line, where it appears to
     belong to whichever skill precedes it.
  2. **Cut the segment BEFORE the legend.** Pairing anchors with trailing text is right, but the *last* skill's
     capture falls through to `$` and swallows the legend's own `(P)`, so **whatever sits last always reads as
     permed.** (That invents a skill which was never permed, and a bogus conclusion along with it.)
  ✅ **Correct form:**
  ```js
  const start = cs.indexOf('Skills:'), legend = cs.indexOf('= Permanent skill');
  const seg = cs.slice(start, legend);   // <-- ends BEFORE the legend; this is the fix
  const re = /skill\.php\?whichskill=(\d+)[^>]*>([^<]+)<\/a>([\s\S]{0,120}?)(?=<a[^>]*skill\.php|$)/g;
  // permed  ⇔  /\(P\)/.test(match[3])
  ```
  ✅ **Then cross-check:** `(seg.match(/\(P\)/g)||[]).length` should equal the number you parsed. Disagreement
  means the parse is wrong — trust the raw marker count.
- **Karma balance → `questlog.php?which=3`** ("other accomplishments"): *"Your current Karmic balance is N."*
  At **<100 you cannot perm anything**, so check this *before* building an ascension plan around a new perm.
- 🎯 **A skill appearing in the list is NOT the same as it being permed.** In particular **Liver of Steel shows in
  the skills list every run you earn it and is never `(P)`** — it cannot be permed, which is why the booze cap
  returns to 14 on ascension (see `drinking-strategy.md`).

## ✅ Permed skills DO carry across a class change

Verified by ascending from Pastamancer into **Seal Clubber**: both permed skills — **Pastamastery** and
**Cannelloni Cocoon** — appear on the new character's `charsheet.php` marked `(P)` and are usable.
⇒ **Cross-class-useful skills (heals, initiative, utility) are the best perm targets**, because a permed
class skill keeps working no matter what you reincarnate as.

⚠️ **But a permed skill can still be unusable for a long time.** Cannelloni Cocoon costs **20 MP**, and a
Muscle class has **max MP 4 at Level 3** — it carried over perfectly and simply cannot be cast yet. Weigh a
perm against the *resource* the next class will actually have, not just its usefulness.

### 🐛 Counting `(P)` markers: the last-skill false positive

A regex that pairs each skill anchor with the text following it **must not let the last skill's capture run
into the legend.** `charsheet.php` ends the list with:

```html
…>Cannelloni Cocoon</a> (P)<br></td></tr><tr><td height=1></td></tr><tr><td>(P) = Permanent skill
```

The legend's own `(P)` sits ~60 characters after the final anchor. With a lookahead of
`(?=<a[^>]*skill\.php|$)` the last entry's group falls through to `$`, swallows the legend, and **every
character reports its last skill as permed** — which produced a phantom "permed" skill and a bogus
"not all perms carry across classes" conclusion.

✅ **Fix: slice the segment to END BEFORE the legend**, then match inside it:
```js
const start = cs.indexOf('Skills:'), legend = cs.indexOf('= Permanent skill');
const seg = cs.slice(start, legend);          // <- strictly before the legend
const re = /skill\.php\?whichskill=(\d+)[^>]*>([^<]+)<\/a>([\s\S]{0,120}?)(?=<a[^>]*skill\.php|$)/g;
```
✅ **Cheap cross-check:** count `(P)` occurrences in that segment — it should equal the number of permed
skills (the legend contributes one more if your slice includes it). If your parsed count and the raw marker
count disagree, trust the raw count.

## Perming skills (Jermery's Permery)
- ~390 skills can be permed total. **Softcore perm** = available in Normal/Casual runs; **Hardcore perm** = also available
  in Hardcore (costs the extra 100). A few skills come **auto-Hardcore-Permanent** when learned (no karma needed).
- You perm at most ~1/ascension, so **order matters** — perm the highest-leverage, always-useful skills first (combat/econ/
  utility that every future run benefits from), not class-specific niche skills.

## Challenge paths (all mutually exclusive with each other)
- **Standard** — normal restrictions (the default competitive path; the "current" Standard year is leaderboard-relevant).
- **Dietary paths:** **Teetotaler** (food + soft drinks, no booze) · **Boozetafarian** (booze only, no food/soft drinks) ·
  **Oxygenarian** (no food AND no booze — the hardest of the three; effectively both at once).
- **Bad Moon** — a special **Hardcore-only** moon-sign path (shows on charsheet/history).
- **Many seasonal "special challenge paths"** rotate as "current," e.g. Bees Hate You, Way of the Surprising Fist, Avatar
  of Boris / Jarlsberg / Sneaky Pete, Zombie Slayer, Class Act, Trendy, Heavy Rains, Community Service, etc. Each rewrites
  the rules and gives bonus karma if run while current.

## What carries across ascensions
- **Permed skills** (per the rules above).
- **Familiars** stay in your **terrarium** (not lost to the reset).
- **Account-wide unlocks:** Mr. Store / IOTM items, tattoos, trophies, achievements, and **Hagnk's storage** contents
  (retrievable per your difficulty's pull rules).
- **Reset each run:** level, stats, most equipped/inventory items (→ Hagnk's), quest progress, campground state largely.

## Leaderboards
Ranked by **fewest DAYS first**, then **fewest turns (adventures) spent** as the tiebreaker. So speed-ascension is about
minimizing real days, then turn-efficiency within those days.

## 🎯 STRATEGY: Hardcore + Hardcore-perm karma farming
**Goal:** prioritize **Hardcore ascensions** and **Hardcore perms** to farm karma. Valid — HC = 211 karma/run
(≈2× Normal's 111) and karma banks, so over several runs you accumulate enough to perm many skills (incl. HC perms at 200).

**Reality / sequencing (important):**
1. **You can't go Hardcore mid-run.** Difficulty is chosen **at the next ascension, in Valhalla.** The only way to reach that
   choice is to **FINISH the current run**: remaining Council quests → free King Ralph via the **NS Tower** (six keys).
2. **Hardcore forbids the mall, Hagnk's pulls (except free pulls), clan stash, and all player buffs/gifts until you free the
   King.** A mall/buffbot-dependent playstyle (buying jerky, sodas, Fog Murderers, gear; buffbot-reliant Twin Peak plan) does
   not survive a cold jump to HC — it would be brutal and slow.
3. **Recommended ramp: do the FIRST ascension Softcore (Normal), not Hardcore.** It still banks 111 karma, is far survivable,
   and lets you perm the **survival/economy skills** first. Then escalate to Hardcore once self-sufficient. HC perms can still
   be bought from Softcore runs (it's just karma) — so nothing is lost by ramping.
   - **Why Pastamancer makes this clean:** **Pastamastery** (summon dry noodles → self-made food) is exactly the kind of
     self-sufficiency a no-mall Hardcore run needs. Perm it early.

**Perm priority (first → later), general-purpose / Pastamancer-relevant** (verify vs the wiki's *Hardcore Skill Analysis* /
ASS tier list at perm time — tiers shift):
1. **Pastamastery** — daily food summon; huge for no-mall HC self-sufficiency and speeds every run.
2. **Meat/econ skills** — e.g. **Nimble Fingers**, **The Polka of Plenty** (more Meat from monsters).
3. **Sauce/utility** — **Impetuous Sauciness** / **The Way of Sauce** (more Reagent-potion use), other always-on utility.
4. **Then** broader combat/quality-of-life perms and class-specific niche skills.
Perm **general skills that help every future run before class-locked niche ones.** Save karma if nothing high-tier is
affordable yet rather than wasting it on a low-value perm.

**Other notes for the eventual ascension:**
- Go **Softcore first, never Casual** (Casual gives only 11 karma — no perm).
- A fresh ascension also re-rolls the **Moon Sign** (could grant Gnomad Camp access — but cocktailcrafting is class-locked,
  so low value). For booze, see HANDOFF.md "Consumables & item reference" (DRINK).
- Finishing the final boss **at Level 13** grants a bonus Instant Karma (+11) — a reason to NOT over-level on speed runs.
