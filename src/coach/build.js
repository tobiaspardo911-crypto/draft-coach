const r = (nm, why = "", dyn = false) => ({ nm, why, dyn });
const it = (slot, nm, why = "", dyn = false) => ({ slot, nm, why, dyn });

export function buildPlan(name, modeKey, ctx) {
  const adapts = [];
  const runeTips = [];
  const addA = (t, c = "w") => adapts.push([t, c]);
  const addRT = (t) => runeTips.push(t);
  const {
    ej, eAD, eAP, eTk, eSq, eCC, eHl, eCr, eSh, eBAP, eBAD, eMk,
    aAA, aAP, aKr, aScale, aSlows, hTk, hCC, eDive, ePoke, eShieldBreak, eMorde, eEarlyBoots
  } = ctx;

  const heavyAP = eAP >= 3 || eBAP.length >= 2;
  const heavyAD = eAD >= 3 || eBAD.length >= 2;
  const needAH = eHl.length >= 2 || (eHl.length === 1 && ["Soraka","Dr. Mundo","Warwick","Briar","Aatrox","Vladimir","Sylas","Yuumi","Swain"].includes(eHl[0]));
  const needRand = eCr.length >= 2 || (eCr.length === 1 && ["Yasuo","Yone","Tryndamere","Jinx","Draven"].includes(eCr[0]));
  const needSerp = eSh.length >= 2;
  const needMik = eMk.length >= 2;
  const tenaShard = [hCC ? "+15% Tenacidad" : "+10–180 Vida esc.", hCC];

  /* ───────────────────────────── IVERN ───────────────────────────── */
  if (name === "Ivern") {
    const ardentOk = aAA.length >= 2 || aAA.some(n => ["Jinx","Vayne","Twitch","Ashe","Tristana","Aphelios","Sivir","Xayah","Yunara","Zeri","Kindred","Kog'Maw","Kai'Sa","Kayle"].includes(n));
    const needNimbus = eDive >= 2 || ["Nocturne","Lee Sin","Rengar","Kha'Zix","Zed","Shaco","Talon"].includes(ej);
    const slot1Sorc = needNimbus ? r("Nimbus Cloak", "escape / peel vs divers", eDive >= 2) : r("Axiom Arcanist", "53.8% OP.GG · +Daisy & CD", true);
    const slot3Sorc = (aScale.length >= 2 && !needNimbus) ? r("Gathering Storm", "53.8% · escala E 60% AP", true) : r("Waterwalking", "control temprano de río");

    if (modeKey === "ap") {
      addA("Híbrido AP · sin Malignance (Glacial 73.3% tuyo)", "w");
      addRT("Glacial Augment + Font of Life + Revitalize te dio 73.3% WR en builds AP/Híbridas (vs 48.3% Aery).");
      const f1 = needAH ? it("4.º","Oblivion Orb / Morellonomicon","Corta curas de " + eHl.slice(0,2).join(", "),true)
        : eBAP.length >= 2 ? it("4.º","Banshee's Veil","Escudo anti-burst vs " + eBAP.slice(0,2).join(", "),true)
        : (eBAD.length >= 2 || eMorde) ? it("4.º","Zhonya's Hourglass", eMorde ? "Sobrevive R de Mordekaiser" : "vs " + eBAD.slice(0,2).join(", "), true)
        : needMik ? it("4.º","Mikael's Blessing","Limpia CC de " + eMk.slice(0,2).join(", "),true)
        : it("4.º","Redemption","Curación de área en objetivo");
      const f2 = hTk ? it("5.º","Liandry's / Void Staff","Derrite frontlines pesadas",true)
         : ardentOk ? it("5.º","Ardent Censer","Buff AS/on-hit para " + aAA[0],true)
        : it("5.º","Dawncore","Escudo gigante 60% AP");
      if (needAH) addA("+Oblivion Orb (vs " + eHl.slice(0,2).join(", ") + ")");
      if (eBAP.length >= 2) addA("+Banshee's (" + eBAP.slice(0,2).join(", ") + ")");
      if (eBAD.length >= 2 || eMorde) addA("+Zhonya's (" + (eMorde ? "vs R de Mordekaiser" : eBAD.slice(0,2).join(", ")) + ")");
      return {
        title: "Híbrido AP-Enchanter · 26.24",
        priName: "Inspiración",
        pri: [r("Glacial Augment","73.3% tuyo",true), r("Cash Back","oro extra en core"), r("Triple Tonic","AP + punto gratis nv 9"), r("Cosmic Insight","más Smite/ítems")],
        secName: "Valor",
        sec: [r("Font of Life","cura al equipo con Q/E/Glacial"), r("Revitalize","+5–10% escudos y curas")],
        shards: [["+8 Ability Haste",false],["+2.5% Move Speed",false],tenaShard],
        items: [it("1.º","Cosmic Drive","Velocidad + AH + AP (53% DPM)"), it("Botas","Ionian Boots","CDR en E/Q/Smite"),
                it("2.º","Lich Bane","66.7% tuyo sin Mejai"), it("3.º","Moonstone Renewer","81.8% tuyo con Lich Bane"), f1, f2],
        adapts, runeTips, recallIcons: ["Ionian Boots", "Seal"],
        note: "Sin Mejai: 12W–6L (66.7%). Dark Seal solo si vas 3/0 sin morir."
      };
    }

    const useGl = eCC >= 3 || (eAP >= 3 && (eBAD.length + eBAP.length >= 2 || aKr.length >= 1)) || (eDive >= 2 && aKr.length >= 1);
    const useResolve = useGl || eDive >= 2;
    const pri = useGl
      ? { tree: "Inspiración", runes: [r("Glacial Augment","53.8% vs CC/AP/Dive",true), r("Cash Back","oro al completar ítems"), r("Triple Tonic","tempo nv 6 y 9"), r("Cosmic Insight","Smite + Redemption")],
          secT: "Valor", sec: [r("Font of Life","sustain en 5v5"), r("Revitalize","amplifica E/Redemption/Moonstone")] }
      : { tree: "Brujería", runes: [r("Summon Aery","74.2% PR · 51.6% WR"), slot1Sorc, r(eDive >= 2 ? "Transcendence" : "Celerity", eDive >= 2 ? "CDR en peleas" : "53.1% WR · rotaciones", eDive < 2), slot3Sorc],
          secT: useResolve ? "Valor" : "Inspiración",
          sec: useResolve ? [r("Font of Life","cura al carry",true), r("Revitalize","anti-dive / burst",true)] : [r("Cash Back","98% PR · oro gratis"), r("Cosmic Insight", eCC >= 3 ? ("Redemp/Smite vs " + eCC + " CC") : "Redemption + Smite")] };

    if (useGl) addA("Keystone → Glacial Augment (frena engages/CC y protege al carry)", "i");
    else if (!needNimbus) addRT("Axiom Arcanist (53.8% WR en OP.GG): potencia a Daisy y devuelve 7% de CD tras cada takedown.");
    else addRT("Nimbus Cloak elegido sobre Axiom: clave para kitear invades/divers (" + (ej || "compo rival") + ").");
    if (aScale.length >= 2 && !needNimbus && !useGl) addRT("Gathering Storm (53.8% WR): partido largo con escaladores dispara tu escudo E (60% AP).");

    const i1 = (eBAP.length >= 2 || heavyAP || eDive >= 3)
      ? it("1.º","Redemption","Salva al team vs burst/dive", true)
      : it("1.º","Redemption / Echoes of Helia","Redemp 52.5% · Helia 68% tuyo");
    const i3 = ardentOk ? it("3.º","Ardent Censer","55.8% WR · potencia a " + aAA.slice(0,2).join(", "),true)
      : aAP >= 2 ? it("3.º","Staff of Flowing Water","AP + AH para tus magos",true)
      : it("3.º","Dawncore","Sin carry de AS: escudo gigante",true);
    const i4 = needMik ? it("4.º","Mikael's Blessing","Limpia CC de " + eMk.slice(0,2).join(", "),true)
      : needAH ? it("4.º","Oblivion Orb / Morellonomicon","Corta curas de " + eHl.slice(0,2).join(", "),true)
      : i3.nm === "Dawncore" ? it("4.º","Shurelya's / Diadem of Songs","Diadem 54.4% WR",true) : it("4.º","Dawncore","59.8% compras 4.º · 57.8% WR");
    const i5 = needAH && needMik ? it("5.º","Oblivion Orb","Corta curas de " + eHl[0],true)
      : (eDive >= 3 || eBAD.length >= 2) ? it("5.º","Locket / Zhonya's","Frena dive/burst", true)
      : i4.nm.includes("Shurelya") ? it("5.º","Locket of the Iron Solari","Escudo de área vs dive",true) : (i4.nm === "Dawncore" || i3.nm === "Dawncore") ? it("5.º","Shurelya's / Diadem of Songs","Diadem 54.4% WR")
      : it("5.º","Dawncore","Cierre de escudos");

    if (ardentOk) addA("+Ardent Censer (55.8% · " + aAA.slice(0,2).join(", ") + ")", "g");
    else if (aAP >= 2) addA("+Staff of Flowing Water (2+ AP aliados)", "i");
    if (needMik) addA("+Mikael's Blessing (limpia CC de " + eMk.slice(0,2).join(", ") + ")");
    if (needAH) addA("+Oblivion Orb (vs " + eHl.slice(0,2).join(", ") + ")");
    if (eShieldBreak >= 1) addA("Ojo: Blitzcrank/Rell rompen tu escudo E al instante", "b");
    if (eMorde) addA("vs Mordekaiser: cuidá distancia (su R te saca a Daisy)", "b");

    return {
      title: useGl ? "Enchanter Glacial · situacional 26.24" : "Full Enchanter · ruta #1 26.24",
      priName: pri.tree, pri: pri.runes, secName: pri.secT, sec: pri.sec,
      shards: [["+8 Ability Haste",false],["+2.5% Move Speed",false],tenaShard],
      items: [i1, it("Botas","Ionian Boots","91.7% PR · CDR E y Smite"), it("2.º","Moonstone Renewer","52.8% · multiplica escudos"), i3, i4, i5],
      adapts, runeTips, recallIcons: ["Ionian Boots"],
      note: "Recordá marcar campamentos de paso tras el min 20 (evitá Stopped CSing)."
    };
  }

  /* ─────────────────────────── JARVAN IV ─────────────────────────── */
  if (name === "Jarvan IV") {
    const needBootsEarly = eEarlyBoots || hCC || ["Lillia","Nidalee","Rengar","Fiddlesticks"].includes(ej);
    const secJ4 = needBootsEarly
      ? { secT: "Inspiración", sec: [r("Cash Back","51.2% · Mercs/Tabi antes min 10",true), r("Cosmic Insight","más Flash + Smite")] }
      : { secT: "Inspiración", sec: [r("Magical Footwear", eDive >= 2 ? ("ahorra 300g vs " + eDive + " divers") : "77.5% PR · ahorra 300g"), r("Cosmic Insight","más Flash + Smite")] };

    if (modeKey === "leth") {
      const uEl = eSq >= 4;
      const boots = hCC || ej === "Lillia" || ej === "Nidalee"
        ? it("Botas","Mercury's Treads", ej === "Lillia" ? "51% vs Lillia" : "vs " + eCC + " CC", true)
        : heavyAD ? it("Botas","Plated Steelcaps","vs " + eAD + " AD", true)
        : it("Botas","Ionian Boots","Pro Rhilech 26.24");
      const i3 = needSerp ? it("3.º","Serpent's Fang","Rompe escudos de " + eSh.slice(0,2).join(", "), true)
        : eBAP.length >= 2 ? it("3.º","Maw of Malmortius","Escudo mágico vs " + eBAP.slice(0,2).join(", "), true)
        : (hCC || eMk.length >= 1) ? it("3.º","Edge of Night","Pro 26.24 · bloquea CC al entrar", true)
        : it("3.º","Bastionbreaker","3,000g · derrite torres");
      const i4 = needAH ? it("4.º","Chempunk Chainsword","Corta curas de " + eHl.slice(0,2).join(", "), true)
        : eTk >= 1 ? it("4.º","Lord Dominik's","Tech pro vs armadura", true)
        : it("4.º","Endless Hunger","4W–1L tuyo (80%)");
      if (uEl) addA("Keystone → Electrocute (4+ blanditos)", "i");
      if (needSerp) addA("+Serpent's Fang (vs " + eSh.slice(0,2).join(", ") + ")");
      if (needAH) addA("+Chempunk (vs " + eHl.slice(0,2).join(", ") + ")");
      if (eTk >= 1) addA("+LDR (tech pro 26.24 si compran armadura)", "p");
      addRT("Lethality vs 4+ blanditos sin peel: cerrá antes del min 27 o quedás blando en 5v5.");
      return {
        title: "Lethality Stomp (cerrá min 25–28)",
        priName: uEl ? "Dominación" : "Precisión",
        pri: uEl
          ? [r("Electrocute","one-shot a blanditos",true), r("Sudden Impact","penetración tras E+Q"), r("Grisly Mementos","haste de trinket"), r("Relentless Hunter","tempo para ganks")]
          : [r("Conqueror"), r("Triumph"), r("Legend: Haste","51.4% meta"), r("Coup de Grace","remate rápido",true)],
        secName: secJ4.secT, sec: secJ4.sec,
        shards: [["+10% Vel. Ataque",false],["+9 Fuerza Adapt.",false],tenaShard],
        items: [it("1.º","Profane Hydra","Clear rápido + burst"), boots, it("2.º","Voltaic Cyclosword","61.8% tuyo"), i3, i4, it("5.º","Guardian Angel","Protege shutdown")],
        adapts, runeTips, recallIcons: ["Dirk", "Tiamat"],
        note: "Pro build Rhilech NAVI: Ionian → Profane → Voltaic → Edge → LDR."
      };
    }

    const boots = (ej === "Lillia" || ej === "Nidalee" || hCC || (heavyAP && eAD <= 2))
      ? it("Botas","Mercury's Treads", ej === "Lillia" ? "51% vs Lillia" : ej === "Nidalee" ? "50–55% vs Nidalee" : hCC ? "vs " + eCC + " CC" : "vs heavy AP", true)
      : it("Botas","Plated Steelcaps","vs " + eAD + " AD / AA");
    const i1Note = ej === "Hecarim" ? "53.6% 1.º vs Hecarim" : ej === "Udyr" ? "52.3% 1.º vs Udyr" : "Phage + Pickaxe + Kindlegem";
    const i2 = heavyAP ? it("2.º","Maw of Malmortius","Escudo AP vs " + eAP + " AP", true)
      : hTk ? it("2.º","Sundered Sky","61.5% tuyo con BC", true)
      : it("2.º","Death's Dance","Meta 62.3% · mitiga burst");
    const i3 = needAH ? it("3.º","Chempunk Chainsword","Corta curas de " + eHl.slice(0,2).join(", "), true)
      : i2.nm === "Maw of Malmortius" ? it("3.º","Death's Dance","Aguante mixto")
      : i2.nm === "Sundered Sky" ? it("3.º","Death's Dance","Mitiga burst")
      : it("3.º","Guardian Angel","Cierra peleas de Barón");
    const i4 = needRand ? it("4.º","Randuin's Omen","Reduce crítico de " + eCr.slice(0,2).join(", "), true)
      : (heavyAP && i2.nm !== "Maw of Malmortius") ? it("4.º","Maw of Malmortius","Anti-AP", true)
      : (eCr.length >= 1 && eAD >= 3) ? it("4.º","Frozen Heart","Frena vel. ataque", true)
      : it("4.º","Endless Hunger","4W–1L tuyo · omnivamp+tenacidad");
    const i5 = i3.nm === "Guardian Angel"
      ? (heavyAP ? it("5.º","Spirit Visage / Kaenic","Anti-AP") : it("5.º","Frozen Heart / Sterak's Gage","Frontline final"))
      : it("5.º","Guardian Angel","Protege shutdown");

    const useHaste = hTk || eDive >= 2 || hCC;
    if (needBootsEarly) addRT("Cash Back (51.2%): te deja comprar " + boots.nm + " antes del minuto 10 (en vez de esperar botas gratis).");
    if (useHaste) addRT("Legend: Haste (51.4% WR) elegida sobre Alacrity: tirás más combos E+Q en 5v5 largos.");
    if (hTk) addRT("Cut Down (51.5% WR) elegida sobre Coup de Grace para abrir a los " + eTk + " tanques rivales.");

    if (ej === "Hecarim" || ej === "Udyr") addA("BC 1.º optimizado (" + i1Note + ")", "g");
    if (hCC || ej === "Lillia" || ej === "Nidalee") addA("Botas → Mercs + tenacidad");
    else if (heavyAP) addA("+Maw / Mercs (" + eAP + " AP)");
    if (needAH) addA("+Chempunk (vs " + eHl.slice(0,2).join(", ") + ")");
    if (needRand) addA("+Randuin's (vs crítico: " + eCr.slice(0,2).join(", ") + ")");

    return {
      title: "Pure Bruiser · ruta #1 26.24",
      priName: "Precisión",
      pri: [r("Conqueror", hTk ? ("51.1% vs " + eTk + " tanques") : hCC ? ("51.1% vs " + eCC + " CC") : "51.1% meta"), r("Triumph","sustain + oro en peleas"),
            r(useHaste ? "Legend: Haste" : "Legend: Alacrity", useHaste ? (hTk ? ("51.4% vs " + eTk + " tanques") : eDive >= 2 ? ("51.4% vs " + eDive + " divers") : hCC ? ("51.4% vs " + eCC + " CC") : "51.4% · más E+Q") : "clear rápido", useHaste),
            r(hTk ? "Cut Down" : "Coup de Grace", hTk ? ("51.5% vs " + eTk + " tanques") : "remate", hTk)],
      secName: secJ4.secT, sec: secJ4.sec,
      shards: [["+10% Vel. Ataque",false],["+9 Fuerza Adapt.",false],tenaShard],
      items: [it("1.º","Black Cleaver",i1Note,ej === "Hecarim" || ej === "Udyr"), boots, i2, i3, i4, i5],
      adapts, runeTips, recallIcons: ["Phage", "Kindlegem"],
      note: "Cerrá Black Cleaver (Phage+Pickaxe+Kindlegem) antes de armar el 2.º ítem · máx 1 pink por back."
    };
  }

  /* ──────────────────────────── XIN ZHAO ─────────────────────────── */
  if (name === "Xin Zhao") {
    const isLT = modeKey === "lt";
    const useAppVel = aSlows >= 1 || ePoke >= 2;
    const forceMercs = ej === "Wukong" || ej === "Bel'Veth";
    const forceTabi = ej === "Rengar";
    const boots = forceTabi ? it("Botas","Plated Steelcaps","55.8% vs Rengar", true)
      : (forceMercs || hCC || (heavyAP && eAD <= 2))
        ? it("Botas","Mercury's Treads", ej === "Wukong" ? "50.1% > 48.2% vs Wuk" : ej === "Bel'Veth" ? "47% > 46.1% vs Bel" : hCC ? "vs " + eCC + " CC" : "vs AP", true)
        : it("Botas","Plated Steelcaps","vs " + eAD + " AD / AA");
    const i1 = ej === "Dr. Mundo" ? it("1.º","Black Cleaver","48.8% > 45.3% vs Mundo", true)
      : it("1.º","Titanic Hydra","Reset AA → Q knockup");
    const i2 = ej === "Dr. Mundo" ? it("2.º","Titanic Hydra","Pelea + clear", true)
      : it("2.º","Black Cleaver","HP + armor shred");
    const i3 = heavyAP ? it("3.º","Spirit Visage / Maw","+25% curación vs " + eAP + " AP", true)
      : it("3.º","Death's Dance","58.6% meta 26.24");
    const i4 = needAH ? it("4.º","Thornmail / Chempunk","Corta curas de " + eHl.slice(0,2).join(", "), true)
      : needRand ? it("4.º","Randuin's Omen","Reduce crítico de " + eCr.slice(0,2).join(", "), true)
      : ej === "Rengar" ? it("4.º","Sterak's Gage / Spirit Visage","62.9–65.8% vs Rengar", true)
      : (heavyAP && i3.nm.includes("Death")) ? it("4.º","Spirit Visage","+25% curación pasiva", true)
      : it("4.º","Sterak's Gage","Anti-burst 5v5");
    const i5 = i3.nm.includes("Death") ? it("5.º","Guardian Angel","64.8% meta 26.24")
      : it("5.º","Death's Dance / Guardian Angel","Cierre tanqueado");
    const tier3 = hTk ? r("Cut Down","53.4% meta vs " + eTk + " tanques", true)
      : (eBAD.length + eBAP.length >= 2) ? r("Last Stand","52.3% en duelos bajos", true)
      : r("Coup de Grace","81.7% PR default");

    if (isLT) addRT("Lethal Tempo (52.9% meta / 75% tuyo): ideal hoy porque hay 2+ brawlers melee de pelea larga.");
    if (useAppVel) addRT("Approach Velocity (53.4% WR): corre más rápido hacia enemigos ralentizados por tu W o tus aliados.");
    if (hCC) addRT("Shard de Tenacidad (54.3% WR en Mobalytics) elegido para no quedar clavado al entrar con E.");

    if (forceMercs) addA("Botas → Mercs (supera a Plated vs " + ej + ")", "g");
    else if (forceTabi) addA("Botas → Plated (55.8% vs Rengar)", "g");
    if (ej === "Dr. Mundo") addA("BC 1.º (48.8% vs 45.3% Titanic ante Mundo)", "p");
    if (heavyAP) addA("+Spirit Visage / Maw (cura pasiva vs " + eAP + " AP)");
    if (needAH) addA("+Thornmail / Chempunk (vs " + eHl.slice(0,2).join(", ") + ")");
    if (needRand) addA("+Randuin's (vs crit: " + eCr.slice(0,2).join(", ") + ")");

    return {
      title: (isLT ? "AD Bruiser · Lethal Tempo" : "AD Bruiser · Conqueror") + " 26.24",
      priName: "Precisión",
      pri: [r(isLT ? "Lethal Tempo" : "Conqueror", isLT ? "75% tuyo · duelos melee" : "84% PR · 51.3%", isLT),
            r("Triumph", hTk ? ("100% PR vs " + eTk + " tanques") : hCC ? ("100% PR vs " + eCC + " CC") : "100% PR"), r("Legend: Alacrity","99% PR"), tier3],
      secName: "Inspiración",
      sec: [(eEarlyBoots || eCC >= 2) ? r("Cash Back","Mercs/Tabi antes min 10",true) : r("Magical Footwear","ahorra 300g"), r(useAppVel ? "Approach Velocity" : "Cosmic Insight", useAppVel ? "53.4% con slows" : "más Smite/Flash", useAppVel)],
      shards: [["+10% Vel. Ataque",false],["+9 Fuerza Adapt.",false],tenaShard],
      items: [i1, boots, i2, i3, i4, i5],
      adapts, runeTips, recallIcons: ["Tiamat", "Phage"],
      note: "Prohibido AP Xin en Plata/Oro (0W–5L) y Hail of Blades (48% meta / 33% tuyo)."
    };
  }

  /* ───────────────────────────── ELISE ───────────────────────────── */
  if (name === "Elise") {
    const uSR = modeKey === "ms";
    const boots = eCC >= 3 ? it("Botas","Mercury's Treads","CC extremo (" + eCC + ")", true)
      : it("Botas","Sorcerer's Shoes", ej === "Gwen" ? "52.8% vs Gwen" : "93% PR meta");
    const i1 = eSq >= 3 ? it("1.º","Lich Bane","67% PR · 51.0% DPM") : it("1.º","Stormsurge","28% PR · 50.7% DPM", true);
    const i2 = it("2.º","Shadowflame", eSh.length >= 1 ? "Crit mágico + escudos" : "Burst + crit mágico", eSh.length >= 1);
    const i3 = eBAP.length >= 2 ? it("3.º","Banshee's Veil","Escudo vs " + eBAP.slice(0,2).join(", "), true)
      : it("3.º","Zhonya's Hourglass","53% core LoG · aguante en dive");
    const i4 = needAH ? it("4.º","Oblivion Orb / Morellonomicon","Corta curas de " + eHl.slice(0,2).join(", "), true)
      : it("4.º","Rabadon's Deathcap","63% luxury LoG");
    const i5 = (hTk || eTk >= 1) ? it("5.º","Void Staff","62% luxury · penetra MR", true)
      : needAH ? it("5.º","Rabadon's Deathcap","63% luxury LoG")
      : i3.nm === "Banshee's Veil" ? it("5.º","Void Staff","Penetra MR de cierre", true)
      : it("5.º","Banshee's Veil","60% luxury LoG");

    if (uSR) addRT("Tech Challenger de Agurin (26.24): Stormraider's Surge para entrar, meter combo y reposicionar vs kiting/J4.");
    else addRT("WPA Coachless 26.24: Sudden Impact (+1.54), Sixth Sense (+1.93) y Treasure Hunter (+2.45) ganan +2–3% sobre Cheap Shot / Grisly / Relentless.");
    if (hTk || eTk >= 1) addRT("Cut Down suma +4.13% WPA en Elise contra rivales con mucha vida.");

    if (eBAP.length >= 2) addA("+Banshee's (" + eBAP.slice(0,2).join(", ") + ")");
    if (needAH) addA("+Oblivion Orb (vs " + eHl.slice(0,2).join(", ") + ")");
    if (eSh.length >= 1) addA("Shadowflame potenciado (escudos: " + eSh.slice(0,2).join(", ") + ")", "p");

    return {
      title: (uSR ? "Elise Stormraider's (Agurin)" : "Dark Harvest WPA #1") + " · 26.24",
      priName: uSR ? "Brujería" : "Dominación",
      pri: uSR
        ? [r("Stormraider's Surge","movilidad anti-kiting",true), r("Nimbus Cloak","velocidad con Smite/Flash"), r("Transcendence","CDR en Rappel/Cocoon"), r("Waterwalking","duelos en río")]
        : [r(eSq >= 4 ? "Electrocute" : "Dark Harvest", eSq >= 4 ? "51.9% burst" : "+0.12 WPA", eSq >= 4),
           r("Sudden Impact","+1.54 WPA (vs Cheap Shot -1.16)"), r("Sixth Sense","+1.93 WPA (vs Grisly -0.82)"), r("Treasure Hunter","+2.45 WPA (snowball)")],
      secName: "Precisión",
      sec: [r(uSR ? "Legend: Alacrity" : "Triumph", uSR ? "+1.80 WPA · clear y arañas" : "sobrevive dives", uSR),
            r(hTk || eTk >= 1 ? "Cut Down" : "Coup de Grace", hTk || eTk >= 1 ? "+4.13 WPA vs HP" : "remate W/Q", hTk || eTk >= 1)],
      shards: [["+10% Vel. Ataque · 91% PR",false],["+9 Fuerza Adapt.",false],tenaShard],
      items: [i1, boots, i2, i3, i4, i5],
      adapts, runeTips, recallIcons: ["Sheen", "Seal"],
      note: "Evitá secundaria Brujería en Elise (48% vs 52% Precisión). Pet Scorchclaw 74% PR."
    };
  }

  /* ────────────────────────────── GWEN ───────────────────────────── */
  if (name !== "Gwen") return { title: "Sin build cargada para " + name, priName: "-", pri: [r("-")], secName: "-", sec: [], shards: [], items: [it("1.", "-")], adapts, runeTips, recallIcons: [], note: "Agregá la build en build.js" };
  const isTk = modeKey === "tank", isSR = modeKey === "sr";
  const boots = hCC ? it("Botas","Mercury's Treads","vs " + eCC + " CC", true)
    : heavyAD ? it("Botas","Plated Steelcaps","vs " + eAD + " AD/AA", true)
    : it("Botas","Sorcerer's Shoes","Core meta 56.3%");
  const i2 = isTk ? it("2.º","Riftmaker","56.8% meta anti-tanque", true) : it("2.º","Shadowflame","56.3% meta burst");
  const i4 = needAH ? it("4.º","Oblivion Orb / Morellonomicon","Corta curas de " + eHl.slice(0,2).join(", "), true)
    : eBAP.length >= 2 ? it("4.º","Banshee's Veil","Escudo vs " + eBAP.slice(0,2).join(", "), true)
    : it("4.º","Zhonya's Hourglass","Aguante en dive");
  const i5 = hTk ? it("5.º","Void Staff","Derrite tanques con MR", true)
    : i4.nm === "Zhonya's Hourglass" ? it("5.º","Void Staff","Penetra MR de cierre", true)
    : it("5.º","Zhonya's Hourglass","Aguante en dive");

  addRT("Triple Tonic saca 55.1–60.3% WR en OP.GG 16.24 (muy por encima de Cosmic Insight 49.5%): dale prioridad.");
  if (isSR) addRT("Stormraider's Surge (52.5% WR): te permite pegar Q cargadas persiguiendo compos de rango/poke.");
  if (isTk) addA("Build → Riftmaker 2.º + Cut Down (52.5% vs tanques)", "p");
  if (ePoke >= 3) addA("Tu W (Hallowed Mist) bloquea todo su poke a rango", "g");
  if (hCC) addA("Botas → Mercs + tenacidad (" + eCC + " CC)");
  else if (heavyAD) addA("Botas → Plated Steelcaps (" + eAD + " AD)");
  if (needAH) addA("+Oblivion Orb (vs " + eHl.slice(0,2).join(", ") + ")");
  if (eBAP.length >= 2) addA("+Banshee's (" + eBAP.slice(0,2).join(", ") + ")");

  return {
    title: (isSR ? "Stormraider's Tempo" : isTk ? "Anti-Tanque Sostenido" : "Dusk & Dawn Meta #1") + " · 26.24",
    priName: isSR ? "Brujería" : "Precisión",
    pri: isSR
      ? [r("Stormraider's Surge","52.5% WR meta",true), r("Nimbus Cloak","velocidad con Ghost/Smite"), r("Transcendence","más W/E"), r("Waterwalking","control de río")]
      : [r("Conqueror", hTk ? ("59.7% PR vs " + eTk + " tanques") : "59.7% PR"), r("Triumph", hTk ? ("99% PR vs " + eTk + " tanques") : hCC ? ("99% PR vs " + eCC + " CC") : "99% PR"), r("Legend: Alacrity", hTk ? ("95% PR vs " + eTk + " tanques") : hCC ? ("95% PR vs " + eCC + " CC") : "95% PR"),
         r(isTk ? "Cut Down" : "Last Stand", isTk ? (eTk >= 2 ? "52.5% vs " + eTk + " tanques" : "52.5% vs tanques") : "84.8% PR", isTk)],
    secName: "Inspiración",
    sec: [r("Magical Footwear", eDive >= 2 ? ("ahorra 300g vs " + eDive + " divers") : "ahorra 300g"), r("Triple Tonic","55.1–60.3% OP.GG (vs 49.5% Cosmic)",true)],
    shards: [["+10% Vel. Ataque · 93% PR",false],["+9 Fuerza Adapt.",false],tenaShard],
    items: [it("1.º","Dusk and Dawn","3,100g · duplica on-hit"), boots, i2, it("3.º","Rabadon's Deathcap","Escala pasiva %vida"), i4, i5],
    adapts, runeTips, recallIcons: ["Recurve", "Sheen"],
    note: "OP.GG + DPM.LOL: Dusk & Dawn → Shadowflame/Riftmaker → Rabadon's. Ghost + Smite."
  };
}