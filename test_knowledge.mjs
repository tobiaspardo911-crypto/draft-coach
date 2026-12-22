import { CMAP } from './src/coach/data.js';
import { compKnowledge, knowledgeAdjust } from './src/coach/knowledge.js';
const T = (nombre, aliados, rivales, pick, esperado) => {
  const k = compKnowledge(aliados.map(n=>CMAP[n]), rivales.map(n=>CMAP[n]));
  const adj = knowledgeAdjust(pick, k);
  const total = adj.reduce((a,x)=>a+x[0],0);
  const ok = esperado === 'sube' ? total > 0 : total < 0;
  console.log((ok?'OK  ':'FALLO ') + nombre + ' | ' + pick + ' ' + (total>=0?'+':'') + total + ' | ' + adj.map(x=>x[1]).join('; '));
};
T('Sin carry', ['Shen','Galio','Karma','Varus'], ['Wukong','Sion','Ekko','Vayne','Senna'], 'Ivern', 'baja');
T('Sin carry', ['Shen','Galio','Karma','Varus'], ['Wukong','Sion','Ekko','Vayne','Senna'], 'Xin Zhao', 'sube');
T('Con Jinx', ['Shen','Galio','Karma','Jinx'], ['Wukong','Sion','Ekko','Vayne','Senna'], 'Ivern', 'sube');
T('Protect+split rival', ['Shen','Galio','Karma','Jinx'], ['Fiora','Ahri','Jinx','Lulu','Lee Sin'], 'Gwen', 'sube');
T('Protect+split rival', ['Shen','Galio','Karma','Jinx'], ['Fiora','Ahri','Jinx','Lulu','Lee Sin'], 'Elise', 'baja');
T('Protect+split rival', ['Shen','Galio','Karma','Jinx'], ['Fiora','Ahri','Jinx','Lulu','Lee Sin'], 'Jarvan IV', 'sube');
T('Rival escala', ['Shen','Galio','Karma','Varus'], ['Kayle','Ahri','Jinx','Leona','Lee Sin'], 'Elise', 'sube');
T('Nosotros escalamos', ['Kayle','Galio','Karma','Jinx'], ['Renekton','Ahri','Varus','Leona','Lee Sin'], 'Elise', 'baja');
