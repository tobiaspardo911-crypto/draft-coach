import {
  CHAMPS, CMAP, ALIAS, QJG, NEWCH, BUFF24, NERF24, META_TIER, META_SRC,
  POOL, MU, GAP, BA, CEM, AF, FIXES, DEMOS, DEF_TRACK,
  BUILD_MARGINS, META_ITEMS, jgRank, COUNTERTIP, ACCOUNTS,
  SPELL_KEYS, ITEM_FALLBACK_IDS, RUNE_FALLBACK_PATHS,
  HPEEL, HEALERS, CRIT, AS_AA, SHIELDS, BURST_AD, BURST_AP, MIKAEL,
  DASH_OUT_J4, IMMOBILE, WOMBO, GANK_CC, DIVERS, POKE_RANGED, ANTI_DASH, SHIELD_BREAK, SCALERS, EARLY_LANERS, ANTI_CC_IMM,
  PATCH, DD_FALLBACK
} from "./data.js";
import { buildPlan } from "./build.js";
import { compKnowledge, knowledgeAdjust, banAdjust } from "./knowledge.js";
import { SHELL } from "./shell.js";

const TUYO_META = Object.fromEntries(Object.entries(BUILD_MARGINS).flatMap(([champ, arr]) => {
  const best = new Map();
  for (const b of arr) {
    if (b.who !== "meta" || b.id === "x") continue;
    const gm = /([\d.,]+)\s*(k)?\s*g\b/.exec(b.src || "");
    const games = gm ? parseFloat(gm[1].replace(",", "")) * (gm[2] ? 1000 : 1) : 0;
    const cur = best.get(b.id);
    if (!cur || games > cur.games) best.set(b.id, { wr: b.wr, games });
  }
  return [...best.entries()].map(([id, v]) => [champ + "|" + id, v.wr]);
}));
const barPct = wr => Math.max(4, Math.min(100, (wr - 38) * 3.2));
const MELEE_DUELERS = new Set(["Trundle","Olaf","Warwick","Volibear","Briar","Lee Sin","Viego","Mordekaiser","Darius","Sett","Aatrox","Sejuani","Udyr","Jax","Wukong"]);
const SLOW_ALLIES = new Set(["Ashe","Jhin","Nami","Braum","Seraphine","Lux","Anivia","Zilean","Gangplank","Miss Fortune","Sejuani","Nasus","Yuumi","Thresh"]);

export function initCoach(root) {
  root.innerHTML = SHELL.split('26.24').join(PATCH);

  let DD = DD_FALLBACK;
  const LIVE_ITEMS = {};
  const LIVE_RUNES = {};

  function hydrateIcons(ver) {
    Promise.all([
      fetch("https://ddragon.leagueoflegends.com/cdn/" + ver + "/data/en_US/item.json").then(r => r.json()).catch(() => null),
      fetch("https://ddragon.leagueoflegends.com/cdn/" + ver + "/data/en_US/runesReforged.json").then(r => r.json()).catch(() => null)
    ]).then(([itData, rnData]) => {
      if (itData && itData.data) {
        Object.entries(itData.data).forEach(([id, info]) => {
          if (info && info.name && info.maps && info.maps["11"]) LIVE_ITEMS[info.name.toLowerCase()] = id;
        });
      }
      if (Array.isArray(rnData)) {
        rnData.forEach(tree => {
          if (tree && tree.slots) {
            tree.slots.forEach(sl => {
              (sl.runes || []).forEach(rn => { if (rn.name && rn.icon) LIVE_RUNES[rn.name.toLowerCase()] = rn.icon; });
            });
          }
        });
      }
      if (S.view === "draft") renderResult();
    });
  }

  fetch("https://ddragon.leagueoflegends.com/api/versions.json")
    .then(r => r.json())
    .then(v => { if (v && v[0]) { DD = v[0]; hydrateIcons(DD); if (S.view === "draft") renderDraft(); } })
    .catch(() => hydrateIcons(DD));

  const PICK_ORDER = ["blue","red","red","blue","blue","red","red","blue","blue","red"];

function boardNextSlot(mode) {
  for (let i = 0; i < 10; i++) {
    if (S.board[i].champ) continue;
    const isMine = PICK_ORDER[i] === S.side;
    if (mode === "ally" && isMine) return i;
    if (mode === "enemy" && !isMine) return i;
  }
  return -1;
}

function boardRemoveChamp(champ) {
  for (let i = 0; i < 10; i++) {
    if (S.board[i].champ === champ) { S.board[i].champ = null; return true; }
  }
  return false;
}

function syncBoardToAE() {
  S.a = []; S.e = [];
  for (let i = 0; i < 10; i++) {
    const ch = S.board[i].champ;
    if (!ch) continue;
    if (i === S.mySlot) continue;
    if (PICK_ORDER[i] === S.side) S.a.push(ch);
    else S.e.push(ch);
    
  }
  if (S.jg && !S.e.includes(S.jg)) S.jg = null; // jg rival cayo tras loop
}

const S = { view: "draft", af: "supp", mode: "ally", skipBans: false, a: [], e: [], b: new Set(), side: "blue", bans: Array(10).fill(null), banTarget: null, jg: null, pv: null, bo: {}, di: 0, arm: false, board: Array(10).fill(null).map(() => ({ champ: null })), mySlot: null, step: 0, lastTop: null };
  const safeParse = (k, fb) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? fb; } catch { return fb; } };
  let trk = safeParse("tovionica_track_v2", null) || JSON.parse(JSON.stringify(DEF_TRACK));
  let log = safeParse("tovionica_log_v1", []); if (!Array.isArray(log)) log = [];
  const sT = () => localStorage.setItem("tovionica_track_v2", JSON.stringify(trk));
  const sL = () => localStorage.setItem("tovionica_log_v1", JSON.stringify(log));

  const $ = id => root.querySelector("#" + id);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const setAc = (c, r) => { document.documentElement.style.setProperty("--ac", c); document.documentElement.style.setProperty("--acrgb", r); };
  const ini = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const av = (n, cl = "") => {
    const c = CMAP[n], i = ini(n);
    const img = c ? '<img src="https://ddragon.leagueoflegends.com/cdn/' + DD + '/img/champion/' + c.key + '.png" alt="" loading="lazy" onerror="this.remove()">' : "";
    return '<div class="av ' + cl + '"><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none">' + i + '</span>' + img + '</div>';
  };
  const spl = k => '<img class="hspl" src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + k + '_0.jpg" alt="" loading="lazy" onerror="this.style.display=\'none\'">';

  function findItemId(raw) {
    const q = raw.trim().toLowerCase();
    if (LIVE_ITEMS[q]) return LIVE_ITEMS[q];
    for (const [k, id] of Object.entries(ITEM_FALLBACK_IDS)) {
      if (q === k.toLowerCase() || q.includes(k.toLowerCase())) return id;
    }
    for (const [nm, id] of Object.entries(LIVE_ITEMS)) {
      if (nm.includes(q) || q.includes(nm)) return id;
    }
    return null;
  }
  function itemIconsHtml(label, cls = "ico-lg") {
    const parts = label.split("/").slice(0, 2);
    const imgs = parts.map(pt => {
      const id = findItemId(pt);
      return id ? '<img class="' + cls + '" src="https://ddragon.leagueoflegends.com/cdn/' + DD + '/img/item/' + id + '.png" alt="" loading="lazy" onerror="this.remove()">' : "";
    }).filter(Boolean);
    return imgs.join("");
  }
  function runeIconHtml(name, isKey = false) {
    const q = name.trim().toLowerCase();
    const p = LIVE_RUNES[q] || RUNE_FALLBACK_PATHS[name];
    if (!p) return "";
    return '<img class="' + (isKey ? "ico-key" : "ico-rune") + '" src="https://ddragon.leagueoflegends.com/cdn/img/' + p + '" alt="" loading="lazy" onerror="this.remove()">';
  }
  function spellIconHtml(name) {
    const k = SPELL_KEYS[name];
    return k ? '<img class="ico-sq" src="https://ddragon.leagueoflegends.com/cdn/' + DD + '/img/spell/' + k + '.png" alt="" loading="lazy" onerror="this.remove()">' : "";
  }

  const tags = (c, lim = 2) => {
    const o = [], f = c.flags;
    if (c.dmg === "AP") o.push('<span class="t ap">AP</span>'); else if (c.dmg === "AD") o.push('<span class="t ad">AD</span>');
    if (f.includes("T")) o.push('<span class="t tn">Tanque</span>'); else if (f.includes("F")) o.push('<span class="t fr">Front</span>');
    if (f.includes("E")) o.push('<span class="t en">Ench</span>'); else if (f.includes("P")) o.push('<span class="t pl">Peel</span>');
    if (f.includes("C")) o.push('<span class="t cc">CC</span>');
    if (f.includes("S") && !f.includes("T") && !f.includes("F")) o.push('<span class="t">Blandito</span>');
    if (f.includes("J")) o.push('<span class="t jg">JG</span>');
    if (NEWCH.has(c.name)) o.push('<span class="t nw">Nuevo</span>');
    if (BUFF24.some(x => x[0] === c.name)) o.push('<span class="t up">↑' + PATCH + '</span>');
    else if (NERF24.some(x => x[0] === c.name)) o.push('<span class="t dn">↓' + PATCH + '</span>');
    return o.slice(0, lim).join("");
  };

  const isUsed = n => S.a.includes(n) || S.e.includes(n) || S.bans.includes(n) || (S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === n);

  function liveStats() {
    const byVs = {}, byBuild = {};
    log.forEach(m => {
      const w = m.rs === "W" ? 1 : 0;
      if (m.rv && m.rv !== "—") {
        const k = m.ch + "|" + m.rv.toLowerCase();
        if (!byVs[k]) byVs[k] = [0, 0];
        byVs[k][w ? 0 : 1]++;
      }
      if (m.bd) {
        const k = m.ch + "|" + m.bd;
        if (!byBuild[k]) byBuild[k] = [0, 0];
        byBuild[k][w ? 0 : 1]++;
      }
    });
    return { byVs, byBuild };
  }

  function setView(v) {
    S.view = v;
    ["draft", "data", "autofill", "tracker"].forEach(x => {
      const b = $("nav-" + x); if (b) b.classList.toggle("active", x === v);
      const w = $("view-" + x); if (w) w.classList.toggle("hidden", x !== v);
    });
    if (v === "draft") renderDraft();
    else if (v === "data") renderData();
    else if (v === "autofill") renderAF();
    else { syncLogBuilds(); renderTrackerPage(); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMode(m) {
    S.banTarget = null;
    S.mode = m;
    ["ally", "enemy"].forEach(x => { const el2 = $("m-" + x); if (el2) el2.classList.toggle("active", x === m); });
    const ind = $("mInd");
    if (ind) {
      ind.textContent = m === "ally" ? "Agregando aliado" : "Agregando rival";
      ind.style.color = m === "ally" ? "#7cc9fa" : "#f79aa1";
    }
    updStep();
    $("sInp").focus();
  }

  function updStep() {
    const a = S.a.length, e = S.e.length;
    $("stAN").textContent = a + "/4";
    $("stEN").textContent = e + "/5";
    $("st-a").className = "st" + (a >= 4 ? " done" : S.mode === "ally" ? " active" : "");
    $("st-e").className = "st" + (e >= 5 ? " done" : S.mode === "enemy" ? " active" : "");
    $("st-p").className = "st" + (a >= 3 && e >= 2 ? " done" : "");
    $("stPL").textContent = a + e >= 4 ? "Pick + Runas listos" : "Pick + Build + Runas";
    const st = root.querySelector(".stepper");
    if (st) st.classList.toggle("ready", a >= 4 && e >= 5);
  }

  const clrS = () => { $("sInp").value = ""; $("sClr").classList.remove("show"); };

  function matches(q) {
    const nq = q.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!nq) return CHAMPS.slice(0, 12);
    const s = [];
    if (ALIAS[nq] && CMAP[ALIAS[nq]]) s.push([CMAP[ALIAS[nq]], 1000]);
    CHAMPS.forEach(c => {
      if (s.some(x => x[0].name === c.name)) return;
      if (c.norm === nq) s.push([c, 900]);
      else if (c.norm.startsWith(nq)) s.push([c, 500 - c.norm.length]);
      else if (c.norm.includes(nq)) s.push([c, 200 - c.norm.indexOf(nq)]);
    });
    return s.sort((a, b) => (b[1] + (POOL[b[0].name] ? 15 : 0)) - (a[1] + (POOL[a[0].name] ? 15 : 0))).map(x => x[0]).slice(0, 18);
  }

  function add(n, fm = null) {
    if (typeof simGetPhase === "function" && typeof simPickChamp === "function") {
      const _phase = simGetPhase();
      if (_phase === "pick" || _phase === "ban") {
        simPickChamp(n);
        return;
      }
    }
    if (S.banTarget !== null) {
      S.bans[S.banTarget] = n;
      if (POOL[n]) S.b.add(n);
      S.banTarget = null;
      S.pv = null; S.bo = {};
      clrS();
      $("sInp").placeholder = "Buscar campeón o alias (ej. j4, yi, mf)";
      renderBans();
      renderDraft();
      return;
    }
    const nextBan = S.bans.indexOf(null);
    if (nextBan !== -1) {
      S.bans[nextBan] = n;
      if (POOL[n]) S.b.add(n);
      S.pv = null; S.bo = {};
      renderDraft();
      return;
    }
    if (S.mySlot !== null && S.board[S.mySlot] && !S.board[S.mySlot].champ) {
      S.board[S.mySlot].champ = n;
      syncBoardToAE();
      S.pv = null; S.bo = {};
      clrS();
      renderDraft();
      return;
    }
    const m = fm || S.mode;
    const slot = boardNextSlot(m);
    if (slot === -1) return;
    S.board[slot].champ = n;
    syncBoardToAE();
    S.pv = null; S.bo = {};
    clrS();
    renderDraft();
  }

  function renderSearch() {
    const q = $("sInp").value;
    $("sClr").classList.toggle("show", !!q);
    const qb = $("qJg");
    qb.innerHTML = computeRachaBanner();
    if (!q.trim()) {
      qb.appendChild(el("span", "sub", "Rival JG rápido:"));
      QJG.forEach(n => {
        const b = el("button", "qchip" + (isUsed(n) ? " used" : ""), av(n, "sm") + "<span>" + n + "</span>");
        if (!isUsed(n)) b.onclick = () => add(n, "enemy");
        qb.appendChild(b);
      });
    }
    const box = $("sRes");
    box.innerHTML = "";
    const list = matches(q);
    if (!list.length) { box.appendChild(el("div", "cp empty", "Sin coincidencias (probá j4, yi, zaa, sion, morde).")); return; }
    list.forEach((c, i) => {
      const u = isUsed(c.name);
      const b = el("button", "cp" + (i === 0 && q && !u ? " top" : "") + (u ? " used" : ""),
        av(c.name) + '<div class="cm"><div class="cn">' + c.name + '</div><div class="tags">' + tags(c, 2) + '</div></div>');
      if (!u) b.onclick = () => add(c.name);
      box.appendChild(b);
    });
  }

  function renderSlots() {
    const rt = (id, arr, max, side) => {
      const box = $(id); box.innerHTML = "";
      for (let i = 0; i < max; i++) {
        const n = arr[i];
        const d = el("div", "sl" + (n ? " f" : "") + (!n && S.mode === side && i === arr.length ? (side === "ally" ? " sa" : " se") : ""));
        d.onclick = () => setMode(side);
        if (n) {
          d.innerHTML = '<div class="sl-l">' + av(n) + '<div class="cm"><div class="cn">' + n + '</div><div class="tags">' + tags(CMAP[n], 3) + '</div></div></div><button class="sl-x" aria-label="Quitar">×</button>';
          d.querySelector(".sl-x").onclick = ev => {
            ev.stopPropagation();
            const rm = arr.splice(i, 1)[0];
            if (side === "enemy" && (S.jg === rm || !S.e.length)) S.jg = null;
            S.pv = null; S.bo = {};
            setMode(side); renderDraft();
          };
        } else d.innerHTML = '<span class="sub">' + (i + 1) + ". " + (side === "ally" ? "Aliado" : "Rival") + " vacío</span>";
        box.appendChild(d);
      }
    };
    $("aCnt").textContent = S.a.length + "/4";
    $("eCnt").textContent = S.e.length + "/5";
    rt("aSlots", S.a, 4, "ally");
    rt("eSlots", S.e, 5, "enemy");
  }

  function analyze(includeMySlot = false) {
    const aO = S.a.map(n => CMAP[n]).filter(Boolean).sort((x, y) => x.name.localeCompare(y.name));
    const eO = S.e.map(n => CMAP[n]).filter(Boolean).sort((x, y) => x.name.localeCompare(y.name));
    const jC = eO.filter(c => c.flags.includes("J")).map(c => c.name)
      .sort((a, b) => (jgRank(a) - jgRank(b)) || ((MU[a] ? 0 : 1) - (MU[b] ? 0 : 1)) || a.localeCompare(b));
    const ej = (S.jg && S.e.includes(S.jg)) ? S.jg : (jC.length ? jC[0] : null);
    const ls = liveStats();

    const aAD = aO.filter(c => c.dmg === "AD").length, aAP = aO.filter(c => c.dmg === "AP").length;
    const aFr = aO.filter(c => c.flags.includes("F")).length, aEn = aO.filter(c => c.flags.includes("E")).length;
    const aKr = aO.filter(c => c.flags.includes("K")).map(c => c.name);
    const aAA = aO.filter(c => AS_AA.has(c.name)).map(c => c.name);
    const aWombo = aO.filter(c => WOMBO.has(c.name)).map(c => c.name);
    const aGank = aO.filter(c => GANK_CC.has(c.name)).map(c => c.name);
    const aScale = aO.filter(c => SCALERS.has(c.name)).map(c => c.name);
    const aEarly = aO.filter(c => EARLY_LANERS.has(c.name)).map(c => c.name);
    const aSlows = aO.filter(c => SLOW_ALLIES.has(c.name)).length;
    const fAD = aO.length >= 3 && aAP === 0, heavyAllyAP = aAP >= 3, noFr = aO.length >= 3 && aFr === 0;

    const eAD = eO.filter(c => c.dmg === "AD").length, eAP = eO.filter(c => c.dmg === "AP").length;
    const eTkList = eO.filter(c => c.flags.includes("T")).map(c => c.name);
    const eTk = eTkList.length;
    const eSq = eO.filter(c => c.flags.includes("S") && !c.flags.includes("F") && !c.flags.includes("T")).length;
    const eCC = eO.filter(c => c.flags.includes("C")).length;
    const ePl = eO.filter(c => c.flags.includes("P"));
    const eHP = ePl.filter(c => HPEEL.has(c.name)).map(c => c.name);
    const eHl = eO.filter(c => HEALERS.has(c.name)).map(c => c.name);
    const eCr = eO.filter(c => CRIT.has(c.name)).map(c => c.name);
    const eSh = eO.filter(c => SHIELDS.has(c.name)).map(c => c.name);
    const eBAD = eO.filter(c => BURST_AD.has(c.name)).map(c => c.name);
    const eBAP = eO.filter(c => BURST_AP.has(c.name)).map(c => c.name);
    const eMk = eO.filter(c => MIKAEL.has(c.name)).map(c => c.name);

    const eDash = eO.filter(c => DASH_OUT_J4.has(c.name)).length;
    const eImm = eO.filter(c => IMMOBILE.has(c.name)).map(c => c.name);
    const eDiveList = eO.filter(c => DIVERS.has(c.name)).map(c => c.name);
    const eDive = eDiveList.length;
    const ePoke = eO.filter(c => POKE_RANGED.has(c.name)).length;
    const eAntiDashList = eO.filter(c => ANTI_DASH.has(c.name)).map(c => c.name);
    const eAntiDash = eAntiDashList.length;
    const eShieldBreakList = eO.filter(c => SHIELD_BREAK.has(c.name)).map(c => c.name);
    const eShieldBreak = eShieldBreakList.length;
    const eMorde = eO.some(c => c.name === "Mordekaiser");
    const eAntiCCList = eO.filter(c => ANTI_CC_IMM.has(c.name)).map(c => c.name);
    const eAntiCC = eAntiCCList.length;
    const eMeleeDuel = eO.filter(c => MELEE_DUELERS.has(c.name)).length;
    const eEarlyBoots = eAP >= 3 || eBAD.length >= 2 || eCr.length >= 2;
    const hTk = eTk >= 2, mSq = eO.length >= 3 && eSq >= 3, hCC = eCC >= 2, hPl = ePl.length >= 2 || eHP.length >= 1;

    const ctx = {
      ej, eAD, eAP, eTk, eSq, eCC, ePl, eHP, eHl, eCr, eSh, eBAD, eBAP, eMk,
      aAA, aAP, aEn, aKr, aScale, aSlows, hTk, mSq, hCC, hPl, fAD, eDive, ePoke, eShieldBreak, eMorde, eEarlyBoots
    };

    $("adL").textContent = "AD " + aAD;
    $("apL").textContent = "AP " + aAP;
    const tt = Math.max(1, aAD + aAP);
    $("adS").style.width = (aAD + aAP) ? ((aAD / tt) * 100) + "%" : "0%";
    $("apS").style.width = (aAD + aAP) ? ((aAP / tt) * 100) + "%" : "0%";

    $("aDiag").innerHTML = aO.length
      ? '<span class="pl ' + (noFr ? "w" : "g") + '">Front: ' + aFr + "</span>"
        + (fAD ? '<span class="pl b">FALTA AP</span>' : "")
        + (heavyAllyAP ? '<span class="pl w">3+ AP aliados</span>' : "")
        + (aEn ? '<span class="pl i">Enchanter</span>' : "")
        + (aWombo.length ? '<span class="pl p">Wombo: ' + aWombo.length + "</span>" : "")
        + (aGank.length >= 2 ? '<span class="pl i">Setup: ' + aGank.length + "</span>" : "")
        + (aKr.length ? '<span class="pl g">Sinergia: ' + aKr[0] + "</span>" : "")
        + (aScale.length >= 2 ? '<span class="pl i">Escalado (' + aScale.length + ")</span>" : "")
        + (aEarly.length >= 2 ? '<span class="pl w">Early (' + aEarly.length + ")</span>" : "")
      : '<span class="pl">Agregá aliados</span>';

    $("eDiag").innerHTML = eO.length
      ? '<span class="pl ' + (hTk ? "w" : "") + '">Tanques: ' + eTk + "</span>"
        + '<span class="pl ' + (mSq ? "i" : "") + '">Blanditos: ' + eSq + "</span>"
        + (eImm.length >= 2 ? '<span class="pl g">Inmóviles: ' + eImm.length + "</span>" : "")
        + (eDash >= 3 ? '<span class="pl b">Saltamuros: ' + eDash + "</span>" : "")
        + (eDive >= 3 ? '<span class="pl w">Dive: ' + eDive + "</span>" : "")
        + (ePoke >= 3 ? '<span class="pl i">Poke: ' + ePoke + "</span>" : "")
        + '<span class="pl ' + (hCC ? "b" : "") + '">CC: ' + eCC + "</span>"
        + (eHl.length ? '<span class="pl b">Curas: ' + eHl.length + "</span>" : "")
        + (eCr.length ? '<span class="pl w">Crit: ' + eCr.length + "</span>" : "")
        + (eSh.length ? '<span class="pl p">Escudos: ' + eSh.length + "</span>" : "")
        + (hPl ? '<span class="pl w">Peel: ' + (eHP[0] || ePl.length) + "</span>" : "")
        + (eAntiDash ? '<span class="pl b">Anti-Dash: ' + eAntiDashList[0] + "</span>" : "")
        + (eShieldBreak ? '<span class="pl b">Rompe-escudo: ' + eShieldBreakList[0] + "</span>" : "")
      : '<span class="pl">Agregá rivales</span>';

    const _ck = compKnowledge(aO, eO); const _arch = _ck.archetypes;
    if (_ck.aArch.length) $("aDiag").innerHTML += '<span class="pl p">Tu compo: ' + _ck.aArch.join(" + ") + '</span>';
    if (_arch.length) $("eDiag").innerHTML += '<span class="pl p">Compo: ' + _arch.join(" + ") + '</span>';
    const rad = $("compRadar");
    const _plan = [];
    if (_ck.eScale >= 2 && _ck.aScale <= 1) _plan.push("cerrá antes del min 27, ellos escalan más");
    if (_ck.aScale >= 2 && _ck.eScale <= 1) _plan.push("jugá a late, escalás más que ellos");
    if (_arch.includes("protect")) _plan.push("el carry rival es el objetivo, no el frontline");
    if (_arch.includes("split")) _plan.push("respondé la side de " + _ck.eSplit[0] + " o forzá 5v4");
    if (_arch.includes("poke")) _plan.push("engage rápido, no te dejes pokear");
    if (_arch.includes("dive")) _plan.push("peel a tu carry, guardá CC para el dive");
    if (_arch.includes("engage")) _plan.push("aguanta su engage, pelea en el contraataque");
    if (_ck.noCarry) _plan.push("sin carry confiable: jugá para vos");
    setTimeout(() => { const _sub = root.querySelector(".pick-recs-title"); if (_sub && _plan.length && !_sub.querySelector('.plan-line')) _sub.innerHTML += '<div class="plan-line" style="margin-top:4px;color:#f5b942;font-weight:600">Plan: ' + _plan.join(" · ") + '</div>'; }, 60);
    if (rad) {
      if (aO.length + eO.length === 0) {
        rad.innerHTML = '<div class="sub" style="text-align:center">Cargá aliados y rivales para ver el Radar 5v5 en vivo</div>';
      } else {
        const eFront = eO.filter(c => c.flags.includes("F")).length;
        const aCC = aO.filter(c => c.flags.includes("C")).length;
        const aPeel = aO.filter(c => c.flags.includes("P")).length;
        const bars = [
          ["Frontline", aFr, eFront, 4],
          ["Daño AP / AD", aAP + "/" + aAD, eAP + "/" + eAD, 5, aAP + aAD, eAP + eAD],
          ["CC / Engage", aCC, eCC, 4],
          ["Peel / Escudos", aPeel, ePl.length + eSh.length, 4],
          ["Dive / Movilidad", aO.filter(c => DIVERS.has(c.name)).length, eDive, 4]
        ];
        rad.innerHTML = bars.map(([lbl, avv, evv, mx, rawA, rawE]) => {
          const na = rawA !== undefined ? rawA : avv;
          const ne = rawE !== undefined ? rawE : evv;
          const pa = Math.min(100, Math.round((na / mx) * 100));
          const pe = Math.min(100, Math.round((ne / mx) * 100));
          return '<div class="rad-row">'
            + '<span class="rad-n a">' + avv + '</span>'
            + '<div class="rad-bar left"><div class="rad-f" style="width:' + pa + '%;background:#56b4f5"></div></div>'
            + '<span class="rad-lbl">' + lbl + '</span>'
            + '<div class="rad-bar"><div class="rad-f" style="width:' + pe + '%;background:#f2747d"></div></div>'
            + '<span class="rad-n e">' + evv + '</span>'
            + '</div>';
        }).join("");
      }
    }

    const jsw = $("jgSw"); jsw.innerHTML = "";
    if (jC.length) {
      jsw.appendChild(el("span", "sub", "JG rival:"));
      jC.forEach(n => {
        const p = el("span", "pl ck" + (n === ej ? " active" : ""), n);
        p.onclick = () => { S.jg = n; S.pv = null; renderDraft(); };
        jsw.appendChild(p);
      });
    }

    const mu = (ej && MU[ej]) ? MU[ej] : {};
    const res = [];

    const mySlotChamp = (S.mySlot !== null && S.board[S.mySlot]) ? S.board[S.mySlot].champ : null;
    Object.values(POOL).forEach(p => {
      if (S.bans.includes(p.name) || S.e.includes(p.name) || S.a.includes(p.name) || (!includeMySlot && p.name === mySlotChamp)) return;
      const scBase = Math.round(50 + (p.base - 50) * 0.6); // base = comodidad, comprimida para que no tape la compo
      let scJg = 0, scAlly = 0, scEnemy = 0;
      const rs = [];
      const addJg = (d, t, c, ch = []) => { scJg += d; if (t) rs.push({ t, c, ch, d }); };
      const addAl = (d, t, c, ch = []) => { scAlly += d; if (t) rs.push({ t, c, ch, d }); };
      const addEn = (d, t, c, ch = []) => { scEnemy += d; if (t) rs.push({ t, c, ch, d }); };

      if (mu[p.name]) {
        const [d, t] = mu[p.name];
        const gm = /\((\d+)g\)/.exec(t);
                const dShrink = (gm && /tuyo/i.test(t)) ? d * (+gm[1]) / (+gm[1] + 10) : d;
                const capD = Math.round(Math.max(-18, Math.min(18, dShrink)));
        addJg(capD, "JG vs " + ej + ": " + t, d >= 0 ? "g" : "b", [ej]);
        if (d < -10 && ej) { const ct = COUNTERTIP[p.name + "|" + ej]; if (ct) rs.push({ t: ct, c: "i", ch: [ej], ct: true }); }
      } else if (ej) {
        if (CMAP[ej] && CMAP[ej].flags.includes("T")) {
          const m = { "Gwen": 14, "Ivern": 4, "Jarvan IV": 4, "Xin Zhao": 4, "Elise": -6 }[p.name];
          if (m) addJg(m, p.name === "Gwen" ? "JG vs " + ej + " (tanque): %vida" : p.name === "Elise" ? "JG vs " + ej + " (tanque): cae" : "", m >= 0 ? "g" : "b", [ej]);
        } else {
          addJg(0, "JG vs " + ej + ": sin dato · manda la compo", "i", [ej]);
        }
      }
      if (ej) {
        const rec = ls.byVs[p.name + "|" + ej.toLowerCase()];
        if (rec && rec[0] + rec[1] >= 3) {
          const tot = rec[0] + rec[1], wr = rec[0] / tot;
          const adj = Math.round(Math.max(-12, Math.min(12, (wr - 0.5) * 24 * (Math.min(tot, 10) / 10))));
          addJg(adj, "Tu registro: " + rec[0] + "W–" + rec[1] + "L (" + Math.round(wr * 100) + "%)", wr >= 0.5 ? "g" : "b", [ej]);
        }
      }

      if (noFr) {
        const m = { "Jarvan IV": 14, "Xin Zhao": 10, "Ivern": -8, "Elise": -10, "Gwen": -4 }[p.name];
        addAl(m, m > 0 ? "Cubre falta de frontline" : "Tu equipo no tiene frontline", m > 0 ? "g" : "b");
      } else if (aFr >= 2 && p.name === "Ivern") addAl(4, "2+ frontlines aliadas para Daisy/E", "g");

      if (fAD) {
        const m = { "Elise": 22, "Gwen": 22, "Ivern": 4, "Jarvan IV": -4, "Xin Zhao": -2 }[p.name];
        addAl(m, m > 10 ? "Equipo full AD → suma daño mágico" : m < 0 ? "Suma otro AD a equipo full AD" : "", m > 0 ? "g" : "b");
      } else if (aO.length === 2 && aAP === 0 && aAD === 2) { const m = { "Elise": 8, "Gwen": 8, "Ivern": 2, "Jarvan IV": -2, "Xin Zhao": -1 }[p.name]; addAl(m, m > 0 ? "Van 2 AD: anticipá daño mágico" : "", m > 0 ? "g" : "b"); } else if (heavyAllyAP) {
        const m = { "Jarvan IV": 8, "Xin Zhao": 8, "Ivern": 2, "Elise": -12, "Gwen": -10 }[p.name];
        addAl(m, m > 5 ? "Balancea AD ante 3+ AP aliados" : m < 0 ? "Ya sobra AP en tu team" : "", m > 0 ? "g" : "b");
      }
      if (aEn) {
        const m = { "Ivern": -10, "Jarvan IV": 6, "Xin Zhao": 6, "Elise": 0, "Gwen": 2 }[p.name];
        if (m) addAl(m, p.name === "Ivern" ? "Doble Enchanter en el equipo" : "Doble enchanter aliado: tu engage vale oro", m > 0 ? "g" : "b");
      }
      if (aKr.length && p.name === "Ivern") addAl(aKr.length >= 2 ? 10 : 6, "Sinergia fuerte (" + aKr.slice(0, 2).join(" + ") + ")", "g", aKr.slice(0, 2));
      if (aWombo.length && p.name === "Jarvan IV") addAl(aWombo.length >= 2 ? 12 : 6, "Wombo con tu R (" + aWombo.slice(0, 2).join(" + ") + ")", "g", aWombo.slice(0, 2));
      if (aGank.length) {
        if (p.name === "Elise") addAl(aGank.length >= 2 ? 10 : 5, "Setup de Cocoon (" + aGank.slice(0, 2).join(", ") + ")", "g", aGank.slice(0, 2));
        else if (p.name === "Xin Zhao" && aGank.length >= 2) addAl(6, "Setup fácil de gank", "g", aGank.slice(0, 2));
        else if (p.name === "Jarvan IV" && aGank.length >= 2) addAl(4, "", "g");
      }
      knowledgeAdjust(p.name, _ck).forEach(([d,t,c]) => addAl(d,t,c));
      if (aScale.length >= 2) {
        if (p.name === "Ivern") addAl(5, "Protege tus escaladores", "g", aScale.slice(0, 2));
        if (p.name === "Elise") addAl(-8, "Elise cae mientras tu team escala", "b", aScale.slice(0, 2));
      }
      if (aEarly.length >= 2) {
        if (p.name === "Elise") addAl(8, "Compo de snowball temprano", "g", aEarly.slice(0, 2));
        if (p.name === "Xin Zhao") addAl(6, "Compo de snowball temprano", "g", aEarly.slice(0, 2));
        if (p.name === "Jarvan IV") addAl(4, "", "g");
        if (p.name === "Gwen") addAl(-4, "Tu team pelea antes de tus 2 ítems", "b", aEarly.slice(0, 2));
      }

      if (hTk) {
        const m = { "Gwen": 16 + (fAD ? 10 : 0), "Jarvan IV": 2, "Xin Zhao": 2, "Ivern": 2, "Elise": -12 }[p.name];
        addEn(m, p.name === "Gwen" ? eTk + " tanques → daño %vida" : p.name === "Elise" ? "Elise sufre vs " + eTk + " tanques" : "", m > 0 ? "g" : "b", eTkList.slice(0, 2));
      }
      if (mSq) {
        const m = { "Elise": 10, "Jarvan IV": 6, "Xin Zhao": 4, "Ivern": 0, "Gwen": -2 }[p.name];
        if (m) addEn(m, m >= 4 ? eSq + " blanditos para borrar" : "", m > 0 ? "g" : "b");
      }
      if (eImm.length >= 3 && p.name === "Jarvan IV") addEn(14, "Tu R atrapa " + eImm.length + " inmóviles", "g", eImm.slice(0, 3));
      else if (eImm.length >= 3 && p.name === "Elise") addEn(6, "Cocoon fácil a " + eImm.length + " inmóviles", "g", eImm.slice(0, 2));
      if (eDash >= 4 && p.name === "Jarvan IV") addEn(-14, eDash + " rivales saltan fuera de tu R", "b");
      else if (eDash >= 4 && (p.name === "Xin Zhao" || p.name === "Ivern")) addEn(6, "No dependés de encerrar en R", "g");
      if (eDive >= 3) {
        if (p.name === "Ivern") addEn(14, "Anti-dive élite vs " + eDive + " divers", "g", eDiveList.slice(0, 2));
        if (p.name === "Elise") addEn(-6, "Frágil ante compo de dive", "b", eDiveList.slice(0, 2));
        if (p.name === "Jarvan IV") addEn(4, "", "g");
      }
      if (ePoke >= 3) {
        if (p.name === "Jarvan IV") addEn(8, "Engage directo al poke rival", "g");
        if (p.name === "Gwen") addEn(8, "Tu W bloquea su poke a rango", "g");
        if (p.name === "Xin Zhao") addEn(-4, "Riesgo de kiting por poke", "b");
      }
      if (hCC) {
        const m = { "Jarvan IV": 6, "Xin Zhao": 4, "Ivern": 0, "Elise": -8, "Gwen": -2 }[p.name];
        if (m) addEn(m, p.name === "Elise" ? eCC + " CC frenan a Elise" : p.name === "Gwen" ? eCC + " CC frenan tu entrada" : eCC + " CC → Bruiser con Tenacidad", m > 0 ? "g" : "b");
      }
      if (eAntiDash) {
        if (p.name === "Jarvan IV") addEn(-7, "Corta tu E+Q al vuelo", "b", eAntiDashList);
        if (p.name === "Xin Zhao") addEn(-5, "Corta tu entrada con E", "b", eAntiDashList);
        if (p.name === "Ivern") addEn(4, "", "g");
      }
      if (eShieldBreak && p.name === "Ivern") addEn(-10, "Rompe tu escudo E al instante", "b", eShieldBreakList);
      if (eMorde) {
        if (p.name === "Ivern") addEn(-6, "Su R te deja sin Daisy", "b", ["Mordekaiser"]);
        if (p.name === "Gwen") addEn(6, "Derrite a Mordekaiser", "g", ["Mordekaiser"]);
      }
      if (eAntiCC && p.name === "Elise") addEn(-5, "Anulan tu Cocoon", "b", eAntiCCList);
      if (hPl && (p.name === "Jarvan IV" || p.name === "Xin Zhao")) addEn(-4, "Peel rival → ir Bruiser", "b", eHP.slice(0, 2));

      // Alerta GAP: caída línea → cierre (fuente: data.GAP)
      const gapEntry = GAP.find(g => g[0] === p.name);
      if (gapEntry && gapEntry.length >= 3) {
        const gEarly = gapEntry[1], gFin = gapEntry[2];
        const gdelta = gFin - gEarly;
        const gdeltaStr = (gdelta >= 0 ? "+" : "") + gdelta.toFixed(1);
        const gdetail = gEarly + "% → " + gFin + "%";
        if (gdelta <= -15) {
          rs.push({ t: "⚠️ Cierre " + gdeltaStr + " pts (" + gdetail + ") — cerrá antes del min 27", c: "b", ch: [] });
        } else if (gdelta <= -8) {
          rs.push({ t: "⚠️ Cierre " + gdeltaStr + " pts (" + gdetail + ")", c: "i", ch: [] });
        } else if (gdelta >= 3) {
          rs.push({ t: "✅ Cierre " + gdeltaStr + " pts (" + gdetail + ") — pick sólido", c: "g", ch: [] });
        }
      }

      // Under-sample warning (< 30g en el registro)
      const _sm = p.badge.match(/\((\d+)g\)/);
      if (_sm) {
        const _samples = parseInt(_sm[1], 10);
        if (_samples > 0 && _samples < 30) {
          rs.push({ t: "⚠️ Muestra chica (" + _samples + "g) — tomalo con pinzas", c: "w", ch: [] });
        }
      }

      let ak = p.modes[0][0];
      if (p.name === "Ivern" && (fAD || aEn)) ak = "ap";
      if (p.name === "Jarvan IV") ak = (mSq && !noFr && !hTk && !hCC && !hPl && eDash < 4 && !eAntiDash) ? "leth" : "bruiser";
      if (p.name === "Xin Zhao") ak = (eMeleeDuel >= 2 && !hTk) ? "lt" : "ad";
      if (p.name === "Gwen") ak = hTk ? "tank" : (ePoke >= 3 && !hTk ? "sr" : "burst");
      if (p.name === "Elise" && ((eCC >= 2 && eSq <= 2) || ePoke >= 3 || ej === "Jarvan IV")) ak = "ms";

      const validIds = p.modes.map(m => m[0]);
      const ck = (S.bo[p.name] && validIds.includes(S.bo[p.name])) ? S.bo[p.name] : (validIds.includes(ak) ? ak : validIds[0]);
      scAlly = Math.max(-40, Math.min(40, scAlly));
      scEnemy = Math.max(-40, Math.min(40, scEnemy));
      rs.sort((a,b) => Math.abs(b.d || 0) - Math.abs(a.d || 0));
      scJg = Math.max(-22, Math.min(22, scJg)); scAlly = Math.max(-22, Math.min(22, scAlly)); scEnemy = Math.max(-22, Math.min(22, scEnemy)); // cap jg/ally/enemy 22
      const sc = scBase + scJg + scAlly + scEnemy;
      res.push({ p, sc, scBase, scJg, scAlly, scEnemy, rs, plan: buildPlan(p.name, ck, ctx), ak, ck, ej });
    });

    return res.sort((a, b) => (b.sc - a.sc) || (b.p.base - a.p.base));
  }

  function injectDraftExtras() {
    const topEl = root.querySelector(".top");
    const stepperEl = root.querySelector(".stepper");
    if (topEl && !$("sideToggle")) {
      const st = document.createElement("div");
      st.id = "sideToggle";
      st.className = "nav";
      st.style.cssText = "margin-left:10px;display:inline-flex";
      st.innerHTML = '<button class="nb" data-side="blue">Azul</button><button class="nb" data-side="red">Rojo</button>';
      topEl.appendChild(st);
      st.querySelectorAll("[data-side]").forEach(b => {
        b.onclick = () => { S.side = b.dataset.side; renderSideToggle(); renderPickOrder(); };
      });
    }
    if (stepperEl && !$("banSection")) {
      const bs = document.createElement("div");
      bs.id = "banSection";
      bs.className = "card";
      bs.style.marginBottom = "14px";
      bs.innerHTML = '<div class="lbl">Bans del draft <span class="free" id="banInfo">0 / 10</span></div><div id="banGrid"></div><div class="hint" id="pickOrder" style="margin-top:8px"></div>';
      stepperEl.insertAdjacentElement("afterend", bs);
    }
  }

  function renderSideToggle() {
    const st = $("draftV2Header"); if (!st) return;
    st.querySelectorAll("[data-side]").forEach(b => {
      b.classList.toggle("active", b.dataset.side === S.side);
    });
  }

  function renderPickOrder() {
    const total = S.a.length + S.e.length;
    const next = total + 1;
    const bluePos = [1, 4, 5, 7, 10];
    const isBlue = bluePos.includes(next);
    const userIsBlue = S.side === "blue";
    const allyTurn = (userIsBlue && isBlue) || (!userIsBlue && !isBlue);
    const sideLabel = isBlue ? "AZUL" : "ROJO";

    const po = $("pickOrder");
    if (po) {
      const sideColor = isBlue ? "#56b4f5" : "#f2747d";
      const turnColor = allyTurn ? "#86efac" : "#fca5a5";
      const turnLabel = allyTurn ? "TU EQUIPO" : "ENEMIGO";
      po.innerHTML = 'Pick <b>#' + next + '</b> · <b style="color:' + sideColor + '">' + sideLabel + '</b> · <b style="color:' + turnColor + '">' + turnLabel + '</b>';
    }

    const ti = $("turnIndicator");
    if (ti) {
      const done = total >= 10;
      if (done) {
        ti.className = "turn-indicator done";
        ti.textContent = "Draft completo";
      } else if (allyTurn) {
        ti.className = "turn-indicator you";
        ti.textContent = "▶ Pick #" + next + " · " + sideLabel + " · TU TURNO";
      } else {
        ti.className = "turn-indicator enemy";
        ti.textContent = "Esperando: Pick #" + next + " · " + sideLabel;
      }
    }
  }

  function autoSetMode() {
    const total = S.a.length + S.e.length;
    const nextPick = total + 1;
    const bluePos = [1, 4, 5, 7, 10];
    const isBlue = bluePos.includes(nextPick);
    const userIsBlue = S.side === "blue";
    const isAlly = (userIsBlue && isBlue) || (!userIsBlue && !isBlue);
    S.mode = isAlly ? "ally" : "enemy";
  }

  function restructureDraftView() {
    const viewDraft = $("view-draft");
    if (!viewDraft) return;

    const oldSide = $("sideToggle");
    if (oldSide) oldSide.style.display = "none";

    const oldBanSection = $("banSection");
    if (oldBanSection) oldBanSection.style.display = "none";

    const mbar = root.querySelector(".mbar");
    if (mbar) mbar.style.display = "none";
    const ind = $("mInd");
    if (ind) ind.style.display = "none";

    if (!$("draftV2Header")) {
      const hd = document.createElement("div");
      hd.id = "draftV2Header";
      hd.className = "draft-v2-header";
      hd.innerHTML = '<div class="side-group">'
        + '<button data-side="blue">Azul</button>'
        + '<button data-side="red">Rojo</button>'
        + '</div>'
        + '<div class="turn-indicator" id="turnIndicator">—</div>';
      viewDraft.insertBefore(hd, viewDraft.firstChild);
      hd.querySelectorAll("[data-side]").forEach(b => {
        b.onclick = () => {
          S.side = b.dataset.side;
          autoSetMode();
          renderSideToggle();
          renderPickOrder();
          renderDraft();
        };
      });
    }

    if (!$("draftV2Bans")) {
      const bd = document.createElement("details");
      bd.id = "draftV2Bans";
      bd.className = "draft-v2-bans";
      bd.innerHTML = '<summary>Bans del draft <span class="cnt" id="bansCnt2">0 / 10</span></summary>'
        + '<div class="bans-inner"><div id="banChips2"></div><div id="banGrid2"></div></div>';
      const stepperEl = root.querySelector(".stepper");
      if (stepperEl && stepperEl.parentNode === viewDraft) {
        viewDraft.insertBefore(bd, stepperEl.nextSibling);
      } else {
        const hd = $("draftV2Header");
        if (hd && hd.parentNode === viewDraft) viewDraft.insertBefore(bd, hd.nextSibling);
        else viewDraft.appendChild(bd);
      }
    }

    renderSideToggle();
    renderPickOrder();
  }

  function banRanked() { // ban unificado: chips y cards usan esto
      const allies = S.a.map(x => CMAP[x]).filter(Boolean);
    const intent = (S.intent && POOL[S.intent] && !S.bans.includes(S.intent) && !S.a.includes(S.intent) && !S.e.includes(S.intent)) ? S.intent : null; // intent valido
      const cand = new Map(META_TIER.map(([n,wr,t]) => [n,{wr:parseFloat(wr),t}]));
      Object.keys(MU).forEach(n => { if (!cand.has(n)) cand.set(n,{wr:50,t:"Jungla rival"}); });
      ["Blitzcrank","Rell","Mordekaiser"].forEach(n => { if (!cand.has(n)) cand.set(n,{wr:50,t:"Counter de tu pool"}); });
      ["Zed","Fizz","Akali","Katarina","Malphite","Leona","Nautilus","Alistar","Rakan","Camille","Naafiri","Qiyana","Ekko"].forEach(n => { if (!cand.has(n)) cand.set(n,{wr:50,t:"Amenaza a tu compo"}); });
      return [...cand.entries()].filter(([n]) => !POOL[n] && !S.bans.includes(n) && !S.a.includes(n) && !S.e.includes(n)).map(([n,{wr,t}]) => {
        let sc = Math.round((wr - 50) * 2); const rs = [{ t: t, c: "bad" }];
        const poolNames = Object.keys(POOL);
        const wTot = poolNames.reduce((a,p) => a + Math.max(1, Math.round(50 + (POOL[p].base - 50) * 0.6) - 40), 0);
        let dmg = 0; let worst = null; let best = null;
        for (const p of poolNames) { const e = MU[n] && MU[n][p]; let m = 0;
          if (e) { const gm = /\((\d+)g\)/.exec(e[1]); const d = (gm && /tuyo/i.test(e[1])) ? e[0] * (+gm[1]) / (+gm[1] + 10) : e[0]; m = Math.round(Math.max(-18, Math.min(18, d))); }
          const w = intent ? (p === intent ? 1 : 0) : Math.max(1, Math.round(50 + (POOL[p].base - 50) * 0.6) - 40) / wTot;
          if (m < 0) dmg += w * (-m);
          if ((!intent || p === intent) && (!worst || m < worst[1])) worst = [p, m];
          if ((!intent || p === intent) && (!best || m > best[1])) best = [p, m]; }
        sc += Math.round(dmg);
        if (best && best[1] >= 10) { sc -= 3; rs.push({ t: "Tu " + best[0] + " lo counterea (+" + best[1] + ")", c: "good" }); }
        if (worst && worst[1] <= -8 && MU[n] && MU[n][worst[0]]) { rs.push({ t: "Counter de tu " + worst[0] + " (" + MU[n][worst[0]][1] + ")", c: "bad" }); }
        if ((!intent || intent === "Ivern") && (n === "Blitzcrank" || n === "Rell")) { sc += intent ? 6 : 2; rs.push({ t: "Rompe el escudo de Ivern", c: "bad" }); }
        if ((!intent || intent === "Ivern") && n === "Mordekaiser") { sc += intent ? 4 : 1; rs.push({ t: "Su R te deja sin Daisy", c: "bad" }); }
        const ba = banAdjust(n, allies); if (ba.sc) { sc += Math.min(8, ba.sc); ba.rs.forEach(t2 => rs.push({ t: t2, c: "bad" })); }
        return { n, sc, rs };
      }).sort((a,b) => b.sc - a.sc);
    }
  
    function renderBans() {
    if (S.intent && (S.bans.includes(S.intent) || S.a.includes(S.intent) || S.e.includes(S.intent))) S.intent = null; // intent cayo: vuelve a Auto
    S.b = new Set(S.bans.filter(n => n && POOL[n])); // S.b derivado de bans, sin desync
    const box = $("banChips2") || $("banChips");
    if (box) {
      box.innerHTML = "";
      Object.values(POOL).forEach(p => {
        const b = el("button", "bchip" + (S.b.has(p.name) ? " active" : ""), av(p.name, "sm") + "<span>" + p.name + "</span>");
        b.onclick = () => {
          S.pv = null;
          if (S.b.has(p.name)) {
            S.b.delete(p.name);
            const idx = S.bans.indexOf(p.name);
            if (idx >= 0) S.bans[idx] = null;
          } else {
            S.b.add(p.name);
            const idx = S.bans.indexOf(null);
            if (idx >= 0) S.bans[idx] = p.name;
          }
          renderBans();
          renderDraft();
        };
        box.appendChild(b);
      });
    }
    const grid = $("banGrid2") || $("banGrid");
    if (grid) {
      grid.innerHTML = "";
      const renderRow = (label, start) => {
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:6px;margin-top:6px;align-items:center;flex-wrap:wrap";
        const lbl = document.createElement("span");
        lbl.className = "sub";
        lbl.style.minWidth = "46px";
        lbl.textContent = label;
        row.appendChild(lbl);
        for (let i = 0; i < 5; i++) {
          const idx = start + i;
          const champ = S.bans[idx];
          const btn = document.createElement("button");
          btn.className = "bchip" + (champ ? " active" : "");
          btn.style.minWidth = "84px";
          if (champ) {
            btn.innerHTML = av(champ, "sm") + "<span>" + champ + "</span>";
            btn.onclick = () => {
              S.bans[idx] = null;
              if (POOL[champ]) S.b.delete(champ);
              renderBans();
              renderDraft();
            };
          } else {
            btn.innerHTML = '<span class="sub">' + (i + 1) + '</span>';
            btn.onclick = () => {
              S.banTarget = idx;
              $("sInp").focus();
              $("sInp").placeholder = "Banear slot " + (idx + 1) + "…";
            };
          }
          row.appendChild(btn);
        }
        return row;
      };
      grid.appendChild(renderRow("Azul:", 0));
      grid.appendChild(renderRow("Rojo:", 5));
    }
    const info = $("banInfo");
    if (info) info.textContent = S.bans.filter(b => b).length + " / 10";
    const info2 = $("bansCnt2"); if (info2) info2.textContent = S.bans.filter(b => b).length + " / 10";
    let rec = $("banRec");
    if (!rec && grid && grid.parentNode) { rec = document.createElement("div"); rec.id = "banRec"; rec.style.cssText = "display:flex;gap:6px;margin-top:8px;align-items:center;flex-wrap:wrap"; grid.parentNode.insertBefore(rec, grid.nextSibling); }
    if (rec) {
      
      const ranked = banRanked().filter(x => x.sc > 0).slice(0,5);
      
        
        
        
        
        
        
      
      rec.innerHTML = '<span class="sub" style="min-width:46px">Voy:</span>' + ["", ...Object.keys(POOL)].map(pn => '<button class="bchip' + ((S.intent || "") === pn ? " active" : "") + '"' + (pn && S.bans.includes(pn) ? ' style="opacity:.45;text-decoration:line-through"' : '') + ' data-intent="' + pn + '">' + (pn ? av(pn, "sm") + '<span>' + pn + '</span>' : '<span>Auto</span>') + '</button>').join("") + '<span class="sub" style="min-width:46px">Banear:</span>' + ranked.map(x =>
        '<button class="bchip" data-banrec="' + x.n + '" title="' + x.rs.map(r => r.t).join(" · ") + '">' + av(x.n,"sm") + '<span>' + x.n + ' ' + x.sc + '</span></button>').join("");
      rec.querySelectorAll("[data-intent]").forEach(btn => btn.onclick = () => { S.intent = btn.dataset.intent || null; renderBans(); renderDraft(); });
      rec.querySelectorAll("[data-banrec]").forEach(btn => btn.onclick = () => {
        const idx = simBanIndicesFor(S.side).find(i => !S.bans[i]) ?? S.bans.indexOf(null);
        if (idx >= 0) { S.bans[idx] = btn.dataset.banrec; renderBans(); renderDraft(); }
      });
    }
  }

  function renderResult() {
    const list = analyze(), wc = $("wCard"), rk = $("ranking"), ls = liveStats();
    rk.innerHTML = "";

    if (!list.length) {
      S.lastTop = null;
      const _alt = META_TIER.filter(([n]) => !S.a.includes(n) && !S.e.includes(n) && !S.b.has(n)).slice(0, 3);
      let _altHtml = "";
      if (_alt.length) {
        _altHtml = '<div class="hbody"><div class="sbox"><span class="sttl blue">Pool agotado — alternativas fuera del pool</span><div class="sub" style="margin:5px 0 8px">Ninguno de tus 5 champs está disponible. Estos son meta ' + PATCH + ' y no están tomados:</div>'
          + _alt.map(([n, wr, desc]) => '<div class="rrow" style="grid-template-columns:32px 1fr auto;cursor:default;margin-top:5px;padding:7px 10px">' + av(n, "sm") + '<span style="min-width:0"><span class="rname">' + n + '</span><span class="rmeta">' + desc + '</span></span><span class="rscore" style="color:#86efac">' + wr + '</span></div>').join("")
          + '<div class="note" style="margin-top:8px">Para sumar alguno a tu pool: agregalo a POOL en data.js (necesita base, badge, modes, prof).</div></div></div>';
      }
      wc.innerHTML = '<div class="hban"><div class="hin"><div><div class="ey n">Sin picks</div><div class="sub" style="margin-top:8px">Quitá un pick (aliado o rival) o desmarcá un ban para ver recomendaciones.</div></div></div></div>' + _altHtml;
      return;
    }

    let si = 0;
    if (S.pv) { const f = list.findIndex(x => x.p.name === S.pv); if (f >= 0) si = f; else S.pv = null; }
    const sh = list[si], ip = si > 0, pl = sh.plan;
    S.lastTop = sh;
    setAc(sh.p.color, sh.p.rgb);

    const tg = sh.p.modes.length > 1
      ? '<div class="nav">' + sh.p.modes.map(([id, lb]) => '<button class="nb ' + (sh.ck === id ? "active" : "") + '" data-k="' + id + '" style="font-size:13px;padding:5px 11px">' + lb + (sh.ak === id ? " ●AUTO" : "") + "</button>").join("") + "</div>"
      : "";

    const fmtS = v => (v >= 0 ? "+" : "") + v;
    const colS = v => v > 0 ? "#86efac" : v < 0 ? "#fca5a5" : "var(--txs)";

    const spellsHtml = sh.p.spells.split("+").map(s => {
      const nm = s.trim();
      return '<span class="kit-chip">' + spellIconHtml(nm) + "<span>" + nm + "</span></span>";
    }).join("");
    const petName = sh.p.pet.split("(")[0].trim();
    const petHtml = '<span class="kit-chip">' + itemIconsHtml(petName, "ico-sq") + "<span>" + sh.p.pet + "</span></span>";
    const recIcons = (pl.recallIcons || []).map(ic => itemIconsHtml(ic, "ico-sq")).join("");
    const recallHtml = '<span class="kit-chip">' + recIcons + "<span>" + sh.p.recall + "</span></span>";
    const maxHtml = '<span class="kit-chip" style="padding-left:10px"><span>Max: ' + sh.p.max + '</span></span>';

    const reasonsHtml = sh.rs.length
      ? sh.rs.map(rObj => {
          const avs = rObj.ch && rObj.ch.length ? '<span class="rs-avs">' + rObj.ch.map(c => av(c, "xs")).join("") + "</span>" : "";
          return '<span class="rs-card ' + rObj.c + '">' + avs + "<span>" + rObj.t + "</span></span>";
        }).join("")
      : '<span class="rs-card good">' + (sh.p.badge || "Tu pool") + '</span>';

    const bmRows = (BUILD_MARGINS[sh.p.name] || []).map(m => {
      const rec = ls.byBuild[sh.p.name + "|" + m.id];
      const logTxt = rec ? ' · <b style="color:' + (rec[0] >= rec[1] ? "#86efac" : "#fca5a5") + '">tuyo ' + rec[0] + "W–" + rec[1] + "L</b>" : "";
      const refWr = (m.who === "tuyo" && TUYO_META[sh.p.name + "|" + m.id]) ? TUYO_META[sh.p.name + "|" + m.id] : null;
      const tick = refWr ? '<div style="position:absolute;top:-2px;bottom:-2px;left:' + barPct(refWr) + '%;width:2px;background:#e6ecf5;opacity:.9" title="WR meta (' + refWr + '%)"></div>' : "";
      return '<div class="bm-row"><div class="bm-meta"><span>' + m.lb + '</span><span><b style="color:' + m.col + '">' + m.wr + '%</b> <span class="src">' + m.who + " · " + m.src + logTxt + '</span></span></div><div class="bm-bar" style="position:relative"><div class="bm-fill" style="width:' + barPct(m.wr) + "%;background:" + m.col + '"></div>' + tick + "</div></div>";
    }).join("");

    const metaItems = META_ITEMS[sh.p.name]
      ? '<div class="shrow"><span class="shc">Ítems meta ' + PATCH + ':</span><span class="shc" style="color:#93c5fd">' + META_ITEMS[sh.p.name] + "</span></div>" : "";

    wc.innerHTML =
      '<div class="hban">' + spl(sh.p.key)
      + '<div class="hin">'
      + '  <div class="htop">'
      + '    <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap">'
      + '      <span class="ey ' + (ip ? "pv" : "") + '">' + (ip ? "Vista previa #" + (si + 1) : "#1 Recomendado") + "</span>"
      + (ip ? '<button class="btn sm" id="bkTop">← #1</button>' : "")
      + '      <span class="ey n">Patch ' + PATCH + "</span>"
      + "    </div>"
      + '    <span class="scb">' + sh.sc + "<small>pts</small></span>"
      + "  </div>"
      + '  <div class="hid">' + av(sh.p.name, "lg") + '<div><div class="wn" style="color:' + sh.p.color + '">' + sh.p.name + '</div><div class="wb">' + sh.p.badge + "</div></div></div>"
      + '  <div class="kit-strip">' + spellsHtml + petHtml + recallHtml + maxHtml + "</div>"
      + '  <div class="smg" style="grid-template-columns:repeat(4,1fr);margin:10px 0 2px">'
      + '    <div class="sm"><div class="smv">' + sh.scBase + '</div><div class="sml">Base</div></div>'
      + '    <div class="sm"><div class="smv" style="color:' + colS(sh.scJg) + '">' + fmtS(sh.scJg) + '</div><div class="sml">JG rival</div></div>'
      + '    <div class="sm"><div class="smv" style="color:' + colS(sh.scAlly) + '">' + fmtS(sh.scAlly) + '</div><div class="sml">Tu team</div></div>'
      + '    <div class="sm"><div class="smv" style="color:' + colS(sh.scEnemy) + '">' + fmtS(sh.scEnemy) + '</div><div class="sml">Compo rival</div></div>'
      + "  </div>"
      + "</div></div>"
      + '<div class="hbody anim">'
      + '  <div class="reasons">' + reasonsHtml + "</div>"
      + '  <div class="sbox">'
      + '    <div class="sh"><span class="sttl">Runas específicas para este draft</span>' + tg + "</div>"
      + '    <div class="rgrid">'
      + '      <div class="rcolb"><div class="rtree"><span>' + pl.priName + "</span><span>Primaria</span></div>"
      +          pl.pri.map((x, i) => '<div class="rline ' + (i === 0 ? "key" : "") + (x.dyn && i > 0 ? " dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, i === 0) + "<span>" + x.nm + "</span></span>" + (x.why ? '<span class="rtag">' + x.why + "</span>" : "") + "</div>").join("")
      + "      </div>"
      + '      <div class="rcolb"><div class="rtree"><span>' + pl.secName + "</span><span>Secundaria + Shards</span></div>"
      +          pl.sec.map(x => '<div class="rline ' + (x.dyn ? "dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, false) + "<span>" + x.nm + "</span></span>" + (x.why ? '<span class="rtag">' + x.why + "</span>" : "") + "</div>").join("")
      + '        <div class="shrow">' + pl.shards.map(([t, dn]) => '<span class="shc ' + (dn ? "dyn" : "") + '">' + t + "</span>").join("") + "</div>"
      + "      </div>"
      + "    </div>"
      + (pl.runeTips && pl.runeTips.length ? '<div class="rune-notes">' + pl.runeTips.map(t => '<div class="rn-tip">' + t + "</div>").join("") + "</div>" : "")
      + "  </div>"
      + '  <div class="sbox">'
      + '    <div class="sh"><span class="sttl green">' + pl.title + '</span><span class="sub">Ámbar = adaptado al draft</span></div>'
      + '    <div class="bgrid">'
      +        pl.items.map(x => '<div class="bsl ' + (x.dyn ? "dyn" : "") + '"><div class="bsl-icos">' + itemIconsHtml(x.nm, "ico-lg") + '</div><div class="bsl-info"><div class="bsl-top"><span>' + x.slot + "</span>" + (x.dyn ? "<span>★</span>" : "") + '</div><div class="bsl-nm">' + x.nm + "</div>" + (x.why ? '<div class="bsl-why">' + x.why + "</div>" : "") + "</div></div>").join("")
      + "    </div>"
      + (pl.adapts.length ? '<div class="adapts">' + pl.adapts.map(([t, c]) => '<span class="pl ' + c + '">' + t + "</span>").join("") + "</div>" : "")
      + '    <div class="note">' + pl.note + "</div>"
      + "  </div>"
      + '  <div class="sbox"><div class="sh"><span class="sttl">Margen real de builds</span><span class="sub">marca blanca = WR meta</span></div>' + bmRows + metaItems + "</div>"
      + '  <div class="fbd"><b class="x">✕</b><div><b>PROHIBIDO:</b> ' + sh.p.forbid + "</div></div>"
      + '  <div class="sbox"><span class="sttl blue">Cierre min 14–25</span><ol class="cl">' + sh.p.close.map((c, i) => '<li><span class="sn">' + (i + 1) + "</span><span>" + c + "</span></li>").join("") + '</ol><div style="margin-top:9px;padding-top:8px;border-top:1px solid var(--bd)"><span class="pl i">Metas: ' + sh.p.goal + "</span></div></div>"
      + "</div>";

    const bk = $("bkTop");
    if (bk) bk.onclick = () => { S.pv = null; renderResult(); };
    wc.querySelectorAll(".nb[data-k]").forEach(b => b.onclick = () => { S.bo[sh.p.name] = b.dataset.k; renderResult(); });

    const mx = list[0].sc, mn = Math.min(...list.map(x => x.sc)), sp = Math.max(20, mx - mn + 15);
    list.forEach((it2, i) => {
      const pct = Math.max(10, Math.min(100, Math.round(((it2.sc - mn + 15) / sp) * 100)));
      const r = el("button", "rrow" + (i === 0 ? " first" : "") + (i === si ? " sel" : ""),
        '<span class="rk">' + (i + 1) + "</span>" + av(it2.p.name)
        + '<span style="min-width:0"><span class="rname" style="color:' + it2.p.color + '">' + it2.p.name + '</span><span class="rmeta">' + it2.plan.pri[0].nm + " · " + it2.plan.items[0].nm + " · JG " + fmtS(it2.scJg) + " / Team " + fmtS(it2.scAlly + it2.scEnemy) + "</span></span>"
        + '<span class="rscore">' + it2.sc + "</span>"
        + '<span class="rbar" style="width:' + pct + "%;background:" + it2.p.color + '"></span>');
      r.onclick = () => { S.pv = i === 0 ? null : it2.p.name; renderResult(); };
      rk.appendChild(r);
    });
  }

  const ROLE_SETS = {
    top: new Set(["Aatrox","Akali","Ambessa","Aurora","Camille","Cho'Gath","Darius","Dr. Mundo","Fiora","Gangplank","Garen","Gnar","Gragas","Gwen","Heimerdinger","Illaoi","Irelia","Jax","Jayce","K'Sante","Kayle","Kennen","Kled","Malphite","Mordekaiser","Nasus","Olaf","Ornn","Pantheon","Poppy","Quinn","Renekton","Riven","Rumble","Sett","Shen","Singed","Sion","Smolder","Swain","Tahm Kench","Teemo","Trundle","Tryndamere","Udyr","Urgot","Vayne","Vladimir","Volibear","Warwick","Yasuo","Yone","Yorick","Zaahen"]),
    mid: new Set(["Ahri","Akali","Akshan","Anivia","Annie","Aurelion Sol","Aurora","Azir","Cassiopeia","Corki","Diana","Ekko","Fizz","Galio","Gangplank","Heimerdinger","Hwei","Irelia","Jayce","Kassadin","Katarina","LeBlanc","Lissandra","Locke","Lux","Malzahar","Mel","Naafiri","Neeko","Orianna","Pantheon","Qiyana","Ryze","Swain","Sylas","Syndra","Taliyah","Talon","Twisted Fate","Veigar","Vel'Koz","Vex","Viktor","Vladimir","Xerath","Yasuo","Yone","Zed","Ziggs","Zoe"]),
    adc: new Set(["Aphelios","Ashe","Caitlyn","Corki","Draven","Ezreal","Jhin","Jinx","Kai'Sa","Kalista","Kog'Maw","Lucian","Miss Fortune","Nilah","Samira","Senna","Sivir","Smolder","Tristana","Twitch","Varus","Vayne","Xayah","Yunara","Zeri","Ziggs"]),
    sup: new Set(["Alistar","Bard","Blitzcrank","Brand","Braum","Janna","Karma","Leona","Lulu","Lux","Maokai","Mel","Milio","Morgana","Nami","Nautilus","Neeko","Pantheon","Poppy","Pyke","Rakan","Rell","Renata Glasc","Senna","Seraphine","Shaco","Sona","Soraka","Swain","Tahm Kench","Taric","Thresh","Vel'Koz","Xerath","Yuumi","Zilean","Zyra"])
  };
  function simRoleMatch(c, role) {
    if (role === "all") return true;
    if (role === "pool") return !!POOL[c.name];
    if (role === "jg") return c.flags.includes("J") || !!POOL[c.name];
    return ROLE_SETS[role] ? ROLE_SETS[role].has(c.name) : true;
  }

  function simPickChamp(n) {
    if (isUsed(n)) return;
    const phase = simGetPhase();
    // Si hay un slot armado (ban o pick), llenarlo
    if (S.armedSlot) {
      const { type, idx } = S.armedSlot;
      if (type === "ban" && phase === "ban" && !S.bans[idx]) {
        S.bans[idx] = n;
        if (POOL[n]) S.b.add(n);
        S.armedSlot = null; S.banTarget = null;
        S.pv = null; S.bo = {};
        renderDraft(); return;
      }
      if (type === "pick" && phase === "pick" && idx === simGetNextPickIdx()) {
        boardRemoveChamp(n);
        S.board[idx].champ = n;
        syncBoardToAE();
        S.armedSlot = null;
        S.pv = null; S.bo = {};
        renderDraft(); return;
      }
      S.armedSlot = null; S.banTarget = null; /*armedViejoSigue: cae al llenado normal*/
    }
    // Si no hay slot armado, llenar el siguiente en orden
    if (phase === "ban") {
      const bs = S.banSide || S.side; const mine = simBanIndicesFor(bs);
      const theirs = simBanIndicesFor(bs === "blue" ? "red" : "blue");
      const next = [...mine, ...theirs].find(i => !S.bans[i]) ?? -1;
      if (next !== -1) {
        S.bans[next] = n;
        if (POOL[n]) S.b.add(n);
        S.pv = null; S.bo = {};
        renderDraft(); return;
      }
    }
    if (phase === "pick") {
      const next = simGetNextPickIdx();
      if (next !== -1) {
        boardRemoveChamp(n);
        S.board[next].champ = n;
        syncBoardToAE();
        S.pv = null; S.bo = {};
        renderDraft(); return;
      }
    }
  }

  function simPhaseInfo() {
    const totalBans = S.bans.filter(b => b).length;
    const totalPicks = S.board.filter(s => s && s.champ).length;
    const nextPickIdx = (() => { for (let i = 0; i < 10; i++) if (!S.board[i].champ) return i; return -1; })();
    
    if (totalBans < 10) {
      return { text: "BANS " + totalBans + "/10 \u00b7 Simult\u00e1neos, en cualquier orden", cls: "you" };
    }
    if (totalPicks >= 10) {
      return { text: "DRAFT COMPLETO", cls: "done" };
    }
    
    const nextSide = PICK_ORDER[nextPickIdx];
    const sideLabel = nextSide === "blue" ? "AZUL" : "ROJO";
    const isMyTurnSlot = S.mySlot !== null && S.mySlot === nextPickIdx;
    
    if (isMyTurnSlot) {
      return { text: "★ TU PICK AHORA · Pick #" + (nextPickIdx + 1), cls: "you" };
    }
    
    if (S.mySlot !== null) {
      const myPos = PICK_ORDER.slice(0, S.mySlot + 1).filter(s => s === S.side).length;
      const myLetter = S.side === "blue" ? "B" : "R";
      const myStatus = S.board[S.mySlot].champ ? "✓" : "⏳";
      return { text: "PICKS " + totalPicks + "/10 · Siguiente: " + sideLabel + " · Tu pick: " + myLetter + myPos + " " + myStatus, cls: nextSide === S.side ? "you" : "enemy" };
    }
    
    return { text: "PICKS " + totalPicks + "/10 · Siguiente: " + sideLabel + " · Marca tu pick ★", cls: nextSide === S.side ? "you" : "enemy" };
  }

  function getActiveChamp() {
    const list = analyze(true);
    if (!list.length) return null;
    if (S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ) {
      const f = list.find(x => x.p.name === S.board[S.mySlot].champ);
      return f || null;
    }
    if (S.pv) {
      const f = list.find(x => x.p.name === S.pv);
      if (f) return f;
    }
    return list[0];
  }

  function renderStepBar() {
    const viewDraft = $("view-draft");
    if (!viewDraft) return;
    if (!$("draftStepBar")) {
      const bar = document.createElement("div");
      bar.id = "draftStepBar";
      bar.className = "draft-step-bar";
      viewDraft.insertBefore(bar, viewDraft.firstChild);
    }
    const bar = $("draftStepBar");
    if (!bar) return;
    const steps = [
      { n: 1, lbl: "1. Draft & Pick", step: 0 },
      { n: 2, lbl: "2. Runas & Build Cockpit", step: 1 }
    ];
    bar.innerHTML = steps.map((s, i) => {
      const cls = "draft-step" + (S.step === s.step ? " active" : "");
      const arrow = i < steps.length - 1 ? '<span class="draft-step-arrow">▸</span>' : '';
      return '<button class="' + cls + '" data-step-jump="' + s.step + '">'
        + '<span class="step-num">' + s.n + '</span>'
        + '<span class="step-lbl">' + s.lbl + '</span>'
        + '</button>' + arrow;
    }).join("");
    bar.querySelectorAll("[data-step-jump]").forEach(b => {
      b.onclick = () => { S.step = parseInt(b.dataset.stepJump, 10); S.armedSlot = null; S.banTarget = null; renderDraft(); };
    });
  }

  function simGetPhase() {
    const totalBans = S.bans.filter(b => b).length;
    const totalPicks = S.board.filter(s => s && s.champ).length;
    if (!S.skipBans && totalBans < 10) return "ban";
    if (totalPicks < 10) return "pick";
    return "done";
  }
  function simGetNextBanIdx() {
    for (let i = 0; i < 10; i++) if (!S.bans[i]) return i;
    return -1;
  }
  function simGetNextPickIdx() {
    for (let i = 0; i < 10; i++) if (!S.board[i].champ) return i;
    return -1;
  }
  function simGetLastFilledBanIdx() {
    for (let i = 9; i >= 0; i--) if (S.bans[i]) return i;
    return -1;
  }
  function simGetLastFilledPickIdx() {
    for (let i = 9; i >= 0; i--) if (S.board[i].champ) return i;
    return -1;
  }
  const BAN_ORDER = PICK_ORDER;
  function simBanIndicesFor(side) {
    return [0,1,2,3,4,5,6,7,8,9].filter(i => BAN_ORDER[i] === side);
  }
  function simPickIndicesFor(side) {
    return [0,1,2,3,4,5,6,7,8,9].filter(i => PICK_ORDER[i] === side);
  }

  function renderBoardSlots() {
    const viewDraft = $("view-draft");
    if (!viewDraft) return;
    ["aSlots","eSlots","draftV2Header","draftV2Bans","banSection","mInd","qJg","sRes","sClr","sInp","banChips","banGrid"].forEach(id => {
      const el2 = $(id); if (el2) el2.style.display = "none";
    });
    ["stepper","mbar"].forEach(cls => {
      const el2 = root.querySelector("." + cls); if (el2) el2.style.display = "none";
    });
    if (!$("draftBoard")) {
      const bd = document.createElement("div");
      bd.id = "draftBoard";
      const cont = $("draftStepDraft") || viewDraft;
      cont.insertBefore(bd, cont.firstChild);
    }
    const board = $("draftBoard");
    if (!board) return;

    if (S.simRole === undefined) S.simRole = "all";
    if (S.simQuery === undefined) S.simQuery = "";
    if (S.armedSlot === undefined) S.armedSlot = null;

    const phase = simGetPhase();
    const nextBanIdx = simGetNextBanIdx();
    const nextPickIdx = simGetNextPickIdx();
    const lastBanIdx = simGetLastFilledBanIdx();
    const lastPickIdx = simGetLastFilledPickIdx();
    const armedBanIdx = (S.armedSlot && S.armedSlot.type === "ban") ? S.armedSlot.idx : -1;
    const armedPickIdx = (S.armedSlot && S.armedSlot.type === "pick") ? S.armedSlot.idx : -1;

    const recList = analyze();
    const recMap = {};
    recList.forEach((it2, i) => { recMap[it2.p.name] = { rank: i + 1, score: it2.sc }; });

    const mkSideHtml = side => {
      const isBlue = side === "blue";
      const banIndices = simBanIndicesFor(side);
      let bansHtml = "";
      banIndices.forEach((idx, pos) => {
        const ch = S.bans[idx];
        const isNext = (phase === "ban" && !ch && side === S.side);
        const isArmed = idx === armedBanIdx;
        const isLocked = phase === "ban" && !isNext && !ch;
        let cls = "sim-ban-slot";
        if (ch) cls += " filled";
        if (isNext && !ch) cls += " next-slot";
        if (isArmed) cls += " armed";
        if (isLocked) cls += " locked";
        bansHtml += '<div class="' + cls + '" data-ban="' + idx + '" title="' + (ch || ("Ban " + (idx + 1))) + '">'
          + (ch ? av(ch, "xs") + '<span class="ban-x">✕</span>' : ((isBlue ? "B" : "R") + (pos + 1))) + '</div>';
      });

      const pickIndices = simPickIndicesFor(side);
      let picksHtml = "";
      pickIndices.forEach((idx, pos) => {
        const ch = S.board[idx].champ;
        const isMySide = PICK_ORDER[idx] === S.side;
        const isMySlot = S.mySlot === idx;
        const isNext = (phase === "pick" && idx === nextPickIdx);
        const isArmed = idx === armedPickIdx;
        const isLocked = phase !== "pick" && !ch;
        const label = (isBlue ? "B" : "R") + (pos + 1);
        let cls = "sim-pick-card";
        if (ch) cls += " filled"; else cls += " empty";
        if (isMySlot) cls += " you-pick";
        if (isNext && !ch) cls += " next-slot";
        if (isArmed) cls += " active-turn";
        if (isLocked) cls += " locked";
        let inner;
        if (ch) {
          const c = CMAP[ch];
          const splashUrl = c ? ('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + c.key + '_0.jpg') : '';
          const subText = isMySlot ? "Tu pick" : (isMySide ? "Aliado" : "Rival");
          inner = (splashUrl ? '<img class="pick-splash" src="' + splashUrl + '" alt="" loading="lazy" onerror="this.remove()">' : '')
            + '<div class="pick-grad"></div>'
            + '<div class="pick-inner"><span class="pick-slot-tag">' + (isMySlot ? "★ " + label : label) + '</span>'
            + '<div style="min-width:0;flex:1"><div class="pick-name">' + ch + '</div>'
            + '<div class="pick-sub">' + subText + (c ? (" · " + c.dmg) : "") + '</div></div>'
            + '<span class="pick-remove" data-rm-pick="' + idx + '" title="Quitar">×</span></div>';
        } else {
          const subText = isNext ? (!isMySide ? "Turno rival" : (S.mySlot === null || S.mySlot === idx) && !(S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ) ? "Tu turno" : "Turno aliado") : "Slot libre";
          inner = '<div class="pick-inner"><span class="pick-slot-tag">' + (isMySlot ? "★ " + label : label) + '</span>'
            + '<div style="min-width:0;flex:1"><div class="pick-name">' + (isMySlot ? "TU PICK" : (isMySide ? "Aliado" : "Rival")) + '</div>'
            + '<div class="pick-sub">' + subText + '</div></div></div>';
        }
        const starHtml = isMySide
          ? '<button class="sim-pick-star' + (isMySlot ? " active" : "") + '" data-star-pick="' + idx + '" title="' + (isMySlot ? "Desmarcar mi pick" : "Marcar como mi pick") + '">★</button>'
          : '';
        picksHtml += '<div class="' + cls + '" data-pick="' + idx + '">' + starHtml + inner + '</div>';
      });

      return '<div class="sim-side ' + side + '">'
        + '<div class="sim-side-head"><div><div class="team-name">' + (isBlue ? "Equipo Azul" : "Equipo Rojo") + '</div><div class="side-tag">' + (isBlue ? "Lado azul" : "Lado rojo") + '</div></div></div>'
        + '<div class="sim-bans-label"><span>Bans</span><span>' + (isBlue ? "1–5" : "6–10") + '</span></div>'
        + '<div class="sim-bans-row">' + bansHtml + '</div>'
        + '<div class="sim-picks-list">' + picksHtml + '</div>'
        + '</div>';
    };

    const q = (S.simQuery || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    const filtered = CHAMPS.filter(c => {
      if (!q && !simRoleMatch(c, S.simRole)) return false; // buscando, el filtro de rol no esconde resultados
      if (q && !c.norm.includes(q) && !(ALIAS[q] === c.name)) return false;
      return true;
    });

    if (q) { const _ord = matches(S.simQuery).map(c => c.name); filtered.sort((a, b) => { const ia = _ord.indexOf(a.name), ib = _ord.indexOf(b.name); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); }); }
    let gridHtml = "";
    if (!filtered.length) {
      gridHtml = '<div class="sim-empty-hint">Sin campeones para este filtro/búsqueda.</div>';
    } else {
      filtered.forEach(c => {
        const used = S.a.includes(c.name) || S.e.includes(c.name) || (S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === c.name);
        const banned = S.bans.includes(c.name);
        const rec = recMap[c.name];
        const inPool = !!POOL[c.name];
        let cls = "sim-champ";
        if (used) cls += " used";
        if (banned) cls += " banned";
        if (inPool) cls += " in-pool";
        if (rec) {
          if (rec.rank === 1) cls += " rec1";
          else if (rec.rank === 2) cls += " rec2";
          else if (rec.rank === 3) cls += " rec3";
        }
        const imgUrl = 'https://ddragon.leagueoflegends.com/cdn/' + DD + '/img/champion/' + c.key + '.png';
        const badge = rec ? '<span class="rec-badge' + (rec.rank === 2 ? " b2" : rec.rank === 3 ? " b3" : "") + '">#' + rec.rank + '</span>' : '';
        gridHtml += '<button class="' + cls + '" data-sim-champ="' + c.name + '" title="' + c.name + (rec ? (" · " + rec.score + " pts") : "") + '">'
          + badge
          + '<img src="' + imgUrl + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">'
          + '<span class="sc-name">' + c.name + '</span>'
          + '</button>';
      });
    }

    const roles = [
      ["all","Todos"],["pool","Mi Pool"],["jg","Jungla"],["top","Top"],["mid","Mid"],["adc","ADC"],["sup","Support"]
    ];

    let phaseText, phaseCls;
    if (phase === "ban") {
      const bs = S.banSide || S.side;
      const fillSide = simBanIndicesFor(bs).some(i => !S.bans[i]) ? bs : (bs === "blue" ? "red" : "blue");
      const sideLbl = fillSide === "blue" ? "AZUL" : "ROJO";
      const isMine = fillSide === S.side;
      phaseText = "BANS " + S.bans.filter(x => x).length + "/10 · " + (isMine ? "CARGANDO TUS BANS" : "CARGANDO BANS RIVALES") + " (" + sideLbl + ")";
      phaseCls = isMine ? "you" : "enemy";
    } else if (phase === "pick") {
      const sp = PICK_ORDER[nextPickIdx];
      const sideLbl = sp === "blue" ? "AZUL" : "ROJO";
      const isMine = sp === S.side;
      phaseText = "PICKS " + S.board.filter(s => s && s.champ).length + "/10 · Pick #" + (nextPickIdx + 1) + " · " + (isMine ? "TU TURNO" : "TURNO RIVAL") + " (" + sideLbl + ")";
      phaseCls = isMine ? "you" : "enemy";
    } else {
      phaseText = "DRAFT COMPLETO";
      phaseCls = "done";
    }

    const armedMsg = S.armedSlot
      ? '<div class="sim-armed-hint">' + (S.armedSlot.type === "ban" ? "Slot armado: BAN" : "Slot armado: PICK") + ' — hacé clic en un campeón</div>'
      : '';

    board.innerHTML = '<div class="sim-wrap">'
      + '<div class="sim-topbar">'
      +   '<div class="sim-topbar-left">'
      +     '<div class="sim-title">Draft <span>Coach</span> · ' + PATCH + '</div>'
      +     '<div class="sim-side-switch">'
      +       '<button data-sim-side="blue" class="' + (S.side === "blue" ? "active" : "") + '">Lado Azul</button>'
      +       '<button data-sim-side="red" class="' + (S.side === "red" ? "active" : "") + '">Lado Rojo</button>'
      +     '</div>'
      +     '<span class="sim-turn-pill ' + phaseCls + '">' + phaseText + '</span>'
      +   '</div>'
      +   '<div class="sim-topbar-right">' + (phase === "ban" ? '<button class="btn sm ok" id="simSkipBansBtn">Saltar bans →</button>' : "") + '<button class="btn sm" id="simUndoBtn">↶ Deshacer</button>'
      +     '<button class="btn sm" id="simDemoBtn">Demo</button>'
      +     '<button class="btn sm dg" id="simResetBtn">Reiniciar</button>'
      +   '</div>'
      + '</div>'
      + '<div class="sim-grid">'
      +   mkSideHtml("blue")
      +   '<div class="sim-center">'
      +     armedMsg
      +     '<div class="sim-search-row">'
      +       '<input class="sim-search-input" id="simSearch" placeholder="Buscar campeón (ej. ivern, j4, yi)…" value="' + (S.simQuery || "").replace(/"/g, "&quot;") + '">'
      +     '</div>'
      +     '<div class="sim-role-bar">'
      +       roles.map(([id, lb]) => '<button class="sim-role-btn' + (S.simRole === id ? " active" : "") + (id === "pool" ? " pool-btn" : "") + '" data-sim-role="' + id + '">' + lb + '</button>').join("")
      +     '</div>'
      +     '<div id="draftPickRecs" class="pick-recs"></div>'
      +     '<div class="sim-champ-grid">' + gridHtml + '</div>'
      +   '</div>'
      +   mkSideHtml("red")
      + '</div>'
      + '</div>';



    const _rc = $("draftPickRecs");
    if (_rc && S.step === 0) renderPickRecsInto(_rc);
    board.onclick = (ev) => {
      const roleBtn = ev.target.closest("[data-sim-role]");
      if (roleBtn) { S.simRole = roleBtn.dataset.simRole; renderBoardSlots(); return; }
      const sideBtn = ev.target.closest("[data-sim-side]");
      if (sideBtn) {
        S.side = sideBtn.dataset.simSide;
        S.mySlot = null; S.step = 0;
        syncBoardToAE();
        S.armedSlot = null; S.banTarget = null;
        S.mode = "ally"; S.banSide = null;
        renderDraft(); return;
      }
      const rmBtn = ev.target.closest("[data-rm-pick]");
      if (rmBtn) {
        const idx = parseInt(rmBtn.dataset.rmPick, 10);
        if (idx === lastPickIdx) {
          const ch = S.board[idx].champ;
          if (ch) { S.board[idx].champ = null; S.b.delete(ch); if (S.mySlot === idx) S.step = 0; S.pv = null; S.bo = {}; /*rmPickLimpia*/ syncBoardToAE(); }
          S.armedSlot = null;
          renderDraft();
        }
        return;
      }
      const starBtn = ev.target.closest("[data-star-pick]");
      if (starBtn) {
        const idx = parseInt(starBtn.dataset.starPick, 10);
        S.mySlot = (S.mySlot === idx) ? null : idx;
        if (S.mySlot === null) S.step = 0; S.pv = null; S.bo = {};
        syncBoardToAE();
        renderDraft(); return;
      }
      const banSlot = ev.target.closest("[data-ban]");
      if (banSlot) {
        const idx = parseInt(banSlot.dataset.ban, 10);
        if (S.bans[idx]) {
          if (true) {
            const ch = S.bans[idx];
            S.bans[idx] = null;
            if (POOL[ch]) S.b.delete(ch);
            S.armedSlot = null; S.banTarget = null;
          }
        } else if (phase === "ban" && !S.bans[idx]) {
          S.armedSlot = { type: "ban", idx };
          S.banTarget = idx;
        }
        renderDraft(); return;
      }
      const pickSlot = ev.target.closest("[data-pick]");
      if (pickSlot) {
        const idx = parseInt(pickSlot.dataset.pick, 10);
        if (S.board[idx].champ) {
          if (idx === lastPickIdx) {
            const ch = S.board[idx].champ;
            S.board[idx].champ = null;
            S.b.delete(ch);
            if (S.mySlot === idx) S.step = 0; S.pv = null; S.bo = {};
            syncBoardToAE();
            S.armedSlot = null;
          }
        } else if (phase === "pick" && idx === nextPickIdx) {
          S.armedSlot = { type: "pick", idx };
          S.mode = PICK_ORDER[idx] === S.side ? "ally" : "enemy";
        }
        renderDraft(); return;
      }
      const champBtn = ev.target.closest("[data-sim-champ]");
      if (champBtn) { if (champBtn.classList.contains("used") || champBtn.classList.contains("banned")) return; S.simQuery = ""; simPickChamp(champBtn.dataset.simChamp); const _f4 = $("simSearch"); if (_f4) _f4.focus(); return; }
    };

    const simS = $("simSearch");
    if (simS) {
      simS.oninput = () => {
        S.simQuery = simS.value;
        renderBoardSlots();
        const el2 = $("simSearch");
        if (el2) { el2.focus(); el2.selectionStart = el2.selectionEnd = el2.value.length; }
      };
      simS.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (!(S.simQuery || "").trim()) return;
          const match = matches(S.simQuery).find(c => !S.a.includes(c.name) && !S.e.includes(c.name) && !S.bans.includes(c.name)
            && !(S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === c.name));
          if (!match) return;
          S.simQuery = "";
          simPickChamp(match.name);
          const _f2 = $("simSearch"); if (_f2) _f2.focus();
        } else if (e.key === "Escape") {
          S.simQuery = "";
          renderBoardSlots();
          const _f3 = $("simSearch"); if (_f3) _f3.focus();
        }
      };
    }
    const demoB = $("simDemoBtn"); if (demoB) demoB.onclick = runDemo;
    const rstB = $("simResetBtn"); if (rstB) rstB.onclick = resetDraft;
    const skB = $("simSkipBansBtn"); if (skB) skB.onclick = () => { S.skipBans = true; S.armedSlot = null; S.banTarget = null; renderDraft(); };
    const unB = $("simUndoBtn"); if (unB) unB.onclick = () => {
      if (phase === "pick" || phase === "done") {
        if (lastPickIdx >= 0) { const ch = S.board[lastPickIdx].champ; S.board[lastPickIdx].champ = null; if (S.mySlot === lastPickIdx) { S.mySlot = null; S.step = 0; /*undoVuelveDraft*/ } S.pv = null; S.bo = {}; syncBoardToAE(); S.armedSlot = null; renderDraft(); return; }
      }
      if (lastBanIdx >= 0) { const ch = S.bans[lastBanIdx]; S.bans[lastBanIdx] = null; if (POOL[ch]) S.b.delete(ch); S.skipBans = false; S.armedSlot = null; S.banTarget = null; renderDraft(); }
    };
  }

  function renderPickRecsInto(container) {
    const list = analyze();
    container.innerHTML = "";
    if (!list.length) {
      container.innerHTML = '<div class="pick-recs-empty">No hay picks disponibles. Armá el draft o desmarcá un ban.</div>';
      return;
    }
    S.lastTop = list[0];
    const phase = simGetPhase();
    const nextPickIdx = simGetNextPickIdx();
    const isPickPhase = phase === "pick";
    const myChamp = (S.mySlot !== null && S.board[S.mySlot]) ? S.board[S.mySlot].champ : null;
    const isAllyTurn = isPickPhase && nextPickIdx !== -1 && PICK_ORDER[nextPickIdx] === S.side && S.mySlot !== null && S.mySlot !== nextPickIdx && !myChamp;
    const isMyTurn = isPickPhase && nextPickIdx !== -1 && PICK_ORDER[nextPickIdx] === S.side && !myChamp && (S.mySlot === null || S.mySlot === nextPickIdx);
    const isRivalTurn = isPickPhase && nextPickIdx !== -1 && PICK_ORDER[nextPickIdx] !== S.side;

    const header = document.createElement("div");
    header.className = "pick-recs-header";
    let hdrSub;
    if (phase === "ban") hdrSub = "Terminá la fase de bans primero — las picks se habilitan después.";
    else if (phase === "done") hdrSub = "Draft completo.";
    else if (isMyTurn) hdrSub = "Es tu turno — elegí uno de los picks sugeridos para tu equipo.";
    else if (myChamp) hdrSub = "Ya pickeaste " + myChamp + " — seguí simulando el draft o pasá a runas.";
    else if (isAllyTurn) hdrSub = "Turno de un aliado — simulá su pick arriba.";
    else if (isRivalTurn) hdrSub = "Es turno del rival — elegí un campeón para simular su pick.";
    else hdrSub = "Esperá tu turno.";
    header.innerHTML = '<div class="pick-recs-title">' + (phase === "ban" ? 'Bans <span>recomendados</span>' : 'Recomendaci\u00f3n <span>del draft</span>') + '</div>'
      + '<div class="pick-recs-sub">' + hdrSub + '</div>';
    container.appendChild(header);
    header.querySelectorAll("[data-ban-side]").forEach(b => { b.onclick = () => { S.banSide = b.dataset.banSide === "mine" ? S.side : (S.side === "blue" ? "red" : "blue"); renderDraft(); }; });

    const grid = document.createElement("div");
    grid.className = "pick-recs-grid";

    (phase === "ban" ? banRanked().filter(x => x.sc > 0).map(x => ({ p: { name: x.n, color: "#fca5a5" }, sc: x.sc, rs: x.rs })) : list).slice(0, phase === "ban" ? 5 : 3).forEach((it2, i) => {
      const card = document.createElement("div");
      card.className = "pick-rec" + (i === 0 ? " top" : "") + (phase === "ban" ? " ban-rec" : "");
      const c = CMAP[it2.p.name];
      const splashUrl = c ? ('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + c.key + '_0.jpg') : '';
      const reasons = it2.rs.slice(0, 4);
      const reasonsHtml = reasons.length
        ? reasons.map(r => '<span class="pick-rec-reason ' + r.c + '">' + r.t + '</span>').join("")
        : '<span class="pick-rec-reason good">' + (it2.p.badge || "Tu pool") + '</span>' + (() => { const m = META_TIER.find(([n]) => n === it2.p.name); return m ? '<span class="pick-rec-reason">Meta JG ' + m[1] + ' WR</span>' : ""; })();
      card.innerHTML = '<div class="pick-rec-head">'
        + (splashUrl ? '<img class="pick-rec-splash" src="' + splashUrl + '" alt="" loading="lazy" onerror="this.remove()">' : '')
        + '<div class="pick-rec-head-inner">'
        +   '<span class="pick-rec-rank">#' + (i + 1) + '</span>'
        +   av(it2.p.name, "lg")
        +   '<div style="min-width:0;flex:1"><div class="pick-rec-name" style="color:' + it2.p.color + '">' + it2.p.name + '</div></div>'
        +   '<div class="pick-rec-score">' + it2.sc + '<small>' + "pts" + '</small></div>'
        + '</div>'
        + '</div>'
        + '<div class="pick-rec-reasons">' + reasonsHtml + '</div>'
        + '<div class="pick-rec-foot"><button class="pick-rec-btn" data-rec-pick="' + it2.p.name + '">'
        +   (myChamp ? "Ya pickeaste " + myChamp : isAllyTurn ? "Turno aliado — elegí arriba" : isMyTurn ? "★ Pickear para tu equipo →" : isRivalTurn ? "Turno rival — elegí arriba" : (phase === "ban" ? "\u2715 Banear" : "Draft completo"))
        + '</button></div>';
      const btn = card.querySelector("[data-rec-pick]");
      if (phase === "ban") {
        const misBansLlenos = !simBanIndicesFor(S.side).some(i => !S.bans[i]);
        if (misBansLlenos) { btn.disabled = true; btn.style.opacity = "0.45"; btn.style.cursor = "not-allowed"; btn.textContent = "Tus bans ya están cargados"; }
        btn.onclick = () => { const nb = simBanIndicesFor(S.side).find(i => !S.bans[i]) ?? -1; if (nb !== -1) { S.bans[nb] = it2.p.name; if (POOL[it2.p.name]) S.b.add(it2.p.name); S.armedSlot = null; S.banTarget = null; if (typeof syncBoardToAE === "function") syncBoardToAE(); renderDraft(); } };
      } else if (isMyTurn) {
        btn.onclick = () => {
          if (S.mySlot === null && isMyTurn) S.mySlot = nextPickIdx;
          boardRemoveChamp(it2.p.name);
          S.board[nextPickIdx].champ = it2.p.name;
          syncBoardToAE();
          S.pv = null; S.bo = {};
          if (isMyTurn) S.step = 1;
          renderDraft();
        };
      } else {
        btn.disabled = true;
        btn.style.opacity = "0.45";
        btn.style.cursor = "not-allowed";
      }
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function renderStepNav(container, prevStep, nextStep, nextLabel, nextDisabled, nextMsg) {
    const nav = document.createElement("div");
    nav.className = "step-nav";
    let prevHtml = prevStep !== null
      ? '<button class="btn prev" data-step-jump="' + prevStep + '">← ' + (prevStep === 0 ? "Volver al Draft" : prevStep === 1 ? "Volver a Runas" : "Volver") + '</button>'
      : '<span></span>';
    let nextHtml = '';
    if (nextStep !== null) {
      if (nextDisabled) {
        nextHtml = '<button class="btn" disabled style="opacity:.45;cursor:not-allowed">' + nextLabel + '</button>';
        if (nextMsg) {
          const msg = document.createElement("div");
          msg.className = "sub";
          msg.style.cssText = "margin-top:6px;text-align:right;font-size:11px";
          msg.textContent = nextMsg;
          nav.innerHTML = prevHtml + '<div>' + nextHtml + '</div>';
          nav.appendChild(msg);
          container.appendChild(nav);
          nav.querySelectorAll("[data-step-jump]").forEach(b => {
            b.onclick = () => { S.step = parseInt(b.dataset.stepJump, 10); renderDraft(); };
          });
          return;
        }
      } else {
        nextHtml = '<button class="btn next" data-step-jump="' + nextStep + '">' + nextLabel + ' →</button>';
      }
    } else {
      nextHtml = '<span></span>';
    }
    nav.innerHTML = prevHtml + nextHtml;
    container.appendChild(nav);
    nav.querySelectorAll("[data-step-jump]").forEach(b => {
      b.onclick = () => { S.step = parseInt(b.dataset.stepJump, 10); renderDraft(); };
    });
  }

  function renderRunesStepInto(container) {
    const sh = getActiveChamp();
    if (!sh) {
      container.innerHTML = '<div class="pick-recs-empty">' + ((S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ) ? ('Tu pick ' + S.board[S.mySlot].champ + ' no está en tu pool: no hay runas/build cargadas para él.') : 'Elegí primero un campeón en el Paso 1 (Pick).') + '</div>';
      renderStepNav(container, 0, null);
      return;
    }
    const pl = sh.plan;
    const c = CMAP[sh.p.name];
    const splashUrl = c ? ('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + c.key + '_0.jpg') : '';
    const fromMySlot = S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === sh.p.name;

    const hero = document.createElement("div");
    hero.className = "step-hero";
    hero.innerHTML = (splashUrl ? '<img class="step-hero-splash" src="' + splashUrl + '" alt="" loading="lazy" onerror="this.remove()">' : '')
      + '<div class="step-hero-inner">'
      +   av(sh.p.name, "lg")
      +   '<div style="min-width:0;flex:1">'
      +     '<div class="step-hero-name" style="color:' + sh.p.color + '">' + sh.p.name + '</div>'
      +     '<div class="step-hero-sub">' + pl.priName + ' + ' + pl.secName + ' · ' + sh.p.badge + '</div>'
      +   '</div>'
      +   '<span class="step-hero-pick-flag' + (fromMySlot ? '' : ' rec') + '">' + (fromMySlot ? '★ TU PICK' : '★ RECOMENDADO #' + (1 + Math.max(0, analyze(true).findIndex(x => x.p.name === sh.p.name)))) + '</span>'
      + '</div>';
    container.appendChild(hero);
    const kStrip = document.createElement("div");
    kStrip.className = "kit-strip";
    kStrip.style.cssText = "margin:-4px 0 12px";
    const spHtml = sh.p.spells.split("+").map(s => '<span class="kit-chip">' + spellIconHtml(s.trim()) + "<span>" + s.trim() + "</span></span>").join("");
    const ptName = sh.p.pet.split("(")[0].trim();
    const recIcs = (pl.recallIcons || []).map(ic => itemIconsHtml(ic, "ico-sq")).join("");
    kStrip.innerHTML = spHtml + '<span class="kit-chip">' + itemIconsHtml(ptName, "ico-sq") + "<span>" + sh.p.pet + '</span></span><span class="kit-chip">' + recIcs + "<span>" + sh.p.recall + '</span></span><span class="kit-chip" style="padding-left:10px"><span>Max: ' + sh.p.max + "</span></span>";
    container.appendChild(kStrip);

    const narrow = document.createElement("div");
    narrow.className = "step-content-narrow";

    const tg = sh.p.modes.length > 1
      ? '<div class="nav">' + sh.p.modes.map(([id, lb]) => '<button class="nb ' + (sh.ck === id ? "active" : "") + '" data-mode-switch="' + id + '" style="font-size:13px;padding:5px 11px">' + lb + (sh.ak === id ? " ●AUTO" : "") + '</button>').join("") + '</div>'
      : "";

    const runesBox = document.createElement("div");
    runesBox.className = "sbox";
    runesBox.innerHTML = '<div class="sh"><span class="sttl">Runas · específicas para este draft</span>' + tg + '</div>'
      + '<div class="rgrid">'
      +   '<div class="rcolb"><div class="rtree"><span>' + pl.priName + '</span><span>Primaria</span></div>'
      +     pl.pri.map((x, i) => '<div class="rline ' + (i === 0 ? "key" : "") + (x.dyn && i > 0 ? " dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, i === 0) + '<span>' + x.nm + '</span></span>' + (x.why ? '<span class="rtag">' + x.why + '</span>' : "") + '</div>').join("")
      +   '</div>'
      +   '<div class="rcolb"><div class="rtree"><span>' + pl.secName + '</span><span>Secundaria + Shards</span></div>'
      +     pl.sec.map(x => '<div class="rline ' + (x.dyn ? "dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, false) + '<span>' + x.nm + '</span></span>' + (x.why ? '<span class="rtag">' + x.why + '</span>' : "") + '</div>').join("")
      +     '<div class="shrow">' + pl.shards.map(([t, dn]) => '<span class="shc ' + (dn ? "dyn" : "") + '">' + t + '</span>').join("") + '</div>'
      +   '</div>'
      + '</div>'
      + (pl.runeTips && pl.runeTips.length ? '<div class="rune-notes">' + pl.runeTips.map(t => '<div class="rn-tip">' + t + '</div>').join("") + '</div>' : "");
    narrow.appendChild(runesBox);

    // Items box también en Runas (opcional) — no, se muestra en Build
    // No lo incluimos acá. Solo runas.

    container.appendChild(narrow);

    runesBox.querySelectorAll("[data-mode-switch]").forEach(b => {
      b.onclick = () => { S.bo[sh.p.name] = b.dataset.modeSwitch; renderDraft(); };
    });

    renderStepNav(container, 0, 2, "Ver Build y cierre", false, null);
  }

  
  function renderCockpitInto(container) {
    const sh = getActiveChamp();
    if (!sh) {
      container.innerHTML = '<div class="pick-recs-empty">' + ((S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ) ? ('Tu pick ' + S.board[S.mySlot].champ + ' no está en tu pool: no hay runas/build cargadas para él.') : 'Elegí primero un campeón en el Paso 1 (Pick).') + '</div>';
      renderStepNav(container, 0, null);
      return;
    }
    const pl = sh.plan;
    const c = CMAP[sh.p.name];
    const splashUrl = c ? ('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + c.key + '_0.jpg') : '';
    const fromMySlot = S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === sh.p.name;
    const ls = liveStats();

    setAc(sh.p.color, sh.p.rgb);

    // Barra superior de hechizos y kit
    const spHtml = sh.p.spells.split("+").map(s => '<span class="kit-chip">' + spellIconHtml(s.trim()) + "<span>" + s.trim() + "</span></span>").join("");
    const ptName = sh.p.pet.split("(")[0].trim();
    const recIcs = (pl.recallIcons || []).map(ic => itemIconsHtml(ic, "ico-sq")).join("");

    const hero = document.createElement("div");
    hero.className = "cockpit-hero";
    hero.innerHTML = (splashUrl ? '<img class="cockpit-splash" src="' + splashUrl + '" alt="" loading="lazy" onerror="this.remove()">' : '')
      + '<div class="cockpit-hero-inner">'
      +   '<div class="cockpit-identity">'
      +     av(sh.p.name, "lg")
      +     '<div>'
      +       '<div class="cockpit-name" style="color:' + sh.p.color + '">' + sh.p.name + '</div>'
      +       '<div class="cockpit-badge">' + (fromMySlot ? '★ TU PICK SELECCIONADO' : '★ RECOMENDACIÓN #' + (1 + Math.max(0, analyze().findIndex(x => x.p.name === sh.p.name)))) + ' · ' + sh.p.badge + '</div>'
      +     '</div>'
      +   '</div>'
      +   '<div class="kit-strip">'
      +     spHtml
      +     '<span class="kit-chip">' + itemIconsHtml(ptName, "ico-sq") + '<span>' + sh.p.pet + '</span></span>'
      +     '<span class="kit-chip">' + recIcs + '<span>' + sh.p.recall + '</span></span>'
      +     '<span class="kit-chip"><span>' + sh.p.max + '</span></span>'
      +   '</div>'
      + '</div>';
    container.appendChild(hero);

    // Contenedor Widescreen de 2 columnas paralelas
    const grid = document.createElement("div");
    grid.className = "cockpit-grid";

    // COLUMNA 1 (IZQUIERDA): Runas + Sinergias + Desglose de puntos
    const colLeft = document.createElement("div");
    colLeft.className = "cockpit-col";

    // Sinergias / Razones
    const reasonsBox = document.createElement("div");
    reasonsBox.className = "sbox";
    const rsHtml = sh.rs.length
      ? sh.rs.map(rObj => {
          const avs = rObj.ch && rObj.ch.length ? '<span class="rs-avs">' + rObj.ch.map(c2 => av(c2, "xs")).join("") + "</span>" : "";
          return '<span class="rs-card ' + rObj.c + '">' + avs + '<span>' + rObj.t + '</span></span>';
        }).join("")
      : '<span class="rs-card good">' + (sh.p.badge || "Tu pool") + '</span>';
    reasonsBox.innerHTML = '<div class="sh"><span class="sttl">Sinergias & Razones del Draft</span></div><div class="reasons" style="margin:4px 0 0">' + rsHtml + '</div>';
    colLeft.appendChild(reasonsBox);

    // Desglose de puntos
    const fmtS = v => (v >= 0 ? "+" : "") + v;
    const colS = v => v > 0 ? "#86efac" : v < 0 ? "#fca5a5" : "var(--txs)";
    const sb = document.createElement("div");
    sb.className = "smg";
    sb.innerHTML = '<div class="sm"><div class="smv">' + sh.scBase + '</div><div class="sml">Base</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scJg) + '">' + fmtS(sh.scJg) + '</div><div class="sml">JG rival</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scAlly) + '">' + fmtS(sh.scAlly) + '</div><div class="sml">Tu team</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scEnemy) + '">' + fmtS(sh.scEnemy) + '</div><div class="sml">Compo rival</div></div>';
    colLeft.appendChild(sb);

    // Runas detalladas
    const tg = sh.p.modes.length > 1
      ? '<div class="nav">' + sh.p.modes.map(([id, lb]) => '<button class="nb ' + (sh.ck === id ? "active" : "") + '" data-mode-switch="' + id + '" style="font-size:11.5px;padding:3px 9px">' + lb + (sh.ak === id ? " ●AUTO" : "") + '</button>').join("") + '</div>'
      : "";

    const runesBox = document.createElement("div");
    runesBox.className = "sbox";
    runesBox.innerHTML = '<div class="sh"><span class="sttl">Runas específicas para este draft</span>' + tg + '</div>'
      + '<div class="rgrid">'
      +   '<div class="rcolb"><div class="rtree"><span>' + pl.priName + '</span><span>Primaria</span></div>'
      +     pl.pri.map((x, i) => '<div class="rline ' + (i === 0 ? "key" : "") + (x.dyn && i > 0 ? " dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, i === 0) + '<span>' + x.nm + '</span></span>' + (x.why ? '<span class="rtag">' + x.why + '</span>' : "") + '</div>').join("")
      +   '</div>'
      +   '<div class="rcolb"><div class="rtree"><span>' + pl.secName + '</span><span>Secundaria + Shards</span></div>'
      +     pl.sec.map(x => '<div class="rline ' + (x.dyn ? "dyn" : "") + '"><span class="rline-l">' + runeIconHtml(x.nm, false) + '<span>' + x.nm + '</span></span>' + (x.why ? '<span class="rtag">' + x.why + '</span>' : "") + '</div>').join("")
      +     '<div class="shrow">' + pl.shards.map(([t, dn]) => '<span class="shc ' + (dn ? "dyn" : "") + '">' + t + '</span>').join("") + '</div>'
      +   '</div>'
      + '</div>'
      + (pl.runeTips && pl.runeTips.length ? '<div class="rune-notes">' + pl.runeTips.map(t => '<div class="rn-tip">' + t + '</div>').join("") + '</div>' : "");
    colLeft.appendChild(runesBox);

    // COLUMNA 2 (DERECHA): 6-Item Build + Margen de builds + Prohibido + Cierre
    const colRight = document.createElement("div");
    colRight.className = "cockpit-col";

    // Build 6 items
    const itemsBox = document.createElement("div");
    itemsBox.className = "sbox";
    itemsBox.innerHTML = '<div class="sh"><span class="sttl green">' + pl.title + '</span><span class="sub">Ámbar = adaptado al draft</span></div>'
      + '<div class="bgrid">'
      +   pl.items.map(x => '<div class="bsl ' + (x.dyn ? "dyn" : "") + '"><div class="bsl-icos">' + itemIconsHtml(x.nm, "ico-lg") + '</div><div class="bsl-info"><div class="bsl-top"><span>' + x.slot + '</span>' + (x.dyn ? "<span>★</span>" : "") + '</div><div class="bsl-nm">' + x.nm + '</div>' + (x.why ? '<div class="bsl-why">' + x.why + '</div>' : "") + '</div></div>').join("")
      + '</div>'
      + (pl.adapts.length ? '<div class="adapts">' + pl.adapts.map(([t, cc]) => '<span class="pl ' + cc + '">' + t + '</span>').join("") + '</div>' : "")
      + '<div class="note">' + pl.note + '</div>';
    colRight.appendChild(itemsBox);

    // Margen de builds
    const bmRows = (BUILD_MARGINS[sh.p.name] || []).map(m => {
      const rec = ls.byBuild[sh.p.name + "|" + m.id];
      const logTxt = rec ? ' · <b style="color:' + (rec[0] >= rec[1] ? "#86efac" : "#fca5a5") + '">tuyo ' + rec[0] + "W–" + rec[1] + "L</b>" : "";
      const refWr = (m.who === "tuyo" && TUYO_META[sh.p.name + "|" + m.id]) ? TUYO_META[sh.p.name + "|" + m.id] : null;
      const tick = refWr ? '<div style="position:absolute;top:-2px;bottom:-2px;left:' + barPct(refWr) + '%;width:2px;background:#e6ecf5;opacity:.9" title="WR meta (' + refWr + '%)"></div>' : "";
      return '<div class="bm-row"><div class="bm-meta"><span>' + m.lb + '</span><span><b style="color:' + m.col + '">' + m.wr + '%</b> <span class="src">' + m.who + " · " + m.src + logTxt + '</span></span></div><div class="bm-bar" style="position:relative"><div class="bm-fill" style="width:' + barPct(m.wr) + '%;background:' + m.col + '"></div>' + tick + "</div></div>";
    }).join("");
    const metaItems = META_ITEMS[sh.p.name]
      ? '<div class="shrow" style="margin-top:6px;padding-top:6px;border-top:1px solid var(--bd)"><span class="shc">Ítems meta ' + PATCH + ':</span><span class="shc" style="color:#93c5fd">' + META_ITEMS[sh.p.name] + '</span></div>' : "";

    const marginsBox = document.createElement("div");
    marginsBox.className = "sbox";
    marginsBox.innerHTML = '<div class="sh"><span class="sttl">Margen real de builds</span><span class="sub">marca blanca = WR meta</span></div>' + bmRows + metaItems;
    colRight.appendChild(marginsBox);

    // Prohibido
    const forbidBox = document.createElement("div");
    forbidBox.className = "fbd";
    forbidBox.innerHTML = '<b class="x">✕</b><div><b>PROHIBIDO:</b> ' + sh.p.forbid + '</div>';
    colLeft.appendChild(forbidBox);

    // Cierre
    const cierreBox = document.createElement("div");
    cierreBox.className = "sbox";
    cierreBox.innerHTML = '<div class="sh"><span class="sttl blue">Cierre min 14–25</span></div>'
      + '<ol class="cl">' + sh.p.close.map((cc2, i) => '<li><span class="sn">' + (i + 1) + '</span><span>' + cc2 + '</span></li>').join("") + '</ol>'
      + '<div style="margin-top:8px;padding-top:7px;border-top:1px solid var(--bd)"><span class="pl i">Metas: ' + sh.p.goal + '</span></div>';
    colLeft.appendChild(cierreBox);

    grid.appendChild(colLeft);
    grid.appendChild(colRight);
    container.appendChild(grid);

    runesBox.querySelectorAll("[data-mode-switch]").forEach(b => {
      b.onclick = () => { S.bo[sh.p.name] = b.dataset.modeSwitch; renderDraft(); };
    });

    renderStepNav(container, 0, null, null, false, null);
  }

  function renderBuildStepInto(container) {
    const sh = getActiveChamp();
    if (!sh) {
      container.innerHTML = '<div class="pick-recs-empty">' + ((S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ) ? ('Tu pick ' + S.board[S.mySlot].champ + ' no está en tu pool: no hay runas/build cargadas para él.') : 'Elegí primero un campeón en el Paso 1 (Pick).') + '</div>';
      renderStepNav(container, 0, null);
      return;
    }
    const pl = sh.plan;
    const c = CMAP[sh.p.name];
    const splashUrl = c ? ('https://ddragon.leagueoflegends.com/cdn/img/champion/splash/' + c.key + '_0.jpg') : '';
    const fromMySlot = S.mySlot !== null && S.board[S.mySlot] && S.board[S.mySlot].champ === sh.p.name;
    const ls = liveStats();

    const hero = document.createElement("div");
    hero.className = "step-hero";
    hero.innerHTML = (splashUrl ? '<img class="step-hero-splash" src="' + splashUrl + '" alt="" loading="lazy" onerror="this.remove()">' : '')
      + '<div class="step-hero-inner">'
      +   av(sh.p.name, "lg")
      +   '<div style="min-width:0;flex:1">'
      +     '<div class="step-hero-name" style="color:' + sh.p.color + '">' + sh.p.name + '</div>'
      +     '<div class="step-hero-sub">' + pl.title + ' · ' + sh.p.badge + '</div>'
      +   '</div>'
      +   '<span class="step-hero-pick-flag' + (fromMySlot ? '' : ' rec') + '">' + (fromMySlot ? '★ TU PICK' : '★ RECOMENDADO') + '</span>'
      + '</div>';
    container.appendChild(hero);
    const fmtS = v => (v >= 0 ? "+" : "") + v;
    const colS = v => v > 0 ? "#86efac" : v < 0 ? "#fca5a5" : "var(--txs)";
    const sb = document.createElement("div");
    sb.className = "smg";
    sb.style.cssText = "grid-template-columns:repeat(4,1fr);margin:-4px 0 12px";
    sb.innerHTML = '<div class="sm"><div class="smv">' + sh.scBase + '</div><div class="sml">Base</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scJg) + '">' + fmtS(sh.scJg) + '</div><div class="sml">JG rival</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scAlly) + '">' + fmtS(sh.scAlly) + '</div><div class="sml">Tu team</div></div>'
      + '<div class="sm"><div class="smv" style="color:' + colS(sh.scEnemy) + '">' + fmtS(sh.scEnemy) + '</div><div class="sml">Compo rival</div></div>';
    container.appendChild(sb);

    const narrow = document.createElement("div");
    narrow.className = "step-content-narrow";

    // GAP alert si aplica
    const gapEntry = GAP.find(g => g[0] === sh.p.name);
    if (gapEntry && gapEntry.length >= 3) {
      const gEarly = gapEntry[1], gFin = gapEntry[2], gDelta = gFin - gEarly;
      if (gDelta <= -8) {
        const gapAlert = document.createElement("div");
        gapAlert.className = "fbd";
        gapAlert.style.background = gDelta <= -15 ? "rgba(242,116,125,.12)" : "rgba(245,185,66,.12)";
        gapAlert.style.borderColor = gDelta <= -15 ? "rgba(242,116,125,.4)" : "rgba(245,185,66,.4)";
        gapAlert.style.color = gDelta <= -15 ? "#fca5a5" : "#fcd378";
        gapAlert.style.borderLeftColor = gDelta <= -15 ? "var(--rd)" : "var(--am)";
        gapAlert.innerHTML = '<b class="x">⚠</b><div><b>Cierre ' + (gDelta >= 0 ? "+" : "") + gDelta.toFixed(1) + ' pts</b> (' + gEarly + '% → ' + gFin + '%). '
          + (gDelta <= -15 ? 'Cerrá antes del min 27 o cambiá de pick.' : 'Ojo con la transición al late.') + '</div>';
        narrow.appendChild(gapAlert);
      }
    }

    // Countertip si aplica (matchup malo)
    const ctReason = sh.rs.find(r => r.ct);
    if (ctReason) {
      const ct = document.createElement("div");
      ct.className = "rs-card i";
      ct.style.cssText = "display:block;padding:10px 14px;margin-bottom:10px";
      ct.innerHTML = '<b style="text-transform:uppercase;letter-spacing:.05em;font-size:11px;display:block;margin-bottom:3px">⚠ Countertip</b>' + ctReason.t;
      narrow.appendChild(ct);
    }

    // Items box
    const itemsBox = document.createElement("div");
    itemsBox.className = "sbox";
    itemsBox.innerHTML = '<div class="sh"><span class="sttl green">' + pl.title + '</span><span class="sub">Ámbar = adaptado al draft</span></div>'
      + '<div class="bgrid">'
      +   pl.items.map(x => '<div class="bsl ' + (x.dyn ? "dyn" : "") + '"><div class="bsl-icos">' + itemIconsHtml(x.nm, "ico-lg") + '</div><div class="bsl-info"><div class="bsl-top"><span>' + x.slot + '</span>' + (x.dyn ? "<span>★</span>" : "") + '</div><div class="bsl-nm">' + x.nm + '</div>' + (x.why ? '<div class="bsl-why">' + x.why + '</div>' : "") + '</div></div>').join("")
      + '</div>'
      + (pl.adapts.length ? '<div class="adapts">' + pl.adapts.map(([t, cc]) => '<span class="pl ' + cc + '">' + t + '</span>').join("") + '</div>' : "")
      + '<div class="note">' + pl.note + '</div>';
    narrow.appendChild(itemsBox);

    // Build margins
    const bmRows = (BUILD_MARGINS[sh.p.name] || []).map(m => {
      const rec = ls.byBuild[sh.p.name + "|" + m.id];
      const logTxt = rec ? ' · <b style="color:' + (rec[0] >= rec[1] ? "#86efac" : "#fca5a5") + '">tuyo ' + rec[0] + "W–" + rec[1] + "L</b>" : "";
      const refWr = (m.who === "tuyo" && TUYO_META[sh.p.name + "|" + m.id]) ? TUYO_META[sh.p.name + "|" + m.id] : null;
      const tick = refWr ? '<div style="position:absolute;top:-2px;bottom:-2px;left:' + barPct(refWr) + '%;width:2px;background:#e6ecf5;opacity:.9" title="WR meta (' + refWr + '%)"></div>' : "";
      return '<div class="bm-row"><div class="bm-meta"><span>' + m.lb + '</span><span><b style="color:' + m.col + '">' + m.wr + '%</b> <span class="src">' + m.who + " · " + m.src + logTxt + '</span></span></div><div class="bm-bar" style="position:relative"><div class="bm-fill" style="width:' + barPct(m.wr) + '%;background:' + m.col + '"></div>' + tick + "</div></div>";
    }).join("");
    const metaItems = META_ITEMS[sh.p.name]
      ? '<div class="shrow"><span class="shc">Ítems meta ' + PATCH + ':</span><span class="shc" style="color:#93c5fd">' + META_ITEMS[sh.p.name] + '</span></div>' : "";

    const marginsBox = document.createElement("div");
    marginsBox.className = "sbox";
    marginsBox.innerHTML = '<div class="sh"><span class="sttl">Margen real de builds</span><span class="sub">marca blanca = WR meta</span></div>' + bmRows + metaItems;
    narrow.appendChild(marginsBox);

    // Forbid
    const forbidBox = document.createElement("div");
    forbidBox.className = "fbd";
    forbidBox.innerHTML = '<b class="x">✕</b><div><b>PROHIBIDO:</b> ' + sh.p.forbid + '</div>';
    narrow.appendChild(forbidBox);

    // Cierre
    const cierreBox = document.createElement("div");
    cierreBox.className = "sbox";
    cierreBox.innerHTML = '<span class="sttl blue">Cierre min 14–25</span>'
      + '<ol class="cl">' + sh.p.close.map((cc2, i) => '<li><span class="sn">' + (i + 1) + '</span><span>' + cc2 + '</span></li>').join("") + '</ol>'
      + '<div style="margin-top:9px;padding-top:8px;border-top:1px solid var(--bd)"><span class="pl i">Metas: ' + sh.p.goal + '</span></div>';
    narrow.appendChild(cierreBox);

    container.appendChild(narrow);

    renderStepNav(container, 1, null);
  }

  function renderStepContent() {
    const viewDraft = $("view-draft");
    if (!viewDraft) return;

    // Ocultar legacy
    ["aSlots", "eSlots", "draftV2Header", "draftV2Bans", "banSection", "mInd", "qJg", "sRes", "sClr", "sInp", "banChips", "banGrid", "wCard", "ranking"].forEach(id => {
      const el2 = $(id); if (el2) el2.style.display = "none";
    });
    ["stepper", "mbar", "grid"].forEach(cls => {
      const el2 = root.querySelector("." + cls); if (el2) el2.style.display = "none";
    });

    if (!$("draftStepContent")) {
      const c = document.createElement("div");
      c.id = "draftStepContent";
      c.className = "draft-step-content";
      const bar = $("draftStepBar");
      if (bar) bar.insertAdjacentElement("afterend", c);
      else viewDraft.appendChild(c);
    }
    const content = $("draftStepContent");
    if (!content) return;
    content.innerHTML = "";

    if (S.step === 0) {
      const draftWrap = document.createElement("div");
      draftWrap.id = "draftStepDraft";
      content.appendChild(draftWrap);
      renderBoardSlots();

      const recsWrap = $("draftPickRecs");
      if (recsWrap) renderPickRecsInto(recsWrap);

      renderStepNav(content, null, 1, "Ir a Runas & Build Cockpit", false, null);
    } else {
      renderCockpitInto(content);
    }
  }

  function renderDraft() {
    injectDraftExtras();
    updStep();
    renderSlots();
    renderSearch();
    renderBans();
    renderSideToggle();
    renderPickOrder();
    renderStepBar();
    renderStepContent();
    renderTG("mTGrid", "mSum", true);
  }

  function renderData() {
    $("buffList").innerHTML = BUFF24.map(([c, t]) =>
      '<div class="rrow" style="grid-template-columns:36px 1fr;cursor:default;margin-top:6px;padding:8px 10px">' + av(c, "sm") + '<span style="min-width:0"><span class="rname" style="color:#86efac">' + c + '</span><span class="rmeta" style="white-space:normal">' + t + "</span></span></div>").join("");
    $("nerfList").innerHTML = NERF24.map(([c, t]) =>
      '<div class="rrow" style="grid-template-columns:36px 1fr;cursor:default;margin-top:6px;padding:8px 10px;border-color:rgba(242,116,125,.3)">' + av(c, "sm") + '<span style="min-width:0"><span class="rname" style="color:#fca5a5">' + c + '</span><span class="rmeta" style="white-space:normal">' + t + "</span></span></div>").join("");
    $("metaTier").innerHTML = '<div class="sub" style="margin-bottom:6px">Fuente única: <b>' + META_SRC + "</b> · jungla, 20/12/2026</div>"
      + META_TIER.map(([n, wr, t]) => {
        const mine = POOL[n];
        return '<div class="rrow" style="grid-template-columns:32px 1fr auto;cursor:default;margin-top:5px;padding:7px 10px;' + (mine ? "border-color:rgba(var(--acrgb),.45)" : "") + '">' + av(n, "sm") + '<span style="min-width:0"><span class="rname" style="color:' + (mine ? mine.color : "#dbe4f2") + '">' + n + '</span><span class="rmeta">' + t + '</span></span><span class="rscore" style="color:' + (mine ? "#86efac" : "#b8c4d9") + '">' + wr + "</span></div>";
      }).join("");

    $("kpiGrid").innerHTML = [
      ["Top 6 vs Otros 79", "+114 / −99", "Top 6: 57.9% (720g) · Resto: 44.9% (965g)", "#4ade80"],
      ["Caída Early → Final", "64% → 51%", "−13 puntos tras min 14", "#f2747d"],
      ["Turismo JG (8 champs)", "11W – 37L", "22.9% WR · −26 netas", "#fb7185"],
      ["Pico de Ranking", "#261 LAS", "Ivern (#4,664 Mundo) · +539 LP", "#4ade80"],
      ["OP.GG Ranked", "747W – 723L", "1,470g · 7.2/4.8/10.1 · 49% KP", "#56b4f5"],
      ["Patch vigente", PATCH, "09/12/2026 · fin de temporada 06/01/2027", "#a78bfa"]
    ].map(([l, v, s, c]) => '<div class="kpi" style="--kc:' + c + '"><div class="lbl" style="margin:0">' + l + '</div><div class="kv" style="color:' + c + '">' + v + '</div><div class="sub">' + s + "</div></div>").join("");

    $("kpiGrid").innerHTML += ACCOUNTS.map(acc => {
      const topStr = acc.top.map(([c, w, g]) => c + " " + w + " (" + g + ")").join(" · ");
      const roleLabel = acc.role === "main" ? "MAIN" : "ALT";
      const roleColor = acc.role === "main" ? "#4ade80" : "#8d9db8";
      return '<div class="kpi" style="--kc:' + acc.color + '">'
        + '<div class="lbl" style="margin:0"><span>' + acc.name + '</span><span style="font-size:10px;color:' + roleColor + '">' + roleLabel + '</span></div>'
        + '<div class="kv" style="color:' + acc.color + '">' + acc.rank + '</div>'
        + '<div class="sub">' + acc.record + ' · ' + acc.wr + ' · KDA ' + acc.kda + ' · KP ' + acc.kp + '</div>'
        + '<div class="sub" style="margin-top:6px"><b>Top:</b> ' + topStr + '</div>'
        + '</div>';
    }).join("");

    const pos = v => Math.max(0, Math.min(100, ((v - 25) / 60) * 100));
    $("gapChart").innerHTML = GAP.map(([n, ln, gm]) => {
      const d = +(gm - ln).toFixed(1), l = Math.min(pos(ln), pos(gm)), w = Math.abs(pos(gm) - pos(ln));
      const c = d >= 0 ? "#4ade80" : d > -12 ? "#f5b942" : "#f2747d";
      return '<div class="grw"><b>' + n + '</b><div class="gtr" title="' + ln + "% → " + gm + '%"><div class="gsp" style="left:' + l + "%;width:" + w + "%;background:" + c + '"></div><div class="gdt" style="left:' + pos(ln) + '%;background:#56b4f5"></div><div class="gdt" style="left:' + pos(gm) + "%;background:" + c + '"></div></div><b style="color:' + c + ';text-align:right;font-family:var(--f-mono);font-size:12px">' + (d >= 0 ? "+" : "") + d + "%</b></div>";
    }).join("");

    $("buildAudit").innerHTML = BA.map(g => '<div class="bag"><div style="font-weight:700;color:' + g.col + ';margin-bottom:5px;font-size:13.5px">' + g.c + ' <span class="sub" style="font-weight:400">· ' + g.n + "</span></div>" + g.r.map(([lb, rc, wr, cl]) => '<div class="bm"><span>' + lb + '</span><b style="color:' + cl + ';font-family:var(--f-mono)">' + rc + " (" + wr + '%)</b></div><div class="bb"><div class="bfi" style="width:' + Math.max(2, wr) + "%;background:" + cl + '"></div></div>').join("") + "</div>").join("");

    $("profGrid").innerHTML = Object.values(POOL).map(p => {
      const pr = p.prof;
      return '<div class="pc" style="--pc:' + p.rgb + '"><div class="ph">' + av(p.name) + '<div><b style="color:' + p.color + ';font-family:var(--f-disp);font-size:21px;text-transform:uppercase">' + p.name + '</b><div class="sub">' + p.badge + '</div></div></div><div class="pb"><div class="smg"><div class="sm"><div class="smv">' + pr.kda + '</div><div class="sml">K/D/A</div></div><div class="sm"><div class="smv">' + pr.cs + '</div><div class="sml">CS/m · g/m</div></div><div class="sm"><div class="smv">' + pr.kp + '</div><div class="sml">KP</div></div><div class="sm"><div class="smv">' + pr.tf + '</div><div class="sml">TF WR</div></div><div class="sm"><div class="smv">' + pr.dl + '</div><div class="sml">Duel</div></div><div class="sm"><div class="smv">' + pr.ln + '</div><div class="sml">Early→Fin</div></div></div><div class="sub" style="margin-bottom:8px">' + pr.note + '</div><div class="vs">' + pr.vs.map(([v, t, c]) => '<span class="pl ' + c + '">vs ' + v + ": " + t + "</span>").join("") + "</div></div></div>";
    }).join("");

    $("fixList").innerHTML = FIXES.map(([t, d]) => '<li><span class="sn">✓</span><span><b style="color:var(--tx)">' + t + ".</b> " + d + "</span></li>").join("");
    renderCem();
  }

  function renderCem() {
    const q = ($("cemS").value || "").toLowerCase();
    $("cemBody").innerHTML = CEM.filter(r => !q || r[0].toLowerCase().includes(q))
      .map(([n, g, w, nt, wh]) => '<tr><td><div style="display:flex;align-items:center;gap:8px;font-weight:600">' + av(n, "sm") + n + '</div></td><td style="font-family:var(--f-mono)">' + g + '</td><td style="color:' + (w < 45 ? "#f2747d" : w < 50 ? "#f5b942" : "#93d0fa") + ';font-family:var(--f-mono);font-weight:700">' + w.toFixed(1) + '%</td><td style="color:' + (nt < 0 ? "#fca5a5" : "#86efac") + ';font-family:var(--f-mono);font-weight:700">' + (nt > 0 ? "+" : "") + nt + '</td><td class="sub">' + wh + "</td></tr>").join("");
  }

  function renderAF() {
    const ps = $("afPills"); ps.innerHTML = "";
    Object.entries(AF).forEach(([k, a]) => {
      const b = el("button", "btn", a.l);
      if (S.af === k) { b.style.borderColor = a.c; b.style.color = a.c; b.style.background = "rgba(" + a.r + ",.14)"; }
      b.onclick = () => { S.af = k; renderAF(); };
      ps.appendChild(b);
    });
    const a = AF[S.af];
    setAc(a.c, a.r);
    $("afCard").innerHTML = '<div class="card hero" style="margin-bottom:0"><div class="hban">' + spl(a.k) + '<div class="hin"><div class="htop"><span class="ey">' + a.t + '</span><span class="ey n">Patch ' + PATCH + '</span></div><div class="hid">' + av(a.p, "lg") + '<div><div class="wn" style="color:' + a.c + '">' + a.p + '</div><div class="wb">' + a.b + '</div></div></div></div></div><div class="hbody"><div class="sbox"><span class="sttl">Runas meta ' + PATCH + '</span><div style="margin-top:5px">' + a.rn + '</div></div><div class="sbox"><span class="sttl">Build meta ' + PATCH + '</span><div style="margin-top:5px;font-family:var(--f-mono);font-size:12.5px">' + a.bd + '</div></div><div class="sbox"><span class="sttl">Backup seguro</span><div style="margin-top:5px">' + a.bk + '</div></div><div class="fbd"><b class="x">✕</b><div><b>PROHIBIDO:</b> ' + a.av + '</div></div><div class="sbox"><span class="sttl blue">Clave para cerrar</span><div style="margin-top:5px">' + a.tp + "</div></div></div></div>";
  }

  function syncLogBuilds() {
    const ch = $("lCh").value, sel = $("lBd");
    sel.innerHTML = "";
    (POOL[ch] ? POOL[ch].modes : []).forEach(([id, lb]) => {
      const o = document.createElement("option"); o.value = id; o.textContent = lb; sel.appendChild(o);
    });
  }

  function prefillFromDraft() {
    if (!S.lastTop) { flashMsg("Armá primero un draft en la pestaña Draft."); return; }
    $("lCh").value = S.lastTop.p.name; syncLogBuilds();
    $("lBd").value = S.lastTop.ck;
    $("lRv").value = S.lastTop.ej || "";
    flashMsg("Cargado: " + S.lastTop.p.name + " (" + S.lastTop.ck + ") vs " + (S.lastTop.ej || "?"));
  }

  function flashMsg(t) {
    const e = $("logMsg"); if (!e) return;
    e.textContent = t; setTimeout(() => { if (e.textContent === t) e.textContent = ""; }, 3400);
  }

  function renderTG(gId, sId, cp) {
    const g = $(gId); if (!g) return;
    g.innerHTML = "";
    let tw = 0, tl = 0;
    Object.values(POOL).forEach(p => {
      const [w, l] = trk[p.name] || [0, 0];
      tw += w; tl += l;
      const n = w + l, wr = n ? Math.round((w / n) * 100) : 0;
      const wc = !n ? "" : wr >= 55 ? "g" : wr >= 50 ? "w" : "b";
      const ex = p.name === "Xin Zhao"
        ? (n >= 10 ? (wr >= 55 ? ' <span class="t tn">✓</span>' : ' <span class="t cc">✕</span>') : ' <span class="sub">' + n + "/10</span>")
        : "";
      const d = el("div", "ti"); d.style.setProperty("--c", p.color);
      d.innerHTML = '<div class="th"><span style="display:flex;align-items:center;gap:6px">' + av(p.name, "sm") + '<span style="color:' + p.color + '">' + p.name + "</span>" + ex + '</span><span class="pl ' + wc + '" style="font-family:var(--f-mono)">' + w + "W–" + l + "L" + (n ? " · " + wr + "%" : "") + '</span></div><div class="tbs"><button class="w">' + (cp ? "+W" : "+ Victoria") + '</button><button class="l">' + (cp ? "+L" : "+ Derrota") + '</button><button class="u">-W</button><button class="u">-L</button></div>';
      const bs = d.querySelectorAll("button");
      bs[0].onclick = () => addG(p.name, 0, 1);
      bs[1].onclick = () => addG(p.name, 1, 1);
      bs[2].onclick = () => addG(p.name, 0, -1);
      bs[3].onclick = () => addG(p.name, 1, -1);
      g.appendChild(d);
    });
    const tot = tw + tl, wr = tot ? Math.round((tw / tot) * 100) : 0;
    const c = !tot ? "" : wr >= 55 ? "g" : wr >= 50 ? "w" : "b";
    if ($(sId)) $(sId).innerHTML = '<span class="pl i" style="font-family:var(--f-mono)">' + tot + ' / 30</span> <span class="pl ' + c + '" style="font-family:var(--f-mono)">' + tw + "W–" + tl + "L" + (tot ? " (" + wr + "% WR)" : "") + "</span>";
    if ($("pFill")) $("pFill").style.width = Math.min(100, Math.round((tot / 30) * 100)) + "%";
  }

  function addG(n, i, d) {
    if (!trk[n]) trk[n] = [0, 0];
    trk[n][i] = Math.max(0, (trk[n][i] || 0) + d);
    sT(); renderTG("mTGrid", "mSum", true); renderTG("fTGrid", "fSum", false);
  }

  function addLog() {
    const ch = $("lCh").value, rs = $("lRs").value, bd = $("lBd").value, rv = $("lRv").value.trim() || "—";
    const dt = $("lDt").value, cs = $("lCs").value, kp = $("lKp").value, dr = $("lDr").value, nt = $("lNt").value.trim();
    const nw = new Date();
    const ts = String(nw.getDate()).padStart(2, "0") + "/" + String(nw.getMonth() + 1).padStart(2, "0") + " " + String(nw.getHours()).padStart(2, "0") + ":" + String(nw.getMinutes()).padStart(2, "0");
    log.unshift({ ch, rs, bd, rv, dt, cs, kp, dr, nt, ts });
    sL(); addG(ch, rs === "W" ? 0 : 1, 1);
    ["lRv", "lDt", "lCs", "lKp", "lDr", "lNt"].forEach(i => { $(i).value = ""; });
    renderTrackerPage(); flashMsg("Registrada: " + ch + " " + (rs === "W" ? "Victoria" : "Derrota") + "!");
  }

  function computePatterns() {
    if (!log || log.length < 5) return [];
    const patterns = [];
    const matchups = {};
    log.forEach(m => {
      if (!m.rv || m.rv === "—") return;
      const k = m.rv.toLowerCase();
      if (!matchups[k]) matchups[k] = { w: 0, l: 0, name: m.rv };
      if (m.rs === "W") matchups[k].w++;
      else matchups[k].l++;
    });
    const matchupList = Object.entries(matchups)
      .filter(([_, v]) => v.w + v.l >= 3)
      .map(([k, v]) => ({ name: v.name, w: v.w, l: v.l, n: v.w + v.l, wr: v.w / (v.w + v.l) }))
      .sort((a, b) => a.wr - b.wr);
    if (matchupList.length && matchupList[0].wr < 0.45) {
      const w = matchupList[0];
      patterns.push({
        l: "🚨 Peor matchup",
        v: w.name + " · " + w.w + "W–" + w.l + "L",
        s: "Baneá " + w.name + " si aparece en el rival (WR " + Math.round(w.wr * 100) + "%)",
        c: "#f2747d"
      });
    }
    if (matchupList.length && matchupList[matchupList.length - 1].wr >= 0.65) {
      const b = matchupList[matchupList.length - 1];
      patterns.push({
        l: "🏆 Mejor matchup",
        v: b.name + " · " + b.w + "W–" + b.l + "L",
        s: "Pickealo si " + b.name + " aparece en el rival (WR " + Math.round(b.wr * 100) + "%)",
        c: "#4ade80"
      });
    }
    const wDur = log.filter(m => m.rs === "W" && m.dr).map(m => +m.dr);
    const lDur = log.filter(m => m.rs === "L" && m.dr).map(m => +m.dr);
    if (wDur.length >= 3 && lDur.length >= 3) {
      const wAvg = wDur.reduce((a, b) => a + b, 0) / wDur.length;
      const lAvg = lDur.reduce((a, b) => a + b, 0) / lDur.length;
      if (lAvg - wAvg >= 5) {
        patterns.push({
          l: "⏱️ Cierre",
          v: Math.round(wAvg) + "m vs " + Math.round(lAvg) + "m",
          s: "Tus wins duran menos — si la partida pasa de " + Math.round(wAvg + 4) + "m, cambiá el plan",
          c: "#f5b942"
        });
      }
    }
    return patterns;
  }

  function renderTrackerPage() {
    renderTG("fTGrid", "fSum", false);
    const dArr = log.filter(m => m.dt !== "" && m.dt !== undefined).map(m => Number(m.dt));
    const cArr = log.filter(m => m.cs !== "" && m.cs !== undefined && m.ch !== "Ivern").map(m => Number(m.cs));
    const kArr = log.filter(m => m.kp !== "" && m.kp !== undefined).map(m => Number(m.kp));
    const wDr = log.filter(m => m.dr !== "" && m.dr !== undefined && m.rs === "W").map(m => Number(m.dr));
    const lDr = log.filter(m => m.dr !== "" && m.dr !== undefined && m.rs === "L").map(m => Number(m.dr));
    const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
    const dPct = dArr.length ? Math.round((dArr.filter(x => x <= 4).length / dArr.length) * 100) : null;
    const cAvg = avg(cArr), kAvg = avg(kArr), wdAvg = avg(wDr), ldAvg = avg(lDr);
    const actives = Object.values(liveStats().byVs).filter(x => x[0] + x[1] >= 3).length;

    $("logKpis").innerHTML = [
      ["Partidas con detalle", String(log.length), actives + " matchups con ≥3 juegos activan el Draft", "#56b4f5"],
      ["Control ≤ 4 muertes", dPct !== null ? dPct + "%" : "—", dArr.length ? "Prom: " + avg(dArr).toFixed(1) + " muertes (" + dArr.length + "g)" : "Cargá muertes para medir", dPct >= 70 ? "#4ade80" : "#f5b942"],
      ["CS/m (sin Ivern)", cAvg !== null ? cAvg.toFixed(2) : "—", "Meta: ≥ 6.5 (J4/Xin/Gwen)", cAvg >= 6.5 ? "#4ade80" : "#f5b942"],
      ["KP% promedio", kAvg !== null ? Math.round(kAvg) + "%" : "—", "Meta: ≥ 55% en J4/Ivern", kAvg >= 55 ? "#4ade80" : "#f5b942"],
      ["Duración W vs L", wdAvg !== null || ldAvg !== null ? (wdAvg ? Math.round(wdAvg) + "m" : "—") + " / " + (ldAvg ? Math.round(ldAvg) + "m" : "—") : "—", "Si W < 28m estás cerrando bien", "#b197fc"],
      ...computePatterns().map(p => [p.l, p.v, p.s, p.c])
    ].map(([l, v, s, c]) => '<div class="kpi" style="--kc:' + c + '"><div class="lbl" style="margin:0">' + l + '</div><div class="kv" style="color:' + c + '">' + v + '</div><div class="sub">' + s + "</div></div>").join("");

    const entries = Object.entries(liveStats().byBuild).sort((a, b) => (b[1][0] + b[1][1]) - (a[1][0] + a[1][1]));
    const lb = $("liveBuildStats");
    if (!entries.length) lb.innerHTML = '<div class="sub">Registrá partidas con build seleccionada para ver qué build te rinde más en Plata/Oro.</div>';
    else lb.innerHTML = entries.map(([k, [w, l]]) => {
      const pts = k.split("|"), ch = pts[0], bd = pts[1], n = w + l, wr = Math.round((w / n) * 100);
      const cl = wr >= 55 ? "#4ade80" : wr >= 50 ? "#f5b942" : "#f2747d";
      return '<div class="bm-row"><div class="bm-meta"><span><b>' + ch + "</b> · " + bd + '</span><b style="color:' + cl + ';font-family:var(--f-mono)">' + w + "W–" + l + "L (" + wr + '%)</b></div><div class="bm-bar"><div class="bm-fill" style="width:' + Math.max(4, wr) + "%;background:" + cl + '"></div></div></div>';
    }).join("");
    renderLog();
  }

  function computeRachaBanner() {
    if (!log || log.length < 3) return "";
    let streak = 0, streakType = null;
    for (const m of log) {
      if (streakType === null) { streakType = m.rs; streak = 1; }
      else if (m.rs === streakType) streak++;
      else break;
    }
    const today = new Date();
    const todayStr = String(today.getDate()).padStart(2, "0") + "/" + String(today.getMonth() + 1).padStart(2, "0");
    const todayGames = log.filter(m => m.ts && typeof m.ts === "string" && m.ts.startsWith(todayStr));
    const tw = todayGames.filter(m => m.rs === "W").length;
    const tl = todayGames.filter(m => m.rs === "L").length;
    const parts = [];
    let bg = "";
    if (streak >= 4 && streakType === "L") {
      parts.push("<b>⚠️ Racha de " + streak + " derrotas</b> — considerá parar o cambiar de pick. Tu MMR lo va a agradecer.");
      bg = "rgba(242,116,125,.14);border:1px solid rgba(242,116,125,.45);color:#fecaca";
    } else if (streak >= 4 && streakType === "W") {
      parts.push("<b>🔥 Racha de " + streak + " victorias</b> — seguí jugando, estás en ritmo.");
      bg = "rgba(74,222,128,.14);border:1px solid rgba(74,222,128,.45);color:#86efac";
    }
    if (todayGames.length >= 3) {
      if (tl >= 2 && tw < tl) {
        parts.push("<b>📉 Hoy: " + tw + "W–" + tl + "L</b> — sesión negativa. Pará mientras estés tibio.");
        if (!bg) bg = "rgba(245,185,66,.14);border:1px solid rgba(245,185,66,.45);color:#fcd378";
      } else if (tw >= 3 && tw > tl) {
        parts.push("<b>📈 Hoy: " + tw + "W–" + tl + "L</b> — sesión positiva. Aprovechá el ritmo.");
        if (!bg) bg = "rgba(74,222,128,.14);border:1px solid rgba(74,222,128,.45);color:#86efac";
      }
    }
    if (!parts.length) return "";
    return '<div style="background:' + bg + ';border-radius:10px;padding:10px 14px;margin-bottom:10px;font-size:13px;line-height:1.6">' + parts.join("<br>") + '</div>';
  }

  function renderLog() {
    const b = $("lList"); if (!b) return;
    if (!log.length) { b.innerHTML = '<div class="sub" style="text-align:center;padding:12px">Todavía no hay partidas registradas.</div>'; return; }
    b.innerHTML = "";
    log.forEach((m, i) => {
      const dOk = m.dt !== "" && m.dt !== undefined && Number(m.dt) <= 4;
      const cOk = m.cs !== "" && m.cs !== undefined && (m.ch === "Ivern" || Number(m.cs) >= 6.5);
      const kOk = m.kp !== "" && m.kp !== undefined && Number(m.kp) >= 55;
      const r = el("div", "lr " + (m.rs === "W" ? "w" : "l"));
      r.innerHTML = '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap"><b style="color:' + (m.rs === "W" ? "var(--gr)" : "var(--rd)") + ';font-family:var(--f-disp);font-size:15px">' + (m.rs === "W" ? "W" : "L") + "</b>" + av(m.ch, "sm") + "<b>" + m.ch + "</b>" + (m.bd ? '<span class="pl p">' + m.bd + "</span>" : "") + '<span class="sub">vs ' + m.rv + "</span>" + (m.dt !== "" && m.dt !== undefined ? '<span class="pl ' + (dOk ? "g" : "b") + '">' + m.dt + " muertes</span>" : "") + (m.cs !== "" && m.cs !== undefined ? '<span class="pl ' + (cOk ? "g" : "w") + '">' + m.cs + " CS/m</span>" : "") + (m.kp !== "" && m.kp !== undefined ? '<span class="pl ' + (kOk ? "g" : "w") + '">' + m.kp + "% KP</span>" : "") + (m.dr !== "" && m.dr !== undefined ? '<span class="pl">' + m.dr + " min</span>" : "") + (m.nt ? '<span class="sub">“' + m.nt + "”</span>" : "") + '</div><div style="display:flex;align-items:center;gap:7px"><span class="sub num">' + m.ts + '</span><button class="sl-x" aria-label="borrar">×</button></div>';
      r.querySelector(".sl-x").onclick = () => { log.splice(i, 1); sL(); renderTrackerPage(); };
      b.appendChild(r);
    });
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ track: trk, log, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "tovionica_draft_backup.json"; a.click();
    URL.revokeObjectURL(a.href); flashMsg("Backup exportado (tovionica_draft_backup.json).");
  }

  function importData(e) {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const data = JSON.parse(rd.result);
        if (data.track) trk = data.track;
        if (Array.isArray(data.log)) log = data.log;
        sT(); sL(); renderTrackerPage(); renderTG("mTGrid", "mSum", true);
        flashMsg("Datos importados correctamente.");
      } catch { flashMsg("Archivo JSON inválido."); }
    };
    rd.readAsText(f); e.target.value = "";
  }

  function copyReport() {
    const lines = ["# Resumen TOVIONICA#OKAMI (Tracker 30g · patch " + PATCH + ")", ""];
    Object.entries(trk).forEach(([c, [w, l]]) => { const n = w + l; if (n) lines.push("- **" + c + "**: " + w + "W–" + l + "L (" + Math.round((w / n) * 100) + "%)"); });
    if (log.length) {
      lines.push("", "## Últimas partidas registradas");
      log.slice(0, 30).forEach(m => lines.push("- " + m.ts + " | " + m.rs + " | " + m.ch + " (" + (m.bd || "—") + ") vs " + m.rv + " | " + (m.dt || "?") + " muertes | " + (m.cs || "?") + " CS/m | " + (m.kp || "?") + "% KP | " + (m.dr || "?") + " min" + (m.nt ? " | " + m.nt : "")));
    }
    navigator.clipboard.writeText(lines.join("\n"))
      .then(() => flashMsg("¡Resumen copiado!"))
      .catch(() => flashMsg("No se pudo copiar."));
  }

  let rTm = null;
  function resetTracker() {
    const b = $("rstBtn");
    if (!S.arm) {
      S.arm = true; b.textContent = "¿Seguro? Clic de nuevo"; b.classList.add("dg");
      clearTimeout(rTm); rTm = setTimeout(() => { S.arm = false; b.textContent = "Reiniciar contador"; b.classList.remove("dg"); }, 3500);
      return;
    }
    clearTimeout(rTm); S.arm = false; b.textContent = "Reiniciar contador"; b.classList.remove("dg");
    trk = JSON.parse(JSON.stringify(DEF_TRACK)); sT();
    renderTG("mTGrid", "mSum", true); renderTrackerPage();
  }

  function resetDraft() {
    S.a = []; S.e = []; S.b.clear(); S.bans = Array(10).fill(null); S.board = Array(10).fill(null).map(() => ({ champ: null })); S.mySlot = null; S.step = 0; S.jg = null; S.intent = null; S.banSide = null; S.pv = null; S.bo = {}; S.armedSlot = null; S.banTarget = null; S.simQuery = ""; S.skipBans = false;
    clrS(); setMode("ally"); renderDraft();
  }

  function runDemo() {
    const d = DEMOS[S.di % DEMOS.length]; S.di++;
    S.board = Array(10).fill(null).map(() => ({ champ: null }));
    S.bans = Array(10).fill(null);
    S.b.clear();
    if (d.b && d.b.length) {
      d.b.forEach((ch, i) => { if (i < 10) { S.bans[i] = ch; if (POOL[ch]) S.b.add(ch); } });
    }
    const fillers = ["Shaco","Lux","Kayn","Mel","Blitzcrank","Yasuo","Darius","Fizz","Caitlyn","Zed","Lulu","Nautilus"];
    const usedDemo = new Set([...(d.a || []), ...(d.e || []), ...S.bans.filter(Boolean)]);
    for (let i = 0; i < 10; i++) {
      if (S.bans[i]) continue;
      const pick = fillers.find(c => !usedDemo.has(c));
      if (pick) { S.bans[i] = pick; usedDemo.add(pick); if (POOL[pick]) S.b.add(pick); }
    }
    const allies = [...(d.a || [])].slice(0, 4);
    const enemies = [...(d.e || [])].slice(0, 5);
    const myPickIndices = PICK_ORDER.map((s, i) => s === S.side ? i : -1).filter(i => i >= 0);
    S.mySlot = myPickIndices[3] !== undefined ? myPickIndices[3] : null;
    let aPtr = 0, ePtr = 0;
    for (let i = 0; i < 10; i++) {
      if (i === S.mySlot) continue; // demoSlotLibre: tu pick queda por elegir
      if (PICK_ORDER[i] === S.side) {
        if (aPtr < allies.length) S.board[i].champ = allies[aPtr++];
      } else {
        if (ePtr < enemies.length) S.board[i].champ = enemies[ePtr++];
      }
    }
    syncBoardToAE();
    S.armedSlot = null; S.banTarget = null; S.jg = null; S.pv = null; S.bo = {}; S.step = 0; S.intent = null; S.skipBans = false; S.banSide = null; S.simQuery = "";
    renderDraft();
  }

  root.querySelectorAll(".nb[data-view]").forEach(b => b.onclick = () => setView(b.dataset.view));
  root.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => setMode(b.dataset.mode));
  $("demoBtn").onclick = runDemo;
  $("resetBtn").onclick = resetDraft;
  $("openTracker").onclick = () => setView("tracker");
  $("prefillBtn").onclick = prefillFromDraft;
  $("addLogBtn").onclick = addLog;
  $("lCh").onchange = syncLogBuilds;
  $("copyBtn").onclick = copyReport;
  $("expBtn").onclick = exportData;
  $("impBtn").onclick = () => $("impFile").click();
  $("impFile").onchange = importData;
  $("rstBtn").onclick = resetTracker;

  const si = $("sInp");
  si.addEventListener("input", renderSearch);
  $("sClr").onclick = () => { clrS(); renderSearch(); si.focus(); };
  $("cemS").addEventListener("input", renderCem);
  si.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      const p = matches(si.value).find(c => !isUsed(c.name));
      if (p) add(p.name);
    } else if (e.key === "Escape") { clrS(); renderSearch(); }
  });
  document.addEventListener("keydown", e => {
    if (S.view !== "draft") return;
    if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z")) { const _ub = $("simUndoBtn"); if (_ub) { e.preventDefault(); _ub.click(); const _f6 = $("simSearch"); if (_f6) _f6.focus(); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const _tag = e.target && e.target.tagName;
    if ((_tag === "INPUT" || _tag === "TEXTAREA" || _tag === "SELECT") && e.target.id !== "simSearch" && e.target.id !== "sInp") return;
    if (e.key === "/") { const _vs = $("simSearch") || si; if (document.activeElement !== _vs) { e.preventDefault(); _vs.focus(); } }
    else if (/^[1-5]$/.test(e.key)) { const _ss = $("simSearch"); if (!_ss || !_ss.value) { const _btns = root.querySelectorAll("[data-rec-pick]"); const _b = _btns[Number(e.key) - 1]; if (_b) { e.preventDefault(); _b.click(); const _f5 = $("simSearch"); if (_f5) _f5.focus(); } } }
    else if (e.key === "Tab" && (document.activeElement === si || document.activeElement === document.body)) {
      e.preventDefault(); setMode(S.mode === "ally" ? "enemy" : "ally");
    }
  });

  autoSetMode();
  syncLogBuilds();
  renderDraft();
  restructureDraftView();
  setAc(POOL.Ivern.color, POOL.Ivern.rgb);
}



