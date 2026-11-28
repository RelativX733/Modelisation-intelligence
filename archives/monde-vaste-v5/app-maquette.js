  /* ==========================================================================
     SCÈNE 4 — LA MAQUETTE : les règles du réseau, en marche, dans un monde vaste
     (fragment inséré dans app.js à l'assemblage ; utilise MAQUETTE, source/maquette.js)
     ========================================================================== */
  const MQ = typeof MAQUETTE !== "undefined" ? MAQUETTE : null;
  const REF = typeof RESULTATS !== "undefined" ? RESULTATS : null;
  const MQ_TAILLES = [[20, 12], [40, 12], [80, 12], [160, 12]];
  const mq = { graine: 1, taille: 2, joue: false, vitesse: 1, monde: null, sys: null, temoin: null, o: null, m: null, acc: 0, fen: 400, pasSerie: 40, compterLibre: true,
    fenA: [], fenB: [], somA: 0, somB: 0, serie: [], refs: null, vu: 0, survol: -1, derniere: null, libre: null, ouverts: new Set(["voir"]), cleBesoins: "",
    traits: [], vecs: [], gN: null, gE: null, halo: null, labFoyer: null, capE: 0 };
  const MQ_VITESSES = [{ nom: "Lente", n: 6 }, { nom: "Normale", n: 40 }, { nom: "Rapide", n: 300 }, { nom: "Très rapide", n: 1500 }];
  const MQ_TEMOIN = { tatonnement: 0, exploration: 0, divagation: 0, anticipation: false };
  const MQ_ORIGINES = ["Réseau de départ", "", "Trouvée par l’activité libre", "Construite par un chantier"];
  const MQ_ENTRETIENS = [["juste", "Au juste prix"], ["proportionnel", "Érosion proportionnelle"], ["selectif", "Priorité à l’usage"], ["egal", "La même largeur pour toutes"], ["elagage", "Élagage dur"]];
  const MQ_FORMES = { divagation: "en divaguant", exploration: "en explorant au hasard", tatonnement: "en tâtonnant", indice: "sur un indice" };
  const MQ_PARTAGES = [[0, "Aucune : domaines étanches"], [0.05, "Une sur vingt"], [0.15, "Une sur sept"], [0.3, "Près d’une sur trois"]];
  const MQ_REGULATEURS = ["dosage", "curiosite", "metacognition", "metaapprentissage", "metaplasticite"];
  const MQ_FONCTIONS = { representations: 1, connexions: 1, plasticite: 1, restructuration: 1, consolidation: 1, entretien: 1, reserve: 1, routage: 1, exploration: 1, projection: 1, anticipation: 1, curiosite: 1, dosage: 1, metacognition: 1, metaapprentissage: 1, metaplasticite: 1, budget: 1 };
  const MQ_TYPES = { interne: "d’un même domaine", transversale: "de plusieurs domaines", recente: "de plusieurs domaines, besoin récent", inedite: "de plusieurs domaines, demande inédite" };
  const fr = (x, n) => (Number.isFinite(x) ? x.toFixed(n == null ? 2 : n).replace(".", ",") : "—");
  const milliers = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const pcent = (v) => Math.round(v * 100) + " %";
  // tout ce que le système dépense : les tâches, l'activité libre (si on la compte), les chantiers et l'entretien
  const effortCumule = (s) => { const x = s.stats; return x.effortTaches + (mq.compterLibre ? x.effortTatonnement + x.effortExploration + x.effortDivagation : 0) + x.effortChantier + x.effortEvaluation + x.effortLargeur + x.effortForfait; };
  const nomDomaine = (d) => (d < 26 ? "" : String.fromCharCode(64 + Math.floor(d / 26))) + String.fromCharCode(65 + (d % 26));
  // une notion créée par le système n'appartient à aucun domaine : elle porte son numéro de naissance
  const estIdee = (i) => i >= mq.monde.n;
  const ideeDe = (i) => mq.sys.cree.get(i);
  const nomCourt = (i) => (estIdee(i) ? "idée " + (ideeDe(i) ? ideeDe(i).num : "oubliée") : nomDomaine(mq.monde.dom[i]) + (1 + (i % mq.monde.P)));
  const nomNotion = (i) => (estIdee(i) ? "Idée " + (ideeDe(i) ? ideeDe(i).num : "oubliée") : "Notion " + nomCourt(i));
  const enumerer = (l, max) => (l.length <= (max || 6) ? l.map(nomCourt).join(" · ") : l.slice(0, (max || 6) - 1).map(nomCourt).join(" · ") + " · … (" + l.length + ")");
  const pctFin = (v) => (v > 0 && v < 0.01 ? fr(100 * v, 1) : fr(100 * v, 0)) + " %";
  const classeLargeur = (w) => (w < 0.75 ? "Trace" : w < 1.5 ? "Sentier" : w < 2.5 ? "Route" : w < 3.5 ? "Voie renforcée" : "Autoroute");
  const enTours = (pas) => pas / mq.monde.tour;

  function mqInit(nouveau) {
    if (!MQ) return;
    if (nouveau) mq.graine = 1 + Math.floor(Math.random() * 9000);
    const D = MQ.DEFAUTS.monde;
    if (!mq.o) mq.o = Object.assign({}, MQ.DEFAUTS.systeme);
    if (!mq.m) mq.m = { nouveaute: D.nouveaute, focus: D.focus, vie: D.vie, fiabilite: D.fiabilite, ampleur: D.ampleur, partage: D.partage, voisins: D.voisins };
    const t = MQ_TAILLES[mq.taille];
    mq.monde = MQ.creerMonde(mq.graine, Object.assign({ domaines: t[0], parDomaine: t[1] }, mq.m));
    mq.sys = MQ.creerSysteme(mq.monde, mq.o, null, mq.graine);
    mq.sys.o = mq.o;                                   // les réglages restent modifiables en cours de route
    // le témoin : le même système, sans aucune activité libre. Il consacre tout aux demandes.
    mq.temoin = MQ.creerSysteme(mq.monde, Object.assign({}, mq.o, MQ_TEMOIN), null, mq.graine);
    mq.fen = Math.max(60, Math.round(2 * mq.monde.tour)); mq.pasSerie = Math.max(4, Math.round(mq.monde.tour / 6));
    mq.fenA = []; mq.fenB = []; mq.somA = 0; mq.somB = 0; mq.serie = []; mq.acc = 0;
    mq.derniere = null; mq.libre = null; mq.cleBesoins = ""; mq.traits = [];
  }
  /* Les réglages que le témoin partage avec votre système : tout, sauf l'activité libre. */
  function mqTemoin() { for (const k of ["entretien", "prixLargeur", "forfait", "plafond", "plasticite", "fermeture", "projection", "reserve", "carrefours", "capTraitement", "capDistribution", "consolidation", "metaplasticite"]) mq.temoin.o[k] = mq.o[k]; }
  /* Les notions créées n'ont pas de place fixe : on la relit dans leur fiche. */
  function mqPlacer() { const s = mq.sys; for (const z of s.crees) { const p = s.cree.get(z).pos; mq.vecs[z].set(p[0], p[1], p[2]); } }
  function mqPas(montrer) {
    const ev = MQ.evenement(mq.monde), a0 = effortCumule(mq.sys), b0 = effortCumule(mq.temoin);
    const sortie = MQ.pas(mq.sys, ev);
    MQ.pas(mq.temoin, ev);
    mq.derniere = { ev, sortie };
    // la dernière activité libre : on note les noms tout de suite, une idée pouvant être oubliée plus tard
    if (sortie.marche || sortie.essai) {
      const bouts = sortie.marche ? [sortie.marche[0], sortie.marche[sortie.marche.length - 1]] : sortie.essai, f = sortie.idee >= 0 ? mq.sys.cree.get(sortie.idee) : null;
      mq.libre = { t: mq.monde.t, marche: !!sortie.marche, longueur: sortie.marche ? sortie.marche.length - 1 : 0, essai: !!sortie.essai, trouvee: sortie.trouvee, idee: f ? f.num : 0, noms: bouts.map(nomCourt) };
    }
    const a = effortCumule(mq.sys) - a0, b = effortCumule(mq.temoin) - b0;
    mq.fenA.push(a); mq.fenB.push(b); mq.somA += a; mq.somB += b;
    if (mq.fenA.length > mq.fen) { mq.somA -= mq.fenA.shift(); mq.somB -= mq.fenB.shift(); }
    if (mq.monde.t % mq.pasSerie === 0) { mq.serie.push({ t: enTours(mq.monde.t), a: mq.somA / mq.fenA.length, b: mq.somB / mq.fenB.length }); if (mq.serie.length > 420) mq.serie.shift(); }
    if (montrer && G.ready) mqTraits(sortie);
  }
  function tickMaquette(dt) {
    if (!mq.joue || !mq.sys) return mq.traits.length > 0;
    const v = MQ_VITESSES[mq.vitesse];
    mq.acc += dt * v.n;
    let n = Math.floor(mq.acc);
    mq.acc -= n;
    n = Math.min(n, 60);
    for (let i = 0; i < n; i++) mqPas(v.n <= 40);
    if (n) { styleMaquette(); mqLive(false); }
    return true;
  }
  function mqJouer(oui) { mq.joue = oui; if (oui) { lastT = 0; request(); } renderTools(); mqLive(true); }

  /* ---- la scène : des centaines de points et de traits, dessinés d'un bloc ---- */
  const mqTmp = { m: null, q: null, s: null, a: null, y: null, c: null };
  function buildMaquette() {
    if (!MQ) return;
    if (!mq.sys) mqInit(false);
    const m = mq.monde, n = m.n, N = mq.sys.N;                       // N : les notions du monde, plus la place pour celles que le système créera
    if (!mqTmp.m) { mqTmp.m = new THREE.Matrix4(); mqTmp.q = new THREE.Quaternion(); mqTmp.s = new THREE.Vector3(); mqTmp.a = new THREE.Vector3(); mqTmp.y = new THREE.Vector3(0, 1, 0); mqTmp.c = new THREE.Color(); }
    mq.vecs = [];
    for (let i = 0; i < N; i++) mq.vecs.push(i < n ? new THREE.Vector3(m.pos[i][0], m.pos[i][1], m.pos[i][2]) : new THREE.Vector3());
    mq.gN = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
    mq.gN.frustumCulled = false;
    for (let i = 0; i < N; i++) mq.gN.setColorAt(i, T["ink-2"]);
    world.add(mq.gN);
    mq.capE = Math.max(1500, n * 7);
    mq.gE = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 5, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff }), mq.capE);
    mq.gE.frustumCulled = false; mq.gE.count = 0;
    mq.gE.setColorAt(0, T["ink-3"]);
    world.add(mq.gE);
    mq.halo = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.MeshBasicMaterial({ color: T["ink-3"].clone(), transparent: true, opacity: 0.1, depthWrite: false }));
    mq.halo.renderOrder = -1;
    world.add(mq.halo);
    mq.labFoyer = addLabel({ text: "Foyer", pos: new THREE.Vector3(), zone: "ink", cls: "zone" });
    mq.traits = [];
    CAMS.maquette.r = clamp(3.25 * Math.sqrt(m.D) * 2.9, 20, 165);
  }
  function styleMaquette() {
    if (!mq.sys || !G.ready || !mq.gE) return;
    const s = mq.sys, m = mq.monde, n = s.n, N = s.N, V = mq.vecs, tm = mqTmp, bg = T.bg;
    mqPlacer();
    const selN = st.sel && st.sel.t === "notion" ? +st.sel.id : -1, selK = st.sel && st.sel.t === "voie-mq" ? +st.sel.id : -1;
    // un besoin sélectionné : on montre le chemin que le système prendrait maintenant, d'une notion à la suivante
    const besoin = st.sel && st.sel.t === "tache" ? m.taches.find((q) => q.id === +st.sel.id) : null;
    let surChemin = null, bouts = null;
    if (besoin) {
      surChemin = new Set(); bouts = new Set(besoin.notions);
      for (let x = 0; x + 1 < besoin.notions.length; x++) for (const e of MQ.chemin(s, besoin.notions[x], besoin.notions[x + 1], -1, false).liens) surChemin.add(e);
    }
    const focus = selN >= 0 || selK >= 0 || !!besoin;
    let c = 0;
    const fin = clamp(19 / m.rayon, 0.55, 1), loin = 1.5 * m.rayon;     // dans un monde vaste, les routes sont dessinées plus fines, et les plus longues s'estompent
    const poser = (e, w, col, fort) => {
      if (c >= mq.capE) return;
      const A = V[s.la[e]], B = V[s.lb[e]], r = (0.03 + 0.05 * Math.max(w, 0.3)) * (fort ? 1.5 : 1) * fin;
      tm.a.subVectors(B, A);
      const len = tm.a.length();
      tm.q.setFromUnitVectors(tm.y, tm.a.multiplyScalar(1 / len));
      tm.s.set(r, len, r);
      tm.a.addVectors(A, B).multiplyScalar(0.5);
      tm.m.compose(tm.a, tm.q, tm.s);
      mq.gE.setMatrixAt(c, tm.m); mq.gE.setColorAt(c, col); c++;
    };
    for (const e of s.routes) {
      const w = s.w[e], chantier = s.reste[e] > 0, k = s.la[e] * N + s.lb[e], surC = !!surChemin && surChemin.has(e);
      const base = surC ? T.ink : chantier ? T.b : s.origine[e] === 3 ? T.a : s.origine[e] === 2 ? T.c : T["ink-3"];
      const touche = surC || k === selK || s.la[e] === selN || s.lb[e] === selN;
      // une voie étroite s'estompe dans le fond ; le reste aussi quand on regarde un élément précis
      let force = base === T["ink-3"] ? 0.3 + Math.min(4, w) * 0.16 : 0.62 + Math.min(4, w) * 0.095;
      if (focus) force = touche ? 1 : force * 0.3;
      else force *= 1 - 0.55 * Math.min(1, V[s.la[e]].distanceTo(V[s.lb[e]]) / loin);
      tm.c.copy(bg).lerp(base, clamp(force, 0, 1));
      poser(e, w, tm.c, touche && focus);
    }
    if (surChemin) for (const e of surChemin) if (s.w[e] <= 0) poser(e, 0.3, T.ink, true);      // une liaison sans route, qu'il faudrait improviser
    mq.gE.count = c;
    mq.gE.instanceMatrix.needsUpdate = true;
    if (mq.gE.instanceColor) mq.gE.instanceColor.needsUpdate = true;
    // les notions : celles du foyer ressortent, les carrefours sont plus gros
    const foyer = m.foyer;
    ringSel.visible = false;
    for (let i = 0; i < n; i++) {
      const hub = i % m.P === 0, sel = i === selN, bout = !!bouts && bouts.has(i), auFoyer = m.dom[i] === foyer;
      const charge = s.o.carrefours ? MQ.chargeDe(s, i) / s.o.capTraitement : 0;          // sa charge, en part de sa capacité de traitement
      const r = (hub ? 0.36 : 0.19) * (1 + 0.7 * Math.min(1.6, charge)) * (sel ? 1.5 : bout ? 1.9 : 1);
      tm.s.set(r, r, r); tm.q.identity();
      tm.m.compose(V[i], tm.q, tm.s);
      mq.gN.setMatrixAt(i, tm.m);
      tm.c.copy(bg).lerp(bout ? T.b : T.ink, bout || sel ? 1 : focus ? 0.3 : charge > 1 || auFoyer ? 0.95 : 0.55);
      mq.gN.setColorAt(i, tm.c);
      if (sel) { ringSel.visible = true; ringSel.position.copy(V[i]); ringSel.scale.setScalar(r * 1.25); }
    }
    // les notions créées : un point pâle tant qu'elles n'ont aucune route, puis d'autant plus gros qu'elles en ont
    for (let z = n; z < N; z++) {
      tm.q.identity();
      if (!s.cree.has(z)) { tm.s.set(0, 0, 0); tm.m.compose(V[z], tm.q, tm.s); mq.gN.setMatrixAt(z, tm.m); continue; }
      let voies = 0;
      for (const e of s.adj[z]) if (s.w[e] > 0 || s.reste[e] > 0) voies++;
      const sel = z === selN, r = (voies ? 0.3 + 0.045 * Math.min(voies, 14) : 0.12) * (sel ? 1.4 : 1);
      tm.s.set(r, r, r);
      tm.m.compose(V[z], tm.q, tm.s);
      mq.gN.setMatrixAt(z, tm.m);
      tm.c.copy(bg).lerp(T.c, sel ? 1 : focus ? (voies ? 0.4 : 0.15) : voies ? 1 : 0.4);
      mq.gN.setColorAt(z, tm.c);
      if (sel) { ringSel.visible = true; ringSel.position.copy(V[z]); ringSel.scale.setScalar(r * 1.25); }
    }
    mq.gN.instanceMatrix.needsUpdate = true;
    if (mq.gN.instanceColor) mq.gN.instanceColor.needsUpdate = true;
    const cf = m.centres[foyer];
    mq.halo.position.set(cf[0], cf[1], cf[2]); mq.halo.scale.setScalar(3.1);
    mq.halo.visible = !focus;
    mq.labFoyer.pos.set(cf[0], cf[1] + 3.6, cf[2]);
    setLabelText(mq.labFoyer, "Foyer · domaine " + nomDomaine(foyer));
  }
  /* Ce qui circule : une demande (billes claires), une marche libre (traîne orange), un essai (bille orange),
     une idée qui naît (les notions qu'elle réunit convergent vers elle). */
  function mqTrait(noeuds, o) {
    const pts = noeuds.map((i) => mq.vecs[i]), cum = [0];
    for (let x = 1; x < pts.length; x++) cum.push(cum[x - 1] + pts[x].distanceTo(pts[x - 1]));
    if (cum[cum.length - 1] <= 0) return;
    mq.traits.push({ pts, cum, t0: clock, dur: o.dur, color: o.color, radius: o.radius, nb: o.nb || 3, ecart: o.ecart || 0.07 });
    if (mq.traits.length > 90) mq.traits.shift();
  }
  function mqTraits(sortie) {
    const s = mq.sys, vivant = (l) => l.every((i) => i < s.n || s.cree.has(i));
    mqPlacer();
    if (sortie.chemin && sortie.chemin.length > 1 && vivant(sortie.chemin)) mqTrait(sortie.chemin, { dur: 0.45 + 0.1 * sortie.chemin.length, color: T.ink, radius: sortie.focal ? 0.3 : 0.24, nb: Math.min(8, 2 + sortie.notions.length) });
    if (sortie.marche && sortie.marche.length > 1 && vivant(sortie.marche)) mqTrait(sortie.marche, { dur: 0.9 + 0.3 * sortie.marche.length, color: T.c, radius: 0.17, nb: 6, ecart: 0.05 });
    if (sortie.essai && vivant(sortie.essai)) mqTrait(sortie.essai, { dur: 0.8, color: T.c, radius: sortie.trouvee ? 0.42 : 0.24, nb: 1 });
    if (sortie.idee >= 0 && s.cree.has(sortie.idee)) for (const p of s.cree.get(sortie.idee).origine.slice(0, 7)) if (p < s.n || s.cree.has(p)) mqTrait([p, sortie.idee], { dur: 1.1, color: T.c, radius: 0.34, nb: 2, ecart: 0.12 });
  }
  function mqParticules(i, max) {
    for (let x = mq.traits.length - 1; x >= 0; x--) {
      const p = mq.traits[x], f0 = (clock - p.t0) / p.dur;
      if (f0 >= 1 + p.nb * p.ecart) { mq.traits.splice(x, 1); continue; }
      if (!st.anim) continue;
      const total = p.cum[p.cum.length - 1];
      for (let k = 0; k < p.nb && i < max; k++) {
        const f1 = f0 - k * p.ecart;
        if (f1 < 0 || f1 > 1) continue;
        const d = f1 * total;
        let sg = 1;
        while (sg < p.cum.length - 1 && d > p.cum[sg]) sg++;
        const u = clamp((d - p.cum[sg - 1]) / (p.cum[sg] - p.cum[sg - 1] || 1), 0, 1);
        tmpP.v.lerpVectors(p.pts[sg - 1], p.pts[sg], u);
        tmpP.s.setScalar(p.radius * (1 - k * (0.5 / p.nb)));
        tmpP.m.compose(tmpP.v, tmpP.q, tmpP.s);
        pMesh.setMatrixAt(i, tmpP.m);
        pMesh.setColorAt(i, p.color);
        i++;
      }
    }
    return i;
  }
  /* Ce qu'il y a sous le pointeur : une notion, sinon une voie. */
  function mqPickAt(x, y, touch) {
    if (!mq.sys) return null;
    const s = mq.sys, n = s.n, N = s.N, V = mq.vecs;
    let best = -1, bd = touch ? 22 : 11;
    const ecran = new Array(N);
    for (let i = 0; i < N; i++) {
      if (i >= n && !s.cree.has(i)) continue;                         // une place libre : aucune notion créée ici
      const p = toScreen(V[i]); ecran[i] = p;
      if (p.z < -1 || p.z > 1) continue;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) return { node: { kind: "notion", id: String(best) } };
    let be = -1, ed = touch ? 12 : 6;
    for (const e of s.routes) {
      const A = ecran[s.la[e]], B = ecran[s.lb[e]];
      if (A.z < -1 || A.z > 1 || B.z < -1 || B.z > 1) continue;
      const dx = B.x - A.x, dy = B.y - A.y, l2 = dx * dx + dy * dy || 1, tt = clamp(((x - A.x) * dx + (y - A.y) * dy) / l2, 0, 1);
      const d = Math.hypot(A.x + tt * dx - x, A.y + tt * dy - y);
      if (d < ed) { ed = d; be = e; }
    }
    return be >= 0 ? { edge: { kind: "voie-mq", id: String(s.la[be] * N + s.lb[be]) } } : null;
  }
  function mqDecrire(sel) {
    const s = mq.sys, N = s.N;
    if (sel.t === "notion") {
      const i = +sel.id;
      if (estIdee(i)) { const f = ideeDe(i); return [nomNotion(i), f ? "Notion créée " + MQ_FORMES[f.forme] : "Notion créée, oubliée depuis"]; }
      return [nomNotion(i), "Domaine " + nomDomaine(mq.monde.dom[i]) + (i % mq.monde.P === 0 ? " · carrefour" : "")];
    }
    if (sel.t === "voie-mq") { const k = +sel.id, i = Math.floor(k / N), j = k % N, e = MQ.connue(s, i, j); return [nomNotion(i) + " — " + nomNotion(j), e === undefined ? "Liaison oubliée" : (s.w[e] > 0 ? classeLargeur(s.w[e]) : "Sans route") + (s.origine[e] ? " · " + MQ_ORIGINES[s.origine[e]].toLowerCase() : "")]; }
    return null;
  }

  /* ---- la barre d'outils ---- */
  function toolsMaquette() {
    if (!MQ) { elTools.append(h("span", { class: "muted", text: "La maquette n’a pas pu se charger." })); return; }
    const vit = h("select", { id: "mq-vitesse", "aria-label": "Vitesse de la simulation", onchange: (e) => { mq.vitesse = +e.target.value; } }, MQ_VITESSES.map((v, i) => h("option", { value: i }, v.nom)));
    vit.value = mq.vitesse;
    const etape = h("span", { class: "count" }), val = h("span", { class: "val" }), g = h("div", { class: "gauge", title: "Largeur totale des routes que le système garde, le plafond qu’elle ne peut pas dépasser, le nombre de routes et le nombre de notions créées qui ont une route." }, h("span", { class: "label", text: "Réseau" }), val);
    elTools.append(
      h("div", { class: "stepper mq" },
        h("button", { class: "btn small primary", type: "button", id: "mq-jouer", onclick: () => mqJouer(!mq.joue) }, mq.joue ? "❚❚ Pause" : "▶ Lancer"),
        h("button", { class: "btn small", type: "button", title: "Avancer d’un pas", disabled: mq.joue, onclick: () => { mqPas(true); styleMaquette(); mqLive(true); request(); } }, "Un pas"),
        h("button", { class: "btn small", type: "button", title: "Avancer d’un tour entier", disabled: mq.joue, onclick: () => { const nb = Math.round(mq.monde.tour); for (let i = 0; i < nb; i++) mqPas(i > nb - 12); styleMaquette(); mqLive(true); request(); } }, "Un tour"),
        h("label", { class: "field", for: "mq-vitesse" }, h("span", { class: "label", text: "Vitesse" }), vit),
        h("button", { class: "btn small", type: "button", title: "Tirer un autre monde au hasard et repartir de zéro", onclick: () => { mqInit(true); mq.refs = null; st.sel = null; buildScene(); refresh(); } }, "Nouveau monde"),
        etape),
      h("span", { class: "spacer" }), g);
    mq.outils = { etape, val };
    mqLive(true);
  }

  /* ---- les chiffres et la courbe, mis à jour pendant que la simulation tourne ---- */
  function mqLive(force) {
    if (!mq.sys) return;
    const now = performance.now();
    if (!force && now - mq.vu < 180) return;
    mq.vu = now;
    const s = mq.sys, m = mq.monde, o = mq.outils, r = mq.refs;
    if (o && o.etape.isConnected) {
      o.etape.textContent = typo("tour " + fr(enTours(m.t), 1) + " · pas " + milliers(m.t));
      o.val.textContent = typo(milliers(s.largeurTotale) + " sur " + milliers(MQ.plafondDe(s)) + " · " + milliers(s.routes.length) + " routes · " + s.reliees.length + (s.reliees.length > 1 ? " idées" : " idée"));
    }
    if (!r || !r.racine.isConnected) return;
    r.jouer.textContent = mq.joue ? "❚❚ Mettre en pause" : "▶ Lancer la simulation";
    const a = mq.fenA.length ? mq.somA / mq.fenA.length : NaN, b = mq.fenB.length ? mq.somB / mq.fenB.length : NaN;
    r.a.textContent = fr(a); r.b.textContent = fr(b);
    r.e.textContent = Number.isFinite(a) && b > 0 ? (a <= b ? "−" : "+") + fr(Math.abs((100 * (a - b)) / b), 0) + " %" : "—";
    const A = MQ.bilan(s), B = MQ.bilan(mq.temoin), cl = MQ.classes(s), st2 = s.stats, T0 = m.tour;
    mqDepense(A, B);
    const ligne = (nom, val) => [h("span", null, nom), h("span", { raw: val })];
    const cr = st2.creations, ga = st2.gardees, nees = cr.divagation + cr.exploration + cr.tatonnement, juste = mq.o.entretien === "juste";
    r.compteurs.replaceChildren(
      ...ligne("Demandes traitées", milliers(st2.etapes)), ...ligne("Notions réunies", milliers(st2.notionsReunies) + (st2.etapes ? " · " + fr(st2.notionsReunies / st2.etapes, 1) + " par demande" : "")),
      ...ligne("dont demandes du foyer", st2.etapes ? pcent(st2.focal[1] / st2.etapes) : "—"),
      ...ligne("Marches libres", milliers(st2.marches)),
      ...ligne("Essais : tâtonnement", milliers(st2.essais.tatonnement + st2.essais.indice) + " · " + (st2.trouvees.tatonnement + st2.trouvees.indice) + " trouvées"),
      ...ligne("Essais : au hasard", milliers(st2.essais.exploration) + " · " + st2.trouvees.exploration + " trouvées"),
      ...ligne("Essais : en divaguant", milliers(st2.essais.divagation) + " · " + st2.trouvees.divagation + " trouvées"),
      ...ligne("Idées nées", milliers(nees) + " · " + cr.divagation + " en divaguant, " + cr.exploration + " en explorant" + (cr.tatonnement ? ", " + cr.tatonnement + " en tâtonnant" : "")),
      ...ligne("dont ont reçu une route", String(ga.divagation + ga.exploration + ga.tatonnement)),
      ...ligne("Idées en mémoire", cl.idees + " · " + cl.ideesReliees + (cl.ideesReliees > 1 ? " reliées" : " reliée") + ", " + st2.effaces + " oubliées"),
      ...ligne("Notions qui se sont reliées à une idée", milliers(st2.articulations)),
      ...ligne("Domaines touchés par une idée reliée", porteeIdees()),
      ...ligne("Demandes passées par une idée", st2.etapes ? fr((100 * st2.parIdee) / st2.etapes, 1) + " %" : "—"),
      ...ligne("Chantiers ouverts", String(st2.chantiers)),
      ...ligne("dont sur un tâtonnement", String(st2.chantiersPar.tatonnement)), ...ligne("dont sur un essai au hasard", String(st2.chantiersPar.exploration)),
      ...ligne("dont sur une divagation", String(st2.chantiersPar.divagation)), ...ligne("dont sur un indice", String(st2.chantiersPar.indice)),
      ...ligne("dont sur une liaison ou une idée en réserve", String(st2.chantiersPar.reserve)),
      ...ligne("Liaisons en réserve", String(cl.enReserve)),
      ...(juste ? ligne("Routes fermées par décision", milliers(st2.fermetures)) : mq.o.entretien === "elagage" ? ligne("Routes supprimées par élagage", milliers(st2.elaguees)) : []),
      ...ligne("Routes : traces et sentiers", String(cl.trace + cl.sentier)), ...ligne("Routes : routes et plus", String(cl.route + cl.renforcee + cl.autoroute)),
      ...ligne("Largeur gardée", milliers(cl.largeur) + " · plafond " + milliers(cl.plafond) + (!juste && cl.limite < cl.plafond - 0.5 ? " · le système vise " + milliers(cl.limite) : "")),
      ...ligne("Entretien payé par tour", fr((mq.o.prixLargeur * cl.largeur + mq.o.forfait * cl.routes), 0)),
      ...ligne("dont largeur", fr(mq.o.prixLargeur * cl.largeur, 0)), ...ligne("dont forfaits", fr(mq.o.forfait * cl.routes, 0)),
      ...(mq.o.carrefours ? [...ligne("Notions au-delà de leur capacité de traitement", String(s.satures || 0)), ...ligne("Notions à leur limite de largeur", String(s.pleins || 0)),
        ...ligne("Effort dû à la charge des carrefours", fr(A.encombrement, 3) + " par pas")] : []),
      ...ligne("Dose de la part libre, en ce moment", mq.o.dosage ? "× " + fr(s.dose, 2) : "fixe"),
      ...ligne("Parts apprises", mq.o.metaapprentissage ? "tâtonner × " + fr(s.mult.tatonnement, 2) + " · explorer × " + fr(s.mult.exploration, 2) + " · divaguer × " + fr(s.mult.divagation, 2) + " · créer × " + fr(s.mult.creation, 2) : "fixes"),
      ...ligne("Ce que donnent ses projections", mq.o.metacognition ? fr(s.calib, 2) + " fois l’attendu · " + st2.calibrations + " vérifiées" : "non vérifié"),
      ...ligne("Paires de domaines où il ne cherche plus de liaison directe", mq.o.metacognition ? String(st2.renoncements) : "—"),
      ...ligne("Fiabilité estimée des indices", pcent(s.pChapeau)), ...ligne("Un tour", milliers(T0) + " pas"));
    mqActivite();
    mqBesoins();
    mqChart();
  }
  /* Combien de domaines une idée reliée touche-t-elle par ses routes ? En moyenne, et au plus. */
  function porteeIdees() {
    const s = mq.sys, m = mq.monde;
    let nb = 0, somme = 0, max = 0;
    for (const z of s.reliees) {
      const doms = new Set();
      for (const e of s.adj[z]) if (s.w[e] > 0) { const y = s.la[e] === z ? s.lb[e] : s.la[e]; if (y < s.n) doms.add(m.dom[y]); }
      if (doms.size) { nb++; somme += doms.size; if (doms.size > max) max = doms.size; }
    }
    return nb ? fr(somme / nb, 1) + " en moyenne · " + max + " au plus, sur " + m.D : "—";
  }
  /* Ce que chacun dépense par pas depuis le début, poste par poste. */
  function mqDepense(A, B) {
    const r = mq.refs;
    if (!mq.monde.t) { r.depense.replaceChildren(h("p", { class: "muted", text: "Lancez la simulation : les deux courbes se séparent au fil des tours." })); return; }
    const tot = (x) => x.total - (mq.compterLibre ? 0 : x.libre), max = Math.max(tot(A), tot(B), 1e-9);
    const cell = (v, fort) => h("span", { role: "cell", class: "c" + (fort ? " t" : "") }, h("em", { raw: fr(v) }), h("i", { style: "width:" + ((v / max) * 100).toFixed(0) + "%" }));
    const ligne = (nom, x) => [h("span", { role: "rowheader", text: nom }), cell(x.taches), cell(x.libre), cell(x.construction), cell(x.entretien), cell(tot(x), true)];
    r.depense.replaceChildren(
      h("div", { class: "fige", role: "table", "aria-label": "Dépense par pas depuis le début, poste par poste" },
        h("span", { role: "columnheader" }), ["Tâches", "Libre", "Chantiers", "Entretien", "Total"].map((t) => h("span", { role: "columnheader", class: "t", text: t })),
        ligne("Vous", A), ligne("Témoin", B)),
      h("p", { class: "muted", text: "Dépense par pas depuis le début. Chez vous, l’activité libre fait " + fr(100 * A.partLibre, 0) + " % de l’activité : " + fr(A.tatonnement, 3) + " à tâtonner, " + fr(A.exploration, 3) + " à explorer au hasard, " + fr(A.divagation, 3) + " à divaguer (dont " + fr(A.creation, 3) + " à former des notions nouvelles)." + (mq.compterLibre ? "" : " Elle n’est pas comptée dans le total.") }));
  }
  function mqChart() {
    const r = mq.refs, svg = r.svg, W = 340, H = 150, L = 30, Rr = 46, Tp = 8, Bt = 20, d = mq.serie;
    svg.replaceChildren();
    const x0 = d.length ? d[0].t : 0, x1 = Math.max(x0 + 20, d.length ? d[d.length - 1].t : 20);
    let ymin = Infinity, ymax = -Infinity;
    for (const p of d) { ymin = Math.min(ymin, p.a, p.b); ymax = Math.max(ymax, p.a, p.b); }
    if (!d.length) { ymin = 1; ymax = 2; }
    const pas = ymax - ymin > 0.8 ? 0.4 : ymax - ymin > 0.35 ? 0.2 : 0.1;
    ymin = Math.max(0, Math.floor((ymin - pas * 0.2) / pas) * pas); ymax = Math.ceil((ymax + pas * 0.2) / pas) * pas;
    if (ymax - ymin < pas * 2) ymax = ymin + pas * 2;
    const X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - Rr), Y = (v) => Tp + (1 - (v - ymin) / (ymax - ymin)) * (H - Tp - Bt);
    for (let g = 0; g <= 2; g++) {
      const v = ymin + ((ymax - ymin) * g) / 2, y = Y(v);
      svg.append(sv("path", { d: "M" + L + " " + y.toFixed(1) + " H" + (W - Rr), style: "stroke:var(--line);stroke-width:1;fill:none" }));
      const t = sv("text", { x: L - 5, y: (y + 3.5).toFixed(1), "text-anchor": "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = fr(v, 1); svg.append(t);
    }
    for (const lab of [x0, x1]) { const t = sv("text", { x: X(lab).toFixed(1), y: H - 6, "text-anchor": lab === x0 ? "start" : "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = "tour " + Math.round(lab); svg.append(t); }
    if (d.length < 2) { r.lecture.textContent = "Moyenne glissante sur deux tours, tout compris."; return; }
    const chemin = (k) => d.map((p, i) => (i ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(p[k]).toFixed(1)).join(" ");
    svg.append(sv("path", { d: chemin("b"), style: "stroke:var(--ink-3);stroke-width:1.6;fill:none;stroke-linejoin:round" }));
    svg.append(sv("path", { d: chemin("a"), style: "stroke:var(--b);stroke-width:2;fill:none;stroke-linejoin:round" }));
    const fin = d[d.length - 1];
    let ya = Y(fin.a), yb = Y(fin.b);
    if (Math.abs(ya - yb) < 11) { const mm = (ya + yb) / 2; if (ya <= yb) { ya = mm - 5.5; yb = mm + 5.5; } else { ya = mm + 5.5; yb = mm - 5.5; } }
    const ta = sv("text", { x: X(fin.t) + 5, y: (ya + 3.5).toFixed(1), style: "fill:var(--ink);font-size:11px;font-weight:600" }); ta.textContent = "vous"; svg.append(ta);
    const tb2 = sv("text", { x: X(fin.t) + 5, y: (yb + 3.5).toFixed(1), style: "fill:var(--ink-2);font-size:11px" }); tb2.textContent = "témoin"; svg.append(tb2);
    if (mq.survol >= 0 && mq.survol < d.length) {
      const p = d[mq.survol];
      svg.append(sv("path", { d: "M" + X(p.t).toFixed(1) + " " + Tp + " V" + (H - Bt), style: "stroke:var(--ink-2);stroke-width:1;fill:none" }));
      svg.append(sv("circle", { cx: X(p.t).toFixed(1), cy: Y(p.a).toFixed(1), r: 3.5, style: "fill:var(--b);stroke:var(--surface);stroke-width:1.5" }));
      svg.append(sv("circle", { cx: X(p.t).toFixed(1), cy: Y(p.b).toFixed(1), r: 3.5, style: "fill:var(--ink-3);stroke:var(--surface);stroke-width:1.5" }));
      r.lecture.textContent = "Tour " + fr(p.t, 1) + " : vous " + fr(p.a) + " · témoin " + fr(p.b);
    } else r.lecture.textContent = "Moyenne glissante sur deux tours, tout compris." + (ymin > 0 ? " L’échelle verticale ne part pas de zéro." : "");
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
    const o = mq.o, m = mq.m, apres = () => { mqTemoin(); mqLive(true); };
    const svg = sv("svg", { viewBox: "0 0 340 150", width: "100%", role: "img", "aria-label": "Dépense par pas, votre système et le témoin" });
    svg.addEventListener("pointermove", mqSurvol);
    svg.addEventListener("pointerleave", () => { mq.survol = -1; mqChart(); });
    const refs = { svg, a: h("b"), b: h("b"), e: h("b"), depense: h("div", { class: "dep" }), lecture: h("p", { class: "muted" }), compteurs: h("div", { class: "scores" }), juste: h("div"),
      jouer: h("button", { class: "btn primary", type: "button", onclick: () => mqJouer(!mq.joue) }),
      activite: h("div", { class: "tache-live" }), besoins: h("div"), etat: h("p", { class: "muted" }) };
    refs.divagation = curseur("mq-divagation", 0, 0.4, 0.01, o.divagation, pcent, (v) => { o.divagation = v; });
    refs.exploration = curseur("mq-explo", 0, 0.2, 0.01, o.exploration, pcent, (v) => { o.exploration = v; });
    refs.tatonnement = curseur("mq-taton", 0, 1, 0.1, o.tatonnement, pcent, (v) => { o.tatonnement = v; });
    refs.creation = curseur("mq-creation", 0, 1, 0.05, o.creation, pcent, (v) => { o.creation = v; });
    refs.prix = curseur("mq-prix", 0, 0.5, 0.01, o.prixLargeur, (v) => fr(v, 2), (v) => { o.prixLargeur = v; refs.juste.replaceChildren(figJuste()); apres(); });
    refs.forfait = curseur("mq-forfait", 0, 0.5, 0.01, o.forfait, (v) => fr(v, 2), (v) => { o.forfait = v; apres(); });
    const enTout = (v) => fr(v, 1) + " par notion · " + milliers(v * mq.monde.n);
    refs.plafond = curseur("mq-plafond", 1.5, 10, 0.5, o.plafond, enTout, (v) => { o.plafond = v; apres(); });
    const ent = h("select", { id: "mq-entretien", onchange: (e) => { o.entretien = e.target.value; apres(); } }, MQ_ENTRETIENS.map((x) => h("option", { value: x[0] }, x[1])));
    ent.value = o.entretien; refs.ent = ent;
    const renaitre = () => { mqInit(false); mq.refs = null; st.sel = null; buildScene(); camTo(CAMS.maquette, false); refresh(); };
    const taille = h("select", { id: "mq-taille", onchange: (e) => { mq.taille = +e.target.value; renaitre(); } }, MQ_TAILLES.map((t, i) => h("option", { value: i }, t[0] * t[1] + " notions en " + t[0] + " domaines")));
    taille.value = mq.taille;
    const ponts = h("select", { id: "mq-ponts", onchange: (e) => { m.voisins = +e.target.value; renaitre(); } }, [[1, "Un seul : monde peu relié"], [2, "Deux"], [3, "Trois : monde bien relié"]].map((x) => h("option", { value: x[0] }, x[1])));
    ponts.value = m.voisins;
    const partage = h("select", { id: "mq-partage", onchange: (e) => { m.partage = +e.target.value; renaitre(); } }, MQ_PARTAGES.map((x) => h("option", { value: x[0] }, x[1])));
    partage.value = m.partage;
    refs.capT = curseur("mq-capt", 15, 240, 5, o.capTraitement, (v) => v + " passages par tour", (v) => { o.capTraitement = v; apres(); });
    refs.capD = curseur("mq-capd", 12, 60, 1, o.capDistribution, (v) => v + " de largeur", (v) => { o.capDistribution = v; apres(); });
    const vie = h("select", { id: "mq-vie", onchange: (e) => { m.vie = +e.target.value; mq.monde.p.vie = m.vie; } }, [[21, "Brève : 21 tours"], [42, "42 tours"], [84, "84 tours"], [168, "Longue : 168 tours"]].map((x) => h("option", { value: x[0] }, x[1])));
    vie.value = m.vie;
    refs.racine = h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Maquette exécutable"),
      h("h2", { text: "Les règles du réseau, dans un monde vaste" }),
      h("p", { class: "lead", text: "Un millier de notions séparées en domaines, des besoins qui naissent et s’éteignent chacun à son rythme, des carrefours qui ne peuvent ni tout traiter ni tout distribuer, et un système qui ne consacre jamais tout à la demande du moment : une part de son activité tâtonne, explore, divague, forme des notions nouvelles, et se règle elle-même." }),
      h("p", { text: "À chaque pas, une demande arrive : réunir plusieurs notions, deux au moins, souvent davantage. Votre système applique les règles du modèle. Un témoin vit exactement la même histoire sans aucune activité libre : il consacre tout aux demandes. Moins de dépense, c’est mieux." }),
      h("div", { class: "row" }, refs.jouer),
      comprendre(refs),
      h("div", { class: "bloc note" }, h("h3", { text: "Activité en cours" }), refs.activite),
      h("div", { class: "bloc note" }, h("h3", { text: "Dépense par pas" }),
        h("div", { class: "figs" }, h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--b)" }), "Votre système"), refs.a), h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--ink-3)" }), "Témoin"), refs.b), h("div", null, h("span", { class: "cle", text: "Écart" }), refs.e)),
        svg, refs.lecture, refs.depense),
      h("div", { class: "bloc note" }, h("h3", { text: "La part libre de votre système" }),
        reglage("mq-divagation", "Divaguer", "Part des pas où il se laisse porter le long de ses routes, puis teste un rapprochement.", ...refs.divagation),
        reglage("mq-explo", "Explorer au hasard", "Part des pas où il essaie une liaison entre deux notions quelconques.", ...refs.exploration),
        reglage("mq-taton", "Tâtonner", "Chance de chercher une liaison directe quand un trajet qui revient passe par un détour.", ...refs.tatonnement),
        reglage("mq-creation", "Créer", "Chance qu’un rapprochement impossible à faire directement donne naissance à une notion nouvelle.", ...refs.creation),
        h("p", { class: "muted", text: "Ces quatre curseurs fixent les parts de départ. Avec le dosage et le méta-apprentissage, le système les règle ensuite lui-même : le bloc « Ce qui se passe » montre où il en est." }),
        coche("mq-creation-taton", "Créer aussi en tâtonnant", "Cochée : à force de buter sur un trajet qui revient, une notion se forme, qui réunit les notions de la demande. Décochée : seules l’exploration et la divagation créent des notions.", o.creationParTatonnement, (v) => { o.creationParTatonnement = v; }),
        coche("mq-compter", "Compter l’activité libre comme une dépense", "Décochée : on admet que cette activité existe de toute façon, et la comparaison avec le témoin ne porte que sur le reste. La courbe repart alors de zéro.", mq.compterLibre, (v) => { mq.compterLibre = v; mq.fenA = []; mq.fenB = []; mq.somA = 0; mq.somB = 0; mq.serie = []; mqLive(true); })),
      h("div", { class: "bloc note" }, h("h3", { text: "L’entretien des routes" }),
        reglage("mq-entretien", "Règle d’entretien", "Comment le système décide de ce qu’il garde.", ent),
        reglage("mq-prix", "Prix de la largeur", "Effort payé par tour pour une unité de largeur.", ...refs.prix),
        reglage("mq-forfait", "Forfait par route", "Effort payé par tour pour chaque route, quelle que soit sa largeur.", ...refs.forfait),
        reglage("mq-plafond", "Plafond", "Largeur totale maximale, quels que soient les prix.", ...refs.plafond),
        coche("mq-fermeture", "Fermeture de routes", "Fermer une route quand elle coûte plus que le détour qu’elle évite. Va avec la règle « au juste prix ».", o.fermeture, (v) => { o.fermeture = v; apres(); }, "entretien")),
      h("div", { class: "bloc note" }, h("h3", { text: "Les limites des carrefours" }),
        coche("mq-carrefours", "Carrefours limités", "Une notion ne peut ni traiter un trafic illimité, ni entretenir une largeur illimitée de routes.", o.carrefours, (v) => { o.carrefours = v; apres(); }, "connexions"),
        reglage("mq-capt", "Capacité de traitement", "Passages qu’une notion traite sans peine. Au-delà, elle ralentit tout ce qui passe par elle.", ...refs.capT),
        reglage("mq-capd", "Capacité de distribution", "Largeur totale des routes qu’une même notion peut entretenir.", ...refs.capD)),
      h("div", { class: "bloc note" }, h("h3", { text: "La régulation (couche 3)" }),
        coche("mq-dosage", "Dosage", "La part libre augmente quand les trajets coûtent plus cher que d’habitude, et diminue quand tout va bien.", o.dosage, (v) => { o.dosage = v; }, "dosage"),
        coche("mq-meta", "Méta-apprentissage", "Le système apprend quelle forme d’activité libre rapporte, et règle la part de chacune, sans descendre sous un quart du réglage de départ.", o.metaapprentissage, (v) => { o.metaapprentissage = v; }, "metaapprentissage"),
        coche("mq-curiosite", "Curiosité", "L’exploration et la divagation vont de préférence là où du nouveau ou de l’inattendu vient d’apparaître.", o.curiosite, (v) => { o.curiosite = v; }, "curiosite"),
        coche("mq-metacognition", "Métacognition", "Le système compare ses projections à ce qu’elles ont donné, et cesse de chercher là où il tourne en rond.", o.metacognition, (v) => { o.metacognition = v; }, "metacognition"),
        coche("mq-metaplasticite", "Métaplasticité", "Une route neuve s’élargit vite, une route éprouvée lentement.", o.metaplasticite, (v) => { o.metaplasticite = v; apres(); }, "metaplasticite")),
      h("div", { class: "bloc note" }, h("h3", { text: "Le reste de votre système" }),
        coche("mq-consolidation", "Consolidation", "Une route qui a beaucoup servi devient solide : elle s’érode moins vite et passe moins souvent en revue.", o.consolidation, (v) => { o.consolidation = v; apres(); }, "consolidation"),
        coche("mq-projection", "Projection et chantiers", "Évaluer ce qu’une liaison vaudrait une fois construite, et la construire avant que le trafic l’exige.", o.projection, (v) => { o.projection = v; apres(); }, "projection"),
        coche("mq-reserve", "Réserve", "Se souvenir des liaisons trouvées, des routes fermées et des idées qui n’ont pas encore servi, sans payer de route pour elles.", o.reserve, (v) => { o.reserve = v; apres(); }, "reserve"),
        coche("mq-anticipation", "Anticipation", "Chercher et construire dès les indices, avant que le besoin apparaisse. Demande la projection.", o.anticipation, (v) => { o.anticipation = v; }, "anticipation"),
        coche("mq-plasticite", "Plasticité", "Ce qui sert s’élargit. Sans elle, le réseau reste figé.", o.plasticite, (v) => { o.plasticite = v; apres(); }, "plasticite")),
      h("div", { class: "bloc note" }, h("h3", { text: "Le monde" }),
        reglage("mq-taille", "Taille", "Changer de taille tire un monde neuf.", taille),
        reglage("mq-ponts", "Ponts de départ", "Nombre de domaines voisins auxquels chaque domaine est relié au début. Changer tire un monde neuf.", ponts),
        reglage("mq-partage", "Unités empruntées", "Part des unités d’une notion prises à un domaine proche. C’est ce qui permet une liaison directe entre deux domaines. Changer tire un monde neuf.", partage),
        reglage("mq-ampleur", "Notions par demande", "En moyenne. Vaut pour les besoins qui naîtront.", ...curseur("mq-ampleur", 2, 6, 0.5, m.ampleur, (v) => fr(v, 1), (v) => { m.ampleur = v; mq.monde.p.ampleur = v; })),
        reglage("mq-focus", "Part du foyer", "Part des demandes qui viennent du domaine le plus actif du moment.", ...curseur("mq-focus", 0, 0.8, 0.05, m.focus, pcent, (v) => { m.focus = v; mq.monde.p.focus = v; })),
        reglage("mq-vie", "Durée de vie d’un besoin", "Entre deux domaines. Plus elle est brève, plus le monde change vite.", vie),
        reglage("mq-nouveaute", "Demandes inédites", "Part des demandes jamais vues, qui ne reviendront pas.", ...curseur("mq-nouveaute", 0, 0.2, 0.01, m.nouveaute, pcent, (v) => { m.nouveaute = v; mq.monde.p.nouveaute = v; })),
        reglage("mq-fiabilite", "Fiabilité des indices", "Part des indices qui annoncent un vrai besoin.", ...curseur("mq-fiabilite", 0.2, 0.95, 0.05, m.fiabilite, pcent, (v) => { m.fiabilite = v; mq.monde.p.fiabilite = v; }))),
      h("div", { class: "bloc note" }, h("h3", { text: "Les besoins de ce monde" }), refs.etat, refs.besoins),
      h("div", { class: "bloc note" }, h("h3", { text: "Ce qui se passe" }), refs.compteurs),
      h("div", { class: "bloc note" }, h("h3", { text: "Retirer un mécanisme à la fois" }), mqComp()),
      REF && REF.mondes && REF.mondes.length ? h("div", { class: "bloc note" }, h("h3", { text: "Ce que cela rapporte, selon le monde" }), figMondes()) : null,
      details("Ce que la maquette simule, et ce qu’elle ne simule pas", null, [
        h("p", null, h("b", { text: "Simulé. " }), "Couche 1 : des notions portées par des unités, qui ne se relient que si elles en partagent ; des routes de largeur variable ; la plasticité ; la consolidation ; l’entretien payé, sous cinq règles et un plafond ; la création de notions nouvelles ; la réserve. Couche 2 : des demandes qui réunissent plusieurs notions, le routage, trois formes d’activité libre, la projection suivie d’un chantier, l’anticipation. Couche 3 : le dosage, la curiosité, la métacognition, le méta-apprentissage, la métaplasticité, et des ressources limitées jusque dans les carrefours."),
        h("p", null, h("b", { text: "Non simulé. " }), "L’arbre des idées et le tri des pistes, l’action et le retour d’expérience, la fusion et le redécoupage des notions. Et surtout la découverte de problèmes : ici, une liaison ou une idée ne vaut que par les trajets qu’elle raccourcit. Elle ne fait jamais naître un but nouveau, et penser une idée ne dispense pas de parcourir les notions qu’elle réunit. C’est la limite principale : la maquette ne voit d’une idée que le relais."),
        h("p", null, h("b", { text: "À garder en tête. " }), "C’est un jouet. La maquette avance par pas très courts, une demande par pas : la simultanéité y est le partage des pas sur un court instant. Les chiffres dépendent des réglages choisis pour le monde, et le tableau « selon le monde » montre à quel point. Le détail des règles et des mesures est dans MAQUETTE.md ; l’étude du premier monde, plus petit, est archivée."),
      ]));
    mq.refs = refs;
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
  const vImpro = () => MQ.DEFAUTS.regles.vImpro;
  function figLargeur() {
    const L = [["Autoroute", 4], ["Voie renforcée", 3], ["Route", 2], ["Sentier", 1], ["Trace", 0.4], ["Pas de route", 0]];
    return h("div", { class: "figl", role: "table", "aria-label": "Effort pour traverser une route selon sa largeur" },
      h("div", { class: "figl-r tete", role: "row" }, h("span", { role: "columnheader", text: "Largeur" }), h("span"), h("span", { role: "columnheader", text: "Effort" })),
      L.map((x) => h("div", { class: "figl-r", role: "row" },
        h("span", { role: "cell", raw: x[0] + (x[1] ? " · " + fr(x[1], x[1] < 1 ? 1 : 0) : "") }),
        h("span", { role: "cell" }, h("i", x[1] ? { style: "height:" + Math.max(2, x[1] * 3.4).toFixed(1) + "px" } : { class: "vide" })),
        h("span", { role: "cell", raw: fr(1 / MQ.vitesse(x[1], MQ.DEFAUTS.regles)) + (x[1] ? "" : " (il faut improviser)") }))));
  }
  /* La largeur qu'il vaut la peine de garder pour une route qui sert `parTour` fois par tour :
     celle où sa dernière unité de largeur rapporte exactement ce qu'elle coûte. */
  function largeurJuste(parTour, prix) {
    const g = MQ.DEFAUTS.regles, rap = (w) => { const v = MQ.vitesse(w, g); return (parTour * g.vPente * g.vExp * Math.pow(w, g.vExp - 1)) / (v * v); };
    if (!(prix > 0)) return g.wMax;
    if (!(parTour > 0)) return 0;
    if (rap(g.wMax) >= prix) return g.wMax;
    if (rap(g.seuilOubli) < prix) return 0;
    let a = g.seuilOubli, b = g.wMax;
    for (let i = 0; i < 40; i++) { const mm = (a + b) / 2; if (rap(mm) >= prix) a = mm; else b = mm; }
    return a;
  }
  function figJuste() {
    const prix = mq.o.prixLargeur, L = [["4 fois par tour", 4], ["1 fois par tour", 1], ["1 fois tous les 5 tours", 0.2], ["1 fois tous les 25 tours", 0.04], ["Jamais", 0]];
    if (!(prix > 0)) return h("p", { class: "muted", text: "Au prix de 0, la largeur ne coûte rien : toutes les routes s’élargissent jusqu’au maximum." });
    return h("div", { class: "figl", role: "table", "aria-label": "Largeur qu’il vaut la peine de garder, selon ce que la route sert" },
      h("div", { class: "figl-r tete", role: "row" }, h("span", { role: "columnheader", text: "La route sert" }), h("span"), h("span", { role: "columnheader", text: "Largeur gardée" })),
      L.map((x) => { const w = largeurJuste(x[1], prix); return h("div", { class: "figl-r", role: "row" },
        h("span", { role: "cell", text: x[0] }),
        h("span", { role: "cell" }, h("i", w > 0 ? { style: "height:" + Math.max(2, w * 3.4).toFixed(1) + "px" } : { class: "vide" })),
        h("span", { role: "cell", raw: w > 0 ? fr(w, 1) + " · " + classeLargeur(w).toLowerCase() : "0 · la route s’efface" })); }),
      h("p", { class: "muted", text: "Au prix actuel de " + fr(prix, 2) + " par unité de largeur et par tour. Déplacez le curseur « Prix de la largeur » : ce tableau suit." }));
  }
  function mqRegler(o) {
    const r = mq.refs, poser = (cle, ref, v, fmt) => { mq.o[cle] = v; if (r && r[ref]) { r[ref][0].value = v; r[ref][1].textContent = fmt(v); } };
    if (o.divagation != null) poser("divagation", "divagation", o.divagation, pcent);
    if (o.exploration != null) poser("exploration", "exploration", o.exploration, pcent);
    if (o.tatonnement != null) poser("tatonnement", "tatonnement", o.tatonnement, pcent);
    if (o.creation != null) poser("creation", "creation", o.creation, pcent);
    if (o.prix != null) { poser("prixLargeur", "prix", o.prix, (v) => fr(v, 2)); if (r) r.juste.replaceChildren(figJuste()); }
    if (o.forfait != null) poser("forfait", "forfait", o.forfait, (v) => fr(v, 2));
    if (o.plafond != null) poser("plafond", "plafond", o.plafond, (v) => fr(v, 1) + " par notion · " + milliers(v * mq.monde.n));
    if (o.entretien) { mq.o.entretien = o.entretien; if (r && r.ent) r.ent.value = o.entretien; }
    if (o.carrefours != null) { mq.o.carrefours = o.carrefours; const c = document.getElementById("mq-carrefours"); if (c) c.checked = o.carrefours; }
    if (o.regulation != null) for (const k of MQ_REGULATEURS) mq.o[k] = o.regulation;
    if (o.regulation != null) for (const id of ["mq-dosage", "mq-meta", "mq-curiosite", "mq-metacognition", "mq-metaplasticite"]) { const c = document.getElementById(id); if (c) c.checked = o.regulation; }
    mqTemoin();
    if (o.lancer != null) { mq.vitesse = o.lancer; mqJouer(true); }
    mqLive(true);
  }
  /* ---- les résultats de référence, en figures ---- */
  const refV = (id) => (REF && REF.variantes ? REF.variantes.find((x) => x.id === id) : null);
  const ecartTxt = (v, n) => (Math.abs(v) < 0.05 ? "" : v > 0 ? "+" : "−") + fr(Math.abs(v), n == null ? 1 : n) + " %";
  /* Dire en clair ce que change le retrait d'un mécanisme : un écart plus petit que deux fois son erreur n'est pas un résultat. */
  function lire(v) {
    if (!v) return "n’a pas été mesuré";
    const e = v.ecart, err = v.err || 0;
    if (Math.abs(e) <= 2 * err || Math.abs(e) < 0.15) return "ne change rien de mesurable (" + ecartTxt(e) + " ± " + fr(err, 1) + ")";
    return e > 0 ? "fait dépenser " + fr(e, 1) + " % de plus (± " + fr(err, 1) + ")" : "fait dépenser " + fr(-e, 1) + " % de moins (± " + fr(err, 1) + ")";
  }
  /* Mesuré : ce que le système garde, et ce qu'il dépense, selon le prix de la largeur ou le forfait par route. */
  function figGarde(L, cle, nom, mesure, titre) {
    const max = Math.max(...L.map((x) => x[mesure]));
    return h("div", { class: "figp", role: "table", "aria-label": titre },
      h("div", { class: "figp-r tete", role: "row" }, h("span", { role: "columnheader", text: nom }), h("span", { role: "columnheader", text: mesure === "largeur" ? "Largeur gardée" : "Routes gardées" }), h("span", { role: "columnheader", text: "Dépense" })),
      L.map((x) => h("div", { class: "figp-r" + (x.depart ? " ici" : ""), role: "row", title: nom + " " + fr(x[cle], 3) + " : " + milliers(x.largeur) + " de largeur gardée sur " + milliers(x.routes) + " routes ; dépense " + fr(x.total, 3) + " par pas, dont " + Math.round((100 * x.entretien) / x.total) + " % d’entretien" },
        h("span", { role: "cell", raw: fr(x[cle], 3) }),
        h("span", { role: "presentation" }, h("i", { style: "width:" + ((x[mesure] / max) * 100).toFixed(0) + "%" })),
        h("span", { role: "cell", raw: milliers(x[mesure]) }),
        h("span", { role: "cell", raw: fr(x.total) }))));
  }
  /* Mesuré : ce que rapportent la création et l'activité libre, selon le monde. Un tableau par nombre de ponts de départ. */
  function figMondes() {
    const P = REF.protocole, groupes = [1, 2, 3].map((v) => REF.mondes.filter((x) => x.voisins === v)).filter((g) => g.length);
    const noms = { 1: "Un pont de départ par domaine : monde peu relié", 2: "Deux ponts de départ par domaine", 3: "Trois ponts de départ par domaine : monde mieux relié" };
    return h("div", null,
      h("p", { text: "Le même système, placé dans " + REF.mondes.length + " mondes : un, deux ou trois ponts de départ par domaine, et des notions qui empruntent plus ou moins d’unités aux domaines proches (sans emprunt, aucune liaison directe n’est possible entre deux domaines). Chaque chiffre dit ce que le système dépense en plus (+) ou en moins (−) quand on lui retire un mécanisme : un + veut dire que le mécanisme rapportait." }),
      groupes.map((g) => [h("h4", { class: "figm-t", text: noms[g[0].voisins] }),
        h("div", { class: "figm", role: "table", "aria-label": noms[g[0].voisins] },
          h("div", { class: "figm-r tete", role: "row" }, h("span", { role: "columnheader", text: "Unités empruntées" }), h("span", { role: "columnheader", text: "Sans création" }), h("span", { role: "columnheader", text: "Sans activité libre" }), h("span", { role: "columnheader", text: "Par une idée" })),
          g.map((x) => h("div", { class: "figm-r" + (x.voisins === P.voisins && x.partage === P.partage ? " ici" : ""), role: "row", title: "Dépense du modèle complet : " + fr(x.total, 3) + " par pas. Sans création : " + ecartTxt(x.sansCreation) + " ± " + fr(x.sansCreationErr, 1) + ". Sans aucune activité libre : " + ecartTxt(x.sansLibre) + " ± " + fr(x.sansLibreErr, 1) + "." },
            h("span", { role: "cell", raw: x.partage ? pctFin(x.partage) : "aucune" }),
            h("span", { role: "cell", raw: ecartTxt(x.sansCreation) }),
            h("span", { role: "cell", raw: ecartTxt(x.sansLibre) }),
            h("span", { role: "cell", raw: fr(100 * x.parIdee, 1) + " %" }))))]),
      h("p", { class: "muted", text: "Dernière colonne : la part des demandes qui passent par une notion créée, dans le modèle complet. En gras, le monde de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne, " + (P.toursBalayages || P.tours) + " tours. Les erreurs types sont dans les infobulles et dans MAQUETTE.md." }));
  }
  /* Mesuré : ce que changent les limites des carrefours. */
  function figCarrefours() {
    const L = REF.carrefours.filter((x) => !/creation/.test(x.id) && x.id !== "sans-sans");
    return h("div", { class: "figm", role: "table", "aria-label": "Dépense selon les limites des carrefours" },
      h("div", { class: "figm-r tete", role: "row" }, h("span", { role: "columnheader", text: "Réglage" }), h("span", { role: "columnheader", text: "Dépense" }), h("span", { role: "columnheader", text: "Écart" }), h("span", { role: "columnheader", text: "Par une idée" })),
      L.map((x, i) => h("div", { class: "figm-r" + (i === 0 ? " ici" : ""), role: "row", title: x.nom + " : dépense " + fr(x.total, 3) + " par pas, dont " + fr(x.encombrement, 3) + " dus à la charge des carrefours ; " + fr(x.satures, 1) + " notions au-delà de leur capacité en moyenne ; " + milliers(x.routes) + " routes" + (i ? " ; " + ecartTxt(x.ecart) + " ± " + fr(x.err, 1) : "") },
        h("span", { role: "cell", text: x.nom }),
        h("span", { role: "cell", raw: fr(x.total) }),
        h("span", { role: "cell", raw: i === 0 ? "réf." : ecartTxt(x.ecart) }),
        h("span", { role: "cell", raw: fr(100 * x.parIdee, 1) + " %" }))));
  }
  /* Cinq routes ramenées sous une limite de 8, par les vraies règles d'entretien du moteur. */
  function figEntretien() {
    const avant = [4, 3, 2, 1, 0.5], usage = [8, 6, 1, 0, 0], noms = ["Très utilisée", "Utilisée", "Parfois", "Jamais", "Jamais"], g = MQ.DEFAUTS.regles;
    const cols = [["Avant", avant]].concat([["proportionnel", "Proport."], ["selectif", "Usage"], ["egal", "Égal"], ["elagage", "Élagage"]].map((p) => {
      let w = Float64Array.from(avant);
      for (let x = 0; x < 300; x++) { let tot = 0; for (const v of w) tot += v; if (tot <= 8.002) break; w = MQ.ceder(p[0], w, usage, 8, g); }
      return [p[1], Array.from(w)];
    }));
    const cell = (v) => h("span", { role: "cell", class: "c" }, h("em", { raw: v > 0.04 ? fr(v, 1) : "0" }), h("i", v > 0.04 ? { style: "width:" + ((v / 4) * 100).toFixed(0) + "%" } : { class: "vide" }));
    return h("div", { class: "dep" }, h("div", { class: "fige", role: "table", "aria-label": "Cinq routes ramenées sous une limite de 8, selon quatre règles d’entretien" },
      h("span", { role: "columnheader" }), cols.map((c) => h("span", { role: "columnheader", class: "t", text: c[0] })),
      noms.map((nm, r) => [h("span", { role: "rowheader", text: nm }), cols.map((c) => cell(c[1][r]))]),
      h("span", { role: "rowheader", class: "t", text: "Total" }), cols.map((c) => h("span", { role: "cell", class: "t", raw: fr(c[1].reduce((a, b) => a + b, 0), 1) }))));
  }
  /* Mesuré : les cinq règles, sous plusieurs plafonds. */
  function figRegles() {
    const R = REF.regles, grille = "grid-template-columns:minmax(0,2.2fr) repeat(" + R.plafonds.length + ",minmax(0,1fr))";
    return h("div", { class: "figr", role: "table", "aria-label": "Dépense selon la règle d’entretien et le plafond" },
      h("div", { class: "figr-r tete", role: "row", style: grille }, h("span", { role: "columnheader", text: "Règle" }), R.plafonds.map((p) => h("span", { role: "columnheader", text: "Plafond " + fr(p, 0) }))),
      R.lignes.map((l, i) => h("div", { class: "figr-r" + (i === 0 ? " ici" : ""), role: "row", style: grille },
        h("span", { role: "cell", text: l.nom }),
        l.cas.map((c) => h("span", { role: "cell", title: l.nom + ", plafond " + fr(c.plafond, 0) + " par notion : dépense " + fr(c.total, 3) + " par pas, " + milliers(c.routes) + " routes, " + fr(c.parNotion, 1) + " de largeur par notion" + (i ? ", " + ecartTxt(c.ecart) + " ± " + fr(c.err, 1) + " par rapport à la règle au juste prix" : ""), raw: i === 0 ? fr(c.total) : ecartTxt(c.ecart) })))));
  }
  function comprendre(refs) {
    const D = MQ.DEFAUTS.monde, S0 = MQ.DEFAUTS.systeme, G0 = MQ.DEFAUTS.regles, m = mq.monde, P = REF ? REF.protocole : null;
    const bt = (nom, o) => h("button", { class: "btn small", type: "button", onclick: () => mqRegler(o) }, nom);
    const gainAuto = 1 / MQ.vitesse(1, G0) - 1 / MQ.vitesse(4, G0);
    const I = REF && REF.idees, RG = REF && REF.regulation, mesure = (texte) => h("p", null, h("b", { text: "Mesuré. " }), texte);
    refs.juste.replaceChildren(figJuste());
    return h("div", { class: "bloc note aide" }, h("h3", { text: "Comprendre la maquette" }),
      aide("voir", "Que représentent les points et les traits ?", [lex([
        ["Un point", "Une notion, une connaissance. Ce monde en compte " + milliers(m.n) + ". Chaque point représente un petit ensemble d’unités, pas une unité isolée."],
        ["Un amas", "Un domaine : " + m.P + " notions qui vont ensemble. Il y en a " + m.D + ", répartis sur une sphère."],
        ["Un gros point", "Le carrefour du domaine. Tout point grossit avec le trafic qu’il traite ; chargé au-delà de sa capacité, il ressort plus clair."],
        ["Un point orange", "Une notion créée par le système. Elle se tient juste au-dessus de la surface, entre les notions qu’elle réunit, et plus haut si elles sont éloignées. Petite et pâle tant qu’elle n’a aucune route."],
        ["Un trait", "Une route entre deux notions : une association."],
        ["Son épaisseur", "La largeur de la route. Plus elle est large, moins elle coûte à traverser."],
        ["Sa couleur", "Gris : réseau de départ. Orange : liaison trouvée par l’activité libre. Vert : route construite par un chantier. Bleu : chantier en cours."],
        ["Le halo", "Le foyer du moment : le domaine qui concentre une part des demandes. Il se déplace."],
        ["Billes claires", "Une demande en train d’être traitée : elle passe d’une notion à la suivante."],
        ["Traîne orange", "Une marche libre : le système divague le long de ses routes."],
        ["Bille orange", "Un essai : le système teste si deux notions peuvent être reliées. Des billes qui convergent vers un point : une notion nouvelle vient de naître."],
      ])]),
      aide("etape", "Que se passe-t-il à chaque pas ? Qu’est-ce qu’un tour ?", [
        liste("ol", [
          "Une demande arrive : réunir plusieurs notions. Le système va de l’une à la suivante, chaque fois par le chemin le moins fatigant parmi les routes qu’il connaît, et on compte l’effort que tout le parcours a coûté : les routes traversées, et les carrefours chargés par lesquels il est passé.",
          "Une part de l’activité reste libre : parfois le système tâtonne autour de cette demande, parfois il essaie une liaison au hasard, parfois il divague. Un rapprochement qui échoue peut donner naissance à une notion nouvelle.",
          "Le réseau change un peu : les routes empruntées s’élargissent si cela vaut leur entretien, celles qui ne servent pas rétrécissent, les chantiers avancent.",
          "Le système paie l’entretien de toutes les routes qu’il garde, et règle sa part libre pour la suite.",
        ]),
        h("p", { text: "Une demande ne relie pas deux notions : elle en réunit " + fr(mq.sys.stats.etapes ? mq.sys.stats.notionsReunies / mq.sys.stats.etapes : D.ampleur - 0.3, 1) + " en moyenne, jusqu’à " + D.ampleurMax + ". Et un pas est un instant très court : ce monde traite " + Math.round(m.tour) + " demandes par tour, soit à peu près " + milliers(Math.round((m.tour * (D.ampleur - 0.3)) / 10) * 10) + " notions réunies. Ce qui se passe « en même temps » dans un cerveau devient ici le partage des pas sur un court instant : tant pour le foyer, tant pour le reste, tant pour l’activité libre." }),
        h("p", { text: "Un tour est le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : " + Math.round(m.tour) + " pas dans ce monde. Les durées et les prix sont donnés en tours, pour valoir dans un monde de toute taille." }),
      ]),
      aide("representations", "De quoi une notion est-elle faite ? Qu’est-ce qui peut être relié ?", [
        h("p", { text: "Une notion n’est pas un point : elle est portée par " + D.unitesParNotion + " unités. Chaque domaine a " + D.unitesParDomaine + " unités à lui. La première est commune à toutes ses notions : c’est ce qui fait qu’elles vont ensemble. Les autres sont tirées au hasard dans le domaine, et une sur sept environ est empruntée à l’un des " + D.proches + " domaines les plus proches." }),
        h("p", { text: "Deux notions peuvent être reliées directement si elles partagent au moins une unité, et seulement dans ce cas. Dans un même domaine, c’est toujours possible. Entre deux domaines proches, c’est possible pour une paire de notions sur neuf environ. Entre deux domaines éloignés, jamais. Le système ne le sait pas d’avance : il doit rapprocher deux notions pour le découvrir, et c’est ce qu’on appelle un essai." }),
        h("p", { text: "Une notion créée est faite de la même matière : " + D.unitesParNotion + " unités, prises tour à tour à chacune des notions qu’elle réunit. Elle peut donc être reliée à ces notions-là, et à leurs voisines qui portent les mêmes unités. À rien d’autre. Et plus elle réunit de choses, moins elle garde de chacune : une idée née de deux notions tient trois unités de chacune, une idée née de six notions n’en tient qu’une." }),
        h("p", { text: "C’est ce qui empêche une seule idée de tout relier. L’univers des notions est vaste, les domaines sont séparés, et il faut beaucoup d’idées, chacune de portée limitée, pour les articuler. Le bloc « Ce qui se passe » indique combien de domaines les idées reliées touchent." }),
        h("p", { class: "muted", text: "Non représenté : la fusion de deux notions en une seule, et le redécoupage d’une notion, que le modèle prévoit aussi." }),
      ]),
      aide("demandes", "D’où viennent les demandes ? Combien de notions réunissent-elles ?", [
        h("p", { text: "Le monde a des besoins habituels : " + m.internesParDomaine + " dans chaque domaine et " + m.transversalesParDomaine + " entre domaines, soit " + milliers(m.habituelles) + " en tout. Un besoin est un groupe de notions à réunir : deux au moins, souvent trois, quatre ou cinq, huit au plus. Elles sont toutes dans le même domaine, ou réparties sur deux domaines, parfois trois (une fois sur quatre). Le système les parcourt dans l’ordre, domaine par domaine." }),
        h("p", { text: "Chaque demande est tirée au hasard, sans tenir compte de ce que fait le système :" }),
        liste("ul", [
          [h("b", { text: "Le foyer, " + pcent(D.focus) + " des demandes. " }), "À chaque instant un domaine concentre l’activité : c’est le fil dominant. Il change en moyenne tous les " + D.dureeFocus + " tours."],
          [h("b", { text: "Le fond, " + pcent(1 - D.focus - D.nouveaute) + ". " }), "N’importe quel besoin habituel, selon son poids."],
          [h("b", { text: "L’inédit, " + pcent(D.nouveaute) + ". " }), "Des notions de deux ou trois domaines pris au hasard. Cette demande ne reviendra pas."],
        ]),
        h("p", { text: "Rien ne change à heure fixe. Chaque besoin a sa durée de vie : il monte, dure, décline et disparaît, et un autre le remplace ailleurs. Un besoin entre domaines vit " + D.vie + " tours en moyenne ; avant de naître, il est annoncé pendant " + D.annonce + " tours par quelques indices, dont " + Math.round(D.fiabilite * 10) + " sur 10 disent vrai." }),
        h("p", { text: "Au départ, chaque domaine n’est relié qu’à son plus proche voisin : presque tout reste à construire. Ces proportions sont des réglages que j’ai choisis, pas des mesures. La section « Le monde » permet de les changer, et le tableau « selon le monde » montre ce qu’elles changent aux résultats." }),
      ]),
      aide("carrefours", "Qu’est-ce qu’un carrefour ? Quelles sont ses limites ?", [
        h("p", { text: "Toute notion par laquelle des trajets passent, sans s’y arrêter, joue le rôle de carrefour : elle reçoit ce qui arrive et le distribue plus loin. Au départ, ce rôle revient à la notion centrale de chaque domaine. Un carrefour a deux limites, qui tiennent à sa structure." }),
        liste("ul", [
          [h("b", { text: "Traiter. " }), "Une notion traite " + S0.capTraitement + " passages par tour sans peine. Au-delà, elle ralentit tout ce qui passe par elle : chaque passage coûte " + fr(G0.coutSature, 2) + " d’effort de plus quand elle est à sa capacité, huit fois plus quand elle est au double, presque rien quand elle est à la moitié. Le routage en tient compte : le trafic contourne un carrefour saturé dès qu’un autre chemin existe."],
          [h("b", { text: "Distribuer. " }), "Une notion ne peut pas entretenir plus de " + S0.capDistribution + " de largeur de routes en tout : de quoi garder une quinzaine de routes ordinaires, pas une quinzaine d’autoroutes. À sa limite, toutes ses routes cèdent un peu, et aucune route nouvelle ne peut plus s’y raccorder : il faut passer par ailleurs."],
        ]),
        h("p", { text: "Ces deux limites valent pour toutes les notions, créées ou non. Elles obligent le réseau à se répartir : plusieurs carrefours moyens plutôt qu’un seul très gros, et des idées qui soulagent les carrefours de départ." }),
        REF && REF.carrefours && REF.carrefours.length ? [mesure("Voici ce que ces limites changent. La dépense monte quand elles se resserrent, et les demandes passent davantage par des notions créées."), figCarrefours(),
          h("p", { class: "muted", text: "Dernière colonne : la part des demandes qui passent par une notion créée. En gras, le réglage de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne. Le niveau de ces limites est un réglage de ma part ; les deux curseurs du bloc « Les limites des carrefours » le changent." })] : null,
      ]),
      aide("libre", "Que fait la part libre : tâtonner, explorer, divaguer ?", [
        h("p", { text: "Le système ne consacre jamais tout à la demande du moment. Une part de son activité est libre, et prend trois formes :" }),
        liste("ul", [
          [h("b", { text: "Tâtonner. " }), "Quand un trajet qui revient passe par un détour, il réexamine ce qu’il a en réserve ; à défaut il essaie la liaison directe entre ses deux bouts, puis une liaison qui garde l’un des deux bouts : vers une autre notion du domaine d’en face, ou vers une idée qui y mène déjà. Si rien n’est possible, il peut former une notion nouvelle. C’est une recherche guidée par un problème."],
          [h("b", { text: "Explorer au hasard. " }), "Il essaie une liaison entre deux notions quelconques, idées comprises, sans raison."],
          [h("b", { text: "Divaguer. " }), "Il part d’une notion qui vient de servir, se laisse porter le long de ses routes sur deux ou trois étapes, puis se demande si le point de départ et le point d’arrivée iraient ensemble."],
        ]),
        h("p", { text: "Une liaison trouvée laisse une trace sur la carte ; la projection décide si elle mérite un chantier ; sinon elle va en réserve. Tout cela coûte : un essai " + fr(G0.coutExploration / vImpro(), 1) + " d’effort, une marche l’effort de ses traversées, une notion créée " + fr(G0.coutCreation, 1) + ". La maquette compte cette dépense, et ce que les trouvailles font gagner ensuite." }),
        REF && REF.variantes ? mesure("Dans le monde de départ, retirer le tâtonnement " + lire(refV("sans-tatonnement")) + " ; retirer l’exploration au hasard " + lire(refV("sans-exploration")) + " ; retirer la divagation " + lire(refV("sans-divagation")) + " ; retirer toute l’activité libre " + lire(refV("habitudes")) + ".") : null,
        RG ? h("p", { text: "Le système règle lui-même ces parts. À la fin des mesures, il avait multiplié la part du tâtonnement par " + fr(RG.multTatonnement, 1) + ", celle de l’exploration au hasard par " + fr(RG.multExploration, 2) + " et celle de la divagation par " + fr(RG.multDivagation, 2) + " : il ne descend jamais sous un quart du réglage de départ, la part réservée." }) : null,
        h("p", { text: "À lire avec deux réserves. La divagation de la maquette suit les routes existantes : elle rapproche donc surtout des notions déjà proches, là où un raccourci rapporte peu. Et une trouvaille ne vaut ici que par les trajets qu’elle raccourcit : si la divagation sert surtout à faire naître des questions nouvelles, ce que votre modèle affirme, la maquette ne le voit pas." }),
      ]),
      aide("creation", "Comment naît une notion nouvelle ? À quoi sert-elle ?", [
        h("p", { text: "Le système rapproche deux notions : en tâtonnant autour d’un trajet qui revient, en explorant, en divaguant. Le plus souvent, elles ne partagent aucune unité et ne peuvent pas être reliées directement. Ce rapprochement manqué peut alors donner naissance à une notion nouvelle (" + pcent(S0.creation) + " du temps au départ, pour " + fr(G0.coutCreation, 1) + " d’effort) : une idée qui tient ensemble ce qui vient d’être rapproché." }),
        liste("ul", [
          [h("b", { text: "Elle naît de plusieurs notions. " }), "Toutes celles de la demande, quand elle naît d’un tâtonnement ; les deux notions d’un essai au hasard ; toutes celles qu’une marche a traversées. Elle prend quelques unités à chacune."],
          [h("b", { text: "Elle fait le pont. " }), "Entre deux notions que rien ne peut relier directement, elle offre un passage en deux travées."],
          [h("b", { text: "Elle devient une notion à part entière. " }), "Les demandes passent par elle, les marches aussi. Les notions qui partagent ses unités peuvent s’y relier, et elle peut à son tour entrer dans une idée nouvelle."],
          [h("b", { text: "Sa portée est limitée. " }), "Elle ne touche que les domaines dont elle tient des unités : deux ou trois le plus souvent. Et comme tout carrefour, elle ne peut ni traiter ni distribuer sans limite."],
        ]),
        h("p", { text: "Son sort se joue comme celui d’une liaison trouvée. La projection juge le pont, ses deux travées ensemble : s’il vaut son entretien, un chantier s’ouvre. Sinon l’idée reste en réserve, sans route, donc sans frais ; elle sera réexaminée quand un trajet pénible reviendra entre les domaines qu’elle touche. Une idée restée " + G0.memoireIdee + " tours sans aucune route est oubliée." }),
        I ? mesure("Dans le monde de départ, " + milliers(I.creations) + " notions naissent par monde en " + P.tours + " tours : " + milliers(I.creationsTatonnement) + " en tâtonnant, " + milliers(I.creationsExploration) + " en explorant, " + milliers(I.creationsDivagation) + " en divaguant. " + milliers(I.gardees) + " reçoivent une route (" + milliers(I.gardeesTatonnement) + ", " + milliers(I.gardeesExploration) + " et " + milliers(I.gardeesDivagation) + "). En moyenne, " + milliers(I.ideesReliees) + " idées sont reliées au réseau, et " + fr(100 * I.parIdee, 1) + " % des demandes passent par l’une d’elles au moins. Retirer la création " + lire(refV("sans-creation")) + " ; ne plus créer en tâtonnant " + lire(refV("creation-libre")) + ".") : null,
        h("p", { text: "La limite est importante. Dans la maquette, une idée n’est qu’un relais : elle ne vaut que par les trajets qu’elle raccourcit. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle. Ce qu’une idée apporte de plus dans un esprit, la maquette ne le compte pas." }),
      ]),
      aide("regulation", "Qu’est-ce que la régulation : dosage, curiosité, métacognition ?", [
        h("p", { text: "C’est la troisième couche du modèle : ce qui règle la circulation et les chantiers. Dans la maquette, cinq régulateurs travaillent en permanence, chacun avec sa case à cocher." }),
        liste("ul", [
          [h("b", { text: "Dosage. " }), "La part libre suit le contexte. Quand les trajets coûtent plus cher que d’habitude, les chemins connus ne suffisent pas : le système cherche davantage, jusqu’au double. Quand tout va mieux que d’habitude, il cherche moins, jusqu’à moitié."],
          [h("b", { text: "Méta-apprentissage. " }), "À chaque tour, il compare ce que chaque forme d’activité libre a rapporté (la valeur des chantiers ouverts grâce à elle) à ce qu’elle a coûté. Sa part monte ou descend de 10 %. Elle ne descend jamais sous un quart du réglage de départ : c’est la part réservée aux pistes qui ne paient pas de mine."],
          [h("b", { text: "Curiosité. " }), "Un trajet jamais vu, un trajet qui coûte tout autre chose que prévu, une trouvaille : chacun éveille la curiosité pour les domaines concernés, et elle retombe en quelques tours. L’exploration et la divagation vont de préférence là où elle est vive."],
          [h("b", { text: "Métacognition. " }), "Le système juge ses propres jugements. Il compare ce qu’une route construite donne à ce que sa projection en attendait, et corrige ses projections suivantes. Et après " + G0.seuilVain + " essais manqués entre deux domaines, il cesse d’y chercher une liaison directe : il a reconnu qu’il tournait en rond."],
          [h("b", { text: "Métaplasticité. " }), "Une route neuve s’élargit vite, une route éprouvée lentement."],
        ]),
        h("p", { text: "La consolidation, elle, appartient à la première couche : une route qui a beaucoup servi devient solide. Elle s’érode jusqu’à cinq fois moins vite et échappe à quatre revues sur cinq. Si elle ne sert plus, sa solidité retombe en " + G0.tauSol + " tours : protéger n’est pas figer." }),
        REF && REF.variantes ? mesure("Retirer toute la régulation " + lire(refV("sans-regulation")) + ". Régulateur par régulateur : sans méta-apprentissage, cela " + lire(refV("sans-metaapprentissage")) + " ; sans métacognition, cela " + lire(refV("sans-metacognition")) + " ; sans dosage, cela " + lire(refV("sans-dosage")) + " ; sans curiosité, cela " + lire(refV("sans-curiosite")) + " ; sans métaplasticité, cela " + lire(refV("sans-metaplasticite")) + ". Sans consolidation, cela " + lire(refV("sans-consolidation")) + ".") : null,
        RG ? h("p", { text: "Ce que le système a appris pendant les mesures : la dose moyenne de sa part libre vaut " + fr(RG.dose, 2) + " fois le réglage de départ ; ses routes construites donnent " + fr(RG.calib, 2) + " fois ce que ses projections en attendaient ; il a cessé de chercher une liaison directe entre " + milliers(RG.renoncements) + " paires de domaines." }) : null,
        h("p", { text: "À lire avec réserve. Plusieurs de ces régulateurs ne changent rien de mesurable ici, et la raison tient au monde simulé : les besoins qui disparaissent ne reviennent pas, ce qui laisse peu de rôle à la consolidation ; et rien n’y presse jamais, alors que le dosage sert surtout quand le temps manque." }),
      ]),
      aide("largeur", "Qu’est-ce que la largeur ? Qu’est-ce que l’effort ?", [
        h("p", { text: "La largeur d’une route va de 0 à 4. Elle grandit quand la route sert (c’est la plasticité) et diminue quand elle ne vaut plus ce qu’elle coûte à entretenir. Plus une route est large, moins elle coûte à traverser :" }),
        figLargeur(),
        h("p", { text: "L’effort est l’unité de mesure de toute la maquette. L’effort d’une demande est la somme des efforts de chaque route traversée, d’une notion à la suivante, plus ce que coûte la traversée des carrefours chargés." }),
      ]),
      aide("budget", "Que coûte une route ? La largeur, le forfait, le plafond", [
        h("p", { text: "Garder une route coûte, qu’elle serve ou non. Elle coûte deux choses par tour : sa largeur (" + fr(S0.prixLargeur, 2) + " d’effort par unité de largeur) et un forfait pour sa seule existence (" + fr(S0.forfait, 2) + " par route). Une autoroute (largeur 4) coûte donc " + fr(4 * S0.prixLargeur + S0.forfait, 2) + " par tour, un sentier (largeur 1) " + fr(S0.prixLargeur + S0.forfait, 2) + ". Cette dépense est comptée avec l’effort des tâches." }),
        h("p", { text: "Le prix de la largeur décide de la largeur. Par rapport à un sentier, une autoroute fait gagner " + fr(gainAuto) + " d’effort à chaque passage et coûte " + fr(3 * S0.prixLargeur, 2) + " de plus par tour : elle n’est rentable que si elle sert plus d’une fois par tour. D’où la règle de départ, « au juste prix » : chaque route est jugée seule. Elle s’élargit à l’usage tant que sa largeur supplémentaire rapporte plus qu’elle ne coûte, et elle rétrécit dans le cas contraire. Voici la largeur qu’il vaut la peine de garder, selon ce que la route sert :" }),
        refs.juste,
        h("p", { text: "Le forfait décide d’autre chose : garder la route, ou la fermer. Régulièrement, le système passe ses routes en revue. Pour chacune, il compare ce qu’elle fait gagner (son trafic, multiplié par le détour qu’elle évite) à ce qu’elle coûte (largeur et forfait). Si elle coûte nettement plus, il la ferme, et le trafic prend le détour. La liaison n’est pas oubliée : elle va en réserve." }),
        h("p", { text: "Le plafond est une limite de capacité pour le réseau entier : la largeur totale ne le dépasse jamais, quels que soient les prix. Au départ il vaut " + fr(S0.plafond, 0) + " par notion. Aux prix de départ, le système garde moins que cela et le plafond ne joue pas ; il se met à compter si l’entretien devient bon marché, ou si vous l’abaissez. La jauge « Réseau », en haut, montre la largeur gardée et le plafond." }),
        REF && REF.prix && REF.prix.length ? [h("p", { text: "Mesuré : ce que le système garde selon le prix de la largeur." }), figGarde(REF.prix, "prix", "Prix", "largeur", "Largeur gardée et dépense selon le prix de la largeur")] : null,
        REF && REF.forfait && REF.forfait.length ? [h("p", { text: "Et selon le forfait par route :" }), figGarde(REF.forfait, "forfait", "Forfait", "routes", "Routes gardées et dépense selon le forfait par route")] : null,
        REF && REF.plafond && REF.plafond.length > 1 ? h("p", { class: "muted", text: "En gras, le réglage de départ. Quant au plafond, mesuré aux prix de départ : abaissé de " + fr(REF.plafond[0].plafond, 0) + " à " + REF.plafond.slice(1).map((x) => fr(x.plafond, 0) + " par notion, il change la dépense de " + ecartTxt(x.ecart)).join(" ; à ") + "." }) : null,
      ]),
      aide("regles", "Quelles sont les autres règles d’entretien ? Qu’est-ce que l’élagage dur ?", [
        h("p", { text: "Quatre autres règles sont proposées, pour comparer. Elles ne jugent pas les routes une à une : elles fixent une largeur totale à ne pas dépasser, puis décident à qui reprendre de la largeur quand elle l’est. Cette limite est le plafond, ou moins : le système la baisse tant que sa dernière unité de largeur rapporte moins qu’elle ne coûte. Avec ces règles, tout ce qui sert s’élargit, sans compter." }),
        liste("ul", [
          [h("b", { text: "Érosion proportionnelle. " }), "Toutes les routes perdent le même pourcentage. L’autoroute perd beaucoup, le sentier presque rien, et tout reste sur la carte."],
          [h("b", { text: "Priorité à l’usage. " }), "Les routes qui servent sont épargnées, les autres maigrissent vite."],
          [h("b", { text: "La même largeur pour toutes. " }), "On rabote les plus larges jusqu’à un niveau commun. Il n’y a plus d’autoroutes."],
          [h("b", { text: "Élagage dur. " }), "On supprime des routes entières, les moins utilisées d’abord. Une route supprimée disparaît de la carte ; si on en a besoin plus tard, il faut improviser, ou la reconstruire."],
        ]),
        figEntretien(),
        h("p", { class: "muted", text: "Exemple : cinq routes, de la plus utilisée à la moins utilisée, et une limite de 8. Les chiffres sont calculés avec les règles de la maquette." }),
        REF && REF.regles ? [h("p", { text: "Mesuré dans le monde de départ, sous " + (REF.regles.plafonds.length > 2 ? "trois" : "deux") + " plafonds. La première ligne donne la dépense avec la règle « au juste prix » ; les autres, ce que chaque règle dépense en plus." }), figRegles(),
          h("p", { class: "muted", text: "Plafond en largeur par notion. " + P.mondesBalayages + " mondes par case. Tant que la limite n’est pas atteinte, ces quatre règles ne retirent rien : c’est sous un plafond serré qu’elles se distinguent." })] : null,
      ]),
      aide("cases", "À quoi servent les autres cases à cocher ?", [liste("ul", [
        [h("b", { text: "Créer aussi en tâtonnant. " }), "Quand il bute sur un trajet qui revient et que la liaison directe est impossible, le système peut former une notion qui réunit les notions de la demande."],
        [h("b", { text: "Fermeture de routes. " }), "Il ferme une route quand elle coûte plus que le détour qu’elle évite. Elle fait partie de la règle « au juste prix »."],
        [h("b", { text: "Projection et chantiers. " }), "Il calcule ce qu’une liaison trouvée, ou une idée, rapporterait une fois construite. Si cela vaut le coup, il la construit sans attendre le trafic."],
        [h("b", { text: "Réserve. " }), "Il se souvient des liaisons trouvées mais pas construites, des routes qu’il a fermées et des idées qui n’ont pas encore servi, sans payer de route pour elles. Sans elle, il les oublie et doit les retrouver."],
        [h("b", { text: "Anticipation. " }), "Il se sert des indices pour chercher et construire avant qu’un besoin apparaisse."],
        [h("b", { text: "Plasticité. " }), "Ce qui sert s’élargit. Décochée, le réseau reste figé."],
      ])]),
      aide("mesure", "Que mesure-t-on ?", [
        h("p", { text: "Un seul chiffre compte : la dépense par pas, c’est-à-dire tout l’effort que le système dépense en moyenne à chaque pas. Plus elle est basse, mieux le réseau est organisé. Elle additionne quatre postes :" }),
        lex([
          ["Tâches", "L’effort des parcours demandés : les routes, et les carrefours chargés."],
          ["Libre", "L’effort de l’activité libre : essais, marches, notions créées."],
          ["Chantiers", "L’effort dépensé à construire, et à calculer ce qui mérite de l’être."],
          ["Entretien", "Ce que coûtent les routes gardées : leur largeur, plus un forfait par route."],
        ]),
        h("p", { text: "Le témoin est un système jumeau qui vit la même histoire sans aucune activité libre : il consacre tout aux demandes, et ne crée donc aucune notion. L’écart dit ce que la part libre rapporte, une fois payé ce qu’elle coûte. −5 % : votre système dépense 5 % de moins que lui." }),
        h("p", { text: "On peut aussi lire le tableau des postes autrement. Si l’on considère que l’activité libre existe de toute façon, comme dans un cerveau qui ne s’arrête jamais, il faut comparer les colonnes sans la colonne « Libre »." }),
      ]),
      aide("essais", "Cinq essais pour voir par vous-même", [liste("ol", [
        ["Lancez en vitesse rapide et laissez tourner une trentaine de tours : des routes vertes apparaissent, des points orange se relient au-dessus de la surface, le foyer se déplace. ", h("span", { class: "row" }, bt("Lancer en rapide", { lancer: 2 }), bt("Ralentir pour voir les flux", { lancer: 0 }))],
        ["Levez les limites des carrefours, puis remettez-les : sans elles, le trafic se concentre sur quelques gros carrefours. ", h("span", { class: "row" }, bt("Sans limite", { carrefours: false }), bt("Carrefours limités", { carrefours: true }))],
        ["Empêchez la création de notions, puis rétablissez-la, et suivez l’écart avec le témoin. ", h("span", { class: "row" }, bt("Aucune création", { creation: 0 }), bt("Réglage de départ", { creation: S0.creation }))],
        ["Coupez toute la régulation : la part libre reste alors fixe, et les projections ne sont plus corrigées. ", h("span", { class: "row" }, bt("Sans régulation", { regulation: false }), bt("Avec régulation", { regulation: true }))],
        ["Passez à l’élagage dur sous un plafond serré : des routes disparaissent et la courbe de dépense monte. ", h("span", { class: "row" }, bt("Élagage dur, plafond 3", { entretien: "elagage", plafond: 3 }), bt("Revenir au juste prix", { entretien: "juste", plafond: S0.plafond }))],
      ])]));
  }

  /* ---- l'activité : la demande qui vient de passer, et la dernière activité libre ---- */
  const longTrajet = (c) => (c.length <= 9 ? c.map(nomCourt).join(" → ") : c.slice(0, 4).map(nomCourt).join(" → ") + " → … → " + c.slice(-3).map(nomCourt).join(" → "));
  function mqActivite() {
    const r = mq.refs, d = mq.derniere;
    if (!d) { r.activite.replaceChildren(h("p", { class: "muted", text: "Rien pour l’instant. Lancez la simulation, ou avancez d’un pas." })); return; }
    const c = d.sortie.chemin, nb = c.length - 1, t = d.ev.tache, l = mq.libre;
    const suite = (x) => (x.trouvee ? "liaison trouvée." : x.idee ? "liaison impossible. Une notion nouvelle est née de ce rapprochement : l’idée " + x.idee + "." : "liaison impossible.");
    r.activite.replaceChildren(...[
      h("p", null, h("b", { raw: "Réunir " + enumerer(t.notions, 8) }), h("span", { raw: " · " + t.notions.length + " notions " + MQ_TYPES[t.type] + (t.focal ? ", demande du foyer" : "") })),
      h("p", { class: "muted", text: "Parcours : " + longTrajet(c) + " · " + nb + (nb > 1 ? " liaisons" : " liaison") + " · effort " + fr(d.sortie.effort) }),
      d.ev.indice ? h("p", { class: "muted", text: "Indice : un besoin qui passe de " + nomCourt(d.ev.indice.a) + " à " + nomCourt(d.ev.indice.b) + " est annoncé." }) : null,
      l ? h("p", { class: "muted", text: "Dernière activité libre, il y a " + (mq.monde.t - l.t) + " pas : " + (l.marche ? "une marche de " + l.noms[0] + " à " + l.noms[1] + " en passant par " + (l.longueur - 1) + (l.longueur > 2 ? " autres notions" : " autre notion") + (l.essai ? ", puis un rapprochement de ces deux notions : " + suite(l) : ", sans suite : ce rapprochement était déjà connu.") : "un essai entre " + l.noms[0] + " et " + l.noms[1] + " : " + suite(l)) }) : null,
    ].filter(Boolean));
  }
  function mqBesoins() {
    const m = mq.monde, r = mq.refs, t = m.t;
    r.etat.textContent = typo(m.actives.length + " besoins en vie, " + m.attente.length + " à naître, annoncés par des indices. Depuis le début : " + m.naissances + " naissances, " + m.morts + " disparitions.");
    const cle = [mq.graine, mq.taille, m.foyer, m.actives.length, Math.floor(enTours(t) / 2)].join("|");
    if (cle === mq.cleBesoins && r.besoins.firstChild) return;
    mq.cleBesoins = cle;
    const liste = m.actives.filter((q) => q.domaines.includes(m.foyer)).sort((x, y) => MQ.poidsDe(y, t) - MQ.poidsDe(x, t)).slice(0, 12);
    const pilule = (q) => h("button", { class: "pill", type: "button", title: q.notions.length + " notions à réunir. Né il y a " + fr(enTours(t - q.naissance), 0) + " tours", onclick: () => select({ t: "tache", id: String(q.id) }) },
      enumerer(q.notions, 5), t - q.naissance < MQ.DEFAUTS.regles.jeune * m.tour ? h("span", { class: "badge", text: "récent" }) : null);
    r.besoins.replaceChildren(h("div", { class: "idx" },
      h("div", { class: "grp" }, h("h3", { raw: "Foyer du moment · domaine " + nomDomaine(m.foyer) + " · " + liste.length + " besoins" }), liste.map(pilule)),
      h("p", { class: "muted", text: "Chaque besoin est un groupe de notions à réunir. Cliquez-en un pour voir le parcours que le système prendrait. Le foyer change en moyenne tous les " + m.p.dureeFocus + " tours." })));
  }
  /* Le parcours d'un besoin dans un système : d'une notion à la suivante, par le chemin le moins coûteux. */
  function parcoursDe(s, notions) {
    let cout = 0;
    const noeuds = [notions[0]];
    for (let x = 0; x + 1 < notions.length; x++) { const v = MQ.chemin(s, notions[x], notions[x + 1], -1, false); cout += v.cout; for (let y = 1; y < v.noeuds.length; y++) noeuds.push(v.noeuds[y]); }
    return { cout, noeuds };
  }
  function ficheTache(id) {
    const m = mq.monde, q = m.taches.find((x) => x.id === +id);
    if (!q) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("div", { class: "eyebrow" }, "Besoin disparu"), h("h2", { text: "Ce besoin n’existe plus" }), h("p", { class: "lead", text: "Le monde a changé depuis : ce besoin a disparu, un autre l’a remplacé ailleurs." }));
    const va = parcoursDe(mq.sys, q.notions), vb = parcoursDe(mq.temoin, q.notions);
    const trajet = (v) => longTrajet(v.noeuds) + " · " + (v.noeuds.length - 1) + (v.noeuds.length > 2 ? " liaisons" : " liaison") + " · effort " + fr(v.cout);
    const parIdee = va.noeuds.filter(estIdee);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Besoin habituel · " + q.notions.length + " notions " + (q.interne ? "d’un même domaine" : "de " + q.domaines.length + " domaines")),
      h("h2", { text: "Réunir " + enumerer(q.notions, 8) }),
      h("p", { class: "lead", text: m.t < q.naissance ? "Ce besoin n’est pas encore né : il est annoncé par des indices." : "Né il y a " + fr(enTours(m.t - q.naissance), 0) + " tours. Il disparaîtra dans " + fr(enTours(q.fin - m.t), 0) + " tours, ce que le système ignore." }),
      h("div", { class: "bloc note" }, h("h3", { raw: "S’il se présentait maintenant · tour " + fr(enTours(m.t), 1) }),
        lex([["Votre système", trajet(va)], ["Témoin", trajet(vb)]]),
        parIdee.length ? h("p", { class: "muted", text: "Votre système passe par " + (parIdee.length > 1 ? "des notions qu’il a créées" : "une notion qu’il a créée") + " : " + Array.from(new Set(parIdee)).map(nomCourt).join(", ") + "." }) : null),
      h("p", { text: "Sur le schéma, les notions du besoin sont en bleu et le parcours de votre système est mis en évidence. Il change quand le réseau change : relancez la simulation, puis rouvrez cette fiche." }),
      h("div", { class: "bloc note" }, h("h3", { text: "Les notions à réunir, dans l’ordre" }), h("div", { class: "idx" }, h("div", { class: "grp" }, q.notions.map((i) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "notion", id: String(i) }) }, nomNotion(i)))))));
  }

  /* ---- comparer les variantes : les résultats de référence ---- */
  const MQ_GROUPES = [
    ["Création et activité libre", ["sans-creation", "creation-libre", "sans-tatonnement", "sans-exploration", "sans-divagation", "habitudes"]],
    ["Régulation (couche 3)", ["sans-regulation", "sans-metaapprentissage", "sans-metacognition", "sans-dosage", "sans-curiosite", "sans-metaplasticite"]],
    ["Projection, réserve, anticipation", ["sans-projection", "sans-reserve", "sans-anticipation"]],
    ["Carrefours", ["sans-carrefours"]],
    ["Entretien", ["sans-fermeture", "proportionnel", "selectif", "egal", "elagage"]],
    ["Plasticité et consolidation", ["sans-consolidation", "fige"]],
  ];
  function mqComp() {
    const el = h("div");
    if (!REF || !REF.variantes) { el.append(h("p", { class: "muted", text: "Les résultats de référence ne sont pas disponibles." })); return el; }
    const L = REF.variantes, max = Math.max(...L.map((l) => l.total));
    const rang = (l, i) => h("div", { class: "cmp-r" + (i === 0 ? " ref" : ""), role: "row", title: l.nom + " : dépense " + fr(l.total, 3) + " par pas, dont " + fr(l.libre, 3) + " d’activité libre" + (i ? ", " + ecartTxt(l.ecart) + " ± " + fr(l.err, 1) + " par rapport au modèle complet ; " + ecartTxt(l.hors) + " si l’on ne compte pas l’activité libre" : "") },
      h("span", { role: "cell", text: l.nom }),
      h("span", { role: "cell", class: "barre" }, h("i", { style: "width:" + ((l.total / max) * 100).toFixed(1) + "%" }), h("em", { raw: fr(l.total, 2) })),
      h("span", { role: "cell", raw: i === 0 ? "réf." : ecartTxt(l.ecart) }));
    el.append(h("div", { class: "cmp", role: "table", "aria-label": "Dépense par pas selon la variante" },
      h("div", { class: "cmp-h", role: "row" }, h("span", { role: "columnheader", text: "Variante" }), h("span", { role: "columnheader", text: "Dépense" }), h("span", { role: "columnheader", text: "Écart" })),
      rang(L[0], 0),
      MQ_GROUPES.map((g) => { const l = g[1].map((id) => L.find((x) => x.id === id)).filter(Boolean); return l.length ? [h("div", { class: "cmp-g", role: "row" }, h("span", { role: "cell", text: g[0] })), l.map((x) => rang(x, 1))] : null; })),
      h("p", { class: "muted", text: "Résultats de référence dans le monde de départ : " + REF.protocole.mondes + " mondes de " + REF.protocole.notions + " notions, " + REF.protocole.tours + " tours chacun. Un écart positif veut dire que la variante dépense plus que le modèle complet : le mécanisme retiré rapportait. Un écart plus petit que deux fois son erreur type (dans l’infobulle) n’est pas un résultat." }));
    return el;
  }

  /* ---- ce que la maquette a mesuré pour une fonction du modèle ---- */
  const MQ_CONSTATS = {
    plasticite: [["fige", "Sans plasticité, le réseau reste figé"]],
    representations: [["sans-creation", "Sans création de notions nouvelles"]],
    connexions: [["sans-carrefours", "Sans limite aux carrefours"]],
    routage: [["sans-carrefours", "Sans limite aux carrefours"]],
    consolidation: [["sans-consolidation", "Sans consolidation"]],
    metacognition: [["sans-metacognition", "Sans métacognition"]],
    metaapprentissage: [["sans-metaapprentissage", "Sans méta-apprentissage"], ["sans-regulation", "Sans aucune régulation"]],
    metaplasticite: [["sans-metaplasticite", "Sans métaplasticité"]],
    restructuration: [["sans-creation", "Sans création de notions nouvelles"], ["sans-projection", "Sans projection ni chantiers"]],
    entretien: [["sans-fermeture", "Sans fermeture de routes"], ["proportionnel", "Avec une érosion proportionnelle"], ["selectif", "Avec la priorité à l’usage"], ["egal", "Avec la même largeur pour toutes"], ["elagage", "Avec l’élagage dur"]],
    budget: [["sans-carrefours", "Sans limite aux carrefours"], ["proportionnel", "Avec une érosion proportionnelle"], ["elagage", "Avec l’élagage dur"]],
    exploration: [["sans-tatonnement", "Sans tâtonnement"], ["sans-exploration", "Sans exploration au hasard"], ["sans-divagation", "Sans divagation"], ["sans-creation", "Sans création de notions"], ["habitudes", "Sans aucune activité libre"]],
    curiosite: [["sans-curiosite", "Sans curiosité"], ["sans-divagation", "Sans divagation"]],
    dosage: [["sans-dosage", "Sans dosage selon le contexte"], ["sans-metaapprentissage", "Sans réglage appris des parts libres"], ["habitudes", "Sans aucune activité libre"]],
    projection: [["sans-projection", "Sans projection ni chantiers"]],
    anticipation: [["sans-anticipation", "Sans anticipation"]],
    reserve: [["sans-reserve", "Sans réserve"]],
  };
  const MQ_LIBRES = { exploration: 1, curiosite: 1, dosage: 1 };
  function blocMaquette(f) {
    const liste = MQ_CONSTATS[f.id];
    if (!liste || !REF || !REF.variantes) return null;
    const lignes = liste.map((c) => { const v = refV(c[0]); return v ? h("p", null, c[1] + " : ", h("b", { raw: ecartTxt(v.ecart) }), " de dépense (± " + fr(v.err, 1) + ").") : null; });
    const serre = REF.regles && (f.id === "entretien" || f.id === "budget") ? REF.regles.lignes.filter((l) => l.id !== "juste").map((l) => l.nom.toLowerCase() + " " + ecartTxt(l.cas[l.cas.length - 1].ecart)).join(", ") : "";
    return h("div", { class: "bloc" }, h("h3", { text: "Dans la maquette" }), lignes,
      serre ? h("p", { text: "Sous un plafond serré (" + fr(REF.regles.plafonds[REF.regles.plafonds.length - 1], 0) + " de largeur par notion), par rapport à la règle « au juste prix » : " + serre + "." }) : null,
      MQ_LIBRES[f.id] && REF.mondes ? h("p", { text: "Ces écarts valent pour le monde de départ, vaste et peu relié. Ils changent beaucoup selon le monde : le tableau « selon le monde » de la maquette donne les autres cas." }) : null,
      f.id === "connexions" || f.id === "routage" || f.id === "budget" ? h("p", { text: "Un carrefour ne peut ni traiter ni distribuer sans limite. Lever ces limites fait baisser la dépense : ce sont elles qui obligent le réseau à se répartir sur beaucoup de notions." }) : null,
      h("p", { class: "muted", text: "Écart au modèle complet, sur " + REF.protocole.mondes + " mondes simulés de " + REF.protocole.notions + " notions. Un + veut dire que la variante dépense plus que le modèle complet. Un jouet : il dit dans quelles conditions un mécanisme paie, pas que le modèle est vrai. Il ne voit pas ce qu’une trouvaille pourrait faire naître." }));
  }

  /* ---- fiches ---- */
  const cleVoie = (s, e) => String(s.la[e] * s.N + s.lb[e]);
  /* De quels domaines viennent les unités d'une notion ? « 4 du domaine A, 2 du domaine F ». */
  function origineUnites(i) {
    const m = mq.monde, parDom = new Map();
    for (const u of MQ.unitesDe(mq.sys, i)) { const d = Math.floor(u / m.uD); parDom.set(d, (parDom.get(d) || 0) + 1); }
    return [...parDom].sort((a, b) => b[1] - a[1]).map((x) => x[1] + " du domaine " + nomDomaine(x[0])).join(", ");
  }
  /* Ce qui porte une notion, ce qu'elle traite et ce qu'elle distribue. */
  function etatNoeud(i) {
    const s = mq.sys, o = mq.o, charge = MQ.chargeDe(s, i);
    return h("div", { class: "scores" },
      h("span", null, "Ce qui la porte"), h("span", { raw: MQ.unitesDe(s, i).length + " unités : " + origineUnites(i) }),
      h("span", null, "Trafic qu’elle traite"), h("span", { raw: fr(charge, 0) + " passages par tour" + (o.carrefours ? " · capacité " + o.capTraitement + (charge > o.capTraitement ? " : saturée, chaque passage coûte " + fr(s.cn[i], 2) + " de plus" : "") : "") }),
      h("span", null, "Ce qu’elle distribue"), h("span", { raw: fr(s.lw[i], 1) + " de largeur de routes" + (o.carrefours ? " · limite " + o.capDistribution + (s.lw[i] > o.capDistribution - 0.5 ? " : atteinte" : "") : "") }));
  }
  function ficheNotion(i) {
    if (estIdee(i)) return ficheIdee(i);
    const m = mq.monde, s = mq.sys, hub = i % m.P === 0;
    const voies = s.adj[i].filter((e) => s.w[e] > 0).sort((x, y) => s.w[y] - s.w[x]);
    const besoins = m.actives.filter((q) => q.notions.includes(i));
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Domaine " + nomDomaine(m.dom[i]), hub ? h("span", { class: "badge", text: "Carrefour" }) : null),
      h("h2", { text: nomNotion(i) }),
      h("p", { class: "lead", text: hub ? "Le carrefour de son domaine : les ponts de départ vers les domaines voisins partent d’ici." : "Une notion parmi " + milliers(m.n) + ". Les demandes la réunissent à d’autres, dans son domaine ou ailleurs." }),
      etatNoeud(i),
      h("div", { class: "bloc note" }, h("h3", { raw: "Routes en ce moment · " + voies.length }), h("div", { class: "rels" }, voies.map((e) => {
        const j = s.la[e] === i ? s.lb[e] : s.la[e];
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) }), h("span", { class: "vb", text: classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) }));
      }))),
      besoins.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Besoins qui la concernent · " + besoins.length }), h("div", { class: "idx" }, h("div", { class: "grp" }, besoins.map((q) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "tache", id: String(q.id) }) }, enumerer(q.notions, 5)))))) : null);
  }
  /* Une notion créée par le système. */
  function ficheIdee(z) {
    const m = mq.monde, s = mq.sys, f = ideeDe(z), T0 = m.tour;
    if (!f) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("div", { class: "eyebrow" }, "Notion créée"), h("h2", { text: "Idée oubliée" }), h("p", { class: "lead", text: "Cette notion n’avait plus aucune route depuis longtemps : le système l’a oubliée." }));
    const voies = s.adj[z].filter((e) => s.w[e] > 0).sort((x, y) => s.w[y] - s.w[x]), chantiers = s.adj[z].filter((e) => s.reste[e] > 0).length, doms = new Set();
    let passages = 0;
    for (const e of voies) { const j = s.la[e] === z ? s.lb[e] : s.la[e]; if (j < s.n) doms.add(m.dom[j]); MQ.usage(s, e); passages += (s.u[e] / s.tauU) * T0; }
    const vivants = f.origine.filter((p) => p < s.n || s.cree.has(p));
    let portee = 0;                                                   // les notions du monde qui partagent au moins une unité avec elle
    for (let i = 0; i < m.n; i++) if (MQ.communes(m.unites[i], f.unites) > 0) portee++;
    const reste = (s.o.reserve ? s.g.memoireIdee : s.g.essaiVoie) - enTours(m.t - f.utile);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Notion créée par le système", h("span", { class: "badge", text: voies.length ? "Reliée" : chantiers ? "En chantier" : "En réserve" })),
      h("h2", { text: nomNotion(z) }),
      h("p", { class: "lead", text: "Née il y a " + fr(enTours(m.t - f.ne), 0) + " tours, " + MQ_FORMES[f.forme] + ", du rapprochement de " + f.origine.length + " notions" + (f.origine.length > 2 ? " réunies par la même activité." : " que rien ne pouvait relier directement.") + " Elle a pris quelques unités à chacune : sa portée s’arrête là." }),
      h("div", { class: "scores" },
        h("span", null, "Routes"), h("span", { raw: voies.length + (chantiers ? " · " + chantiers + " en chantier" : "") }),
        h("span", null, "Ce qui la porte"), h("span", { raw: f.unites.length + " unités : " + origineUnites(z) }),
        h("span", null, "Notions qu’elle pourrait relier"), h("span", { raw: portee + " sur " + milliers(m.n) + " · " + s.adj[z].length + " déjà essayées avec succès" }),
        h("span", null, "Trafic qu’elle traite"), h("span", { raw: fr(MQ.chargeDe(s, z), 0) + " passages par tour" + (mq.o.carrefours ? " · capacité " + mq.o.capTraitement : "") }),
        h("span", null, "Domaines reliés par elle"), h("span", { raw: String(doms.size) }),
        h("span", null, "Passages"), h("span", { raw: voies.length ? fr(passages / 2, 1) + " par tour" : "aucun" }),
        h("span", null, "Entretien de ses routes"), h("span", { raw: voies.length ? fr(voies.reduce((a, e) => a + mq.o.prixLargeur * s.w[e] + mq.o.forfait, 0), 2) + " par tour" : "aucun : pas de route" })),
      h("p", { text: voies.length >= 3 ? "Elle est devenue un relais : d’autres notions s’y sont reliées, et des demandes passent par elle pour aller d’un domaine à l’autre. Comme tout carrefour, elle a ses limites."
        : voies.length ? "Elle a une route, mais pas encore de quoi faire un pont : il lui en faut au moins deux."
        : chantiers ? "Le système construit ses premières routes : la projection a jugé que le pont valait son entretien."
        : "Elle n’a aucune route : elle est en réserve et ne coûte rien. Si un trajet pénible revient entre les domaines qu’elle touche, le système la réexaminera. " + (reste > 0 ? "Sans cela, elle sera oubliée dans " + fr(reste, 0) + " tours." : "Elle sera bientôt oubliée.") }),
      voies.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Ses routes · " + voies.length }), h("div", { class: "rels" }, voies.map((e) => {
        const j = s.la[e] === z ? s.lb[e] : s.la[e];
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) }), h("span", { class: "vb", text: classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) }));
      }))) : null,
      h("div", { class: "bloc note" }, h("h3", { raw: "Les notions dont elle est née · " + f.origine.length }), h("div", { class: "idx" }, h("div", { class: "grp" }, vivants.map((p) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "notion", id: String(p) }) }, nomNotion(p))))),
        vivants.length < f.origine.length ? h("p", { class: "muted", text: (f.origine.length - vivants.length) + " d’entre elles étaient des idées, oubliées depuis." }) : null),
      h("p", { class: "muted", text: "Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + ". Elles changent tant que la simulation tourne." }));
  }
  function ficheVoieMq(k) {
    const s = mq.sys, N = s.N, i = Math.floor(k / N), j = k % N, m = mq.monde, e = MQ.connue(s, i, j), T0 = m.tour;
    if (e === undefined) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("h2", null, nomNotion(i), h("span", { class: "arrow", raw: " — " }), nomNotion(j)), h("p", { class: "lead", text: "Cette liaison a été oubliée : le système ne s’en souvient plus." }));
    const w = s.w[e], ex = w > 0 ? MQ.examiner(s, e) : null, charge = mq.o.prixLargeur * w + mq.o.forfait, juste = mq.o.entretien === "juste";
    MQ.usage(s, e);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Voie · " + (w > 0 ? classeLargeur(w) : s.reste[e] > 0 ? "en chantier" : "en réserve")),
      h("h2", null, nomNotion(i), h("span", { class: "arrow", raw: " — " }), nomNotion(j)),
      h("p", { class: "lead", text: estIdee(i) || estIdee(j) ? "Une travée entre une notion et une idée que le système a créée." : m.dom[i] === m.dom[j] ? "Une voie à l’intérieur d’un domaine." : "Une liaison directe entre deux domaines." }),
      h("div", { class: "scores" },
        h("span", null, "Largeur"), h("span", { raw: fr(w, 2) + " sur 4" }),
        h("span", null, "Origine"), h("span", { text: MQ_ORIGINES[s.origine[e]] || "Réseau de départ" }),
        h("span", null, "Trafic récent"), h("span", { raw: fr((s.u[e] / s.tauU) * T0, 1) + " passages par tour" }),
        h("span", null, "Solidité"), h("span", { raw: fr(MQ.solidite(s, e), 2) + " sur 1" + (mq.o.consolidation ? "" : " · la consolidation est coupée") }),
        h("span", null, "Entretien"), h("span", { raw: w > 0 ? fr(charge, 2) + " par tour, dont " + fr(mq.o.forfait, 2) + " de forfait" : "aucun : pas de route" }),
        h("span", null, "Sa dernière unité de largeur"), h("span", { raw: w > 0 ? "rapporte " + fr(MQ.rapporte(s, e) * T0, 2) + " par tour, coûte " + fr(mq.o.prixLargeur, 2) : "—" }),
        h("span", null, "Si on la fermait"), h("span", { raw: ex ? "détour de " + fr(ex.detour) + " par passage, au lieu de " + fr(ex.cout) : "—" }),
        h("span", null, "Ce qu’elle fait gagner"), h("span", { raw: ex ? fr(ex.gain * T0, 2) + " par tour" : "—" }),
        h("span", null, "Chantier"), h("span", { text: s.reste[e] > 0 ? "en cours, jusqu’à la largeur " + fr(s.cible[e], 0) : "aucun" })),
      ex && charge > 0 ? h("p", { text: !juste ? "Avec la règle d’entretien choisie, les routes ne sont pas jugées une à une : celle-ci cède de la largeur avec les autres quand la limite est atteinte."
        : ex.protegee ? "Elle est récente ou en chantier : elle a encore le temps de faire ses preuves avant d’être passée en revue."
        : ex.gain * T0 * (1 + s.g.marge) >= charge ? "Détour compris, elle fait gagner assez pour ce qu’elle coûte : elle reste ouverte."
        : mq.o.fermeture ? "Détour compris, elle coûte plus qu’elle ne fait gagner : à sa prochaine revue, elle sera fermée, et la liaison ira en réserve."
        : "Détour compris, elle coûte plus qu’elle ne fait gagner. La fermeture de routes n’est pas en service : elle reste." }) : null,
      h("p", { class: "muted", text: "Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + ". Elles changent tant que la simulation tourne." }),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(i) }) }, "← " + nomNotion(i)), h("button", { class: "btn", type: "button", onclick: () => select({ t: "notion", id: String(j) }) }, nomNotion(j) + " →")));
  }
  function legendeMaquette() {
    const grp = (...k) => h("div", { class: "grp" }, k);
    elLegend.append(
      grp(it(glyph("w4"), "réseau de départ"), it(glyph("w4", "c"), "trouvée par l’activité libre"), it(glyph("w4", "a"), "construite par chantier"), it(glyph("w4", "b"), "chantier en cours")), h("span", { class: "sep" }),
      grp(it(glyph("dot", "n"), "notion, demande"), it(glyph("dot", "c"), "notion créée, marche libre, essai")));
  }
