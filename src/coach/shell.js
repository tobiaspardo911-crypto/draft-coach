export const SHELL = `
<div class="wrap">
  <header class="top">
    <div class="brand">
      <div class="mark" aria-hidden="true">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L20 6.5v11L12 22l-8-4.5v-11z"/><circle cx="12" cy="12" r="2.8"/></svg>
      </div>
      <div>
        <h1>Draft Coach · <span>TOVIONICA#OKAMI</span></h1>
        <div class="subline">LAS · Plata 1 · 30 LP · jungla main · autoaprendizaje de tu registro</div>
      </div>
    </div>
    <div class="pills">
      <span class="pill ok">PATCH 26.24</span>
      <span class="pill">09/12/2026 → 27.1 el 06/01</span>
      <span class="pill warn">6 fuentes + tu LoG</span>
    </div>
    <nav class="nav" aria-label="Secciones">
      <button class="nb active" id="nav-draft" data-view="draft">Draft</button>
      <button class="nb" id="nav-data" data-view="data">Mi Data</button>
      <button class="nb" id="nav-autofill" data-view="autofill">Autofill</button>
      <button class="nb" id="nav-tracker" data-view="tracker">Registro 30g</button>
    </nav>
  </header>

  <main id="view-draft">
    <div class="stepper">
      <div class="steps">
        <button class="st active" id="st-a" data-mode="ally"><span class="stn">1</span>Aliados <span class="cnt" id="stAN">0/4</span></button>
        <span class="steparrow">›</span>
        <button class="st" id="st-e" data-mode="enemy"><span class="stn">2</span>Rivales <span class="cnt" id="stEN">0/5</span></button>
        <span class="steparrow">›</span>
        <div class="st" id="st-p"><span class="stn">3</span><span id="stPL">Pick + Build + Runas</span></div>
      </div>
      <div class="rowbtns">
        <button class="btn demo" id="demoBtn">⚡ Demo</button>
        <button class="btn" id="resetBtn">Limpiar</button>
      </div>
    </div>

    <div class="grid">
      <div>
        <section class="card">
          <div class="lbl"><span>Buscá o hacé clic · 100% determinista</span><span class="free" id="mInd" style="color:#7cc9fa">Agregando aliado</span></div>
          <div class="mbar">
            <button class="mb ally active" id="m-ally" data-mode="ally">+ Aliado (4)</button>
            <button class="mb enemy" id="m-enemy" data-mode="enemy">+ Rival (5)</button>
          </div>
          <div class="sw">
            <input id="sInp" class="inp" type="text" autocomplete="off" aria-label="Buscar campeón"
              placeholder="2 letras + Enter (j4, yi, lee, zaa, sion, lulu, shaco, locke)…" />
            <button id="sClr" class="sclr" title="Limpiar búsqueda" aria-label="Limpiar">×</button>
          </div>
          <div class="hint">
            <span><span class="kbd">/</span> buscar</span>
            <span><span class="kbd">Enter</span> agregar 1.º</span>
            <span><span class="kbd">Tab</span> Aliado / Rival</span>
            <span><span class="kbd">Esc</span> limpiar</span>
          </div>
          <div class="qbar" id="qJg"></div>
          <div class="res" id="sRes"></div>
          <div class="leg">
            <span>Guía:</span>
            <span class="t ad">AD</span><span class="t ap">AP</span><span class="t tn">Tanque</span><span class="t fr">Front</span>
            <span class="t cc">CC</span><span class="t pl">Peel</span><span class="t en">Ench</span><span class="t">Blandito</span>
            <span class="t jg">JG</span><span class="t up">↑26.24</span><span class="t dn">↓26.24</span><span class="t nw">Nuevo</span>
          </div>
        </section>

        <section class="card">
          <div class="teams">
            <div class="tb ally">
              <div class="lbl" style="margin-bottom:4px"><span style="color:#7cc9fa">Tu equipo</span><span class="free num" id="aCnt">0/4</span></div>
              <div id="aSlots"></div>
              <div class="bmeta"><span id="adL">AD 0</span><span id="apL">AP 0</span></div>
              <div class="bar"><div class="b-ad" id="adS" style="width:0%"></div><div class="b-ap" id="apS" style="width:0%"></div></div>
              <div class="diag" id="aDiag"></div>
            </div>
            <div class="tb enemy">
              <div class="lbl" style="margin-bottom:4px"><span style="color:#f79aa1">Equipo rival</span><span class="free num" id="eCnt">0/5</span></div>
              <div id="eSlots"></div>
              <div class="diag" id="eDiag"></div>
              <div class="diag" id="jgSw" style="margin-top:6px"></div>
            </div>
          </div>
          <div class="radar" id="compRadar"></div>
        </section>

        <section class="card">
          <div class="lbl"><span>¿Te banearon uno de tu pool? (tocá para sacarlo)</span><span class="free" style="color:var(--am)">Ban: Shaco · Xin (si Ivern) · Yi / Zaahen (si J4)</span></div>
          <div class="bchips" id="banChips"></div>
        </section>

        <section class="card flush">
          <div class="lbl"><span>Ranking en este draft</span><span class="free">Clic en la fila para ver runas y build</span></div>
          <div id="ranking"></div>
        </section>
      </div>

      <div class="rcol">
        <div id="wCard" class="card hero flush"></div>
      </div>
    </div>

    <section class="card" style="margin-top:14px;margin-bottom:0">
      <div class="lbl" style="margin-bottom:8px">
        <span>Quick Tracker</span>
        <span class="free" id="mSum"></span>
      </div>
      <div class="tgrid" id="mTGrid"></div>
      <div class="rowbtns" style="margin-top:11px;justify-content:flex-end">
        <button class="btn" id="openTracker">Abrir Registro &amp; Autoaprendizaje ›</button>
      </div>
    </section>
  </main>

  <main id="view-data" class="hidden">
    <section class="card">
      <div class="lbl"><span>Patch 26.24 · qué cambió en tu juego</span><span class="free">Riot · 09/12/2026 · fin de temporada 06/01/2027</span></div>
      <div class="d2" style="margin-bottom:0">
        <div>
          <div class="sttl green" style="margin-bottom:6px">BUFFS</div>
          <div id="buffList"></div>
        </div>
        <div>
          <div class="sttl" style="color:var(--rd);margin-bottom:6px">NERFS</div>
          <div id="nerfList"></div>
        </div>
      </div>
      <div class="sbox" style="margin-top:11px">
        <div class="sttl blue">Meta de jungla 26.24 · Emerald+ (u.gg / lolvalue / ggez)</div>
        <div id="metaTier" style="margin-top:6px"></div>
      </div>
    </section>

    <div class="kpis" id="kpiGrid"></div>

    <div class="d2">
      <section class="card" style="margin-bottom:0">
        <div class="lbl"><span>Early (Lane WR) vs Final (Game WR)</span><span class="free"><span style="color:#56b4f5">●</span> Lane &nbsp; <span style="color:#4ade80">●</span> Final</span></div>
        <div class="sub" style="margin-bottom:8px">Promedio de tus 5: <b>64% early → 51% final (−13%)</b>. Ivern, Xin y Elise sostienen el cierre; J4 y Gwen se apagan.</div>
        <div id="gapChart"></div>
      </section>
      <section class="card" style="margin-bottom:0">
        <div class="lbl"><span>Auditoría de tus disyuntivas de build</span></div>
        <div id="buildAudit"></div>
      </section>
    </div>

    <section class="card">
      <div class="lbl"><span>Fichas de tu Pool · tus datos + meta 26.24</span></div>
      <div class="pgrid" id="profGrid"></div>
    </section>

    <section class="card">
      <div class="lbl"><span>Repaso · correcciones aplicadas en esta versión</span><span class="free">verificado contra parche vivo</span></div>
      <ol class="cl" id="fixList"></ol>
    </section>

    <section class="card flush">
      <div class="lbl"><span>Cementerio de LP · prohibidos en SoloQ</span><input id="cemS" class="inp" style="width:200px;padding:6px 10px;font-size:12px" placeholder="Filtrar…" aria-label="Filtrar cementerio" /></div>
      <div class="sub" style="margin-bottom:9px">Otros <b>79 campeones</b>: <b>−99 netas (44.9% WR)</b> en 965g. Los 8 junglas de turismo: <b>11W–37L (22.9%)</b>.</div>
      <div class="tblwrap">
        <table class="ct">
          <thead><tr><th>Campeón</th><th>Part.</th><th>WR</th><th>Neto</th><th>Motivo</th></tr></thead>
          <tbody id="cemBody"></tbody>
        </table>
      </div>
    </section>

    <div class="fn">
      Fuentes <b>26.24</b>: OP.GG · Blitz.gg · Mobalytics · DPM.LOL · Winrate.gg · lolvalue + tu LoG/OP.GG.<br />
      WR de meta leídos en <b>Emerald+ (jungla)</b> el 20/12/2026 · rutas y runas de OP.GG/Blitz. Tus números son tuyos y mandan sobre la media.
    </div>
  </main>

  <main id="view-autofill" class="afw hidden">
    <div id="afPills" class="rowbtns" style="justify-content:center;margin-bottom:13px"></div>
    <div id="afCard"></div>
  </main>

  <main id="view-tracker" class="hidden">
    <div class="kpis" id="logKpis"></div>
    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px">
        <div>
          <div class="lbl" style="margin-bottom:4px">Desafío 30 partidas Solo/Duo</div>
          <div id="fSum" style="display:flex;gap:7px;flex-wrap:wrap"></div>
        </div>
        <div class="rowbtns">
          <button class="btn demo" id="copyBtn">📋 Copiar resumen p/ IA</button>
          <button class="btn" id="expBtn">Exportar JSON</button>
          <button class="btn" id="impBtn">Importar JSON</button>
          <input id="impFile" type="file" accept=".json" class="hidden" />
          <button class="btn" id="rstBtn">Reiniciar contador</button>
        </div>
      </div>
      <div class="pt"><div class="pf" id="pFill" style="width:0%"></div></div>
      <div class="tgrid" id="fTGrid"></div>
    </section>

    <div class="d2">
      <section class="card" style="margin-bottom:0">
        <div class="lbl"><span>Registrar partida (autoaprendizaje)</span><button class="btn demo sm" id="prefillBtn">⚡ Cargar draft actual</button></div>
        <div class="lf">
          <select id="lCh" class="inp" aria-label="Campeón"><option>Ivern</option><option>Jarvan IV</option><option>Xin Zhao</option><option>Elise</option><option>Gwen</option></select>
          <select id="lRs" class="inp" aria-label="Resultado"><option value="W">Victoria</option><option value="L">Derrota</option></select>
          <select id="lBd" class="inp" aria-label="Build"></select>
          <input id="lRv" class="inp" placeholder="Rival JG (ej: Shaco)" aria-label="Rival jungla" />
          <input id="lDt" class="inp" type="number" min="0" max="30" placeholder="Muertes" aria-label="Muertes" />
          <input id="lCs" class="inp" type="number" step="0.1" min="0" max="15" placeholder="CS/m" aria-label="CS por minuto" />
          <input id="lKp" class="inp" type="number" min="0" max="100" placeholder="KP %" aria-label="Participación" />
          <input id="lDr" class="inp" type="number" min="5" max="90" placeholder="Minutos" aria-label="Duración" />
        </div>
        <div style="display:flex;gap:7px;margin-top:7px">
          <input id="lNt" class="inp" placeholder="Nota rápida (ej: reset tarde pre-Barón, dive en mid…)" aria-label="Nota" />
          <button class="btn ok" id="addLogBtn" style="white-space:nowrap">+ Registrar</button>
        </div>
        <div class="sub" style="margin-top:7px">Al llegar a <b>≥ 3 partidas</b> vs un mismo JG rival, el Draft suma ese WR real a tus puntajes.</div>
      </section>
      <section class="card" style="margin-bottom:0">
        <div class="lbl"><span>Rendimiento en vivo por Build registrada</span></div>
        <div id="liveBuildStats"></div>
      </section>
    </div>

    <section class="card flush">
      <div class="lbl"><span>Historial registrado</span><span id="logMsg" class="free" style="color:var(--gr)"></span></div>
      <div class="ll" id="lList"></div>
    </section>
  </main>
</div>
`;
