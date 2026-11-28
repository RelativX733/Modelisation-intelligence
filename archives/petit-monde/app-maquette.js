  /* ==========================================================================
     SCÈNE 4 — LA MAQUETTE : les règles du réseau, en marche
     (fragment inséré dans app.js à l'assemblage ; utilise MAQUETTE, source/maquette.js)
     ========================================================================== */
  const MQ = typeof MAQUETTE !== "undefined" ? MAQUETTE : null;
  const REF = typeof RESULTATS !== "undefined" ? RESULTATS : null;
  const mq = { graine: 1, joue: false, vitesse: 1, monde: null, sys: null, temoin: null, o: null, m: null, acc: 0,
    fenA: [], fenB: [], somA: 0, somB: 0, serie: [], edges: new Map(), paires: [], refs: null, comp: null, job: null, vu: 0, survol: -1,
    derniere: null, ouverts: new Set(["voir"]), tachesCle: "" };
  const MQ_VITESSES = [{ nom: "Lente", n: 4 }, { nom: "Normale", n: 30 }, { nom: "Rapide", n: 240 }, { nom: "Très rapide", n: 1500 }];
  const MQ_TEMOIN = { exploration: 0, projection: false, reserve: false, anticipation: false };
  const MQ_ENTRETIENS = [["juste", "Au juste prix"], ["proportionnel", "Proportionnel à la largeur"], ["selectif", "Priorité à l’usage"], ["egal", "Le même pour toutes"], ["elagage", "Élagage dur"]];
  const MQ_ORIGINES = ["Réseau de départ", "", "Trouvée par exploration", "Construite par un chantier"];
  const LETTRES = "ABCDEFGH";
  const MQ_FONCTIONS = { connexions: 1, plasticite: 1, restructuration: 1, entretien: 1, reserve: 1, routage: 1, exploration: 1, projection: 1, anticipation: 1, curiosite: 1, dosage: 1, budget: 1 };
  const fr = (x, n) => (Number.isFinite(x) ? x.toFixed(n == null ? 2 : n).replace(".", ",") : "—");
  // tout ce que le système dépense : les tâches, la recherche (essais, chantiers, projections) et l'entretien
  const effortCumule = (s) => s.stats.effortTaches + s.stats.effortExploration + s.stats.effortChantier + s.stats.effortEvaluation + s.stats.effortEntretien;
  const nomCourt = (i) => LETTRES[mq.monde.dom[i]] + (1 + (i % mq.monde.p.parDomaine));
  const nomNotion = (i) => "Notion " + nomCourt(i);
  const MQ_TYPES = { interne: "dans un même domaine, habituelle", transversale: "entre deux domaines, habituelle", recente: "entre deux domaines, habituelle depuis la dernière bascule", inedite: "entre deux domaines, inédite" };

  function mqInit(nouveau) {
    if (!MQ) return;
    if (nouveau) mq.graine = 1 + Math.floor(Math.random() * 9000);
    if (!mq.o) mq.o = Object.assign({}, MQ.DEFAUTS.systeme);
    if (!mq.m) mq.m = { nouveaute: MQ.DEFAUTS.monde.nouveaute, bascule: MQ.DEFAUTS.monde.bascule, fiabilite: MQ.DEFAUTS.monde.fiabilite };
    mq.monde = MQ.creerMonde(mq.graine, mq.m);
    mq.sys = MQ.creerSysteme(mq.monde, mq.o, null, mq.graine);
    mq.sys.o = mq.o;                                   // les réglages restent modifiables en cours de route
    // le témoin paie le même entretien, sous le même plafond, avec la règle par défaut
    mq.temoin = MQ.creerSysteme(mq.monde, Object.assign({}, MQ_TEMOIN, { budget: mq.o.budget, prixEntretien: mq.o.prixEntretien, prixLiaison: mq.o.prixLiaison }), null, mq.graine);
    mq.paires = mq.monde.internes.concat(mq.monde.transversales);
    mq.fenA = []; mq.fenB = []; mq.somA = 0; mq.somB = 0; mq.serie = []; mq.acc = 0;
    mq.derniere = null; mq.tachesCle = "";
  }
  function mqPas(montrer) {
    const ev = MQ.evenement(mq.monde), a0 = effortCumule(mq.sys), b0 = effortCumule(mq.temoin);
    const sortie = MQ.pas(mq.sys, ev);
    MQ.pas(mq.temoin, ev);
    mq.derniere = { ev, sortie };
    const a = effortCumule(mq.sys) - a0, b = effortCumule(mq.temoin) - b0;
    mq.fenA.push(a); mq.fenB.push(b); mq.somA += a; mq.somB += b;
    if (mq.fenA.length > 200) { mq.somA -= mq.fenA.shift(); mq.somB -= mq.fenB.shift(); }
    if (mq.monde.t % 8 === 0) { mq.serie.push({ t: mq.monde.t, a: mq.somA / mq.fenA.length, b: mq.somB / mq.fenB.length }); if (mq.serie.length > 400) mq.serie.shift(); }
    if (montrer && G.ready) mqPulse(sortie);
  }
  function tickMaquette(dt) {
    if (!mq.joue || !mq.sys) return false;
    const v = MQ_VITESSES[mq.vitesse];
    mq.acc += dt * v.n;
    let n = Math.floor(mq.acc);
    mq.acc -= n;
    n = Math.min(n, 80);
    for (let i = 0; i < n; i++) mqPas(v.n <= 30 && i === n - 1);
    if (n) { styleMaquette(); mqLive(false); }
    return true;
  }
  function mqJouer(oui) { mq.joue = oui; if (oui) { lastT = 0; request(); } renderTools(); mqLive(true); }

  /* ---- la scène ---- */
  function mqEdge(k, i, j) {
    let e = mq.edges.get(k);
    if (e) return e;
    const a = new THREE.Vector3().fromArray(mq.monde.pos[i]), b = new THREE.Vector3().fromArray(mq.monde.pos[j]);
    const mid = a.clone().lerp(b, 0.5), len = a.distanceTo(b);
    mid.y += len * (mq.monde.dom[i] === mq.monde.dom[j] ? 0.1 : 0.16);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b), tr = trim(curve, 0.27, 0.27);
    e = addEdge({ id: String(k), kind: "voie-mq", data: { i, j, k }, curve, u0: tr[0], u1: tr[1], r0: 0.02, color: T["ink-3"], op: 0, draw: 1 });
    mq.edges.set(k, e);
    return e;
  }
  function buildMaquette() {
    if (!MQ) return;
    if (!mq.sys) mqInit(false);
    const m = mq.monde;
    mq.edges = new Map();
    for (let d = 0; d < m.D; d++) {
      const c = m.pos[d * m.p.parDomaine];
      addFlat(disc(c[0], c[2], 2.75), -1.25, T["ink-3"], 0.07, 0.35);
      addLabel({ text: "Domaine " + LETTRES[d], pos: new THREE.Vector3(c[0] * 1.42 - 1.1, -1.25, c[2] * 1.42), zone: "ink-3", cls: "zone" });
    }
    for (let i = 0; i < m.n; i++) addNode({ id: String(i), kind: "notion", pos: m.pos[i], shape: "sphere", r: i % m.p.parDomaine === 0 ? 0.3 : 0.2, color: T["ink-2"], data: { i } });
  }
  function styleMaquette() {
    if (!mq.sys || !G.ready) return;
    const s = mq.sys, n = s.n, selN = st.sel && st.sel.t === "notion" ? +st.sel.id : -1, selK = st.sel && st.sel.t === "voie-mq" ? +st.sel.id : -1;
    // une tâche sélectionnée : on montre le chemin que le système prendrait maintenant
    const selT = st.sel && st.sel.t === "tache" ? st.sel.id.split("-").map(Number) : null;
    let surChemin = null;
    if (selT) { const c = MQ.chemin(s, selT[0], selT[1]).noeuds; surChemin = new Set(); for (let x = 0; x + 1 < c.length; x++) surChemin.add(MQ.cle(n, c[x], c[x + 1])); }
    const focus = selN >= 0 || selK >= 0 || !!selT;
    for (const q of mq.paires) {
      const k = MQ.cle(n, q[0], q[1]), w = s.w[k], chantier = s.reste[k] > 0, surC = !!surChemin && surChemin.has(k);
      if (w <= 0 && !chantier && !surC) { const e = mq.edges.get(k); if (e) { edgeTo(e, { op: 0 }); e.pick = false; } continue; }
      const e = mqEdge(k, q[0], q[1]);
      if (w <= 0 && !chantier) { edgeTo(e, { r0: 0.02, op: 0.95, color: T.ink, dash: [0.07, 0.11] }); e.pick = false; e.lit = true; continue; }
      const col = surC ? T.ink : chantier ? T.b : s.origine[k] === 3 ? T.a : s.origine[k] === 2 ? T.c : T["ink-3"];
      const neutre = col === T["ink-3"], touche = surC || k === selK || q[0] === selN || q[1] === selN;
      let op = neutre ? 0.3 + Math.min(4, w) * 0.14 : 0.92;
      if (focus) op = touche ? 0.98 : op * 0.25;
      edgeTo(e, { r0: 0.012 + 0.03 * Math.max(w, 0.2), op, color: col, dash: chantier ? [0.16, 0.13] : null });
      e.pick = true; e.lit = touche;
    }
    ringSel.visible = false;
    for (const nd of G.nodes) {
      const i = nd.data.i, sel = i === selN, bout = !!selT && (i === selT[0] || i === selT[1]);
      nd.level = sel || bout ? "s" : "n"; nd.sTo = nd.r * (sel ? 1.3 : bout ? 1.55 : 1);
      nd.colorTo = bout ? T.b : T["ink-2"];
      if (sel) { ringSel.visible = true; ringSel.position.copy(nd.pos); ringSel.scale.setScalar(nd.r * 1.3); }
    }
  }
  function mqPulse(sortie) {
    const n = mq.sys.n, segs = [];
    let total = 0;
    for (let x = 0; x + 1 < sortie.chemin.length; x++) {
      const i = sortie.chemin[x], j = sortie.chemin[x + 1], e = mqEdge(MQ.cle(n, i, j), Math.min(i, j), Math.max(i, j));
      segs.push({ e, rev: i > j, len: e.len, at: total }); total += e.len;
    }
    if (segs.length) G.pulses.push({ segs, total, t0: clock, dur: 0.35 + 0.16 * segs.length, color: T.ink, radius: 0.14 });
    if (sortie.essai) {
      const e = mqEdge(MQ.cle(n, sortie.essai[0], sortie.essai[1]), sortie.essai[0], sortie.essai[1]);
      G.pulses.push({ segs: [{ e, rev: false, len: e.len, at: 0 }], total: e.len, t0: clock, dur: 0.7, color: T.c, radius: sortie.trouvee ? 0.17 : 0.1 });
    }
  }

  /* ---- la barre d'outils ---- */
  function toolsMaquette() {
    if (!MQ) { elTools.append(h("span", { class: "muted", text: "La maquette n’a pas pu se charger." })); return; }
    const vit = h("select", { id: "mq-vitesse", "aria-label": "Vitesse de la simulation", onchange: (e) => { mq.vitesse = +e.target.value; } }, MQ_VITESSES.map((v, i) => h("option", { value: i }, v.nom)));
    vit.value = mq.vitesse;
    const etape = h("span", { class: "count" }), val = h("span", { class: "val" }), fill = h("span", { class: "fill" }), g = h("div", { class: "gauge", title: "Largeur totale des routes que le système entretient, comparée au plafond." }, h("span", { class: "label", text: "Réseau" }), h("span", { class: "track" }, fill, h("span", { class: "mark", style: "left:80%" })), val);
    elTools.append(
      h("div", { class: "stepper mq" },
        h("button", { class: "btn small primary", type: "button", id: "mq-jouer", onclick: () => mqJouer(!mq.joue) }, mq.joue ? "❚❚ Pause" : "▶ Lancer"),
        h("button", { class: "btn small", type: "button", title: "Avancer d’une étape", disabled: mq.joue, onclick: () => { mqPas(true); styleMaquette(); mqLive(true); request(); } }, "Une étape"),
        h("label", { class: "field", for: "mq-vitesse" }, h("span", { class: "label", text: "Vitesse" }), vit),
        h("button", { class: "btn small", type: "button", title: "Tirer un autre monde au hasard et repartir de zéro", onclick: () => { mqInit(true); buildScene(); refresh(); } }, "Nouveau monde"),
        etape),
      h("span", { class: "spacer" }), g);
    mq.outils = { etape, val, fill, gauge: g };
    mqLive(true);
  }

  /* ---- les chiffres et la courbe, mis à jour pendant que la simulation tourne ---- */
  function mqLive(force) {
    if (!mq.sys) return;
    const now = performance.now();
    if (!force && now - mq.vu < 160) return;
    mq.vu = now;
    const s = mq.sys, o = mq.outils, r = mq.refs;
    if (o && o.etape.isConnected) {
      const c = MQ.coutEntretien(s), p = c / mq.o.budget;
      o.etape.textContent = "étape " + mq.monde.t;
      o.val.textContent = Math.round(c) + " sur " + mq.o.budget;
      o.fill.style.width = clamp(p * 80, 0, 100).toFixed(1) + "%";
      o.gauge.classList.toggle("over", p > 1.005);
    }
    if (!r || !r.racine.isConnected) return;
    r.jouer.textContent = mq.joue ? "❚❚ Mettre en pause" : "▶ Lancer la simulation";
    const a = mq.fenA.length ? mq.somA / mq.fenA.length : NaN, b = mq.fenB.length ? mq.somB / mq.fenB.length : NaN;
    r.a.textContent = fr(a); r.b.textContent = fr(b);
    r.e.textContent = Number.isFinite(a) && b > 0 ? (a <= b ? "−" : "+") + fr(Math.abs((100 * (a - b)) / b), 0) + " %" : "—";
    const A = MQ.bilan(s), B = MQ.bilan(mq.temoin), cl = MQ.classes(s), nbRoutes = cl.trace + cl.sentier + cl.route + cl.renforcee + cl.autoroute;
    mqDepense(A, B);
    r.compteurs.replaceChildren(
      h("span", null, "Essais"), h("span", { raw: String(s.stats.essais) }),
      h("span", null, "Liaisons trouvées"), h("span", { raw: String(s.stats.decouvertes) }),
      h("span", null, "En réserve"), h("span", { raw: String(cl.enReserve) }),
      h("span", null, "Chantiers en cours"), h("span", { raw: String(cl.chantiers) }),
      h("span", null, "Chantiers terminés"), h("span", { raw: String(s.stats.chantiersTermines) }),
      h("span", null, "dont ouverts sur un indice"), h("span", { raw: String(s.stats.anticipes) }),
      h("span", null, "Bascules du contexte"), h("span", { raw: String(mq.monde.bascules.length) }),
      h("span", null, "Fiabilité estimée des indices"), h("span", { raw: Math.round(s.pChapeau * 100) + " %" }),
      h("span", null, "Voies : traces et sentiers"), h("span", { raw: String(cl.trace + cl.sentier) }),
      h("span", null, "Voies : routes et plus"), h("span", { raw: String(cl.route + cl.renforcee + cl.autoroute) }),
      h("span", null, "Routes fermées par décision"), h("span", { raw: String(s.stats.fermetures) }),
      h("span", null, "Largeur totale gardée"), h("span", { raw: fr(cl.largeur, 0) + " sur " + mq.o.budget }),
      h("span", null, "Entretien payé à cette étape"), h("span", { raw: fr(mq.o.prixEntretien * cl.largeur + mq.o.prixLiaison * nbRoutes, 2) }),
      h("span", null, "dont largeur"), h("span", { raw: fr(mq.o.prixEntretien * cl.largeur, 2) }),
      h("span", null, "dont forfaits (" + nbRoutes + " routes)"), h("span", { raw: fr(mq.o.prixLiaison * nbRoutes, 2) }));
    mqTacheLive();
    mqTaches();
    mqChart();
  }
  /* Ce que chacun dépense par étape depuis le début, poste par poste. */
  function mqDepense(A, B) {
    const r = mq.refs;
    if (!mq.monde.t) { r.depense.replaceChildren(h("p", { class: "muted", text: "Lancez la simulation : les deux courbes se séparent au fil des étapes." })); return; }
    const max = Math.max(A.total, B.total, 1e-9);
    const cell = (v, fort) => h("span", { role: "cell", class: "c" + (fort ? " t" : "") }, h("em", { raw: fr(v) }), h("i", { style: "width:" + ((v / max) * 100).toFixed(0) + "%" }));
    const ligne = (nom, x) => [h("span", { role: "rowheader", text: nom }), cell(x.taches), cell(x.surcout), cell(x.maintien), cell(x.total, true)];
    r.depense.replaceChildren(
      h("div", { class: "fige q4", role: "table", "aria-label": "Dépense par étape depuis le début, poste par poste" },
        h("span", { role: "columnheader" }), ["Tâches", "Recherche", "Entretien", "Total"].map((t) => h("span", { role: "columnheader", class: "t", text: t })),
        ligne("Vous", A), ligne("Témoin", B)),
      h("p", { class: "muted", text: "Dépense par étape depuis le début. Recherche : essais, chantiers et projections. Entretien : ce que coûtent les routes gardées." }));
  }
  function mqChart() {
    const r = mq.refs, svg = r.svg, W = 340, H = 150, L = 30, Rr = 46, Tp = 8, Bt = 20, d = mq.serie;
    svg.replaceChildren();
    const x0 = d.length ? d[0].t : 0, x1 = Math.max(x0 + 400, d.length ? d[d.length - 1].t : 400);
    let ymin = Infinity, ymax = -Infinity;
    for (const p of d) { ymin = Math.min(ymin, p.a, p.b); ymax = Math.max(ymax, p.a, p.b); }
    if (!d.length) { ymin = 0.4; ymax = 1; }
    const pas = ymax - ymin > 0.8 ? 0.4 : ymax - ymin > 0.35 ? 0.2 : 0.1;
    ymin = Math.max(0, Math.floor((ymin - pas * 0.2) / pas) * pas); ymax = Math.ceil((ymax + pas * 0.2) / pas) * pas;
    if (ymax - ymin < pas * 2) ymax = ymin + pas * 2;
    const X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - Rr), Y = (v) => Tp + (1 - (v - ymin) / (ymax - ymin)) * (H - Tp - Bt);
    for (let g = 0; g <= 2; g++) {
      const v = ymin + ((ymax - ymin) * g) / 2, y = Y(v);
      svg.append(sv("path", { d: "M" + L + " " + y.toFixed(1) + " H" + (W - Rr), style: "stroke:var(--line);stroke-width:1;fill:none" }));
      const t = sv("text", { x: L - 5, y: (y + 3.5).toFixed(1), "text-anchor": "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = fr(v, 1); svg.append(t);
    }
    for (const tb of mq.monde.bascules) if (tb >= x0 && tb <= x1) {
      svg.append(sv("path", { d: "M" + X(tb).toFixed(1) + " " + Tp + " V" + (H - Bt), style: "stroke:var(--ink-3);stroke-width:1;stroke-dasharray:3 3;fill:none;opacity:.7" }));
    }
    for (const lab of [x0, x1]) { const t = sv("text", { x: X(lab).toFixed(1), y: H - 6, "text-anchor": lab === x0 ? "start" : "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = String(lab); svg.append(t); }
    if (d.length < 2) return;
    const chemin = (k) => d.map((p, i) => (i ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(p[k]).toFixed(1)).join(" ");
    svg.append(sv("path", { d: chemin("b"), style: "stroke:var(--ink-3);stroke-width:1.6;fill:none;stroke-linejoin:round" }));
    svg.append(sv("path", { d: chemin("a"), style: "stroke:var(--b);stroke-width:2;fill:none;stroke-linejoin:round" }));
    const fin = d[d.length - 1];
    let ya = Y(fin.a), yb = Y(fin.b);
    if (Math.abs(ya - yb) < 11) { const m = (ya + yb) / 2; if (ya <= yb) { ya = m - 5.5; yb = m + 5.5; } else { ya = m + 5.5; yb = m - 5.5; } }
    const ta = sv("text", { x: X(fin.t) + 5, y: (ya + 3.5).toFixed(1), style: "fill:var(--ink);font-size:11px;font-weight:600" }); ta.textContent = "vous"; svg.append(ta);
    const tb2 = sv("text", { x: X(fin.t) + 5, y: (yb + 3.5).toFixed(1), style: "fill:var(--ink-2);font-size:11px" }); tb2.textContent = "témoin"; svg.append(tb2);
    if (mq.survol >= 0 && mq.survol < d.length) {
      const p = d[mq.survol];
      svg.append(sv("path", { d: "M" + X(p.t).toFixed(1) + " " + Tp + " V" + (H - Bt), style: "stroke:var(--ink-2);stroke-width:1;fill:none" }));
      svg.append(sv("circle", { cx: X(p.t).toFixed(1), cy: Y(p.a).toFixed(1), r: 3.5, style: "fill:var(--b);stroke:var(--surface);stroke-width:1.5" }));
      svg.append(sv("circle", { cx: X(p.t).toFixed(1), cy: Y(p.b).toFixed(1), r: 3.5, style: "fill:var(--ink-3);stroke:var(--surface);stroke-width:1.5" }));
      r.lecture.textContent = "Étape " + p.t + " : vous " + fr(p.a) + " · témoin " + fr(p.b);
    } else r.lecture.textContent = "Moyenne glissante sur 200 étapes, entretien compris." + (ymin > 0 ? " L’échelle verticale ne part pas de zéro." : "") + " Traits verticaux : bascules du contexte.";
    mq.axe = { x0, x1, L, Rr, W };
  }
  function mqSurvol(e) {
    const d = mq.serie, ax = mq.axe;
    if (!ax || d.length < 2) return;
    const b = mq.refs.svg.getBoundingClientRect(), t = ax.x0 + (((e.clientX - b.left) / b.width) * ax.W - ax.L) / (ax.W - ax.L - ax.Rr) * (ax.x1 - ax.x0);
    let best = 0;
    for (let i = 1; i < d.length; i++) if (Math.abs(d[i].t - t) < Math.abs(d[best].t - t)) best = i;
    mq.survol = best; mqChart();
  }

  /* ---- le panneau ---- */
  function reglage(id, nom, aide, controle, valeur) {
    return h("div", { class: "ctl" }, h("label", { for: id }, h("span", { class: "nm", text: nom }), aide ? h("span", { class: "hp", text: aide }) : null), h("div", { class: "in2" }, controle, valeur || null));
  }
  function curseur(id, min, max, pas, val, fmt, onchange) {
    const out = h("output", { for: id, raw: fmt(val) });
    const inp = h("input", { id, type: "range", min, max, step: pas, value: val, oninput: (e) => { const v = +e.target.value; out.textContent = fmt(v); onchange(v); } });
    return [inp, out];
  }
  function coche(id, nom, aide, val, onchange, lien) {
    const inp = h("input", { id, type: "checkbox", onchange: (e) => onchange(e.target.checked) });
    inp.checked = !!val;
    return h("div", { class: "ctl chk" }, inp, h("label", { for: id }, h("span", { class: "nm", text: nom }), h("span", { class: "hp" }, aide, lien ? [" ", h("button", { class: "lnk", type: "button", onclick: () => setScene("systeme", { sel: { t: "f", id: lien } }) }, "fiche")] : null)));
  }
  function introMaquette() {
    if (!MQ) return h("article", { class: "fiche" }, h("h2", { text: "Maquette indisponible" }), h("p", { text: "Le moteur de simulation n’a pas pu se charger." }));
    if (!mq.sys) mqInit(false);
    const o = mq.o, m = mq.m, apres = () => { mqLive(true); };
    const svg = sv("svg", { viewBox: "0 0 340 150", width: "100%", role: "img", "aria-label": "Dépense par étape, votre système et le témoin" });
    svg.addEventListener("pointermove", mqSurvol);
    svg.addEventListener("pointerleave", () => { mq.survol = -1; mqChart(); });
    const refs = { svg, a: h("b"), b: h("b"), e: h("b"), depense: h("div", { class: "dep" }), lecture: h("p", { class: "muted" }), compteurs: h("div", { class: "scores" }), comp: h("div"), juste: h("div"),
      jouer: h("button", { class: "btn primary", type: "button", onclick: () => mqJouer(!mq.joue) }),
      tache: h("div", { class: "tache-live" }), taches: h("div"), parts: h("p", { class: "muted" }), avenir: h("p", { class: "muted" }) };
    const ent = h("select", { id: "mq-entretien", onchange: (e) => { o.entretien = e.target.value; apres(); } }, MQ_ENTRETIENS.map((x) => h("option", { value: x[0] }, x[1])));
    ent.value = o.entretien;
    refs.ent = ent;
    refs.budget = curseur("mq-budget", 30, 160, 5, o.budget, (v) => String(v), (v) => { o.budget = v; mq.temoin.o.budget = v; apres(); });
    refs.prix = curseur("mq-prix", 0, 0.03, 0.001, o.prixEntretien, (v) => fr(v, 3), (v) => { o.prixEntretien = v; mq.temoin.o.prixEntretien = v; refs.juste.replaceChildren(figJuste()); apres(); });
    refs.forfait = curseur("mq-forfait", 0, 0.02, 0.001, o.prixLiaison, (v) => fr(v, 3), (v) => { o.prixLiaison = v; mq.temoin.o.prixLiaison = v; apres(); });
    const bas = h("select", { id: "mq-bascule", onchange: (e) => { m.bascule = +e.target.value; MQ.reglerBascule(mq.monde, m.bascule); } }, h("option", { value: 0 }, "Jamais"), h("option", { value: 1600 }, "Toutes les 1 600 étapes"), h("option", { value: 800 }, "Toutes les 800 étapes"), h("option", { value: 400 }, "Toutes les 400 étapes"));
    bas.value = m.bascule;
    const pcent = (v) => Math.round(v * 100) + " %";
    refs.racine = h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Maquette exécutable"),
      h("h2", { text: "Les règles du réseau, en marche" }),
      h("p", { class: "lead", text: "Votre idée du réseau routier, réduite à un modèle de poche : 24 notions réparties en 6 domaines, des routes qui s’élargissent quand elles servent, et un entretien qui se paie à chaque étape." }),
      h("p", { text: "À chaque étape, une tâche demande de relier deux notions. Votre système applique les règles du modèle. Un témoin, privé d’exploration libre, de projection, de réserve et d’anticipation, reçoit exactement les mêmes tâches et paie le même entretien. Moins de dépense, c’est mieux." }),
      h("div", { class: "row" }, refs.jouer),
      comprendre(refs),
      h("div", { class: "bloc note" }, h("h3", { text: "Tâche en cours" }), refs.tache),
      h("div", { class: "bloc note" }, h("h3", { text: "Dépense par étape" }),
        h("div", { class: "figs" }, h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--b)" }), "Votre système"), refs.a), h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--ink-3)" }), "Témoin"), refs.b), h("div", null, h("span", { class: "cle", text: "Écart" }), refs.e)),
        svg, refs.lecture, refs.depense),
      h("div", { class: "bloc note" }, h("h3", { text: "Votre système" }),
        reglage("mq-entretien", "Entretien", "Comment le système décide de ce qu’il garde.", ent),
        reglage("mq-prix", "Prix de la largeur", "Effort payé à chaque étape pour une unité de largeur.", ...refs.prix),
        reglage("mq-forfait", "Forfait par route", "Effort payé à chaque étape pour chaque route, quelle que soit sa largeur.", ...refs.forfait),
        reglage("mq-budget", "Plafond", "Largeur totale maximale, quel que soit le prix.", ...refs.budget),
        reglage("mq-explo", "Exploration libre", "Part des étapes avec un essai gratuit.", ...curseur("mq-explo", 0, 0.3, 0.01, o.exploration, pcent, (v) => { o.exploration = v; })),
        coche("mq-ciblee", "Recherche en cas de détour", "Chercher une liaison directe quand une tâche a dû passer par un autre domaine.", o.ciblee, (v) => { o.ciblee = v; }, "exploration"),
        coche("mq-projection", "Projection et chantiers", "Évaluer ce qu’une liaison vaudrait une fois construite, et la construire avant que le trafic l’exige.", o.projection, (v) => { o.projection = v; }, "projection"),
        coche("mq-reserve", "Réserve", "Se souvenir des liaisons trouvées, sans payer leur route, et les réexaminer quand le besoin se présente.", o.reserve, (v) => { o.reserve = v; }, "reserve"),
        coche("mq-anticipation", "Anticipation", "Chercher et construire dès les indices, avant la bascule. Demande la projection.", o.anticipation, (v) => { o.anticipation = v; }, "anticipation"),
        coche("mq-fermeture", "Fermeture de routes", "Fermer une route quand elle coûte plus que le détour qu’elle évite. Va avec l’entretien « au juste prix ».", o.fermeture, (v) => { o.fermeture = v; }, "entretien"),
        coche("mq-plasticite", "Plasticité", "Ce qui sert s’élargit. Sans elle, le réseau reste figé.", o.plasticite, (v) => { o.plasticite = v; }, "plasticite")),
      h("div", { class: "bloc note" }, h("h3", { text: "Le monde" }),
        reglage("mq-nouveaute", "Tâches inédites", "Part des tâches jamais vues.", ...curseur("mq-nouveaute", 0, 0.2, 0.01, m.nouveaute, pcent, (v) => { m.nouveaute = v; mq.monde.p.nouveaute = v; })),
        reglage("mq-bascule", "Bascule du contexte", "Trois tâches habituelles sont remplacées.", bas),
        reglage("mq-fiabilite", "Fiabilité des indices", "Part des indices qui annoncent une vraie tâche.", ...curseur("mq-fiabilite", 0.2, 0.95, 0.05, m.fiabilite, pcent, (v) => { m.fiabilite = v; mq.monde.p.fiabilite = v; }))),
      h("div", { class: "bloc note" }, h("h3", { text: "Les tâches de ce monde" }), refs.taches, refs.parts, refs.avenir),
      h("div", { class: "bloc note" }, h("h3", { text: "Ce qui se passe" }), refs.compteurs),
      h("div", { class: "bloc note" }, h("h3", { text: "Retirer un mécanisme à la fois" }), refs.comp),
      details("Ce que la maquette simule, et ce qu’elle ne simule pas", null, [
        h("p", null, h("b", { text: "Simulé. " }), "Le routage, la plasticité par l’usage, l’entretien payé à chaque étape (la largeur de chaque route, et un forfait pour son existence), la fermeture des routes qui coûtent plus que leur détour, la recherche de liaisons, la projection suivie d’un chantier, la réserve, l’anticipation sur indices, et l’apprentissage de la fiabilité de ces indices."),
        h("p", null, h("b", { text: "Non simulé. " }), "La consolidation, l’arbre des idées, le méta-apprentissage. Et surtout la découverte de problèmes : ici, une liaison trouvée ne fait que raccourcir un trajet, elle ne fait jamais naître un but nouveau."),
        h("p", null, h("b", { text: "À garder en tête. " }), "C’est un jouet : les chiffres dépendent des réglages choisis pour le monde. Il montre dans quelles conditions un mécanisme paie, pas que le modèle est vrai. Le détail des règles et des mesures est dans MAQUETTE.md."),
      ]));
    mq.refs = refs;
    mqComp();
    mqLive(true);
    return refs.racine;
  }

  /* ---- comprendre la maquette : les explications, dans la page ---- */
  function aide(id, titre, kids) {
    const d = h("details", mq.ouverts.has(id) ? { open: true } : null, h("summary", null, titre), h("div", { class: "in" }, kids));
    d.addEventListener("toggle", () => { if (d.open) mq.ouverts.add(id); else mq.ouverts.delete(id); });
    return d;
  }
  const lex = (paires) => h("div", { class: "lex" }, paires.map((p) => [h("span", { class: "nm", text: p[0] }), h("span", { text: p[1] })]));
  const liste = (tag, items) => h(tag, { class: "pts" }, items.map((x) => h("li", null, x)));
  function figLargeur() {
    const L = [["Autoroute", 4], ["Voie renforcée", 3], ["Route", 2], ["Sentier", 1], ["Trace", 0.4], ["Pas de route", 0]];
    return h("div", { class: "figl", role: "table", "aria-label": "Effort pour traverser une route selon sa largeur" },
      h("div", { class: "figl-r tete", role: "row" }, h("span", { role: "columnheader", text: "Largeur" }), h("span"), h("span", { role: "columnheader", text: "Effort" })),
      L.map((x) => h("div", { class: "figl-r", role: "row" },
        h("span", { role: "cell", raw: x[0] + (x[1] ? " · " + fr(x[1], x[1] < 1 ? 1 : 0) : "") }),
        h("span", { role: "cell" }, h("i", x[1] ? { style: "height:" + Math.max(2, x[1] * 3.4).toFixed(1) + "px" } : { class: "vide" })),
        h("span", { role: "cell", raw: fr(1 / MQ.vitesse(x[1], MQ.DEFAUTS.regles)) + (x[1] ? "" : " (il faut improviser)") }))));
  }
  /* Cinq routes ramenées sous un budget de 8, par les vraies règles d'entretien du moteur. */
  function figEntretien() {
    const avant = [4, 3, 2, 1, 0.5], usage = [8, 6, 1, 0, 0], noms = ["Très utilisée", "Utilisée", "Parfois", "Jamais", "Jamais"];
    const cols = [["Avant", avant]].concat([["proportionnel", "Proport."], ["selectif", "Usage"], ["egal", "Égal"], ["elagage", "Élagage"]].map((p) => {
      const s = { o: { budget: 8, entretien: p[0] }, g: MQ.DEFAUTS.regles, w: Float64Array.from(avant), u: Float64Array.from(usage), valeur: new Float64Array(5) };
      for (let x = 0; x < 300 && MQ.coutEntretien(s) > 8.002; x++) MQ.entretenir(s);
      return [p[1], Array.from(s.w)];
    }));
    const cell = (v) => h("span", { role: "cell", class: "c" }, h("em", { raw: v > 0.04 ? fr(v, 1) : "0" }), h("i", v > 0.04 ? { style: "width:" + ((v / 4) * 100).toFixed(0) + "%" } : { class: "vide" }));
    return h("div", { class: "fige", role: "table", "aria-label": "Cinq routes ramenées sous une limite de 8, selon quatre règles d’entretien" },
      h("span", { role: "columnheader" }), cols.map((c) => h("span", { role: "columnheader", class: "t", text: c[0] })),
      noms.map((nm, r) => [h("span", { role: "rowheader", text: nm }), cols.map((c) => cell(c[1][r]))]),
      h("span", { role: "rowheader", class: "t", text: "Total" }), cols.map((c) => h("span", { role: "cell", class: "t", raw: fr(c[1].reduce((a, b) => a + b, 0), 1) })));
  }
  /* La largeur qu'il vaut la peine de garder pour une route qui sert à la fréquence donnée :
     celle où sa dernière unité de largeur rapporte exactement ce qu'elle coûte. */
  function largeurJuste(freq, prix) {
    const g = MQ.DEFAUTS.regles, s = { g, w: new Float64Array(1), u: Float64Array.of(freq * g.tauUsage), monde: { d: Float64Array.of(1) } };
    const rap = (w) => { s.w[0] = w; return MQ.rapporte(s, 0); };
    if (!(prix > 0) || rap(g.wMax) >= prix) return freq > 0 || !(prix > 0) ? g.wMax : 0;
    if (rap(g.seuilOubli) < prix) return 0;
    let a = g.seuilOubli, b = g.wMax;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (rap(m) >= prix) a = m; else b = m; }
    return a;
  }
  function figJuste() {
    const prix = mq.o.prixEntretien, L = [["1 étape sur 5", 0.2], ["1 étape sur 20", 0.05], ["1 étape sur 100", 0.01], ["1 étape sur 500", 0.002], ["Jamais", 0]];
    if (!(prix > 0)) return h("p", { class: "muted", text: "Au prix de 0, garder une route ne coûte rien : toutes s’élargissent tant que le plafond le permet." });
    return h("div", { class: "figl", role: "table", "aria-label": "Largeur qu’il vaut la peine de garder, selon ce que la route sert" },
      h("div", { class: "figl-r tete", role: "row" }, h("span", { role: "columnheader", text: "La route sert" }), h("span"), h("span", { role: "columnheader", text: "Largeur gardée" })),
      L.map((x) => { const w = largeurJuste(x[1], prix); return h("div", { class: "figl-r", role: "row" },
        h("span", { role: "cell", text: x[0] }),
        h("span", { role: "cell" }, h("i", w > 0 ? { style: "height:" + Math.max(2, w * 3.4).toFixed(1) + "px" } : { class: "vide" })),
        h("span", { role: "cell", raw: w > 0 ? fr(w, 1) + " · " + classeLargeur(w).toLowerCase() : "0 · la route s’efface" })); }),
      h("p", { class: "muted", text: "Au prix actuel de " + fr(prix, 3) + " par unité de largeur et par étape. Déplacez le curseur « Prix de la largeur » : ce tableau suit." }));
  }
  function mqRegler(o) {
    const r = mq.refs;
    if (o.entretien) { mq.o.entretien = o.entretien; if (r && r.ent) r.ent.value = o.entretien; }
    if (o.prix != null) { mq.o.prixEntretien = o.prix; mq.temoin.o.prixEntretien = o.prix; if (r && r.prix) { r.prix[0].value = o.prix; r.prix[1].textContent = fr(o.prix, 3); r.juste.replaceChildren(figJuste()); } }
    if (o.forfait != null) { mq.o.prixLiaison = o.forfait; mq.temoin.o.prixLiaison = o.forfait; if (r && r.forfait) { r.forfait[0].value = o.forfait; r.forfait[1].textContent = fr(o.forfait, 3); } }
    if (o.budget) { mq.o.budget = o.budget; mq.temoin.o.budget = o.budget; if (r && r.budget) { r.budget[0].value = o.budget; r.budget[1].textContent = String(o.budget); } }
    if (o.lancer) { mq.vitesse = 1; mqJouer(true); }
    mqLive(true);
  }
  /* Mesuré : ce que le système garde, et ce qu'il dépense, selon le prix de l'entretien. */
  function figPrix() {
    const max = Math.max(...REF.prix.map((x) => x.largeur));
    return h("div", { class: "figp", role: "table", "aria-label": "Largeur gardée et dépense totale selon le prix de l’entretien" },
      h("div", { class: "figp-r tete", role: "row" }, h("span", { role: "columnheader", text: "Prix" }), h("span", { role: "columnheader", text: "Largeur gardée" }), h("span", { role: "columnheader", text: "Dépense" })),
      REF.prix.map((x) => h("div", { class: "figp-r" + (x.prix === REF.protocole.prix ? " ici" : ""), role: "row", title: "Au prix de " + String(x.prix).replace(".", ",") + " : " + fr(x.largeur, 0) + " de largeur gardée, en " + fr(x.routes, 0) + " routes ; dépense " + fr(x.total) + " par étape, dont " + Math.round((100 * x.maintien) / x.total) + " % d’entretien" },
        h("span", { role: "cell", raw: String(x.prix).replace(".", ",") }),
        h("span", { role: "presentation" }, h("i", { style: "width:" + ((x.largeur / max) * 100).toFixed(0) + "%" })),
        h("span", { role: "cell", raw: fr(x.largeur, 0) }),
        h("span", { role: "cell", raw: fr(x.total) }))),
      h("p", { class: "muted", text: "En gras, le prix de départ. Du prix le plus bas au plus haut, la largeur gardée passe de " + fr(REF.prix[0].largeur, 0) + " à " + fr(REF.prix[REF.prix.length - 1].largeur, 0) + ". La dépense est celle d’une étape, entretien compris." }));
  }
  /* Mesuré : ce que le système garde, et ce qu'il dépense, selon le forfait par route. */
  function figForfait() {
    const L = REF.forfait, max = Math.max(...L.map((x) => x.routes)), v = (x) => String(x).replace(".", ",");
    return h("div", { class: "figp", role: "table", "aria-label": "Routes gardées et dépense totale selon le forfait par route" },
      h("div", { class: "figp-r tete", role: "row" }, h("span", { role: "columnheader", text: "Forfait" }), h("span", { role: "columnheader", text: "Routes gardées" }), h("span", { role: "columnheader", text: "Dépense" })),
      L.map((x) => h("div", { class: "figp-r" + (x.forfait === REF.protocole.forfait ? " ici" : ""), role: "row", title: "Avec un forfait de " + v(x.forfait) + " par route : " + fr(x.routes, 0) + " routes gardées, " + fr(x.largeur, 0) + " de largeur ; dépense " + fr(x.total) + " par étape, dont " + Math.round((100 * x.part) / x.total) + " % de forfaits" },
        h("span", { role: "cell", raw: v(x.forfait) }),
        h("span", { role: "presentation" }, h("i", { style: "width:" + ((x.routes / max) * 100).toFixed(0) + "%" })),
        h("span", { role: "cell", raw: fr(x.routes, 0) }),
        h("span", { role: "cell", raw: fr(x.total) }))),
      h("p", { class: "muted", text: "En gras, le forfait de départ. Du forfait nul au plus élevé, le nombre de routes passe de " + fr(L[0].routes, 0) + " à " + fr(L[L.length - 1].routes, 0) + " : il change peu, parce que la règle au juste prix efface déjà d’elle-même les routes qui ne servent pas. C’est la dépense qui monte." }));
  }
  function comprendre(refs) {
    const D = MQ.DEFAUTS.monde, bt = (nom, o) => h("button", { class: "btn small", type: "button", onclick: () => mqRegler(o) }, nom);
    const P0 = MQ.DEFAUTS.systeme.prixEntretien, F0 = MQ.DEFAUTS.systeme.prixLiaison, gainAuto = 1 / MQ.vitesse(1, MQ.DEFAUTS.regles) - 1 / MQ.vitesse(4, MQ.DEFAUTS.regles);
    refs.juste.replaceChildren(figJuste());
    const nbInt = D.domaines * D.habituellesInternes, nbHab = nbInt + D.habituellesTransversales, partDe = (nb) => Math.round(((1 - D.nouveaute) * nb * 100) / nbHab);
    return h("div", { class: "bloc note aide" }, h("h3", { text: "Comprendre la maquette" }),
      aide("voir", "Que représentent les points et les traits ?", [lex([
        ["Un point", "Une notion, une connaissance. Il y en a 24."],
        ["Un disque gris", "Un domaine : quatre notions qui vont ensemble."],
        ["Un gros point", "Le carrefour du domaine. Les ponts de départ entre domaines partent de là."],
        ["Un trait", "Une route entre deux notions : une association."],
        ["Son épaisseur", "La largeur de la route. Plus elle est large, moins elle coûte à traverser."],
        ["Sa couleur", "Gris : réseau de départ. Orange : liaison trouvée par un essai. Vert : route construite par un chantier. Bleu en tirets : chantier en cours."],
        ["Une bille", "Une tâche en train de se faire. Une bille orange : un essai."],
      ])]),
      aide("etape", "Que se passe-t-il à chaque étape ?", [
        liste("ol", [
          "Une tâche arrive : relier deux notions. C’est l’équivalent d’un problème qui oblige à rapprocher deux idées.",
          "Le système prend le chemin le moins fatigant parmi les routes qu’il connaît.",
          "On compte l’effort que ce chemin a coûté.",
          "Le réseau change un peu : les routes empruntées s’élargissent si cela vaut leur entretien, celles qui ne servent pas rétrécissent. De temps en temps, une route qui coûte plus que le détour qu’elle évite est fermée.",
          "Le système paie l’entretien de toutes les routes qu’il garde : leur largeur, et un forfait par route. Cette dépense s’ajoute à l’effort de la tâche.",
        ]),
        h("p", { text: "Le bouton « Une étape » avance d’un seul pas. Le bloc « Tâche en cours », plus bas, dit quelle tâche vient de passer, par où, et à quel effort." }),
      ]),
      aide("largeur", "Qu’est-ce que la largeur ? Qu’est-ce que l’effort ?", [
        h("p", { text: "La largeur d’une route va de 0 à 4. Elle grandit quand la route sert (c’est la plasticité) et diminue quand elle ne vaut plus ce qu’elle coûte à entretenir. Plus une route est large, moins elle coûte à traverser :" }),
        figLargeur(),
        h("p", { text: "L’effort est l’unité de mesure de toute la maquette. L’effort d’une tâche est la somme des efforts de chaque route traversée." }),
        h("p", { text: "Exemple. Au départ, les domaines ne sont reliés que par une chaîne A–B–C–D–E–F. Aller de A à F fait traverser 7 routes : environ 2 d’effort, même en autoroute. Si le système trouve une liaison directe entre A et F et la construit, il n’en traverse plus que 3 : environ 1." }),
      ]),
      aide("budget", "Que coûte une route ? La largeur, le forfait, le plafond", [
        h("p", { text: "Garder une route coûte, à chaque étape, qu’elle serve ou non. Elle coûte deux choses : sa largeur (" + fr(P0, 3) + " d’effort par unité de largeur) et un forfait pour sa seule existence (" + fr(F0, 3) + " par route, quelle que soit sa largeur). Une autoroute (largeur 4) coûte donc " + fr(4 * P0 + F0, 3) + " par étape, un sentier (largeur 1) " + fr(P0 + F0, 3) + ". Cette dépense est comptée avec l’effort des tâches." }),
        h("p", { text: "Le prix de la largeur décide de la largeur. Une route large ne vaut son prix que si elle sert assez souvent. Exemple : par rapport à un sentier, une autoroute fait gagner " + fr(gainAuto) + " d’effort à chaque passage, et coûte " + fr(3 * P0, 3) + " de plus par étape. Elle n’est rentable que si elle sert au moins une fois toutes les " + Math.round(gainAuto / (3 * P0)) + " étapes." }),
        h("p", { text: "D’où la règle de départ, « au juste prix ». Chaque route est jugée seule : elle s’élargit à l’usage tant que sa largeur supplémentaire rapporte plus qu’elle ne coûte, et elle rétrécit dans le cas contraire. Voici la largeur qu’il vaut la peine de garder, selon ce que la route sert :" }),
        refs.juste,
        h("p", { text: "Le forfait décide d’autre chose : garder la route, ou la fermer. Toutes les " + MQ.DEFAUTS.regles.periodeRevue + " étapes, le système passe ses routes en revue. Pour chacune, il compare ce qu’elle fait gagner (son trafic, multiplié par le détour qu’elle évite) à ce qu’elle coûte (sa largeur et son forfait). Si elle coûte nettement plus, il la ferme, et le trafic prend le détour. La liaison n’est pas oubliée : elle retourne en réserve, et pourra être reconstruite." }),
        h("p", { text: "Exemple : une route de largeur 2 coûte " + fr(2 * P0 + F0, 3) + " par étape. Si le détour ne coûte que 0,2 d’effort de plus à chaque passage, il faut qu’elle serve au moins une fois toutes les " + Math.round(0.2 / (2 * P0 + F0)) + " étapes pour valoir son coût." }),
        h("p", { text: "La taille du réseau n’est donc plus fixée d’avance : elle découle de ces deux prix. Le plafond reste une limite de capacité, que la largeur totale ne dépasse jamais. La jauge « Réseau », en haut, montre la largeur gardée et le plafond." }),
        REF && REF.prix && REF.prix.length ? [h("p", { text: "Mesuré sur " + REF.protocole.mondesBalayages + " mondes : ce que le système garde selon le prix de la largeur." }), figPrix()] : null,
        REF && REF.forfait && REF.forfait.length ? [h("p", { text: "Et selon le forfait par route :" }), figForfait()] : null,
      ]),
      aide("regles", "Quelles sont les autres règles d’entretien ? Qu’est-ce que l’élagage dur ?", [
        h("p", { text: "Quatre autres règles sont proposées, pour comparer. Elles ne jugent pas les routes une à une : elles fixent une largeur totale à ne pas dépasser, puis décident à qui reprendre de la largeur quand elle l’est. Cette limite est le plafond, ou moins : le système la baisse tant que sa dernière unité de largeur rapporte moins qu’elle ne coûte." }),
        liste("ul", [
          [h("b", { text: "Proportionnel. " }), "Toutes les routes perdent le même pourcentage. L’autoroute perd beaucoup, le sentier presque rien, et tout reste sur la carte."],
          [h("b", { text: "Priorité à l’usage. " }), "Les routes qui servent sont épargnées, les autres maigrissent vite."],
          [h("b", { text: "Le même pour toutes. " }), "On rabote les plus larges jusqu’à un niveau commun. Il n’y a plus d’autoroutes."],
          [h("b", { text: "Élagage dur. " }), "On supprime des routes entières, les moins utilisées d’abord. Une route supprimée disparaît de la carte ; si on en a besoin plus tard, il faut improviser."],
        ]),
        figEntretien(),
        h("p", { class: "muted", text: "Exemple : cinq routes, de la plus utilisée à la moins utilisée, et une limite de 8. Les chiffres sont calculés avec les règles de la maquette." }),
      ]),
      aide("taches", "Comment les tâches sont-elles choisies ?", [
        h("p", { text: "Par le monde, au hasard, sans tenir compte de ce que fait le système. Votre système et le témoin reçoivent exactement les mêmes." }),
        liste("ul", [
          "À la création du monde, " + nbHab + " tâches habituelles sont tirées : " + D.habituellesInternes + " par domaine, entre deux notions du même domaine (" + nbInt + " en tout), et " + D.habituellesTransversales + " entre deux notions de domaines différents.",
          "Chacune reçoit un poids tiré entre 0,5 et 1,5. Une tâche habituelle revient en moyenne toutes les " + Math.round(nbHab / (1 - D.nouveaute)) + " étapes ; dans un même monde, la plus fréquente revient deux à trois fois plus souvent que la plus rare.",
          "À chaque étape, " + Math.round(D.nouveaute * 100) + " fois sur 100, la tâche est inédite : deux notions de domaines différents, tirées au hasard. Sinon, c’est une des tâches habituelles, tirée selon son poids.",
          "Résultat : en moyenne, " + partDe(nbInt) + " % des tâches restent dans un même domaine, " + partDe(D.habituellesTransversales) + " % sont des tâches habituelles entre deux domaines, " + Math.round(D.nouveaute * 100) + " % sont inédites. D’un monde à l’autre, la première part varie de quelques points.",
          "Les tirages sont indépendants : une tâche n’en appelle pas une autre, et le système ne choisit jamais ce qu’on lui demande.",
          "Toutes les " + D.bascule + " étapes, le contexte change : " + D.remplacees + " des " + D.habituellesTransversales + " tâches habituelles entre domaines sont remplacées par de nouvelles ; les tâches dans un même domaine ne changent jamais. Pendant les " + D.fenetreIndices + " étapes qui précèdent, environ " + Math.round(D.fenetreIndices * D.tauxIndices) + " indices annoncent des tâches à venir ; " + Math.round(D.fiabilite * 10) + " sur 10 disent vrai.",
        ]),
        h("p", { text: "Ces proportions sont des réglages que j’ai choisis, pas des mesures. Les curseurs de la section « Le monde » en changent trois. Le partage entre tâches dans un domaine et tâches entre domaines, lui, est fixe. La liste des tâches de ce monde, avec la fréquence de chacune, est plus bas." }),
      ]),
      aide("cases", "À quoi servent les cases à cocher ?", [liste("ul", [
        [h("b", { text: "Recherche en cas de détour. " }), "Quand une tâche a dû passer par un troisième domaine, le système essaie de trouver une liaison directe. La plupart des essais échouent : une liaison sur dix seulement est possible."],
        [h("b", { text: "Exploration libre. " }), "Il essaie des liaisons au hasard, sans problème à résoudre."],
        [h("b", { text: "Projection et chantiers. " }), "Il calcule ce qu’une liaison trouvée rapporterait une fois construite. Si cela vaut le coup, il la construit sans attendre le trafic."],
        [h("b", { text: "Réserve. " }), "Il se souvient des liaisons trouvées mais pas construites, et des routes qu’il a fermées, sans payer de route pour elles. Sans elle, il les oublie et doit les retrouver."],
        [h("b", { text: "Anticipation. " }), "Il se sert des indices pour chercher et construire avant le changement de contexte."],
        [h("b", { text: "Fermeture de routes. " }), "Il ferme une route quand elle coûte plus que le détour qu’elle évite. Décochée, une route ne disparaît qu’en s’amincissant peu à peu."],
        [h("b", { text: "Plasticité. " }), "Ce qui sert s’élargit. Décochée, le réseau reste figé."],
      ])]),
      aide("mesure", "Que mesure-t-on ?", [
        h("p", { text: "Un seul chiffre compte : la dépense par étape, c’est-à-dire tout l’effort que le système dépense en moyenne à chaque étape. Plus elle est basse, mieux le réseau est organisé. Elle additionne trois postes :" }),
        lex([
          ["Tâches", "L’effort des trajets demandés."],
          ["Recherche", "L’effort dépensé à chercher (essais), construire (chantiers) et calculer (projections)."],
          ["Entretien", "Ce que coûtent les routes gardées : leur largeur totale multipliée par le prix, plus un forfait par route."],
        ]),
        h("p", { text: "Ce que la page affiche :" }),
        lex([
          ["Votre système", "Sa dépense par étape, en moyenne sur les 200 dernières étapes."],
          ["Témoin", "Un système jumeau qui reçoit les mêmes tâches et paie le même entretien, sans exploration libre, projection, réserve ni anticipation."],
          ["Écart", "La différence entre les deux. −10 % : votre système dépense 10 % de moins."],
          ["Tableau des postes", "Sous la courbe : ce que chacun dépense par poste, depuis le début."],
          ["Jauge", "La largeur totale des routes gardées, comparée au plafond."],
        ]),
        h("p", { text: "Le tableau « Retirer un mécanisme à la fois » va plus loin : il retire un mécanisme, refait tourner des mondes entiers et donne la dépense en plus. « +30 % » veut dire 30 % de dépense en plus sans ce mécanisme." }),
      ]),
      aide("essais", "Quatre essais pour voir par vous-même", [liste("ol", [
        ["Lancez en vitesse normale et regardez les routes empruntées s’épaissir, les autres s’amincir. ", h("span", { class: "row" }, bt("Lancer", { lancer: true }))],
        ["Passez l’entretien en élagage dur : des routes disparaissent et la courbe de dépense monte. ", h("span", { class: "row" }, bt("Élagage dur", { entretien: "elagage" }), bt("Revenir au juste prix", { entretien: "juste" }))],
        ["Changez le prix de la largeur et regardez la jauge « Réseau ». Gratuite, le réseau grossit jusqu’au plafond ; chère, il maigrit. ", h("span", { class: "row" }, bt("Gratuite", { prix: 0 }), bt("Prix de départ", { prix: P0 }), bt("Trois fois plus chère", { prix: Math.round(3000 * P0) / 1000 }))],
        ["Changez le forfait par route et suivez le nombre de routes dans le bloc « Ce qui se passe ». Il bouge peu ; c’est la dépense qui change. ", h("span", { class: "row" }, bt("Sans forfait", { forfait: 0 }), bt("Forfait de départ", { forfait: F0 }), bt("Forfait double", { forfait: Math.round(2000 * F0) / 1000 }))],
      ])]));
  }

  /* ---- les tâches : celle qui vient de passer, et la liste de ce monde ---- */
  function mqTacheLive() {
    const r = mq.refs, d = mq.derniere;
    if (!d) { r.tache.replaceChildren(h("p", { class: "muted", text: "Aucune tâche pour l’instant. Lancez la simulation, ou avancez d’une étape." })); return; }
    const c = d.sortie.chemin, nb = c.length - 1, t = d.ev.tache;
    r.tache.replaceChildren(...[
      h("p", null, h("b", { raw: "Relier " + nomCourt(t.a) + " et " + nomCourt(t.b) }), h("span", { raw: " · " + MQ_TYPES[t.type] })),
      h("p", { class: "muted", text: "Chemin : " + c.map(nomCourt).join(" → ") + " · " + nb + (nb > 1 ? " liaisons" : " liaison") + " · effort " + fr(d.sortie.effort) }),
      d.sortie.essai ? h("p", { class: "muted", text: "Essai : " + nomCourt(d.sortie.essai[0]) + " — " + nomCourt(d.sortie.essai[1]) + (d.sortie.trouvee ? ", liaison trouvée." : ", liaison impossible.") }) : null,
      d.ev.indice ? h("p", { class: "muted", text: "Indice : la tâche " + nomCourt(d.ev.indice.a) + " — " + nomCourt(d.ev.indice.b) + " est annoncée." }) : null,
      d.ev.bascule ? h("p", { class: "muted", text: "Le contexte vient de changer : des tâches habituelles ont été remplacées." }) : null,
    ].filter(Boolean));
  }
  function mqTaches() {
    const m = mq.monde, r = mq.refs, n = m.n, pt = mq.sys.stats.parType;
    const cle2 = [mq.graine, m.bascules.length, m.p.nouveaute, m.futures ? 1 : 0].join("|");
    if (cle2 !== mq.tachesCle || !r.taches.firstChild) {
      mq.tachesCle = cle2;
      const total = m.habituelles.reduce((s, x) => s + x.poids, 0), part = (x) => ((1 - m.p.nouveaute) * x.poids) / total, som = (l) => l.reduce((s, x) => s + part(x), 0);
      const ligne = (x) => h("button", { class: "pill", type: "button", title: "Revient en moyenne toutes les " + Math.round(1 / part(x)) + " étapes", onclick: () => select({ t: "tache", id: x.a + "-" + x.b }) },
        nomCourt(x.a) + " — " + nomCourt(x.b), h("span", { class: "muted", raw: fr(part(x) * 100, 1) + " %" }), m.recentes.has(MQ.cle(n, x.a, x.b)) ? h("span", { class: "badge", text: "nouvelle" }) : null);
      const int = m.habituelles.filter((x) => !x.transversale), tr = m.habituelles.filter((x) => x.transversale);
      r.taches.replaceChildren(h("div", { class: "idx" },
        h("div", { class: "grp" }, h("h3", { raw: "Dans un même domaine · " + int.length + " tâches · " + Math.round(som(int) * 100) + " % des étapes" }), int.map(ligne)),
        h("div", { class: "grp" }, h("h3", { raw: "Entre deux domaines · " + tr.length + " tâches · " + Math.round(som(tr) * 100) + " % des étapes" }), tr.map(ligne)),
        h("div", { class: "grp" }, h("h3", { raw: "Inédites · " + Math.round(m.p.nouveaute * 100) + " % des étapes" }), h("p", { class: "muted", text: "Deux notions de domaines différents, tirées au hasard à chaque fois." }))));
    }
    const tot = pt.interne[1] + pt.transversale[1] + pt.recente[1] + pt.inedite[1], pc = (x) => Math.round((100 * x) / tot) + " %";
    r.parts.textContent = tot ? typo("Observé depuis le début : " + pc(pt.interne[1]) + " dans un même domaine, " + pc(pt.transversale[1] + pt.recente[1]) + " habituelles entre deux domaines, " + pc(pt.inedite[1]) + " inédites.") : "Cliquez une tâche pour voir le chemin que le système prendrait.";
    r.avenir.textContent = m.prochaine === Infinity ? "Le contexte ne change jamais (réglage « Bascule du contexte »)."
      : typo("Prochaine bascule dans " + Math.max(0, m.prochaine - m.t) + " étapes." + (m.futures && m.futures.length ? " Des indices circulent. À venir, ce que le système ignore : " + m.futures.map((q) => nomCourt(q[0]) + " — " + nomCourt(q[1])).join(", ") + "." : ""));
  }
  function ficheTache(id) {
    const ab = id.split("-").map(Number), a = ab[0], b = ab[1], m = mq.monde, x = m.habituelles.find((t) => t.a === a && t.b === b);
    const total = m.habituelles.reduce((s, t) => s + t.poids, 0), part = x ? ((1 - m.p.nouveaute) * x.poids) / total : 0;
    const meme = m.dom[a] === m.dom[b], va = MQ.chemin(mq.sys, a, b), vb = MQ.chemin(mq.temoin, a, b);
    const trajet = (v) => v.noeuds.map(nomCourt).join(" → ") + " · " + (v.noeuds.length - 1) + (v.noeuds.length > 2 ? " liaisons" : " liaison") + " · effort " + fr(v.cout);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, (x ? "Tâche habituelle" : "Tâche") + " · " + (meme ? "dans un même domaine" : "entre deux domaines"), x && m.recentes.has(MQ.cle(m.n, a, b)) ? h("span", { class: "badge", text: "Nouvelle" }) : null),
      h("h2", null, nomNotion(a), h("span", { class: "arrow", raw: " — " }), nomNotion(b)),
      h("p", { class: "lead", text: x ? "Elle revient en moyenne une fois toutes les " + Math.round(1 / part) + " étapes, soit " + fr(part * 100, 1) + " % des étapes." : "Cette tâche ne fait plus partie des tâches habituelles : le contexte a changé depuis." }),
      h("div", { class: "bloc note" }, h("h3", { raw: "Si elle arrivait maintenant · étape " + m.t }),
        lex([["Votre système", trajet(va)], ["Témoin", trajet(vb)]])),
      h("p", { text: "Sur le schéma, les deux notions sont en bleu et le chemin de votre système est mis en évidence. Il change quand le réseau change : relancez la simulation, puis rouvrez cette fiche." }),
      h("p", { class: "muted", text: meme ? "Au mieux, une tâche dans un même domaine coûte 0,28 : une seule route, en autoroute." : "Une tâche entre deux domaines passe presque toujours par d’autres notions : ses deux bouts ne peuvent être reliés directement que si cette liaison fait partie des rares liaisons possibles." }),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(a) }) }, "← " + nomNotion(a)), h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(b) }) }, nomNotion(b) + " →")));
  }

  /* ---- comparer les variantes ---- */
  function mqComp() {
    const el = mq.refs && mq.refs.comp;
    if (!el) return;
    el.replaceChildren();
    const src = mq.comp || (REF && REF.variantes ? { lignes: REF.variantes, note: "Résultats de référence : " + REF.protocole.mondes + " mondes tirés au hasard, monde par défaut, prix de la largeur " + fr(REF.protocole.prix, 3) + ", forfait par route " + fr(REF.protocole.forfait, 3) + ", plafond " + REF.protocole.plafond + ". La dépense comprend l’entretien." } : null);
    if (src) {
      const max = Math.max(...src.lignes.map((l) => l.total));
      el.append(h("div", { class: "cmp", role: "table", "aria-label": "Dépense par étape selon la variante" },
        h("div", { class: "cmp-h", role: "row" }, h("span", { role: "columnheader", text: "Variante" }), h("span", { role: "columnheader", text: "Dépense" }), h("span", { role: "columnheader", text: "Écart" })),
        src.lignes.map((l, i) => h("div", { class: "cmp-r" + (i === 0 ? " ref" : ""), role: "row", title: l.nom + " : dépense " + fr(l.total, 3) + " par étape" + (l.maintien != null ? ", dont " + fr(l.maintien, 3) + " d’entretien" : "") + (i ? ", " + (l.ecart > 0 ? "+" : "−") + fr(Math.abs(l.ecart), 1) + " % par rapport au modèle complet" : "") },
          h("span", { role: "cell", text: l.nom }),
          h("span", { role: "cell", class: "barre" }, h("i", { style: "width:" + ((l.total / max) * 100).toFixed(1) + "%" }), h("em", { raw: fr(l.total, 2) })),
          h("span", { role: "cell", raw: i === 0 ? "réf." : (l.ecart > 0 ? "+" : "−") + fr(Math.abs(l.ecart), 1) + " %" })))),
        h("p", { class: "muted", text: src.note }));
    }
    const prog = h("span", { class: "muted" });
    el.append(h("div", { class: "row" }, h("button", { class: "btn small", type: "button", disabled: !!mq.job, onclick: () => mqComparer(prog) }, "Recalculer avec mes réglages"), prog));
    if (mq.job) mq.job.prog = prog;
  }
  function mqComparer(prog) {
    if (mq.job || !MQ) return;
    const vs = MQ.VARIANTES, mondes = 12, duree = 4000, rodage = 800, monde = Object.assign({}, mq.m), budget = mq.o.budget, prixEntretien = mq.o.prixEntretien, prixLiaison = mq.o.prixLiaison;
    const job = { i: 0, total: vs.length * mondes, brut: vs.map(() => []), prog };
    mq.job = job;
    const lot = () => {
      const t0 = performance.now();
      while (job.i < job.total && performance.now() - t0 < 28) { const g = 1 + Math.floor(job.i / vs.length), v = job.i % vs.length; job.brut[v].push(MQ.experience(g, Object.assign({ budget, prixEntretien, prixLiaison }, vs[v].o), monde, duree, rodage)); job.i++; }
      if (job.prog) job.prog.textContent = "Calcul : " + Math.round((100 * job.i) / job.total) + " %";
      if (job.i < job.total) { setTimeout(lot, 0); return; }
      const moy = (a) => a.reduce((s, x) => s + x, 0) / a.length;
      mq.comp = { lignes: vs.map((v, k) => ({ nom: v.nom, total: moy(job.brut[k].map((b) => b.total)), maintien: moy(job.brut[k].map((b) => b.maintien)), ecart: moy(job.brut[k].map((b, g) => (100 * (b.total - job.brut[0][g].total)) / job.brut[0][g].total)) })),
        note: mondes + " mondes, " + duree + " étapes chacun. Tâches inédites " + Math.round(monde.nouveaute * 100) + " %, bascule " + (monde.bascule ? "toutes les " + monde.bascule + " étapes" : "jamais") + ", fiabilité des indices " + Math.round(monde.fiabilite * 100) + " %, prix de la largeur " + fr(prixEntretien, 3) + ", forfait par route " + fr(prixLiaison, 3) + ", plafond " + budget + "." };
      mq.job = null;
      mqComp();
    };
    mqComp();
    setTimeout(lot, 30);
  }

  /* ---- ce que la maquette a mesuré pour une fonction du modèle ---- */
  const MQ_CONSTATS = {
    plasticite: [["fige", "Sans plasticité, le réseau reste figé"]],
    entretien: [["egal", "Avec le même entretien pour toutes les routes"], ["elagage", "En supprimant les routes les moins utilisées"], ["proportionnel", "Avec une érosion proportionnelle, au lieu de juger chaque route sur ce qu’elle rapporte"]],
    exploration: [["sans-exploration", "Sans exploration libre"], ["habitudes", "Sans aucune recherche de liaisons"]],
    curiosite: [["sans-exploration", "Sans exploration libre"]],
    projection: [["sans-projection", "Sans projection ni chantiers"]],
    anticipation: [["sans-anticipation", "Sans anticipation"]],
    reserve: [["sans-reserve", "Sans réserve"]],
  };
  function blocMaquette(f) {
    if (f.id === "budget" && REF && REF.prix && REF.prix.length) {
      const a = REF.prix[0], z = REF.prix[REF.prix.length - 1], d = REF.prix.find((x) => x.prix === REF.protocole.prix) || a, v = (x) => String(x).replace(".", ",");
      return h("div", { class: "bloc" }, h("h3", { text: "Dans la maquette" }),
        h("p", null, "Garder une route se paie, dans la même monnaie que l’effort des tâches : sa largeur (" + v(d.prix) + " par unité et par étape) et un forfait pour sa seule existence (" + v(REF.protocole.forfait) + " par route). À ces prix, le système garde ", h("b", { raw: fr(d.largeur, 0) + " de largeur en " + fr(d.routes, 0) + " routes" }), ", et l’entretien pèse " + Math.round((100 * d.maintien) / d.total) + " % de sa dépense."),
        h("p", { text: "Quand le prix passe de " + v(a.prix) + " à " + v(z.prix) + ", la largeur gardée passe de " + fr(a.largeur, 0) + " à " + fr(z.largeur, 0) + " : la taille du réseau découle du prix." }),
        h("p", { class: "muted", text: "Sur " + REF.protocole.mondesBalayages + " mondes simulés. Un jouet : le prix est un réglage que j’ai choisi, pas une mesure." }));
    }
    const liste = MQ_CONSTATS[f.id];
    if (!liste || !REF || !REF.variantes) return null;
    const lignes = liste.map((c) => { const v = REF.variantes.find((x) => x.id === c[0]); return v ? h("p", null, c[1] + " : ", h("b", { raw: (v.ecart > 0 ? "+" : "−") + fr(Math.abs(v.ecart), 1) + " %" }), " de dépense (± " + fr(v.err, 1) + "), et " + (v.apres > 0 ? "+" : "−") + fr(Math.abs(v.apres), 0) + " % juste après un changement de contexte.") : null; });
    return h("div", { class: "bloc" }, h("h3", { text: "Dans la maquette" }), lignes, h("p", { class: "muted", text: "Écart au modèle complet, sur " + REF.protocole.mondes + " mondes simulés. Un jouet : il dit dans quelles conditions le mécanisme paie, pas que le modèle est vrai." }));
  }

  /* ---- fiches ---- */
  function ficheNotion(i) {
    const m = mq.monde, s = mq.sys, n = s.n, hub = i % m.p.parDomaine === 0;
    const voies = mq.paires.filter((q) => (q[0] === i || q[1] === i) && s.w[MQ.cle(n, q[0], q[1])] > 0);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Domaine " + LETTRES[m.dom[i]], hub ? h("span", { class: "badge", text: "Carrefour" }) : null),
      h("h2", { text: nomNotion(i) }),
      h("p", { class: "lead", text: hub ? "Le carrefour de son domaine : les ponts connus au départ partent d’ici." : "Une notion parmi d’autres. Les tâches demandent de la relier à une autre, dans son domaine ou ailleurs." }),
      h("div", { class: "bloc note" }, h("h3", { raw: "Voies en ce moment · " + voies.length }), h("div", { class: "rels" }, voies.map((q) => {
        const j = q[0] === i ? q[1] : q[0], k = MQ.cle(n, q[0], q[1]);
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: String(k) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) }), h("span", { class: "vb", text: classeLargeur(s.w[k]) + " · largeur " + fr(s.w[k], 1) }));
      }))));
  }
  const classeLargeur = (w) => (w < 0.75 ? "Trace" : w < 1.5 ? "Sentier" : w < 2.5 ? "Route" : w < 3.5 ? "Voie renforcée" : "Autoroute");
  function ficheVoieMq(k) {
    const s = mq.sys, n = s.n, i = Math.floor(k / n), j = k % n, w = s.w[k], m = mq.monde;
    const ex = w > 0 ? MQ.examiner(s, i, j) : null, charge = mq.o.prixEntretien * w + mq.o.prixLiaison;
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Voie · " + (w > 0 ? classeLargeur(w) : "en chantier")),
      h("h2", null, nomNotion(i), h("span", { class: "arrow", raw: " — " }), nomNotion(j)),
      h("p", { class: "lead", text: m.dom[i] === m.dom[j] ? "Une voie à l’intérieur d’un domaine." : "Une liaison entre deux domaines : il a fallu la trouver avant de pouvoir l’emprunter." }),
      h("div", { class: "scores" },
        h("span", null, "Largeur"), h("span", { raw: fr(w, 2) + " sur 4" }),
        h("span", null, "Origine"), h("span", { text: MQ_ORIGINES[s.origine[k]] || "Réseau de départ" }),
        h("span", null, "Usage récent"), h("span", { raw: fr(s.u[k], 1) + " passages" }),
        h("span", null, "Entretien"), h("span", { raw: fr(charge, 3) + " par étape, dont " + fr(mq.o.prixLiaison, 3) + " de forfait" }),
        h("span", null, "Sa dernière unité de largeur"), h("span", { raw: w > 0 ? "rapporte " + fr(MQ.rapporte(s, k), 3) + ", coûte " + fr(mq.o.prixEntretien, 3) : "—" }),
        h("span", null, "Si on la fermait"), h("span", { raw: ex ? "détour de " + fr(ex.detour) + " par passage, au lieu de " + fr(ex.cout) : "—" }),
        h("span", null, "Ce qu’elle fait gagner"), h("span", { raw: ex ? fr(ex.gain, 3) + " par étape" : "—" }),
        h("span", null, "Chantier"), h("span", { text: s.reste[k] > 0 ? "en cours, jusqu’à la largeur " + fr(s.cible[k], 0) : "aucun" })),
      ex && charge > 0 ? h("p", { text: ex.protegee ? "Elle est récente ou en chantier : elle a encore le temps de faire ses preuves avant d’être passée en revue."
        : ex.gain * (1 + s.g.marge) >= charge ? "Détour compris, elle fait gagner assez pour ce qu’elle coûte : elle reste ouverte."
        : MQ.enRevue(s) ? "Détour compris, elle coûte plus qu’elle ne fait gagner : à la prochaine revue, elle sera fermée, et la liaison retournera en réserve."
        : "Détour compris, elle coûte plus qu’elle ne fait gagner. La fermeture de routes n’est pas en service : elle reste." }) : null,
      w > 0 && mq.o.prixEntretien > 0 ? h("p", { text: MQ.rapporte(s, k) >= mq.o.prixEntretien ? "En ce moment, cette route vaut son entretien : son trafic récent rapporte plus que sa largeur ne coûte." : s.valeur[k] > 0.5 ? "En ce moment, son trafic ne couvre pas son entretien, mais elle vient d’être construite : elle est épargnée le temps de faire ses preuves." : "En ce moment, son trafic ne couvre pas son entretien. Avec la règle « au juste prix », elle rétrécit jusqu’à ce que ce soit le cas, ou jusqu’à s’effacer." }) : null,
      h("p", { class: "muted", text: "Ces valeurs sont celles de l’étape " + mq.monde.t + ". Elles changent tant que la simulation tourne." }),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(i) }) }, "← " + nomNotion(i)), h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(j) }) }, nomNotion(j) + " →")));
  }
  function legendeMaquette() {
    const grp = (...k) => h("div", { class: "grp" }, k);
    elLegend.append(
      grp(it(glyph("w4"), "réseau de départ"), it(glyph("w4", "c"), "trouvée par exploration"), it(glyph("w4", "a"), "construite par chantier")), h("span", { class: "sep" }),
      grp(it(glyph("dash", "b"), "chantier en cours"), it(glyph("dot", "n"), "tâche"), it(glyph("dot", "c"), "essai")));
  }
