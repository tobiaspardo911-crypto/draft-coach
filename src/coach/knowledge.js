/* Base estructural de conocimiento: no depende del parche.
   Escala 0-5. Actualizar solo si cambia el kit de un campeon. */
export const POOL_KNOWLEDGE = {
  "Ivern":      { engage:2, peel:5, pick:3, split:2, teamfight:4, early:3, scaling:4, selfReliant:1, needsCarry:5, antiDive:5 },
  "Xin Zhao":   { engage:4, peel:2, pick:4, split:3, teamfight:3, early:5, scaling:2, selfReliant:4, needsCarry:1, antiDive:3 },
  "Gwen":       { engage:1, peel:0, pick:2, split:5, teamfight:4, early:2, scaling:5, selfReliant:5, needsCarry:0, antiDive:2 },
  "Jarvan IV":  { engage:5, peel:3, pick:4, split:2, teamfight:4, early:4, scaling:2, selfReliant:3, needsCarry:2, antiDive:3 },
  "Elise":      { engage:2, peel:1, pick:5, split:1, teamfight:2, early:5, scaling:1, selfReliant:3, needsCarry:1, antiDive:1 }
};
const HYPER = new Set(["Jinx","Vayne","Kog'Maw","Aphelios","Zeri","Kayle","Smolder","Yunara","Twitch","Kai'Sa","Tristana","Xayah","Sivir","Ashe","Yasuo","Yone","Jax","Irelia","Camille","Fiora","Aatrox","Darius","Renekton","Ambessa","Katarina","Akali","Sylas","Vladimir","Kassadin","Azir","Viktor","Ryze","Aurelion Sol","Veigar","Nasus","Senna","Jhin","Draven","Samira","Nilah","Lucian","Caitlyn","Ezreal","Miss Fortune","Orianna","Rumble","Brand","Syndra","Ahri","Taliyah","Karthus","Ziggs","Xerath","Vel'Koz","Hwei","Anivia","Cassiopeia"]);
const DIVERS = new Set(["Nocturne","Zed","Talon","Fizz","Akali","Katarina","Rengar","Kha'Zix","Diana","Camille","Vi","Naafiri","Locke","Briar","Hecarim","Master Yi","Ekko","Qiyana","Ambessa","Irelia","Yasuo","Yone","Wukong","Jarvan IV","Xin Zhao","Malphite","Amumu","Zac","Sejuani","Rakan","Alistar","Leona","Nautilus","Rell","Samira","Pyke"]);
const POKE = new Set(["Xerath","Ziggs","Lux","Vel'Koz","Hwei","Jayce","Ezreal","Corki","Anivia","Viktor","Mel","Varus","Caitlyn","Jhin","Nidalee","Ashe","Senna","Karma","Brand","Morgana","Zoe","Syndra"]);
const ENCHANTERS = new Set(["Lulu","Janna","Karma","Milio","Seraphine","Sona","Yuumi","Nami","Soraka","Renata Glasc","Ivern","Taric"]);
const SCALERS = new Set(["Kayle","Smolder","Kassadin","Vladimir","Vayne","Kog'Maw","Aurelion Sol","Veigar","Nasus","Jinx","Aphelios","Zeri","Sona","Azir","Viktor","Ryze","Senna","Yunara","Cho'Gath","Gangplank","Yasuo","Yone","Jax","Fiora","Camille","Kindred","Bel'Veth","Master Yi","Karthus","Orianna","Corki","Ezreal","Sivir","Xayah","Tristana","Twitch"]);
const PROTECT_CARRY = new Set(["Jinx","Kog'Maw","Aphelios","Twitch","Ashe","Miss Fortune","Jhin","Caitlyn","Senna","Zeri","Smolder","Yunara","Vayne","Orianna","Syndra","Viktor","Azir"]);
const STRONG_SPLIT = new Set(["Tryndamere","Fiora","Yorick","Jax","Nasus","Trundle","Kayle","Garen","Illaoi"]);
const SPLITTERS = new Set(["Tryndamere","Fiora","Jax","Yorick","Camille","Irelia","Nasus","Kayle","Trundle","Darius","Garen","Illaoi","Aatrox","Ambessa","Zaahen","Yasuo","Yone"]);
export function compKnowledge(allies, enemies) {
  const aNames = allies.map(c => c.name), eNames = enemies.map(c => c.name);
  const carries = aNames.filter(n => HYPER.has(n));
  const splitters = aNames.filter(n => SPLITTERS.has(n));
  const aEngage = allies.filter(c => c.flags.includes("C") && c.flags.includes("F")).length;
  const aCC = allies.filter(c => c.flags.includes("C")).length;
  const eDivers = eNames.filter(n => DIVERS.has(n));
  const ePoke = eNames.filter(n => POKE.has(n));
  const eEnchant = eNames.filter(n => ENCHANTERS.has(n));
  const eHyper = eNames.filter(n => HYPER.has(n));
  const eSplit = eNames.filter(n => STRONG_SPLIT.has(n));
  const eEngage = enemies.filter(c => c.flags.includes("C") && c.flags.includes("F")).length;
  const archetypes = [];
  if (enemies.length >= 3) {
    if (eDivers.length >= 3) archetypes.push("dive");
    if (ePoke.length >= 3) archetypes.push("poke");
    if ((eEnchant.length >= 1 || eNames.some(n => n === "Braum" || n === "Tahm Kench")) && eNames.some(n => PROTECT_CARRY.has(n))) archetypes.push("protect");
    if (eEngage >= 2) archetypes.push("engage");
    if (eSplit.length >= 1) archetypes.push("split");
  }
  const aArch = [];
  if (allies.length >= 3) {
    if (aNames.some(n => ENCHANTERS.has(n) || n === "Braum" || n === "Tahm Kench") && aNames.some(n => PROTECT_CARRY.has(n))) aArch.push("protect");
    if (aEngage >= 2) aArch.push("engage");
    if (splitters.length) aArch.push("split");
    if (aNames.filter(n => POKE.has(n)).length >= 3) aArch.push("poke");
    if (aNames.filter(n => DIVERS.has(n)).length >= 3) aArch.push("dive");
  }
  const eScale = eNames.filter(n => SCALERS.has(n)).length;
  const aScale = aNames.filter(n => SCALERS.has(n)).length;
  return { eScale, aScale, aCount: allies.length, eCount: enemies.length, carries, splitters, aEngage, aCC, archetypes, eSplit, aArch,
    noCarry: allies.length >= 3 && carries.length === 0,
    noEngage: allies.length >= 3 && aEngage === 0 && aCC <= 1,
    noSplit: allies.length >= 3 && splitters.length === 0 };
}
/* Devuelve ajustes [puntos, texto, color] para el scoring del pick. */
export function knowledgeAdjust(pick, k) {
  const out = [];
  if (k.noCarry) {
    if (pick === "Ivern") out.push([-14, "Sin carry confiable a quien potenciar", "b"]);
    if (pick === "Xin Zhao") out.push([7, "Autosuficiente: no depende de un carry", "g"]);
    if (pick === "Gwen") out.push([7, "Autosuficiente: gana la side sola", "g"]);
    if (pick === "Elise") out.push([4, "Crea picks sin depender del equipo", "g"]);
  }
  if (k.noEngage) {
    if (pick === "Jarvan IV") out.push([10, "Tu equipo no tiene engage: lo das vos", "g"]);
    if (pick === "Xin Zhao") out.push([6, "Aporta el engage que falta", "g"]);
    if (pick === "Gwen") out.push([-3, "Nadie inicia en tu equipo", "b"]);
    if (pick === "Elise") out.push([-4, "Sin engage aliado, cuesta forzar", "b"]);
  }
  if (k.noSplit && pick === "Gwen") out.push([9, "Nadie splitpushea: la side es tuya", "g"]);
  if ((k.aCount ?? 9) <= 1 && (k.eCount ?? 9) <= 2) {
    if (pick === "Xin Zhao" || pick === "Jarvan IV") out.push([6, "Pick ciego seguro", "g"]);
    if (pick === "Gwen" || pick === "Elise") out.push([-6, "Es counterpick: guardalo para después", "b"]);
    if (pick === "Ivern" && !(k.carries||[]).length) out.push([-4, "Sin saber tu compo, Ivern es apuesta", "b"]);
    if (pick === "Ivern" && (k.carries||[]).length) out.push([2, "Carry confirmado (" + k.carries[0] + "): Ivern ya tiene a quien potenciar", "g"]);
  }
  if ((k.eScale ?? 0) >= 2 && (k.aScale ?? 0) <= 1) {
    if (pick === "Elise") out.push([7, "El rival escala: cerrá temprano con Elise", "g"]);
    if (pick === "Xin Zhao") out.push([6, "El rival escala: tempo temprano", "g"]);
    if (pick === "Jarvan IV") out.push([4, "El rival escala: forzá objetivos temprano", "g"]);
    if (pick === "Gwen") out.push([-5, "Escalás, pero ellos escalan más", "b"]);
  }
  if ((k.aScale ?? 0) >= 2 && (k.eScale ?? 0) <= 1) {
    if (pick === "Gwen") out.push([6, "Tu compo escala: el late es tuyo", "g"]);
    if (pick === "Ivern") out.push([4, "Tu compo escala: escudos para llegar al late", "g"]);
    if (pick === "Elise") out.push([-5, "Tu compo escala: no necesita tu todo o nada temprano", "b"]);
    if (pick === "Xin Zhao") out.push([-3, "Tu compo escala: tu ventana temprana sobra", "b"]);
  }
  const arch = k.archetypes || [];
  const aArch = k.aArch || [];
  if (aArch.includes("protect") && pick === "Ivern") out.push([8, "Tu compo es protect: sos la segunda capa", "g"]);
  if (aArch.includes("engage") && pick === "Jarvan IV") out.push([6, "Tu compo engagea: seguís la iniciación", "g"]);
  if (aArch.includes("dive") && (pick === "Xin Zhao" || pick === "Jarvan IV")) out.push([6, "Tu compo divea con vos", "g"]);
  if (aArch.includes("dive") && pick === "Ivern") out.push([-5, "Tu compo divea y te deja atrás", "b"]);
  if (aArch.includes("poke") && pick === "Elise") out.push([5, "Poke aliado deja blanditos para tu pick", "g"]);
  if (aArch.includes("poke") && pick === "Gwen") out.push([-5, "Tu compo pokea, no pelea de frente", "b"]);
  if (arch.includes("protect")) {
    if (pick === "Jarvan IV") out.push([8, "Vs protect-the-carry: tu R lo encierra igual", "g"]);
    if (pick === "Elise") out.push([-6, "Vs protect: nunca llegás al carry", "b"]);
    if (pick === "Xin Zhao") out.push([-4, "Vs protect: te kitean con peel", "b"]);
  }
  if (arch.includes("split")) {
    if (pick === "Gwen") out.push([8, "Responde el split de " + ((k.eSplit && k.eSplit[0]) || "la side"), "g"]);
    if (pick === "Xin Zhao") out.push([5, "Puede responder la side de " + ((k.eSplit && k.eSplit[0]) || "la side"), "g"]);
    if (pick === "Elise") out.push([-6, "No responde el split de " + ((k.eSplit && k.eSplit[0]) || "la side"), "b"]);
    if (pick === "Ivern") out.push([-4, "El split rival te obliga a defender side", "b"]);
  }
  if (arch.includes("engage")) {
    if (pick === "Ivern") out.push([7, "Counter-engage vs compo de engage", "g"]);
    if (pick === "Xin Zhao") out.push([5, "Tu R corta su engage", "g"]);
    if (pick === "Gwen") out.push([-5, "Te fuerzan peleas antes de escalar", "b"]);
  }
  if (arch.includes("dive")) {
    if (pick === "Ivern") out.push([4, "Vs dive: escudo y raiz para frenar al que entra", "g"]);
    if (pick === "Xin Zhao") out.push([3, "Tu R expulsa a los divers", "g"]);
    if (pick === "Jarvan IV") out.push([2, "Vs dive: tu E-Q corta la entrada", "g"]);
    if (pick === "Gwen") out.push([-3, "Vs dive: te entran antes de escalar", "b"]);
    if (pick === "Elise") out.push([-4, "Vs dive: sin peel propio, te borran", "b"]);
  }
  if (arch.includes("poke")) {
    if (pick === "Elise") out.push([-5, "Vs poke: te desgastan antes del pick", "b"]);
    if (pick === "Ivern") out.push([4, "Escudos contra el poke rival", "g"]);
  }
  if ((k.carries||[]).length >= 2 && pick === "Ivern") out.push([3, "Dos carries para potenciar (" + k.carries.slice(0,2).join(", ") + ")", "g"]);
  return out;
}

export function banAdjust(name, allies) {
  const aNames = allies.map(c => c.name);
  const carries = aNames.filter(n => HYPER.has(n));
  const immobile = carries.filter(n => PROTECT_CARRY.has(n));
  let sc = 0; const rs = [];
  if (immobile.length && DIVERS.has(name)) { sc += 7; rs.push("Divea a tu " + immobile[0]); }
  if (carries.length && ["Zed","Talon","Fizz","Akali","Katarina","Rengar","Kha'Zix","Nocturne"].includes(name)) { sc += 5; if (!(immobile.length && DIVERS.has(name))) rs.push("Asesino contra tu carry"); }
  if (aNames.some(n => ENCHANTERS.has(n)) && (name === "Blitzcrank" || name === "Rell")) { sc += 4; rs.push("Rompe escudos de tu enchanter"); }
  return { sc, rs };
}
