# The Naughty Sorceress Tower — the Final Quest (run EVERY ascension)

> The endgame gauntlet: defeat the Naughty Sorceress + free King Ralph XI → the astral gash opens → you can ascend.
> **This quest repeats every ascension, so this walkthrough is highly reusable.** Sourced from the official wiki
> (wiki.kingdomofloathing.com) + verified in-game. See also `ascension.md`.

## Unlock
Finish **all Council of Loathing quests** (L2–L12: larva, tavern, Boss Bat, Cobb's Knob, Friars, Cyrpt/Bonerdagon,
Trapper, Highlands, Giant, Manor/MacGuffin, War). Then the **Council gives the final quest** (`council.php`) and the
**Tower opens: `place.php?whichplace=nstower`**.

## Step 1 — Contest Registration Desk
`place.php?whichplace=nstower&action=ns_01_contestbooth` → **choice 1003**. You draw **three** contests:
- **Everyone: "Fastest Adventurer"** (opt 1) — tests **+combat initiative** (2nd place = +400% init).
- **one random stat test** — Smoothest (opt 2, Moxie) / Strongest (Muscle) / etc.; the stat that ISN'T your class's main
  (2nd place = a buffed stat of **600**).
- **one random elemental test** — Hottest/Coldest/Spookiest (opt 3)/Stinkiest/Sleaziest (2nd place = **+100** bonus
  damage sum for that element).
- **NOT one-shot pass/fail.** Your bonus sets a **rank #2–#11**, which just = **how many opponents you fight** (1 at rank 2,
  up to 10 at rank 11). So you can win each even unbuffed — it just costs more turns. Buffing (Springy Fusilli 3015 for init,
  etc.) only *lowers the opponent count*. Register all three (opts 1/2/3 each return to the desk).
### ⭐ Register each contest with DIFFERENT gear — the evaluation is per-click

The desk says *"You only get one shot at the evaluation"*, which reads like one global snapshot. It isn't:
**each contest is evaluated at the moment you submit its option**, so you can re-equip between them and be
measured three different ways. ✅ Verified in-game:
1. **Fastest** — cast an initiative buff (Pastamancer: **Springy Fusilli 3015**) and equip initiative gear
   (**oil slacks**, +20% init, from 10 bubblin' crude — see `orc-chasm-and-highlands.md`) → submit opt 1.
2. **Hottest / element contest** — equip the matching elemental-damage item (**oil lamp**, +5 hot / +5 sleaze,
   9 bubblin' crude) → submit the element option.
3. **Smoothest / stat contest** — drink or eat the matching stat booster first → submit that option.

Each swap is free and costs no adventure; each one lowers that contest's opponent count.

🚨 **MEASURED COST OF REGISTERING UNPREPARED: rank #11 in all three = 30 opponent fights.** A character that
submitted all three options back-to-back — no initiative buff, no elemental item, no stat booster, **and an
active `Apathy` debuff holding its main stat 61 points below normal** — was rated *"rank #11"* by the desk each
time, which is the worst of the #2–#11 band (10 opponents per contest). **The evaluation cannot be redone**: once
a contest is entered its option disappears from choice 1003, so the rank is locked in for the run.
✅ **Before touching the desk:** read `api.php?what=status` → `effects` and **clear any debuff**, put on the
initiative / elemental / stat gear for the contest you are about to submit, and submit them **one at a time**.
A few minutes of free swapping is worth ~25 adventures of avoided fights.

- **Then fight the crowds:** the tower shows **ns_01_crowd1 / crowd2 / crowd3** — `place.php?whichplace=nstower&action=ns_01_crowdN`
  starts each opponent fight; keep clicking a crowd until it stops giving a fight (that contest won). ⚠️ opponents (esp. the
  rank-1 champions like the **Tasmanian Dervish**) are **tanky — keep MP topped (Mortar→Cannelloni)**; MP-starving loses.
### 🚨 The rank-1 champions are a RESOURCE check, not a difficulty check

Each crowd ends in a named champion (**The Tasmanian Dervish** for Fastest, **Seannery the Conman**,
**The Lavalier**, …). They are **scaling monsters with no elemental weakness** — the wiki lists Attack/HP as 0
because they scale to you — and they hit **very hard** (~190 per round against a ~310 max-HP character, i.e.
they two-shot you).

⚠️ **Losing to one is almost always your own resource state, not the fight.** A run of losses followed by a
2-round win came from fixing three things, none of them tactical:
1. **Enter at FULL HP and FULL MP.** The crowd loop had been fighting the warm-up opponents and sliding into
   the champion on fumes. Refill *before every crowd fight*, not just at the start.
2. **Check nothing is suppressing your max HP.** A quest hat (e.g. a **Mohawk wig** kept on after the Giant
   Trash step) silently cost ~40 max HP going into a championship bout. **After any one-noncombat quest item,
   re-equip your real gear immediately.**
3. **Keep a real MP stock.** Running the restorative ladder to empty is what caused the fumes in the first
   place; buy a stack before starting the contests.

With that fixed: **Weapon of the Pastalord (3008) for 222 damage, thrall draining alongside — 2 rounds, no
damage taken**, and the remaining two crowds went **10W/0L each including their champions**.
✅ **Cocoon threshold for these fights: heal at ~70% HP, not 35%** — at ~190 damage per round, 35% is already
dead.

🚨 **Re-measured on a Muscle class, and it is worse than "two-shot": The Tasmanian Dervish killed a Level 14 Seal
Clubber in ONE round from ~268/282 HP.** The nine warm-up opponents before it (Microwave Magus, Kung-Fu Hustler,
Cheetahman) died in a round each without trouble — **the crowd is a pushover right up to the champion, which is a
different class of monster entirely.** Two lessons:
- **Max HP is the gate.** ~280 is not enough; raise it (buffbot shells, gear, a stat-boosting food) before
  clicking a crowd for the 10th time, or expect to donate a turn plus a Beaten Up recovery.
  ✅ **Second attempt, same character, everything fixed that could be fixed cheaply — still lost.** Full
  **375/375 HP**, **Astral Shell + Ghostly Shell** both active, in-combat healing gated at 70% with 10 poultices
  in the bag: the Dervish won **in 2 rounds**. ⇒ It deals **~190+ per round through damage reduction**, so a
  ~375 max-HP melee character cannot trade with it at all — the extra HP bought one round, not the fight.
  ⚠️ **The three champions are NOT equally hard — the Fastest one is the outlier.** ✅ Measured on the same
Level 14 Muscle character, same gear and buffs: the **Smartest** crowd's champion (*The Mastermind*) and the
**Spookiest** crowd's (*Arthur Frankenstein*) both died inside the ordinary run of ten fights, **10W/0L per crowd
with no special preparation**, while **The Tasmanian Dervish** (Fastest) one-shot that character and then beat it
again in 2 rounds from full HP. ⇒ **Do the stat and elemental crowds first** — they are nearly free — and treat
the initiative crowd's champion as the real gate.
🎯 **Treat a crowd champion as a DAMAGE check, not a survivability one:** you must kill it in ~2 rounds.
  For a Muscle class that means a real damage multiplier (and the rank you registered at, which decides how many
  of these you have to face). **Don't retry it more than once in a day** — each loss is a turn plus a Beaten Up
  clear, and nothing about the fight changes between attempts.
  🚨 **Check `effects` before every attempt — the Daily Dungeon hands out `Apathy`, and the tower is where you
  spend the rest of the day.** ✅ Measured: a fourth attempt went in at **Muscle 197 / 300 max HP** instead of
  **253 / 384** because Apathy (8 turns left) was still running from that morning's dungeon, and the champion
  one-shot it. The prep step must refuse the fight while a stat debuff is up (HANDOFF § "Never enter a boss or
  champion fight with a stat debuff up").
  ✅✅ **SOLVED — and the answer was a resource, not a stat.** After five losses on the everyday attack skill, the
  same character killed the Dervish **in ONE round** by arriving with a **full Fury meter** and opening with the
  class's Fury spender (Seal Clubber: **Cavalcade of Fury**, Combat 15 MP, "consumes all your Fury and performs
  multiple savage attacks"). Entry: Muscle 263, 399 HP, 138 MP, **Fury 5/5**. It landed one blow (69) and died.
  🚨 **Two compounding traps explain the five losses:** (a) the loop opened with the routine attack skill and never
  touched the class's burst resource; (b) **losing a fight empties that resource**, so every retry began weaker
  than the one before. ⭐ **Before any wall-like boss, ask what resource your class banks between fights — Fury,
  soulsauce, thralls, a once-a-day nuke — fill it on trash fights, and spend it in round one.**
  📊 **The cleanest measurement of the wall, taken with everything right:** Level 15, **Muscle 254, 386/386 HP**,
  **Astral + Ghostly Shell** up, no debuffs, 124 MP, opening with the class's **elemental** attack and healing at
  55% with poultices that landed (+92 HP). It took **68 then 73 through damage reduction** and killed the
  character **in 2 rounds** — i.e. **~215 HP of swing per round including the heal**. ⇒ **Preparation is not the
  missing piece; raw damage-per-round is.**
  📈 **And grinding levels is a slow lever:** ✅ 60 wins in an ML 160–175 zone moved **Muscle 254 → 258 and max HP
  386 → 392** — a few percent for most of a day's turns, against a champion that out-damages you several times
  over. **Budget a weapon or damage-multiplier upgrade instead of "one more level"**, or park the contest for
  several days.
  At this level the only remaining levers are a much bigger weapon,
  a damage multiplier, or several more levels — not another attempt.
  📉 **Three attempts, three losses, all at ~375 max HP with both shells up** (one-shot from 268 HP · 2 rounds from
  full · a third that stalled on an unusable item and then fell in 2 rounds once it resumed). Where it did not
  simply remove everything, its blows measured **71–74 through damage reduction**. ⇒ **One try per day at most, then
  go raise damage and max HP** — persistence alone does not convert this fight.
- 🐛 **A 35% in-combat heal gate spends your whole healing stack on the warm-ups.** Four poultices went on
  one-round fights that never needed them, leaving nothing for the champion. **Gate in-combat healing at ~70% and
  only for the champion**, or heal between fights out of combat instead.

- When all 3 crowds are gone, the desk offers **choice 1003 opt 4 "Claim your prize"** → **World's Best Adventurer sash** →
  advances to `ns_02_coronation`.

### ✅ Muscle class with mall stat potions — the champions stop being a wall
With the Moxie set (`HANDOFF.md` § stat potions) the **Smoothest** contest registered at **rank #2**, so there was
only one opponent, *Seannery the Conman*, and he died in one round. With the Muscle set still running (Muscle ~1,140),
the Fastest crowd's first fights died in one round each. **The Tasmanian Dervish died in round 1 even after the
potions had worn off** (Muscle 236, ~400 HP; it took ~270 HP from the character). The Fastest contest was entered
with only oil slacks for initiative and got **rank #11**; the Coldest was entered with no gear at all.
Contests, coronation and maze took **~40 adventures**, with no losses.

### Sauceror at the desk (Level 13, potion set still running from The Man)
**Strongest** came up as the stat contest — **Muscle 740 from the potions → rank #2** (one fight: *Mr. Loathing*,
1 round). **Sleaziest** with the oil lamp: 10 fights ending in *Leonard*, all 1 round. **Fastest** with oil slacks:
rank #11 — the warm-ups fell to Saucegeyser, but **two Cheetahman/Magus fights late in the crowd drained MP and HP
and one was lost**, and **the Tasmanian Dervish beat the character twice**: ~350 damage on his first hit through
both Saucespheres, while Saucegeyser did 238. ⇒ For a caster the Dervish is a damage-AND-HP check; keep MP above
~300 between crowd fights and come back with more of both.

✅ **SOLVED for the caster the next day: Mysticality potions.** Hawking's Elixir of Brilliance (+368 Mys),
ointment of the occult (+184) and gr8ness (part of the Muscle set) took Mysticality **234 → 1,062**; with the Muscle
set as well (HP 777) **one Saucegeyser did 573 and the Dervish died in round 1**. ⇒ For a caster the champion is a
spell-damage check — buy Mysticality, not only HP.

### Disco Bandit at the desk (Level 14) — Smartest / Sleaziest / Fastest
- **Smartest** (off-stat Mysticality): **Hawking's Elixir of Brilliance + ointment of the occult + gr8ness took Mys
  118 → 590 → rank #2**; one opponent, *The Mastermind*, 5 rounds. Sleaziest with the oil lamp + Disco Fever → #11;
  Fastest in oil slacks → #11.
- 🏎️ **The Tasmanian Dervish beat a 160-max-HP character in 3 rounds *with* Connery's up.** Re-fought with
  **Connery's + Ferrigno's + tomato juice + Ghostly/Astral Shell (max HP 470, Moxie 655)** → won in 4 rounds.
  ⇒ Buy the potions for the **champion**, not the warm-ups — they last only ~5 turns.
- 🥓 🚨 **The Porkpocket (Sleaziest warm-up) greases your pocket: every weapon attack becomes a THROW of your weapon.**
  A melee knife then does **~5 damage** (*"you'd probably be better off using a ranged weapon like a crossbow or a
  musical instrument"*), so the fight runs to 20+ rounds and is lost — twice, from full HP. ✅ **Fix: bombs (two a
  round, Funkslinging) or equip a ranged weapon before the crowd** (a magilaser blastercannon then carried the
  champion, *Leonard*, in 4 rounds).
- 🏅 **The tower does not advance by itself after the third crowd** — go back to the desk: choice 1003 now offers
  **`Claim your prize`** → *World's Best Adventurer sash* → only then does `ns_02_coronation` appear.
- 🌿 Hedge-maze labels beyond the ones above: step **1011** = **`Do what the man says`** (the other is *Go down the
  manhole*), **1012** = `Follow the left wall`. The coronation's 1022 keeps re-serving after it's answered — harmless
  (no adventure); drive the maze from `ns_03_hedgemaze`, not from `choice.php`.

### Accordion Thief at the desk (Level 15) — Strongest / Stinkiest / Fastest
- Registered straight after The Man with his potion set still up: **Strongest at Muscle 585 → rank #3** (two
  opponents, *Mr. Loathing* last, each 1 round). Fastest and Stinkiest with no gear → #11.
- ⚠️ **The Fastest warm-ups are not trivial unbuffed:** once the potions wore off (max HP 130), a **Kung-Fu Hustler**
  won. Rebuying Connery's + Ferrigno's + tomato (HP 498) → the next four fights, **Tasmanian Dervish included, fell in
  1–2 rounds** to Lunging Thrust-Smack. ⇒ Each potion set covers ~5 crowd fights; plan one set per crowd.
- **Stinkiest at rank #11 (10 opponents: Granola Barbarians, Cheese Wizards, Assassins, champion *Odorous
  Humongous*)** took **two potion sets**. The first set won 5. The 6th fight, an Assassin, ran 16 rounds as the
  potions expired and was lost. The second set won the last 5 in 1 round each. ⇒ **Stop a crowd loop the moment the
  Moxie/Muscle potion effect is gone** (check `effects` before each fight) rather than starting a fight on fumes.
- 🧙 The Crackpot Mystic's choice 664 asks **twice** — answer option 1 both times to get the transfunctioner.

## Step 2 — The SIX tower-door keys  (each consumed at the door)

⭐ **RAID HAGNK'S BEFORE SPENDING A SINGLE TURN ON KEYS.** Key materials and the Daily Dungeon tools all persist
across ascensions, so a second-or-later run usually starts with most of them. ✅ Measured on one such run, all for
**zero adventures**: storage held **64 skeleton bones · 54 loose teeth · 7 stars · 8 lines · 3 star charts** plus
spare **eleven-foot poles, rings of Detect Boring Doors and pick-o-matic lockpicks** — enough to meat-paste the
**skeleton key** on the spot and buy **Richard's star key** the same minute. That is 2 of the 6 locks before the
day's first fight, and the dungeon tools that make each Daily Dungeon run ~6–8 turns instead of 15.
⇒ **Order of work: pull and craft the free keys first, then start the day-gated hero keys, and leave the digital
key (10,000 points) as the long tail.**
| Key | Source | Notes |
|---|---|---|
| **Boris's / Jarlsberg's / Sneaky Pete's** | **Daily Dungeon** → fat loot token → **DA Vending Machine** | 1 token/day ⇒ 3 days |
| **skeleton key** | **skeleton bone (163) + loose teeth (187)**, meat-pasted | `craft.php?mode=combine&action=craft&a=163&b=187` |
| **Richard's star key** | **Hole in the Sky** (beanstalk) | see below |
| **digital key** | **8-Bit Realm** (Treasure House) | **10,000 points**, NOT pixels — see below |

**Hero-key item IDs / DA Vending Machine rows** (`shop.php?whichshop=damachine`, 1 fat loot token each):
Boris's key = **item 282, row 93** · Jarlsberg's = **item 283, row 94** · Sneaky Pete's = **item 284, row 95**.
(Fat loot token = **item 5221**. Buy: `shop.php?whichshop=damachine&action=buyitem&whichrow=94&quantity=1&pwd=`.)

### Richard's star key
- **Farm the Hole in the Sky = `adventure.php?snarfblat=83`** (atop the beanstalk via `place.php?whichplace=beanstalk`;
  81 = Airship, 83 = Hole in the Sky). Its constellation-monsters drop **star (654)** and **line (655)** at a good rate
  (~13 stars + 7 lines in ~15 fights). Monsters die in 2 rounds to Mortar→Cannelloni.
- ✅ **Richard's star key is item 665.** ⚠️ Confirm that id before testing possession — a wrong item id reads as
  *"I already have it"* (HANDOFF § "Verify an item id before you trust it"). Buying it prints *"You place the stars and lines on the chart -- the chart bursts into flames"* and
  consumes 8 stars + 7 lines but **not** the star chart.
- **Craft the key at the star chart shop: `shop.php?whichshop=starchart`, Richard's star key = row 141**
  (`&action=buyitem&whichrow=141&quantity=1&pwd=`). Consumes exactly **8 stars + 7 lines** (the star chart 656 is
  the reusable "tool", not consumed). ⚠️ `inv_use` on the star chart says "not implemented" — you MUST use the shop URL.

### digital key — 8-Bit Realm (⚠️ MECHANIC CHANGED — no longer 30 white pixels)
- Since the **Jan 2023 revamp**, the old "30 white pixels → digital key at the Crackpot Mystic's Shed" recipe is GONE.
  Now you **earn 10,000 "Score" points in the 8-Bit Realm** and claim the **digital key from the Treasure House**.
- **Access:** get the **continuum transfunctioner (item 458)** from the **Crackpot Mystic**
  (`place.php?whichplace=forestvillage&action=fv_mystic` → **choice 664 option 1** "Sure, old man" → he gives it;
  this also opens his pixel-crafting Shed). **EQUIP the transfunctioner** (it's an accessory) → **The Inexplicable Door**
  appears in the Distant Woods → **`place.php?whichplace=8bit`**.
- **Zones by color (snarfblats):** each of the 4 zones is a color, and the **color of the "Score:" text in the charpane**
  marks which zone currently pays **DOUBLE** (+100/win vs +50). The color cycles **every 5 kills**: **black→Vanya's Castle
  565, blue→Megalo-City 566, green→Hero's Field 564, red→Fungus Plains 563.** (Bonus points from init/DA/item/meat need
  300–595% to matter — negligible for us, so it's just +100 in the matching zone, +50 off-color.)
- ✅ **Re-measured on a Level 14 Turtle Tamer, rotating every fight: 10,000 in ~90 fights (~110/fight), 0 losses.**
- ✅ **Measured rotation rate: ~140–170 pts/fight** (samples: 2,400 over 14 fights, then 2,800 over 18).
  ✅ **Re-measured on a Level 14 Muscle class: 3,350 points over 25 fights (~134/fight), 0 losses**, using plain
  weapon attacks (MP spend ≈ 0) and re-reading the Score colour before **every** fight. ⭐ **It is also the right
  place to spend booze adventures at day's end: the 8-Bit Realm is NOT the tower**, so it still works while drunk,
  whereas the tower map refuses you ("Too Drunk!").
  ✅ **Re-measured on a Level 14 Disco Bandit, rotating, plain weapon attacks (no skills): 10,020 in 66 fights, 0 losses**,
  half of them while at the booze cap.
  ⇒ **10,000 from a standing start ≈ 60–75 fights.** (An older ~110/fight estimate is on the low side; the
  ~63/fight figure below is for staying in ONE zone, which is the thing to avoid.) Weapon-attack rounds 1–2 and
  escalate to Cannelloni only if the monster survives — **MP cost is near zero**, which makes this the right zone
  to grind at the tail of a day when the MP battery is spent.
- **⭐ ROTATION TRICK (the whole trick — ~1.7× a fixed zone):** before each fight, read the Score color
  and adventure the matching zone. Detecting the color: the color word (green/red/blue/black) sits right after "Score:" in
  the **fetched** `charpane.php` HTML: the score span carries **`alt='<colour> score - <points>'`**, so
  `/alt='(\w+) score - ([\d,]+)'/` returns both colour and points in one match; OR read the
  **computed** color off the live charpane frame (`getComputedStyle(span.nes).color` — green = rgb(0,128,0)). Staying in one
  zone averages only ~63/fight — rotating is what buys the ~140–170/fight measured above.
- **Combat is cheap:** these monsters are weak — **weapon-attack one-shots most** (round 1–2 attack, escalate to Cannelloni
  only if it survives) ⇒ near-zero MP over 50+ fights. Read the **Score number** from the charpane's second `span.nes`
  (`[...doc.querySelectorAll('span.nes')]` → the `/^[\d,]+$/` one) — a loose regex grabs "Level 14" etc. by mistake.
  **Points PERSIST across days.**
- **Treasure House** = `place.php?whichplace=8bit&action=8treasure` = **choice 1493**: three chests
  **opt 1 [10,000] · opt 2 [20,000] · opt 3 [30,000] Points · opt 4 Leave.** At ≥10k, **option 1 = the digital key**.
  ⚠️ **The button labels are just `Open the first chest` / `second` / `third` / `Leave`** — the point requirements
  sit in separate `[requires 10000 Points]` text, so **match on "first chest", not on "10,000"**. ✅ Claiming it
  costs **no adventure**: *"You pop the chest open to find a key inside it, which is the opposite of what usually
  happens."*
- 🔢 ✅ **The digital key is item 691.** ⚠️ A lookup of the wrong id returns 0 and reads as "not obtained" while the
  key is in the bag — check it by **name**, or confirm the id first (HANDOFF § "Verify an item id").
  (Higher chests = better prizes but irrelevant to the tower.)

### Daily Dungeon (hero keys)
- **Zone = `adventure.php?snarfblat=325`** (inside the Dungeoneers' Assoc., Big Mountains). NOT 322 (that's the Giant castle).
- **1 full run/day** = 15 rooms → **1 fat loot token** from the final chest.
- **Buy these tools once (reusable, ~100 meat each) to skip obstacles for FREE (no adv, no dmg):**
  eleven-foot pole (**6302**), ring of Detect Boring Doors (**6303**, equip it), pick-o-matic lockpicks (**280**).
- **Room-choice handling:** trap = **choice 693 → option 2** (pole); locked door = **choice 692 → option 3** (lockpicks);
  chests (rooms 5/10) = **choices 690/691 → option 1** (open); **final room-15 chest = choice 689 → option 1** ("Open it!").
  ⚠️ **Match the chest labels exactly: 690/691 read `Open the chest`** (· `Go through the boring door` · `Ignore the
  chest`), **not** "Open it" — a rule written as `/^Open it/` stops the run dead on the first chest. Only the final
  689 chest uses "Open it".
  ⚠️ **The ring of Detect Boring Doors displaces an accessory, so take it off after the run** (HANDOFF § "Quest
  gear is a loan") — but it is a *small* loss: swapping the ring for an *amulet of extreme plot significance*
  moved max HP by only ~6.
  🐛 **A debuff and a gear swap look identical in the numbers — read your ACTIVE EFFECTS before blaming gear.**
  ✅ Measured: max HP fell **374 → 288** across a dungeon run that also involved the ring swap, yet restoring the
  displaced amulet gave back only **282**. The real cause was **`Apathy`**, picked up inside the dungeon, which
  also cut Muscle 246 → 185; the gear accounted for ~6 HP of the fall. ✅ **Read `api.php?what=status` → `effects`
  before concluding anything from a stat change.**
  Monster rooms = fight. With tools, a full run ≈ 6–8 adv (only monster/chest rooms cost turns).
  🐛 ✅ **The tool rooms cost NO adventure, so a loop's "3 free encounters in a row ⇒ abort" guard trips on the
  first trap/lock streak** — raise that limit for the dungeon (8 is enough). ✅ Measured: full run in **7 adventures**.
- **DA Vending Machine = `shop.php?whichshop=damachine`.** Hero keys: **Boris's = row 93, Jarlsberg's = row 94,
  Sneaky Pete's = row 95**, each **1 fat loot token**. (Also sells hero-outfit pieces rows 96–98.)
- ⚠️ The 3 hero keys are a "zap group" (zapping one → a different one you lack) but you need all 3 at once, so
  **acquire all 3 separately = 3 daily runs.** Do the Daily Dungeon EARLY each day so it's never wasted.

## Step 3 — Wand of Nagamar  (needed for the **NS's 3rd form**, NOT the walls)
⚠️ **Common misconception (corrected):** the wand is **not** for the Wall of Skin — it's for the **Naughty Sorceress's
third/final form** (must be **in inventory**, not equipped post-NS13; it turns her attacks into harmless anagram objects).
Two ways to obtain it:
- ⭐ **Craft it — check this FIRST, before planning a loss:** meat-paste **ruby W + metallic A → WA**, **lowercase N +
  heavy D → ND**, then **WA + ND → Wand of Nagamar** (three pastes). ✅ Wiki: **the letters, WA and ND are all
  tradeable** (only the wand isn't), so any missing letter is a **mall purchase**, not a quest. Metallic A also drops
  from the Airship's *MagiMechTech MechaMech* and the Giant castle Basement; the letters persist in a previous
  ascension's estate, so **check inventory/storage for all four**. A planned loss to form 3 is only the fallback.
  *(Letters collected for the active run are tracked in `CURRENT_ASCENSION.md`.)*
- **Bear Verb Orgy** (anagram of *Grave Robbery*) — a **noncombat** in **The VERY Unquiet Garves = `adventure.php?snarfblat=58`**
  (The Misspelled Cemetary; regular Unquiet Garves = 21) → pry open Nagamar's coffin → the assembled **Wand of Nagamar**.
  ✅ **Measured, immediately after losing to form 3: the wand took 13 turns in snarf 58.** The choice is **1017
  *Bear Verb Orgy***, and its single option is labelled **`HUG VAPID EGRET`** (the whole encounter is anagrams —
  the label says nothing about digging, so **match the choice NUMBER, not the words**). It hands over the
  assembled **Wand of Nagamar** on the spot. The quest log also flips to *"Frank thinks you can defeat the
  Sorceress using the wand of Nagamar, and suggests searching for it in the Misspelled Cemetary"*, which is the
  cheapest confirmation that the search is live.
  🔑 **This search only UNLOCKS after you have been *defeated by* the NS's 3rd form** — it is the game's safety net for
  arriving at form 3 without the wand. (Before form 3 is reached, the NC will not surface no matter how many fights you run at
  snarf 58 — this is a gate, NOT combat suppression.) Once unlocked it fires on roughly the **11th adventure in the
zone**; that zone is **100% combat**, so it arrives as a *superlikely* override, never as a noncombat roll.

  🚨 **VERIFY POSSESSION FROM THE QUEST LOG, NOT AN INVENTORY SCRAPE.** The wand lands in the **equipment tab
  (`inventory.php?which=2`)**, not the misc tab — a text scan of `which=3` for "Nagamar" reads false while you are
  already carrying it. **~44 adventures were burned grinding for a wand already held.** The authoritative signal is
  `questlog.php?which=1`, which flips to *"You found the wand of Nagamar. Take it back to the Tower and finish off
  the Sorceress!"* ✅ **Re-read the quest log before farming for any quest objective** — one fetch, unambiguous.

## Step 4 — Coronation → Hedge Maze → the 6-key Door → the 5 Tower Levels
- **Coronation** (`ns_02_coronation`) — cutscene, **choice 1020 → 1021 → 1022**, all option 1. Free.
- **Hedge Maze** (`ns_03_hedgemaze`) — ⚠️ **the maze chains from the page you are already on, not from the tower
  map.** After the first answer the next choice is served by `choice.php`, and the tower's action list may briefly
  show nothing — that is **not** "the maze is finished". ✅ **Drive it by answering `choice.php` until a step
  reports `Escape the maze!` (1013)**, and read the *"That's N% of the maze done"* line as the progress gauge;
  only then does `nstower_door` exist.
- **Hedge Maze** (`ns_03_hedgemaze`) — **choice 1005 "Do what Frank says" (opt 1)**; following Frank chains cleanly through
  **choices 1005→1013 with NO fights** (~9 turns). (Opposing Frank = faster but topiary-golem combats.)
  ✅ **Re-verified: exactly 9 turns, 0 fights.** Each turn re-fetches the same `ns_03_hedgemaze` action and answers one
  choice; the labels vary (*"Keep left like Frank says"*, *"Hug the left wall"*, *"Go left"*, …) so **match on
  `/frank|left/i`, not on one fixed string**. It ends at choice **1013 "Escape the maze!"**, after which the action
  disappears from `place.php?whichplace=nstower` and the **door place** becomes the next step.
- **The 6-lock Door** = its own place **`place.php?whichplace=nstower_door`** — actions **ns_lock1..ns_lock6** (fetch each;
  each consumes the matching hero/other key) then **ns_doorknob** to open. Free (no adv).
  ✅ **You do NOT need all six keys at once — locks open INCREMENTALLY and permanently.** Fetch each `ns_lockN` as
  soon as you own its key; the lock vanishes for good and the remaining ones wait.
  🚨 **But the door PLACE does not exist until the contests, coronation and hedge maze are done.** ✅ Verified:
  with 4 of the 6 keys in hand but the contests still unfinished, `place.php?whichplace=nstower_door` answers
  **"Uh Oh! Invalid place."** ⇒ **collecting keys early is fine and costs nothing, but you cannot bank lock
  progress ahead of Step 1** — don't plan a day around "open the locks I already hold". Since the hero keys are
  day-gated, open the four non-hero locks the day you get them and let the last one sit. **Reading the door's
  `alt=` list is the cheapest progress check** — an opened lock disappears from it, so a door showing only
  `Doorknob` + `Sneaky Pete's Lock` is 5/6 done.
  **Lock → key mapping** (verified): lock1 = Boris's · lock2 = Jarlsberg's · lock3 = Sneaky Pete's ·
  lock4 = Richard's star key · lock5 = digital key · lock6 = skeleton key.

### 🥧 Hero-key shortcut: the key lime pies (skips a Daily-Dungeon day, for meat)
Frank's hint names the alternative: each hero key also comes from eating the matching **key lime pie**
(**Boris's = item 513 · Jarlsberg's = 514 · Sneaky Pete's = 515**; the plain **key lime = item 512**). Each costs
**~6,000–6,800 meat** in the mall and is a normal **size-4 food worth 14–16 adventures**, about as good as the
best everyday food, so it replaces a meal rather than wasting stomach. Worth it whenever you can afford it and
want to collapse the **3-day** hero-key wait. If you are going to run the Daily Dungeon that day anyway, the token is free — skip the pie.
- **The 5 tower levels.** ⚠️ The action's LEVEL number increments as you climb. ✅ **Verified full chain:**
  `ns_05_monster1` (skin) → `ns_06_monster2` (meat) → `ns_07_monster3` (bones) → **`ns_08_monster4` (mirror)** →
  `ns_09_monster5` (shadow) → `ns_10_sorcfight` (the NS) → `ns_11_prism` (free the King).
  Don't hard-code these — **read `place.php?whichplace=nstower` for the action that's currently live**; only one is.
  - **Wall of Skin** (`ns_05_monster1`): 50 HP, 100% dmg-resist, can't stun, kill in <5 turns. ⚠️ NOT the wand.
    **✅ Use a beehive as a combat item = instant kill.** Beehive = item **7969**, from **The Black Forest (snarf 405)**:
    choice **923 opt 1** (blackberry patch) → **924 opt 3** (buzzing sound) → **1018 opt 1** (keep going) → **1019 opt 1**
    (beehive), ~3 turns. In the fight: `fight.php?action=useitem&whichitem=7969`. (Alternatives if no beehive: Glover
    familiar + weapon attack; multi-source damage familiars; passive-damage skills. Raising max HP does NOT help — %-based.)
  ✅ **Turtle Tamer, Level 14: the whole floor in ~9 turns** — beehive one-shot · Wall of Meat ×5 (178–232 meat
  each, 4 rounds each with Thrust-Smack) · **electric boning knife dropped on the first Castle Ground Floor turn once
  the Wall of Bones was live** (17 turns there the day before, without the boost, found none) · mirror gazed ·
  Shadow in 4 rounds (poultice 103 · oil 255 · provoke · poultice 96).
  - **Wall of Meat** (`ns_06_monster2`): **700 HP**, hits ~15% max HP/round. Kill with Mortar→Cannelloni, but you must
    **re-fight it until it has dropped 1,001 total meat** — ✅ measured **6 kills / 1,185 meat** (~197 each, 3–4 rounds
    per kill) with no +meat bonus; budget 5–6 fights. The tower action stays put until the total is reached. Full HP+MP
    between kills. (A high **+Meat%** bonus reduces the number of kills.)
  - **Wall of Bones** (`ns_07_monster3`): only **GROUP/AoE damage** works — single-target spells (Cannelloni) make it FULLY
    HEAL. **✅ electric boning knife (item 7970) = instant kill** (`fight.php?action=useitem&whichitem=7970`). Get it from the
    **Castle Ground Floor (snarf 323)** → "Home on the Free Range" **choice 1026 opt 2** ("investigate the noisy drawer"); the
    NC is boosted to 3 copies once tower level 3 is unlocked, so it drops in ~1 turn.
    ✅ It can also come **before** the tower: on another character the **first** *noisy drawer* (turn ~10 on the Ground
    Floor, tower walls not yet reached) gave the knife. Unboosted it's luck — but the farm pays ~150 meat/turn anyway. (Stuffed Mortar Shell 3007 is also group
    damage but only once/fight.)
  ✅ **Walls re-verified end to end on a Level 15 Muscle class, 8 adventures total, 0 losses:** beehive
  **one-shot** the Wall of Skin · **5 Wall of Meat kills** at ~200 meat each (204/210/202/210/194 = 1,020) cleared
  the 1,001 threshold, **4 rounds per kill** with an ordinary attack skill · electric boning knife **one-shot** the
  Wall of Bones · mirror gazed. ⇒ **the walls are a shopping problem, not a combat one** — carry the beehive and
  the boning knife and the whole floor costs ~8 turns.
  ⭐ **Gazing also pays:** *Confidence!* took max HP **399 → 465** on this character, which is exactly what the
  Shadow (next) converts into damage.
  - **Mirror** (`ns_08_monster4`) — not a fight: **choice 1015 opt 1 "Gaze into the mirror"** — costs 1 adventure, grants **Confidence! (∞)**. ⚠️ **Do NOT "Break it"** (free, but gives the
    Sorceress **stun+stagger immunity and higher HP**).
  - **Shadow** (`ns_09_monster5`) — *a Shadow [your class]*, **~395 HP**.
    🚨 **ALL SKILLS ARE BLOCKED, not just attacks** — *"You find yourself unable to use any of your skills
    against your shadow."* A healing **skill** (Pastamancer: Cannelloni Cocoon 3012) therefore does **nothing**
    and wastes the round. **Healing ITEMS only.**
    🎯 **The mechanic: damage dealt = HP actually restored**, capped by your current deficit. Two consequences:
    - **Max HP is the weapon.** Raise it before entering (buffbot **Ghostly Shell + Astral Shell** measured
      +44 max HP ⇒ +44 damage per full heal). More max HP = fewer items needed.
    - **You must be hurt before you can hurt it.** Healing at full HP heals 0 and deals 0. **Let it hit you,
      then heal.** A round spent provoking (`fight.php?action=attack` — it always dodges) is not wasted.
    ✅ **Re-verified on a Muscle class at 465 max HP — 6 rounds, no skills used at all:**
    `provoke → massage oil (dealt 170) → provoke → massage oil (170) → provoke → filthy poultice (89)` = **429
    damage**, which killed *a Shadow Seal Clubber*. It hit for a flat **170–171 every round**, so each full-HP
    provoke round created exactly the deficit the next heal converted into damage.
    ⇒ **Two oils plus one poultice is the whole kit at this max HP**; more max HP means fewer items, since every
    heal is capped by the deficit.
    🐛 **A win here may not print "You win the fight!"** — the kill text is *"Your shadow writhes in agony…"*, so a
    loop testing only for the win string reports UNCLEAR. **Confirm by re-reading the tower's live action**
    (it advances to `ns_10_sorcfight`), not by the fight text.
    ✅ **Verified kill, 5 rounds, from ~362 max HP:**
    `oil (heals/deals 159) → provoke → oil (159) → provoke → poultice (94)` = **412 damage**.
    ⇒ **Kit: 2 × scented massage oil (2438, ~2,000 meat each) + a few filthy poultice (2369, ~170).**
    ⚠️ Its hit scales — an opening round of ~294 damage was observed. Never enter below full HP.

## Step 5 — The Naughty Sorceress + King Ralph  ✅ (verified in-game)
🚨 **She removes EVERY effect when the fight starts** — buffs, mall stat potions and shells alike. ✅ Measured:
Muscle 1,010 and HP 1,606 going in, Muscle 280 and HP ~465 after round 1, with an empty effects list. ⇒ **Don't buy
potions or cast buffs for her**; rely on base stats, gear and combat-legal healing items. (They still matter for the
crowd champions and the Shadow.)
✅ **Level 14 Turtle Tamer, Muscle ~280 (unbuffed), plain attacks:** form 1 in **3 rounds** (25–42 a round), form 2
in **4–14 rounds** (34–53 a round, gauze garters/poultices at 60%), Spirit Vacation between forms. Form 3 without
the wand served choice 1016 straight away; **the wand took ~12 turns in snarf 58**, the rematch restarted at form 1,
and with the wand held form 3 resolved itself.
Fight the **Naughty Sorceress (3 forms)** at `place.php?whichplace=nstower&action=ns_10_sorcfight` — ONE continuous combat
(re-entering the action resumes it; a loss restarts it from form 1). Forms are "The Naughty Sorceress" → "(2)" → "(3)". Notes:
- **Form 1** falls easily to Mortar→Cannelloni. **Form 2 is the wall** — she **blocks ~half your spells** and her big nuke
  ≈ your full maxHP. Winning recipe:
  - **Enter at TRUE full maxHP** (rest until Beaten Up fully clears; verify) — at reduced maxHP her nuke one-shots you from ~90%.
  - **Read fresh HP each round via `api.php?what=status&for=CC${tick++}`** (varying `for=`; the fixed string caches — see HANDOFF).
  - **Entangling Noodles (3004) stun** to open (she IS stunnable if you *gazed* at the mirror; the stun decays after ~14 uses)
    then **Cannelloni (3005) every round** — **her block rate falls with every loss** (down to ~30% after several losses), so
    nukes land almost always. **Heal at <65% with filthy poultice (2369)**, scented massage oil (2438) at <35%.
  - **Bring a BIG MP battery** (60–80 MMJ) + ~40 torpedoes — running dry mid-grind is what stalls this fight. Enter FULL MP.
- **Form 3 requires the Wand of Nagamar in inventory** (see Step 3). Without it you get defeated by form 3 — which is what
  **unlocks the Bear Verb Orgy** wand-search. So the intended order is: reach form 3 → lose → get the wand → return and win.
  ✅ **With the wand held (NOT equipped), form 3 resolves by itself** — no item to use, no special action; the tower
  simply advances to **`ns_11_prism`**.

### 🚨 SHE BLOCKS SKILLS — AND THE TELL IS THAT YOUR MP NEVER MOVES

**The Sorceress's signature defence is blocking the skill you tried to use**: *"You prepare to use that skill, but
when you look up again, the Sorceress is gone. 'Back here,' she says from behind you"* / *"she suddenly throws you
off by blowing you a kiss… you forget to complete your"*. **The round is consumed, the skill is not.**

✅ **Measured, and it is the cheapest possible diagnostic: 20 rounds against form 1 with MP frozen at 161/178 the
entire time.** No MP spent means no skill ever resolved — the loop was feeding her blocked skills and taking
40-odd damage a round for nothing, until the 30-round cap. A **plain `fight.php?action=attack` went through on the
first try.**
⇒ **Against her, swing rather than cast** (a Muscle class whose Muscle exceeds her **Defense 211** hits reliably),
and **treat "MP unchanged across several rounds" as proof your actions are being blocked**, not as a healthy loop.
⇒ Her stats: **HP 400 · Attack 190 · Defense 211 · Initiative ∞** (she always acts first).

🚨 **TOP UP BETWEEN FORMS — the series does not heal you, and form 2 hits far harder than form 1.** ✅ Measured
failure: form 1 died in **2 plain-attack rounds**, and the loop walked straight into form 2 at **170/402** because
it re-entered from the previous page without healing. Form 2 hit **52–56 per round**, so a 45%-of-max heal gate
never fired before she closed the gap: 170 → 114 → 59 → 7 → dead, **with 8 poultices unused in the bag**.
✅ **Two fixes, both cheap:** (a) **re-enter each form only after verifying full HP** (the tower action is still
there; healing between forms does not break the series); (b) **set the in-combat heal gate to ~65% of max**, since
she removes ~14% of a 400-HP pool every round and an item heals ~90.

### ✅ FULL CLEAR ON A MUSCLE CLASS — plain attacks, garters, and the wand

**Level 15 Seal Clubber, Muscle 263, 402 max HP, no buffs beyond the buffbot shells.** The whole three-form fight
was won with **`fight.php?action=attack` every round** and an in-combat heal at ~65%:
- **Form 1: 3 rounds**, taking 41–42 per round.
- **Form 2: 8 rounds**, taking **50–55 per round** — a *gauze garter* (2402) or *filthy poultice* (2369) whenever
  HP fell below ~65% kept pace comfortably; entry at full HP is what makes this survivable.
- **Form 3: resolved by itself** with the **Wand of Nagamar merely HELD** (not equipped) — no item to use, no
  round spent, the tower simply advanced to `ns_11_prism`.
- **`ns_11_prism`: free** — *"You shout 'Hi-keeba!'"*, the prism shatters, **King Ralph XI is freed and the astral
  gash opens.** The quest log's *Ultimate Final Epic Conflict of the Ages* moves to completed.
⇒ **A melee class does not need the caster playbook here at all** — no stun, no nukes, no big MP battery. What it
needs is: her Defense (211) under your Muscle, **skills avoided because she blocks them**, full HP at the start of
each form, and ~15 combat-legal heals.

### ✅ Re-verified on a MUSCLE class — form 1 is trivial at this level

**Level 15 Seal Clubber, Muscle 263, 465 max HP (mirror gazed), Fury 5/5, Astral + Ghostly Shell.**
**Form 1 died in 5 rounds** opening with the Fury spender (**Cavalcade of Fury**) then **Furious Wallop**, and she
took the character from 465 to only ~405 — **22–29 damage a round**, no healing item needed. ⇒ The
"she blocks ~half your spells / bring 60–80 MMJ" warnings below describe an under-levelled caster; a melee class
arriving with a full Fury meter should not plan the fight around them.
⚠️ **Between forms the tower's action list goes EMPTY** (the *"Uh oh."* cutscene). That is not a loss and not a
finished fight — **re-fetch `ns_10_sorcfight` to meet the next form**, and test pages with `/<form name=attack/`
because the cutscene pages false-negative on the usual checks.
✅ **Form 2, same character: 9 rounds, won, no crisis** — she hit for a steady **34–38 a round** (465 → ~240 at
the worst), one poultice mid-fight, Fury spent in the first two rounds and the rest on the everyday attack skill.
🚨 **Form 3 without the wand ends the climb for the day, by design:** it beat the character to **0 HP and Beaten
Up**, and the game then serves **choice 1016 "Frank Gets Earnest"** — a one-option cutscene that **blocks every
other action until answered**. Answer it, clear Beaten Up, and go get the wand (Step 3); the loss is the intended
trigger for the *Bear Verb Orgy* search, not a mistake.

### ✅ Verified full clear — and a scaling caveat on the warnings above

At **base Mysticality ~260 with a Vampieroghi thrall**, the whole fight was far milder than the notes above
(written at ~120 Mys) imply: **form 1 = 4 rounds, form 2 = 6 rounds, zero healing items used, HP never below
~275/318.** Opening with **Entangling Noodles (3004)** then **Cannelloni (3005)** every round was enough; the
"blocks half your spells / bring 60–80 MMJ" warnings describe an under-levelled character. **Total MP for
forms 1+2 ≈ 45.** Budget by your own stats, not by the worst case.

⚠️ **The fight is resumed by RE-ENTERING `ns_10_sorcfight` after each form** — each form ends with *"Uh oh."*
and the tower action list goes momentarily empty. That is not a loss; fetch the action again.

⚠️ **`inFight()` false-negatives in the tower.** The form-3 page and the post-form cutscenes contain neither
`whichskill` nor "Attack with your weapon", so a helper testing only for those reports "no fight" on a page that
*is* one. ✅ **Test for the combat form instead: `/<form name=attack/`.**

### ✅ Sauceror (Level 14) — the whole fight on base stats plus GEAR
She strips every effect, so a caster's borrowed HP disappears (max HP ~145). ✅ **Equipment is not stripped:** giant
cactus quill (+30 HP), keg shield (DR 11, DA 50), reinforced beaded headband (+40 HP), black greaves (DA 30),
walrus-tusk earring (+10), big red clown nose (+7) → **max HP ~250 with DA 80 / DR 11** — check base Muscle/Moxie
against each requirement (124/128 here). Saucegeyser landed **136–175** a cast; she hit ~45–60 through the gear.
Three losses before the gear swap (her blocks show as MP that never moves), then form 1 in 3 rounds, form 2 in ~13
with poultices at 50%, form 3 lost → **wand in ~12 Misspelled Cemetary turns** → rematch won.
🐛 **Heal AFTER loading the tower page, not straight after a form:** a Cocoon cast right after the *"Uh oh."*
cutscene did nothing, and form 2 began at 93/227. Load `place.php?whichplace=nstower`, then heal, then verify HP.
🐛 Keep a real MMJ stock: with none left, an in-combat "use MMJ" round is a silent no-op and the fight stalls.

### ✅ Disco Bandit (Level 14) — bombs, two a round, and she never lands a hit
She strips every effect (max HP 643 → 202, Moxie 537 → ~200), and skills are blocked — but **combat items are not
skills**. With **Ambidextrous Funkslinging, a beer bomb + water pipe bomb every round**: **form 1 in 5 rounds, form 2
in 16, HP 202/202 the entire time**, then form 3 resolved itself (wand held) → `ns_11_prism`. ~42 bombs at ~300 meat;
16 garters + 9 poultices carried, none used. Re-enter `ns_10_sorcfight` while the tower list is blank between forms.
✅ **The wand was crafted, not won by losing:** ruby W + mall metallic A (258) → WA, lowercase N + heavy D → ND, WA + ND.
Each paste needs a **meat paste** in inventory (buy a few; `craft.php` answers *"You don't have any meat paste"*).

### ✅ Accordion Thief (Level 15) — the same bomb line, 13 rounds
Beer bomb + water pipe bomb every round at base stats (max HP 185, Moxie ~218): **form 1 in 6 rounds, form 2 in 7, 19 HP
lost in all, no healing item used**, form 3 resolved itself with the wand held. Only **16 bombs were used**, so buy
~25, not 40+.
- 🐛 **Form 2 starts in the same combat: there was no gap to heal in.** After form 1 the skill call answered
  *"in a fight"* and the tower page served *The Naughty Sorceress (2)*. Enter form 1 at full HP and heal with items
  in combat; a script must fetch `fight.php` first and carry on from there.
- 🐛 `inventory.php` can't be read mid-fight, so check for the wand **before** entering.

### 🧱 The walls as a Disco Bandit (Level 14, no +meat)
- **Wall of Meat lost twice on the dance combo alone** (dances do ~7–15 to it). ✅ What works: **Connery's first**, then
  **Disco Shank (~195) · Face Stab (~140) · Disco Inferno (~90)**, then *ranged* weapon attacks (magilaser) on that Moxie —
  **8 rounds a kill, ending ~48 HP**; 4 kills cleared it. Buy one Connery's per kill.
- **Shadow at 638 max HP: 4 rounds, 2 massage oils** (provoke → oil → provoke → oil; it hit for ~200). Cannelloni
  Cocoon healed **589 in one cast** at that max HP — the cheap way to reach "full" first.

### 🧱 The walls as an Accordion Thief (Level 15)
- **Wall of Skin:** beehive one-shot (Black Forest: 923 → 924 → 1018 → 1019, 5 turns).
- **Wall of Meat lost unbuffed:** Lunging Thrust-Smack did **13–15** at base Muscle ~140. ✅ On Ferrigno's + tomato +
  Gr8ness + Connery's (Muscle 626, HP 669) it did **~219 a cast, 3 rounds a kill; 4 kills = 1,207 meat** (Polka of
  Plenty up). One potion set covers the whole wall.
- **Electric boning knife:** the Castle Ground Floor also serves the other giants' rooms as choices (**672, 673, 674**;
  e.g. *Look Under a Pile of Junk* / *Seek the Egress Anon*). A chooser that only knows 1026 stops on them. ✅ Take
  1026 option 2 and walk out of everything else (*Egress / Get out / Go out the Way You Came In*). The knife came on
  the 3rd turn.
- **Shadow at 558 max HP (Ferrigno's + tomato + Confidence!): 5 rounds** — oil (+190) · provoke · oil (+187) · provoke
  · poultice (+120). It hit for ~187. Two oils and one poultice is enough at that max HP.

### 🏁 Step 6 — free the King
`place.php?whichplace=nstower&action=ns_11_prism` → *"Hi-keeba!"* → the prism shatters, **King Ralph XI** is
freed and **the astral gash opens**. No adventure cost, no choice to answer. ✅ **You may free the King while
drunk** — but ⚠️ **you cannot fight your way up the tower while drunk** (the map shows "Too Drunk!"), so the
entire climb must happen BEFORE the day's DRINK step.
- Letting her beat you up lowers her block rate (down to ~30% after several losses); high buffed **Mysticality** reduces her spell blocks;
  **Ambidextrous Funkslinging** lets your familiar act unless she blocks each item separately.
- Beat form 3 → **break King Ralph's prism** to free him → quest complete → the **astral gash** opens → **ascend**
  (go Softcore first, not Casual — see `ascension.md`).

## ⏳ Progress tracker
**Current key/wand/contest progress for the active run lives in `CURRENT_ASCENSION.md`** — this file stays
run-agnostic (the reusable walkthrough only).
