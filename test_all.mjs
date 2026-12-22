import { CMAP, META_TIER, MU, POOL } from './src/coach/data.js';
import { buildPlan } from './src/coach/build.js';
import { compKnowledge, knowledgeAdjust, banAdjust } from './src/coach/knowledge.js';
let fail = 0; const ok = (c,m) => { console.log((c?'OK  ':'FAIL')+' '+m); if(!c) fail++; };
// datos
ok(META_TIER.every(x => CMAP[x[0]] && !isNaN(parseFloat(x[1]))), 'META_TIER nombres y WR parseable');
ok(Object.keys(MU).every(n => CMAP[n]), 'MU claves son campeones');
ok(Object.values(MU).every(o => Object.keys(o).every(n => POOL[n])), 'MU valores son del pool');
// builds sin duplicados en escenarios
const base = { ej:null,eAD:2,eAP:2,eTk:0,eSq:2,eCC:1,eHl:[],eCr:[],eSh:[],eBAP:[],eBAD:[],eMk:[],aAA:[],aAP:1,aKr:[],aScale:[],aSlows:0,hTk:false,hCC:false,eDive:0,ePoke:0,eShieldBreak:0,eMorde:false,eEarlyBoots:false };
const scen = [base,
 {...base,eTk:3,hTk:true,eSq:0,eAD:4},
 {...base,eAP:4,eBAP:['Fizz','Akali'],eHl:['Soraka','Yuumi'],eMk:['Ashe','Morgana'],eSh:['Lulu','Karma'],eCr:['Jinx','Yasuo'],eDive:3,eCC:3,hCC:true},
 {...base,aAA:['Jinx','Ashe'],aScale:['Jinx','Kayle'],eMorde:true}];
for (const [name,p] of Object.entries(POOL)) for (const [mode] of p.modes) scen.forEach((ctx,i)=>{
  const items = buildPlan(name,mode,ctx).items.map(x=>x.nm);
  const flat = items.flatMap(x=>x.split(' / ').map(y=>y.trim()));
  ok(new Set(flat).size===flat.length, `build ${name}/${mode} esc${i} sin duplicados: ${items.join(' > ')}`);
});
// knowledge
const C=n=>CMAP[n];
let k=compKnowledge(['Rumble','Orianna','Miss Fortune','Leona'].map(C),['Fiora','Viego','Syndra','Jinx','Lulu'].map(C));
ok(k.archetypes.includes('protect')&&k.archetypes.includes('split'),'protect+split detectado');
k=compKnowledge(['Shen','Galio','Karma','Varus'].map(C),['Jayce','Nidalee','Zoe','Ezreal','Karma'].map(C));
ok(!k.archetypes.includes('protect'),'poke no es protect');
ok(banAdjust('Nocturne',['Rumble','Orianna','Miss Fortune','Leona'].map(C)).sc>=12,'ban Nocturne protege carry');
console.log(fail?`\n${fail} FALLOS`:'\nTODO OK');
