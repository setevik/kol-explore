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

## The event itself 📖

- Crimbo 2025: Crimbo Island appeared on **December 15**, then new zones on the 17th, 19th and 21st. It was ordinary
  adventuring: hot-aligned skeletons, weak to stench and sleaze; the drops were traded at an event shop. It faded in
  early January. The themes change every year.
- Prepare what any theme needs: meat, banked adventures, full HP/MP restores, and resistance, HP and item-drop buffs.
- ✅ Look for it on `main.php` (a new map link) and in `town.php`; compare with the usual list of links.
