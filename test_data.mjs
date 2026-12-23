import * as m from './src/coach/data.js';
let fail = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { fail++; console.log('FAIL', msg); } };
const esChamp = n => !!m.CMAP[n];
// CHAMPS / CMAP / RAW
ok(new Set(m.CHAMPS.map(c=>c.name)).size === m.CHAMPS.length, 'CHAMPS nombres unicos');
ok(Object.keys(m.CMAP).length === m.CHAMPS.length, 'CMAP = CHAMPS');
for (const c of m.CHAMPS) {
  ok(m.CMAP[c.name] === c || m.CMAP[c.name].name === c.name, 'CMAP tiene '+c.name);
  ok(['AD','AP'].includes(c.dmg) || c.dmg, 'dmg '+c.name+'='+c.dmg);
  ok(typeof c.flags === 'string' && c.key && c.norm, 'flags/key/norm '+c.name);
}
ok(m.RAW.length === m.CHAMPS.length, 'RAW = CHAMPS en cantidad');
// ALIAS
for (const [k,v] of Object.entries(m.ALIAS)) ok(esChamp(v), 'ALIAS '+k+' -> '+v);
// Sets de campeones
const SETS = ['ANTI_CC_IMM','ANTI_DASH','AS_AA','BURST_AD','BURST_AP','CRIT','DASH_OUT_J4','DIVERS','EARLY_LANERS','GANK_CC','HEALERS','HPEEL','IMMOBILE','JG_ONLY','MAIN_JG','MIKAEL','NEWCH','POKE_RANGED','SCALERS','SHIELDS','SHIELD_BREAK','WOMBO'];
for (const s of SETS) if (m[s]) for (const n of m[s]) ok(esChamp(n), s+' contiene '+n);
if (m.JG_ONLY && m.MAIN_JG) for (const n of m.JG_ONLY) ok(m.MAIN_JG.has(n), 'JG_ONLY subset MAIN_JG: '+n);
// BUFF / NERF
for (const [n] of m.BUFF24) ok(esChamp(n), 'BUFF24 '+n);
for (const [n] of m.NERF24) { ok(esChamp(n), 'NERF24 '+n); ok(!m.BUFF24.some(([b])=>b===n), n+' no esta en BUFF y NERF'); }
// META_TIER / QJG / CEM / GAP / DEMOS
for (const [n,wr] of m.META_TIER) { ok(esChamp(n), 'META_TIER '+n); const v=parseFloat(wr); ok(v>40&&v<60,'META_TIER WR '+n+'='+wr); }
for (const n of m.QJG) ok(esChamp(n), 'QJG '+n);
for (const [n] of m.CEM) ok(esChamp(n), 'CEM '+n);
for (const [n] of m.GAP) ok(esChamp(n), 'GAP '+n);
for (const d of m.DEMOS) for (const n of [...d.a, ...d.e, ...(d.b||[])]) ok(esChamp(n), 'DEMOS '+n);
// POOL y derivados
for (const [n,p] of Object.entries(m.POOL)) {
  ok(esChamp(n), 'POOL '+n); ok(p.name === n, 'POOL name '+n);
  ok(typeof p.base === 'number', 'POOL base '+n);
  const ids = p.modes.map(x=>x[0]);
  ok(new Set(ids).size === ids.length, 'POOL modos unicos '+n);
  if (m.MAIN_JG) ok(m.MAIN_JG.has(n), 'POOL en MAIN_JG '+n);
}
for (const [n,arr] of Object.entries(m.BUILD_MARGINS)) {
  ok(!!m.POOL[n], 'BUILD_MARGINS clave pool '+n);
  const ids = m.POOL[n] ? m.POOL[n].modes.map(x=>x[0]) : [];
  for (const b of arr) {
    ok(b.id === 'x' || ids.includes(b.id), 'BUILD_MARGINS id '+n+'/'+b.id);
    ok(b.wr > 0 && b.wr < 100, 'BUILD_MARGINS wr '+n+'/'+b.id+'='+b.wr);
    ok(['meta','tuyo'].includes(b.who), 'BUILD_MARGINS who '+n+'/'+b.id+'='+b.who);
    ok(!!b.src, 'BUILD_MARGINS src '+n+'/'+b.id);
  }
}
for (const n of Object.keys(m.META_ITEMS)) ok(!!m.POOL[n], 'META_ITEMS clave pool '+n);
for (const n of Object.keys(m.DEF_TRACK)) ok(!!m.POOL[n], 'DEF_TRACK clave pool '+n);
for (const d of m.BA) ok(!!m.POOL[d.c], 'BA champ pool '+d.c);
// COUNTERTIP / MU
for (const k of Object.keys(m.COUNTERTIP)) {
  const [a,b] = k.split('|');
  ok(!!m.POOL[a], 'COUNTERTIP pool '+k); ok(esChamp(b), 'COUNTERTIP rival '+k);
}
for (const [ej,inner] of Object.entries(m.MU)) {
  ok(esChamp(ej), 'MU clave '+ej);
  for (const [n,v] of Object.entries(inner)) {
    ok(!!m.POOL[n], 'MU pool '+ej+'/'+n);
    ok(Array.isArray(v) && typeof v[0] === 'number' && v[0] >= -30 && v[0] <= 30, 'MU valor '+ej+'/'+n+'='+v[0]);
  }
}
// AF / items / spells / versiones
for (const [k,v] of Object.entries(m.AF)) if (v.p) ok(esChamp(v.p), 'AF '+k+' p='+v.p);
for (const [k,v] of Object.entries(m.ITEM_FALLBACK_IDS)) ok(typeof v === 'number' && v > 0, 'ITEM id '+k+'='+v);
for (const [k,v] of Object.entries(m.SPELL_KEYS)) ok(/^Summoner/.test(v), 'SPELL '+k+'='+v);
ok(/^\d+\.\d+$/.test(m.PATCH), 'PATCH formato '+m.PATCH);
ok(/^\d+\.\d+\.\d+$/.test(m.DD_FALLBACK), 'DD formato '+m.DD_FALLBACK);
ok(m.DD_FALLBACK.split('.')[1] === m.PATCH.split('.')[1], 'DD minor = PATCH minor ('+m.DD_FALLBACK+' vs '+m.PATCH+')');
console.log(fail ? '\n'+fail+' FALLOS de '+checks+' checks' : '\nTODO OK ('+checks+' checks)');
if (fail) process.exitCode = 1;
