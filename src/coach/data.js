/* ══════════════════════════════════════════════════════════════
   Draft Coach · datos
   Patch vivo: 26.24 (09/12/2026 → 27.1 el 06/01/2027)
   Fuentes: OP.GG · u.gg · Lolalytics · Blitz.gg · Mobalytics · DPM.LOL
            + lolvalue (meta WR Emerald+, Riot API, 20/12/2026)
            + tu LoG / OP.GG / registro propio
   ══════════════════════════════════════════════════════════════ */

export const PATCH = "26.24";
export const DD_FALLBACK = "16.24.1";
export const META_SRC = "lolvalue · Emerald+ · 26.24";

// ── 173 campeones (Data Dragon 16.24.x) ────────────────────────
export const RAW = [
  ["Aatrox","Aatrox","AD","JFK"],["Ahri","Ahri","AP","S"],["Akali","Akali","AP","SK"],["Akshan","Akshan","AD","S"],["Alistar","Alistar","U","TFPC"],["Ambessa","Ambessa","AD","JFK"],["Amumu","Amumu","AP","JTFC"],["Anivia","Anivia","AP","SC"],["Annie","Annie","AP","SC"],["Aphelios","Aphelios","AD","SK"],["Ashe","Ashe","AD","SCKP"],["Aurelion Sol","AurelionSol","AP","S"],
  ["Aurora","Aurora","AP","S"],["Azir","Azir","AP","S"],["Bard","Bard","U","SPC"],["Bel'Veth","Belveth","AD","JS"],["Blitzcrank","Blitzcrank","U","TFCP"],["Brand","Brand","AP","JS"],["Braum","Braum","U","TFPC"],["Briar","Briar","AD","JF"],["Caitlyn","Caitlyn","AD","S"],["Camille","Camille","AD","FK"],["Cassiopeia","Cassiopeia","AP","S"],["Cho'Gath","Chogath","AP","JTFC"],
  ["Corki","Corki","AD","S"],["Darius","Darius","AD","JFK"],["Diana","Diana","AP","JSK"],["Dr. Mundo","DrMundo","AD","JTFK"],["Draven","Draven","AD","SK"],["Ekko","Ekko","AP","JS"],["Elise","Elise","AP","JS"],["Evelynn","Evelynn","AP","JS"],["Ezreal","Ezreal","AD","S"],["Fiddlesticks","Fiddlesticks","AP","JSC"],["Fiora","Fiora","AD","FK"],["Fizz","Fizz","AP","S"],
  ["Galio","Galio","AP","TFCP"],["Gangplank","Gangplank","AD","S"],["Garen","Garen","AD","F"],["Gnar","Gnar","AD","FCK"],["Gragas","Gragas","AP","JFC"],["Graves","Graves","AD","JS"],["Gwen","Gwen","AP","JS"],["Hecarim","Hecarim","AD","JF"],["Heimerdinger","Heimerdinger","AP","S"],["Hwei","Hwei","AP","S"],["Illaoi","Illaoi","AD","F"],["Irelia","Irelia","AD","FK"],
  ["Ivern","Ivern","U","JEPS"],["Janna","Janna","U","EPS"],["Jarvan IV","JarvanIV","AD","JFC"],["Jax","Jax","AD","JFK"],["Jayce","Jayce","AD","JS"],["Jhin","Jhin","AD","S"],["Jinx","Jinx","AD","SK"],["K'Sante","KSante","AD","TFPC"],["Kai'Sa","Kaisa","AD","SK"],["Kalista","Kalista","AD","S"],["Karma","Karma","U","EPS"],["Karthus","Karthus","AP","JS"],
  ["Kassadin","Kassadin","AP","S"],["Katarina","Katarina","AP","S"],["Kayle","Kayle","AP","SK"],["Kayn","Kayn","AD","JF"],["Kennen","Kennen","AP","SC"],["Kha'Zix","Khazix","AD","JS"],["Kindred","Kindred","AD","JSK"],["Kled","Kled","AD","FK"],["Kog'Maw","KogMaw","AP","SK"],["LeBlanc","Leblanc","AP","S"],["Lee Sin","LeeSin","AD","JF"],["Leona","Leona","U","TFPC"],
  ["Lillia","Lillia","AP","JS"],["Lissandra","Lissandra","AP","SC"],["Locke","Locke","AP","JS"],["Lucian","Lucian","AD","SK"],["Lulu","Lulu","U","EPS"],["Lux","Lux","AP","SC"],["Malphite","Malphite","U","JTFC"],["Malzahar","Malzahar","AP","SC"],["Maokai","Maokai","U","JTFPC"],["Master Yi","MasterYi","AD","JS"],["Mel","Mel","AP","S"],["Milio","Milio","U","EPS"],
  ["Miss Fortune","MissFortune","AD","S"],["Mordekaiser","Mordekaiser","AP","JTFK"],["Morgana","Morgana","AP","JPCS"],["Naafiri","Naafiri","AD","JS"],["Nami","Nami","U","EPSC"],["Nasus","Nasus","AD","TF"],["Nautilus","Nautilus","U","TFPC"],["Neeko","Neeko","AP","SC"],["Nidalee","Nidalee","AP","JS"],["Nilah","Nilah","AD","SK"],["Nocturne","Nocturne","AD","JF"],["Nunu & Willump","Nunu","AP","JTFC"],
  ["Olaf","Olaf","AD","FK"],["Orianna","Orianna","AP","S"],["Ornn","Ornn","U","TFCK"],["Pantheon","Pantheon","AD","JFC"],["Poppy","Poppy","AD","JTFPC"],["Pyke","Pyke","AD","SC"],["Qiyana","Qiyana","AD","JS"],["Quinn","Quinn","AD","JS"],["Rakan","Rakan","U","FPC"],["Rammus","Rammus","U","JTFC"],["Rek'Sai","RekSai","AD","JF"],["Rell","Rell","U","TFPC"],
  ["Renata Glasc","Renata","U","EPSC"],["Renekton","Renekton","AD","FK"],["Rengar","Rengar","AD","JSK"],["Riven","Riven","AD","FK"],["Rumble","Rumble","AP","F"],["Ryze","Ryze","AP","S"],["Samira","Samira","AD","SK"],["Sejuani","Sejuani","U","JTFPC"],["Senna","Senna","AD","SP"],["Seraphine","Seraphine","U","EPSC"],["Sett","Sett","AD","FK"],["Shaco","Shaco","AD","JS"],
  ["Shen","Shen","U","JTFPC"],["Shyvana","Shyvana","AP","JF"],["Singed","Singed","AP","TFK"],["Sion","Sion","AD","JTFC"],["Sivir","Sivir","AD","SK"],["Skarner","Skarner","AD","JTFPC"],["Smolder","Smolder","AD","SK"],["Sona","Sona","U","EPS"],["Soraka","Soraka","U","EPS"],["Swain","Swain","AP","F"],["Sylas","Sylas","AP","JS"],["Syndra","Syndra","AP","SC"],
  ["Tahm Kench","TahmKench","U","TFPC"],["Taliyah","Taliyah","AP","JS"],["Talon","Talon","AD","JS"],["Taric","Taric","U","TFPC"],["Teemo","Teemo","AP","JS"],["Thresh","Thresh","U","FPC"],["Tristana","Tristana","AD","SK"],["Trundle","Trundle","AD","JF"],["Tryndamere","Tryndamere","AD","SK"],["Twisted Fate","TwistedFate","AP","SC"],["Twitch","Twitch","AD","SK"],["Udyr","Udyr","AD","JF"],
  ["Urgot","Urgot","AD","F"],["Varus","Varus","AD","SC"],["Vayne","Vayne","AD","SK"],["Veigar","Veigar","AP","SC"],["Vel'Koz","Velkoz","AP","S"],["Vex","Vex","AP","SC"],["Vi","Vi","AD","JFC"],["Viego","Viego","AD","JS"],["Viktor","Viktor","AP","S"],["Vladimir","Vladimir","AP","S"],["Volibear","Volibear","AD","JTFC"],["Warwick","Warwick","AD","JF"],
  ["Wukong","Wukong","AD","JFC"],["Xayah","Xayah","AD","SK"],["Xerath","Xerath","AP","S"],["Xin Zhao","XinZhao","AD","JF"],["Yasuo","Yasuo","AD","SK"],["Yone","Yone","AD","SK"],["Yorick","Yorick","AD","JF"],["Yunara","Yunara","AD","SK"],["Yuumi","Yuumi","U","EPS"],["Zaahen","Zaahen","AD","JFK"],["Zac","Zac","AP","JTFC"],["Zed","Zed","AD","JS"],
  ["Zeri","Zeri","AD","SK"],["Ziggs","Ziggs","AP","S"],["Zilean","Zilean","U","EPS"],["Zoe","Zoe","AP","S"],["Zyra","Zyra","AP","JSC"]
];

export const CHAMPS = RAW.map(([n, k, d, f]) => ({
  name: n, key: k, dmg: d, flags: f, norm: n.toLowerCase().replace(/[^a-z0-9]/g, "")
}));
export const CMAP = Object.fromEntries(CHAMPS.map(c => [c.name, c]));

export const ALIAS = {
  j4:"Jarvan IV", jarvan:"Jarvan IV", ww:"Warwick", yi:"Master Yi", mf:"Miss Fortune",
  tf:"Twisted Fate", noc:"Nocturne", fiddle:"Fiddlesticks", morde:"Mordekaiser", mundo:"Dr. Mundo",
  kha:"Kha'Zix", cho:"Cho'Gath", vel:"Vel'Koz", bel:"Bel'Veth", rek:"Rek'Sai", kaisa:"Kai'Sa",
  kog:"Kog'Maw", ksante:"K'Sante", sol:"Aurelion Sol", asol:"Aurelion Sol", gp:"Gangplank",
  lb:"LeBlanc", tk:"Tahm Kench", tahm:"Tahm Kench", renata:"Renata Glasc", nunu:"Nunu & Willump",
  heca:"Hecarim", sej:"Sejuani", voli:"Volibear", malph:"Malphite", morg:"Morgana", xin:"Xin Zhao",
  lee:"Lee Sin", shyv:"Shyvana", eve:"Evelynn", kass:"Kassadin", kata:"Katarina", liss:"Lissandra",
  malz:"Malzahar", sera:"Seraphine", trist:"Tristana", trynd:"Tryndamere", vlad:"Vladimir",
  blitz:"Blitzcrank", cait:"Caitlyn", ez:"Ezreal", panth:"Pantheon", ori:"Orianna", ali:"Alistar",
  naut:"Nautilus", heimer:"Heimerdinger", nid:"Nidalee", qiy:"Qiyana", bri:"Briar", ram:"Rammus",
  zaa:"Zaahen", yun:"Yunara", amb:"Ambessa", loc:"Locke", mel:"Mel", gwen:"Gwen", elise:"Elise",
  ivern:"Ivern", xinzhao:"Xin Zhao", jarvaniv:"Jarvan IV"
};

// Rápido: junglas rivales más comunes en Plata/Oro
export const QJG = ["Master Yi","Lee Sin","Kayn","Nocturne","Shaco","Viego","Briar","Diana","Warwick","Zaahen","Sion","Xin Zhao"];

// Parche 26.24 — leído de las notas oficiales de Riot (08–09/12/2026)
export const BUFF24 = [
  ["Ivern","Q 70% → 80% AP · on-hit pasivo 20–60 · escudo E base ↓ desde rango 2"],
  ["Nocturne","AD 2.6 → 3 · armadura 4.2 → 4.6 · resistencia 1.55 → 2.05 por nivel"],
  ["Kennen","E vel. ataque 50–110% durante 5s · R daño ↑ en rangos 1–2"],
  ["Neeko","ratio AS .67 → .7 · W +30% AD bonus · E raíz +0.2s"],
  ["Vayne","Q 75–115% → 85–125% AD"],
  ["Akshan","E daño ↑ · on-hit 25% → 30% · R aplica on-hit al 30%"],
  ["Rumble","R ratio AP 200% → 240%"],
  ["Ryze","Q ratio AP 55% → 60% · E 50% → 60%"],
  ["Ziggs","mana 480+23.5 → 420+40 por nivel · W base ↑ a 250"]
];
export const NERF24 = [
  ["Briar","Q 80% → 60% AD bonus · E (pared) daño ↓"],
  ["Darius","sangrado 30% → 25% AD bonus por stack (máx 150% → 125%)"],
  ["Ekko","mana por nivel 70 → 60 · regen. vida 9 → 8"],
  ["Kai'Sa","Q base 40–100 → 35–95 · ratio AP 20% → 15%"],
  ["Leona","armadura base 43 → 38"],
  ["Shaco","AP: W 12/18% → 10/15% · pasivo 15–50 → 15–30 (+10% AD)"],
  ["Wukong","clon 40–60% → 35–55% · R CD 130/110/90 → 130/120/110"],
  ["Xayah","crecimiento AD 3.5 → 3 por nivel"]
];
export const NEWCH = new Set(["Mel","Yunara","Zaahen","Locke"]);

// Meta de jungla — una sola fuente para no mezclar cifras
export const META_TIER = [
  ["Sion","53.5%","S+ · sorpresa 26.24 (10.7k g)"],
  ["Zyra","52.9%","S · 4.2k g"],
  ["Zac","52.6%","S · 4.6k g"],
  ["Lillia","51.9%","S · 9.1k g"],
  ["Xin Zhao","52.1%","A · #11 · tu pick"],
  ["Gwen","51.8%","A · #15 · tu pick"],
  ["Elise","51.1%","A · #20 · tu pick"],
  ["Ivern","51.4%","B · #26 · tu pick"],
  ["Jarvan IV","50.1%","B · #30 · tu pick (pero 8% PR)"]
];

export const JG_ONLY = new Set(["Amumu","Bel'Veth","Briar","Evelynn","Fiddlesticks","Graves","Hecarim","Ivern","Jarvan IV","Kayn","Kha'Zix","Kindred","Lee Sin","Lillia","Master Yi","Nocturne","Nunu & Willump","Rammus","Rek'Sai","Rengar","Sejuani","Shaco","Shyvana","Sion","Skarner","Udyr","Vi","Viego","Warwick","Wukong","Xin Zhao","Zac"]);
export const MAIN_JG = new Set([...JG_ONLY,"Diana","Elise","Gwen","Karthus","Taliyah","Trundle","Volibear","Zaahen","Zyra","Ekko","Nidalee","Talon","Qiyana","Naafiri","Sylas"]);
export const jgRank = n => JG_ONLY.has(n) ? 0 : MAIN_JG.has(n) ? 1 : 2;

export const HPEEL = new Set(["Lulu","Janna","Poppy","Braum","Taric","Milio","Renata Glasc","Tahm Kench"]);
export const HEALERS = new Set(["Aatrox","Briar","Dr. Mundo","Fiora","Illaoi","Kayn","Maokai","Nami","Olaf","Renekton","Soraka","Swain","Sylas","Vladimir","Volibear","Warwick","Yuumi","Zac","Senna","Sona","Milio","Trundle","Nilah","Samira","Bel'Veth"]);
export const CRIT = new Set(["Jinx","Caitlyn","Yasuo","Yone","Tryndamere","Draven","Tristana","Sivir","Aphelios","Xayah","Yunara","Twitch","Ashe","Vayne","Master Yi","Kindred","Lucian","Jhin","Smolder","Zeri","Kayle"]);
export const AS_AA = new Set(["Jinx","Vayne","Twitch","Master Yi","Kayle","Tryndamere","Ashe","Yasuo","Yone","Tristana","Aphelios","Sivir","Xayah","Yunara","Zeri","Kindred","Bel'Veth","Irelia","Jax","Kog'Maw","Kai'Sa"]);
export const SHIELDS = new Set(["Lulu","Janna","Karma","Milio","Seraphine","Sona","Yuumi","Lux","Morgana","Ivern","Sett","Tahm Kench","Shen","Riven","Mordekaiser","Ambessa","Volibear","Skarner"]);
export const BURST_AD = new Set(["Zed","Talon","Qiyana","Rengar","Kha'Zix","Naafiri","Nocturne","Pyke","Jayce","Graves"]);
export const BURST_AP = new Set(["Fizz","Akali","Katarina","LeBlanc","Evelynn","Ekko","Diana","Syndra","Locke","Vex","Annie","Veigar","Brand","Zoe","Ahri","Aurora","Mel","Lux"]);
export const MIKAEL = new Set(["Ashe","Morgana","Leona","Lissandra","Veigar","Ahri","Fiddlesticks","Rammus","Shen","Sejuani","Amumu","Lux","Neeko","Annie","Twisted Fate","Braum","Nami","Renata Glasc","Varus","Syndra","Vex","Lulu","Zoe"]);

/* ── Márgenes de build ────────────────────────────────────────
   who: "meta" = cifra de sitio (26.24) · "tuyo" = tu registro
   mw  = WR meta de esa ruta, para la marca blanca de la barra     */
// Arquetipos 5v5 de composicion completa
export const DASH_OUT_J4 = new Set(["Ahri","Akali","Ambessa","Aurora","Azir","Bel'Veth","Camille","Corki","Diana","Ekko","Elise","Ezreal","Fiora","Fizz","Galio","Gnar","Gragas","Graves","Gwen","Hecarim","Irelia","Jarvan IV","Jax","Jayce","K'Sante","Kai'Sa","Kalista","Kassadin","Katarina","Kayn","Kha'Zix","Kindred","Kled","LeBlanc","Lee Sin","Lissandra","Locke","Lucian","Malphite","Maokai","Master Yi","Naafiri","Nidalee","Nilah","Nocturne","Ornn","Pantheon","Poppy","Pyke","Qiyana","Rakan","Rek'Sai","Renekton","Rengar","Riven","Samira","Sejuani","Shaco","Shen","Shyvana","Skarner","Smolder","Sylas","Talon","Thresh","Tristana","Tryndamere","Urgot","Vayne","Vi","Viego","Vex","Wukong","Yasuo","Yone","Zaahen","Zac","Zed","Zeri"]);
export const IMMOBILE = new Set(["Anivia","Annie","Aphelios","Ashe","Aurelion Sol","Brand","Caitlyn","Cassiopeia","Cho'Gath","Dr. Mundo","Draven","Heimerdinger","Hwei","Jhin","Jinx","Karthus","Kog'Maw","Lux","Malzahar","Mel","Miss Fortune","Mordekaiser","Morgana","Nasus","Neeko","Orianna","Ryze","Senna","Seraphine","Sona","Soraka","Swain","Syndra","Teemo","Twisted Fate","Varus","Veigar","Vel'Koz","Viktor","Xerath","Yorick","Ziggs","Zyra"]);
export const WOMBO = new Set(["Orianna","Miss Fortune","Rumble","Brand","Yasuo","Lux","Anivia","Neeko","Kennen","Galio","Swain","Viktor","Syndra","Vel'Koz","Ziggs","Zyra","Aurelion Sol","Hwei","Diana","Ambessa","Mel","Twisted Fate","Seraphine","Sona","Yone"]);
export const GANK_CC = new Set(["Renekton","Pantheon","Twisted Fate","Lissandra","Annie","Syndra","Leona","Nautilus","Thresh","Ashe","Lux","Morgana","Maokai","Rell","Alistar","Braum","Sejuani","Galio","Malzahar","Neeko","Ryze","Vi","Shen","Camille"]);
export const DIVERS = new Set(["Nocturne","Zed","Talon","Fizz","Akali","Katarina","Rengar","Kha'Zix","Diana","Camille","Vi","Naafiri","Locke","Briar","Hecarim","Master Yi","Ekko","Qiyana","Ambessa","Irelia","Yasuo","Yone","Wukong","Samira","Pyke"]);
export const POKE_RANGED = new Set(["Xerath","Ziggs","Lux","Vel'Koz","Hwei","Jayce","Ezreal","Corki","Anivia","Viktor","Mel","Varus","Caitlyn","Jhin","Nidalee","Ashe","Senna","Karma","Brand","Morgana","Zoe","Syndra"]);
export const ANTI_DASH = new Set(["Poppy","Cassiopeia","Taliyah","Janna","Alistar","Singed"]);
export const SHIELD_BREAK = new Set(["Blitzcrank","Rell"]);
export const SCALERS = new Set(["Kayle","Smolder","Kassadin","Vladimir","Vayne","Kog'Maw","Aurelion Sol","Veigar","Nasus","Jinx","Aphelios","Zeri","Sona","Azir","Viktor","Ryze","Senna","Yunara","Cho'Gath","Gangplank","Yasuo","Yone","Jax","Fiora","Camille","Kindred","Bel'Veth","Master Yi","Karthus","Orianna","Corki","Ezreal","Sivir","Xayah","Tristana","Twitch"]);
export const EARLY_LANERS = new Set(["Renekton","Darius","Pantheon","Draven","Lucian","Kalista","Pyke","LeBlanc","Talon","Jayce","Kled","Ambessa","Olaf","Sett","Tristana","Caitlyn","Karma"]);
export const ANTI_CC_IMM = new Set(["Olaf","Morgana"]);

export const BUILD_MARGINS = {
  "Ivern": [
    {id:"enchanter",lb:"Redemp → Moonstone → Ardent",wr:52.7,mw:52.7,who:"meta",src:"OP.GG 26.24 · 1,869g · ruta #1",col:"#4ade80"},
    {id:"enchanter",lb:"Redemp → Moonstone → Dawncore",wr:51.2,mw:51.2,who:"meta",src:"OP.GG 26.24 · 934g",col:"#4ade80"},
    {id:"enchanter",lb:"Tu Enchanter (últ. 60 días)",wr:66.7,who:"tuyo",src:"16W–8L · tu registro",col:"#4ade80"},
    {id:"ap",lb:"Cosmic → Lich Bane (s/Mejai)",wr:66.7,who:"tuyo",src:"12W–6L · tu registro",col:"#56b4f5"},
    {id:"x",lb:"Malignance → Helia → Moonstone",wr:50.4,mw:50.4,who:"meta",src:"OP.GG 26.24 · 526g · EVITAR (tuyo 32%)",col:"#f2747d"}
  ],
  "Jarvan IV": [
    {id:"bruiser",lb:"BC → Death's Dance → GA",wr:62.3,mw:62.3,who:"meta",src:"OP.GG 26.24 · 17.7k g (tuyo 59.3%)",col:"#4ade80"},
    {id:"bruiser",lb:"Eclipse → BC → DD",wr:56.7,mw:56.7,who:"meta",src:"OP.GG 26.24 · 8.4k g · tuyo 50% → evitar",col:"#f5b942"},
    {id:"leth",lb:"Profane → Voltaic → Edge/LDR",wr:55.1,mw:55.1,who:"meta",src:"OP.GG 26.24 · 7.9k g (tuyo 61.8%)",col:"#56b4f5"},
    {id:"leth",lb:"Tu Lethality",wr:61.8,who:"tuyo",src:"21W–13L · tu registro",col:"#56b4f5"}
  ],
  "Xin Zhao": [
    {id:"ad",lb:"Titanic → BC → Sterak's",wr:62.1,mw:62.1,who:"meta",src:"OP.GG 26.24 · 145g",col:"#4ade80"},
    {id:"ad",lb:"Titanic → BC → Death's Dance",wr:60.2,mw:60.2,who:"meta",src:"OP.GG 26.24 · 5.0k g (tuyo 5W–1L)",col:"#4ade80"},
    {id:"ad",lb:"Tu AD Bruiser",wr:83.3,who:"tuyo",src:"5W–1L · muestra chica",col:"#f5b942"},
    {id:"x",lb:"AP (Statikk → Dusk → Rift)",wr:52.9,mw:52.9,who:"meta",src:"OP.GG 26.24 · tuyo Plata 0W–5L",col:"#f2747d"}
  ],
  "Elise": [
    {id:"ap",lb:"Lich → Shadowflame → Rabadon's",wr:57.0,who:"meta",src:"Mobalytics 26.24 · 8% PR",col:"#4ade80"},
    {id:"ap",lb:"Lich → Shadowflame → Zhonya's",wr:53.0,who:"meta",src:"Mobalytics 26.24 · 12% PR",col:"#56b4f5"},
    {id:"ms",lb:"Lich 1.º (67% PR) vs Stormsurge",wr:51.0,who:"meta",src:"DPM.LOL 26.24 · 35.2k g vs 50.7%",col:"#f5b942"}
  ],
  "Gwen": [
    {id:"tank",lb:"Dusk & Dawn → Riftmaker → Rabadon",wr:56.8,who:"meta",src:"OP.GG 26.24 · anti-tanque",col:"#4ade80"},
    {id:"burst",lb:"Dusk & Dawn → Shadowflame → Rabadon",wr:56.3,who:"meta",src:"OP.GG 26.24 · 21k g",col:"#56b4f5"},
    {id:"sr",lb:"Stormraider's Surge (runa)",wr:52.5,who:"meta",src:"Mobalytics 26.24 · 20.9% PR",col:"#b197fc"},
    {id:"x",lb:"Nashor's → Dusk → Riftmaker",wr:55.8,who:"meta",src:"OP.GG 26.24 · alternativa",col:"#f5b942"}
  ]
};

// Rendimiento por ítem (solo donde hay dato verificado 26.24)
export const META_ITEMS = {
  "Ivern": "Redemption 52.5% · Moonstone 52.8% · Ardent 55.8% · Helia 53.7% · Dawncore 57.8% · Malignance 51.0%",
  "Jarvan IV": "Black Cleaver 57% PR · Death's Dance 62.3% · Guardian Angel 55% · Profane Hydra 51% · Voltaic 61.8% tuyo",
  "Xin Zhao": "Titanic 51.4% · Black Cleaver 53.6% · Death's Dance 58.6% · GA 64.8% · Sundered Sky 48.2%",
  "Elise": "Lich Bane 67% PR · Shadowflame 56.3% · Rabadon's 63% luxury · Sorcs 93% PR",
  "Gwen": "Dusk & Dawn 56.3% · Shadowflame 56.3% · Riftmaker 56.8% anti-tanque · Rabadon's 55.8%"
};

/* ── Matchups auditados (tuyo + OP.GG/Blitz/Mobalytics 26.24) ─ */
export const MU = {
  "Ekko":{"Ivern":[2,"Escudo frena su burst"],"Jarvan IV":[4,"Tu R lo encierra, su R lo salva"],"Xin Zhao":[2,"Duelo parejo, cuidá su W"],"Elise":[2,"Burst antes de su R"],"Gwen":[0,"Parejo, escalan los dos"]},
  "Sylas":{"Ivern":[4,"Tu R no le sirve tanto"],"Jarvan IV":[0,"Te roba la R, ojo"],"Xin Zhao":[-2,"Se cura en el duelo"],"Elise":[2,"Burst + cortacuras"],"Gwen":[2,"True dmg, cortacuras"]},
  "Taliyah":{"Ivern":[0,"Su E castiga tu Q"],"Jarvan IV":[-4,"Su E corta tu E+Q"],"Xin Zhao":[-4,"Su E corta tu entrada"],"Elise":[2,"Cocoon antes de su combo"],"Gwen":[-2,"Te kitea con E"]},
  "Naafiri":{"Ivern":[2,"Q corta su entrada"],"Jarvan IV":[4,"Tu R la encierra"],"Xin Zhao":[2,"Aguantás su burst"],"Elise":[4,"Cocoon a sus perros"],"Gwen":[0,"Parejo, W vs su R"]},
  "Vi":{"Ivern":[2,"Escudo vs su R, Q corta su Q"],"Jarvan IV":[2,"Parejo, peel con E+Q"],"Xin Zhao":[-4,"Su R te lockea"],"Elise":[4,"Cocoon corta su Q"],"Gwen":[2,"W esquiva su R, escalás"]},
  "Rek'Sai":{"Ivern":[-2,"Invade temprano, cuidá a Daisy"],"Jarvan IV":[2,"CC contra su burrow"],"Xin Zhao":[2,"Duelo parejo early"],"Elise":[2,"Burst antes de que escale"],"Gwen":[-4,"Te invade antes de 2 ítems"]},
  "Master Yi":{"Ivern":[20,"Tuyo: 64.7% (17g)"],"Jarvan IV":[-18,"Tuyo: 41.2% (17g) · EVITAR"],"Xin Zhao":[-4,"Meta Plata: Yi 51.6%"],"Elise":[14,"Meta: 55.7% (1.3k g)"],"Gwen":[-6,"Riesgo si escala"]},
  "Nocturne":{"Ivern":[28,"Tuyo: 84.6% (13g) · ↑26.24"],"Jarvan IV":[-4,"Tuyo: 50% (16g)"],"Xin Zhao":[8,"Tuyo: 66.7% (3g)"],"Elise":[2,"Meta: ~49% parejo"],"Gwen":[0,"W frena R"]},
  "Kayn":{"Ivern":[22,"Tuyo: 68.8% (16g)"],"Jarvan IV":[4,"Tuyo: 55% (20g) · meta 51.8%"],"Xin Zhao":[10,"Tuyo: 100% (2g · chica)"],"Elise":[4,"Castigás early"],"Gwen":[2,"Bien vs Rojo"]},
  "Lee Sin":{"Ivern":[10,"Tuyo: 66.7% · meta 57.3%"],"Jarvan IV":[25,"Tuyo: 77.8% · meta 54.3%"],"Xin Zhao":[8,"Tuyo: 100% (3g · chica)"],"Elise":[8,"Meta: 53.3%"],"Gwen":[-6,"Sufre invades"]},
  "Diana":{"Ivern":[4,"Escudo frena burst"],"Jarvan IV":[20,"Tuyo: 69.2% (13g)"],"Xin Zhao":[14,"Tuyo: 80% (5g)"],"Elise":[2,"Burst early"],"Gwen":[4,"Escala duelo"]},
  "Xin Zhao":{"Ivern":[-28,"Tuyo: 23.1% (13g) · EVITAR"],"Jarvan IV":[12,"Mejor respuesta tuya"],"Elise":[4,"Cocoon + kite"],"Gwen":[0,"Parejo late"]},
  "Shaco":{"Ivern":[0,"Meta: ~50% · ↓26.24 (AP)"],"Jarvan IV":[14,"Meta: 51.8–60.4%"],"Xin Zhao":[4,"Meta: 51.6%"],"Elise":[2,"Rappel + burst"],"Gwen":[-4,"Cuidado cajas"]},
  "Warwick":{"Ivern":[6,"Tuyo: 53.8% (13g)"],"Jarvan IV":[4,"Bruiser + cortacuras"],"Xin Zhao":[-14,"OP.GG: 42.4% (hard)"],"Elise":[4,"Burst + kite"],"Gwen":[-12,"Meta: 44.9% (hard)"]},
  "Jarvan IV":{"Ivern":[2,"Meta: 50.5%"],"Xin Zhao":[2,"Meta: 50.8%"],"Elise":[6,"Meta: 51.8% (Rappel)"],"Gwen":[2,"Meta: 50.8%"]},
  "Amumu":{"Ivern":[4,"Daisy + peel"],"Jarvan IV":[2,"Invade early"],"Xin Zhao":[-6,"Meta: 46.1% (tuyo 2W–0L)"],"Elise":[-8,"Meta: 46.6%"],"Gwen":[10,"Derrite %vida"]},
  "Graves":{"Ivern":[-4,"Presiona early"],"Jarvan IV":[4,"Lockdown R"],"Xin Zhao":[6,"Cerrás con E"],"Elise":[2,"AP vs E"],"Gwen":[4,"W frena tiros"]},
  "Viego":{"Ivern":[4,"Corta resets"],"Jarvan IV":[-4,"Meta: 47.8% (3.6k g)"],"Xin Zhao":[-6,"Meta: 46.1%"],"Elise":[6,"Burst early"],"Gwen":[0,"Parejo"]},
  "Briar":{"Ivern":[6,"↓26.24 · Q/Daisy"],"Jarvan IV":[8,"↓26.24 · CC + antiheal"],"Xin Zhao":[6,"Aguantás R"],"Elise":[8,"Cocoon la borra"],"Gwen":[4,"Antiheal"]},
  "Kha'Zix":{"Ivern":[6,"Daisy rompe aislamiento"],"Jarvan IV":[6,"Bruiser + CC"],"Xin Zhao":[6,"Gana duelo"],"Elise":[6,"Arañas rompen"],"Gwen":[-8,"Meta: 46.1%"]},
  "Rammus":{"Ivern":[-12,"Meta: 44.9% (hard)"],"Jarvan IV":[2,"BC baja armadura"],"Xin Zhao":[0,"Neutro"],"Elise":[-12,"Meta: 45.0% (hard)"],"Gwen":[18,"True dmg lo borra"]},
  "Lillia":{"Ivern":[2,"Escudos / peel"],"Jarvan IV":[0,"Winrate.gg: 49.9% (36k g)"],"Xin Zhao":[6,"Presión early"],"Elise":[4,"Early"],"Gwen":[-4,"Te kitea"]},
  "Karthus":{"Ivern":[4,"Redemption anula R"],"Jarvan IV":[8,"Lockdown + dive"],"Xin Zhao":[18,"Meta: 60.9%!"],"Elise":[8,"Meta: 53.2%"],"Gwen":[12,"Meta: 55.0%"]},
  "Evelynn":{"Ivern":[4,"Escudo frena burst"],"Jarvan IV":[6,"CC + dive"],"Xin Zhao":[6,"Invade early"],"Elise":[10,"Meta: 53.7%"],"Gwen":[10,"Meta: 54.5%"]},
  "Fiddlesticks":{"Ivern":[4,"Redemption + peel"],"Jarvan IV":[6,"Cortás W/R"],"Xin Zhao":[8,"Cortás W"],"Elise":[-10,"Meta: 46.0%"],"Gwen":[2,"W frena"]},
  "Zaahen":{"Ivern":[16,"OP.GG 26.24: 58.7% · tu mejor match"],"Jarvan IV":[-18,"OP.GG: 40–43.9% (hard)"],"Xin Zhao":[16,"OP.GG: 57.5% (easy!)"],"Elise":[2,"Cocoon + kite"],"Gwen":[2,"Pelea larga"]},
  "Sion":{"Ivern":[-16,"OP.GG 26.24: 44.8% · tu peor match"],"Jarvan IV":[-10,"Meta: 45.0% (2.7k g)"],"Xin Zhao":[4,"Sustained AD"],"Elise":[-6,"Mucha HP"],"Gwen":[16,"Meta: 54.9%"]},
  "Ambessa":{"Ivern":[14,"Meta: 58.6%"],"Jarvan IV":[-14,"Meta: 36.7% (hard)"],"Xin Zhao":[2,"Parejo"],"Elise":[4,"Early"],"Gwen":[2,"Escala"]},
  "Talon":{"Ivern":[2,"Peel vs burst"],"Jarvan IV":[-14,"Meta: 41.8% (−814g)"],"Xin Zhao":[6,"Aguantás combo"],"Elise":[4,"Early"],"Gwen":[0,"Zhonya"]},
  "Aatrox":{"Ivern":[14,"Meta: 58.3%"],"Jarvan IV":[-12,"Meta: 41.9%"],"Xin Zhao":[-8,"Meta: 45.7%"],"Elise":[2,"Kite + Oblivion"],"Gwen":[4,"Antiheal + W"]},
  "Kindred":{"Ivern":[16,"Meta: 59.9% (best!)"],"Jarvan IV":[-10,"Meta: 43.8%"],"Xin Zhao":[4,"R la saca"],"Elise":[4,"Burst"],"Gwen":[0,"W esquiva AA"]},
  "Volibear":{"Ivern":[-14,"Meta: 43.1% (hard)"],"Jarvan IV":[2,"BC + kite"],"Xin Zhao":[0,"Neutro"],"Elise":[0,"Kite"],"Gwen":[2,"Escala %vida"]},
  "Zyra":{"Ivern":[-12,"Meta: 44.7% (hard) · ↑ S tier"],"Jarvan IV":[4,"Engage"],"Xin Zhao":[6,"E + R"],"Elise":[-10,"Meta: 46.0%"],"Gwen":[0,"W frena"]},
  "Quinn":{"Ivern":[-16,"Blitz 26.24: counter #1 · 42.6%"],"Jarvan IV":[4,"Lockdown R"],"Xin Zhao":[4,"E encima"],"Elise":[6,"Burst"],"Gwen":[-4,"Te kitea"]},
  "Qiyana":{"Ivern":[-8,"Meta: 46.7%"],"Jarvan IV":[8,"Meta: 53.8%"],"Xin Zhao":[6,"Aguantás burst"],"Elise":[4,"Early"],"Gwen":[0,"Zhonya"]},
  "Rengar":{"Ivern":[-4,"Meta: 48.7%"],"Jarvan IV":[6,"Meta: 53.2%"],"Xin Zhao":[12,"Winrate.gg: 55.8% (8.7k)"],"Elise":[4,"Rappel"],"Gwen":[-4,"Burst early"]},
  "Sejuani":{"Ivern":[4,"Peel + sustain"],"Jarvan IV":[14,"Meta: 59.6%"],"Xin Zhao":[4,"Sustained"],"Elise":[-14,"Meta: 43.3% (hard)"],"Gwen":[20,"Meta: 59.4%!"]},
  "Zac":{"Ivern":[4,"Peel"],"Jarvan IV":[14,"Meta: 59.1%"],"Xin Zhao":[4,"Sustain"],"Elise":[-6,"Mucha HP"],"Gwen":[12,"Anti-tanque"]},
  "Skarner":{"Ivern":[2,"Peel"],"Jarvan IV":[2,"BC"],"Xin Zhao":[-10,"Meta: 44.8%"],"Elise":[-6,"Mucha HP"],"Gwen":[-10,"Meta: 46.0%"]},
  "Trundle":{"Ivern":[4,"Kite"],"Jarvan IV":[2,"E+Q escapa"],"Xin Zhao":[-10,"Meta: 45.4%"],"Elise":[4,"Kite"],"Gwen":[0,"Parejo"]},
  "Shyvana":{"Ivern":[18,"Tuyo OP.GG: 75% (12g)"],"Jarvan IV":[0,"Parejo"],"Xin Zhao":[2,"Invade"],"Elise":[-10,"Meta: 46.0%"],"Gwen":[2,"Escala"]},
  "Bel'Veth":{"Ivern":[4,"Q/Daisy"],"Jarvan IV":[-4,"Escala"],"Xin Zhao":[-10,"Winrate.gg: 46.4% (7.4k)"],"Elise":[4,"Early"],"Gwen":[-10,"Meta: 45.1%"]},
  "Nunu & Willump":{"Ivern":[4,"Q corta W"],"Jarvan IV":[8,"Meta: 54.1%"],"Xin Zhao":[4,"Q corta R"],"Elise":[-4,"HP"],"Gwen":[10,"Meta: 54.3%"]},
  "Pantheon":{"Ivern":[2,"Escudo"],"Jarvan IV":[14,"OP.GG: 57.6% (easy!)"],"Xin Zhao":[4,"Duelo"],"Elise":[10,"Meta: 54.5%"],"Gwen":[0,"Escala"]},
  "Nidalee":{"Ivern":[4,"Escudos"],"Jarvan IV":[4,"Winrate.gg: 51.0% (13.7k)"],"Xin Zhao":[6,"E encima"],"Elise":[4,"Cocoon"],"Gwen":[0,"W"]},
  "Hecarim":{"Ivern":[2,"Peel"],"Jarvan IV":[6,"Winrate.gg: 51.8% (24.7k)"],"Xin Zhao":[2,"Parejo"],"Elise":[2,"Early"],"Gwen":[0,"Neutro"]},
  "Udyr":{"Ivern":[4,"Kite"],"Jarvan IV":[4,"Winrate.gg: 51.0% (9.8k)"],"Xin Zhao":[-4,"Duelo duro"],"Elise":[2,"Kite"],"Gwen":[4,"Anti-HP"]},
  "Wukong":{"Ivern":[4,"Escudos"],"Jarvan IV":[0,"↓26.24"],"Xin Zhao":[-8,"Winrate.gg: 47.8% (25k)"],"Elise":[4,"↓26.24"],"Gwen":[0,"Parejo"]},
  "Garen":{"Ivern":[4,"Kite"],"Jarvan IV":[4,"BC"],"Xin Zhao":[14,"Winrate.gg: 58.6% (713g)"],"Elise":[4,"Kite"],"Gwen":[8,"True dmg"]},
  "Jayce":{"Ivern":[12,"Meta: 57.5%"],"Jarvan IV":[10,"Meta: 55.7%"],"Xin Zhao":[10,"Winrate.gg: 55.1% (12k)"],"Elise":[8,"Meta: 53.6%"],"Gwen":[16,"Meta: 58.3%!"]},
  "Zed":{"Ivern":[12,"Meta: 57.2%"],"Jarvan IV":[4,"Bruiser"],"Xin Zhao":[12,"Meta: 56.7%"],"Elise":[6,"Zhonya"],"Gwen":[2,"W/Zhonya"]},
  "Locke":{"Ivern":[2,"Escudo · nuevo en 26.13"],"Jarvan IV":[2,"CC"],"Xin Zhao":[-8,"Blitz: counter difícil de Xin"],"Elise":[18,"Meta: 59.3%!"],"Gwen":[0,"W"]},
  "Cho'Gath":{"Ivern":[2,"Peel"],"Jarvan IV":[-4,"Cierre"],"Xin Zhao":[2,"BC"],"Elise":[-6,"HP"],"Gwen":[16,"Meta: 56.6%"]},
  "Dr. Mundo":{"Ivern":[4,"Peel"],"Jarvan IV":[2,"Antiheal"],"Xin Zhao":[-12,"Winrate.gg: 44.9% (2.7k)"],"Elise":[-6,"HP"],"Gwen":[16,"Meta: 56.1%"]},
  "Elise":{"Ivern":[-4,"Winrate.gg: 48.1% (1.8k)"],"Jarvan IV":[-8,"Meta: Elise 51.8–56.6%"],"Xin Zhao":[-4,"Cocoon + kite te frena"],"Gwen":[-4,"Winrate.gg: 47.9% (1.7k)"]},
  "Gwen":{"Ivern":[14,"Meta: 58.0%"],"Jarvan IV":[0,"Parejo"],"Xin Zhao":[2,"Early"],"Elise":[6,"Winrate.gg: 52.1% (1.7k)"]},
  "Ivern":{"Jarvan IV":[4,"Meta: 51%"],"Xin Zhao":[12,"Inverso tuyo: tu Ivern 23.1% vs Xin (13g)"],"Elise":[4,"Winrate.gg: 51.9%"],"Gwen":[-12,"Meta: Gwen 44.1%"]}
};

/* ── Tu pool ─────────────────────────────────────────────────── */
export const POOL = {
  "Ivern":{name:"Ivern",key:"Ivern",base:64,color:"#4ade80",rgb:"74,222,128",
    badge:"#261 LAS · 58% (273g) · +539 LP · ↑26.24",
    goal:"KP ≥ 55% · ≤ 3.5 muertes · Daisy en torres",
    mini:[["WR","58.9%"],["TF","67.7%"],["LP","+539"],["Meta","51.4%"]],
    spells:"Flash + Smite", pet:"Gustwalker (54% PR)", recall:"@4m Ionian Boots (91.7% PR) → Redemption",
    max:"Q1 → E2 → W3 · máx E › Q › W",
    modes:[["enchanter","Enchanter"],["ap","Híbrido AP"]],
    forbid:"Malignance (meta 50.4% en ruta · tuyo 32% s/Mejai). No comprés Mejai si no stompeás.",
    close:["Lv 6 + 1.er ítem: Daisy a tirar T1/T2 (no vuelvas a lobos por inercia).",
           "Barón al 20:00 gratis con Daisy + escudo + Redemption.",
           "Pegate a tu carry/bruiser aliado en 5v5; cero outplays solo."],
    prof:{kda:"4.2/3.6/13.5",cs:"5.4 / 393",kp:"51.1%",tf:"67.7%",dl:"53.3%",ln:"63→58.2%",
      vs:[["Nocturne","84.6% (13g)","g"],["Shyvana","75% (12g)","g"],["Kayn","68.8% (16g)","g"],
          ["Lee Sin","66.7% (12g)","g"],["Master Yi","64.7% (17g)","g"],["Volibear","43.1% meta","b"],
          ["Sion","44.8% OP.GG","b"],["Quinn","42.6% counter #1","b"],["Xin Zhao","23.1% (13g)","b"]],
      note:"Buff 26.24 (Q 70%→80% AP, on-hit pasivo ↑, escudo E base ↓ desde rango 2). Ama aliados Mundo/Ornn/Zaahen/Diana/Yasuo/Kayle/ADC."}},

  "Jarvan IV":{name:"Jarvan IV",key:"JarvanIV",base:62,color:"#f5b942",rgb:"245,185,66",
    badge:"#1,351 LAS · 56% (228g) · M29 · meta 50.1%",
    goal:"KP ≥ 55% · CS/m ≥ 7.0 · ≤ 4 muertes",
    mini:[["WR","56.3%"],["OP","7.2 (#2.8)"],["Duel","72.9%"],["Meta","50.1%"]],
    spells:"Flash + Smite", pet:"Gustwalker / Mosstomper", recall:"@4m Phage/Dirk + Boots",
    max:"E›Q›W · máx Q › E › W",
    modes:[["bruiser","Bruiser"],["leth","Lethality"]],
    forbid:"Eclipse (8W–8L · 50% · Eclipse+SS: 44.4%).",
    close:["Ya ganás 74% del early: no regales shutdown en dive al min 18.",
           "Guardá E+Q+R para el carry rival alrededor del objetivo.",
           "Sostené ≥ 6.5–7.0 CS/m robando campamentos rivales."],
    prof:{kda:"9.3/4.3/11.7",cs:"7.3 / 477",kp:"58.1%",tf:"62.8%",dl:"72.9%",ln:"74→55.7%",
      vs:[["Lee Sin","77.8% (18g)","g"],["Diana","69.2% (13g)","g"],["Shaco","51.8–60%","g"],
          ["Pantheon","57.6% meta","g"],["Sejuani/Zac","59% meta","g"],["Hecarim","51.8% (25k)","g"],
          ["Master Yi","41.2% (17g)","b"],["Talon","41.8% meta","b"],["Zaahen","40–44% meta","b"]],
      note:"Tu mejor rendimiento total (7.2 OP / #2.8 en 228g). Endless Hunger: 4W–1L (80%)."}},

  "Xin Zhao":{name:"Xin Zhao",key:"XinZhao",base:56,color:"#56b4f5",rgb:"86,180,245",
    badge:"29W–14L · 67% (43g) · meta 52.1%",
    goal:"100% AD Bruiser · ≤ 4.5 muertes · < 27 min",
    mini:[["AD","5W–1L"],["Total","67% (43g)"],["Meta","52.1%"],["AP P1","0W–5L"]],
    spells:"Flash + Smite", pet:"Gustwalker (pro #1)", recall:"@4m Tiamat + Boots",
    max:"E›W›Q · máx W › E › Q",
    modes:[["ad","Conqueror"],["lt","Lethal Tempo"]],
    forbid:"AP Xin en Plata/Oro (0W–5L, 8.8 muertes) · Hail of Blades (48% meta / 33% tuyo).",
    close:["Kill temprana → placas/torre + invadir buff opuesto.",
           "Active de Titanic para resetear AA y meter Q knockup rápido.",
           "Forzá objetivos y Barón al 20 siendo pared frontal."],
    prof:{kda:"8.5/5.4/9.2",cs:"6.8 / 449",kp:"47.5%",tf:"66.3%",dl:"57.8%",ln:"65→67.4%",
      vs:[["Karthus","60.9% meta","g"],["Zaahen","57.5% meta","g"],["Rengar","55.8% (8.7k)","g"],
          ["Jayce","55.1% (12k)","g"],["Wukong","47.8% (25k)","b"],["Bel'Veth","46.4% (7.4k)","b"],
          ["Mundo","44.9% (2.7k)","b"],["Warwick","42.4% meta","b"]],
      note:"Blitz 26.24: Gustwalker → Titanic → Black Cleaver, Conqueror. Ruta core verificada Titanic → Plated → BC."}},

  "Elise":{name:"Elise",key:"Elise",base:43,color:"#fb7185",rgb:"251,113,133",
    badge:"#1,047 LAS · 65.0% (20g) · M5 · meta 51.1%",
    goal:"Solo full AD · Dives lv 3–6 · < 26 min",
    mini:[["WR","65.0%"],["Lane","60→65%"],["Meta","51.1%"],["KP","44%"]],
    spells:"Flash + Smite", pet:"Scorchclaw (74% PR)", recall:"@4m Sheen + Boots/Seal",
    max:"W›Q›E · máx Q › W › E",
    modes:[["ap","Dark Harvest"],["ms","Stormraider"]],
    forbid:"No secundaria Brujería (48% vs 52% Precisión) · Evitar vs 2+ tanques.",
    close:["Dives lv 3–6 en líneas con CC → placas/torre.",
           "Oracle Lens temprano para cazar antes del objetivo.",
           "Convertí cada pick en T2 y Barón al 20."],
    prof:{kda:"8.2/4.8/6.0",cs:"6.5 / 444",kp:"44%",tf:"—",dl:"—",ln:"60→65.0%",
      vs:[["Locke","59.3% meta","g"],["Master Yi","55.7% meta","g"],["Pantheon","54.5% meta","g"],
          ["Evelynn","53.7% meta","g"],["Lee Sin","53.3% meta","g"],["Gwen","52.1% (1.7k)","g"],
          ["Rammus","45.0% meta","b"],["Sejuani","43.3% meta","b"]],
      note:"LoG 26.24: Domination+Precision 52% vs Dom+Sorcery 48%. Sorcs 93% PR. Stormraider's Surge volvió en 26.9 (reemplazó a Phase Rush)."}},

  "Gwen":{name:"Gwen",key:"Gwen",base:41,color:"#b197fc",rgb:"177,151,252",
    badge:"52.9% (70g) · 7.5 CS/m · M11 · meta 51.8%",
    goal:"Full clear → Dusk & Dawn → derretir tanques",
    mini:[["WR","52.9%"],["CS/m","7.5"],["Meta","51.8%"],["DMG","21.5%"]],
    spells:"Ghost + Smite", pet:"Scorchclaw", recall:"@4m Recurve/Sheen + Boots",
    max:"Q›E›Q›W · máx Q › E › W",
    modes:[["burst","Dusk & Dawn"],["tank","Anti-Tanque"],["sr","Stormraider"]],
    forbid:"Pelear sin ventaja antes de completar Dusk and Dawn (3,100g).",
    close:["Full clear hasta 2 ítems y luego derretí al frontline.",
           "Guardá W para esquivar el CC clave en Barón / Alma.",
           "Si tu team pelea sin objetivo, tirá torre en side lane."],
    prof:{kda:"8.7/4.1/6.4",cs:"7.5 / 471",kp:"44%",tf:"—",dl:"—",ln:"65→53.0%",
      vs:[["Sejuani","59.4% meta","g"],["Jayce","58.3% meta","g"],["Cho'Gath","56.6% meta","g"],
          ["Mundo","56.1% meta","g"],["Karthus","55.0% meta","g"],["Sion","54.9% meta","g"],
          ["Evelynn","54.5% meta","g"],["Elise","47.9% (1.7k)","b"],["Warwick","44.9% meta","b"]],
      note:"OP.GG 26.24: Dusk & Dawn → Shadowflame/Riftmaker → Rabadon's. Triple Tonic 53.5%. Dusk & Dawn aplica los on-hit dos veces."}}
};

export const GAP = [["Elise",60,65],["Xin Zhao",65,67.4],["Ivern",63,58.2],["Jarvan IV",74,55.7],["Gwen",65,53],["Vi",69,51.7],["Diana",66,48.9],["Darius",61,41.5],["Warwick",60,40],["Rammus",61,39.5],["Qiyana",68,44.2],["Nocturne",79,51.9],["Lee Sin",58,30.8],["Briar",65,37.5],["Master Yi",72,44.4]];

export const BA = [
  {c:"Ivern",col:"#4ade80",n:"97 SoloQ ≥15m · Mejai 15W–0L = sesgo",r:[["Enchanter (últ. 60d)","16W–8L",66.7,"#4ade80"],["Lich+Cosmic (s/Mejai)","12W–6L",66.7,"#56b4f5"],["Pure Enchanter","28W–16L",63.6,"#4ade80"],["Híbrido (s/Mejai)","9W–7L",56.2,"#f5b942"],["Pure AP","13W–15L",46.4,"#f2747d"],["Malignance (s/Mejai)","8W–17L",32,"#f2747d"]]},
  {c:"Jarvan IV",col:"#f5b942",n:"98 SoloQ · meta 26.24: Bruiser 62.3% vs Leth 55.1%",r:[["Profane + Voltaic","21W–13L",61.8,"#56b4f5"],["Pure Bruiser (BC+SS: 61.5%)","16W–11L",59.3,"#4ade80"],["Heavy Lethality","30W–22L",57.7,"#f5b942"],["Eclipse (s/Leth)","8W–8L",50,"#f2747d"],["Eclipse + SS","4W–5L",44.4,"#f2747d"]]},
  {c:"Xin Zhao",col:"#56b4f5",n:"44 totales · 68.2% inflado por Bronce",r:[["AD Bruiser (todas)","5W–1L",83.3,"#4ade80"],["AP en Bronce (109–112d)","18W–5L",78.3,"#f5b942"],["Conqueror","23W–10L",69.7,"#56b4f5"],["Hail of Blades","1W–2L",33.3,"#f2747d"],["AP en Plata/Oro (≤108d)","0W–5L",0,"#f2747d"]]}
];

export const CEM = [
  ["Qiyana",127,44.1,-15,"Early 68%→44% · cuesta cerrar"],["Briar",47,36.2,-13,"↓26.24 · early 65%→37.5%"],
  ["Lee Sin",30,33.3,-10,"Se apaga en cierres"],["Darius",44,40.9,-8,"↓26.24 · te kitean (M21 engaña)"],
  ["Samira",28,35.7,-8,"2 pentas, trampa de highlights"],["Rammus",43,44.2,-5,"5.1 KDA pero no cierra solo"],
  ["Warwick",24,41.7,-4,"60%→40% (Xin AD cubre)"],["Master Yi",22,40.9,-4,"72%→44.4%"],
  ["Lillia",16,37.5,-4,"Baja sinergia"],["Kha'Zix",10,30,-4,"Turismo JG"],["Hecarim",6,16.7,-4,"1W–5L"],
  ["Viego",6,16.7,-4,"1W–5L"],["Zac",6,16.7,-4,"1W–5L"],["Kayn",5,20,-3,"1W–4L"],
  ["Shaco",4,0,-4,"0W–4L · ↓26.24 · banealo"],["Sylas",4,25,-2,"1W–3L"],["Karthus",20,45,-2,"Sufre cierre"],
  ["Fizz",16,43.8,-2,"Inconsistente"],["Graves",30,46.7,-2,"<50% WR"],["Diana",49,49,-1,"Peor que tu pool"],
  ["Amumu",99,50.5,1,"Estanca vs J4/Ivern"],["Nocturne",57,52.6,3,"↑26.24 pero caída −27%"],["Vi",29,51.7,1,"J4/Xin rinden más"]
];

export const AF = {
  supp:{l:"Support",t:"Autofill Support",p:"Morgana",k:"Morgana",c:"#b197fc",r:"177,151,252",
    b:"55.4% · 56g · M26 · 77 visión",
    rn:"Arcane Comet · Manaflow · Transcendence · Scorch | Cheap Shot · Ultimate Hunter",
    bd:"Zaz'Zak's → Ionian/Sorcs → Liandry's → Zhonya's → Rylai's",
    bk:"Lux (50% · 16g)",av:"Soraka (37.5%), Zyra (28.6%), Xerath (45.5%), Pantheon (33.3%)",
    tp:"Black Shield al carry, visión alta (77) y Q defensiva en Barón."},
  top:{l:"Top",t:"Autofill Top",p:"Mordekaiser",k:"Mordekaiser",c:"#4ade80",r:"74,222,128",
    b:"56.3% · 16g · Mobalytics 88.7k g",
    rn:"Conqueror · Triumph · Legend: Haste · Last Stand | Bone Plating · Revitalize",
    bd:"Rylai's → Plated Steelcaps → Riftmaker → Liandry's → Spirit Visage",
    bk:"Gwen Top (Dusk & Dawn → Shadowflame)",av:"Darius (↓26.24 · 40.9%) o improvisar",
    tp:"Farm hasta Rylai's/Riftmaker y R al jungla rival en objetivos."},
  adc:{l:"ADC",t:"Autofill ADC",p:"Jhin",k:"Jhin",c:"#f5b942",r:"245,185,66",
    b:"57.1% · 14g · OP.GG 63.6%",
    rn:"Fleet / Dark Harvest · Presence · Bloodline · Coup | Boots · Biscuit",
    bd:"The Collector / Youmuu's → Swiftness → Infinity Edge → Rapid Firecannon",
    bk:"Aphelios (57.1%) / Smolder (66.7%)",av:"Samira (35.7% · 28g), Jinx (33.3%)",
    tp:"Jugá atrás y seguí el CC con W/R. Cero ego fights."},
  mid:{l:"Mid",t:"Autofill Mid",p:"Lux",k:"Lux",c:"#56b4f5",r:"86,180,245",
    b:"Pick seguro · 50% (o swap JG/Supp)",
    rn:"Arcane Comet · Manaflow · Transcendence · Scorch | Cheap Shot · Ultimate Hunter",
    bd:"Luden's / Malignance → Sorcerer's → Shadowflame → Stormsurge → Rabadon's",
    bk:"Morgana (55.4%) / Malzahar / Lissandra",av:"Qiyana (44.1% · 127g)",
    tp:"Limpiá oleadas seguro, rotá a objetivos y no regales ventaja."}
};

export const FIXES = [
  ["Parche unificado","Todo el tablero dice <b>26.24</b> (el parche vivo desde el 09/12/2026). Se separó el número de Data Dragon (16.24.x) del número de parche: ya no se mezclan '16.24' y '26.24' como si fueran cosas distintas."],
  ["Meta de tu pool con una sola fuente","Los WR de meta salen todos de <b>lolvalue · Emerald+ · 26.24</b>: Ivern 51.4%, J4 50.1%, Xin 52.1%, Elise 51.1%, Gwen 51.8%. Antes había cinco sitios distintos compitiendo por la misma cifra."],
  ["Ivern: keystone por defecto corregido","El default era <b>Summon Aery (74% PR · 51.6%)</b>, no Glacial. Glacial Augment queda como situacional vs equipo con mucho CC/AP (53.8% en 80g). Shards confirmados: AH 84% · MS 97% · vida 87%."],
  ["Ivern: ruta core real","<b>Redemption → Moonstone → Ardent Censer</b> (52.7% · 1,869g) es la ruta #1; Dawncore es el 4.º ítem más comprado (59.8% · 57.8% WR). Malignance cae a 50.4%: sigue prohibido."],
  ["Números de build auditados","Cada fila dice de dónde sale: <b>meta</b> (sitio, 26.24) o <b>tuyo</b> (tu registro). La barra lleva una marca blanca con el WR meta para comparar contra el tuyo de un vistazo."],
  ["Matchups sin dato, en vez de inventados","Si el jungla rival no está auditado, el panel dice <b>'sin dato auditado · neutro'</b> en vez de callarse o inventar un número. Sion (44.8%) y Zaahen (58.7%) se ajustaron con tus datos de OP.GG; Locke vs Xin se corrigió a 'counter difícil' según Blitz."],
  ["Junglas del parche","<b>Sion</b> entra a JG_ONLY (era picks rápido de rival pero no lo tratábamos como jungla) y Sylas a MAIN_JG: los dos son S tier en 26.24."],
  ["Verificado, no asumido","Se confirmó que <b>Stormraider's Surge</b> existe (volvió en 26.9 reemplazando a Phase Rush), que <b>Dusk and Dawn / Endless Hunger / Bastionbreaker</b> son ítems de 2026, y que los buffs/nerfs del parche coinciden con tus listas ↑/↓."],
  ["Consistencia visual","Una sola escala tipográfica (Barlow Condensed + IBM Plex Sans/Mono), todos los números en mono tabular, chips con un solo color por estado y foco visible en cada control."]
];

export const DEMOS = [
  {a:["Rumble","Orianna","Miss Fortune","Leona"],e:["Mordekaiser","Viego","Syndra","Jinx","Lux"],b:[]},
  {a:["Garen","Ahri","Jinx","Thresh"],e:["Ambessa","Viego","Fizz","Ezreal","Blitzcrank"],b:[]},
  {a:["Riven","Yasuo","Jhin","Pyke"],e:["Malphite","Viego","Galio","Caitlyn","Braum"],b:[]},
  {a:["Kayle","Orianna","Jinx","Braum"],e:["Camille","Viego","Akali","Samira","Rengar"],b:[]},
  {a:["Teemo","Yasuo","Kai'Sa","Lulu"],e:["Aatrox","Warwick","Orianna","Jhin","Leona"],b:["Ivern"]}
];

export const DEF_TRACK = {"Ivern":[0,0],"Jarvan IV":[0,0],"Xin Zhao":[0,0],"Elise":[0,0],"Gwen":[0,0]};

export const SPELL_KEYS = { "Flash":"SummonerFlash", "Smite":"SummonerSmite", "Ghost":"SummonerHaste" };
export const ITEM_FALLBACK_IDS = {
  "Dusk and Dawn":2510, "Endless Hunger":2517, "Bastionbreaker":2520, "Diadem of Songs":2530,
  "Kaenic Rookern":2504, "Kaenic":2504, "Shurelya's":2065, "Sorcerer's Shoes":3020,
  "Guardian Angel":3026, "GA":3026, "Lord Dominik's":3036, "Plated Steelcaps":3047, "Tabi":3047,
  "Sterak's Gage":3053, "Spirit Visage":3065, "Visage":3065, "Black Cleaver":3071, "BC":3071,
  "Thornmail":3075, "Rabadon's Deathcap":3089, "Rabadon":3089, "Lich Bane":3100,
  "Banshee's Veil":3102, "Banshee's":3102, "Redemption":3107, "Redemp":3107,
  "Frozen Heart":3110, "Mercury's Treads":3111, "Mercs":3111, "Nashor's Tooth":3115,
  "Void Staff":3135, "Randuin's Omen":3143, "Maw of Malmortius":3156, "Maw":3156,
  "Zhonya's Hourglass":3157, "Zhonya's":3157, "Ionian Boots":3158, "Morellonomicon":3165,
  "Locket":3190, "Mikael's Blessing":3222, "Ardent Censer":3504, "Titanic Hydra":3748,
  "Titanic":3748, "Edge of Night":3814, "Oblivion Orb":3916, "Cosmic Drive":4629,
  "Riftmaker":4633, "Shadowflame":4645, "Stormsurge":4646, "Death's Dance":6333, "DD":6333,
  "Chempunk Chainsword":6609, "Chempunk":6609, "Sundered Sky":6610,
  "Staff of Flowing Water":6616, "Moonstone Renewer":6617, "Moonstone":6617,
  "Echoes of Helia":6620, "Helia":6620, "Dawncore":6621, "Liandry's":6653,
  "Serpent's Fang":6695, "Profane Hydra":6698, "Voltaic Cyclosword":6699,
  "Tiamat":3077, "Phage":3044, "Dirk":3134, "Sheen":3057, "Recurve":1043, "Seal":1082,
  "Gustwalker":1102, "Scorchclaw":1101, "Mosstomper":1103, "Axiom":6696, "Rylai's":3116,
  "Collector":6676, "Infinity Edge":3031, "Swiftness":3009, "Luden's":6655
};
export const RUNE_FALLBACK_PATHS = {
  "Summon Aery":"perk-images/Styles/Sorcery/SummonAery/SummonAery.png",
  "Arcane Comet":"perk-images/Styles/Sorcery/ArcaneComet/ArcaneComet.png",
  "Stormraider's Surge":"perk-images/Styles/Sorcery/PhaseRush/StormraidersSurgeRuneIcon2.png",
  "Nimbus Cloak":"perk-images/Styles/Sorcery/NimbusCloak/6361.png",
  "Transcendence":"perk-images/Styles/Sorcery/Transcendence/Transcendence.png",
  "Celerity":"perk-images/Styles/Sorcery/Celerity/CelerityTemp.png",
  "Waterwalking":"perk-images/Styles/Sorcery/Waterwalking/Waterwalking.png",
  "Gathering Storm":"perk-images/Styles/Sorcery/GatheringStorm/GatheringStorm.png",
  "Conqueror":"perk-images/Styles/Precision/Conqueror/Conqueror.png",
  "Lethal Tempo":"perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png",
  "Fleet Footwork":"perk-images/Styles/Precision/FleetFootwork/FleetFootwork.png",
  "Triumph":"perk-images/Styles/Precision/Triumph.png",
  "Legend: Alacrity":"perk-images/Styles/Precision/LegendAlacrity/LegendAlacrity.png",
  "Legend: Haste":"perk-images/Styles/Precision/LegendHaste/LegendHaste.png",
  "Coup de Grace":"perk-images/Styles/Precision/CoupDeGrace/CoupDeGrace.png",
  "Cut Down":"perk-images/Styles/Precision/CutDown/CutDown.png",
  "Last Stand":"perk-images/Styles/Sorcery/LastStand/LastStand.png",
  "Electrocute":"perk-images/Styles/Domination/Electrocute/Electrocute.png",
  "Dark Harvest":"perk-images/Styles/Domination/DarkHarvest/DarkHarvest.png",
  "Sudden Impact":"perk-images/Styles/Domination/SuddenImpact/SuddenImpact.png",
  "Sixth Sense":"perk-images/Styles/Domination/SixthSense/SixthSense.png",
  "Treasure Hunter":"perk-images/Styles/Domination/TreasureHunter/TreasureHunter.png",
  "Glacial Augment":"perk-images/Styles/Inspiration/GlacialAugment/GlacialAugment.png",
  "Magical Footwear":"perk-images/Styles/Inspiration/MagicalFootwear/MagicalFootwear.png",
  "Cash Back":"perk-images/Styles/Inspiration/CashBack/CashBack2.png",
  "Triple Tonic":"perk-images/Styles/Inspiration/TripleTonic/TripleTonic.png",
  "Cosmic Insight":"perk-images/Styles/Inspiration/CosmicInsight/CosmicInsight.png",
  "Approach Velocity":"perk-images/Styles/Inspiration/ApproachVelocity/ApproachVelocity.png",
  "Font of Life":"perk-images/Styles/Resolve/FontOfLife/FontOfLife.png",
  "Revitalize":"perk-images/Styles/Resolve/Revitalize/Revitalize.png",
  "Conditioning":"perk-images/Styles/Resolve/Conditioning/Conditioning.png",
  "Overgrowth":"perk-images/Styles/Resolve/Overgrowth/Overgrowth.png",
  "Bone Plating":"perk-images/Styles/Resolve/BonePlating/BonePlating.png"
};


/* ── Countertips: qué hacer vs matchup malo (MU < -10) ───────── */
export const COUNTERTIP = {
  "Ivern|Xin Zhao": "vs Xin (23.1% tuyo): jugá atrás con Q/E/Daisy y evitá invades (no compres Bramble).",
  "Ivern|Sion": "vs Sion (44.8%): ayudá a tu top y evitá pelearlo solo en el río.",
  "Ivern|Quinn": "vs Quinn (42.6%): es AD — cuidá flancos, Locket o Zhonya's antes que Banshee's.",
  "Ivern|Volibear": "vs Volibear (43.1%): kiteá con Q/E y no pelees melee en Early.",
  "Ivern|Zyra": "vs Zyra (44.7%): Oracle temprano + Banshee's/Mikael's si te atrapa con E.",
  "Ivern|Rammus": "vs Rammus (44.9%): no lo focusees; escudá a tu carry AP/bruiser y jugá Redemption.",
  "Jarvan IV|Zaahen": "vs Zaahen (40–44%): evitá 1v1 lv 3; jugá por ganks y esperá Black Cleaver + DD.",
  "Jarvan IV|Master Yi": "vs Master Yi (41.2%): no compres QSS (no tiene CC) ni Randuin's (va on-hit). Plated + Frozen Heart/DD + burst con R.",
  "Jarvan IV|Ambessa": "vs Ambessa (36.7%): Plated + Death's Dance + Executioner's, evitá pelear aislado.",
  "Jarvan IV|Talon": "vs Talon (41.8%): no compres QSS (sin CC). Plated Steelcaps + Death's Dance + Guardian Angel.",
  "Jarvan IV|Aatrox": "vs Aatrox (41.9%): Executioner's → Chempunk (no Oblivion, sos AD) + Plated.",
  "Jarvan IV|Kindred": "vs Kindred (43.8%): sacala de su R con tu combo o esperá que expire; no regales marcas.",
  "Xin Zhao|Warwick": "vs Warwick (42.4%): Executioner's/Bramble temprano y no pelees solo debajo del 50% HP.",
  "Xin Zhao|Dr. Mundo": "vs Mundo (44.9%): Black Cleaver 1.º + Chempunk para cortar su R.",
  "Xin Zhao|Trundle": "vs Trundle (45.4%): nunca 1v1 cuando tenga R; forzale 2v2 o jugá por líneas.",
  "Xin Zhao|Skarner": "vs Skarner (44.8%): QSS/Mercs sirve contra su R si te enfoca en pelea de Barón.",
  "Xin Zhao|Ivern": "vs Ivern (44.1%): invadí su buff opuesto temprano y castigalo antes del nv 6.",
  "Xin Zhao|Bel'Veth": "vs Bel'Veth (46.4%): Mercs + presión temprana, no le regales Heraldos.",
  "Elise|Sejuani": "vs Sejuani (43.3%): Void Staff 3.º/4.º si stackea MR y evitá peleas largas.",
  "Elise|Zyra": "vs Zyra (46.0%): Banshee's situacional y borrala antes de que tire plantas.",
  "Elise|Shyvana": "vs Shyvana (46.0%): gankeá fuerte min 3–12 antes de que arme 2 ítems.",
  "Elise|Fiddlesticks": "vs Fiddle (46.0%): Oracle Lens + Banshee's y cancelá su W con Cocoon.",
  "Gwen|Warwick": "vs Warwick (44.9%): Oblivion Orb temprano (no Bramble) y kiteá con W + Ghost.",
  "Gwen|Bel'Veth": "vs Bel'Veth (45.1%): farmeá hasta Dusk & Dawn y evitá pelear sin W.",
  "Gwen|Skarner": "vs Skarner (46.0%): respetá su R cerca de torres; derretilo con Riftmaker + Void.",
  "Gwen|Kha'Zix": "vs Kha'Zix (46.1%): no camines aislado en jungla antes de Dusk & Dawn."
};


/* ── Cuentas verificadas (OP.GG · LAS · 2026) ──────────────── */
export const ACCOUNTS = [
  {
    name: "TOVIONICA#OKAMI",
    role: "main",
    rank: "Silver I",
    record: "747W–723L",
    wr: "51%",
    kda: "7.2/4.8/10.1",
    kp: "49%",
    top: [["Ivern","58%","273g"],["Jarvan IV","56%","228g"],["Xin Zhao","67%","43g"]],
    color: "#4ade80"
  },
  {
    name: "GODVERN#TREE",
    role: "alt",
    rank: "Bronze II",
    record: "46W–58L",
    wr: "44%",
    kda: "6.1/4.8/10.8",
    kp: "49%",
    top: [["Ivern","60%","35g"],["Jarvan IV","58%","12g"],["Qiyana","50%","8g"]],
    color: "#f5b942"
  },
  {
    name: "SC4R T1SSU3#00000",
    role: "alt",
    rank: "Bronze",
    record: "152W–155L",
    wr: "50%",
    kda: "5.3/5.5/11.1",
    kp: "46%",
    top: [["Ivern","52%","96g"],["Xin Zhao","60%","10g"],["Qiyana","50%","10g"]],
    color: "#56b4f5"
  }
];
