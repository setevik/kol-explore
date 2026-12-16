# Accordion Thief — class notes (Moxie)

> Idempotent class reference. Current-run state lives in `CURRENT_ASCENSION.md`. Sibling class: Disco Bandit
> (same guild — the Department of Shadowy Arts and Crafts — and the same store, `guildstore1`).

## Start of a run

- **Starting kit (in the equipment tab, NOT worn):** *mariachi hat* (4718), *stolen accordion* (11), *old sweatpants*.
  ✅ A freshly reborn character's charsheet shows an **empty Equipment block** — equip the kit before the first fight.
- **Starting skills:** **Moxie of the Mariachi** (6000, noncombat, 1 MP: *Mariachi Mood* +1 Moxie +3 HP) and
  **Sing** (combat, 0 MP, shows `(P)`). Level 1 = **Moxie 3, max HP 5, MP 1**.
- 🩹 **Early healing:** the Cocoon needs 20 MP and nothing else heals at 1 MP, so **rest at the campground**
  (`campground.php?action=rest`, 1 adventure — at max HP 8 it fills you) until restoratives are affordable.

## Guild

- **Challenge (Shifty): "steal your own pants"** — identical to the Disco Bandit's: the **Sleazy Back Alley (112)**
  noncombat **542 `Yoink!`**. ✅ Arrived after ~6 alley turns. Re-equip your pants afterwards (the gag empties the slot).
  Alley noncombats on the way: **108** *Aww, Craps* → `Walk away` · **21** *Under the Knife* → `No thanks!`.
- **Trainer (Lefty), POST `action=buyskill&skillid=<whichskill − 6000>`.** ✅ Measured prices: Level 1–2 = 125/250,
  L3 = 500, L4 = 750 (the standard ladder).

| Lvl | Skill | whichskill | Type / MP |
|---|---|---|---|
| 1 | The Moxious Madrigal | 6004 | Buff, 2 (+10 Moxie) |
| 1 | Dissonant Riff | 6029 | Combat, 2 — damages + weakens (the early opener) |
| 2 | The Magical Mojomuscular Melody | 6007 | Buff, 3 |
| 2 | Cadenza | 6030 | Combat, once per fight, accordion-specific |
| 3 | Cletus's Canticle of Celerity | 6005 | Buff, 4 (+20% init) |
| 3 | Crab Claw Technique | 6031 | Passive — accordion attacks more accurate |
| 4 | The Power Ballad of the Arrowsmith | 6008 | Buff, 5 (+10 Muscle, +20 HP) |
| 4 | Accordion Bash | 6032 | Combat, 5 — stun |
| 5 | The Polka of Plenty | 6006 | Buff, 7 (+50% meat) |
| 5 | Accordion Appreciation | 6033 | Passive — double accordion enchantments |
| 6 | Jackasses' Symphony of Destruction | 6012 | Buff, 9 |
| 6 | Concerto de los Muertos | 6034 | Combat, 8 |
| 7 | Fat Leon's Phat Loot Lyric | 6010 | Buff, 11 (+item) |
| 7 | Five Finger Discount | 6035 | Passive |
| 8 | Brawnee's Anthem of Absorption 6009 · Suspicious Gaze 6036 | | ✅ POST skillid 9 / 36 |
| 9 | Psalm of Pointiness 6011 · Bawdy Refrain 6037 | | ✅ POST skillid 11 / 37 |
| 10 | Stevedave's Shanty 6013 · Thief Among the Honorable 6038 | | ✅ POST skillid 13 / 38 |
| later | Ode to Booze 6014 · Sonata of Sneakiness 6015 · Carlweather's Cantata 6016 · Ur-Kel's Aria 6017 · Aloysius' Antiphon 6003 · Sticky Fingers 6039 · Cone of Zydeco 6040 · Master Accordion Master Thief 6041 · Knowing Smile 6042 · Mariachi Memory 6043 | | |

## Combat at Levels 1–4

✅ **Dissonant Riff (2 MP) round 1, then stolen-accordion attacks:** Sleazy Back Alley, Outskirts (114), Spooky Forest
and the Tavern cellar — **~45 wins, 0 losses, Level 1 → 4** with campground rests as the only healing. Set the engine's
openers with `window._openers = [['6029',2]]` (see `tools/engine/fight.js`).
- **Outskirts noncombats (114):** **111** *Malice in Chains* → `Serve your sentence` (✅ costs a normal turn; `Plot a
  cunning escape` was silently refused and left the choice open) · **113** → `Abscond with some goodies` · **118**
  *When Rocks Attack* → `"Sorry, gotta run."`.

## Levels 4–5: Boss Bat and leveling

- **The Power Ballad of the Arrowsmith (6008) is the HP fix:** max HP 16 → 46 at Level 5. Cast it right before a
  boss — it is short. A Level 5 Accordion Thief at 17 max HP **lost to the Boss Bat on attacks alone**; with the
  Ballad + Moxious Madrigal, then **Accordion Bash (6032) → two bombs per round** (Ambidextrous Funkslinging), he died
  in 4 rounds. Beefy bodyguard bats fell to Bash/Riff + attacks.
- **Guano Junction (31)** with the Pine-Fresh air freshener: 18 wins / 0 losses, 1 sonar + screambat walls → Lair
  open in ~18 turns. The freshener's Mysticality 10 requirement is checked against **buffed** Mysticality.
- **Haunted Kitchen (388)** at Level 5 with Dissonant Riff + attacks: **69 wins / 0 losses**, ~4.3 raw Moxie per
  turn — base Moxie 21 → 28 in one day, clearing the Knob's base-25 gate. Kitchen noncombat **893** → `Refuse to Take
  the Heat`.
- **Harem (259) is the Level 5–7 zone:** 82 wins / 0 losses with Dissonant Riff + attacks, ~5 raw Moxie per turn
  (base 28 → 37 in one day). Drops the disguise pieces and perfume as you go.
- **Knob Goblin King:** harem disguise + perfume, Power Ballad + Cletus + Madrigal up (max HP 55), then **Accordion
  Bash → two bombs** (`_bombIf=/Knob Goblin King/`) — dead in 2 rounds at Level 6.
- **Friars groves at Level 7:** keep Power Ballad recast between fights (heal override rests until MP ≥ 12, then
  casts 6008) and open with Bash → Riff — all three ritual items, 29 wins / 0 losses. At Level 6 Hellions won twice.
- **Song limit:** with Ballad, Madrigal and Cletus running, a fourth song (Brawnee's Anthem) did not land. Expect to
  hold **three songs at once** and choose them for the fight.
- ⚠️ **The stolen accordion is two-handed** — no off-hand. For an off-hand item (the oil lamp at A-boo Peak) swap to a
  one-handed weapon and lose the accordion skills (Accordion Bash needs an accordion; Dissonant Riff does not).
- **Funkslinging + torpedoes beats Defense gates:** item damage ignores the monster's Defense, so Groar (Def 108)
  died in 5 rounds to two photoprotoneutron torpedoes per round while plain swings would have missed.
- **eXtreme Slope noncombats** (the AT chooser used): **15** → `Let irony take its course` · **16** → `Flee in terror` ·
  **17** → `Give him some boarding tips` · **575** → `Open the bag`. 56 wins / 0 losses there at Level 10 in normal gear; Level 10 → 11 took **62 more wins, 0 losses** (717 Moxie substats). ✅ Meat farming there with **Polka of Plenty**
  (6006; 4 casts = 20 turns, recast between chunks): **102 wins, 0 losses, +5,617 meat** at Level 12.
  💰 **The drops are worth more than the meat:** eXtreme scarf/mittens and snowboarder pants autosell ~105–110,
  sk8board 80, gr8ps 59, t8r tots 58. A stockpile from several days of Slope farming sold for **+15,000** in one
  autosell — sell it before deciding the day is too poor for potions.
- **L12 trainer:** Ode to Booze (skillid 14) and Cone of Zydeco (40), **7,500 meat each**. ✅ Later rack: Level 13
  Sonata of Sneakiness (15) and Master Accordion Master Thief (41) **10,000** each; Level 14 Carlweather's Cantata (16) and
  Knowing Smile (42) **12,500**; Level 15 Ur-Kel's Aria (17) and Mariachi Memory (43) **15,000**.
- ✅ **Ode to Booze (6014):** 50 MP, needs an accordion, **5 turns per cast**. Each drink uses up turns equal to its
  drunkenness and gains +1 adventure per turn used. Meade (5 drunk) went +19 / +21 / +21 under it. A 19-drunk night
  takes 4 casts (~200 MP; Mountain Stream sodas from the Slope cover it) for **+19 adventures**. Recast before each
  drink so the drink's size is covered.

## Levels 13–15: bosses and the tower

- **The mall potion set is the class's boss plan:** Connery's + Ferrigno's + tomato juice (+ Gr8ness at its first-of-the-day
  price) takes Moxie ~200 → 700–950, Muscle ~140 → 450–625 and max HP ~180 → 500–670, for ~5 turns. Under it **Lunging
  Thrust-Smack** does 219–517; without the Muscle potions it does ~13. The contest
  champions and the Wall of Meat fell to it; Ed and The Man were also fought on this set.
- **The Naughty Sorceress strips the potions and blocks skills**, so there the damage is two bombs a round.
- Details: `island-war.md` (The Man) and `naughty-sorceress-tower.md` (contests, walls, Shadow, Sorceress).
