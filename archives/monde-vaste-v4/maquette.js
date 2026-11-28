/* ============================================================================
   MAQUETTE EXÉCUTABLE — les règles du réseau de routes, dans un monde vaste.

   Un monde : des centaines de notions réparties en domaines ; des besoins qui
   demandent de réunir plusieurs notions (deux au moins, souvent davantage, dans
   un, deux ou trois domaines). Chaque besoin naît, monte, décline et disparaît
   à son propre rythme : rien ne change à heure fixe. À chaque instant, une
   région concentre une part de l'activité (le fil dominant), le reste se
   partage entre les autres besoins. Entre deux domaines, seules quelques
   liaisons sont possibles, et le système ne sait pas lesquelles.

   Un système : un réseau de voies de largeur variable. À chaque pas, il traite
   une demande, et une part de son activité reste libre :

     R1 routage        le trafic prend le chemin le moins coûteux
     R2 plasticité     ce qui a servi s'élargit, si cela vaut son entretien
     R4 entretien      garder une voie se paie (largeur et forfait). Cinq règles
                       au choix : « au juste prix » (chaque voie garde la largeur
                       qui vaut son coût, et une voie qui coûte plus que le détour
                       qu'elle évite est fermée), ou une limite de largeur totale
                       tenue par érosion proportionnelle, priorité à l'usage,
                       même largeur pour toutes, ou élagage dur. Un plafond borne
                       la largeur totale dans tous les cas.
     R5 anticipation   projeter ce qu'une liaison vaudrait, investir avant le besoin
     R6 activité libre tâtonner autour d'une tâche pénible, explorer au hasard,
                       divaguer le long des routes à partir de ce qui est actif.
                       Un rapprochement qui ne peut pas se faire directement peut
                       donner naissance à une notion nouvelle : elle réunit les
                       notions rapprochées, fait le pont entre elles, et d'autres
                       notions peuvent ensuite s'y relier.
     R8 réserve        se souvenir des liaisons trouvées, des voies fermées et des
                       idées qui n'ont pas encore servi

   Le temps se compte en pas, très courts : un seul fil d'activité avance par pas.
   Les durées et les prix sont donnés en « tours » : un tour est le nombre de pas
   qu'il faut pour que chaque besoin habituel revienne une fois en moyenne. Les
   mêmes réglages valent ainsi pour un monde de 24 notions comme de 2 000.

   Le premier monde (24 notions, bascule toutes les 800 étapes, une tâche à la
   fois) et son étude sont archivés dans archives/petit-monde.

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
      domaines: 40,                // nombre de domaines de connaissances
      parDomaine: 12,              // notions par domaine (la première est le carrefour)
      voisins: 1,                  // au départ, un pont relie chaque domaine à ses N plus proches voisins (1 : un monde peu relié, tout reste à construire)
      densite: 0.01,               // part des liaisons directes entre domaines qui sont réellement possibles (une paire de notions sur cent)
      besoinsInternes: 0.5,        // besoins habituels à l'intérieur d'un domaine, par notion (6 par domaine de 12)
      besoinsTransversaux: 0.25,   // besoins habituels entre deux domaines, par notion (3 par domaine de 12)
      ampleur: 4,                  // nombre moyen de notions qu'une demande réunit (2 : seulement des paires)
      ampleurMax: 8,               // nombre maximal de notions par demande
      troisDomaines: 0.25,         // part des besoins entre domaines qui en touchent trois au lieu de deux
      portee: 0.5,                 // part des besoins entre domaines qui relient deux domaines voisins
      nouveaute: 0.06,             // part des demandes inédites (deux notions quelconques de domaines différents)
      focus: 0.4,                  // part des demandes prise par le foyer du moment : le fil dominant
      dureeFocus: 2,               // durée moyenne d'un foyer, en tours
      vie: 84,                     // durée de vie moyenne d'un besoin entre domaines, en tours
      vieInterne: 336,             // durée de vie moyenne d'un besoin interne, en tours
      annonce: 8,                  // des indices précèdent la naissance d'un besoin pendant N tours
      indices: 6,                  // nombre moyen d'indices par besoin annoncé
      fiabilite: 0.7,              // part des indices qui annoncent un vrai besoin à venir
    },
    systeme: {
      prixLargeur: 0.133,          // R4 : effort payé par tour pour une unité de largeur gardée
      forfait: 0.133,              // R4 : effort payé par tour pour chaque voie de la carte, quelle que soit sa largeur
      entretien: "juste",          // R4 : la règle. "juste" | "proportionnel" | "selectif" | "egal" | "elagage"
      plafond: 6,                  // R4 : largeur totale maximale, par notion du monde, quels que soient les prix
      econome: true,               // R4 : avec une règle autre que « juste », le système règle lui-même la largeur totale qu'il vise, sous le plafond
      plasticite: true,            // R2
      fermeture: true,             // R4 : avec la règle « juste », fermer une voie qui coûte plus que le détour qu'elle évite
      tatonnement: 0.5,            // R6 : chance de chercher une liaison directe quand une tâche a dû faire un détour
      exploration: 0.02,           // R6 : part des pas où le système essaie une liaison au hasard
      divagation: 0.08,            // R6 : part des pas où le système divague le long de ses routes
      creation: 0.3,               // R6 : chance qu'un rapprochement impossible à faire directement donne naissance à une notion nouvelle
      creationParTatonnement: false,   // faux : seules l'exploration et la divagation créent des notions ; vrai : le tâtonnement aussi, autour d'une demande pénible
      projection: true,            // R5 : évaluer une liaison trouvée et ouvrir un chantier
      reserve: true,               // R8 : se souvenir des liaisons trouvées et des voies fermées
      anticipation: true,          // R5 : chercher et construire dès les indices
    },
    regles: {
      vImpro: 0.25,                // vitesse sans voie : on improvise, lentement
      vPente: 1.1, vExp: 0.8,      // vitesse d'une voie de largeur w : vImpro + vPente · w^vExp
      eta: 0.2, wMax: 4,           // gain de largeur à chaque passage, largeur maximale
      wNeuf: 0.4,                  // largeur de la trace laissée par une liaison improvisée ou tout juste trouvée
      // ---- durées, en tours ----
      tauUsage: 8,                 // mémoire de l'usage
      tauLong: 32,                 // mémoire longue de l'usage, pour décider d'une fermeture
      tauValeur: 16,               // durée de protection d'une voie tout juste construite
      tauCroyance: 21,             // mémoire des demandes rencontrées
      delaiReglage: 8,             // le système observe son trafic avant de régler ce qu'il entretient
      horizon: 21,                 // horizon de la projection
      attente: 6,                  // délai avant de réévaluer une même liaison
      periodeRevue: 1.3,           // les voies sont passées en revue tous les N tours
      periodeAjust: 0.05,          // la largeur des voies est ajustée tous les N tours
      essaiVoie: 5,                // une voie qui vient d'apparaître a N tours pour faire ses preuves
      jeune: 10,                   // un besoin est dit « récent » pendant N tours après sa naissance
      memoireIdee: 42,             // une notion créée qui n'a aucune voie depuis N tours est oubliée (sans réserve : essaiVoie)
      tauMarge: 5,                 // lissage de ce que rapporte la dernière unité de largeur (règles autres que « juste »)
      // ---- rythmes, par tour ----
      rythmeJuste: 0.17,           // une voie qui ne rapporte rien perd 17 % de sa largeur par tour
      rythmeChantier: 0.57,        // largeur construite par tour : restructurer est lent
      frequenceType: 0.57,         // fréquence supposée d'un besoin annoncé par un indice, par tour
      rythmeVisee: 0.04,           // la largeur totale visée change au plus de 4 % par tour : régler est lent
      // ---- le reste ----
      seuilOubli: 0.05,            // sous cette largeur, la voie quitte la carte
      partRevue: 0.25,             // part des voies examinées à chaque revue
      tauxEntretien: 0.5,          // part d'un dépassement de la limite résorbée à chaque réglage
      selectivite: 1, beta: 2,     // priorité à l'usage : une voie cède en proportion de largeur / (1 + selectivite · (passages par tour + beta · protection))
      viseeMin: 0.2,               // largeur totale visée minimale, par notion
      coutExploration: 0.05,       // essayer une liaison coûte cette part de son improvisation
      coutCreation: 0.6,           // effort pour former une notion nouvelle (autant que trois essais)
      articulation: 0.3,           // chance qu'une notion créée puisse être reliée à une notion dont elle n'est pas née, quand on l'essaie
      partCreation: 0.5,           // place pour les notions créées, en part du nombre de notions du monde
      essaisParIndice: 3,          // nombre d'essais déclenchés par un indice
      marge: 0.25,                 // on n'investit, et on ne ferme, que si l'écart dépasse 25 %
      coutChantier: 0.5,           // effort pour construire une unité de largeur
      coutEvaluation: 0.02,        // effort d'une projection
      longueurMarche: 3,           // longueur moyenne d'une marche libre, en voies
      attirance: 1,                // une marche suit d'autant plus volontiers une voie qu'elle est large (0 : indifférent)
      memoireActive: 100,          // nombre de notions récemment actives d'où une marche peut partir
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
  /* Un nombre entre 0 et 1, fixé une fois pour toutes par trois entiers : sert à décider, sans table,
     si une liaison entre deux notions est possible. */
  function hachage(a, b, c) {
    let h = Math.imul(a + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35) ^ Math.imul(c + 0x165667b1, 0x27d4eb2f);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
    return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
  }
  const vitesse = (w, g) => g.vImpro + (w > 0 ? g.vPente * Math.pow(w, g.vExp) : 0);

  /* ==========================================================================
     LE MONDE
     ========================================================================== */
  function creerMonde(graine, options) {
    const p = Object.assign({}, DEFAUTS.monde, options || {});
    const r = hasard(graine * 2654435761 + 97);
    const D = p.domaines, P = p.parDomaine, n = D * P;
    const m = { graine, p, n, D, P, r, t: 0, dom: new Int16Array(n), pos: [], centres: [], ponts: [], voisins: [], taches: [], actives: [], attente: [], foyer: 0,
      cumul: null, cumulFoyer: null, cumulT: -1, prochainId: 1, naissances: 0, morts: 0 };
    // les domaines sont répartis sur une sphère ; les notions d'un domaine entourent son carrefour
    const R = 2.9 * Math.sqrt(D), or = Math.PI * (3 - Math.sqrt(5));
    for (let k = 0; k < D; k++) {
      const y = D > 1 ? 1 - (2 * (k + 0.5)) / D : 0, ray = Math.sqrt(1 - y * y), th = or * k;
      m.centres.push([Math.cos(th) * ray * R, y * R * 0.72, Math.sin(th) * ray * R]);
    }
    for (let k = 0; k < D; k++) for (let q = 0; q < P; q++) {
      const i = k * P + q, c = m.centres[k];
      m.dom[i] = k;
      if (q === 0) m.pos[i] = c.slice();
      else {
        const u = 2 * r() - 1, a = 2 * Math.PI * r(), s = Math.sqrt(1 - u * u), rr = 1.25 + 0.75 * r();
        m.pos[i] = [c[0] + rr * s * Math.cos(a), c[1] + rr * u * 0.8, c[2] + rr * s * Math.sin(a)];
      }
    }
    // les ponts de départ : chaque carrefour est relié à ses plus proches voisins ; on complète pour que tout se tienne
    const lies = new Set(), racineDe = Array.from({ length: D }, (_, k) => k);
    const trouver = (x) => { while (racineDe[x] !== x) { racineDe[x] = racineDe[racineDe[x]]; x = racineDe[x]; } return x; };
    const dist2 = (a, b) => { const A = m.centres[a], B = m.centres[b]; return (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2; };
    const relier = (a, b) => { const k = a < b ? a * D + b : b * D + a; if (a === b || lies.has(k)) return; lies.add(k); m.ponts.push(a < b ? [a * P, b * P] : [b * P, a * P]); racineDe[trouver(a)] = trouver(b); };
    for (let a = 0; a < D; a++) {
      const autres = []; for (let b = 0; b < D; b++) if (b !== a) autres.push(b);
      autres.sort((x, y) => dist2(a, x) - dist2(a, y) || x - y);
      for (let x = 0; x < Math.min(p.voisins, autres.length); x++) relier(a, autres[x]);
    }
    for (let garde = 0; garde < D; garde++) {                       // relier les morceaux isolés, par la paire la plus proche
      let best = null;
      for (let a = 0; a < D; a++) for (let b = a + 1; b < D; b++) if (trouver(a) !== trouver(b)) { const x = dist2(a, b); if (!best || x < best.x) best = { a, b, x }; }
      if (!best) break;
      relier(best.a, best.b);
    }
    for (let k = 0; k < D; k++) m.voisins.push([]);
    for (const q of m.ponts) { const a = m.dom[q[0]], b = m.dom[q[1]]; m.voisins[a].push(b); m.voisins[b].push(a); }
    m.pontSet = new Set(m.ponts.map((q) => q[0] * n + q[1]));
    // un tour : le nombre de pas pour que chaque besoin habituel revienne une fois en moyenne
    m.internesParDomaine = Math.max(1, Math.round(p.besoinsInternes * P));
    m.transversalesParDomaine = Math.max(1, Math.round(p.besoinsTransversaux * P));
    m.habituelles = D * (m.internesParDomaine + m.transversalesParDomaine);
    m.tour = Math.max(1, m.habituelles / (1 - p.nouveaute));
    // les besoins de départ, d'âges variés : les naissances et les disparitions s'étalent dès le début
    for (let k = 0; k < D; k++) {
      for (let x = 0; x < m.internesParDomaine; x++) naitre(m, k, true, -r());
      for (let x = 0; x < m.transversalesParDomaine; x++) naitre(m, k, false, -r());
    }
    majDemande(m);
    return m;
  }
  /* Une liaison entre deux notions est-elle possible ? Dans un domaine, toujours. Entre deux domaines, rarement. */
  function possible(m, i, j) {
    if (m.dom[i] === m.dom[j]) return true;
    const a = i < j ? i : j, b = i < j ? j : i;
    return m.pontSet.has(a * m.n + b) || hachage(m.graine, a, b) < m.p.densite;
  }
  /* Combien de notions une demande réunit-elle ? Au moins deux, souvent davantage. */
  function ampleurAuHasard(m, max) {
    const p = m.p, moy = Math.max(0, p.ampleur - 2), q = moy / (1 + moy), lim = Math.min(p.ampleurMax, max);
    let k = 2;
    while (k < lim && m.r() < q) k++;
    return k;
  }
  /* `nb` notions distinctes du domaine k. */
  function notionsDans(m, k, nb) {
    const P = m.P, l = [];
    nb = Math.min(nb, P);
    while (l.length < nb) { const x = k * P + Math.floor(m.r() * P); if (!l.includes(x)) l.push(x); }
    return l;
  }
  /* Un autre domaine que ceux déjà pris : un voisin de k (si `proche`, une fois sur deux par défaut), sinon n'importe lequel. */
  function autreDomaine(m, k, pris, proche) {
    const v = m.voisins[k];
    for (let essai = 0; essai < 40; essai++) {
      const kb = proche && m.r() < m.p.portee && v.length ? v[Math.floor(m.r() * v.length)] : Math.floor(m.r() * m.D);
      if (!pris.includes(kb)) return kb;
    }
    return -1;
  }
  /* Les notions d'une demande entre domaines : chaque domaine en fournit au moins une, les autres se répartissent
     au hasard. Elles sont rangées domaine par domaine : la pensée parcourt un domaine, puis passe au suivant. */
  function reunir(m, domaines, nb) {
    const parts = domaines.map(() => 1);
    for (let x = domaines.length; x < nb; x++) parts[Math.floor(m.r() * domaines.length)]++;
    let l = [];
    for (let x = 0; x < domaines.length; x++) l = l.concat(notionsDans(m, domaines[x], parts[x]));
    return l;
  }
  /* Une demande inédite : des notions de deux ou trois domaines pris au hasard. Elle ne reviendra pas. */
  function demandeInedite(m) {
    const nb = ampleurAuHasard(m, 99), domaines = [Math.floor(m.r() * m.D)], kb = autreDomaine(m, domaines[0], domaines, false);
    if (kb >= 0) domaines.push(kb);
    if (kb >= 0 && nb >= 3 && m.r() < m.p.troisDomaines) { const kc = autreDomaine(m, kb, domaines, false); if (kc >= 0) domaines.push(kc); }
    const notions = reunir(m, domaines, nb);
    return { notions, a: notions[0], b: notions[notions.length - 1], type: "inedite", id: 0, focal: false };
  }
  /* Faire naître un besoin dans le domaine k. `age` (négatif, en fraction de vie) : le besoin a déjà vécu.
     Sinon il est d'abord annoncé par des indices, puis il apparaît. */
  function naitre(m, k, interne, age) {
    const p = m.p, r = m.r, P = m.P, T = m.tour;
    let notions, domaines = [k];
    if (interne) notions = notionsDans(m, k, ampleurAuHasard(m, P));
    else {
      const nb = ampleurAuHasard(m, 99), kb = autreDomaine(m, k, domaines, true);
      if (kb >= 0) domaines.push(kb);
      if (kb >= 0 && nb >= 3 && r() < p.troisDomaines) { const kc = autreDomaine(m, kb, domaines, true); if (kc >= 0) domaines.push(kc); }
      notions = reunir(m, domaines, nb);
    }
    const vie = (interne ? p.vieInterne : p.vie) * T * (0.5 + r()), poids = 0.5 + r();
    const q = { id: m.prochainId++, notions, a: notions[0], b: notions[notions.length - 1], domaines, interne, domaine: k, poids, vie, naissance: 0, fin: 0, annonce: 0, relance: false };
    if (age != null) { q.naissance = m.t + age * vie; q.annonce = q.naissance; }
    else { q.annonce = m.t; q.naissance = m.t + (interne ? 0 : p.annonce * T); m.naissances++; }
    q.fin = q.naissance + vie;
    m.taches.push(q);
    return q;
  }
  /* Le poids d'un besoin à l'instant t : il monte pendant le premier dixième de sa vie, décline pendant le dernier. */
  function poidsDe(q, t) {
    if (t < q.naissance || t >= q.fin) return 0;
    const bord = q.vie * 0.1;
    return q.poids * Math.min(1, (t - q.naissance) / bord, (q.fin - t) / bord);
  }
  function tirerDans(liste, cumul, x) {
    let lo = 0, hi = cumul.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cumul[mid] >= x) hi = mid; else lo = mid + 1; }
    return liste[lo];
  }
  function majDemande(m) {
    const t = m.t;
    // successions : un besoin en fin de vie fait annoncer son remplaçant, pour qu'il naisse quand l'autre s'éteint
    for (const q of m.taches) if (!q.relance && t >= q.fin - (q.interne ? 0 : m.p.annonce * m.tour)) { q.relance = true; naitre(m, q.domaine, q.interne, null); }
    for (let x = m.taches.length - 1; x >= 0; x--) if (t >= m.taches[x].fin) { m.taches.splice(x, 1); m.morts++; }
    m.actives = []; m.attente = []; m.cumul = [];
    let s = 0;
    for (const q of m.taches) {
      if (t < q.naissance) { m.attente.push(q); continue; }
      const w = poidsDe(q, t);
      if (w > 0) { s += w; m.actives.push(q); m.cumul.push(s); }
    }
    m.foyerListe = []; m.cumulFoyer = [];
    let sf = 0;
    for (const q of m.actives) if (q.domaines.includes(m.foyer)) { sf += poidsDe(q, t); m.foyerListe.push(q); m.cumulFoyer.push(sf); }
    m.cumulT = t;
  }
  /* Un pas du monde : une demande, parfois un indice. Le tirage ne dépend d'aucun système :
     deux systèmes peuvent vivre la même histoire. */
  function evenement(m) {
    const p = m.p, r = m.r, T = m.tour, ev = { t: m.t, tache: null, indice: null, foyer: m.foyer };
    if (r() < 1 / Math.max(1, p.dureeFocus * T)) { m.foyer = Math.floor(r() * m.D); m.cumulT = -1; }
    if (m.cumulT < 0 || m.t - m.cumulT >= Math.max(1, T / 16)) majDemande(m);
    ev.foyer = m.foyer;
    // les indices : chaque besoin à naître en émet quelques-uns, vrais ou faux
    if (m.attente.length) {
      const taux = (m.attente.length * p.indices) / (p.annonce * T);
      if (r() < taux) {
        const q = m.attente[Math.floor(r() * m.attente.length)], vrai = r() < p.fiabilite;
        if (vrai) {                                                   // l'indice montre un passage du besoin à venir d'un domaine à l'autre
          const sauts = [];
          for (let y = 0; y + 1 < q.notions.length; y++) if (m.dom[q.notions[y]] !== m.dom[q.notions[y + 1]]) sauts.push(y);
          const y = sauts.length ? sauts[Math.floor(r() * sauts.length)] : 0;
          ev.indice = { a: q.notions[y], b: q.notions[y + 1], vrai: true };
        } else { const x = paireAuHasard(m); ev.indice = { a: x[0], b: x[1], vrai: false }; }
      }
    }
    const x = r();
    if (x < p.nouveaute) ev.tache = demandeInedite(m);
    else {
      const focal = x < p.nouveaute + p.focus && m.foyerListe.length > 0;
      const liste = focal ? m.foyerListe : m.actives, cumul = focal ? m.cumulFoyer : m.cumul;
      if (!liste.length) ev.tache = demandeInedite(m);
      else {
        const q = tirerDans(liste, cumul, r() * cumul[cumul.length - 1]);
        ev.tache = { notions: q.notions, a: q.a, b: q.b, type: q.interne ? "interne" : m.t - q.naissance < DEFAUTS.regles.jeune * T ? "recente" : "transversale", id: q.id, focal };
      }
    }
    m.t++;
    return ev;
  }
  function paireAuHasard(m) {
    for (;;) { const a = Math.floor(m.r() * m.n), b = Math.floor(m.r() * m.n); if (m.dom[a] !== m.dom[b]) return a < b ? [a, b] : [b, a]; }
  }

  /* ==========================================================================
     LE SYSTÈME
     Les liaisons connues sont rangées dans des tableaux, une case par liaison.
     ========================================================================== */
  function nouvellesStats() {
    return { etapes: 0, effortTaches: 0, effortTatonnement: 0, effortExploration: 0, effortDivagation: 0, effortChantier: 0, effortEvaluation: 0, effortLargeur: 0, effortForfait: 0,
      largeur: 0, routes: 0, visee: 0,
      trajets: 0, notionsReunies: 0,               // trajets parcourus (une demande de k notions en demande k − 1), notions réunies
      parType: { interne: [0, 0], transversale: [0, 0], inedite: [0, 0], recente: [0, 0] }, focal: [0, 0],
      essais: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 }, trouvees: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 },
      chantiersPar: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0, reserve: 0 },
      creations: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 }, gardees: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 },   // notions créées, et parmi elles celles qui ont reçu des voies
      effaces: 0, idees: 0, ideesReliees: 0, parIdee: 0, effortCreation: 0, ponts: 0, articulations: 0,   // idées oubliées · idées en mémoire et idées reliées (cumul par pas) · demandes passées par une idée
      marches: 0, oublis: 0, reexamens: 0, chantiers: 0, chantiersTermines: 0, fermetures: 0, elaguees: 0, improvisations: 0, projections: 0 };
  }
  function creerSysteme(monde, options, regles, graine) {
    const o = Object.assign({}, DEFAUTS.systeme, options || {}), g = Object.assign({}, DEFAUTS.regles, regles || {}), n = monde.n, T = monde.tour;
    const cap = 4096, N = n + Math.max(16, Math.round(n * g.partCreation));     // N : les notions du monde, plus la place pour celles que le système créera
    const s = { monde, o, g, n, N, T, t: 0, r: hasard((graine || monde.graine) * 7919 + 13),
      crees: [], cree: new Map(), places: [], nbNoeuds: n,    // les notions créées : leur liste, leur fiche, les places libérées
      pontDe: new Map(), reliees: [], selIdee: 0,             // (i, j) → l'idée née de ce rapprochement · les idées qui ont une voie
      visee: o.plafond * n, margeV: -1,                       // largeur totale visée (règles autres que « juste »), et ce que rapporte la dernière unité de largeur, lissé
      confirmees: new Map(),                                  // les demandes vues au moins deux fois : celles sur lesquelles on compte
      version: 0,                                             // augmente à chaque chantier ouvert : date les coûts projetés gardés en mémoire
      // durées et rythmes, convertis en pas
      tauU: g.tauUsage * T, tauL: g.tauLong * T, tauV: g.tauValeur * T, tauC: g.tauCroyance * T,
      m: 0, cap,                                   // nombre de liaisons connues, capacité des tableaux
      index: new Map(),                            // (i, j) → case
      la: new Int32Array(cap), lb: new Int32Array(cap),
      w: new Float64Array(cap),                    // largeur durable de chaque voie
      cout: new Float64Array(cap),                 // coût d'une traversée
      coutP: new Float64Array(cap),                // le même, chantiers en cours comptés comme terminés
      u: new Float64Array(cap), uLong: new Float64Array(cap), uT: new Float64Array(cap),   // usage récent, usage long, date de mise à jour
      valeur: new Float64Array(cap), vT: new Float64Array(cap),                            // protection d'une voie tout juste construite
      cible: new Float64Array(cap), reste: new Float64Array(cap),                          // chantier : largeur visée, largeur restant à construire
      depuis: new Float64Array(cap).fill(-1e12),   // pas où la voie est apparue sur la carte
      evalT: new Float64Array(cap).fill(-1e12),    // dernière projection
      origine: new Uint8Array(cap),                // 0 réseau de départ · 2 trouvée · 3 construite par chantier
      depart: new Uint8Array(cap),
      interne: new Uint8Array(cap),
      adj: Array.from({ length: N }, () => []),    // pour chaque notion, les liaisons connues qui en partent
      impossibles: new Set(),                      // liaisons essayées, impossibles
      routes: [], rang: new Int32Array(cap).fill(-1),   // les liaisons qui ont une voie
      chantiers: [],                               // les liaisons en chantier
      largeurTotale: 0,
      croyance: new Map(), indices: new Map(), aVerifier: [], pChapeau: 0.5, pPoids: 2,
      actifs: [], curseurRevue: 0,
      stats: nouvellesStats(), journal: [], dernier: null,
      _dist: new Float64Array(N), _di: new Float64Array(N), _dj: new Float64Array(N), _marque: new Int32Array(N), _fait: new Int32Array(N), _gen: 0, _pred: new Int32Array(N), _predL: new Int32Array(N), _tas: [], _tasD: [] };
    const P = monde.P;
    for (let k = 0; k < monde.D; k++) {
      const base = k * P;
      for (let x = 0; x < P; x++) for (let y = x + 1; y < P; y++) {
        const e = lien(s, base + x, base + y);
        // au départ : une étoile autour du carrefour, et un anneau entre les autres notions
        if (x === 0 || y === x + 1 || (x === 1 && y === P - 1)) { s.depart[e] = 1; regler(s, e, 1.5); }
      }
    }
    for (const q of monde.ponts) { const e = lien(s, q[0], q[1]); s.depart[e] = 1; regler(s, e, 2); }
    return s;
  }
  function agrandir(s) {
    const cap = s.cap * 2, copie = (a, C, rempli) => { const b = new C(cap); if (rempli != null) b.fill(rempli); b.set(a); return b; };
    for (const k of ["la", "lb", "rang"]) s[k] = copie(s[k], Int32Array, k === "rang" ? -1 : null);
    for (const k of ["w", "cout", "coutP", "u", "uLong", "uT", "valeur", "vT", "cible", "reste"]) s[k] = copie(s[k], Float64Array);
    for (const k of ["depuis", "evalT"]) s[k] = copie(s[k], Float64Array, -1e12);
    for (const k of ["origine", "depart", "interne"]) s[k] = copie(s[k], Uint8Array);
    s.cap = cap;
  }
  /* La case d'une liaison connue ; elle est créée au besoin, sans voie. */
  function lien(s, i, j) {
    const a = i < j ? i : j, b = i < j ? j : i, k = a * s.N + b;
    let e = s.index.get(k);
    if (e !== undefined) return e;
    if (s.m >= s.cap) agrandir(s);
    e = s.m++;
    s.index.set(k, e);
    s.la[e] = a; s.lb[e] = b; s.interne[e] = b < s.n && s.monde.dom[a] === s.monde.dom[b] ? 1 : 0;      // une notion créée n'appartient à aucun domaine
    s.cout[e] = s.coutP[e] = 1 / s.g.vImpro;
    s.adj[a].push(e); s.adj[b].push(e);
    return e;
  }
  const connue = (s, i, j) => s.index.get(i < j ? i * s.N + j : j * s.N + i);
  /* Le domaine d'une notion ; une notion créée est seule dans le sien. Et sa place dans l'espace. */
  const domDe = (s, i) => (i < s.n ? s.monde.dom[i] : -1 - i);
  const posDe = (s, i) => (i < s.n ? s.monde.pos[i] : s.cree.get(i).pos);
  /* Oublier une liaison : elle sort de la mémoire, il faudra la retrouver. */
  function oublier(s, e, silence) {
    const a = s.la[e], b = s.lb[e], dernier = s.m - 1, retirer = (l, x) => { const p = l.indexOf(x); if (p >= 0) { l[p] = l[l.length - 1]; l.pop(); } };
    regler(s, e, 0);
    retirer(s.adj[a], e); retirer(s.adj[b], e);
    s.index.delete(a * s.N + b);
    if (e !== dernier) {                                            // la dernière case prend la place libérée
      const a2 = s.la[dernier], b2 = s.lb[dernier];
      for (const k of ["la", "lb", "w", "cout", "coutP", "u", "uLong", "uT", "valeur", "vT", "cible", "reste", "depuis", "evalT", "origine", "depart", "interne"]) s[k][e] = s[k][dernier];
      s.index.set(a2 * s.N + b2, e);
      const r2 = s.rang[dernier]; s.rang[e] = r2; if (r2 >= 0) s.routes[r2] = e;
      const remplacer = (l) => { const p = l.indexOf(dernier); if (p >= 0) l[p] = e; };
      remplacer(s.adj[a2]); remplacer(s.adj[b2]); remplacer(s.chantiers);
    }
    s.rang[dernier] = -1; s.w[dernier] = 0; s.u[dernier] = 0; s.uLong[dernier] = 0; s.valeur[dernier] = 0; s.cible[dernier] = 0; s.reste[dernier] = 0;
    s.depuis[dernier] = -1e12; s.evalT[dernier] = -1e12; s.origine[dernier] = 0; s.depart[dernier] = 0;
    s.m--;
    if (!silence) s.stats.oublis++;
  }
  /* Fixer la largeur d'une voie, et tenir à jour son coût, la liste des voies et la largeur totale.
     Sous le seuil d'oubli, la voie quitte la carte, sauf si elle est en chantier (`brut`). */
  function regler(s, e, w, brut) {
    const g = s.g, avant = s.w[e];
    if (w < g.seuilOubli && !brut) w = 0;
    s.largeurTotale += w - avant;
    s.w[e] = w;
    if (w > 0 && avant <= 0) { s.rang[e] = s.routes.length; s.routes.push(e); s.depuis[e] = s.t; }
    else if (w <= 0 && avant > 0) { const p = s.rang[e], f = s.routes.pop(); if (f !== e) { s.routes[p] = f; s.rang[f] = p; } s.rang[e] = -1; }
    s.cout[e] = 1 / vitesse(w, g);
    s.coutP[e] = s.cible[e] > w ? 1 / vitesse(s.cible[e], g) : s.cout[e];
  }
  /* L'usage s'estompe avec le temps. On ne le recalcule que quand on le lit. */
  function usage(s, e) {
    const dt = s.t - s.uT[e];
    if (dt > 0) { s.u[e] *= Math.exp(-dt / s.tauU); s.uLong[e] *= Math.exp(-dt / s.tauL); s.uT[e] = s.t; }
    return s.u[e];
  }
  function protection(s, e) {
    const dt = s.t - s.vT[e];
    if (dt > 0) { s.valeur[e] *= Math.exp(-dt / s.tauV); s.vT[e] = s.t; }
    return s.valeur[e];
  }
  const trafic = (s, e) => { usage(s, e); return Math.max(s.u[e] / s.tauU, s.uLong[e] / s.tauL); };

  /* R1 — le chemin le moins coûteux de a vers b parmi les liaisons connues (une liaison sans voie s'improvise).
     `sans` : une liaison à ignorer. `eviter` : une notion à ne pas traverser. `projete` : les chantiers en cours comptent comme terminés.
     Sans cible (b < 0), calcule les distances de a vers toutes les notions, dans `sortie`. */
  function pousser(tas, tasD, x, d) {                                 // un tas : la notion la plus proche d'abord, à égalité la plus petite
    let i = tas.length; tas.push(x); tasD.push(d);
    while (i > 0) { const p = (i - 1) >> 1; if (tasD[p] < d || (tasD[p] === d && tas[p] < x)) break; tas[i] = tas[p]; tasD[i] = tasD[p]; i = p; }
    tas[i] = x; tasD[i] = d;
  }
  function tirer(tas, tasD) {
    const x = tas[0], fin = tas.pop(), fd = tasD.pop(), L = tas.length;
    if (L) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1; if (c >= L) break;
        if (c + 1 < L && (tasD[c + 1] < tasD[c] || (tasD[c + 1] === tasD[c] && tas[c + 1] < tas[c]))) c++;
        if (fd < tasD[c] || (fd === tasD[c] && fin < tas[c])) break;
        tas[i] = tas[c]; tasD[i] = tasD[c]; i = c;
      }
      tas[i] = fin; tasD[i] = fd;
    }
    return x;
  }
  function chemin(s, a, b, sans, projete, sortie, eviter) {
    const dist = sortie || s._dist, marque = s._marque, pred = s._pred, predL = s._predL, tas = s._tas, tasD = s._tasD, C = projete ? s.coutP : s.cout;
    if (eviter === undefined) eviter = -1;
    const gen = ++s._gen;
    if (sortie) sortie.fill(Infinity);
    tas.length = 0; tasD.length = 0;
    dist[a] = 0; marque[a] = gen; pred[a] = -1; predL[a] = -1;
    pousser(tas, tasD, a, 0);
    const fait = s._fait;
    while (tas.length) {
      const d0 = tasD[0], x = tirer(tas, tasD);
      if (fait[x] === gen) continue;
      fait[x] = gen;
      if (x === b) break;
      const l = s.adj[x];
      for (let q = 0; q < l.length; q++) {
        const e = l[q];
        if (e === sans) continue;
        const y = s.la[e] === x ? s.lb[e] : s.la[e];
        if (fait[y] === gen || y === eviter) continue;
        const d = d0 + C[e];
        if (b >= 0 && marque[b] === gen && d >= dist[b]) continue;     // ne ferait pas mieux que ce qu'on a déjà trouvé pour la cible
        if (marque[y] !== gen || d < dist[y]) { dist[y] = d; marque[y] = gen; pred[y] = x; predL[y] = e; pousser(tas, tasD, y, d); }
      }
    }
    if (b < 0) return null;
    if (marque[b] !== gen || fait[b] !== gen) return { cout: Infinity, noeuds: [b], liens: [] };
    const noeuds = [], liens = [];
    for (let x = b; x !== -1; x = pred[x]) { noeuds.push(x); if (predL[x] >= 0) liens.push(predL[x]); }
    noeuds.reverse(); liens.reverse();
    return { cout: dist[b], noeuds, liens };
  }

  /* Ce qu'une voie rapporte, par pas, pour sa dernière unité de largeur : son trafic récent
     multiplié par l'effort que cette unité fait gagner à chaque passage. */
  function rapporte(s, e) {
    const g = s.g, w = s.w[e], v = vitesse(w, g), dv = g.vPente * g.vExp * Math.pow(w, g.vExp - 1);
    return ((usage(s, e) / s.tauU) * dv) / (v * v);
  }
  const prixPas = (s) => s.o.prixLargeur / s.T, forfaitPas = (s) => s.o.forfait / s.T;
  const payant = (s) => s.o.prixLargeur > 0 || s.o.forfait > 0;
  const auJustePrix = (s) => s.o.entretien === "juste";
  function recompter(s) { let tot = 0; for (const e of s.routes) tot += s.w[e]; s.largeurTotale = tot; }   // la somme est refaite à neuf, pour ne pas accumuler d'arrondis

  /* R4 — la largeur au juste prix : chaque voie est jugée seule. Si sa dernière unité de largeur
     rapporte moins qu'elle ne coûte, elle rétrécit. Une voie tout juste construite est épargnée. */
  function ajuster(s, pas) {
    const g = s.g, c = prixPas(s), taux = (g.rythmeJuste / s.T) * pas;
    for (let x = s.routes.length - 1; x >= 0; x--) {
      const e = s.routes[x];
      if (s.reste[e] > 0) continue;
      const couvert = Math.max(rapporte(s, e) / c, Math.min(1, protection(s, e)));
      if (couvert < 1) regler(s, e, s.w[e] * (1 - Math.min(0.5, taux * (1 - couvert))));
    }
    recompter(s);
  }

  /* R4 — la limite : la largeur totale que le système s'autorise. C'est le plafond. Avec une règle autre que
     « au juste prix », un système économe vise moins, tant que sa dernière unité de largeur rapporte moins qu'elle ne coûte. */
  const plafondDe = (s) => s.o.plafond * s.n;
  const limite = (s) => (s.o.econome && s.o.prixLargeur > 0 && !auJustePrix(s) ? Math.min(plafondDe(s), s.visee) : plafondDe(s));
  /* Ce qu'une voie pèse aux yeux des règles qui regardent l'usage : ses passages par tour, et sa protection si elle est neuve. */
  const utilite = (s, e) => (usage(s, e) / s.tauU) * s.T + s.g.beta * protection(s, e);
  /* Ramener des voies sous une limite, selon la règle. `largeurs` et `utilites` vont de pair ; renvoie les nouvelles
     largeurs. Chaque appel résorbe une part du dépassement (g.tauxEntretien) ; l'élagage, lui, supprime d'un coup.
     Sert au moteur comme à la figure de la page. */
  function ceder(regle, largeurs, utilites, lim, g) {
    const nb = largeurs.length, w = Float64Array.from(largeurs);
    let total = 0;
    for (let x = 0; x < nb; x++) total += w[x];
    if (total <= lim) return w;
    const exces = total - lim;
    if (regle === "egal") {
      // la même largeur pour toutes : les plus larges sont rabotées vers un niveau commun
      const l = Array.from(w).filter((v) => v > 0).sort((a, b) => a - b);
      let reste = lim, niveau = 0;
      for (let x = 0; x < l.length; x++) { const part = reste / (l.length - x); if (l[x] <= part) { reste -= l[x]; niveau = l[x]; } else { niveau = part; break; } }
      for (let x = 0; x < nb; x++) if (w[x] > niveau) w[x] -= g.tauxEntretien * (w[x] - niveau);
    } else if (regle === "elagage") {
      // élagage dur : des voies entières sont supprimées, les moins utiles d'abord
      const ordre = [];
      for (let x = 0; x < nb; x++) if (w[x] > 0) ordre.push(x);
      ordre.sort((a, b) => utilites[a] - utilites[b] || w[a] - w[b] || a - b);
      for (const x of ordre) { if (total <= lim) break; total -= w[x]; w[x] = 0; }
    } else if (regle === "selectif") {
      // priorité à l'usage : chaque voie cède en proportion de sa largeur, mais d'autant moins qu'elle sert
      let somme = 0;
      for (let x = 0; x < nb; x++) if (w[x] > 0) somme += w[x] / (1 + g.selectivite * utilites[x]);
      const a = (g.tauxEntretien * exces) / somme;
      for (let x = 0; x < nb; x++) if (w[x] > 0) w[x] -= (a * w[x]) / (1 + g.selectivite * utilites[x]);
    } else {
      // proportionnel (et « au juste prix » quand il bute sur le plafond) : toutes perdent la même fraction
      const f = 1 - (g.tauxEntretien * exces) / total;
      for (let x = 0; x < nb; x++) w[x] *= f;
    }
    for (let x = 0; x < nb; x++) if (w[x] < g.seuilOubli) w[x] = 0;
    return w;
  }
  /* Ce que rapporte en moyenne une unité de largeur, là où la règle la reprendrait. */
  function valeurMarginale(s) {
    const g = s.g, regle = s.o.entretien, fin = regle === "selectif" || regle === "elagage";
    let num = 0, den = 0;
    for (const e of s.routes) {
      const w = s.w[e], poids = fin ? w / (1 + g.selectivite * utilite(s, e)) : w;
      num += poids * rapporte(s, e); den += poids;
    }
    return den > 0 ? num / den : 0;
  }
  /* R4 — régler la largeur visée (règles autres que « au juste prix »). Tant que la dernière unité de largeur rapporte
     moins qu'elle ne coûte, la visée baisse ; dans le cas contraire elle remonte, sans dépasser le plafond. */
  function viser(s, pas) {
    const g = s.g, mu = valeurMarginale(s), tot = s.largeurTotale;
    s.margeV = s.margeV < 0 ? mu : s.margeV + (mu - s.margeV) * Math.min(1, pas / (g.tauMarge * s.T));
    const r = Math.max(-1, Math.min(1, s.margeV / prixPas(s) - 1));
    const base = r < 0 ? Math.min(s.visee, tot) : Math.max(s.visee, tot);
    s.visee = Math.max(g.viseeMin * s.n, Math.min(plafondDe(s), base * (1 + (g.rythmeVisee / s.T) * pas * r)));
  }
  /* R4 — rester sous la limite, selon la règle choisie. */
  function contenir(s) {
    const lim = limite(s);
    if (s.largeurTotale <= lim) return;
    const R = s.routes.slice(), regle = s.o.entretien, fin = regle === "selectif" || regle === "elagage";
    const larg = new Float64Array(R.length), util = new Float64Array(R.length);
    for (let x = 0; x < R.length; x++) { larg[x] = s.w[R[x]]; if (fin) util[x] = utilite(s, R[x]); }
    const w = ceder(regle, larg, util, lim, s.g);
    for (let x = 0; x < R.length; x++) if (w[x] !== larg[x]) {
      const e = R[x];
      if (w[x] <= 0 && regle === "elagage") s.stats.elaguees++;
      regler(s, e, w[x], s.reste[e] > 0);
    }
    recompter(s);
  }

  /* Ce que vaut une voie, détour compris : son trafic, le coût du meilleur chemin sans elle (au pire,
     on improvisera la liaison), ce qu'elle fait gagner par pas et ce qu'elle coûte par pas. */
  function examiner(s, e) {
    const g = s.g, impro = 1 / g.vImpro, det = chemin(s, s.la[e], s.lb[e], e, false);
    const detour = Math.min(det.cout, impro), tr = trafic(s, e);
    return { e, cout: s.cout[e], impro, detour, liens: det.cout <= impro ? det.liens : null, trafic: tr, gain: tr * (detour - s.cout[e]), charge: prixPas(s) * s.w[e] + forfaitPas(s),
      protegee: s.reste[e] > 0 || protection(s, e) > 0.5 || s.t - s.depuis[e] < g.essaiVoie * s.T };
  }
  /* R4 — fermer une voie (règle « au juste prix »). À chaque revue, une partie des voies est examinée. Celle qui coûte
     nettement plus que le détour qu'elle évite est fermée ; son trafic est reporté sur le détour. La liaison reste connue. */
  function revue(s) {
    const g = s.g, nb = Math.max(1, Math.ceil(s.routes.length * g.partRevue));
    for (let x = 0; x < nb && s.routes.length; x++) {
      s.curseurRevue = (s.curseurRevue + 1) % s.routes.length;
      const e = s.routes[s.curseurRevue];
      if (s.reste[e] > 0 || protection(s, e) > 0.5 || s.t - s.depuis[e] < g.essaiVoie * s.T) continue;
      const ex = examiner(s, e);
      if (ex.gain * (1 + g.marge) >= ex.charge) continue;
      if (ex.liens) for (const f of ex.liens) { usage(s, f); s.u[f] += s.u[e]; s.uLong[f] += s.uLong[e]; }
      s.u[e] = 0; s.uLong[e] = 0;
      fermer(s, e);
      s.stats.fermetures++;
    }
  }
  /* Une voie quitte la carte. Avec une réserve, la liaison reste connue ; sinon elle est oubliée
     (sauf dans un domaine, où toute liaison reste possible et connue). */
  function fermer(s, e) {
    regler(s, e, 0);
    if (!s.o.reserve && !s.interne[e] && !s.depart[e] && s.reste[e] <= 0) oublier(s, e);
  }

  /* Ce que le système croit devoir faire : les trajets rencontrés, et ceux qu'annoncent les indices.
     Un trajet vu deux fois est « confirmé » : c'est sur ceux-là que comptent les projections. */
  function croire(s, a, b, cout) {
    const k = a < b ? a * s.n + b : b * s.n + a;
    let c = s.croyance.get(k);
    if (!c) { c = { a, b, f: 0, t: s.t, cout, vues: 0 }; s.croyance.set(k, c); }
    c.f = c.f * Math.exp(-(s.t - c.t) / s.tauC) + 1 / s.tauC; c.t = s.t; c.cout = cout; c.vues++;
    if (c.vues === 2) s.confirmees.set(k, c);
  }
  /* R5 — projection : que vaudrait une liaison entre i et j, une fois construite ? Elle est directe (une travée, de
     largeur actuelle w1) ou passe par une notion créée (deux travées, w1 et w2).
     V = bénéfice attendu − coût du chantier − ce que les voies coûteront à garder, forfait compris. */
  function projeter(s, i, j, sans, eviter, travees, w1, w2) {
    const g = s.g, n = s.n, H = g.horizon * s.T, di = s._di, dj = s._dj;
    chemin(s, i, -1, sans, true, di, eviter); chemin(s, j, -1, sans, true, dj, eviter);
    const prix = prixPas(s), fH = forfaitPas(s) * H, W = travees === 2 ? [w1, w2] : [w1];
    const gains = [0, 0, 0], cn = [1, 2, 3].map((wt) => W.reduce((a, w0) => a + 1 / vitesse(Math.max(wt, w0), g), 0));
    // Ce qu'un trajet gagnerait à passer par la nouvelle liaison. Le coût d'aujourd'hui est celui du réseau tel qu'il
    // sera (chantiers en cours compris) : le dernier coût constaté peut dater, et ferait surestimer le gain. Ce coût
    // vérifié est gardé en mémoire (dans `c`) tant qu'aucun chantier ne s'ouvre, et au plus deux tours ; la liaison
    // jugée, elle, est comptée à sa largeur du moment.
    let actuel = 0;
    for (const w0 of W) actuel += 1 / vitesse(w0, g);
    const compter = (c, a, b, f, connu) => {
      const p1 = di[a] + dj[b], p2 = dj[a] + di[b], par = p1 < p2 ? p1 : p2;
      if (par + cn[2] >= connu) return;
      if (c.ver !== s.version || s.t - c.verT > 2 * s.T) { c.coutV = chemin(s, a, b, -1, true).cout; c.ver = s.version; c.verT = s.t; }
      const old = Math.min(connu, c.coutV, par + actuel);
      for (let x = 0; x < 3; x++) { const neu = par + cn[x]; if (neu < old) gains[x] += f * (old - neu); }
    };
    for (const [k, c] of s.confirmees) {                              // un trajet vu une seule fois ne dit pas qu'il reviendra
      const f = c.f * Math.exp(-(s.t - c.t) / s.tauC);
      if (f < 1e-3 / s.tauC) { s.confirmees.delete(k); s.croyance.delete(k); continue; }
      compter(c, c.a, c.b, f, c.cout);
    }
    if (s.o.anticipation) for (const [k, ind] of s.indices) {
      if (s.confirmees.has(k)) continue;
      compter(ind, Math.floor(k / n), k % n, (1 - Math.pow(1 - s.pChapeau, ind.nb)) * (g.frequenceType / s.T), Infinity);
    }
    let best = null;
    for (let x = 0; x < 3; x++) {
      const wt = x + 1;
      let C = 0, R = 0;
      for (const w0 of W) if (wt > w0 + 0.25) { C += g.coutChantier * (wt - w0); R += prix * (wt - (w0 < 1 ? 0 : w0)) * H + (w0 < 1 ? fH : 0); }
      if (C <= 0) continue;
      const B = gains[x] * H, V = B - C - R, net = V - g.marge * (C + R);
      if (!best || net > best.net) best = { V, net, w: wt, B, C, R };
    }
    s.stats.effortEvaluation += g.coutEvaluation; s.stats.projections++;
    return best || { V: -Infinity, net: -Infinity, w: 0, B: 0, C: 0, R: 0 };
  }
  function evaluer(s, e) { const ev = projeter(s, s.la[e], s.lb[e], e, -1, 1, s.w[e], 0); s.evalT[e] = s.t; return ev; }
  function noter(s, type, e, info) { s.journal.push({ t: s.t, type, i: s.la[e], j: s.lb[e], info: info || null }); if (s.journal.length > 80) s.journal.shift(); }
  /* Un chantier relie-t-il déjà ces deux domaines ? On n'ouvre pas deux ponts là où un suffit. */
  function chantierEntre(s, i, j) {
    const a = domDe(s, i), b = domDe(s, j);
    if (a === b) return false;
    for (const e of s.chantiers) { const x = domDe(s, s.la[e]), y = domDe(s, s.lb[e]); if ((x === a && y === b) || (x === b && y === a)) return true; }
    return false;
  }
  /* Ouvrir un chantier : la voie sera construite peu à peu, jusqu'à la largeur visée. */
  function ouvrir(s, e, w, source) {
    s.cible[e] = w; s.reste[e] = w - s.w[e]; s.valeur[e] = 1; s.vT[e] = s.t; s.origine[e] = 3;
    s.coutP[e] = 1 / vitesse(w, s.g);
    s.chantiers.push(e); s.version++;                                 // le réseau projeté vient de changer : les coûts vérifiés sont à refaire
    s.stats.chantiers++; s.stats.chantiersPar[source] = (s.stats.chantiersPar[source] || 0) + 1;
    if (s.lb[e] >= s.n) { garder(s, s.lb[e]); if (s.la[e] >= s.n) garder(s, s.la[e]); }
    noter(s, "chantier", e, source);
  }
  function considerer(s, e, source, force) {
    if (s.reste[e] > 0 || s.w[e] >= 3) return false;
    if (!force && s.t - s.evalT[e] < s.g.attente * s.T) return false;
    if (chantierEntre(s, s.la[e], s.lb[e])) return false;
    const ev = evaluer(s, e);
    if (ev.net <= 0) return false;
    ouvrir(s, e, ev.w, source);
    return true;
  }
  /* Une notion créée peut-elle servir de pont entre i et j ? Les deux travées sont jugées ensemble :
     l'une sans l'autre ne mène nulle part. */
  function considererPont(s, z, i, j, source) {
    const e1 = lien(s, i, z), e2 = lien(s, j, z);
    if (s.reste[e1] > 0 || s.reste[e2] > 0 || (s.w[e1] >= 3 && s.w[e2] >= 3)) return false;
    const ev = projeter(s, i, j, -1, z, 2, s.w[e1], s.w[e2]);
    s.evalT[e1] = s.t; s.evalT[e2] = s.t;
    if (ev.net <= 0) return false;
    let ouvert = false;
    for (const e of [e1, e2]) if (ev.w > s.w[e] + 0.25) { ouvrir(s, e, ev.w, source); ouvert = true; }
    if (ouvert) s.stats.ponts++;
    return ouvert;
  }

  /* ---- les notions créées ---- */
  /* Une liaison entre deux notions est-elle possible ? Pour deux notions du monde, c'est le monde qui le dit.
     Une notion créée peut toujours être reliée à celles dont elle est née ; aux autres, à peu près une fois sur trois. */
  function possibleS(s, a, b) {                                       // a < b
    if (b < s.n) return possible(s.monde, a, b);
    const fb = s.cree.get(b);
    if (fb.parents.includes(a)) return true;
    if (a < s.n) return hachage(fb.sel, a, 3) < s.g.articulation;
    const fa = s.cree.get(a);
    return fa.parents.includes(b) || hachage(fa.sel, fb.sel, 5) < s.g.articulation;
  }
  const aDesVoies = (s, z) => { for (const e of s.adj[z]) if (s.w[e] > 0 || s.reste[e] > 0) return true; return false; };
  /* Une notion créée reçoit une voie : elle est « gardée ». */
  function garder(s, z) {
    const f = s.cree.get(z);
    if (!f) return;
    if (!f.gardee) { f.gardee = true; s.stats.gardees[f.forme]++; }
    f.utile = s.t;
    if (!s.reliees.includes(z)) s.reliees.push(z);
  }
  /* R6 — créer : un rapprochement qui ne peut pas se faire directement donne naissance à une notion nouvelle,
     née des notions que l'activité libre vient de réunir. Elle peut être reliée à chacune d'elles : c'est un pont
     possible entre i et j, et une notion à part entière, à laquelle d'autres pourront se relier. */
  function creer(s, parents, i, j, forme, idees) {
    const g = s.g, k = i < j ? i * s.N + j : j * s.N + i;
    if (s.pontDe.has(k)) return -1;                                   // une idée est déjà née de ce rapprochement
    const z = s.places.length ? s.places.pop() : s.nbNoeuds < s.N ? s.nbNoeuds++ : -1;
    if (z < 0) return -1;                                             // plus de place : le ménage en refera
    payerLibre(s, forme, g.coutCreation); s.stats.effortCreation += g.coutCreation; s.stats.creations[forme]++;
    // sa place : au milieu des notions qu'elle réunit, tirée vers le centre du monde
    const pos = [0, 0, 0];
    for (const p of parents) { const q = posDe(s, p); pos[0] += q[0]; pos[1] += q[1]; pos[2] += q[2]; }
    for (let c = 0; c < 3; c++) pos[c] = (pos[c] / parents.length) * 0.72 + (s.r() - 0.5) * 1.6;
    const num = ++s.selIdee;                                          // son numéro : la n-ième idée née dans ce système
    const f = { z, num, parents: parents.slice(), origine: parents.slice(), i, j, cle: k, ne: s.t, utile: s.t, pos, sel: num * 7919 + s.monde.graine * 31 + 5, imp: [], forme, gardee: false };
    s.cree.set(z, f); s.crees.push(z); s.pontDe.set(k, z);
    for (const p of parents) { const e = lien(s, p, z); s.origine[e] = 2; }
    s.journal.push({ t: s.t, type: "idee", i: z, j: -1, info: forme }); if (s.journal.length > 80) s.journal.shift();
    idees.push([z, i, j, forme]);
    return z;
  }
  /* Une notion créée s'efface : ses liaisons sont oubliées, sa place est libérée. */
  function effacer(s, z) {
    const f = s.cree.get(z);
    while (s.adj[z].length) {
      const e = s.adj[z][0], p = s.chantiers.indexOf(e);
      if (p >= 0) { s.chantiers[p] = s.chantiers[s.chantiers.length - 1]; s.chantiers.pop(); s.reste[e] = 0; s.cible[e] = 0; }
      oublier(s, e, true);
    }
    for (const k of f.imp) s.impossibles.delete(k);
    if (s.pontDe.get(f.cle) === z) s.pontDe.delete(f.cle);
    s.cree.delete(z); s.crees.splice(s.crees.indexOf(z), 1); s.places.push(z);
    for (const y of s.crees) { const l = s.cree.get(y).parents, p = l.indexOf(z); if (p >= 0) l.splice(p, 1); }
    for (let x = s.actifs.length - 1; x >= 0; x--) if (s.actifs[x] === z) s.actifs.splice(x, 1);
    const q = s.reliees.indexOf(z); if (q >= 0) s.reliees.splice(q, 1);
    s.stats.effaces++;
  }
  /* Le sort des notions créées : celle qui n'a aucune voie depuis longtemps est oubliée. */
  function menage(s) {
    const g = s.g, delai = (s.o.reserve ? g.memoireIdee : g.essaiVoie) * s.T;
    for (let x = s.crees.length - 1; x >= 0; x--) {
      const z = s.crees[x], f = s.cree.get(z);
      if (aDesVoies(s, z)) { f.utile = s.t; continue; }
      if (!s.adj[z].length || s.t - f.utile > delai) effacer(s, z);
    }
    // garder de la place : si la mémoire est pleine, les plus anciennes idées restées sans voie s'effacent
    let libres = s.places.length + (s.N - s.nbNoeuds);
    if (libres < 8) {
      const dormantes = s.crees.filter((z) => !aDesVoies(s, z)).sort((a, b) => s.cree.get(a).utile - s.cree.get(b).utile || a - b);
      for (const z of dormantes) { if (libres >= 8) break; effacer(s, z); libres++; }
    }
    s.reliees = s.crees.filter((z) => aDesVoies(s, z));
  }
  /* La liaison connue qui mène le mieux de l'idée z vers le domaine d : vers la notion voulue si possible, par une voie si possible. */
  function versDomaine(s, z, d, voulue) {
    let best = -1, note = -1;
    for (const e of s.adj[z]) {
      const y = s.la[e] === z ? s.lb[e] : s.la[e];
      if (y >= s.n || s.monde.dom[y] !== d) continue;
      const v = (y === voulue ? 4 : 0) + (s.w[e] >= 1 ? 2 : 0) + (s.reste[e] > 0 ? 1 : 0);
      if (v > note) { note = v; best = e; }
    }
    return best;
  }
  /* Une idée, prise au hasard, qui a déjà une voie vers le domaine d. */
  function ideeVers(s, d) {
    const L = s.reliees, depart = Math.floor(s.r() * L.length);
    for (let x = 0; x < L.length; x++) {
      const z = L[(depart + x) % L.length];
      for (const e of s.adj[z]) { if (s.w[e] < 1) continue; const y = s.la[e] === z ? s.lb[e] : s.la[e]; if (y < s.n && s.monde.dom[y] === d) return z; }
    }
    return -1;
  }

  /* R6 — essayer une liaison entre deux notions. La plupart des essais ne donnent rien.
     Renvoie la case de la liaison si elle est possible, −1 sinon. */
  function payerLibre(s, forme, cout) {
    if (forme === "tatonnement" || forme === "indice") s.stats.effortTatonnement += cout;
    else if (forme === "divagation") s.stats.effortDivagation += cout;
    else s.stats.effortExploration += cout;
  }
  function essayer(s, i, j, forme) {
    const g = s.g, a = i < j ? i : j, b = i < j ? j : i, k = a * s.N + b;
    payerLibre(s, forme, g.coutExploration / g.vImpro);
    s.stats.essais[forme]++;
    if (!possibleS(s, a, b)) {
      s.impossibles.add(k);
      if (b >= s.n) { s.cree.get(b).imp.push(k); if (a >= s.n) s.cree.get(a).imp.push(k); }
      return -1;
    }
    const e = lien(s, a, b);
    s.origine[e] = 2;
    s.stats.trouvees[forme]++;
    if (b >= s.n) s.stats.articulations++;                           // une notion de plus s'articule avec une idée
    noter(s, "decouverte", e, forme);
    return e;
  }
  const jamaisEssayee = (s, i, j) => { const k = i < j ? i * s.N + j : j * s.N + i; return !s.index.has(k) && !s.impossibles.has(k); };

  /* R6 — tâtonner : chercher de quoi raccourcir un trajet pénible entre deux notions de domaines différents.
     Avec une réserve (R8), on réexamine d'abord ce qu'on connaît déjà : les liaisons trouvées entre les deux domaines,
     puis les idées qui pourraient faire le pont. Sinon on essaie du neuf : la liaison directe, puis, en gardant un
     des deux bouts, une notion de l'autre domaine ou une idée qui y mène déjà. */
  function chercher(s, a, b, forme, essais, trouvees, idees, notions) {
    const m = s.monde, P = m.P, da = m.dom[a], db = m.dom[b];
    if (da === db || chantierEntre(s, a, b)) return;
    const src = forme === "indice" ? "indice" : "reserve", mur = s.t - s.g.attente * s.T;   // on ne réexamine pas ce qui vient de l'être
    if (s.o.reserve) {
      let vus = 0;
      for (let x = da * P; x < (da + 1) * P; x++) for (const e of s.adj[x]) {       // les liaisons connues entre les deux domaines
        if (s.interne[e] || s.w[e] >= 1 || s.reste[e] > 0) continue;
        const y = s.la[e] === x ? s.lb[e] : s.la[e];
        if (y >= s.n || m.dom[y] !== db || s.evalT[e] > mur) continue;
        s.stats.reexamens++; vus++;
        trouvees.push([e, src]);
      }
      if (vus) return;
      for (const z of s.crees) {                                                    // les idées qui touchent les deux domaines
        const ea = versDomaine(s, z, da, a); if (ea < 0) continue;
        const eb = versDomaine(s, z, db, b); if (eb < 0) continue;
        const fa = s.w[ea] >= 1 || s.reste[ea] > 0, fb = s.w[eb] >= 1 || s.reste[eb] > 0;   // travée déjà construite, ou en chantier
        if ((fa && fb) || (!fa && s.evalT[ea] > mur) || (!fb && s.evalT[eb] > mur)) continue;
        s.stats.reexamens++; vus++;
        if (fa) trouvees.push([eb, src]); else if (fb) trouvees.push([ea, src]);
        else idees.push([z, s.la[ea] === z ? s.lb[ea] : s.la[ea], s.la[eb] === z ? s.lb[eb] : s.la[eb], src]);
        if (vus >= 3) break;
      }
      if (vus) return;
    }
    for (let x = 0; x < essais; x++) {
      let i = a, j = b;
      if (!jamaisEssayee(s, i, j)) {                                   // la liaison directe a déjà été essayée : on garde un des deux bouts
        let ok = false;
        for (let k = 0; k < 12 && !ok; k++) {
          const cote = s.r() < 0.5, d = cote ? db : da;
          i = cote ? a : b;
          j = d * P + Math.floor(s.r() * P);
          if (s.reliees.length && s.r() < 0.5) { const z = ideeVers(s, d); if (z >= 0) j = z; }
          ok = jamaisEssayee(s, i, j);
        }
        if (!ok) break;
      }
      const e = essayer(s, i, j, forme);
      if (e >= 0) { poser(s, e); trouvees.push([e, forme]); return; }
    }
    // variante : à force de buter sur un trajet qui ne peut pas se faire directement, former une notion qui réunit la demande
    if (forme === "tatonnement" && s.o.creationParTatonnement && s.o.creation > 0 && notions && connue(s, a, b) === undefined && !jamaisEssayee(s, a, b) && s.r() < s.o.creation)
      creer(s, Array.from(new Set(notions)), a, b, forme, idees);
  }
  /* Une liaison tout juste trouvée laisse une trace sur la carte : le trafic peut l'essayer. */
  function poser(s, e) { if (s.o.plasticite && s.w[e] < s.g.wNeuf) regler(s, e, s.g.wNeuf); }

  /* R6 — divaguer : partir d'une notion récemment active, se laisser porter le long des voies, puis se demander
     si les notions rencontrées iraient ensemble. D'abord la liaison directe entre le départ et l'arrivée ; si elle
     ne peut pas se faire, le rapprochement peut donner naissance à une notion nouvelle, née de tout le trajet. */
  function divaguer(s, trouvees, idees, sortie) {
    const g = s.g;
    if (!s.actifs.length) return;
    const depart = s.actifs[Math.floor(s.r() * s.actifs.length)];
    let x = depart, precedent = -1, effort = 0;
    const pasMarche = [depart], p = 1 / Math.max(1, g.longueurMarche - 1);   // au moins deux voies, puis on s'arrête au hasard
    for (let k = 0; k < 12; k++) {
      // choisir une voie au départ de x, d'autant plus volontiers qu'elle est large, sans revenir sur ses pas
      let total = 0;
      const l = s.adj[x];
      for (let q = 0; q < l.length; q++) { const e = l[q]; if (s.w[e] > 0 && e !== precedent) total += g.attirance ? Math.pow(s.w[e], g.attirance) : 1; }
      if (total <= 0) break;
      let tir = s.r() * total, choisi = -1;
      for (let q = 0; q < l.length; q++) { const e = l[q]; if (s.w[e] > 0 && e !== precedent) { tir -= g.attirance ? Math.pow(s.w[e], g.attirance) : 1; if (tir <= 0) { choisi = e; break; } } }
      if (choisi < 0) break;
      effort += s.cout[choisi];
      x = s.la[choisi] === x ? s.lb[choisi] : s.la[choisi]; precedent = choisi; pasMarche.push(x);
      if (k >= 1 && s.r() < p) break;
    }
    s.stats.effortDivagation += effort; s.stats.marches++;
    sortie.marche = pasMarche;
    if (pasMarche.length < 3 || x === depart) return;                  // il faut s'être éloigné d'au moins deux voies
    const e0 = connue(s, depart, x);
    if (e0 !== undefined) {                                            // liaison déjà connue : si elle n'a pas de vraie voie, on refait le calcul
      if (s.w[e0] < 1 && s.reste[e0] <= 0 && s.t - s.evalT[e0] >= g.attente * s.T) trouvees.push([e0, "divagation"]);
      return;
    }
    if (jamaisEssayee(s, depart, x)) {
      const e = essayer(s, depart, x, "divagation");
      sortie.essai = [depart, x]; sortie.trouvee = e >= 0;
      if (e >= 0) { poser(s, e); trouvees.push([e, "divagation"]); return; }
    }
    if (s.o.creation > 0 && s.r() < s.o.creation) {
      const z = creer(s, Array.from(new Set(pasMarche)), depart, x, "divagation", idees);
      if (z >= 0) { sortie.essai = [depart, x]; sortie.idee = z; }
    }
  }

  /* Un pas du système, pour un événement du monde. */
  function pas(s, ev) {
    const o = s.o, g = s.g, n = s.n, m = s.monde, st = s.stats, T = s.T;
    const t = ev.tache, L = t.notions, trouvees = [], idees = [];
    const sortie = { chemin: [L[0]], liens: [], notions: L, effort: 0, type: t.type, focal: t.focal, essai: null, trouvee: false, idee: -1, marche: null, detour: false, entretien: 0 };

    // un indice annonce un besoin (à tort ou à raison) : on cherche et on réexamine dès maintenant
    if (ev.indice && o.anticipation && o.projection) {
      const a = Math.min(ev.indice.a, ev.indice.b), b = Math.max(ev.indice.a, ev.indice.b), k = a * n + b;
      const ind = s.indices.get(k);
      if (ind) ind.nb++; else s.indices.set(k, { nb: 1, depuis: s.t, cout: null });
      chercher(s, a, b, "indice", g.essaisParIndice, trouvees, idees, null);
    }
    if (s.t % Math.max(1, Math.round(T)) === 0) {
      // plus tard, on vérifie si les indices disaient vrai : c'est ainsi que l'anticipation s'apprend
      let vrais = 0, juges = 0;
      for (const [k, ind] of s.indices) if (s.t - ind.depuis > (m.p.annonce + 12) * T) {
        const c = s.croyance.get(k);
        if (c && c.t > ind.depuis) vrais++;                           // le trajet annoncé s'est-il présenté depuis ?
        juges++; s.indices.delete(k);
      }
      if (juges) { s.pChapeau = (s.pChapeau * s.pPoids + vrais) / (s.pPoids + juges); s.pPoids = Math.min(60, s.pPoids + juges); }
      // un trajet vu une seule fois, il y a longtemps, est oublié
      for (const [k, c] of s.croyance) if (c.vues < 2 && s.t - c.t > 2 * s.tauC) s.croyance.delete(k);
    }

    // R1 — la demande : réunir ses notions, l'une après l'autre, chaque fois par le chemin le moins coûteux
    const pese = auJustePrix(s) && o.prixLargeur > 0 && s.t >= g.delaiReglage * T, c = prixPas(s);
    let parIdee = false;
    for (let q = 0; q + 1 < L.length; q++) {
      const a = L[q], b = L[q + 1], route = chemin(s, a, b, -1, false);
      sortie.effort += route.cout;
      const dejaVu = s.croyance.has(a < b ? a * n + b : b * n + a);    // un trajet déjà rencontré : il revient
      croire(s, a, b, route.cout);
      // R2 — plasticité : ce qui a servi s'élargit, si sa largeur supplémentaire rapporte plus que son entretien
      for (let x = 0; x < route.liens.length; x++) {
        const e = route.liens[x];
        sortie.liens.push(e); sortie.chemin.push(route.noeuds[x + 1]);
        usage(s, e); s.u[e] += 1; s.uLong[e] += 1;
        if (s.lb[e] >= n) parIdee = true;
        if (s.w[e] <= 0) st.improvisations++;
        if (!o.plasticite) continue;
        if (s.w[e] <= 0) regler(s, e, g.wNeuf);
        else if (!pese || rapporte(s, e) >= c) regler(s, e, s.w[e] + g.eta * (1 - s.w[e] / g.wMax));
      }
      // R6 — tâtonner : un trajet qui revient passe par d'autres notions, on cherche de quoi le raccourcir
      if (route.liens.length >= 2) {
        sortie.detour = true;
        if (o.tatonnement > 0 && dejaVu && s.r() < o.tatonnement) {
          if (m.dom[a] !== m.dom[b]) chercher(s, a, b, "tatonnement", 1, trouvees, idees, L);
          else { const e = lien(s, a, b); if (s.w[e] < 1 && s.reste[e] <= 0 && s.t - s.evalT[e] >= g.attente * T) trouvees.push([e, "tatonnement"]); }   // dans un domaine, la liaison directe est connue : on refait le calcul
        }
      }
    }
    st.effortTaches += sortie.effort; st.parType[t.type][0] += sortie.effort; st.parType[t.type][1]++;
    if (t.focal) { st.focal[0] += sortie.effort; st.focal[1]++; }
    st.trajets += L.length - 1; st.notionsReunies += L.length;
    if (parIdee) st.parIdee++;
    // les notions qui viennent de servir restent « actives » un moment : c'est d'elles que part la divagation
    for (const x of sortie.chemin) s.actifs.push(x);
    if (s.actifs.length > g.memoireActive) s.actifs.splice(0, s.actifs.length - g.memoireActive);

    // R6 — explorer : un essai que personne ne demande, entre deux notions quelconques, idées comprises
    if (o.exploration > 0 && s.r() < o.exploration) {
      const nb = n + s.crees.length, prise = (x) => (x < n ? x : s.crees[x - n]);
      for (let k = 0; k < 8; k++) {
        const i = prise(Math.floor(s.r() * nb)), j = prise(Math.floor(s.r() * nb));
        if (domDe(s, i) === domDe(s, j) || !jamaisEssayee(s, i, j)) continue;
        const e = essayer(s, i, j, "exploration");
        sortie.essai = [i, j]; sortie.trouvee = e >= 0;
        if (e >= 0) { poser(s, e); trouvees.push([e, "exploration"]); }
        else if (o.creation > 0 && s.r() < o.creation) { const z = creer(s, [i, j], i, j, "exploration", idees); if (z >= 0) sortie.idee = z; }
        break;
      }
    }
    // R6 — divaguer : une marche libre le long des voies, à partir de ce qui est actif
    if (o.divagation > 0 && s.r() < o.divagation) divaguer(s, trouvees, idees, sortie);

    // R5 — projection : chaque liaison trouvée ou réexaminée est évaluée ; si elle en vaut la peine, un chantier s'ouvre.
    // Une idée est jugée comme un pont : ses deux travées ensemble.
    if (o.projection) {
      for (const q of trouvees) considerer(s, q[0], q[1], true);
      for (const q of idees) if (s.cree.has(q[0])) considererPont(s, q[0], q[1], q[2], q[3]);
    } else for (const q of idees) if (s.cree.has(q[0])) {                // sans projection : l'idée laisse deux traces, le trafic dira si elles servent
      const e1 = lien(s, q[1], q[0]), e2 = lien(s, q[2], q[0]);
      poser(s, e1); poser(s, e2);
      if (s.w[e1] > 0 || s.w[e2] > 0) garder(s, q[0]);
    }
    // les chantiers avancent, même sans trafic : c'est l'investissement anticipé
    if (s.chantiers.length) {
      const dwMax = g.rythmeChantier / T;
      for (let x = s.chantiers.length - 1; x >= 0; x--) {
        const e = s.chantiers[x], manque = s.cible[e] - s.w[e];
        if (manque < s.reste[e]) s.reste[e] = Math.max(0, manque);    // le trafic a déjà élargi la voie : il reste moins à construire
        const dw = Math.min(dwMax, s.reste[e]);
        s.reste[e] -= dw; st.effortChantier += g.coutChantier * dw;
        s.valeur[e] = 1; s.vT[e] = s.t;
        if (s.reste[e] <= 1e-9) { s.reste[e] = 0; s.cible[e] = 0; st.chantiersTermines++; s.chantiers[x] = s.chantiers[s.chantiers.length - 1]; s.chantiers.pop(); }
        regler(s, e, s.w[e] + dw, true);
      }
    }
    // R4 — entretien : régler ce qu'on garde, selon la règle choisie, rester sous le plafond, et payer pour ce qui reste
    if (o.plasticite) {
      const pa = Math.max(1, Math.round(g.periodeAjust * T)), pr = Math.max(1, Math.round(g.periodeRevue * T)), pret = s.t >= g.delaiReglage * T;
      if (s.t % pa === 0) {
        if (pret && o.prixLargeur > 0) { if (auJustePrix(s)) ajuster(s, pa); else if (o.econome) viser(s, pa); }
        contenir(s);
      }
      if (pret && o.fermeture && auJustePrix(s) && payant(s) && s.t % pr === 0) revue(s);
    }
    // sans réserve, une liaison trouvée qui n'a plus de voie est oubliée : il faudra la retrouver
    if (!o.reserve && s.t % 8 === 0) for (let e = s.m - 1; e >= 0; e--) if (!s.interne[e] && !s.depart[e] && s.w[e] <= 0 && s.reste[e] <= 0) oublier(s, e);
    // les notions créées qui ne servent à rien finissent par s'effacer
    if (s.crees.length && s.t % Math.max(1, Math.round(T / 2)) === 0) menage(s);
    const largeur = s.largeurTotale, routes = s.routes.length;
    sortie.entretien = prixPas(s) * largeur + forfaitPas(s) * routes;
    st.largeur += largeur; st.routes += routes; st.visee += limite(s); st.effortLargeur += prixPas(s) * largeur; st.effortForfait += forfaitPas(s) * routes;
    st.idees += s.crees.length; st.ideesReliees += s.reliees.length;
    st.etapes++; s.t++;
    s.dernier = sortie;
    return sortie;
  }

  function bilan(s) {
    const st = s.stats, e = Math.max(1, st.etapes), moy = (x) => (x[1] ? x[0] / x[1] : NaN);
    const libre = (st.effortTatonnement + st.effortExploration + st.effortDivagation) / e, construction = (st.effortChantier + st.effortEvaluation) / e;
    const entretien = (st.effortLargeur + st.effortForfait) / e, taches = st.effortTaches / e, total = taches + libre + construction + entretien;
    const somme = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    return {
      // total : tout ce que le système dépense par pas
      total, taches, libre, construction, entretien, partLibre: libre / total,
      tatonnement: st.effortTatonnement / e, exploration: st.effortExploration / e, divagation: st.effortDivagation / e, creation: st.effortCreation / e,
      chantier: st.effortChantier / e, evaluation: st.effortEvaluation / e, largeurPayee: st.effortLargeur / e, forfait: st.effortForfait / e,
      interne: moy(st.parType.interne), transversale: moy(st.parType.transversale), inedite: moy(st.parType.inedite), recente: moy(st.parType.recente), focal: moy(st.focal),
      largeur: st.largeur / e, routes: st.routes / e, visee: st.visee / e,
      notionsParDemande: st.notionsReunies / e, trajetsParDemande: st.trajets / e,
      essais: somme(st.essais), trouvees: somme(st.trouvees),
      essaisTatonnement: st.essais.tatonnement + st.essais.indice, essaisExploration: st.essais.exploration, essaisDivagation: st.essais.divagation,
      trouveesTatonnement: st.trouvees.tatonnement + st.trouvees.indice, trouveesExploration: st.trouvees.exploration, trouveesDivagation: st.trouvees.divagation,
      chantiersTatonnement: st.chantiersPar.tatonnement, chantiersExploration: st.chantiersPar.exploration, chantiersDivagation: st.chantiersPar.divagation,
      chantiersIndice: st.chantiersPar.indice, chantiersReserve: st.chantiersPar.reserve,
      // les notions créées : combien sont nées, combien ont reçu une voie, combien vivent en moyenne, quelle part des demandes passe par l'une d'elles
      creations: somme(st.creations), creationsTatonnement: st.creations.tatonnement, creationsExploration: st.creations.exploration, creationsDivagation: st.creations.divagation,
      gardees: somme(st.gardees), gardeesTatonnement: st.gardees.tatonnement, gardeesExploration: st.gardees.exploration, gardeesDivagation: st.gardees.divagation,
      idees: st.idees / e, ideesReliees: st.ideesReliees / e, parIdee: st.parIdee / e, effaces: st.effaces, ponts: st.ponts, articulations: st.articulations,
      marches: st.marches, oublis: st.oublis, reexamens: st.reexamens, chantiers: st.chantiers, fermetures: st.fermetures, elaguees: st.elaguees, improvisations: st.improvisations, projections: st.projections,
      pChapeau: s.pChapeau,
    };
  }
  function classes(s) {
    const c = { trace: 0, sentier: 0, route: 0, renforcee: 0, autoroute: 0, largeur: s.largeurTotale, routes: s.routes.length, connues: 0, enReserve: 0, chantiers: s.chantiers.length,
      idees: s.crees.length, ideesReliees: 0, limite: limite(s), plafond: plafondDe(s) };
    for (const e of s.routes) { const w = s.w[e]; if (w < 0.75) c.trace++; else if (w < 1.5) c.sentier++; else if (w < 2.5) c.route++; else if (w < 3.5) c.renforcee++; else c.autoroute++; }
    for (let e = 0; e < s.m; e++) if (!s.interne[e] && !s.depart[e]) { c.connues++; if (s.w[e] < 1 && s.reste[e] <= 0) c.enReserve++; }
    for (const z of s.crees) if (aDesVoies(s, z)) c.ideesReliees++;
    return c;
  }

  /* Les variantes que l'on compare : le modèle complet, puis le même, privé d'un mécanisme ou réglé autrement. */
  const SANS_LIBRE = { tatonnement: 0, exploration: 0, divagation: 0 };
  const VARIANTES = [
    { id: "complet", nom: "Modèle complet", o: {} },
    { id: "sans-creation", nom: "Sans création de notions", o: { creation: 0 } },
    { id: "creation-tatonnement", nom: "Avec création aussi en tâtonnant", o: { creationParTatonnement: true } },
    { id: "sans-divagation", nom: "Sans divagation", o: { divagation: 0 } },
    { id: "sans-exploration", nom: "Sans exploration au hasard", o: { exploration: 0 } },
    { id: "sans-tatonnement", nom: "Sans tâtonnement", o: { tatonnement: 0 } },
    { id: "habitudes", nom: "Sans aucune activité libre", o: Object.assign({}, SANS_LIBRE, { anticipation: false }) },
    { id: "sans-anticipation", nom: "Sans anticipation", o: { anticipation: false } },
    { id: "sans-reserve", nom: "Sans réserve", o: { reserve: false } },
    { id: "sans-projection", nom: "Sans projection ni chantiers", o: { projection: false, reserve: false, anticipation: false } },
    { id: "sans-fermeture", nom: "Sans fermeture de routes", o: { fermeture: false } },
    { id: "proportionnel", nom: "Entretien : érosion proportionnelle", o: { entretien: "proportionnel" } },
    { id: "selectif", nom: "Entretien : priorité à l’usage", o: { entretien: "selectif" } },
    { id: "egal", nom: "Entretien : la même largeur pour toutes", o: { entretien: "egal" } },
    { id: "elagage", nom: "Entretien : élagage dur", o: { entretien: "elagage" } },
    { id: "fige", nom: "Réseau figé", o: Object.assign({ plasticite: false, projection: false, reserve: false, anticipation: false }, SANS_LIBRE) },
  ];

  /* Une expérience complète : une graine, une variante, une durée en tours. */
  function experience(graine, optionsSysteme, optionsMonde, tours, regles) {
    const m = creerMonde(graine, optionsMonde), s = creerSysteme(m, optionsSysteme, regles, graine), duree = Math.round(tours * m.tour);
    for (let t = 0; t < duree; t++) pas(s, evenement(m));
    const b = bilan(s);
    b.tour = m.tour; b.notions = m.n; b.naissances = m.naissances;
    return b;
  }

  return { DEFAUTS, VARIANTES, creerMonde, evenement, possible, poidsDe, creerSysteme, pas, bilan, classes, nouvellesStats, experience, vitesse, hasard, chemin, examiner, rapporte, connue, usage, protection, trafic, prixPas, forfaitPas,
    ceder, limite, plafondDe, utilite, posDe, domDe, aDesVoies };
});
