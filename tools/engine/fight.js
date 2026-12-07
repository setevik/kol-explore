window.skillsIn = p => [...p.matchAll(/<option[^>]*value=["']?(\d+)["']?[^>]*>([^<(]+)/g)].map(m=>({id:m[1], nm:m[2].trim()}));
window.runFight = async (page, o={}) => {
  let p = page, rounds = 0, used = new Set(), log=[];
  while (inFight(p) && rounds < 25) {
    if (window._abort && !o.noAbort) return {res:'abort'};
    const s = await ST(); rounds++;
    const have = new Set(skillsIn(p).map(x=>x.id));
    let url = null;
    if (window._fleeIf && window._fleeIf.test(page)) { p = await G('/fight.php?action=runaway&pwd='+_pwd); log.push('R'); if (!inFight(p)) return {res:'fled', rounds, log:log.join(''), monster:(page.match(/id=["']?monname["']?>([^<]+)/)||[])[1], items:[], page:p}; continue; } // opt-in: run from a named monster you cannot out-damage (e.g. /Naughty Sorority Nurse/)
    const bombNow = window._bombIf && window._bombIf.test(page) && used.size >= (window._bombAfter ?? 1); // opt-in: bomb a named boss after N openers
    if (bombNow || /Naughty Sorority Nurse/.test(page) || (/War Frat Streaker/.test(page) && used.size >= 1)) { // heals 75-100/round: needs >100 per round -> two bombs (Ambidextrous Funkslinging)
      const inv = await INV(); const b = (window._bombs || [2350, 2348, 2040, 630]).filter(x => +(inv[x]||0) > 0);
      if (b.length) { const b2 = +(inv[b[0]]) > 1 ? b[0] : b[1]; url = '/fight.php?action=useitem&whichitem='+b[0]+(b2 ? '&whichitem2='+b2 : '')+'&pwd='+_pwd; log.push('B'); } // pairing an item with itself when only 1 is left fails silently
    }
    for (const [id,mp] of (window._openers || [['5005',3],['5008',4],['5012',8]])) {
      if (!o.noSkill && !used.has(id) && have.has(id) && +s.mp >= mp+2) { url='/fight.php?action=skill&whichskill='+id+'&pwd='+_pwd; used.add(id); log.push(id); break; }
    }
    if (!url && rounds >= 7) { // attacks not landing: throw the first two finishers on hand (Funkslinging takes a pair)
      const inv = await INV(); const f = (window._finishers || [630, 2350, 2067, 2397, 2348, 747]).filter(x => +(inv[x]||0) > 0);
      if (f.length) { const b = +(inv[f[0]]) > 1 ? f[0] : f[1]; url = '/fight.php?action=useitem&whichitem='+f[0]+(b ? '&whichitem2='+b : '')+'&pwd='+_pwd; log.push('T'); } }
    if (!url) { url = '/fight.php?action=attack&pwd='+_pwd; log.push('a'); }
    p = await G(url);
  }
  const t = txt(p);
  const win = /You win the fight|WINWINWIN/i.test(p) || (!inFight(p) && !/You lose|You slink away|black out/i.test(t) && rounds>0);
  const lose = /You lose the fight|slink away|black out|Beaten Up/i.test(t) && !/WINWINWIN/.test(p);
  return { res: inFight(p)?'stuck':(lose?'lose':(win?'win':'?')), rounds, log:log.join(''), monster:(page.match(/id=["']?monname["']?>([^<]+)/)||[])[1], meat:(t.match(/You gain (\d+) Meat/)||[])[1], items:[...t.matchAll(/You acquire an item: ([^.]+?)(?= You| \(|$)/g)].map(m=>m[1]).slice(0,4), page:p };
};
window.heal = async () => {
  for (let i=0;i<6;i++){ const s=await ST(); if (+s.hp >= +s.maxhp*0.6) return s;
    if (+s.mp >= 40) await G('/runskillz.php?action=Skillz&whichskill=3012&ajax=1&quantity=1&pwd='+_pwd); // cannelloni cocoon (perm)
    else await G('/inv_use.php?which=3&whichitem=592&pwd='+_pwd+'&ajax=1'); }
  return await ST();
};
window.topMP = async (min) => { for (let i=0;i<6;i++){ const s=await ST(); if (+s.mp>=min) return s; const inv=await INV(); const id=[2389,593,518,357,592].find(x=>+(inv[x]||0)>0); if(!id) return s; await G('/inv_use.php?which=3&whichitem='+id+'&pwd='+_pwd+'&ajax=1'); } return await ST(); };
const d = txt(await G('/desc_skill.php?whichskill=3012&self=true')).match(/Type:\s*(\w+)\s+MP Cost:\s*(\S+)/);
return { cocoon: d && d.slice(1) };
