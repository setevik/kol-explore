// Optional, load AFTER fight.js: wraps heal() so the HP-potion set stays up, and pots(n) buys n of each.
// Ferrigno's Elixir of Power (418, "Incredibly Hulking") · tomato juice of powerful power (420, "Tomato Power") ·
// Gr8ness (426, "Gr8ness"). Each lasts 5 turns. Re-run this file after any reload of fight.js (it replaces heal).
// 💰 Gr8ness and tomato juice are ~100 for the FIRST one each day, then ~1,170 / ~322 — buy Gr8ness one at a time.
window._baseHeal = window.heal;
window.heal = async () => { const s = await ST(); const eff = Object.values(s.effects||{}).map(e=>e[0]).join('|'); const inv = await INV();
  for (const [id,re] of [[418,/Incredibly Hulking/],[420,/Tomato Power/],[426,/Gr8/]]) if (!re.test(eff) && +(inv[id]||0)>0) await G('/inv_use.php?pwd='+_pwd+'&which=3&whichitem='+id);
  return await window._baseHeal(); };
window.pots = async (n=1) => [await mallBuy(418,n,1100,'Ferrigno'), await mallBuy(420,n,400,'tomato juice of powerful power')];
return { heal: typeof window.heal, pots: typeof window.pots };
