/* ============================================================================
   MAQUETTE EXÉCUTABLE — les règles du réseau de routes, en petit.

   Un monde : des notions réparties en domaines ; des tâches qui demandent de
   relier deux notions ; un contexte qui change de temps en temps, précédé
   d'indices plus ou moins fiables. Entre deux domaines, seules quelques
   liaisons sont possibles, et le système ne sait pas lesquelles : il doit
   les essayer pour les trouver.

   Un système : un réseau de voies de largeur variable, qui applique à chaque
   étape les règles du modèle.

     R1 routage        le trafic prend le chemin le moins coûteux
     R2 plasticité     ce qui a servi s'élargit
     R4 entretien      garder une voie se paie à chaque étape ; le système règle ce qu'il
                       garde, et la somme des largeurs ne dépasse jamais le budget
     R5 anticipation   projeter ce qu'une liaison vaudrait, investir avant le besoin
     R6 exploration    essayer des liaisons, pour un problème ou pour rien
     R8 réserve        se souvenir des liaisons trouvées mais pas encore utiles

   Ne sont pas simulés : la consolidation (R3), l'arbre des idées (R7) et le
   méta-apprentissage (R9), à une exception près : la fiabilité des indices
   est apprise à l'usage.

   Tout est déterministe pour une graine donnée. Aucune dépendance.
   S'utilise dans Node (require) comme dans la page (variable MAQUETTE).
   ========================================================================== */
(function (racine, fabrique) {
  if (typeof module === "object" && module.exports) module.exports = fabrique();
  else racine.MAQUETTE = fabrique();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAUTS = {
    monde: {
      domaines: 6,                 // nombre de domaines de connaissances
      parDomaine: 4,               // notions par domaine (la première est le carrefour)
      unitaire: true,              // toute liaison a la même longueur : seul compte le nombre de liaisons traversées
      densite: 0.1,                // part des liaisons entre domaines qui sont réellement possibles
      nouveaute: 0.06,             // part des tâches inédites (deux domaines, jamais vues)
      bascule: 800,                // le contexte change toutes les N étapes (0 = jamais)
      fenetreIndices: 150,         // des indices précèdent chaque bascule pendant N étapes
      tauxIndices: 0.12,           // probabilité d'un indice par étape dans cette fenêtre
      fiabilite: 0.7,              // part des indices qui annoncent une vraie tâche à venir
      habituellesInternes: 2,      // tâches habituelles par domaine
      habituellesTransversales: 6, // tâches habituelles entre deux domaines
      remplacees: 3,               // tâches transversales remplacées à chaque bascule
    },
    systeme: {
      budget: 120,                 // plafond : somme maximale des largeurs entretenues
      prixEntretien: 0.007,        // R4 : effort payé à chaque étape pour une unité de largeur entretenue (0 = l'entretien ne coûte rien)
      prixLiaison: 0.007,          // R4 : forfait payé à chaque étape pour chaque voie de la carte, quelle que soit sa largeur (0 = seule la largeur se paie)
      fermeture: true,             // R4 : avec la règle « juste », passer les voies en revue et fermer celles qui coûtent plus que le détour qu'elles évitent
      tracerReouverture: false,    // R8 : faux = ressortir une liaison de la réserve, c'est refaire le calcul, pas refaire la route
      econome: true,               // R4 : avec les règles autres que « juste », le système règle la largeur totale qu'il entretient, sous le plafond
      plasticite: true,            // R2
      entretien: "juste",          // R4 : "juste" | "proportionnel" | "selectif" | "egal" | "elagage"
      ciblee: true,                // R6 : chercher une liaison quand une tâche est pénible
      exploration: 0.08,           // R6 : part des étapes avec un essai gratuit, sans problème à résoudre
      projection: true,            // R5 : évaluer une liaison trouvée et ouvrir un chantier
      reserve: true,               // R8 : se souvenir des liaisons trouvées, et les rouvrir quand le besoin se présente
      anticipation: true,          // R5 : chercher et construire dès les indices, avant la bascule
    },
    regles: {
      vImpro: 0.25,                // vitesse sans voie : on improvise, lentement
      vPente: 1.1, vExp: 0.8,      // vitesse d'une voie de largeur w : vImpro + vPente · w^vExp
      eta: 0.2, wMax: 4,           // gain de largeur à chaque passage, largeur maximale
      wNeuf: 0.4,                  // largeur de la trace laissée par une liaison tout juste trouvée
      tauUsage: 150,               // mémoire de l'usage, en étapes
      tauValeur: 300,              // durée de protection d'une voie jugée prometteuse
      tauxEntretien: 0.5,          // part du dépassement de budget résorbée à chaque étape
      selectivite: 1, beta: 2,     // une voie utile cède moins : érosion ∝ largeur / (1 + selectivite · (usage + beta · valeur))
      seuilOubli: 0.05,            // sous cette largeur, la voie sort de la carte
      delaiReglage: 150,           // le système observe son trafic pendant N étapes avant de régler ce qu'il entretient
      tauMarge: 100,               // lissage de ce que rapporte la dernière unité de largeur
      rythmeVisee: 0.002,          // la largeur visée change au plus de 0,2 % par étape : régler est lent
      viseeMin: 5,                 // largeur visée minimale
      rythmeJuste: 0.01,           // entretien « au juste prix » : une voie qui ne rapporte rien perd 1 % de sa largeur par étape
      periodeRevue: 25,            // fermeture : les voies sont passées en revue toutes les N étapes
      tauLong: 600,                // fermeture : mémoire longue de l'usage, pour ne pas fermer une voie qui sert rarement mais régulièrement
      essaiVoie: 100,              // fermeture : une voie qui vient d'apparaître a N étapes pour faire ses preuves
      coutExploration: 0.05,       // essayer une liaison coûte cette part de son improvisation
      probaCiblee: 0.5,            // chance de chercher une liaison quand une tâche a dû faire un détour
      essaisParIndice: 3,          // nombre d'essais déclenchés par un indice
      horizon: 400,                // horizon de la projection, en étapes
      marge: 0.25,                 // on n'investit que si le gain dépasse les coûts de 25 %
      coutChantier: 0.5,           // effort pour construire une unité de largeur, par unité de distance
      rythmeChantier: 0.03,        // largeur construite par étape : restructurer est lent
      coutEvaluation: 0.02,        // effort d'une projection
      tauCroyance: 400,            // mémoire des tâches rencontrées
      frequenceType: 0.03,         // fréquence supposée d'une tâche annoncée par un indice
      attente: 120,                // délai avant de réévaluer une même liaison
      fenetreRecente: 250,         // « après bascule » : les N étapes qui suivent
    },
  };

  /* ---- hasard reproductible (mulberry32) ---- */
  function hasard(graine) {
    let a = graine >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const cle = (n, i, j) => (i < j ? i * n + j : j * n + i);
  const vitesse = (w, g) => g.vImpro + (w > 0 ? g.vPente * Math.pow(w, g.vExp) : 0);

  /* ==========================================================================
     LE MONDE
     ========================================================================== */
  function creerMonde(graine, options) {
    const p = Object.assign({}, DEFAUTS.monde, options || {});
    const r = hasard(graine * 2654435761 + 97);
    const D = p.domaines, n = D * p.parDomaine;
    const pos = [], dom = new Int8Array(n), d = new Float64Array(n * n), possible = new Uint8Array(n * n);
    for (let k = 0; k < D; k++) {
      const ang = ((k + 0.5) / D) * Math.PI * 2, cx = Math.cos(ang) * 6.4, cz = Math.sin(ang) * 6.4;
      for (let q = 0; q < p.parDomaine; q++) {
        const i = k * p.parDomaine + q;
        dom[i] = k;
        if (q === 0) pos[i] = [cx, 0.5, cz];
        else {
          const a2 = ((q - 1) / Math.max(1, p.parDomaine - 1)) * Math.PI * 2 + r() * 0.6, rr = 1.7 + r() * 0.5;
          pos[i] = [cx + Math.cos(a2) * rr, (r() - 0.5) * 1.2, cz + Math.sin(a2) * rr];
        }
      }
    }
    const internes = [], transversales = [], entre = [];
    for (let k = 0; k < D * D; k++) entre.push([]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const x = Math.hypot(pos[i][0] - pos[j][0], pos[i][1] - pos[j][1], pos[i][2] - pos[j][2]);
      d[i * n + j] = d[j * n + i] = p.unitaire ? 1 : x;
      if (dom[i] === dom[j]) { internes.push([i, j]); possible[i * n + j] = 1; }
      else { transversales.push([i, j]); entre[dom[i] * D + dom[j]].push([i, j]); }
    }
    // entre deux domaines, seules quelques liaisons sont possibles
    for (let a = 0; a < D; a++) for (let b = a + 1; b < D; b++) {
      const liste = entre[a * D + b].slice(), nb = p.densite >= 1 ? liste.length : Math.max(1, Math.round(p.densite * liste.length));
      for (let x = 0; x < nb; x++) { const y = x + Math.floor(r() * (liste.length - x)), q = liste[y]; liste[y] = liste[x]; liste[x] = q; possible[q[0] * n + q[1]] = 1; }
    }
    const ponts = [];
    for (let k = 0; k + 1 < D; k++) { const i = k * p.parDomaine, j = (k + 1) * p.parDomaine; possible[i * n + j] = 1; ponts.push([i, j]); }   // une chaîne de ponts connus
    const m = { graine, p, n, D, pos, dom, d, r, t: 0, possible, internes, transversales, entre, ponts, habituelles: [], futures: null,
      prochaine: p.bascule > 0 ? p.bascule : Infinity, derniereBascule: -1e9, recentes: new Set(), bascules: [] };
    const pris = new Set();
    const tirer = (liste) => { for (let essai = 0; essai < 200; essai++) { const q = liste[Math.floor(r() * liste.length)], k = cle(n, q[0], q[1]); if (!pris.has(k)) { pris.add(k); return q; } } return null; };
    for (let k = 0; k < D; k++) {
      const ici = internes.filter((q) => dom[q[0]] === k);
      for (let x = 0; x < p.habituellesInternes; x++) { const q = tirer(ici); if (q) m.habituelles.push({ a: q[0], b: q[1], poids: 0.5 + r(), transversale: false }); }
    }
    for (let x = 0; x < p.habituellesTransversales; x++) { const q = tirer(transversales); if (q) m.habituelles.push({ a: q[0], b: q[1], poids: 0.5 + r(), transversale: true }); }
    return m;
  }
  const entreDomaines = (m, i, j) => { const a = m.dom[i], b = m.dom[j]; return m.entre[Math.min(a, b) * m.D + Math.max(a, b)]; };

  /* Un pas du monde : une tâche, parfois un indice, parfois une bascule.
     Le tirage ne dépend d'aucun système : deux systèmes peuvent vivre la même histoire. */
  function evenement(m) {
    const p = m.p, r = m.r, n = m.n, ev = { t: m.t, tache: null, indice: null, bascule: false };
    const habituelle = (a, b) => m.habituelles.some((h) => cle(n, h.a, h.b) === cle(n, a, b));
    if (m.prochaine !== Infinity) {
      if (!m.futures && m.t >= m.prochaine - p.fenetreIndices) {
        m.futures = [];
        for (let essai = 0; essai < 400 && m.futures.length < p.remplacees; essai++) {
          const q = m.transversales[Math.floor(r() * m.transversales.length)];
          if (!habituelle(q[0], q[1]) && !m.futures.some((f) => cle(n, f[0], f[1]) === cle(n, q[0], q[1]))) m.futures.push(q);
        }
      }
      if (m.futures && m.t < m.prochaine && r() < p.tauxIndices) {
        const vrai = r() < p.fiabilite;
        const q = vrai ? m.futures[Math.floor(r() * m.futures.length)] : m.transversales[Math.floor(r() * m.transversales.length)];
        ev.indice = { a: q[0], b: q[1], vrai };
      }
      if (m.t >= m.prochaine) {
        const tr = m.habituelles.filter((h) => h.transversale);
        for (let x = 0; x < p.remplacees && tr.length; x++) { const h = tr.splice(Math.floor(r() * tr.length), 1)[0]; m.habituelles.splice(m.habituelles.indexOf(h), 1); }
        m.recentes = new Set();
        for (const q of m.futures || []) { m.habituelles.push({ a: q[0], b: q[1], poids: 0.5 + r(), transversale: true }); m.recentes.add(cle(n, q[0], q[1])); }
        m.derniereBascule = m.t; m.bascules.push(m.t); m.futures = null; m.prochaine += p.bascule; ev.bascule = true;
      }
    }
    if (r() < p.nouveaute) {
      let q = null;
      for (let essai = 0; essai < 50; essai++) { q = m.transversales[Math.floor(r() * m.transversales.length)]; if (!habituelle(q[0], q[1])) break; }
      ev.tache = { a: q[0], b: q[1], type: "inedite" };
    } else {
      let total = 0;
      for (const h of m.habituelles) total += h.poids;
      let x = r() * total, choisi = m.habituelles[m.habituelles.length - 1];
      for (const h of m.habituelles) { x -= h.poids; if (x <= 0) { choisi = h; break; } }
      const recente = choisi.transversale && m.recentes.has(cle(n, choisi.a, choisi.b)) && m.t - m.derniereBascule < DEFAUTS.regles.fenetreRecente;
      ev.tache = { a: choisi.a, b: choisi.b, type: !choisi.transversale ? "interne" : recente ? "recente" : "transversale" };
    }
    m.t++;
    return ev;
  }
  function reglerBascule(m, periode) { m.p.bascule = periode; m.futures = null; m.prochaine = periode > 0 ? m.t + periode : Infinity; }

  /* ==========================================================================
     LE SYSTÈME
     ========================================================================== */
  function nouvellesStats() {
    return { etapes: 0, effortTaches: 0, effortExploration: 0, effortChantier: 0, effortEvaluation: 0, effortEntretien: 0, effortForfait: 0, entretien: 0, routes: 0, visee: 0,
      parType: { interne: [0, 0], transversale: [0, 0], inedite: [0, 0], recente: [0, 0] },
      essais: 0, decouvertes: 0, oublis: 0, rouvertes: 0, chantiers: 0, chantiersTermines: 0, reprises: 0, anticipes: 0, fermetures: 0, improvisations: 0 };
  }
  function creerSysteme(monde, options, regles, graine) {
    const o = Object.assign({}, DEFAUTS.systeme, options || {}), g = Object.assign({}, DEFAUTS.regles, regles || {}), n = monde.n;
    const s = { monde, o, g, n, t: 0, r: hasard((graine || monde.graine) * 7919 + 13),
      w: new Float64Array(n * n),        // largeur durable de chaque voie
      u: new Float64Array(n * n),        // trace d'usage récent
      uLong: new Float64Array(n * n),    // trace d'usage sur une longue période
      depuis: new Float64Array(n * n).fill(-1e9),   // étape où la voie est apparue sur la carte
      paires: monde.internes.concat(monde.transversales),
      valeur: new Float64Array(n * n),   // valeur attendue : protège une voie le temps qu'elle fasse ses preuves
      cible: new Float64Array(n * n),    // largeur visée par un chantier en cours
      reste: new Float64Array(n * n),    // largeur qu'il reste à construire
      connu: new Int8Array(n * n),       // 1 liaison connue · 0 jamais essayée · −1 essayée, impossible
      origine: new Uint8Array(n * n),    // 0 réseau de départ · 2 trouvée par exploration · 3 construite par chantier
      depart: new Uint8Array(n * n),
      c: new Float64Array(n * n), D: new Float64Array(n * n), Dfrais: -1, prix: 0, prixFrais: -1,
      visee: o.budget, marge: -1,        // largeur totale visée (sous le plafond) · ce que rapporte la dernière unité de largeur, lissé
      croyance: new Map(), indices: new Map(), aVerifier: [], pChapeau: 0.5, pPoids: 2,
      dernierEval: new Map(), tachesCache: null,
      stats: nouvellesStats(), journal: [], dernier: null,
      _dist: new Float64Array(n), _vu: new Uint8Array(n), _pred: new Int16Array(n) };
    for (const q of monde.internes) { const k = cle(n, q[0], q[1]); s.w[k] = 1.5; s.connu[k] = 1; s.depart[k] = 1; }
    for (const q of monde.ponts) { const k = cle(n, q[0], q[1]); s.w[k] = 2; s.connu[k] = 1; s.depart[k] = 1; }
    rafraichirCouts(s);
    return s;
  }
  /* Le coût de chaque liaison connue. En mode « projeté », les chantiers en cours comptent
     comme terminés : on n'ouvre pas un second pont là où un premier est déjà en construction. */
  function rafraichirCouts(s, projete) {
    const n = s.n, g = s.g, d = s.monde.d;
    for (let i = 0; i < n; i++) {
      s.c[i * n + i] = Infinity;
      for (let j = i + 1; j < n; j++) {
        const k = i * n + j, w = projete && s.cible[k] > s.w[k] ? s.cible[k] : s.w[k];
        const x = s.connu[k] === 1 ? d[k] / vitesse(w, g) : Infinity;
        s.c[k] = x; s.c[j * n + i] = x;
      }
    }
    s.Dfrais = -1;
  }
  function coutEntretien(s) { let c = 0; const w = s.w; for (let k = 0; k < w.length; k++) c += w[k]; return c; }

  /* R1 — le trafic prend le chemin le moins coûteux parmi les liaisons connues. */
  function chemin(s, a, b) {
    const n = s.n, c = s.c, dist = s._dist, vu = s._vu, pred = s._pred;
    for (let i = 0; i < n; i++) { dist[i] = Infinity; vu[i] = 0; pred[i] = -1; }
    dist[a] = 0;
    for (let k = 0; k < n; k++) {
      let m = -1, best = Infinity;
      for (let i = 0; i < n; i++) if (!vu[i] && dist[i] < best) { best = dist[i]; m = i; }
      if (m < 0 || m === b) break;
      vu[m] = 1;
      const row = m * n;
      for (let j = 0; j < n; j++) if (!vu[j]) { const x = best + c[row + j]; if (x < dist[j]) { dist[j] = x; pred[j] = m; } }
    }
    const noeuds = [];
    for (let x = b; x !== -1; x = pred[x]) noeuds.push(x);
    noeuds.reverse();
    return { cout: dist[b], noeuds };
  }
  function toutesDistances(s) {
    if (s.Dfrais === s.t) return;
    const n = s.n, D = s.D;
    D.set(s.c);
    for (let i = 0; i < n; i++) D[i * n + i] = 0;
    for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) {
      const ik = D[i * n + k];
      if (ik === Infinity) continue;
      for (let j = 0; j < n; j++) { const x = ik + D[k * n + j]; if (x < D[i * n + j]) D[i * n + j] = x; }
    }
    s.Dfrais = s.t;
  }

  /* Ce que le système croit devoir faire : les tâches rencontrées, et celles qu'annoncent les indices. */
  function taches(s) {
    if (s.tachesCache) return s.tachesCache;
    const n = s.n, T = [];
    for (const [k, f] of s.croyance) T.push({ a: Math.floor(k / n), b: k % n, f });
    if (s.o.anticipation) for (const [k, nb] of s.indices) T.push({ a: Math.floor(k / n), b: k % n, f: (1 - Math.pow(1 - s.pChapeau, nb)) * s.g.frequenceType });
    return (s.tachesCache = T);
  }
  /* Ce qu'une voie rapporte, par étape, pour sa dernière unité de largeur : son trafic récent
     multiplié par l'effort que cette unité fait gagner à chaque passage. */
  function rapporte(s, k) {
    const g = s.g, w = s.w[k], v = vitesse(w, g), dv = g.vPente * g.vExp * Math.pow(w, g.vExp - 1);
    return ((s.u[k] / g.tauUsage) * s.monde.d[k] * dv) / (v * v);
  }
  /* Ce que coûterait en effort, par étape, une unité de largeur reprise par l'entretien :
     la moyenne de ce que rapportent les voies, pondérée par ce que chacune céderait. */
  function valeurMarginale(s) {
    const o = s.o, g = s.g;
    let num = 0, den = 0;
    for (let k = 0; k < s.w.length; k++) {
      const w = s.w[k];
      if (w <= 0) continue;
      const poids = o.entretien === "selectif" || o.entretien === "elagage" ? w / (1 + g.selectivite * (s.u[k] + g.beta * s.valeur[k])) : w;
      num += poids * rapporte(s, k); den += poids;
    }
    return den > 0 ? num / den : 0;
  }
  /* L'entretien se paie-t-il au prix, voie par voie ou par une largeur visée ? Et quelle est la limite du moment ? */
  const auPrix = (s) => s.o.prixEntretien > 0 && (s.o.econome || s.o.entretien === "juste");
  const limite = (s) => (s.o.econome && s.o.prixEntretien > 0 && s.o.entretien !== "juste" ? Math.min(s.o.budget, s.visee) : s.o.budget);
  /* Ce que coûterait, par étape, une unité de largeur prise aux voies que l'entretien ferait céder. */
  function prixOmbre(s) {
    if (s.prixFrais === s.t) return s.prix;
    const lim = limite(s), cout = coutEntretien(s);
    let prix = 0;
    if (cout > 0.9 * lim) prix = valeurMarginale(s) * Math.min(1, (cout - 0.9 * lim) / (0.1 * lim));
    s.prix = prix; s.prixFrais = s.t;
    return prix;
  }
  /* Ce que coûte, par étape, une unité de largeur de plus : ce qu'elle prend aux autres voies,
     et jamais moins que ce qu'elle coûte à entretenir. */
  function prixLargeur(s) { const p = prixOmbre(s); return auPrix(s) && s.o.prixEntretien > p ? s.o.prixEntretien : p; }
  /* R4 — régler ce qu'on entretient. Tant que la dernière unité de largeur rapporte moins qu'elle
     ne coûte, la largeur visée diminue ; dans le cas contraire elle remonte, sans dépasser le plafond. */
  function regler(s) {
    const o = s.o, g = s.g;
    if (s.t < g.delaiReglage) return;
    const mu = valeurMarginale(s), cout = coutEntretien(s);
    s.marge = s.marge < 0 ? mu : s.marge + (mu - s.marge) / g.tauMarge;
    const r = Math.max(-1, Math.min(1, s.marge / o.prixEntretien - 1));
    const base = r < 0 ? Math.min(s.visee, cout) : Math.max(s.visee, cout);
    s.visee = Math.max(g.viseeMin, Math.min(o.budget, base * (1 + g.rythmeVisee * r)));
  }
  /* R4 — entretien « au juste prix » : chaque voie est jugée seule. Si sa dernière unité de largeur
     rapporte moins qu'elle ne coûte, elle rétrécit. Une voie tout juste construite est épargnée
     le temps de faire ses preuves. */
  function ajuster(s) {
    const g = s.g, w = s.w, c = s.o.prixEntretien;
    if (s.t < g.delaiReglage) return;
    for (let k = 0; k < w.length; k++) {
      if (w[k] <= 0 || s.reste[k] > 0) continue;
      const couvert = Math.max(rapporte(s, k) / c, Math.min(1, s.valeur[k]));
      if (couvert < 1) { w[k] -= g.rythmeJuste * w[k] * (1 - couvert); if (w[k] < g.seuilOubli) w[k] = 0; }
    }
  }

  /* La revue des voies est-elle en service ? Elle fait partie de la règle « au juste prix ». */
  const enRevue = (s) => s.o.fermeture && s.o.entretien === "juste" && s.o.plasticite && (s.o.prixEntretien > 0 || s.o.prixLiaison > 0);
  /* R4 — fermer une voie. Garder une voie coûte sa largeur, et un forfait pour sa seule existence.
     Régulièrement, le système passe ses voies en revue. Pour chacune, il compare ce qu'elle fait
     gagner (son trafic × le détour qu'elle évite) à ce qu'elle coûte (largeur × prix + forfait).
     Celle qui se paie le moins est fermée, puis on recommence : fermer une voie change le détour
     des autres. Le trafic de la voie fermée est reporté sur son détour. La liaison reste connue. */
  /* Ce que vaut une voie, détour compris : son trafic, le coût du meilleur chemin sans elle (au pire,
     on improvisera la liaison), ce qu'elle fait gagner par étape et ce qu'elle coûte par étape.
     `s.c` doit être à jour. Ne change rien au système. */
  function examiner(s, i, j) {
    const o = s.o, g = s.g, n = s.n, k = cle(n, i, j), sym = k === i * n + j ? j * n + i : i * n + j, w = s.w[k];
    const cout = s.c[k], impro = s.monde.d[k] / g.vImpro;
    s.c[k] = Infinity; s.c[sym] = Infinity;
    const det = chemin(s, i, j);
    s.c[k] = cout; s.c[sym] = cout;
    const trafic = Math.max(s.u[k] / g.tauUsage, s.uLong[k] / g.tauLong), detour = Math.min(det.cout, impro);
    return { k, sym, cout, impro, detour, noeuds: det.cout <= impro ? det.noeuds : null, trafic, gain: trafic * (detour - cout), charge: o.prixEntretien * w + o.prixLiaison,
      protegee: s.reste[k] > 0 || s.valeur[k] > 0.5 || s.t - s.depuis[k] < g.essaiVoie };
  }
  function revue(s) {
    const g = s.g, n = s.n;
    rafraichirCouts(s);
    for (let tour = 0; tour < 12; tour++) {
      let pire = null, pireSolde = 0;
      for (const q of s.paires) {
        const k = cle(n, q[0], q[1]);
        if (s.w[k] <= 0 || s.reste[k] > 0 || s.valeur[k] > 0.5 || s.t - s.depuis[k] < g.essaiVoie) continue;
        const e = examiner(s, q[0], q[1]), solde = e.gain * (1 + g.marge) - e.charge;
        if (solde < pireSolde) { pireSolde = solde; pire = e; }
      }
      if (!pire) break;
      if (pire.noeuds) for (let x = 0; x + 1 < pire.noeuds.length; x++) {
        const kk = cle(n, pire.noeuds[x], pire.noeuds[x + 1]);
        s.u[kk] += s.u[pire.k]; s.uLong[kk] += s.uLong[pire.k];
      }
      s.w[pire.k] = 0; s.u[pire.k] = 0; s.uLong[pire.k] = 0;
      s.c[pire.k] = pire.impro; s.c[pire.sym] = pire.impro;
      s.stats.fermetures++;
      noter(s, "fermeture", Math.floor(pire.k / n), pire.k % n);
    }
  }

  /* R5 — projection : que vaudrait cette liaison, une fois construite ?
     V = bénéfice attendu − coût du chantier − ce que la voie coûtera : ce qu'elle prendra
     aux autres voies, et au moins son entretien, forfait compris. */
  function evaluer(s, i, j) {
    const g = s.g, n = s.n, k = cle(n, i, j), d = s.monde.d[k], w0 = s.w[k], D = s.D;
    toutesDistances(s);
    const T = taches(s), prix = prixLargeur(s);
    // sans chantier, une liaison qui n'est qu'une trace sera refermée : c'est toute la voie, forfait compris, que le chantier engage
    const forfait = w0 < 1 ? s.o.prixLiaison * g.horizon : 0, dejaPayee = enRevue(s) && w0 < 1 ? 0 : w0;
    let best = null;
    for (const wt of [1, 2, 3]) {
      if (wt <= w0 + 0.25) continue;
      const cn = d / vitesse(wt, g);
      let gain = 0;
      for (const q of T) {
        const old = D[q.a * n + q.b];
        let neu = D[q.a * n + i] + cn + D[j * n + q.b];
        const alt = D[q.a * n + j] + cn + D[i * n + q.b];
        if (alt < neu) neu = alt;
        if (neu < old) gain += q.f * (old - neu);
      }
      const B = gain * g.horizon, C = g.coutChantier * (wt - w0) * d, R = prix * (wt - dejaPayee) * g.horizon + forfait, V = B - C - R;
      if (!best || V - g.marge * (C + R) > best.net) best = { V, net: V - g.marge * (C + R), w: wt, B, C, R };
    }
    s.stats.effortEvaluation += g.coutEvaluation;
    s.dernierEval.set(k, s.t);
    return best || { V: -Infinity, net: -Infinity, w: 0, B: 0, C: 0, R: 0 };
  }
  function noter(s, type, i, j, info) { s.journal.push({ t: s.t, type, i, j, info: info || null }); if (s.journal.length > 60) s.journal.shift(); }
  function considerer(s, i, j, source, force) {
    const k = cle(s.n, i, j);
    if (s.reste[k] > 0) return false;
    if (!force && s.t - (s.dernierEval.get(k) || -1e9) < s.g.attente) return false;
    const e = evaluer(s, i, j);
    if (e.net <= 0) return false;
    s.cible[k] = e.w; s.reste[k] = e.w - s.w[k]; s.valeur[k] = 1; s.origine[k] = 3;
    s.stats.chantiers++;
    if (source === "reserve") s.stats.reprises++;
    if (source === "indice") s.stats.anticipes++;
    noter(s, "chantier", i, j, source);
    return true;
  }
  /* R6 — essayer une liaison entre deux notions. La plupart des essais ne donnent rien. */
  function essayer(s, q, source) {
    const m = s.monde, n = s.n, k = cle(n, q[0], q[1]), g = s.g;
    s.stats.effortExploration += (g.coutExploration * m.d[k]) / g.vImpro;
    s.stats.essais++;
    if (!m.possible[k]) { s.connu[k] = -1; return false; }
    s.connu[k] = 1; s.origine[k] = 2;
    if (s.o.plasticite && s.w[k] < g.wNeuf) { if (s.w[k] <= 0) s.depuis[k] = s.t; s.w[k] = g.wNeuf; }
    s.stats.decouvertes++;
    noter(s, "decouverte", q[0], q[1], source);
    return true;
  }
  function jamaisEssayee(s, liste) {
    if (!liste || !liste.length) return null;
    for (let essai = 0; essai < 12; essai++) { const q = liste[Math.floor(s.r() * liste.length)]; if (s.connu[cle(s.n, q[0], q[1])] === 0) return q; }
    const libres = liste.filter((q) => s.connu[cle(s.n, q[0], q[1])] === 0);
    return libres.length ? libres[Math.floor(s.r() * libres.length)] : null;
  }

  /* Chercher une liaison directe entre les domaines de deux notions.
     Avec une réserve (R8), on rouvre d'abord ce qu'on a déjà trouvé ; sinon on essaie du neuf. */
  function chercher(s, a, b, source, essais, trouvees, sortie) {
    const m = s.monde, n = s.n, g = s.g, liste = entreDomaines(m, a, b);
    for (const q of liste) if (s.reste[cle(n, q[0], q[1])] > 0) return;      // un chantier relie déjà ces deux domaines
    if (s.o.reserve) {
      let rouvertes = 0;
      for (const q of liste) {
        const k = cle(n, q[0], q[1]);
        if (s.connu[k] !== 1 || s.depart[k] || s.w[k] >= 1) continue;
        if (s.o.tracerReouverture && s.o.plasticite && s.w[k] < g.wNeuf) { if (s.w[k] <= 0) s.depuis[k] = s.t; s.w[k] = g.wNeuf; }
        s.stats.effortEvaluation += g.coutEvaluation; s.stats.rouvertes++; rouvertes++;
        trouvees.push([q[0], q[1], source === "indice" ? "indice" : "reserve"]);
      }
      if (rouvertes) return;
    }
    for (let x = 0; x < essais; x++) {
      const q = jamaisEssayee(s, liste);
      if (!q) return;
      sortie.essai = q;
      if (essayer(s, q, source)) { sortie.trouvee = true; trouvees.push([q[0], q[1], source]); return; }
    }
  }

  /* R4 — entretien sous une limite : le plafond, ou la largeur que le système vise quand il est
     économe. Cinq politiques, pour comparer. */
  function entretenir(s) {
    const o = s.o, g = s.g, w = s.w;
    if (o.entretien === "juste" && o.prixEntretien > 0 && o.plasticite) ajuster(s);   // sans plasticité, le réseau est figé : rien ne s'élargit, rien ne rétrécit
    if (enRevue(s) && s.t >= g.delaiReglage && s.t % g.periodeRevue === 0) revue(s);
    const lim = limite(s);
    let cout = coutEntretien(s);
    if (cout <= lim) return cout;
    const exces = cout - lim;
    if (o.entretien === "proportionnel" || o.entretien === "juste") {
      // toutes les voies perdent la même fraction de leur largeur
      const f = 1 - (g.tauxEntretien * exces) / cout;
      for (let k = 0; k < w.length; k++) if (w[k] > 0) { w[k] *= f; if (w[k] < g.seuilOubli) w[k] = 0; }
    } else if (o.entretien === "egal") {
      // la même énergie pour toutes : les voies les plus larges sont ramenées à un plafond commun
      const l = [];
      for (let k = 0; k < w.length; k++) if (w[k] > 0) l.push(w[k]);
      l.sort((a, b) => a - b);
      let reste = lim, plafond = 0;
      for (let x = 0; x < l.length; x++) { const part = reste / (l.length - x); if (l[x] <= part) { reste -= l[x]; plafond = l[x]; } else { plafond = part; break; } }
      for (let k = 0; k < w.length; k++) if (w[k] > plafond) w[k] -= g.tauxEntretien * (w[k] - plafond);
    } else if (o.entretien === "elagage") {
      // on supprime les voies les moins utiles, en entier
      const voies = [];
      for (let k = 0; k < w.length; k++) if (w[k] > 0) voies.push(k);
      voies.sort((a, b) => (s.u[a] + g.beta * s.valeur[a]) - (s.u[b] + g.beta * s.valeur[b]) || w[a] - w[b]);
      for (const k of voies) { if (cout <= lim) break; cout -= w[k]; w[k] = 0; }
    } else {
      // sélectif : chaque voie cède en proportion de sa largeur, mais d'autant moins qu'elle sert
      let somme = 0;
      for (let k = 0; k < w.length; k++) if (w[k] > 0) somme += w[k] / (1 + g.selectivite * (s.u[k] + g.beta * s.valeur[k]));
      const a = (g.tauxEntretien * exces) / somme;
      for (let k = 0; k < w.length; k++) if (w[k] > 0) {
        w[k] -= (a * w[k]) / (1 + g.selectivite * (s.u[k] + g.beta * s.valeur[k]));
        if (w[k] < g.seuilOubli) w[k] = 0;
      }
    }
    return coutEntretien(s);
  }

  /* Un pas du système, pour un événement du monde. */
  function pas(s, ev) {
    const o = s.o, g = s.g, n = s.n, m = s.monde, st = s.stats;
    const trouvees = [], sortie = { chemin: null, effort: 0, type: ev.tache.type, essai: null, trouvee: false };
    s.tachesCache = null;

    // l'usage et la valeur attendue s'estompent ; la mémoire des tâches aussi
    const du = 1 - 1 / g.tauUsage, dv = 1 - 1 / g.tauValeur, dc = 1 - 1 / g.tauCroyance, dl = 1 - 1 / g.tauLong;
    for (let k = 0; k < s.u.length; k++) { if (s.u[k] > 0) s.u[k] *= du; if (s.valeur[k] > 0) s.valeur[k] *= dv; if (s.uLong[k] > 0) s.uLong[k] *= dl; }
    for (const [k, f] of s.croyance) { const x = f * dc; if (x < 2e-4) s.croyance.delete(k); else s.croyance.set(k, x); }

    // un indice annonce une tâche (à tort ou à raison) : on cherche et on réexamine dès maintenant
    if (ev.indice && o.anticipation && o.projection) {
      const k = cle(n, ev.indice.a, ev.indice.b);
      s.indices.set(k, (s.indices.get(k) || 0) + 1);
      chercher(s, ev.indice.a, ev.indice.b, "indice", g.essaisParIndice, trouvees, sortie);
    }
    // la bascule passée, on vérifiera si les indices disaient vrai : c'est ainsi que l'anticipation s'apprend
    if (ev.bascule && s.indices.size) s.aVerifier.push({ quand: s.t + 300, cles: [...s.indices.keys()] });
    for (let x = s.aVerifier.length - 1; x >= 0; x--) if (s.t >= s.aVerifier[x].quand) {
      const lot = s.aVerifier.splice(x, 1)[0];
      let vrais = 0;
      for (const k of lot.cles) { if ((s.croyance.get(k) || 0) > 0.004) vrais++; s.indices.delete(k); }
      s.pChapeau = (s.pChapeau * s.pPoids + vrais) / (s.pPoids + lot.cles.length);
      s.pPoids = Math.min(40, s.pPoids + lot.cles.length);
    }

    // R1 — la tâche : relier a et b par le chemin le moins coûteux
    const t = ev.tache, route = chemin(s, t.a, t.b), kt = cle(n, t.a, t.b);
    sortie.chemin = route.noeuds; sortie.effort = route.cout;
    st.effortTaches += route.cout; st.parType[t.type][0] += route.cout; st.parType[t.type][1]++;
    s.croyance.set(kt, (s.croyance.get(kt) || 0) + 1 / g.tauCroyance);
    // R2 — plasticité : ce qui a servi s'élargit. Au juste prix, une voie ne s'élargit que si
    // sa largeur supplémentaire rapporte plus que son entretien.
    const pese = o.entretien === "juste" && o.prixEntretien > 0 && s.t >= g.delaiReglage;
    for (let x = 0; x + 1 < route.noeuds.length; x++) {
      const k = cle(n, route.noeuds[x], route.noeuds[x + 1]);
      s.u[k] += 1; s.uLong[k] += 1;
      if (s.w[k] <= 0) st.improvisations++;
      if (!o.plasticite) continue;
      if (s.w[k] <= 0) { s.w[k] = g.wNeuf; s.depuis[k] = s.t; }
      else if (!pese || rapporte(s, k) >= o.prixEntretien) s.w[k] += g.eta * (1 - s.w[k] / g.wMax);
    }
    // R6 — exploration ciblée : la tâche a dû faire un détour par un autre domaine, on cherche une liaison directe
    let ponts = 0;
    for (let x = 0; x + 1 < route.noeuds.length; x++) if (m.dom[route.noeuds[x]] !== m.dom[route.noeuds[x + 1]]) ponts++;
    sortie.detour = ponts >= 2;
    if (o.ciblee && ponts >= 2 && m.dom[t.a] !== m.dom[t.b] && s.r() < g.probaCiblee) chercher(s, t.a, t.b, "tache", 1, trouvees, sortie);
    // R6 — exploration libre : un essai que personne ne demande
    if (o.exploration > 0 && s.r() < o.exploration) {
      const q = jamaisEssayee(s, m.transversales);
      if (q) { sortie.essai = q; if (essayer(s, q, "libre")) { sortie.trouvee = true; trouvees.push([q[0], q[1], "exploration"]); } }
    }

    // R5 — projection : chaque liaison trouvée ou rouverte est évaluée ; si elle en vaut la peine, un chantier s'ouvre
    if (o.projection && trouvees.length) {
      rafraichirCouts(s, true);
      for (const c of trouvees) if (considerer(s, c[0], c[1], c[2], true)) rafraichirCouts(s, true);
    }
    // les chantiers avancent, même sans trafic : c'est l'investissement anticipé
    for (let k = 0; k < s.reste.length; k++) if (s.reste[k] > 0) {
      const dw = Math.min(g.rythmeChantier, s.reste[k]);
      s.w[k] += dw; s.reste[k] -= dw; st.effortChantier += g.coutChantier * dw * m.d[k];
      if (s.valeur[k] < 1) s.valeur[k] = 1;
      if (s.reste[k] <= 1e-9) { s.reste[k] = 0; s.cible[k] = 0; st.chantiersTermines++; }
    }
    // R4 — entretien : le système règle ce qu'il garde, reste sous le plafond, et paie pour ce qui reste
    if (o.econome && o.prixEntretien > 0 && o.entretien !== "juste" && o.plasticite) regler(s);
    const largeur = entretenir(s);
    let routes = 0;
    for (let k = 0; k < s.w.length; k++) if (s.w[k] > 0) routes++;
    sortie.entretien = o.prixEntretien * largeur + o.prixLiaison * routes;
    st.entretien += largeur; st.routes += routes; st.visee += limite(s); st.effortEntretien += sortie.entretien; st.effortForfait += o.prixLiaison * routes;
    // sans réserve, une liaison trouvée puis effacée de la carte est oubliée : il faudra la retrouver
    if (!o.reserve) for (const q of m.transversales) {
      const k = cle(n, q[0], q[1]);
      if (s.connu[k] === 1 && !s.depart[k] && s.w[k] <= 0 && s.reste[k] <= 0) { s.connu[k] = 0; st.oublis++; }
    }
    rafraichirCouts(s);
    st.etapes++; s.t++;
    s.dernier = sortie;
    return sortie;
  }

  function bilan(s) {
    const st = s.stats, e = Math.max(1, st.etapes), moy = (x) => (x[1] ? x[0] / x[1] : NaN);
    const surcout = (st.effortExploration + st.effortChantier + st.effortEvaluation) / e, maintien = st.effortEntretien / e;
    return {
      // total : tout ce que le système dépense par étape · maintien : la part de l'entretien · horsEntretien : le reste
      total: st.effortTaches / e + surcout + maintien, horsEntretien: st.effortTaches / e + surcout, maintien, taches: st.effortTaches / e, surcout,
      routes: st.routes / e, visee: st.visee / e, forfait: st.effortForfait / e, fermetures: st.fermetures, improvisations: st.improvisations,
      exploration: st.effortExploration / e, chantier: st.effortChantier / e, evaluation: st.effortEvaluation / e,
      interne: moy(st.parType.interne), transversale: moy(st.parType.transversale), inedite: moy(st.parType.inedite), recente: moy(st.parType.recente),
      entretien: st.entretien / e, essais: st.essais, decouvertes: st.decouvertes, oublis: st.oublis, rouvertes: st.rouvertes,
      chantiers: st.chantiers, reprises: st.reprises, anticipes: st.anticipes, pChapeau: s.pChapeau,
    };
  }
  function classes(s) {
    const c = { trace: 0, sentier: 0, route: 0, renforcee: 0, autoroute: 0, largeur: 0, connues: 0, enReserve: 0, chantiers: 0 };
    for (const q of s.monde.internes.concat(s.monde.transversales)) {
      const k = cle(s.n, q[0], q[1]), w = s.w[k];
      if (s.connu[k] === 1 && !s.depart[k]) { c.connues++; if (w < 1 && s.reste[k] <= 0) c.enReserve++; }
      if (s.reste[k] > 0) c.chantiers++;
      if (w <= 0) continue;
      c.largeur += w;
      if (w < 0.75) c.trace++; else if (w < 1.5) c.sentier++; else if (w < 2.5) c.route++; else if (w < 3.5) c.renforcee++; else c.autoroute++;
    }
    return c;
  }

  /* Les variantes que l'on compare : le modèle complet, puis le même privé d'un mécanisme. */
  const VARIANTES = [
    { id: "complet", nom: "Modèle complet", o: {} },
    { id: "sans-exploration", nom: "Sans exploration libre", o: { exploration: 0 } },
    { id: "sans-anticipation", nom: "Sans anticipation", o: { anticipation: false } },
    { id: "sans-reserve", nom: "Sans réserve", o: { reserve: false } },
    { id: "sans-projection", nom: "Sans projection ni chantiers", o: { projection: false, reserve: false, anticipation: false } },
    { id: "proportionnel", nom: "Entretien : érosion proportionnelle", o: { entretien: "proportionnel" } },
    { id: "selectif", nom: "Entretien : priorité à l’usage", o: { entretien: "selectif" } },
    { id: "egal", nom: "Même entretien pour toutes", o: { entretien: "egal" } },
    { id: "elagage", nom: "Élagage dur", o: { entretien: "elagage" } },
    { id: "reactif", nom: "Réseau réactif simple", o: { exploration: 0, projection: false, reserve: false, anticipation: false } },
    { id: "habitudes", nom: "Réseau d’habitudes", o: { ciblee: false, exploration: 0, projection: false, reserve: false, anticipation: false } },
    { id: "fige", nom: "Réseau figé", o: { plasticite: false, entretien: "proportionnel", econome: false, ciblee: false, exploration: 0, projection: false, reserve: false, anticipation: false } },
  ];
  /* Le premier moteur : l'entretien ne coûte rien, seul un plafond de 60 le limite. */
  const ANCIEN = { prixEntretien: 0, prixLiaison: 0, budget: 60, entretien: "proportionnel", fermeture: false, tracerReouverture: true };
  /* Le deuxième : la largeur se paie, pas l'existence d'une voie, et aucune voie n'est fermée par décision. */
  const SANS_FORFAIT = { prixLiaison: 0, fermeture: false, tracerReouverture: true };

  /* Une expérience complète : une graine, une variante, une durée. */
  function experience(graine, optionsSysteme, optionsMonde, duree, rodage, regles) {
    const m = creerMonde(graine, optionsMonde), s = creerSysteme(m, optionsSysteme, regles, graine);
    for (let t = 0; t < duree; t++) { if (t === rodage) s.stats = nouvellesStats(); pas(s, evenement(m)); }
    return bilan(s);
  }

  return { DEFAUTS, VARIANTES, ANCIEN, SANS_FORFAIT, enRevue, examiner, creerMonde, evenement, reglerBascule, creerSysteme, pas, bilan, classes, coutEntretien, entretenir, nouvellesStats, experience, cle, vitesse, hasard, chemin, evaluer, prixOmbre, valeurMarginale, rapporte, limite };
});
