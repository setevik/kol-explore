# Crimbo — the December event

> Run-agnostic. ✅ = verified in-game; 📖 = official wiki via search snippets only (the wiki refuses automated
> page fetches), so treat dates and zones as a pattern from a past year, not a promise.

## Advent calendar (campground, from December 1)

- ✅ `campground.php?action=advent` shows the doors; each is `campground.php?preaction=openadvent&whichadvent=N`.
  Free, no adventures, works while falling-down drunk and after the King is freed.
- ✅ **Missed doors can be opened late.** 12 unopened doors (1–12) all paid out in one visit on December 12.
  The wiki says days don't carry over 📖 — that is out of date. Still worth opening daily, while prices are high.
- ✅ The 2026 treats are potions, **50 adventures** each:

| Treat | id | Effect | Doors |
|---|---|---|---|
| peppermint residue | 12457 | Damage Absorption +100 | 3, 5, 8, 9, 12 |
| cookie ashes | 12456 | Maximum HP +100% | 1, 4, 6, 10 |
| sublimated cocoa | 12455 | +2 resistance to all five elements | 2, 7, 11 |

- ✅ **They sell for far more than they look:** autosell 25, but the cheapest mall listings on December 12 were
  ~31,000 / 31,500 / 27,000. Never autosell them. Asking prices are not proof of a sale — check what actually sold.

- ✅ **Treat prices fall fast as doors keep opening.** Cheapest asks on Dec 12 → Dec 14: residue 31,000 → 20,000,
  ashes 31,500 → 25,000, cocoa 27,000 → 16,250. Sell early or not at all.

## Selling without a mall store

- ✅ **Flea Market** (`town_sellflea.php`, GET `pwd, whichitem, sellprice, selling=Yep.`): one item per listing, 10 meat
  to list, 1% commission, 100,000 maximum, returned unsold after **48 hours**. Several listings can run at once.
  ⚠️ **Few buyers:** six treats priced 1,500–2,500 under the cheapest mall ask sold **none in 44 hours**. Removing a
  listing (the `[remove]` link on `town_sellflea.php`) returns the item at once; the 10-meat fee is lost.
- ✅ **A mall store costs 50,000 meat** (`managestore.php`). Worth it only with a stack to sell: ten-leaf clovers listed
  from ~2,095 each on the same day, and autosell is worthless for them.

## Crimbo 2026: Crimbo Island and the Endless Hell Labyrinth ✅

- **Opened December 15** as a new main-map link, `place.php?whichplace=crimbo26` (Crimbo Island). Inside: Tammy (story),
  Abuela's chrysalis (flavor), a leaderboard of **Helletite Shards** contributed, the **Demonic Store**
  (`shop.php?whichshop=crimbo26`) and **A Hole Leading Directly To Hell** (`action=crimbo26_hole`).
- **The hole is a shared map** that all players dig through. It's built by page JavaScript; the page's **Accessible Mode**
  button lists everything reachable: fight rooms, points of interest and dig spots. Read it by loading the hole in a hidden
  same-origin iframe, clicking that button, expanding every `button[data-g]` group and reading the `<a>` links.
  Endpoints: `crimbo26.php?action=poi&pos=X,Y` (opens a POI, **free**), `action=adventure&pos=X,Y` (fight, 1 adventure),
  `action=digchoice&pos=X,Y`, `action=leave` (call after each POI).
- **Points of interest**, each a choice (submit `choice.php` with `whichchoice`, `option=1`):

| POI | whichchoice | Cost | Result |
|---|---|---|---|
| Meat Mound | 1646 | 1 adventure | **1,000 meat**, every time (254 of 254) |
| Gem Vein | 1647 | 1 adventure | **~4 gems** of the room's element |
| Giant Vein of Gems | 1658 | 1 adventure | **100 gems on Dec 16, 400 on Dec 17, 700 (hematite) on Dec 18, 300 (diamond) on Dec 19, 800 (amethyst) on Dec 20, 800 (sapphire) on Dec 21, 900 (emerald) on Dec 22, 300 (ruby) on Dec 23, 400 (hematite) on Dec 24, 200 (diamond) on Dec 25, 200 (diamond) on Dec 26 and Dec 27, 900 (diamond) on Dec 28, 300 (diamond) on Dec 29 and Dec 30, 100 (diamond) on Dec 31, 500 (diamond) on Jan 1, 400 (diamond) on Jan 2** of the room's element. **One "bonanza" per player per day**; later ones say so and cost nothing |
| Pile of Hot/Cold/... Gems | 1652 | 1 adventure | **~20 gems** (18–28). Needs that element's resistance: 14 up to 38, varying per pile; the page says how much. Opening is free, so skip the ones you can't take |
| Hot/Cold/Sleaze/Stench/Spooky Tub | 1646 | 1 adventure | a 100-turn resistance effect (Waters of Acheron / Lethe / Cocytus / Pyriphlegethon / Styx). All five together gave 18–38 in every element: enough for most piles. The roll is random per soak: on Dec 21 one soak gave only 17–34 and most hot/spooky piles were out of reach, so **re-soak when a round skips a lot**. ✅ A second soak always **stacks the turns** (95 → 190). It does **not always change the resistances**: Dec 30 it went 23–40 → 46–52, but on Jan 2 two soaks over a live 37–50 set left it the same (at most +1). Worth one try on a bad soak; don't pay 5 adventures to improve a middling one |
| Portals / Doorways (A Tear in the World) | 1651 | free | moves you somewhere else in the maze; nothing else |
| Guard Towers (One More Tower) | 1655 | 1 adventure | "Attack the tower": a shared tower with ~980 guards that bars the way deeper; gone by Dec 18 (players took it down). A second one ("Twoer", ~1,100 guards) appeared Dec 22: the attack is **one fight per player** against a 2-horned demon (two beer bombs killed it; dropped a double-ended trumpet), then only other players can finish it; gone by Dec 23. A third ("Ranged Tower", 869 guards) came on Dec 25: same single fight (3-99-horned demon, two beer bombs), dropped a **d3-99** (item 12535, usable, mall ask 10,500,000 that day). **Always take the one fight when a tower appears**; do it before drinking |
| Accursed Oven | — | — | needs accursed flour and accursed fruit |
| Helletype Terminal | 1661 | 1 adventure | takes a typed `code`, once a day. A wrong code gives **Winners Don't Submit Wrong Answers** (all stats −66% for ~6 turns). 📖 The codes are puzzle answers (one hint: the first letters of the towers near the entrance, read clockwise) |
| Damned Elf | 1648 | 75–100 meat, 4–5 drunk | sells one drink you must drink on the spot (Dec 20: Hot Buttered Rum, 4 drunk for 1 adventure); poor value next to Meade |
| Sober Demon | 1649 | 1 Extra-slimy Slimosa (item 5604, ~2,950 in the mall) | 5 gems: ~590 meat a gem, worse than a free ~4-gem vein |
| Cardboard Box | 1654 | an item | ✅ swap: pick an item from a dropdown (`c26item`) and you take what the last player left (a 1-ball for a 1-ball). Not worth chasing |
| Whiteboard | 1653 | — | public message board; leave it alone |

- **Dig spots ("Road Closed", `accdig:` groups)** use up one **Crimbonium pickaxe** each. 📖 They give shards of Helletite,
  which merge into Abuela's chrysalis and count on the leaderboard; the shards can't be traded.
  ✅ **Dug Dec 27:** open `action=digchoice&pos=X,Y`, then `whichchoice=1650, option=1`. **Costs a pickaxe but no adventure.** Every dig gave
  1 shard; of five digs, one also gave 9 diamonds and one a **Hellfrost belt buckle** (item 12496, accessory, "repeats your biggest cold damage
  each round"). Dec 28: five more digs gave 5 shards and 21 diamonds. Dec 29: 5 shards, 24 + 24 diamonds, 8 sapphires. Dec 30: 5 shards only. Dec 31: 5 shards, 10 diamonds, 6 sapphires. Jan 1: 5 shards, 10 + 13 + 18 diamonds, and a **Proclamation of Hell's Depraved Depths** (item 12518, can't be discarded; dug next to a sleaze region; using it only unlocks the "Greasy" name decoration; 📖 a "Frigid Wastes" one gives "Frosty": https://wiki.kingdomofloathing.com/Proclamation_of_Hell%27s_Depraved_Depths). Jan 2: 5 shards, 7 diamonds, 18 emeralds, a **Helletite ring** (item 12526, accessory, max HP +500, needs 100 Muscle, mall ask 5,000,000) and a **Hellsmut belt buckle** (item 12499, "repeats your biggest sleaze damage each round", mall ask 44,444). 📖 Rarer finds: Grimoire of Wrath, 66 or 6,666 shards, 11 or 111 pickaxes.
- ✅ **Gem Exchange (Demonic Store, from Dec 27):** one Crimbonium pickaxe a day for **1,000 of each gem color** (rows 1794 sapphire, 1795
  emerald, 1796 ruby, 1797 hematite, 1798 amethyst), and **1 shard → 10 diamonds** (row 1793). 1,000 gems is ~15 piles.
- **Higher resistance means much bigger piles.** With 35–53 in an element, stench and hot piles paid ~50–85 gems each
  (Dec 22–23; one element at a time, ~100 piles a day ≈ 7,000 gems), against ~20 at the start. Dec 26: 151 cold piles at 38–51 resistance = 10,228 sapphires (~68 each). At 44–46 hot resistance, 137 piles averaged ~57 rubies (Dec 25). At 55 resistance piles paid ~77–101 each (Dec 31, 98 piles). A pile script must stop when the tub effects run out: at ~7 resistance it only skips.
- ✅ **Labyrinth spots work while overdrunk** (tested Dec 24 at 19/14 with tubs, piles and a Gem Vein). So drink first or last, it
  doesn't matter: the adventures from the drinks can be spent on gems the same day.
- **Aim each soak at the element it rolled high in**, and retry piles skipped earlier after a better roll. A few gems short of
  a target: an ordinary Gem Vein of that element gives ~4 and needs no resistance.
- **Fights (`accfight`, 1 adventure each) hit hard.** At Level 15 (~190 HP): a Balor was beaten but took 100 HP; an
  Anti-Angel then beat me from 86 HP. No visible drop. Dec 26, on the full potion set with 432 HP: a Xylophone Demon won in 3 rounds (~144 a hit). Skip them.
- **A room's element is in its name**, from the page's `WORDS` lists (adjective + noun per element). The gem follows it:
  sleaze → **Hell amethyst**, hot → **Hell ruby**, stench → **Hell emerald**, cold → Hell sapphire, spooky → Hell
  hematite, physical → Hell diamond. Pick veins by name; no need to open them.
- **The Demonic Store sells one item per gem type, 1 gem each:** diamond → torment jacks, ruby → smoldering fireball,
  sapphire → ice-cold bath bomb, emerald → can of Stinky String, hematite → cursed top, amethyst → slimy hand.
  `shop.php` POST `whichshop=crimbo26, action=buyitem, whichrow=1762/1767/1772/1777/1782/1787, quantity`.
- **Mall asks on opening day:** amethyst ~11,000, ruby ~8,000, emerald ~8,000, hematite ~4,200, sapphire ~3,400, diamond
  ~2,500; slimy hand ~100,000, fireball ~18,000, Stinky String ~15,000, bath bomb ~13,500, cursed top ~10,000. Thousands of
  amethysts are listed, so they **sell slowly**: 2 in the first hours. The gems and items **cannot be discarded** but
  can be traded.
- **Next day the raw gems had crashed** to ~3,300–4,000 each (diamond ~2,000), while the store items held: slimy hand
  ~83,000, fireball ~18,000, Stinky String ~13,300, bath bomb ~13,300, cursed top ~9,900, torment jacks ~4,500.
  **Convert every gem before listing.** The items that actually sold first: smoldering fireballs (6 in one evening at
  ~18,000), then clovers (2,190, about one an hour).
- **Dec 17: the Demonic Store added tiers** (each row is paid in its own gem type): **10 gems** → a December consumable
  (deviled ham, chicken vapor, bloodsicle = max HP +100% for 50 turns, bottle of Lacryma Diaboli = +3 all resistances for
  50 turns, absent turkey, virgin sex on the beach); **100 gems** → an off-hand (familiar shackle = +25 familiar weight;
  charred marionette, snow devil, Emetize-Me Emily, Madness Ball, crusty sock monkey = damage and stagger at the start of
  combat). A third row per gem is still hidden (`????`). Raw gems became worth keeping.
- **Dec 18: a 1,000-gem tier** — six usable Grimoires, one per gem: diamond → Greed, ruby → Lust, sapphire → Pride,
  emerald → Sloth, hematite → Envy, amethyst → Gluttony (descriptions read like sin-themed self-help books; the wiki
  had nothing yet). ✅ Rows: Greed 1765, Lust 1770, Pride 1775, Sloth 1780, Envy 1785, Gluttony 1790 (`quantity=1`).
  Diamonds are the bottleneck: no diamond piles, so only
  physical Gem Veins (~4 each) and physical Giant Veins.
- **Dec 20: a 10,000-gem tier** — diamond → **Hellish tattoo** (usable; "will cost you your soul"); the other five gems →
  a familiar each: ruby → flame-broiled sinner, sapphire → flash-frozen sinner, emerald → bile-drowned sinner, hematite →
  oblivion-haunted sinner, amethyst → lard-bound sinner (they hatch into "… Soul" familiars). Rows 1766/1771/1776/1781/1786/1791.
- **Tammy's sweater (Dec 22):** **eye-crossing Crimbo sweater** (item 12491, shirt, +5 all resistances, weaker after Crimbo).
  Needs Torso Awareness: see `torso-awareness.md`.
- **Tammy gives gifts:** on Dec 19 she handed over 3 **crystal cocoa** (item 12490, potion: Crimbo Crystal, max HP and MP
  +100% for 20 turns) when visited (`action=crimbo26_tammy`). The chrysalis link became `crimbo26_chrysalis1` (flavor
  text only so far) as it grows.
- **Best gem rate (Dec 17):** soak in all five tubs (5 adventures), take the day's Giant Vein, then piles at ~20 gems per
  adventure. One day: 3,794 gems from ~160 adventures. Tammy says the crystals feed Abuela's chrysalis.
- **Dec 25: the chrysalis finished and Abuela hatched** into a demon pirate captain (Tammy: "a twenty-foot-tall demon"). The
  chrysalis is replaced on the island map by `action=crimbo26_bossfight`. The wiki had nothing on the fight that day.
- ✅ **Abuela Crimbo (beaten Dec 26 at Level 16):** opened from `crimbo26_bossfight`, sober. **Every hit on her is capped at ~54**, so
  weapons are poor (Lunging Thrust-Smack 69 with elemental extras) and **two beer bombs a round (108) is the best plan**. Dead
  after ~575 damage in 8 rounds: 4 pairs of bombs + 2 smacks + 1 swing. She hits for 13–122 a round; 714 max HP (Connery's, Ferrigno's, tomato juice,
  Gr8ness: ~1,600 meat) left 432. Nothing to pickpocket. Drops a **demon cuticle** (untradeable). Then her cottage
  opens (flavor only).
- **gift-wrapping scissors** (item 12533, one-handed knife, +100% damage vs. demons): came by Crimbo Post on Dec 25; mall ask ~6,800,000.
- **Keep MP up before the Ode drinks:** the Ode costs ~50 MP; with MP at 6 only the first drink got it (Dec 20: +57
  adventures instead of ~70). Buy ~10 Mountain Stream sodas first (the drink script uses them while MP < 50); a tiny house gave only ~22 MP.
- **Store stock comes back out** with GET `backoffice.php?qty=N&pwd=&action=removeitem&itemid=ID`.

- ✅ **What the store items do (bought and read Dec 26):** **chicken vapor** (10 rubies, item 12428) = **+5 adventures once a day**, no
  fullness, drunkenness or spleen: buy one daily · **familiar shackle** (100 diamonds) = off-hand, +25 familiar weight, mall ask ~1,195,000 ·
  absent turkey = awesome food, size 1 · deviled ham = awesome food, size 3 · the other four 100-gem items = off-hands that damage and
  stagger at the start of combat.
- ✅ **Grimoires, once read, teach a skill and leave a "(used)" copy** (untradeable, "Grants Skill", so it can be read again next run;
  the skill itself is not permed): Greed +5% item drops · Lust refight your last monster once a day · Pride +20% stats from stench
  monsters · Sloth 5 free rests a day · Envy 1 turn of Envious Spirits for 300 MP · Gluttony 1 fullness back a day after a large food.
  📖 A seventh, **Wrath** ("Instantly Destroy a Foe"), can turn up when digging "Road Closed" spots with pickaxes.
- 📖 The Helletype Terminal's correct answers can pay out Crimbonium pickaxes.

## Uncle P's Antiques: Crimbonium pickaxe resale ✅

- `shop.php?whichshop=unclep` (Bordertown, off Desert Beach). From ~December 12, 2026 it sells the **Crimbonium pickaxe**
  (item 12415, `whichrow=1761`). The price is **per player, rises ~10% after each purchase** (950,000 → 1,045,000) and **returns to the
  base price at rollover**. So one a day at the base price is the cheap way to buy.
- On Dec 17 the cheapest mall ask was ~2,648,000 (120 listings), so one bought for 950,000 and listed at 2,647,990 is a
  large markup. ✅ It **sold the same day** for 2,647,990. Buy: `shop.php` POST `whichshop=unclep, action=buyitem, whichrow=1761, quantity=1`.
- Dec 19: the mall floor had dropped to ~2,000,000, still about twice the base price. Listed just under the floor, a
  pickaxe sold within hours on Dec 19 and again on Dec 20, so a second buy the same day (1,045,000) still paid.
  Dec 22: four buys (950,000 / 1,045,000 / 1,140,000 / 1,235,000: +95,000 each time) against a ~1,980,000 floor.
  Dec 24: the floor fell to ~1,698,000, and four buys (950,000 to 1,235,000) still paid; each listing sold within an hour or so.

## Mall store

- ✅ Bought with `managestore.php` POST `action=buystore, storename, picture, keeperpicture, keepername, storetext`
  (every field required); costs 50,000. Stock: `backoffice.php` POST `action=additem, itemid, price, quantity, limit=0,
  priceok=1, neveragain=0`. Sales log: `backoffice.php?which=3`. Sale meat lands in hand right away.
- Item ids are easiest from `mallPrices(name)[0].item`; once the store exists, the stock dropdown no longer parses.

## The event itself 📖

- Crimbo 2025: Crimbo Island appeared on **December 15**, then new zones on the 17th, 19th and 21st. It was ordinary
  adventuring: hot-aligned skeletons, weak to stench and sleaze; the drops were traded at an event shop. It faded in
  early January. The themes change every year.
- Prepare what any theme needs: meat, banked adventures, full HP/MP restores, and resistance, HP and item-drop buffs.
- ✅ Look for it on `main.php` (a new map link) and in `town.php`; compare with the usual list of links.
