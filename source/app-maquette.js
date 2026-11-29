  /* ==========================================================================
     SCÈNE 4 — LA MAQUETTE : les règles du réseau, en marche, dans un monde vaste
     (fragment inséré dans app.js à l'assemblage ; utilise MAQUETTE, source/maquette.js)
     ========================================================================== */
  const MQ = typeof MAQUETTE !== "undefined" ? MAQUETTE : null;
  const REF = typeof RESULTATS !== "undefined" ? RESULTATS : null;
  const VOC = typeof VOCABULAIRE !== "undefined" ? VOCABULAIRE : null;
  // Les tailles proposées : les mondes de 3, 5 ou 10 familles de la carte (288, 480 ou 960 notions).
  const MQ_TAILLES = VOC ? VOC.tailles : [10];
  const mq = { graine: 1, taille: MQ_TAILLES.length - 1, joue: false, vitesse: 1, monde: null, sys: null, temoin: null, o: null, m: null, acc: 0, fen: 400, pasSerie: 40, compterLibre: true, profil: "", specialisation: 0.7, apprend: true, montrer: "forme", formation: null, appris: null, qui: null, questions: null, q0: null, qVal: null, qT: -1, halosSpe: [],
    fenA: [], fenB: [], somA: 0, somB: 0, serie: [], refs: null, vu: 0, survol: -1, derniere: null, libre: null, ouverts: new Set(["voir"]), cleBesoins: "",
    traits: [], vecs: [], gN: null, gE: null, halo: null, labFoyer: null, capE: 0, lieux: null, lieuxD: 0, ideesVues: 0, labDom: [], labFam: [], labNot: [], labNes: [], haloSavoir: null, cleNouveaux: "" };
  // la vitesse se compte en pensées par seconde : un pas traite une pensée entière
  const MQ_VITESSES = [{ nom: "Lente", n: 2 }, { nom: "Normale", n: 12 }, { nom: "Rapide", n: 100 }, { nom: "Très rapide", n: 600 }];
  // Quand on choisit qui pense, la maquette le montre après ce nombre de tours : au tour 0, tout le monde a le même réseau.
  const MQ_FORMATION = 40;
  const MQ_TEMOIN = { tatonnement: 0, exploration: 0, divagation: 0, anticipation: false, ponderation: false };
  const MQ_AMPLEURS = [[2, "Deux : de simples paires"], [4, "Quatre en moyenne"], [7, "Sept en moyenne"], [10, "Dix en moyenne"], [16, "Seize en moyenne : très amples"]];
  const MQ_TISSAGES = [[0, "Aucune : un arbre"], [0.4, "Quelques-unes"], [1, "Autant que de notions"], [2, "Deux fois plus"]];
  const MQ_CENTRALITES = [[0, "Aucune : toutes égales"], [1, "Marquées"], [1.5, "Très marquées"]];
  // la taille d'un point dit la centralité de la notion : à quel point les pensées y reviennent
  const tailleNotion = (i) => 0.17 + 0.2 * (mq.monde.p.centralite > 0 ? Math.sqrt(mq.monde.cen[i]) : 0.2);
  const direRang = (i) => { const m = mq.monde, r = m.rang[i]; if (estIdee(i)) return "une notion qu’il a créée"; if (m.savoir && i >= m.nP) return r === 1 ? "la première notion de son savoir" : "la " + r + "e notion de son savoir, sur " + m.savoir.total; return !(m.p.centralite > 0) ? "aucune notion n’est plus centrale qu’une autre dans ce monde" : r === 1 ? "la plus centrale de son domaine" : r <= 3 ? "une des plus centrales de son domaine (rang " + r + " sur " + m.P + ")" : "rang " + r + " sur " + m.P + " dans son domaine"; };
  const MQ_SIGNES = [["agitation", "Agitation", "part de l’effort passée à chercher", (x) => fr(100 * x, 1) + " % de l’effort"], ["naissances", "Naissances", "notions nouvelles", (x) => fr(x, 1) + " par tour pour 100 notions"],
    ["trouvailles", "Trouvailles", "liaisons trouvées", (x) => fr(x, 2) + " par tour pour 100 notions"], ["chantiers", "Chantiers", "routes mises en construction", (x) => fr(x, 1) + " par tour pour 100 notions"],
    ["etonnement", "Étonnement", "articulations nouvelles ou inattendues", (x) => fr(100 * x, 1) + " % des articulations"]];
  const MQ_ORIGINES = ["Réseau de départ", "", "Trouvée par l’activité libre", "Construite par un chantier", "Apprise avec une notion de son savoir"];
  const MQ_ENTRETIENS = [["juste", "Au juste prix"], ["proportionnel", "Érosion proportionnelle"], ["selectif", "Priorité à l’usage"], ["egal", "La même largeur pour toutes"], ["elagage", "Élagage dur"]];
  const MQ_FORMES = { divagation: "en divaguant", exploration: "en explorant au hasard", tatonnement: "en tâtonnant", indice: "sur un indice" };
  const MQ_PONTS = [["arbre", "Juste de quoi tout relier"], ["base", "Tous les liens de base"], ["tous", "Les rapprochements aussi"]];
  const MQ_ECHANGES = [[0, "Aucune : domaines étanches"], [1, "Une"], [2, "Deux"]];
  const MQ_DEPARTS = [["centre", "De sa notion centrale"], ["quelconque", "D’une notion quelconque"]];
  // quand une pensée prend un domaine de plus : [part des domaines liés, part des domaines à deux pas] ; le reste, n'importe où
  const MQ_PORTEES = [["proches", "Toujours un domaine lié", 1, 0], ["depart", "Le plus souvent un domaine lié", null, null], ["lointaines", "Souvent un domaine éloigné", 0.4, 0.3]];
  const MQ_CHARNIERES = [[0, "Jamais"], [0.8, "Le plus souvent"], [1, "Toujours"]];
  // qui pense : la part des besoins d'un spécialiste qui tiennent à sa spécialité
  const MQ_DEGRES = [[0.4, "Un peu : 40 % de ses besoins"], [0.7, "Nettement : 70 % de ses besoins"], [0.9, "Presque tout : 90 % de ses besoins"]];
  const MQ_QUESTIONS = 150;        // nombre de questions de chaque jeu, posées à chaque tour sans que le système apprenne
  const MQ_NES = 1000000;          // au-delà de ce numéro, une fiche de domaine est celle d'un domaine né de notions créées
  const MQ_REGULATEURS = ["dosage", "curiosite", "metacognition", "metaapprentissage", "metaplasticite", "ponderation"];
  const MQ_FONCTIONS = { representations: 1, connexions: 1, plasticite: 1, restructuration: 1, consolidation: 1, entretien: 1, reserve: 1, routage: 1, assemblage: 1, exploration: 1, projection: 1, anticipation: 1, curiosite: 1, dosage: 1, ebullition: 1, metacognition: 1, metaapprentissage: 1, metaplasticite: 1, budget: 1 };
  const MQ_TYPES = { interne: "d’un même domaine", transversale: "de plusieurs domaines", recente: "de plusieurs domaines, besoin récent", inedite: "de plusieurs domaines, pensée inédite" };
  const fr = (x, n) => (Number.isFinite(x) ? x.toFixed(n == null ? 2 : n).replace(".", ",") : "—");
  const milliers = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const pcent = (v) => Math.round(v * 100) + " %";
  const nombre = (x) => String(+(+x).toFixed(2)).replace(".", ",");
  const dureeTours = (x) => fr(x, 1) + (x < 2 ? " tour" : " tours");
  const passages = (x) => fr(x, 0) + (Math.round(x) > 1 ? " passages par tour" : " passage par tour");
  const pct1 = (v) => fr(100 * v, 1) + " %";
  // tout ce que le système dépense : les tâches, l'activité libre (si on la compte), les chantiers et l'entretien
  const effortCumule = (s) => { const x = s.stats; return x.effortTaches + (mq.compterLibre ? x.effortTatonnement + x.effortExploration + x.effortDivagation : 0) + x.effortChantier + x.effortEvaluation + x.effortLargeur + x.effortForfait; };
  /* ---- les noms ----
     Chaque domaine et chaque notion porte un nom concret, pris dans la carte (source/vocabulaire.js). La carte donne aussi
     l'architecture du monde : quels domaines sont liés, par quelles notions, et qui peut y penser. Le moteur reçoit des
     numéros ; la page leur rend leur nom. Un domaine a la place que la carte lui donne sur la sphère ; une notion reçoit, dans
     la liste de son domaine, le nom qui correspond à son rang de centralité : la plus centrale de la boulangerie s'appelle « pain ». */
  const lieuDe = (d) => (mq.lieux ? mq.lieux[d] : null);
  const nomDomaine = (d) => { const l = lieuDe(d); return l ? l.domaine.nom : "domaine " + (d + 1); };
  const nomFamille = (d) => { const l = lieuDe(d); return l ? l.famille.nom : ""; };
  const capitale = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const estIdee = (i) => i >= mq.monde.n;
  const ideeDe = (i) => mq.sys.cree.get(i);
  const nomMonde = (i) => { const m = mq.monde, l = lieuDe(m.dom[i]); return l ? l.domaine.notions[m.rang[i] - 1] : "notion " + (i + 1); };
  /* Ce qu'un métier apprend : les notions de son savoir, rangées après celles de la carte. Une notion pas encore apprise
     n'existe pas pour celui qui pense : elle n'est ni dessinée, ni nommée sur la sphère. */
  const estApprise = (i) => i >= mq.monde.nP && i < mq.monde.n;
  const appuisDe = (i) => { const S = mq.monde.savoir; return S && estApprise(i) ? S.appuis[i - S.base] || [] : []; };
  /* Une notion créée par le système porte un nom qui dit d'où elle vient. Elle est née du rapprochement de deux notions :
     l'une lui donne son nom, l'autre le domaine dont elle la rapproche. Née de « levure » et de « caillé », une notion de la
     fromagerie, elle s'appelle « levure de fromagerie ». C'est le moteur qui dit laquelle des deux donne le nom (la moins
     centrale), et qui veille à ce que deux notions créées en vie ne portent pas le même : au besoin les rôles s'échangent,
     ou le nom précise l'autre notion entre parenthèses. Le nom est fixé à la naissance et ne change plus. */
  const nomFiche = (f) => (!f ? "" : f.tete >= 0 && mq.lieux && VOC ? VOC.nomIdee(nomMonde(f.tete), nomDomaine(mq.monde.dom[f.face])) + (f.doublon ? " (" + nomMonde(f.face) + ")" : "") : "idée n° " + f.num);
  const nomIdee = (i) => nomFiche(ideeDe(i));
  const nomCourt = (i) => (estIdee(i) ? (ideeDe(i) ? nomIdee(i) : "idée oubliée") : nomMonde(i));
  const nomNotion = (i) => (estIdee(i) ? (ideeDe(i) ? capitale(nomIdee(i)) : "Idée oubliée") : capitale(nomMonde(i)));
  // dans une liste, on dit d'un mot ce qu'est une notion qui ne vient pas de la carte : créée par le système, ou apprise du métier
  const sorteDe = (i) => (estIdee(i) ? " · créée" : estApprise(i) ? " · apprise" : "");
  // dans une phrase, un nom se met entre guillemets : « levain », l'idée « levure de fromagerie »
  const cite = (i) => (estIdee(i) ? (ideeDe(i) ? "l’idée « " + nomIdee(i) + " »" : "une idée oubliée") : "« " + nomMonde(i) + " »");
  /* Les domaines nouveaux nés de notions créées : deux notions créées et gardées entre les deux mêmes domaines en forment un.
     Il porte le nom de ces deux domaines. */
  const neDe = (cle) => MQ.domainesNes(mq.sys).find((G) => G.cle === cle) || null;
  const nomDomaineNe = (G) => (VOC && mq.lieux ? VOC.nomDomaineNe(nomDomaine(G.a), nomDomaine(G.b)) : nomDomaine(G.a) + " et " + nomDomaine(G.b));
  const domaineDeIdee = (z) => MQ.domainesNes(mq.sys).find((G) => G.membres.includes(z)) || null;
  // Un besoin. Ceux du monde ont un numéro positif ; ceux qui sont nés d'un domaine nouveau, que ce système est seul à avoir, un numéro négatif.
  const besoinDe = (id) => (+id < 0 ? mq.sys.propres.find((q) => q.id === +id) : mq.monde.taches.find((q) => q.id === +id)) || null;
  const propresDe = (cle) => mq.sys.propres.filter((q) => q.ne === cle);
  const propresAvec = (i) => mq.sys.propres.filter((q) => q.notions.includes(i));
  /* Un besoin dans une liste : ses premières notions, son nombre d'articulations, et d'où il vient s'il n'est pas un besoin du monde. */
  function piluleBesoin(q) {
    const m = mq.monde, t = m.t, G = q.propre ? neDe(q.ne) : null;
    return h("button", { class: "pill", type: "button", title: complexite(q.notions, q.liens) + ". Né il y a " + fr(enTours(t - q.naissance), 0) + " tours" + (q.savoir != null ? ", de la notion apprise « " + nomMonde(q.savoir) + " »" : "") + (G ? ", dans le domaine nouveau « " + nomDomaineNe(G) + " »" : ""), onclick: () => select({ t: "tache", id: String(q.id) }) },
      enumerer(q.notions, 4), h("span", { class: "muted", raw: " · " + q.liens.length + " artic." }), q.savoir != null ? h("span", { class: "badge", text: "savoir" }) : null, q.propre ? h("span", { class: "badge", text: "domaine nouveau" }) : null,
      t - q.naissance < MQ.DEFAUTS.regles.jeune * m.tour ? h("span", { class: "badge", text: "récent" }) : null);
  }
  const avecDomaine = (i) => cite(i) + (estIdee(i) ? "" : " (" + nomDomaine(mq.monde.dom[i]) + ")");
  /* D'où vient une notion créée : les deux notions dont le rapprochement l'a fait naître, chacune avec son domaine. */
  const origineIdee = (f) => avecDomaine(f.i) + " et " + avecDomaine(f.j);
  // deux notions dont l'une est apprise et l'autre un de ses appuis
  const estAppui = (i, j) => appuisDe(i).includes(j) || appuisDe(j).includes(i);
  // les notions apprises qui s'appuient sur une notion
  const porteesPar = (i) => { const S = mq.monde.savoir, l = []; if (S) for (let x = 0; x < S.apprises; x++) if (S.appuis[x].includes(i)) l.push(S.base + x); return l; };
  // combien de notions celui qui pense tient : celles de la carte, et ce qu'il a appris de son savoir
  const nbTenues = () => { const m = mq.monde; return m.savoir ? m.nP + m.savoir.apprises : m.n; };
  const direCentrale = (d) => { const l = lieuDe(d); return l ? "« " + l.domaine.notions[0] + " », la notion centrale du domaine" : "une notion centrale"; };
  const enumerer = (l, max) => (l.length <= (max || 6) ? l.map(nomCourt).join(" · ") : l.slice(0, (max || 6) - 1).map(nomCourt).join(" · ") + " · … (" + l.length + ")");
  /* Les domaines que des notions du monde réunissent, dans l'ordre où ils apparaissent. */
  const domainesDe = (notions) => { const l = []; for (const i of notions) if (!estIdee(i) && !l.includes(mq.monde.dom[i])) l.push(mq.monde.dom[i]); return l; };
  const pctFin = (v) => (v > 0 && v < 0.01 ? fr(100 * v, 1) : fr(100 * v, 0)) + " %";
  const classeLargeur = (w) => (w < 0.75 ? "Trace" : w < 1.5 ? "Sentier" : w < 2.5 ? "Route" : w < 3.5 ? "Voie renforcée" : "Autoroute");
  const enTours = (pas) => pas / mq.monde.tour;

  function mqInit(nouveau) {
    if (!MQ) return;
    if (nouveau) mq.graine = 1 + Math.floor(Math.random() * 9000);
    const D = MQ.DEFAUTS.monde;
    if (!mq.o) { mq.o = Object.assign({}, MQ.DEFAUTS.systeme); mq.o.poidsEbullition = Object.assign({}, MQ.DEFAUTS.systeme.poidsEbullition); }   // les poids de la jauge se règlent : on en garde une copie
    if (!mq.m) mq.m = { nouveaute: D.nouveaute, focus: D.focus, vie: D.vie, fiabilite: D.fiabilite, ampleur: D.ampleur, tissage: D.tissage, centralite: D.centralite, ponts: D.ponts, echange: D.echange, depart: D.depart, portee: D.portee, lointain: D.lointain, charniere: D.charniere };
    // Le monde se bâtit sur la carte : les domaines des premières familles, les liens qui les réunissent, et leur place sur la
    // sphère. Sans carte (le fichier manque), le moteur en tire une au hasard, et les notions n'ont pas de nom.
    const carte = VOC ? VOC.carte(MQ_TAILLES[mq.taille]) : null;
    // Qui pense ? Un généraliste, ou un spécialiste : son profil doit exister dans ce monde (tous ses domaines y sont).
    mq.qui = carte && mq.profil ? carte.profils.find((p) => p.id === mq.profil) || null : null;
    if (!mq.qui) mq.profil = "";
    mq.monde = MQ.creerMonde(mq.graine, Object.assign({ parDomaine: 12, ampleurMax: Math.max(D.ampleurMax, Math.round(mq.m.ampleur * 1.5)) }, carte ? { carte } : null, mq.m, mq.qui ? { profil: { specialite: mq.qui.specialite, savoir: mq.apprend ? mq.qui.savoir : null }, specialisation: mq.specialisation } : null));
    mq.lieux = carte ? carte.domaines.map((d) => ({ famille: d.famille, domaine: d })) : null;
    // ce que le métier apprend : un domaine de plus, que la carte ne compte pas, et qui n'existe que chez celui qui pense
    if (mq.lieux && mq.monde.savoir && mq.qui && mq.qui.savoir) mq.lieux.push({ famille: mq.qui.savoir.famille, domaine: { nom: mq.qui.savoir.nom, notions: mq.qui.savoir.notions }, savoir: true });
    mq.appris = null; mq.cleNouveaux = ""; mq.formation = null;
    mq.relDe = new Map();                              // (notion, notion) → le lien de la carte qui les réunit
    for (const q of mq.monde.relations) mq.relDe.set(q.i * mq.monde.n + q.j, q);
    mq.ideesVues = 0;
    mq.sys = MQ.creerSysteme(mq.monde, mq.o, null, mq.graine);
    mq.sys.o = mq.o;                                   // les réglages restent modifiables en cours de route
    // le témoin : le même système, sans aucune activité libre. Il consacre tout aux pensées demandées.
    mq.temoin = MQ.creerSysteme(mq.monde, Object.assign({}, mq.o, MQ_TEMOIN), null, mq.graine);
    // Des questions : des pensées nouvelles, toujours les mêmes, pour dire ce que coûterait au système une demande qu'il n'a
    // jamais vue. Un jeu de questions quelconques ; et, pour un spécialiste, un jeu de questions de sa spécialité.
    mq.questions = { quelconque: MQ.questions(mq.monde, MQ_QUESTIONS, 77, null), specialite: mq.qui ? MQ.questions(mq.monde, MQ_QUESTIONS, 77, { specialite: mq.qui.specialite }) : null };
    mq.qT = -1; mq.qVal = null; mq.q0 = null;
    mq.q0 = mqQuestions();
    mq.fen = Math.max(60, Math.round(2 * mq.monde.tour)); mq.pasSerie = Math.max(4, Math.round(mq.monde.tour / 6));
    mq.fenA = []; mq.fenB = []; mq.somA = 0; mq.somB = 0; mq.serie = []; mq.acc = 0;
    mq.derniere = null; mq.libre = null; mq.cleBesoins = ""; mq.traits = [];
    // un besoin pris en exemple, pour montrer la toile d'une pensée : de taille moyenne, entre deux domaines si possible
    const T0 = mq.monde.taches;
    mq.exemple = T0.find((q) => q.notions.length >= 6 && q.notions.length <= 9 && q.domaines.length === 2) || T0.find((q) => q.notions.length >= 5) || T0[0] || null;
  }
  /* Ce que coûterait une question, en ce moment : le relevé est refait une fois par tour. */
  function mqQuestions() {
    if (!mq.questions || !mq.sys) return null;
    const tour = Math.floor(enTours(mq.monde.t));
    if (mq.qT !== tour || !mq.qVal) {
      mq.qT = tour;
      mq.qVal = { quelconque: MQ.interroger(mq.sys, mq.questions.quelconque).parArticulation, specialite: mq.questions.specialite ? MQ.interroger(mq.sys, mq.questions.specialite).parArticulation : NaN };
    }
    return mq.qVal;
  }
  /* Qui pense : sa spécialité et ses alentours, nommés (un clic ouvre la fiche du domaine). */
  function mqQuiTexte() {
    const m = mq.monde, Q = mq.qui;
    if (!Q) return h("p", { text: "Un généraliste : ses besoins naissent dans tous les domaines, autant dans l’un que dans l’autre. Il n’a que les notions de la carte : aucune spécialité ne lui en apprend d’autres." });
    const bouton = (d) => h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine " + nomDomaine(d), onclick: () => select({ t: "domaine", id: String(d) }) }, nomDomaine(d));
    const al = [];
    for (let d = 0; d < m.DP; d++) if (m.zone[d] === 1) al.push(d);
    return h("p", null, capitale(Q.un) + ". Sa spécialité : ", Q.specialite.map((d, x) => [x ? ", " : null, bouton(d)]), ". Ses alentours, que la carte relie à sa spécialité : ", al.map((d, x) => [x ? ", " : null, bouton(d)]), ".",
      m.savoir ? [" En pratiquant, il acquiert aussi " + m.savoir.total + " notions que les autres n’ont pas, son savoir : elles forment un domaine nouveau, ", bouton(m.savoir.domaine), "."] : Q.savoir ? " Il n’apprend rien de plus : ses notions sont celles de tout le monde." : null);
  }
  /* Qui pense : ce que cela donne. Ce qu'il a appris, où vont ses pensées, où sont ses routes, ce que lui coûterait une question. */
  function mqQui(A) {
    const m = mq.monde, s = mq.sys, Q = mq.qui, S = m.savoir, q = mqQuestions(), q0 = mq.q0 || q, ligne = (nom, val) => [h("span", null, nom), h("span", { raw: val })];
    const cout = (v, v0) => (Number.isFinite(v) ? fr(v, 2) + " par articulation · " + fr(v0, 2) + " au départ" : "—");
    if (!Q) return [...ligne("Une question quelconque lui coûterait", cout(q.quelconque, q0.quelconque)), ...ligne("Liens de base réduits à un sentier", A.baseSentiers + " sur " + A.baseRoutes)];
    const nbSp = Q.specialite.length * m.P, vu = s.stats.etapes > 0, appris = [];
    if (S) {
      const der = S.apprises ? S.base + S.apprises - 1 : -1, nes = m.taches.filter((x) => x.savoir != null).length;
      appris.push(...ligne("Notions apprises", S.apprises + " sur " + S.total + (der >= 0 ? " · la dernière : « " + nomMonde(der) + " », au tour " + fr(enTours(S.dates[S.apprises - 1]), 1) + ", appuyée sur " + appuisDe(der).map(cite).join(" et ") : " · la première viendra après l’équivalent de " + nombre(m.p.apprentissage) + (m.p.apprentissage >= 2 ? " tours" : " tour") + " de pratique")));
      if (S.apprises) appris.push(
        ...ligne("Besoins nés d’une notion apprise", nes + " sur " + m.taches.length + " besoins : lui seul les a"),
        ...ligne("Pensées nées d’une notion apprise", vu ? pct1(A.partMetier) + " de ses pensées depuis le début · une articulation y coûte " + fr(A.coutMetier, 2) : "—"),
        ...ligne("Routes d’une notion apprise", fr(A.routesMetier, 1) + " en moyenne, pour " + fr(A.largeurMetier, 1) + " de largeur · un appui : largeur " + fr(A.appuisLargeur, 1) + " en moyenne" + (A.appuisSentiers ? ", " + A.appuisSentiers + (A.appuisSentiers > 1 ? " ne sont encore que des sentiers" : " n’est encore qu’un sentier") : "")));
    }
    return [
      ...appris,
      ...ligne("Ses pensées", vu ? pcent(A.partSpecialite) + " restent dans sa spécialité · " + pcent(A.partAlentours) + " vont jusqu’aux alentours · " + pcent(A.partAilleurs) + " vont ailleurs" : "—"),
      ...ligne("Une articulation lui coûte", vu ? fr(A.coutSpecialite, 2) + " dans sa spécialité · " + fr(A.coutAlentours, 2) + " dans les alentours · " + fr(A.coutAilleurs, 2) + " ailleurs" : "—"),
      ...ligne("Largeur de ses routes", pcent(A.largeurSpecialite) + " dans sa spécialité (" + fr(A.largeurParNotionSpecialite, 1) + " par notion) · " + pcent(A.largeurAlentours) + " dans les alentours · " + pcent(A.largeurAilleurs) + " ailleurs (" + fr(A.largeurParNotionAilleurs, 1) + " par notion)"),
      ...ligne("Notions de sa spécialité à leur limite de largeur", Math.round(A.pleinsSpecialite * (nbSp + (S ? S.apprises : 0))) + " sur " + (nbSp + (S ? S.apprises : 0))),
      ...ligne("Paires de notions d’un même domaine reliées par une route", pcent(A.densiteSpecialite) + " dans sa spécialité · " + pcent(A.densiteAilleurs) + " ailleurs"),
      ...ligne("Liens de base réduits à un sentier", A.baseSentiers + " sur " + A.baseRoutes),
      ...ligne("Une question de sa spécialité lui coûterait", cout(q.specialite, q0.specialite)),
      ...ligne("Une question quelconque lui coûterait", cout(q.quelconque, q0.quelconque))];
  }
  /* Ce qui est nouveau chez celui qui pense : les notions qu'il a apprises, les domaines qui se sont formés, les notions qu'il a créées. */
  function mqNouveaux() {
    const r = mq.refs, m = mq.monde, s = mq.sys, S = m.savoir;
    if (!r || !r.nouveaux) return;
    const nes = MQ.domainesNes(s), relies = s.reliees.filter((z) => s.cree.has(z)).sort((a, b) => s.cree.get(a).ne - s.cree.get(b).ne);
    const cle = [mq.graine, mq.taille, S ? S.apprises : -1, nes.map((G) => G.cle + ":" + G.membres.join(",")).join(";"), relies.join(","), Math.floor(enTours(m.t))].join("|");
    if (cle === mq.cleNouveaux && r.nouveaux.firstChild) return;
    mq.cleNouveaux = cle;
    const pilule = (i, titre) => h("button", { class: "pill", type: "button", title: titre || "", onclick: () => select({ t: "notion", id: String(i) }) }, nomNotion(i));
    const ouvrir = (d, nom) => h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine " + nom, onclick: () => select({ t: "domaine", id: String(d) }) }, "✦ " + nom);
    const blocs = [];
    if (S) {
      const apprises = Array.from({ length: S.apprises }, (_, x) => S.base + x), suivante = S.apprises < S.total ? S.base + S.apprises : -1;
      blocs.push(h("div", { class: "grp" }, h("h3", null, "Son savoir · ", S.apprises ? ouvrir(S.domaine, nomDomaine(S.domaine)) : nomDomaine(S.domaine), " · " + S.apprises + " sur " + S.total),
        apprises.map((i) => pilule(i, "Apprise au tour " + fr(enTours(S.dates[i - S.base]), 1) + ", appuyée sur " + appuisDe(i).map(cite).join(" et "))),
        h("p", { class: "muted", text: suivante >= 0 ? (S.apprises ? "La suivante" : "Rien n’est encore appris : ce domaine n’existe pas encore. La première notion") + " sera « " + nomMonde(suivante) + " », appuyée sur " + appuisDe(suivante).map(cite).join(" et ") + ". " + attenteApprise() : "Tout son savoir est appris. Ces notions n’existent que chez lui, avec les besoins qui en sont nés." })));
    } else blocs.push(h("p", { class: "muted", text: mq.qui ? "Il n’apprend rien de plus que les autres : la case « Il apprend en pratiquant » est décochée." : "Un généraliste n’a que les notions de la carte. Choisissez un profil pour voir un spécialiste acquérir des notions que les autres n’ont pas." }));
    blocs.push(h("div", { class: "grp" }, h("h3", { raw: "Domaines nés de notions créées · " + nes.length }),
      nes.length ? nes.map((G) => h("p", { title: propresDe(G.cle).length + (propresDe(G.cle).length > 1 ? " besoins sont nés de ce domaine" : " besoin est né de ce domaine") }, ouvrir(MQ_NES + G.cle, nomDomaineNe(G)), " : ", G.membres.map((z, x) => [x ? ", " : null, h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche de cette notion", onclick: () => select({ t: "notion", id: String(z) }) }, nomCourt(z))])))
        : h("p", { class: "muted", text: "Aucun pour l’instant. Un domaine se forme quand le système a créé et gardé deux notions entre les deux mêmes domaines : cela arrive quelques fois en cent tours." })));
    blocs.push(h("div", { class: "grp" }, h("h3", { raw: "Notions créées et reliées · " + relies.length }),
      relies.length ? relies.slice(-16).map((z) => pilule(z, "Née " + MQ_FORMES[s.cree.get(z).forme] + ", du rapprochement de " + origineIdee(s.cree.get(z)))) : null,
      h("p", { class: "muted", text: relies.length ? (relies.length > 16 ? "Les seize plus récentes. " : "") + "Chaque nom dit d’où la notion vient : une des deux notions rapprochées, et le domaine de l’autre. Survolez-en une pour lire les deux." : "Aucune pour l’instant." })));
    r.nouveaux.replaceChildren(h("div", { class: "idx" }, blocs));
  }
  /* Dans combien de temps la prochaine notion apprise, au rythme où il pratique ? */
  function attenteApprise() {
    const m = mq.monde, S = m.savoir;
    if (!S || S.apprises >= S.total) return "";
    const manque = S.seuil * (S.apprises + 1) - S.pratique, rythme = m.t > 0 ? S.pratique / m.t : 0;
    return rythme > 0 ? "Au rythme où il pratique, dans " + dureeTours(Math.max(0, enTours(manque / rythme))) + " environ." : "Il lui faut l’équivalent de " + nombre(m.p.apprentissage) + (m.p.apprentissage >= 2 ? " tours" : " tour") + " de pratique.";
  }
  /* Les réglages que le témoin partage avec votre système : tout, sauf l'activité libre. */
  function mqTemoin() { for (const k of ["entretien", "prixLargeur", "forfait", "plafond", "plasticite", "fermeture", "baseOuverte", "projection", "reserve", "carrefours", "capTraitement", "capDistribution", "consolidation", "metaplasticite", "poidsEbullition"]) mq.temoin.o[k] = mq.o[k]; }
  /* Les notions créées n'ont pas de place fixe : on la relit dans leur fiche. */
  function mqPlacer() { const s = mq.sys; for (const z of s.crees) { const p = s.cree.get(z).pos; mq.vecs[z].set(p[0], p[1], p[2]); } }
  function mqPas(montrer) {
    const ev = MQ.evenement(mq.monde), a0 = effortCumule(mq.sys), b0 = effortCumule(mq.temoin);
    const sortie = MQ.pas(mq.sys, ev);
    MQ.pas(mq.temoin, ev);
    mq.derniere = { ev, sortie };
    if (sortie.apprises) mq.appris = { t: mq.monde.t, notions: sortie.apprises.slice() };      // ce que son métier vient de lui apprendre
    // la dernière activité libre : on note les noms tout de suite, une idée pouvant être oubliée plus tard
    if (sortie.marche || sortie.essai) {
      const bouts = sortie.marche ? [sortie.marche[0], sortie.marche[sortie.marche.length - 1]] : sortie.essai, f = sortie.idee >= 0 ? mq.sys.cree.get(sortie.idee) : null;
      mq.libre = { t: mq.monde.t, marche: !!sortie.marche, longueur: sortie.marche ? sortie.marche.length - 1 : 0, essai: !!sortie.essai, trouvee: sortie.trouvee, idee: f ? nomFiche(f) : "", noms: bouts.map(cite) };
    }
    const a = effortCumule(mq.sys) - a0, b = effortCumule(mq.temoin) - b0;
    mq.fenA.push(a); mq.fenB.push(b); mq.somA += a; mq.somB += b;
    if (mq.fenA.length > mq.fen) { mq.somA -= mq.fenA.shift(); mq.somB -= mq.fenB.shift(); }
    if (mq.monde.t % mq.pasSerie === 0) { mq.serie.push({ t: enTours(mq.monde.t), a: mq.somA / mq.fenA.length, b: mq.somB / mq.fenB.length, e: mq.sys.ebullition }); if (mq.serie.length > 420) mq.serie.shift(); }
    if (montrer && G.ready && mq.traits.length < 150) mqTraits(sortie);
  }
  function tickMaquette(dt) {
    if (mq.formation && mq.sys) {
      // en accéléré : autant de pas que le temps d'une image le permet, sans tracer les pensées une à une
      const Fm = mq.formation, t0 = performance.now();
      while (mq.monde.t < Fm.cible && performance.now() - t0 < 70) mqPas(false);
      styleMaquette();
      if (mq.monde.t >= Fm.cible) mqFormerFin(); else mqLive(false);
      return true;
    }
    if (!mq.joue || !mq.sys) return mq.traits.length > 0;
    const v = MQ_VITESSES[mq.vitesse];
    mq.acc += dt * v.n;
    const n = Math.floor(mq.acc), t0 = performance.now();
    mq.acc -= n;
    // un pas traite une pensée entière : on en fait autant que la vitesse le demande, sans jamais bloquer l'affichage plus de quelques dizaines de millisecondes
    let faits = 0;
    while (faits < n && (faits === 0 || performance.now() - t0 < 26)) { mqPas(v.n <= 12); faits++; }
    if (faits) { styleMaquette(); mqLive(false); }
    return true;
  }
  function mqJouer(oui) { mq.formation = null; mq.joue = oui; if (oui) { lastT = 0; request(); } renderTools(); mqLive(true); }
  /* Montrer celui qui pense après quelques dizaines de tours : la maquette avance d'elle-même, en accéléré, puis s'arrête.
     Au tour 0, un boulanger et un physicien ont le même réseau ; c'est ce temps de pratique qui les distingue. */
  function mqFormer(tours) {
    if (!mq.sys) return;
    mq.joue = false;
    mq.formation = { cible: Math.round(tours * mq.monde.tour), tours };
    lastT = 0; request(); renderTools(); mqLive(true);
  }
  function mqFormerFin() { mq.formation = null; renderTools(); styleMaquette(); mqLive(true); request(); }
  /* Ce que l'on regarde en ce moment : qui, et après combien de tours. */
  function mqEtat() {
    const m = mq.monde, S = m.savoir, Fm = mq.formation, t = enTours(m.t), Q = mq.qui, un = Q ? Q.un : "un généraliste";
    const appris = S ? (S.apprises >= S.total ? "tout son savoir est appris (" + S.total + " notions)" : S.apprises + " sur " + S.total + " notions apprises") : "";
    if (Fm) return capitale(un) + " pratique, en accéléré : tour " + fr(t, 0) + " sur " + Fm.tours + (S ? " · " + appris : "") + ". La maquette s’arrêtera d’elle-même.";
    if (m.t === 0) return Q ? "Vous voyez " + un + " à ses débuts, au tour 0 : il a encore le réseau de tout le monde, mêmes notions et mêmes routes. C’est en pratiquant qu’il s’en fait un à lui."
      : "Vous voyez un généraliste au tour 0 : le réseau de départ, tel que la carte le donne.";
    return "Vous voyez " + un + (t < 0.95 ? " au tour " + fr(t, 1) : " après " + fr(t, 0) + (Math.round(t) > 1 ? " tours" : " tour")) + (S ? " : " + appris : "") + ".";
  }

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
    // les domaines de la spécialité de celui qui pense : un halo qui reste
    mq.halosSpe = []; mq.haloSavoir = null;
    if (mq.qui) for (const d of mq.qui.specialite.concat(m.savoir ? [m.savoir.domaine] : [])) {
      const c = m.centres[d], hl = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.MeshBasicMaterial({ color: T["ink"].clone(), transparent: true, opacity: 0.16, depthWrite: false }));
      hl.position.set(c[0], c[1], c[2]); hl.scale.setScalar(3.9); hl.renderOrder = -2;
      world.add(hl); mq.halosSpe.push(hl);
      if (m.savoir && d === m.savoir.domaine) { hl.visible = false; mq.haloSavoir = hl; }      // il n'apparaît qu'avec la première notion apprise
    }
    // Les noms sur la sphère : les familles, les domaines, et les notions de ce qu'on regarde (une pensée, une notion et ses
    // voisines). Un nom ne se montre que du côté de la sphère tourné vers nous, et s'il ne recouvre pas un nom plus important.
    const devant = (p) => p.dot(camera.position) > 1.04 * p.lengthSq();
    mq.labDom = []; mq.labFam = []; mq.labNot = [];
    if (mq.lieux) {
      const parFamille = new Map();
      for (let d = 0; d < m.D; d++) {
        const c = m.centres[d], l = mq.lieux[d];
        const z = m.zone[d];                                            // 2 : un domaine de la spécialité de celui qui pense ; 1 : ses alentours
        // pr : plus il est petit, plus le nom passe avant les autres quand la place manque. Ceux de la spécialité passent avant les familles.
        mq.labDom.push(addLabel({ text: (l.savoir ? "✦ " : z === 2 ? "◆ " : z === 1 ? "◇ " : "") + l.domaine.nom, pos: new THREE.Vector3(c[0], c[1], c[2]), cls: "dom" + (z === 2 ? " spe" : z === 1 ? " alen" : "") + (l.savoir ? " neuf" : ""), pr: z === 2 ? 2 : 4, rayon: 2.2, si: devant, marge: 5 }));
        if (l.savoir) continue;                                         // un domaine appris ne déplace pas le nom de sa famille
        if (!parFamille.has(l.famille)) parFamille.set(l.famille, new THREE.Vector3());
        parFamille.get(l.famille).add(mqTmp.a.set(c[0], c[1] / 0.72, c[2]));        // 0,72 : l'écrasement vertical du monde, comme dans le moteur
      }
      for (const [f, v] of parFamille) { v.normalize().multiplyScalar(m.rayon * 1.13); v.y *= 0.72; mq.labFam.push(addLabel({ text: f.nom, pos: v, cls: "fam", pr: 3, si: devant, marge: 6 })); }
    }
    for (let x = 0; x < 22; x++) { const l = addLabel({ text: "", pos: new THREE.Vector3(), cls: "not", pr: 1, rayon: 0.6 }); l.masque = true; mq.labNot.push(l); }
    // les domaines nés de notions créées : leur nom se pose au milieu de leurs notions, au-dessus de la surface
    mq.labNes = [];
    for (let x = 0; x < 10; x++) { const l = addLabel({ text: "", pos: new THREE.Vector3(), cls: "dom neuf", pr: 4.5, rayon: 0.9, si: devant, marge: 5 }); l.masque = true; l.ne = null; mq.labNes.push(l); }
    mq.traits = [];
    CAMS.maquette.r = clamp(3.25 * Math.sqrt(m.DP) * 2.9, 20, 165);
    // La vue de départ fait face à la spécialité de celui qui pense : sinon, une fois sur deux, elle est de l'autre côté de la
    // sphère, et changer de profil ne change rien à ce que l'on voit. Pour un généraliste, la vue d'ensemble habituelle.
    let theta = 0.3, phi = 1.2;
    if (mq.qui) {
      const v = new THREE.Vector3();
      for (const d of mq.qui.specialite) v.add(mqTmp.a.set(m.centres[d][0], m.centres[d][1], m.centres[d][2]));
      if (v.lengthSq() > 1e-6) { v.normalize(); theta = Math.atan2(v.x, v.z); phi = clamp(Math.acos(clamp(v.y, -1, 1)), 0.45, 2.6); }
    }
    CAMS.maquette.theta = theta; CAMS.maquette.phi = phi;
  }
  function styleMaquette() {
    if (!mq.sys || !G.ready || !mq.gE) return;
    const s = mq.sys, m = mq.monde, n = s.n, N = s.N, V = mq.vecs, tm = mqTmp, bg = T.bg;
    mqPlacer();
    const selN = st.sel && st.sel.t === "notion" ? +st.sel.id : -1, selK = st.sel && st.sel.t === "voie-mq" ? +st.sel.id : -1, selD = st.sel && st.sel.t === "domaine" ? +st.sel.id : -1;
    const selNe = selD >= MQ_NES ? neDe(selD - MQ_NES) : null;         // un domaine né de notions créées : ses notions sont des idées
    const duDomaine = (i) => selD >= 0 && (selNe ? selNe.membres.includes(i) : i < n && m.dom[i] === selD);
    // un besoin sélectionné : on montre la toile de la pensée, et le chemin que le système prendrait maintenant pour chacune de ses articulations
    const besoin = st.sel && st.sel.t === "tache" ? besoinDe(st.sel.id) : null;
    let surChemin = null, bouts = null;
    if (besoin) {
      surChemin = new Set(); bouts = new Set(besoin.notions);
      for (const l of besoin.liens) for (const e of MQ.chemin(s, l[0], l[1], -1, false).liens) surChemin.add(e);
    }
    // à l'arrêt, sans rien de sélectionné : la dernière pensée reste allumée, avec les routes qu'elle a prises
    const pensee = !besoin && selN < 0 && selK < 0 && selD < 0 && !mq.joue && mq.derniere ? mq.derniere.sortie : null;
    if (pensee) {
      surChemin = new Set(); bouts = new Set(pensee.notions);
      for (const tr of pensee.trajets) for (let x = 0; x + 1 < tr.noeuds.length; x++) { const e = MQ.connue(s, tr.noeuds[x], tr.noeuds[x + 1]); if (e !== undefined) surChemin.add(e); }
    }
    const focus = selN >= 0 || selK >= 0 || selD >= 0 || !!besoin || !!pensee, fond = pensee ? 0.6 : 0.3;      // ce qui n'est pas concerné s'estompe, moins fort quand on ne fait que regarder la dernière pensée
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
      const touche = surC || k === selK || s.la[e] === selN || s.lb[e] === selN || duDomaine(s.la[e]) || duDomaine(s.lb[e]);
      // une voie étroite s'estompe dans le fond ; le reste aussi quand on regarde un élément précis
      let force = base === T["ink-3"] ? 0.3 + Math.min(4, w) * 0.16 : 0.62 + Math.min(4, w) * 0.095;
      if (focus) force = touche ? 1 : force * fond;
      else force *= 1 - 0.55 * Math.min(1, V[s.la[e]].distanceTo(V[s.lb[e]]) / loin);
      tm.c.copy(bg).lerp(base, clamp(force, 0, 1));
      poser(e, w, tm.c, touche && focus);
    }
    if (surChemin) for (const e of surChemin) if (s.w[e] <= 0) poser(e, 0.3, T.ink, true);      // une liaison sans route, qu'il faudrait improviser
    // un lien de base dont la route a été fermée (quand on le permet) reste connu : on le montre d'un trait fin et pâle
    for (const q of m.relations) {
      if (!q.base) continue;
      const e = MQ.connue(s, q.i, q.j);
      if (e === undefined || s.w[e] > 0 || s.reste[e] > 0 || (surChemin && surChemin.has(e))) continue;
      const touche = duDomaine(q.i) || duDomaine(q.j) || q.i === selN || q.j === selN;
      tm.c.copy(bg).lerp(T["ink-3"], touche ? 0.9 : focus ? 0.12 : 0.28);
      poser(e, 0.12, tm.c, false);
    }
    mq.gE.count = c;
    mq.gE.instanceMatrix.needsUpdate = true;
    if (mq.gE.instanceColor) mq.gE.instanceColor.needsUpdate = true;
    // les notions : celles du foyer ressortent, les carrefours sont plus gros
    const foyer = m.foyer;
    ringSel.visible = false;
    for (let i = 0; i < n; i++) {
      if (!m.tenue[i]) { tm.s.set(0, 0, 0); tm.q.identity(); tm.m.compose(V[i], tm.q, tm.s); mq.gN.setMatrixAt(i, tm.m); continue; }      // une notion du métier pas encore apprise : elle n'existe pas encore
      const sel = i === selN, bout = !!bouts && bouts.has(i), auFoyer = m.dom[i] === foyer;
      const charge = s.o.carrefours ? MQ.chargeDe(s, i) / s.o.capTraitement : 0;          // sa charge, en part de sa capacité de traitement
      const r = tailleNotion(i) * (1 + 0.7 * Math.min(1.6, charge)) * (sel ? 1.5 : bout ? 1.7 : 1);          // plus une notion est centrale, plus son point est gros
      tm.s.set(r, r, r); tm.q.identity();
      tm.m.compose(V[i], tm.q, tm.s);
      mq.gN.setMatrixAt(i, tm.m);
      tm.c.copy(bg).lerp(bout ? T.b : T.ink, bout || sel || duDomaine(i) ? 1 : focus ? fond : charge > 1 || auFoyer ? 0.95 : 0.42 + 0.5 * Math.sqrt(m.cen[i] * (m.p.centralite > 0 ? 1 : 0.07)));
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
      tm.c.copy(bg).lerp(T.c, sel ? 1 : focus && !pensee ? (voies ? 0.4 : 0.15) : voies ? 1 : 0.4);
      mq.gN.setColorAt(z, tm.c);
      if (sel) { ringSel.visible = true; ringSel.position.copy(V[z]); ringSel.scale.setScalar(r * 1.25); }
    }
    mq.gN.instanceMatrix.needsUpdate = true;
    if (mq.gN.instanceColor) mq.gN.instanceColor.needsUpdate = true;
    const cf = m.centres[foyer];
    mq.halo.position.set(cf[0], cf[1], cf[2]); mq.halo.scale.setScalar(3.1);
    mq.halo.visible = !focus || !!pensee;
    mq.labFoyer.pos.set(cf[0], cf[1] + 3.6, cf[2]);
    // le nom du foyer remplace celui du domaine : il garde la marque de la spécialité ou de ses alentours
    setLabelText(mq.labFoyer, "Foyer · " + (m.zone[foyer] === 2 ? "◆ " : m.zone[foyer] === 1 ? "◇ " : "") + nomDomaine(foyer));
    // Les noms des notions qu'on regarde : celles de la pensée montrée, puis ce qu'elle traverse (les idées d'abord) ; ou la
    // notion choisie et ses voisines, les routes les plus larges d'abord ; ou les deux bouts de la voie choisie. En marche,
    // seulement à vitesse lente : au-delà, les pensées passent trop vite pour qu'on lise.
    const aNommer = [], vus = new Set(), nommer = (i) => { if (i >= 0 && !vus.has(i) && (i < n ? m.tenue[i] === 1 : s.cree.has(i))) { vus.add(i); aNommer.push(i); } };
    const courante = !focus && mq.joue && MQ_VITESSES[mq.vitesse].n <= 2 && mq.derniere ? mq.derniere.sortie : null;
    // dans une pensée, la notion la plus articulée d'abord : c'est elle qu'il faut pouvoir lire si la place manque
    const parDegre = (notions, paires) => { const deg = new Map(); for (const q of paires) for (const x of q) deg.set(x, (deg.get(x) || 0) + 1); return notions.slice().sort((a, b) => (deg.get(b) || 0) - (deg.get(a) || 0)); };
    if (besoin) { parDegre(besoin.notions, besoin.liens).forEach(nommer); for (const pass of [true, false]) for (const e of surChemin) for (const x of [s.la[e], s.lb[e]]) if (estIdee(x) === pass) nommer(x); }
    else if (pensee || courante) { const p = pensee || courante; parDegre(p.notions, p.trajets.map((tr) => [tr.a, tr.b])).forEach(nommer); for (const pass of [true, false]) for (const tr of p.trajets) for (const x of tr.noeuds) if (estIdee(x) === pass) nommer(x); }
    else if (selN >= 0) { nommer(selN); for (const e of s.adj[selN].filter((e) => s.w[e] > 0 || s.reste[e] > 0).sort((x, y) => s.w[y] - s.w[x])) nommer(s.la[e] === selN ? s.lb[e] : s.la[e]); }
    else if (selK >= 0) { nommer(Math.floor(selK / N)); nommer(selK % N); }
    else if (selNe) { selNe.membres.forEach(nommer); for (const z of selNe.membres) { const f = s.cree.get(z); if (f) { nommer(f.i); nommer(f.j); } } }      // ses notions, puis celles dont elles sont nées
    else if (selD >= 0 && selD < m.D) {
      for (let x = 0; x < m.P; x++) nommer(m.deRang[selD * m.P + x]);
      for (const q of m.relations) if (q.base && (q.a === selD || q.b === selD)) nommer(m.dom[q.i] === selD ? q.j : q.i);
      if (m.savoir && selD === m.savoir.domaine) for (let x = 0; x < m.savoir.apprises; x++) for (const a of m.savoir.appuis[x]) nommer(a);      // un savoir : les appuis de ses notions
    }
    mq.labNot.forEach((l, x) => {
      const i = aNommer[x];
      if (i == null) { l.masque = true; return; }
      l.masque = false; l.pos.copy(V[i]); l.rayon = estIdee(i) ? 0.55 : tailleNotion(i) * 1.7; l.pr = 1 + 0.01 * x;      // si la place manque, les premières notions d'abord
      setLabelText(l, nomCourt(i));
    });
    // quand on regarde quelque chose de précis, les noms des autres domaines et ceux des familles s'effacent un peu ;
    // le domaine du foyer est déjà nommé par l'étiquette du foyer
    const domsVus = new Set();
    for (const i of aNommer) if (i < n) domsVus.add(m.dom[i]);
    // le nom d'un domaine s'estompe quand on regarde autre chose ; pas ceux de la spécialité, qui disent qui pense
    mq.labDom.forEach((l, d) => { l.attenue = aNommer.length > 0 && !courante && !domsVus.has(d) && m.zone[d] !== 2; l.masque = (d === foyer && mq.halo.visible) || (!!m.savoir && d === m.savoir.domaine && !m.savoir.apprises); });      // un savoir n'a pas de nom tant que rien n'en est appris
    for (const l of mq.labFam) l.attenue = aNommer.length > 0;
    if (mq.haloSavoir) mq.haloSavoir.visible = m.savoir.apprises > 0;
    // les domaines nés de notions créées : un nom au milieu de leurs notions
    const nes = MQ.domainesNes(s);
    mq.labNes.forEach((l, x) => {
      const G = nes[x];
      if (!G) { l.masque = true; l.ne = null; return; }
      tm.a.set(0, 0, 0);
      for (const z of G.membres) tm.a.add(V[z]);
      l.pos.copy(tm.a.multiplyScalar(1 / G.membres.length)); l.pos.y += 1.2;
      l.masque = false; l.ne = G.cle; l.attenue = aNommer.length > 0 && !courante && selD !== MQ_NES + G.cle;
      l.pr = selD === MQ_NES + G.cle ? 0.5 : 4.5;                       // le domaine qu'on regarde passe devant les autres noms
      setLabelText(l, "✦ " + nomDomaineNe(G));
    });
  }
  /* Ce qui circule : une pensée (ses notions s'allument en bleu, des billes claires parcourent toutes ses articulations
     à la fois), une marche libre (traîne orange), un essai (bille orange), une idée qui naît (les notions dont elle tient
     quelque chose convergent vers elle). */
  function mqTrait(noeuds, o) {
    const pts = noeuds.map((i) => mq.vecs[i]), cum = [0];
    for (let x = 1; x < pts.length; x++) cum.push(cum[x - 1] + pts[x].distanceTo(pts[x - 1]));
    if (cum[cum.length - 1] <= 0) return;
    mq.traits.push({ pts, cum, t0: clock, dur: o.dur, color: o.color, radius: o.radius, nb: o.nb || 3, ecart: o.ecart || 0.07 });
    if (mq.traits.length > 220) mq.traits.shift();
  }
  /* Une notion qui s'allume sur place, puis s'éteint. */
  function mqPoint(i, o) {
    mq.traits.push({ pts: [mq.vecs[i]], cum: [0], t0: clock, dur: o.dur, color: o.color, radius: o.radius, nb: 1, ecart: 0, fixe: true });
    if (mq.traits.length > 220) mq.traits.shift();
  }
  function mqTraits(sortie) {
    const s = mq.sys, vivant = (l) => l.every((i) => i < s.n || s.cree.has(i)), lent = MQ_VITESSES[mq.vitesse].n <= 2 || !mq.joue;
    mqPlacer();
    // la pensée entière : toutes ses notions, et toutes ses articulations en même temps
    const T0 = sortie.trajets || [], nb = T0.length > 12 ? 2 : 3;
    for (const i of sortie.notions) mqPoint(i, { dur: lent ? 1.6 : 0.7, color: T.b, radius: 0.46 });
    for (const tr of T0) if (tr.noeuds.length > 1 && vivant(tr.noeuds)) mqTrait(tr.noeuds, { dur: (lent ? 1.0 : 0.45) + 0.07 * tr.noeuds.length, color: T.ink, radius: sortie.focal ? 0.25 : 0.21, nb });
    if (sortie.marche && sortie.marche.length > 1 && vivant(sortie.marche)) mqTrait(sortie.marche, { dur: 0.9 + 0.3 * sortie.marche.length, color: T.c, radius: 0.17, nb: 6, ecart: 0.05 });
    if (sortie.essai && vivant(sortie.essai)) mqTrait(sortie.essai, { dur: 0.8, color: T.c, radius: sortie.trouvee ? 0.42 : 0.24, nb: 1 });
    if (sortie.idee >= 0 && s.cree.has(sortie.idee)) for (const p of s.cree.get(sortie.idee).sources) if (p < s.n || s.cree.has(p)) mqTrait([p, sortie.idee], { dur: 1.1, color: T.c, radius: 0.34, nb: 2, ecart: 0.12 });
    // une notion du métier vient d'être apprise : elle s'allume, et ses deux appuis viennent à elle
    if (sortie.apprises) for (const z of sortie.apprises) { mqPoint(z, { dur: 2.4, color: T.a, radius: 0.62 }); for (const a of appuisDe(z)) mqTrait([a, z], { dur: 1.5, color: T.a, radius: 0.3, nb: 3, ecart: 0.12 }); }
  }
  function mqParticules(i, max) {
    for (let x = mq.traits.length - 1; x >= 0; x--) {
      const p = mq.traits[x], f0 = (clock - p.t0) / p.dur;
      if (f0 >= 1 + p.nb * p.ecart) { mq.traits.splice(x, 1); continue; }
      if (!st.anim) continue;
      if (p.fixe) {                                                   // une notion allumée : elle grossit d'un coup, puis s'éteint peu à peu
        if (i >= max || f0 < 0) continue;
        tmpP.v.copy(p.pts[0]);
        tmpP.s.setScalar(p.radius * (f0 < 0.15 ? 0.6 + (0.4 * f0) / 0.15 : 1 - 0.55 * ((f0 - 0.15) / 0.85)));
        tmpP.m.compose(tmpP.v, tmpP.q, tmpP.s);
        pMesh.setMatrixAt(i, tmpP.m);
        pMesh.setColorAt(i, p.color);
        i++;
        continue;
      }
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
      if (i >= n ? !s.cree.has(i) : !mq.monde.tenue[i]) continue;      // une place libre, ou une notion du métier pas encore apprise
      const p = toScreen(V[i]); ecran[i] = p;
      if (p.z < -1 || p.z > 1) continue;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) { bd = d; best = i; }
    }
    // le nom d'un domaine passe avant les points qu'il recouvre : la sphère est transparente, il y a presque toujours un point dessous
    for (let d = 0; d < mq.labDom.length; d++) { const l = mq.labDom[d]; if (l.rect && l.cls !== "off" && x >= l.rect.x - 2 && x <= l.rect.x + l.rect.w + 2 && y >= l.rect.y - 1 && y <= l.rect.y + l.rect.h + 1) return { node: { kind: "domaine", id: String(d) } }; }
    for (const l of mq.labNes) if (l.ne != null && l.rect && l.cls !== "off" && x >= l.rect.x - 2 && x <= l.rect.x + l.rect.w + 2 && y >= l.rect.y - 1 && y <= l.rect.y + l.rect.h + 1) return { node: { kind: "domaine", id: String(MQ_NES + l.ne) } };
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
    const s = mq.sys, N = s.N, m = mq.monde;
    if (sel.t === "notion") {
      const i = +sel.id;
      if (estIdee(i)) { const f = ideeDe(i); return [nomNotion(i), f ? "Notion créée " + MQ_FORMES[f.forme] + ", du rapprochement de " + origineIdee(f) : "Notion créée, oubliée depuis"]; }
      if (estApprise(i)) return [nomNotion(i), nomDomaine(m.dom[i]) + " · notion apprise, appuyée sur " + appuisDe(i).map(cite).join(" et ")];
      return [nomNotion(i), nomDomaine(m.dom[i]) + (m.p.centralite > 0 ? " · " + direRang(i) : "")];
    }
    if (sel.t === "domaine") {
      const d = +sel.id;
      if (d >= MQ_NES) { const G = neDe(d - MQ_NES); return G ? [nomDomaineNe(G), "Domaine nouveau, né de " + G.membres.length + " notions créées entre " + nomDomaine(G.a) + " et " + nomDomaine(G.b) + " · cliquez pour ouvrir sa fiche"] : ["Domaine défait", "Il ne lui restait qu’une notion"]; }
      if (m.savoir && d === m.savoir.domaine) return [nomDomaine(d), "Domaine nouveau : le savoir de sa spécialité · " + m.savoir.apprises + " notions apprises sur " + m.savoir.total + " · cliquez pour ouvrir sa fiche"];
      const nb = m.relations.filter((q) => q.base && (q.a === d || q.b === d)).length;
      return [nomDomaine(d), (nomFamille(d) ? nomFamille(d) + " · " : "") + m.P + " notions autour de " + cite(m.deRang[d * m.P]) + " · " + nb + " liens de base · cliquez pour ouvrir sa fiche"];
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
    // la jauge d'ébullition : son niveau, la zone visée, et le niveau visé lui-même
    const ebFill = h("span", { class: "fill" }), ebZone = h("span", { class: "zone" }), ebMark = h("span", { class: "mark" }), ebVal = h("span", { class: "val" });
    const eb = h("div", { class: "gauge eb", role: "meter", "aria-label": "Jauge d’ébullition intellectuelle", "aria-valuemin": 0, "aria-valuemax": 100, title: "Jauge d’ébullition : l’activité qui cherche et qui invente, de 0 à 100. La zone grise est celle que la pondération vise." }, h("span", { class: "label", text: "Ébullition" }), h("span", { class: "track" }, ebZone, ebFill, ebMark), ebVal);
    elTools.append(
      h("div", { class: "stepper mq" },
        h("button", { class: "btn small primary", type: "button", id: "mq-jouer", onclick: () => (mq.formation ? mqFormerFin() : mqJouer(!mq.joue)) }, mq.formation ? "❚❚ Arrêter là" : mq.joue ? "❚❚ Pause" : "▶ Lancer"),
        h("button", { class: "btn small", type: "button", title: "Avancer d’un pas", disabled: mq.joue || !!mq.formation, onclick: () => { mqPas(true); styleMaquette(); mqLive(true); request(); } }, "Un pas"),
        h("button", { class: "btn small", type: "button", title: "Avancer d’un tour entier", disabled: mq.joue || !!mq.formation, onclick: () => { const nb = Math.round(mq.monde.tour); for (let i = 0; i < nb; i++) mqPas(i > nb - 12); styleMaquette(); mqLive(true); request(); } }, "Un tour"),
        h("label", { class: "field", for: "mq-vitesse" }, h("span", { class: "label", text: "Vitesse" }), vit),
        h("button", { class: "btn small", type: "button", title: "Tirer un autre monde au hasard et repartir de zéro", onclick: () => { mqInit(true); mq.refs = null; st.sel = null; buildScene(); refresh(); } }, "Nouveau monde"),
        etape),
      h("span", { class: "spacer" }), eb, g);
    mq.outils = { etape, val, eb, ebFill, ebZone, ebMark, ebVal };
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
      o.etape.textContent = typo(mq.formation ? "en accéléré : tour " + fr(enTours(m.t), 0) + " sur " + mq.formation.tours : "tour " + fr(enTours(m.t), 1) + " · pas " + milliers(m.t));
      o.val.textContent = typo(milliers(s.largeurTotale) + " sur " + milliers(MQ.plafondDe(s)) + " · " + milliers(s.routes.length) + " routes · " + s.reliees.length + (s.reliees.length > 1 ? " idées" : " idée") + (m.savoir ? " · " + m.savoir.apprises + (m.savoir.apprises > 1 ? " notions apprises" : " notion apprise") : ""));
      const E = s.ebullition, niv = mq.o.niveauEbullition, tol = mq.o.toleranceEbullition;
      o.ebFill.style.width = clamp(E, 0, 100).toFixed(1) + "%";
      o.ebZone.style.left = clamp(niv - tol, 0, 100) + "%"; o.ebZone.style.width = (clamp(niv + tol, 0, 100) - clamp(niv - tol, 0, 100)) + "%";
      o.ebMark.style.left = "calc(" + clamp(niv, 0, 100) + "% - 1px)";
      o.ebZone.hidden = o.ebMark.hidden = !mq.o.ponderation;
      o.ebVal.textContent = typo(fr(E, 0) + " sur 100");
      o.eb.setAttribute("aria-valuenow", Math.round(E));
    }
    if (!r || !r.racine.isConnected) return;
    r.jouer.textContent = mq.formation ? "❚❚ Arrêter là" : mq.joue ? "❚❚ Mettre en pause" : "▶ Lancer la simulation";
    if (r.regard) r.regard.textContent = typo(mqEtat());
    if (mq.formation && !force) return;                 // en accéléré, le reste du panneau attend la fin
    const a = mq.fenA.length ? mq.somA / mq.fenA.length : NaN, b = mq.fenB.length ? mq.somB / mq.fenB.length : NaN;
    r.a.textContent = fr(a); r.b.textContent = fr(b);
    r.e.textContent = Number.isFinite(a) && b > 0 ? (a <= b ? "−" : "+") + fr(Math.abs((100 * (a - b)) / b), 0) + " %" : "—";
    const A = MQ.bilan(s), B = MQ.bilan(mq.temoin), cl = MQ.classes(s), st2 = s.stats, T0 = m.tour;
    if (r.qui) r.qui.replaceChildren(...mqQui(A));
    mqNouveaux();
    mqDepense(A, B);
    const ligne = (nom, val) => [h("span", null, nom), h("span", { raw: val })];
    const cr = st2.creations, ga = st2.gardees, nees = cr.divagation + cr.exploration + cr.tatonnement, juste = mq.o.entretien === "juste";
    r.compteurs.replaceChildren(
      ...ligne("Pensées traitées", milliers(st2.etapes)), ...ligne("Notions réunies", milliers(st2.notionsReunies) + (st2.etapes ? " · " + fr(A.notionsParDemande, 1) + " par pensée, de " + fr(A.domainesParDemande, 1) + " domaines" : "")),
      ...ligne("Articulations faites", milliers(st2.trajets) + (st2.etapes ? " · " + fr(A.trajetsParDemande, 1) + " par pensée" : "")),
      ...ligne("dont entre deux domaines", st2.trajets ? fr(100 * A.partCroisees, 0) + " % · effort " + fr(A.coutCroisee, 2) + " chacune, contre " + fr(A.coutInterne, 2) + " dans un domaine" : "—"),
      ...ligne("Notions de passage", st2.etapes ? fr(A.passagesParDemande, 1) + " par pensée · " + fr(A.voiesParArticulation, 2) + " routes par articulation" : "—"),
      ...ligne("Notion la plus articulée d’une pensée", st2.etapes ? "tient à " + fr(A.pivotParDemande, 1) + " autres en moyenne · " + fr(100 * A.partPivot, 0) + " % des articulations passent par elle" : "—"),
      ...ligne("La notion la plus centrale d’un domaine", st2.trajets ? "figure dans " + fr(100 * A.partRang1, 0) + " % des articulations" : "—"),
      ...ligne("Routes gardées selon la centralité", "la plus centrale " + fr(A.routesRang1, 1) + " (jusqu’à " + A.routesMaxRang1 + ") · rang 2 ou 3 : " + fr(A.routesRang23, 1) + " · les autres : " + fr(A.routesAutres, 1)),
      ...ligne("dont pensées du foyer", st2.etapes ? pcent(st2.focal[1] / st2.etapes) : "—"),
      ...ligne("Marches libres", milliers(st2.marches)),
      ...ligne("Essais : tâtonnement", milliers(st2.essais.tatonnement + st2.essais.indice) + " · " + (st2.trouvees.tatonnement + st2.trouvees.indice) + " trouvées"),
      ...ligne("Essais : au hasard", milliers(st2.essais.exploration) + " · " + st2.trouvees.exploration + " trouvées"),
      ...ligne("Essais : en divaguant", milliers(st2.essais.divagation) + " · " + st2.trouvees.divagation + " trouvées"),
      ...ligne("Idées nées", milliers(nees) + " · " + cr.divagation + " en divaguant, " + cr.exploration + " en explorant" + (cr.tatonnement ? ", " + cr.tatonnement + " en tâtonnant" : "")),
      ...ligne("dont ont reçu une route", String(ga.divagation + ga.exploration + ga.tatonnement)),
      ...ligne("Idées en mémoire", cl.idees + " · " + cl.ideesReliees + (cl.ideesReliees > 1 ? " reliées" : " reliée") + ", " + st2.effaces + " oubliées"),
      ...ligne("Domaines nouveaux, nés de notions créées", cl.domaines + " en ce moment · " + st2.domainesNes + (st2.domainesNes > 1 ? " formés" : " formé") + " et " + st2.domainesDissous + (st2.domainesDissous > 1 ? " défaits" : " défait") + " depuis le début"),
      ...ligne("Besoins nés de ces domaines", s.propres.length + " en vie · " + st2.propresNes + (st2.propresNes > 1 ? " nés" : " né") + " depuis le début · lui seul les a"),
      ...ligne("Pensées nées d’un domaine nouveau", st2.parPropre[2] ? fr((100 * st2.parPropre[2]) / st2.etapes, 1) + " % de ses pensées depuis le début · une articulation y coûte " + fr(st2.parPropre[0] / Math.max(1, st2.parPropre[1]), 2) + ", contre " + fr(A.coutMonde, 2) + " pour une pensée du monde" : "aucune pour l’instant"),
      ...(m.savoir ? ligne("Notions apprises de son savoir", m.savoir.apprises + " sur " + m.savoir.total + " · " + m.taches.filter((x) => x.savoir != null).length + " besoins en sont nés") : []),
      ...ligne("Notions qui se sont reliées à une idée", milliers(st2.articulations)),
      ...ligne("Routes par idée reliée", A.traveesParIdee ? fr(A.traveesParIdee, 1) + " en moyenne · " + A.traveesMax + " au plus · " + fr(100 * A.ideesATrois, 0) + " % en ont trois ou plus" : "—"),
      ...ligne("Domaines touchés par une idée reliée", porteeIdees()),
      ...ligne("Pensées passées par une idée", st2.etapes ? fr((100 * st2.parIdee) / st2.etapes, 1) + " %" : "—"),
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
      ...ligne("Jauge d’ébullition", fr(s.ebullition, 0) + " sur 100 en ce moment · " + fr(A.ebullition, 0) + " en moyenne depuis le début"),
      ...ligne("Pondération de la part libre", mq.o.ponderation ? "× " + fr(s.temp, 2) + " en ce moment · × " + fr(A.temperance, 2) + " en moyenne" : "hors service"),
      ...ligne("Dose de la part libre, en ce moment", mq.o.dosage ? "× " + fr(s.dose, 2) : "fixe"),
      ...ligne("Parts apprises", mq.o.metaapprentissage ? "tâtonner × " + fr(s.mult.tatonnement, 2) + " · explorer × " + fr(s.mult.exploration, 2) + " · divaguer × " + fr(s.mult.divagation, 2) + " · créer × " + fr(s.mult.creation, 2) : "fixes"),
      ...ligne("Ce que donnent ses projections", mq.o.metacognition ? fr(s.calib, 2) + " fois l’attendu · " + st2.calibrations + " vérifiées" : "non vérifié"),
      ...ligne("Paires de domaines où il ne cherche plus de liaison directe", mq.o.metacognition ? String(st2.renoncements) : "—"),
      ...ligne("Fiabilité estimée des indices", pcent(s.pChapeau)), ...ligne("Un tour", milliers(T0) + " pas"));
    mqActivite();
    mqEbullition();
    mqBesoins();
    mqChart();
  }
  /* ---- la jauge d'ébullition, dans le panneau : son niveau, la zone visée, les cinq signes et leur poids, et sa courbe ---- */
  function mqEbullition() {
    const r = mq.refs, s = mq.sys, o = mq.o;
    if (!r || !r.eb) return;
    const E = s.ebullition, niv = o.niveauEbullition, tol = o.toleranceEbullition, bas = clamp(niv - tol, 0, 100), haut = clamp(niv + tol, 0, 100);
    let poids = 0;
    for (const q of MQ_SIGNES) poids += Math.max(0, +o.poidsEbullition[q[0]] || 0);
    const etat = !mq.monde.t ? "La jauge se remplit dès que la simulation tourne."
      : !(poids > 0) ? "Aucun signe ne pèse : la jauge ne lit rien."
      : !o.ponderation ? "La pondération est hors service : le système laisse son ébullition aller."
      : E > haut ? "Au-dessus de la zone visée : la pondération tempère la part libre (× " + fr(s.temp, 2) + ")."
      : E < bas ? "En dessous de la zone visée : la pondération relance la part libre (× " + fr(s.temp, 2) + ")."
      : "Dans la zone visée : la pondération laisse faire" + (Math.abs(s.temp - 1) > 0.02 ? " (elle garde la part libre à × " + fr(s.temp, 2) + ")." : ".");
    const W = 340, H = 64, L = 26, R = 8, d = mq.serie.filter((p) => p.e != null);
    const svg = sv("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img", "aria-label": "La jauge d’ébullition au fil des tours" });
    const Y = (v) => 6 + (1 - v / 100) * (H - 20);
    if (o.ponderation) svg.append(sv("rect", { x: L, y: Y(haut).toFixed(1), width: W - L - R, height: (Y(bas) - Y(haut)).toFixed(1), style: "fill:var(--surface-2)" }));
    for (const v of [0, 50, 100]) { svg.append(sv("path", { d: "M" + L + " " + Y(v).toFixed(1) + " H" + (W - R), style: "stroke:var(--line);stroke-width:1;fill:none" })); const t = sv("text", { x: L - 5, y: (Y(v) + 3.5).toFixed(1), "text-anchor": "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = String(v); svg.append(t); }
    if (d.length > 1) {
      const x0 = d[0].t, x1 = Math.max(x0 + 20, d[d.length - 1].t), X = (t) => L + ((t - x0) / (x1 - x0)) * (W - L - R);
      svg.append(sv("path", { d: d.map((p, i) => (i ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(clamp(p.e, 0, 100)).toFixed(1)).join(" "), style: "stroke:var(--b);stroke-width:2;fill:none;stroke-linejoin:round" }));
      for (const lab of [x0, x1]) { const t = sv("text", { x: X(lab).toFixed(1), y: H - 2, "text-anchor": lab === x0 ? "start" : "end", style: "fill:var(--ink-3);font-size:10px" }); t.textContent = "tour " + Math.round(lab); svg.append(t); }
    }
    r.eb.replaceChildren(
      h("div", { class: "ebu-n" }, h("b", { raw: fr(E, 0) }), h("span", { text: "sur 100" })),
      h("div", { class: "ebu-t", role: "presentation" }, o.ponderation ? h("span", { class: "zone", style: "left:" + bas + "%;width:" + (haut - bas) + "%" }) : null, h("span", { class: "fill", style: "width:" + clamp(E, 0, 100).toFixed(1) + "%" }), o.ponderation ? h("span", { class: "mark", style: "left:calc(" + niv + "% - 1px)" }) : null),
      h("div", { class: "ebu-e" }, h("span", { text: "calme" }), h("span", { text: "bouillonnant" })),
      h("p", { class: "muted", text: etat }),
      h("div", { class: "ebu-s", role: "table", "aria-label": "Les cinq signes de la jauge" },
        h("div", { class: "ebu-r tete", role: "row" }, h("span", { role: "columnheader", text: "Signe" }), h("span", { role: "columnheader", text: "Note" }), h("span", { role: "columnheader", text: "Poids" })),
        MQ_SIGNES.map((q) => { const note = 100 * s.ebS[q[0]], p = Math.max(0, +o.poidsEbullition[q[0]] || 0);
          return h("div", { class: "ebu-r", role: "row", title: q[1] + " : " + q[3](s.ebX[q[0]]) + " en ce moment ; la référence (note de 50) est " + q[3](s.g.refEbullition[q[0]]) + "." },
            h("span", { role: "cell" }, h("b", { text: q[1] }), h("em", { raw: q[3](s.ebX[q[0]]) })),
            h("span", { role: "cell", class: "barre" }, h("i", { style: "width:" + clamp(note, 0, 100).toFixed(0) + "%" }), h("em", { raw: fr(note, 0) })),
            h("span", { role: "cell", raw: poids > 0 ? fr((100 * p) / poids, 0) + " %" : "—" })); })),
      svg);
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
    const o = mq.o, m = mq.m, D0 = MQ.DEFAUTS.monde, apres = () => { mqTemoin(); mqLive(true); };
    const svg = sv("svg", { viewBox: "0 0 340 150", width: "100%", role: "img", "aria-label": "Dépense par pas, votre système et le témoin" });
    svg.addEventListener("pointermove", mqSurvol);
    svg.addEventListener("pointerleave", () => { mq.survol = -1; mqChart(); });
    const refs = { svg, a: h("b"), b: h("b"), e: h("b"), depense: h("div", { class: "dep" }), lecture: h("p", { class: "muted" }), compteurs: h("div", { class: "scores" }), juste: h("div"),
      jouer: h("button", { class: "btn primary", type: "button", onclick: () => (mq.formation ? mqFormerFin() : mqJouer(!mq.joue)) }),
      activite: h("div", { class: "tache-live" }), besoins: h("div"), etat: h("p", { class: "muted" }), eb: h("div", { class: "ebu" }) };
    refs.divagation = curseur("mq-divagation", 0, 0.15, 0.005, o.divagation, pct1, (v) => { o.divagation = v; });
    refs.exploration = curseur("mq-explo", 0, 0.07, 0.001, o.exploration, pct1, (v) => { o.exploration = v; });
    refs.niveau = curseur("mq-niveau", 0, 100, 5, o.niveauEbullition, (v) => v + " sur 100", (v) => { o.niveauEbullition = v; mqLive(true); });
    refs.tolerance = curseur("mq-tolerance", 0, 30, 5, o.toleranceEbullition, (v) => "± " + v, (v) => { o.toleranceEbullition = v; mqLive(true); });
    const poidsDe = (cle) => curseur("mq-poids-" + cle, 0, 1, 0.05, o.poidsEbullition[cle], (v) => fr(v, 2), (v) => { o.poidsEbullition[cle] = v; mqLive(true); });
    refs.tatonnement = curseur("mq-taton", 0, 1, 0.1, o.tatonnement, pcent, (v) => { o.tatonnement = v; });
    refs.creation = curseur("mq-creation", 0, 1, 0.05, o.creation, pcent, (v) => { o.creation = v; });
    refs.prix = curseur("mq-prix", 0, 0.5, 0.01, o.prixLargeur, (v) => fr(v, 2), (v) => { o.prixLargeur = v; refs.juste.replaceChildren(figJuste()); apres(); });
    refs.forfait = curseur("mq-forfait", 0, 0.5, 0.01, o.forfait, (v) => fr(v, 2), (v) => { o.forfait = v; apres(); });
    const enTout = (v) => fr(v, 1) + " par notion · " + milliers(v * nbTenues());
    refs.plafond = curseur("mq-plafond", 1.5, 10, 0.5, o.plafond, enTout, (v) => { o.plafond = v; apres(); });
    const ent = h("select", { id: "mq-entretien", onchange: (e) => { o.entretien = e.target.value; apres(); } }, MQ_ENTRETIENS.map((x) => h("option", { value: x[0] }, x[1])));
    ent.value = o.entretien; refs.ent = ent;
    // « qui » : c'est celui qui pense qui change. La maquette le montre alors comme le réglage « Le montrer » le demande.
    const renaitre = (qui) => { mqInit(false); mq.refs = null; st.sel = null; buildScene(); camTo(CAMS.maquette, true); refresh(); if (qui === true && mq.montrer === "forme") mqFormer(MQ_FORMATION); };
    const choix = (id, liste, valeur, poser) => { const el = h("select", { id, onchange: (e) => { poser(e.target.value); renaitre(); } }, liste.map((x) => h("option", { value: x[0] }, x[1]))); el.value = valeur; return el; };
    const profils = mq.lieux && VOC ? VOC.carte(MQ_TAILLES[mq.taille]).profils : [];
    const qui = h("select", { id: "mq-profil", onchange: (e) => { mq.profil = e.target.value; renaitre(true); } }, [h("option", { value: "" }, "Un généraliste : on lui demande de tout")].concat(profils.map((p) => h("option", { value: p.id }, capitale(p.un) + " : " + p.specialite.map(nomDomaine).join(", ")))));
    qui.value = mq.profil;
    const degre = h("select", { id: "mq-specialisation", onchange: (e) => { mq.specialisation = +e.target.value; renaitre(true); } }, MQ_DEGRES.map((x) => h("option", { value: x[0] }, x[1])));
    degre.value = mq.specialisation; degre.disabled = !mq.qui;
    refs.qui = h("div", { class: "scores" });
    refs.regard = h("p", { class: "regard", text: typo(mqEtat()) });      // ce que l'on regarde en ce moment : qui, et après combien de tours
    const montrer = h("select", { id: "mq-montrer", onchange: (e) => { mq.montrer = e.target.value; renaitre(true); } }, [["forme", "Après " + MQ_FORMATION + " tours : déjà formé"], ["debut", "À ses débuts : au tour 0"]].map((x) => h("option", { value: x[0] }, x[1])));
    montrer.value = mq.montrer;
    const apprend = coche("mq-apprend", "Il apprend en pratiquant", "Cochée : à force de pratiquer sa spécialité, il acquiert des notions que les autres n’ont pas, une à une. Chacune tient à deux notions qu’il a déjà, et fait naître des besoins qu’il est seul à avoir. Décochée : ses notions sont celles de tout le monde, seuls ses besoins diffèrent. Changer tire un monde neuf.", mq.apprend, (v) => { mq.apprend = v; renaitre(true); });
    apprend.querySelector("input").disabled = !mq.qui || !mq.qui.savoir;
    refs.nouveaux = h("div");
    const taille = h("select", { id: "mq-taille", onchange: (e) => { mq.taille = +e.target.value; renaitre(); } }, MQ_TAILLES.map((f, i) => h("option", { value: i }, milliers(f * 96) + " notions · " + f * 8 + " domaines · " + f + " familles")));
    taille.value = mq.taille;
    const ponts = choix("mq-ponts", MQ_PONTS, m.ponts, (v) => { m.ponts = v; });
    const echange = choix("mq-echange", MQ_ECHANGES, m.echange, (v) => { m.echange = +v; });
    const depart = choix("mq-depart", MQ_DEPARTS, m.depart, (v) => { m.depart = v; });
    const porteeDe = () => { const x = MQ_PORTEES.find((q) => q[2] === m.portee && q[3] === m.lointain); return x ? x[0] : "depart"; };
    const portee = choix("mq-portee", MQ_PORTEES, porteeDe(), (v) => { const x = MQ_PORTEES.find((q) => q[0] === v); m.portee = x[2] == null ? D0.portee : x[2]; m.lointain = x[3] == null ? D0.lointain : x[3]; });
    const charniere = choix("mq-charniere", MQ_CHARNIERES, m.charniere, (v) => { m.charniere = +v; });
    const ampleur = h("select", { id: "mq-ampleur", onchange: (e) => { m.ampleur = +e.target.value; renaitre(); } }, MQ_AMPLEURS.map((x) => h("option", { value: x[0] }, x[1])));
    ampleur.value = m.ampleur;
    const tissage = h("select", { id: "mq-tissage", onchange: (e) => { m.tissage = +e.target.value; renaitre(); } }, MQ_TISSAGES.map((x) => h("option", { value: x[0] }, x[1])));
    tissage.value = m.tissage;
    const centralite = h("select", { id: "mq-centralite", onchange: (e) => { m.centralite = +e.target.value; renaitre(); } }, MQ_CENTRALITES.map((x) => h("option", { value: x[0] }, x[1])));
    centralite.value = m.centralite;
    refs.capT = curseur("mq-capt", 15, 240, 5, o.capTraitement, (v) => v + " passages par tour", (v) => { o.capTraitement = v; apres(); });
    refs.capD = curseur("mq-capd", 12, 60, 1, o.capDistribution, (v) => v + " de largeur", (v) => { o.capDistribution = v; apres(); });
    const vie = h("select", { id: "mq-vie", onchange: (e) => { m.vie = +e.target.value; mq.monde.p.vie = m.vie; } }, [[21, "Brève : 21 tours"], [42, "42 tours"], [84, "84 tours"], [168, "Longue : 168 tours"]].map((x) => h("option", { value: x[0] }, x[1])));
    vie.value = m.vie;
    refs.racine = h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Maquette exécutable"),
      h("h2", { text: "Les règles du réseau, dans un monde vaste" }),
      h("p", { class: "lead", text: "Un millier de notions séparées en domaines, des pensées qui en réunissent plusieurs et les articulent entre elles, des besoins qui naissent et s’éteignent chacun à son rythme, des carrefours qui ne peuvent ni tout traiter ni tout distribuer, et un système qui ne consacre jamais tout à la pensée du moment : une part de son activité tâtonne, explore, divague, forme des notions nouvelles, et se règle elle-même." }),
      h("p", { text: "À chaque pas, une pensée arrive. Ce n’est pas un trait entre deux notions : c’est une toile. Elle réunit " + fr(mq.monde.p.ampleur, 0) + " notions en moyenne, de un à " + mq.monde.p.domainesMax + " domaines, et chacune doit s’articuler avec une ou plusieurs autres. Votre système applique les règles du modèle. Un témoin vit la même histoire sans aucune activité libre : il consacre tout aux pensées demandées. Une différence : quand votre système a formé un domaine nouveau, des besoins y naissent, qu’il est seul à avoir ; à certains pas, il y pense à la place de la pensée que le monde présente. Moins de dépense, c’est mieux." }),
      mq.lieux ? h("p", { text: "Ce monde est bâti sur une carte. Chaque domaine a un nom (" + exempleNoms()[2] + ", " + exempleNoms()[3] + "), chaque notion aussi (« " + exempleNoms()[0] + " », « " + exempleNoms()[1] + " »), et deux domaines sont liés quand leurs notions le supposent : la farine suppose le blé. Ces liens de base sont des routes dès le départ, et le restent : faute d’usage, une telle route rétrécit, mais ne se ferme pas. Chaque domaine est organisé autour de sa notion centrale. D’autres rapprochements sont possibles, que le système devra trouver. Cliquez le nom d’un domaine, sur la sphère, pour voir à quoi il est lié." }) : null,
      mq.qui ? h("p", { text: "Ici, c’est " + mq.qui.un + " qui pense : " + pcent(mq.specialisation) + " de ses besoins tiennent à sa spécialité (" + mq.qui.specialite.map(nomDomaine).join(", ") + "), marquée d’un losange plein sur la sphère, ou à ses alentours, marqués d’un losange vide." + (mq.monde.savoir ? " En pratiquant, il acquiert aussi son savoir : " + mq.monde.savoir.total + " notions que les autres n’ont pas. Elles apparaissent une à une au-dessus de sa spécialité et forment un domaine nouveau, « " + nomDomaine(mq.monde.savoir.domaine) + " », marqué d’une étoile. De chacune naissent des besoins qu’il est seul à avoir." : "") }) : null,
      h("div", { class: "row" }, refs.jouer),
      h("div", { class: "bloc note" }, h("h3", { text: "Qui pense ?" }),
        reglage("mq-profil", "Profil", "Un généraliste a des besoins dans tous les domaines. Un spécialiste revient sans cesse à deux ou trois domaines, et à ceux que la carte leur relie. Changer tire un monde neuf, et tourne la sphère vers sa spécialité.", qui),
        reglage("mq-specialisation", "Spécialisation", "La part de ses besoins qui tiennent à sa spécialité. Les autres naissent n’importe où, comme chez un généraliste. Changer tire un monde neuf.", degre),
        apprend,
        reglage("mq-montrer", "Le montrer", "Au tour 0, tout le monde a le même réseau : un boulanger et un physicien ne se distinguent qu’en pratiquant. « Après " + MQ_FORMATION + " tours » : quand vous choisissez qui pense, la maquette avance d’elle-même, en accéléré, puis s’arrête (dix à vingt secondes, selon l’appareil). « À ses débuts » : elle reste au tour 0, pour le regarder apprendre.", montrer),
        refs.regard, mqQuiTexte(), refs.qui,
        h("p", { class: "muted", text: "Une question est une pensée nouvelle, qu’aucun besoin n’a présentée. On relève ce qu’elle coûterait au réseau tel qu’il est, sans qu’il apprenne : les mêmes " + MQ_QUESTIONS + " questions à chaque tour." + (mq.qui ? "" : " Choisissez un profil pour voir ce qu’une spécialité change.") })),
      h("div", { class: "bloc note" }, h("h3", { text: "Notions et domaines nouveaux" }), refs.nouveaux),
      comprendre(refs),
      h("div", { class: "bloc note" }, h("h3", { text: "La pensée en cours" }), refs.activite),
      h("div", { class: "bloc note" }, h("h3", { text: "L’ébullition intellectuelle" }),
        refs.eb,
        coche("mq-ponderation", "Pondération", "Le système tient sa jauge autour d’un niveau visé : au-dessus de la zone, il tempère toute sa part libre ; en dessous, il la relance.", o.ponderation, (v) => { o.ponderation = v; mqLive(true); }, "ebullition"),
        reglage("mq-niveau", "Niveau visé", "De calme à bouillonnant. 50 est le niveau moyen du modèle complet dans le monde de départ.", ...refs.niveau),
        reglage("mq-tolerance", "Tolérance", "La pondération laisse faire tant que la jauge reste dans cette zone autour du niveau visé.", ...refs.tolerance),
        details("Le poids de chaque signe dans la jauge", null, [
          h("p", { class: "muted", text: "La jauge est une moyenne pondérée de cinq signes. Ces poids sont un choix : déplacez-les pour dire ce qui compte le plus dans l’ébullition. Leur somme est ramenée à 100 %." }),
          MQ_SIGNES.map((q) => reglage("mq-poids-" + q[0], q[1], q[2].charAt(0).toUpperCase() + q[2].slice(1) + ".", ...poidsDe(q[0]))),
        ])),
      h("div", { class: "bloc note" }, h("h3", { text: "Dépense par pas" }),
        h("div", { class: "figs" }, h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--b)" }), "Votre système"), refs.a), h("div", null, h("span", { class: "cle" }, h("i", { class: "tr", style: "background:var(--ink-3)" }), "Témoin"), refs.b), h("div", null, h("span", { class: "cle", text: "Écart" }), refs.e)),
        svg, refs.lecture, refs.depense),
      h("div", { class: "bloc note" }, h("h3", { text: "La part libre de votre système" }),
        reglage("mq-divagation", "Divaguer", "Pour chaque articulation d’une pensée, chance de partir en plus pour une marche libre le long des routes, puis de tester un rapprochement.", ...refs.divagation),
        reglage("mq-explo", "Explorer au hasard", "Pour chaque articulation, chance d’essayer en plus une liaison prise au hasard, que personne ne demande.", ...refs.exploration),
        reglage("mq-taton", "Tâtonner", "Chance de chercher mieux quand une articulation qui revient passe par un détour.", ...refs.tatonnement),
        reglage("mq-creation", "Créer", "Chance qu’un rapprochement impossible à faire directement donne naissance à une notion nouvelle.", ...refs.creation),
        h("p", { class: "muted", text: "Ces quatre curseurs fixent les parts de départ. Le dosage, le méta-apprentissage et la pondération de l’ébullition les règlent ensuite : le bloc « Ce qui se passe » montre où le système en est." }),
        coche("mq-creation-taton", "Créer aussi en tâtonnant", "Cochée : à force de buter sur une articulation qui revient, une notion se forme, qui tient ensemble ce que la pensée articulait à cet endroit. Décochée : seules l’exploration et la divagation créent des notions.", o.creationParTatonnement, (v) => { o.creationParTatonnement = v; }),
        coche("mq-articulation", "Articuler une idée dès sa naissance", "Cochée : une idée qui reçoit ses deux premières routes se relie aussitôt, si cela en vaut la peine, aux autres notions dont elle est née. Décochée : elle naît simple pont entre deux notions.", o.articulation, (v) => { o.articulation = v; }),
        coche("mq-besoins-domaines", "Des besoins naissent dans les domaines nouveaux", "Cochée : chaque notion créée qui entre dans un domaine nouveau y fait naître un besoin, que votre système est seul à avoir ; à certains pas, il y pense à la place de la pensée que le monde présente. Décochée : ces domaines ont un nom et une unité commune, mais rien ne les demande.", o.besoinsDomaines, (v) => { o.besoinsDomaines = v; if (v) MQ.besoinsDesDomaines(mq.sys); }),
        coche("mq-compter", "Compter l’activité libre comme une dépense", "Décochée : on admet que cette activité existe de toute façon, et la comparaison avec le témoin ne porte que sur le reste. La courbe repart alors de zéro.", mq.compterLibre, (v) => { mq.compterLibre = v; mq.fenA = []; mq.fenB = []; mq.somA = 0; mq.somB = 0; mq.serie = []; mqLive(true); })),
      h("div", { class: "bloc note" }, h("h3", { text: "L’entretien des routes" }),
        reglage("mq-entretien", "Règle d’entretien", "Comment le système décide de ce qu’il garde.", ent),
        reglage("mq-prix", "Prix de la largeur", "Effort payé par tour pour une unité de largeur.", ...refs.prix),
        reglage("mq-forfait", "Forfait par route", "Effort payé par tour pour chaque route, quelle que soit sa largeur.", ...refs.forfait),
        reglage("mq-plafond", "Plafond", "Largeur totale maximale, quels que soient les prix.", ...refs.plafond),
        coche("mq-base", "Liens de base toujours ouverts", "Ce qui va de soi reste relié : faute d’usage, la route d’un lien de base rétrécit jusqu’à un sentier, mais ne se ferme pas. Décochée : elle se ferme comme une autre, et le lien reste seulement connu.", o.baseOuverte, (v) => { o.baseOuverte = v; apres(); }, "connexions"),
        coche("mq-fermeture", "Fermeture de routes", "Fermer une route quand elle coûte plus que le détour qu’elle évite. Va avec la règle « au juste prix ».", o.fermeture, (v) => { o.fermeture = v; apres(); }, "entretien")),
      h("div", { class: "bloc note" }, h("h3", { text: "Les limites des carrefours" }),
        coche("mq-carrefours", "Carrefours limités", "Une notion ne peut ni traiter un trafic illimité, ni entretenir une largeur illimitée de routes.", o.carrefours, (v) => { o.carrefours = v; apres(); }, "connexions"),
        reglage("mq-capt", "Capacité de traitement", "Passages qu’une notion traite sans peine. Au-delà, elle ralentit tout ce qui passe par elle.", ...refs.capT),
        reglage("mq-capd", "Capacité de distribution", "Largeur totale des routes qu’une même notion peut entretenir.", ...refs.capD)),
      h("div", { class: "bloc note" }, h("h3", { text: "La régulation (couche 3)" }),
        coche("mq-dosage", "Dosage", "La part libre augmente quand les articulations coûtent plus cher que d’habitude, et diminue quand tout va bien.", o.dosage, (v) => { o.dosage = v; }, "dosage"),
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
        reglage("mq-ponts", "Construit au départ", "Les liens de base sont ceux que les notions supposent d’elles-mêmes : la farine et le blé. Au réglage de départ, ce sont tous des routes. Changer tire un monde neuf.", ponts),
        reglage("mq-depart", "Routes d’un domaine", "Au départ, les routes d’un domaine partent de sa notion centrale. Avec « une notion quelconque », le réseau doit se réorganiser. Changer tire un monde neuf.", depart),
        reglage("mq-echange", "Unités échangées", "Deux notions qu’un lien de la carte réunit portent chacune des unités de l’autre : c’est autour d’elles que des liaisons directes sont possibles entre deux domaines. Changer tire un monde neuf.", echange),
        reglage("mq-portee", "Domaines d’une pensée", "Quand une pensée réunit plusieurs domaines : le plus souvent des domaines liés, parfois des domaines à deux pas, rarement n’importe lesquels. Changer tire un monde neuf.", portee),
        reglage("mq-charniere", "Passer par le lien", "Entre deux domaines liés, la pensée s’articule par les deux notions du lien : « farine » et « blé ». Changer tire un monde neuf.", charniere),
        reglage("mq-ampleur", "Notions par pensée", "Le trafic reste le même : des pensées plus amples sont moins nombreuses. Changer tire un monde neuf.", ampleur),
        reglage("mq-tissage", "Articulations en plus", "En plus de celles qui tiennent la pensée d’un seul tenant. Sans elles, la pensée est un arbre ; avec elles, une toile. Changer tire un monde neuf.", tissage),
        reglage("mq-centralite", "Notions centrales", "Dans chaque domaine, quelques notions reviennent dans presque toutes les pensées, et les autres s’articulent autour d’elles. Changer tire un monde neuf.", centralite),
        reglage("mq-focus", "Part du foyer", "Part des pensées qui viennent du domaine le plus actif du moment.", ...curseur("mq-focus", 0, 0.8, 0.05, m.focus, pcent, (v) => { m.focus = v; mq.monde.p.focus = v; })),
        reglage("mq-vie", "Durée de vie d’un besoin", "Entre deux domaines. Plus elle est brève, plus le monde change vite.", vie),
        reglage("mq-nouveaute", "Pensées inédites", "Part des pensées jamais vues, qui ne reviendront pas.", ...curseur("mq-nouveaute", 0, 0.2, 0.01, m.nouveaute, pcent, (v) => { m.nouveaute = v; mq.monde.p.nouveaute = v; })),
        reglage("mq-fiabilite", "Fiabilité des indices", "Part des indices qui annoncent un vrai besoin.", ...curseur("mq-fiabilite", 0.2, 0.95, 0.05, m.fiabilite, pcent, (v) => { m.fiabilite = v; mq.monde.p.fiabilite = v; }))),
      h("div", { class: "bloc note" }, h("h3", { text: "Les besoins de ce monde" }), refs.etat, refs.besoins),
      h("div", { class: "bloc note" }, h("h3", { text: "Ce qui se passe" }), refs.compteurs),
      h("div", { class: "bloc note" }, h("h3", { text: "Retirer un mécanisme à la fois" }), mqComp()),
      REF && REF.mondes && REF.mondes.length && REF.mondes[0].ponts ? h("div", { class: "bloc note" }, h("h3", { text: "Ce que cela rapporte, selon le monde" }), figMondes()) : null,
      REF && REF.architecture && REF.architecture.length ? h("div", { class: "bloc note" }, h("h3", { text: "Ce que changent mes choix d’architecture" }), figArchitecture()) : null,
      REF && REF.profils ? h("div", { class: "bloc note" }, h("h3", { text: "Généraliste ou spécialiste : les mesures" }), figProfils()) : null,
      details("Ce que la maquette simule, et ce qu’elle ne simule pas", null, [
        h("p", null, h("b", { text: "Simulé. " }), "Couche 1 : des notions portées par des unités, qui ne se relient que si elles en partagent ; des routes de largeur variable ; la plasticité ; la consolidation ; l’entretien payé, sous cinq règles et un plafond ; la création de notions nouvelles ; la réserve. Couche 2 : des pensées qui tiennent plusieurs notions ensemble et les articulent en toile, le routage de chaque articulation, trois formes d’activité libre, la projection suivie d’un chantier, l’anticipation. Couche 3 : le dosage, la curiosité, la métacognition, le méta-apprentissage, la métaplasticité, la jauge d’ébullition et sa pondération, et des ressources limitées jusque dans les carrefours. Qui pense : un généraliste ou un spécialiste ; en pratiquant, un spécialiste acquiert des notions que les autres n’ont pas, d’où naissent des besoins qu’il est seul à avoir. Et des domaines nouveaux : le savoir d’une spécialité, ou un domaine né de notions créées."),
        h("p", null, h("b", { text: "Non simulé. " }), "L’arbre des idées et le tri des pistes, l’action et le retour d’expérience, la fusion et le redécoupage des notions. La toile d’une pensée est donnée par le monde : le système ne choisit pas quelles notions articuler, seulement comment. Tenir beaucoup de notions à la fois ne coûte rien en soi : la maquette n’a pas de limite de mémoire de travail. Et surtout elle ne simule pas la découverte de problèmes : ici, une liaison ou une idée ne vaut que par les articulations qu’elle raccourcit. Une notion que le système crée lui-même ne fait naître aucun besoin : seules les notions qu’une spécialité apprend en font naître, parce que c’est le monde qui les demande. Et penser une idée ne dispense pas de parcourir les notions qu’elle réunit. C’est la limite principale : la maquette ne voit d’une idée que le relais."),
        h("p", null, h("b", { text: "La carte. " }), "L’architecture du monde vient d’une carte écrite à la main : quels domaines sont liés, par quelles notions, ce qui va de soi et ce qui n’est qu’un rapprochement possible. Le moteur ne comprend pas le sens des mots. Il reçoit cette carte, et elle décide de ce qui est relié au départ, de ce qui peut l’être, et des pensées qui se présentent. Ces choix sont de moi." + (REF && REF.architecture && REF.architecture.find((x) => x.id === "hasard") ? " Une carte tirée au hasard, avec autant de liens, donne une dépense de " + fr(REF.architecture.find((x) => x.id === "hasard").total, 2) + " par pas, contre " + fr(REF.architecture[0].total, 2) + " avec la carte écrite." : "")),
        h("p", null, h("b", { text: "À garder en tête. " }), "C’est un jouet. La maquette avance par pas, une pensée par pas : ce qui se passe « en même temps » dans un cerveau y devient la succession rapide de pensées entières. Les chiffres dépendent des réglages choisis pour le monde, et les tableaux « selon le monde » et « selon la complexité des pensées » montrent à quel point. Le détail des règles et des mesures est dans MAQUETTE.md ; les versions précédentes sont archivées."),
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
    if (o.divagation != null) poser("divagation", "divagation", o.divagation, pct1);
    if (o.exploration != null) poser("exploration", "exploration", o.exploration, pct1);
    if (o.ponderation != null) { mq.o.ponderation = o.ponderation; const c = document.getElementById("mq-ponderation"); if (c) c.checked = o.ponderation; }
    if (o.niveau != null) poser("niveauEbullition", "niveau", o.niveau, (v) => v + " sur 100");
    if (o.tolerance != null) poser("toleranceEbullition", "tolerance", o.tolerance, (v) => "± " + v);
    if (o.tatonnement != null) poser("tatonnement", "tatonnement", o.tatonnement, pcent);
    if (o.creation != null) poser("creation", "creation", o.creation, pcent);
    if (o.prix != null) { poser("prixLargeur", "prix", o.prix, (v) => fr(v, 2)); if (r) r.juste.replaceChildren(figJuste()); }
    if (o.forfait != null) poser("forfait", "forfait", o.forfait, (v) => fr(v, 2));
    if (o.plafond != null) poser("plafond", "plafond", o.plafond, (v) => fr(v, 1) + " par notion · " + milliers(v * nbTenues()));
    if (o.entretien) { mq.o.entretien = o.entretien; if (r && r.ent) r.ent.value = o.entretien; }
    if (o.carrefours != null) { mq.o.carrefours = o.carrefours; const c = document.getElementById("mq-carrefours"); if (c) c.checked = o.carrefours; }
    if (o.regulation != null) for (const k of MQ_REGULATEURS) mq.o[k] = o.regulation;
    if (o.regulation != null) for (const id of ["mq-dosage", "mq-meta", "mq-curiosite", "mq-metacognition", "mq-metaplasticite", "mq-ponderation"]) { const c = document.getElementById(id); if (c) c.checked = o.regulation; }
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
    const juste = Math.abs(e) <= 2.5 * err ? ", à la limite de ce que ces mesures distinguent" : "";
    return (e > 0 ? "fait dépenser " + fr(e, 1) + " % de plus" : "fait dépenser " + fr(-e, 1) + " % de moins") + " (± " + fr(err, 1) + ")" + juste;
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
  /* Mesuré : ce que rapportent la création et l'activité libre, selon ce qui est construit au départ. */
  function figMondes() {
    const P = REF.protocole, groupes = MQ_PONTS.map((p) => REF.mondes.filter((x) => x.ponts === p[0])).filter((g) => g.length);
    const noms = { arbre: "Au départ : juste de quoi tout relier (monde peu relié)", base: "Au départ : tous les liens de base", tous: "Au départ : les liens de base et les rapprochements (monde très relié)" };
    return h("div", null,
      h("p", { text: "Le même système, placé dans " + REF.mondes.length + " mondes bâtis sur la même carte. Ce qui change : ce qui est déjà construit au départ, et le nombre d’unités que deux notions liées s’échangent (sans échange, aucune liaison directe n’est possible entre deux domaines). Chaque chiffre dit ce que le système dépense en plus (+) ou en moins (−) quand on lui retire un mécanisme : un + veut dire que le mécanisme rapportait." }),
      groupes.map((g) => [h("h4", { class: "figm-t", text: noms[g[0].ponts] }),
        h("div", { class: "figm", role: "table", "aria-label": noms[g[0].ponts] },
          h("div", { class: "figm-r tete", role: "row" }, h("span", { role: "columnheader", text: "Unités échangées" }), h("span", { role: "columnheader", text: "Sans création" }), h("span", { role: "columnheader", text: "Sans activité libre" }), h("span", { role: "columnheader", text: "Par une idée" })),
          g.map((x) => h("div", { class: "figm-r" + (x.ponts === P.ponts && x.echange === P.echange ? " ici" : ""), role: "row", title: "Dépense du modèle complet : " + fr(x.total, 3) + " par pas. Sans création : " + ecartTxt(x.sansCreation) + " ± " + fr(x.sansCreationErr, 1) + ". Sans aucune activité libre : " + ecartTxt(x.sansLibre) + " ± " + fr(x.sansLibreErr, 1) + "." },
            h("span", { role: "cell", raw: x.echange ? String(x.echange) : "aucune" }),
            h("span", { role: "cell", raw: ecartTxt(x.sansCreation) }),
            h("span", { role: "cell", raw: ecartTxt(x.sansLibre) }),
            h("span", { role: "cell", raw: fr(100 * x.parIdee, 1) + " %" }))))]),
      h("p", { class: "muted", text: "Dernière colonne : la part des pensées qui passent par une notion créée, dans le modèle complet. En gras, le monde de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne, " + (P.toursBalayages || P.tours) + " tours. Les erreurs types sont dans les infobulles et dans MAQUETTE.md." }));
  }
  /* Mesuré : mes autres choix d'architecture, un par un. */
  function figArchitecture() {
    const P = REF.protocole, grille = "grid-template-columns:minmax(0,2.1fr) repeat(3,minmax(0,1fr))";
    const courts = { depart: "Monde de départ", quelconque: "Routes d’un domaine : d’une notion quelconque", "sans-charniere": "Pensées qui ne passent pas par le lien", proches: "Pensées entre domaines liés seulement", lointaines: "Pensées plus lointaines", hasard: "Carte tirée au hasard" };
    return [h("p", { text: "La carte et la façon de s’en servir sont des choix. Voici ce que devient la dépense, et ce que rapportent la création et l’activité libre, quand on change un de ces choix à la fois." }),
      h("div", { class: "figr", role: "table", "aria-label": "Dépense selon l’architecture du monde" },
        h("div", { class: "figr-r tete", role: "row", style: grille }, h("span", { role: "columnheader", text: "Monde" }), h("span", { role: "columnheader", text: "Par artic." }), h("span", { role: "columnheader", text: "Sans créer" }), h("span", { role: "columnheader", text: "Sans libre" })),
        REF.architecture.map((x) => h("div", { class: "figr-r" + (x.depart ? " ici" : ""), role: "row", style: grille, title: x.nom + " : dépense " + fr(x.total, 3) + " par pas, soit " + fr(x.parArticulation, 3) + " ± " + fr(x.parArticulationErr, 3) + " par articulation ; une articulation coûte " + fr(x.coutInterne, 2) + " dans un domaine et " + fr(x.coutCroisee, 2) + " entre deux ; la notion la plus centrale d’un domaine garde " + fr(x.routesRang1, 1) + " ± " + fr(x.routesRang1Err, 1) + " routes, une notion ordinaire " + fr(x.routesAutres, 1) + " ± " + fr(x.routesAutresErr, 1) + " ; " + fr(100 * x.parIdee, 1) + " % des pensées passent par une idée ; sans création " + ecartTxt(x.sansCreation) + " ± " + fr(x.sansCreationErr, 1) + " ; sans aucune activité libre " + ecartTxt(x.sansLibre) + " ± " + fr(x.sansLibreErr, 1) },
          h("span", { role: "cell", text: courts[x.id] || x.nom }),
          h("span", { role: "cell", raw: fr(x.parArticulation, 3) }),
          h("span", { role: "cell", raw: ecartTxt(x.sansCreation) }),
          h("span", { role: "cell", raw: ecartTxt(x.sansLibre, 0) })))),
      h("p", { class: "muted", text: "Par artic. : la dépense du modèle complet, rapportée à une articulation (les pensées n’ont pas tout à fait la même taille d’un monde à l’autre). Sans créer, sans libre : ce que le système dépense en plus quand on lui retire la création de notions, ou toute son activité libre. En gras, le monde de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne ; le détail est dans les infobulles et dans MAQUETTE.md." })];
  }
  /* Mesuré : un généraliste et des spécialistes, dans le même monde et au même trafic. Trois tableaux : qui pense ; le degré
     de spécialisation ; ce que rapporte chaque mécanisme. */
  function figProfils() {
    const Q = REF.profils, G = Q.generaliste, M = Q.moyennes.find((x) => x.depart) || Q.moyennes[0], S = M.sans || null;
    const g5 = "grid-template-columns:minmax(0,1.7fr) repeat(4,minmax(0,1fr))", g3 = "grid-template-columns:minmax(0,1.9fr) repeat(2,minmax(0,1fr))";
    const tete = (grille, c) => h("div", { class: "figr-r tete", role: "row", style: grille }, c.map((x) => h("span", { role: "columnheader", text: x })));
    const rang = (grille, nom, vals, ici, titre) => h("div", { class: "figr-r" + (ici ? " ici" : ""), role: "row", style: grille, title: titre || "" }, h("span", { role: "cell", text: nom }), vals.map((v) => h("span", { role: "cell", raw: v })));
    const E = (e) => (e ? ecartTxt(e.ecart, 0) : "—"), pm = (e) => (e ? ecartTxt(e.ecart) + " ± " + fr(e.err, 1) : "—");
    const savoirDe = (l) => (l.sans ? " Son savoir (" + l.savoir + ") : " + fr(l.apprises, 0) + " notions apprises, la première au tour " + fr(l.premiereApprise, 0) + ", la dernière au tour " + fr(l.derniereApprise, 0) + " ; " + pct1(l.partMetier) + " de ses pensées sont nées d’une notion apprise. Sans ce savoir, il dépenserait " + fr(l.sans.parArticulation, 3) + " par articulation : avec, " + pm(l.ecartSavoir) + "." : "");
    const dire = (l) => capitale(l.un) + " (" + l.specialite.join(", ") + ") : dépense " + fr(l.total, 3) + " par pas, soit " + fr(l.parArticulation, 3) + " par articulation, " + pm(l.ecartG) + " par rapport au généraliste. " + pcent(l.partSpecialite) + " de ses pensées restent dans sa spécialité, " + pcent(l.partAlentours) + " vont jusqu’aux alentours, " + pcent(l.partAilleurs) + " ailleurs ; une articulation lui coûte " + fr(l.coutSpecialite, 2) + ", " + fr(l.coutAlentours, 2) + " et " + fr(l.coutAilleurs, 2) + ". " + pcent(l.largeurSpecialite) + " de la largeur de ses routes est dans sa spécialité, où " + pcent(l.pleinsSpecialite) + " des notions ont atteint leur limite. Une question de sa spécialité : " + fr(l.question.apres, 2) + " par articulation, contre " + fr(l.question.generaliste, 2) + " pour le généraliste (" + pm(l.question.ecart) + "). Une question quelconque : " + fr(l.quelconque.apres, 2) + " contre " + fr(l.quelconque.generaliste, 2) + " (" + pm(l.quelconque.ecart) + ")." + savoirDe(l);
    const mec = [["sans-creation", "Sans création de notions"], ["sans-tatonnement", "Sans tâtonnement"], ["sans-divagation", "Sans divagation"], ["sans-exploration", "Sans exploration au hasard"], ["habitudes", "Sans aucune activité libre"], ["sans-projection", "Sans projection ni chantiers"], ["base-fermable", "Si les liens de base peuvent se fermer"]].filter((x) => G.variantes[x[0]] && M.variantes[x[0]]);
    return [
      h("p", { text: "Un généraliste et " + Q.lignes.length + " spécialistes, sur la même carte : mêmes notions au départ, même réseau, et autant de pensées par tour. " + (S ? "Deux choses changent. L’endroit où naissent les besoins : chez un spécialiste, " + pcent(Q.specialisation) + " tiennent à sa spécialité. Et ce que sa spécialité lui apprend : " + Q.parSavoir + " notions que les autres n’ont pas, acquises en pratiquant, dont chacune fait naître " + Q.besoinsParNotion + " besoins." : "Seul change l’endroit où naissent les besoins. Chez un spécialiste, " + pcent(Q.specialisation) + " des besoins tiennent à sa spécialité.") }),
      h("div", { class: "figr", role: "table", "aria-label": "Dépense, et coût d’une question, selon qui pense" },
        tete(g5, ["Qui pense", "Par artic.", "Écart", "Question de sa spécialité", "Question quelconque"]),
        rang(g5, "Un généraliste", [fr(G.parArticulation, 3), "référence", fr(M.question.generaliste, 2), fr(G.quelconque.apres, 2)], true, "Un généraliste : dépense " + fr(G.total, 3) + " par pas. Les questions des " + Q.lignes.length + " spécialités lui coûtent " + fr(M.question.generaliste, 2) + " par articulation en moyenne ; une question quelconque, " + fr(G.quelconque.apres, 2) + "."),
        Q.lignes.map((l) => rang(g5, capitale(l.un), [fr(l.parArticulation, 3), E(l.ecartG), fr(l.question.apres, 2), fr(l.quelconque.apres, 2)], false, dire(l))),
        rang(g5, "Moyenne des " + Q.lignes.length + " spécialistes", [fr(M.parArticulation, 3), E(M.ecartG), fr(M.question.apres, 2), fr(M.quelconque.apres, 2)], true, "Moyenne des spécialistes : " + pm(M.ecartG) + " de dépense par rapport au généraliste ; une question de la spécialité " + pm(M.question.ecart) + " ; une question quelconque " + pm(M.quelconque.ecart) + ".")),
      h("p", { class: "muted", text: "Par artic. : tout ce que le système dépense, rapporté à une articulation. Une question : ce que coûterait une articulation d’une pensée nouvelle après " + Q.tours + " tours, sans que le système apprenne (" + Q.nbQuestions + " questions par jeu) ; elle ne réunit que des notions de la carte, pour qu’un généraliste puisse y répondre. Sur la ligne du généraliste, la question « de sa spécialité » est la moyenne de ce que lui coûtent les questions des " + Q.lignes.length + " spécialités. Au départ, avant toute expérience, une question coûte " + fr(M.question.avant, 2) + " à tout le monde. Le détail de chaque ligne est dans son infobulle." }),
      S ? [h("h4", { class: "figm-t", text: "Ce que son savoir change" }),
        h("div", { class: "figr", role: "table", "aria-label": "Le même spécialiste, sans et avec son savoir" },
          tete(g5, ["Le même spécialiste", "Par artic.", "Écart au généraliste", "Question de sa spécialité", "Question quelconque"]),
          rang(g5, "Sans son savoir", [fr(S.parArticulation, 3), E(S.ecartG), fr(S.question.apres, 2), fr(S.quelconque.apres, 2)], false, "Sans son savoir : ses notions sont celles de tout le monde, seuls ses besoins diffèrent. Dépense " + fr(S.total, 3) + " par pas, " + pm(S.ecartG) + " par rapport au généraliste."),
          rang(g5, "Avec son savoir", [fr(M.parArticulation, 3), E(M.ecartG), fr(M.question.apres, 2), fr(M.quelconque.apres, 2)], true, "Avec son savoir : " + Q.parSavoir + " notions de plus, apprises en pratiquant. Dépense " + fr(M.total, 3) + " par pas, " + pm(M.ecartG) + " par rapport au généraliste.")),
        h("p", { class: "muted", text: "Moyenne des " + Q.lignes.length + " spécialistes. Son savoir " + lire(M.ecartSavoir) + ", par articulation. Il apprend sa première notion au tour " + fr(M.premiereApprise, 0) + " et la dernière au tour " + fr(M.derniereApprise, 0) + ". À la fin, " + fr(M.besoinsMetier, 0) + " de ses " + fr(M.besoinsFin, 0) + " besoins sont nés d’une notion apprise. " + pct1(M.partMetier) + " de ses pensées en viennent ; une de leurs articulations coûte " + fr(M.coutMetier, 2) + ", contre " + fr(M.coutSpecialite, 2) + " pour une pensée de sa spécialité en général. Une notion apprise garde " + fr(M.routesMetier, 1) + " routes, pour " + fr(M.largeurMetier, 1) + " de largeur ; un de ses appuis, né sentier (largeur 1), a " + fr(M.appuisLargeur, 1) + " de largeur en moyenne, pour un maximum de 4." })] : null,
      h("h4", { class: "figm-t", text: "Selon le degré de spécialisation" }),
      h("div", { class: "figr", role: "table", "aria-label": "Dépense, et coût d’une question, selon le degré de spécialisation" },
        tete(g5, ["Besoins qui tiennent à la spécialité", "Par artic.", "Écart", "Question de la spécialité", "Question quelconque"]),
        rang(g5, "Aucun : un généraliste", [fr(G.parArticulation, 3), "référence", fr(M.question.generaliste, 2), fr(G.quelconque.apres, 2)], false),
        Q.moyennes.map((x) => rang(g5, pcent(x.specialisation), [fr(x.parArticulation, 3), E(x.ecartG), fr(x.question.apres, 2), fr(x.quelconque.apres, 2)], x.depart, pcent(x.specialisation) + " : " + pm(x.ecartG) + " de dépense ; " + pcent(x.partSpecialite + x.partAlentours) + " des pensées restent dans la spécialité ou ses alentours ; " + pcent(x.largeurSpecialite) + " de la largeur des routes est dans la spécialité, où " + pcent(x.pleinsSpecialite) + " des notions ont atteint leur limite ; " + fr(x.baseSentiers, 0) + " liens de base sur " + fr(x.baseRoutes, 0) + " ne sont plus que des sentiers" + (x.apprises != null ? " ; " + fr(x.apprises, 1) + " notions apprises sur " + Q.parSavoir + (Number.isFinite(x.derniereApprise) ? ", la dernière au tour " + fr(x.derniereApprise, 0) : "") : "") + "."))),
      h("p", { class: "muted", text: "Moyenne des " + Q.lignes.length + " spécialistes à chaque degré. Plus on se spécialise, plus une question quelconque coûte cher : le système a rétréci ce qui ne lui servait pas." + (S ? " Et plus on pratique, plus vite on apprend : le détail est dans les infobulles." : "") }),
      mec.length ? [h("h4", { class: "figm-t", text: "Ce que rapporte chaque mécanisme" }),
        h("div", { class: "figr", role: "table", "aria-label": "Ce que rapporte chaque mécanisme, pour un généraliste et pour un spécialiste" },
          tete(g3, ["Ce qu’on retire", "Un généraliste", "Un spécialiste"]),
          mec.map((x) => rang(g3, x[1], [ecartTxt(G.variantes[x[0]].ecart), ecartTxt(M.variantes[x[0]].ecart)], false, x[1] + " : " + pm(G.variantes[x[0]]) + " pour le généraliste, " + pm(M.variantes[x[0]]) + " pour les spécialistes (moyenne des " + Q.lignes.length + ")."))),
        h("p", { class: "muted", text: "Ce que le système dépense en plus (+) ou en moins (−) quand on lui retire un mécanisme : un + veut dire que le mécanisme rapportait. " + Q.mondes + " mondes de " + REF.protocole.notions + " notions et " + Q.tours + " tours par ligne ; les erreurs types sont dans les infobulles et dans MAQUETTE.md." })] : null];
  }
  /* L'aide : qui pense. Ce qu'est un profil, d'où viennent sa spécialité et ses alentours, ce qu'est une question. */
  function aideProfil() {
    const m = mq.monde, D = MQ.DEFAUTS.monde, carte = VOC.carte(MQ_TAILLES[mq.taille]), ex = carte.profils.find((p) => p.id === "boulanger") || carte.profils[0];
    const s0 = mq.qui ? mq.specialisation : D.specialisation, sv = ex && ex.savoir ? ex.savoir : null;
    // l'exemple d'une notion apprise et de ses deux appuis, pris dans la carte
    const appui = (a) => (a[0] >= 0 ? carte.domaines[a[0]].notions[a[1] - 1] : sv.notions[a[1] - 1]);
    return [
      h("p", { text: "Jusqu’ici, celui qui pensait était un généraliste : ses besoins naissaient dans les " + m.DP + " domaines, autant dans l’un que dans l’autre. C’est le cas d’une intelligence à qui l’on demande de tout. Mais un boulanger, un bûcheron, un physicien ne pensent pas aux mêmes choses, et n’ont pas les mêmes notions : chacun revient sans cesse à quelques domaines, et y apprend ce que les autres ignorent." }),
      liste("ul", [
        ex ? [h("b", { text: "Une spécialité. " }), "Deux ou trois domaines où les pensées reviennent bien plus qu’ailleurs. Pour " + ex.un + " : " + ex.specialite.map(nomDomaine).join(", ") + ". Ce monde propose " + carte.profils.length + " profils."] : null,
        [h("b", { text: "Ses alentours. " }), "Les domaines qu’un lien de la carte réunit à la spécialité. Ils ne sont pas choisis : ils viennent de la carte. Un domaine lié par un lien de base compte double."],
        [h("b", { text: "Ses besoins. " }), pcent(s0) + " tiennent à sa spécialité : " + pcent(D.partSpecialite) + " d’entre eux naissent dans ses domaines mêmes, les autres dans ses alentours. Le reste naît n’importe où, comme chez un généraliste. Une pensée à plusieurs domaines s’étend ensuite comme toujours : le plus souvent vers un domaine lié."],
        [h("b", { text: "Son foyer et ses pensées inédites. " }), "Ils suivent la même règle : le foyer se pose le plus souvent dans la spécialité."],
        sv ? [h("b", { text: "Son savoir. " }), "Une spécialité apprend des notions que les autres n’ont pas. Pour " + ex.un + " : « " + sv.notions.slice(0, 4).join(" », « ") + " », et " + (sv.notions.length - 4) + " autres. Il y en a " + sv.notions.length + " par profil, écrites dans la carte. Personne ne les a au départ, pas même lui."] : null,
        sv ? [h("b", { text: "Apprendre en pratiquant. " }), "Chaque pensée compte pour la part de ses notions qui tient à la spécialité : une pensée toute de la spécialité vaut un pas de pratique, une pensée d’ailleurs ne vaut rien. Quand il s’en est accumulé l’équivalent de " + nombre(D.apprentissage) + (D.apprentissage >= 2 ? " tours" : " tour") + ", la notion suivante est apprise. Plus il est spécialisé, plus il apprend vite."] : null,
        sv ? [h("b", { text: "Ses appuis. " }), "Une notion apprise repose sur deux notions qu’il a déjà : « " + sv.notions[0] + " », sur « " + sv.appuis[0].map(appui).join(" » et « ") + " ». Les deux liens naissent avec elle, comme des sentiers. Ils s’élargissent à l’usage et, comme les liens de base, ne se ferment pas. Les premières notions apprises servent d’appui aux suivantes."] : null,
        sv ? [h("b", { text: "Les besoins qui en naissent. " }), "Chaque notion apprise fait naître " + D.besoinsParNotion + " besoins : des pensées qui la réunissent à ses deux appuis et à d’autres notions de la spécialité. Il est seul à les avoir. Ils s’ajoutent aux siens."] : null,
        sv ? [h("b", { text: "Un domaine nouveau. " }), "Ces notions forment un domaine que la carte ne compte pas : « " + sv.nom + " », pour " + ex.un + ". Il apparaît avec la première notion apprise, au-dessus de la spécialité."] : null,
        [h("b", { text: "Ce qui ne change pas. " }), "La carte et ses " + milliers(m.nP) + " notions : c’est ce que tout le monde sait. Le réseau de départ, et le nombre de pensées par tour. Personne ne naît boulanger : au départ, un spécialiste a les mêmes notions et les mêmes routes qu’un autre. Ce qui le distingue se construit."],
        [h("b", { text: "Une question. " }), "Une pensée nouvelle, tirée comme le monde tire ses besoins, mais qu’aucun besoin n’a présentée. On relève ce qu’elle coûterait au réseau tel qu’il est, sans qu’il apprenne. Deux jeux : des questions de la spécialité, et des questions quelconques. On pose les mêmes au généraliste : elles ne réunissent donc que des notions de la carte."],
        [h("b", { text: "Sur la sphère. " }), "Un losange plein marque les domaines de la spécialité, entourés d’un halo ; un losange vide, ses alentours ; une étoile, un domaine nouveau. Quand vous changez de profil, la sphère se tourne vers sa spécialité."],
        [h("b", { text: "Au tour 0. " }), "Tout le monde part du même réseau, celui que la carte donne : un spécialiste ne se distingue d’un autre qu’en pratiquant. C’est pourquoi, quand vous choisissez qui pense, la maquette avance d’elle-même de " + MQ_FORMATION + " tours, en accéléré, avant de s’arrêter : vous le voyez déjà formé. Le réglage « Le montrer » permet de le voir à ses débuts, et de le regarder apprendre."],
      ].filter(Boolean)),
      REF && REF.profils ? figProfils() : null,
      h("p", { class: "muted", text: "À garder en tête. La maquette ne retire aucune notion à personne : un boulanger y connaît « atome » comme un physicien, mais ses routes vers elle sont devenues des sentiers. Un généraliste n’apprend aucun savoir : c’est une simplification. Et les notions de chaque savoir, leurs appuis, le rythme auquel on les apprend et le nombre de besoins qu’elles font naître sont des choix de ma part, comme la carte et la liste des profils." }),
    ];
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
  /* La toile d'une pensée. Les notions qui tiennent à beaucoup d'autres sont au milieu, et dessinées plus grosses : ce sont
     celles où la pensée revient. Les autres font le tour, celles d'un même domaine côte à côte. Chaque trait est une
     articulation. Si l'on donne les chemins pris (`trajets`), il dit aussi comment elle a été faite : par une route directe,
     par un détour, ou en passant par une idée. */
  function figPensee(notions, liens, trajets) {
    const k = notions.length, m = mq.monde, deg = new Map(notions.map((x) => [x, 0])), vois = new Map(notions.map((x) => [x, []]));
    for (const l of liens) { deg.set(l[0], deg.get(l[0]) + 1); deg.set(l[1], deg.get(l[1]) + 1); vois.get(l[0]).push(l[1]); vois.get(l[1]).push(l[0]); }
    // au milieu : la notion qui tient au plus grand nombre d'autres (deux dans une pensée ample), si elle se détache vraiment
    const dmax = Math.max(1, ...deg.values()), classees = notions.slice().sort((a, b) => deg.get(b) - deg.get(a));
    const milieu = k >= 5 && dmax >= 3 ? classees.slice(0, k >= 10 ? 2 : 1).filter((x, q) => deg.get(x) >= (q ? Math.max(4, 0.6 * dmax) : 3)) : [];
    const tour = notions.filter((x) => !milieu.includes(x));
    // la toile est étroite : il faut la place d'écrire un nom de chaque côté
    const W = 340, H = tour.length > 9 ? 204 : 176, cx = W / 2, cy = H / 2, rx = 80, ry = H / 2 - 28, pos = new Map();
    tour.forEach((x, i) => { const a = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / tour.length; pos.set(x, [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a]); });
    // une notion du milieu se place du côté de celles qu'elle tient ; deux notions du milieu ne se recouvrent pas
    for (const x of milieu) {
      let sx = 0, sy = 0, nb = 0;
      for (const y of vois.get(x)) if (pos.has(y) && !milieu.includes(y)) { const p = pos.get(y); sx += p[0]; sy += p[1]; nb++; }
      const px = nb ? cx + 0.45 * (sx / nb - cx) : cx, py = nb ? cy + 0.45 * (sy / nb - cy) : cy;
      // pile au centre, elle se trouverait sur les traits qui joignent deux notions opposées : on la décale un peu vers le haut
      pos.set(x, Math.hypot(px - cx, py - cy) < 10 ? [cx, cy - 0.2 * ry, null] : [px, py, null]);
    }
    for (let tourDeChauffe = 0; tourDeChauffe < 4; tourDeChauffe++) for (let a = 0; a < milieu.length; a++) for (let b = a + 1; b < milieu.length; b++) {
      const A = pos.get(milieu[a]), B = pos.get(milieu[b]);
      let dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy);
      if (d >= 58) continue;
      if (d < 1) { dx = 1; dy = 0; d = 1; }
      const pousse = (58 - d) / 2;
      A[0] -= (dx / d) * pousse; A[1] -= (dy / d) * pousse * 0.5; B[0] += (dx / d) * pousse; B[1] += (dy / d) * pousse * 0.5;
    }
    const rayon = (x) => 3.6 + 1.25 * Math.min(6, deg.get(x) - 1);
    const svg = sv("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img", class: "toile", "aria-label": "La toile de la pensée : " + k + " notions, " + liens.length + " articulations" + (milieu.length ? " ; au milieu, " + milieu.map((x) => nomCourt(x) + ", qui tient à " + deg.get(x) + " autres").join(" et ") : "") });
    liens.forEach((l, q) => {
      const A = pos.get(l[0]), B = pos.get(l[1]), tr = trajets ? trajets[q] : null;
      const parIdee = tr && tr.noeuds.some(estIdee), detour = tr && tr.noeuds.length > 2, entre = m.dom[l[0]] !== m.dom[l[1]];
      const p = sv("path", { d: "M" + A[0].toFixed(1) + " " + A[1].toFixed(1) + " L" + B[0].toFixed(1) + " " + B[1].toFixed(1), style: "fill:none;stroke-linecap:round;stroke:var(--" + (parIdee ? "c" : entre ? "ink" : "ink-3") + ");stroke-width:" + (entre ? 2 : 1.5) + (detour && !parIdee ? ";stroke-dasharray:4 4" : "") });
      const t = sv("title"); t.textContent = nomCourt(l[0]) + " — " + nomCourt(l[1]) + (tr ? " : " + (tr.noeuds.length > 2 ? "par " + tr.noeuds.slice(1, -1).map(nomCourt).join(", ") : "route directe") + ", effort " + fr(tr.cout) : entre ? " : entre deux domaines" : "") + (lienCarte(l[0], l[1]) ? (lienCarte(l[0], l[1]).base ? " · lien de base de la carte" : " · rapprochement de la carte") : "");
      p.append(t); svg.append(p);
    });
    for (const x of notions) {
      const P0 = pos.get(x), r = rayon(x);
      const c = sv("circle", { cx: P0[0].toFixed(1), cy: P0[1].toFixed(1), r: r.toFixed(1), style: "fill:var(--b);stroke:var(--surface);stroke-width:1.5" });
      const tt = sv("title"); tt.textContent = nomCourt(x) + " (" + nomDomaine(m.dom[x]) + ") : s’articule avec " + deg.get(x) + (deg.get(x) > 1 ? " autres notions" : " autre notion") + " dans cette pensée · " + direRang(x);
      c.append(tt); svg.append(c);
    }
    // Les noms : chacun du côté de son point, à gauche pour la moitié gauche de la toile, à droite pour la moitié droite.
    // Sur un même côté, deux noms qui se toucheraient sont écartés en hauteur, en s'éloignant du milieu.
    const etiq = notions.map((x) => {
      const P0 = pos.get(x), r = rayon(x);
      if (P0[2] == null) return { x, cote: 0, tx: P0[0], ty: P0[1] - r - 5 };
      const co = Math.cos(P0[2]), si = Math.sin(P0[2]), cote = P0[0] >= cx ? 1 : -1;
      return { x, cote, tx: P0[0] + (r + 6) * (Math.abs(co) < 0.25 ? cote * 0.25 : co), ty: P0[1] + (r + 6) * si + 3.5 };
    });
    for (const cote of [-1, 1]) {
      const haut = etiq.filter((e) => e.cote === cote && e.ty <= cy).sort((a, b) => b.ty - a.ty), bas = etiq.filter((e) => e.cote === cote && e.ty > cy).sort((a, b) => a.ty - b.ty);
      for (let q = 1; q < haut.length; q++) if (haut[q - 1].ty - haut[q].ty < 11.5) haut[q].ty = haut[q - 1].ty - 11.5;
      for (let q = 1; q < bas.length; q++) if (bas[q].ty - bas[q - 1].ty < 11.5) bas[q].ty = bas[q - 1].ty + 11.5;
    }
    for (const e of etiq) {
      const t = sv("text", { x: e.tx.toFixed(1), y: e.ty.toFixed(1), "text-anchor": e.cote > 0 ? "start" : e.cote < 0 ? "end" : "middle", style: "fill:var(--" + (e.cote ? "ink-2" : "ink") + ");font-size:10.5px;" + (e.cote ? "" : "font-weight:600;") + "paint-order:stroke;stroke:var(--surface);stroke-width:3px;stroke-linejoin:round" });
      t.textContent = nomCourt(e.x); svg.append(t);
    }
    // la figure prend la hauteur qu'il faut pour que tous les noms y tiennent
    const y0 = Math.min(0, ...etiq.map((e) => e.ty - 13)), y1 = Math.max(H, ...etiq.map((e) => e.ty + 6));
    svg.setAttribute("viewBox", "0 " + y0.toFixed(1) + " " + W + " " + (y1 - y0).toFixed(1));
    return h("div", { class: "figt" }, svg, h("p", { class: "muted cles" }, h("span", null, h("i", { class: "pt" }), "plus un point est gros, plus la notion tient à d’autres"), h("span", null, h("i", { class: "l1" }), "dans un domaine"), h("span", null, h("i", { class: "l2" }), "entre deux domaines"), trajets ? [h("span", null, h("i", { class: "l3" }), "faite par un détour"), h("span", null, h("i", { class: "l4" }), "en passant par une idée")] : null));
  }
  /* Mesuré : ce que change la complexité des pensées, à trafic égal. */
  const MQ_PENSEES = { paires: "Paires", files: "Files de quatre", arbres: "Arbres de sept", egales: "Toiles sans notion centrale", toiles: "Toiles à notions centrales", centrees: "Toiles à notions très centrales", serrees: "Toiles serrées", amples: "Toiles amples" };
  /* Mesuré : ce que changent les notions centrales, dans trois mondes qui ne diffèrent que par là. */
  function figCentrales() {
    const L = ["egales", "toiles", "centrees"].map((id) => REF.pensees.find((x) => x.id === id)).filter(Boolean), grille = "grid-template-columns:minmax(0,1.5fr) repeat(4,minmax(0,1fr))";
    return [h("div", { class: "figr", role: "table", "aria-label": "Ce que changent les notions centrales" },
      h("div", { class: "figr-r tete", role: "row", style: grille }, h("span", { role: "columnheader", text: "Notions centrales" }), h("span", { role: "columnheader", text: "Tient à" }), h("span", { role: "columnheader", text: "Routes centre" }), h("span", { role: "columnheader", text: "Routes autres" }), h("span", { role: "columnheader", text: "Coût" })),
      L.map((x) => h("div", { class: "figr-r" + (x.depart ? " ici" : ""), role: "row", style: grille, title: x.nom + " : la notion la plus articulée d’une pensée tient à " + fr(x.pivot, 1) + " autres ; la notion la plus centrale d’un domaine figure dans " + fr(100 * x.partRang1, 0) + " % des articulations et garde " + fr(x.routesRang1, 1) + " ± " + fr(x.routesRang1Err, 1) + " routes (" + fr(x.routesMaxRang1, 0) + " pour la mieux reliée, " + fr(x.largeurRang1, 1) + " de largeur, " + fr(100 * x.pleinsRang1, 0) + " % à leur limite) ; une notion ordinaire en garde " + fr(x.routesAutres, 1) + " ± " + fr(x.routesAutresErr, 1) + " ; dépense par articulation " + fr(x.parArticulation, 3) + " ± " + fr(x.parArticulationErr, 3) },
        h("span", { role: "cell", text: x.id === "egales" ? "Aucune" : x.id === "toiles" ? "Marquées (départ)" : "Très marquées" }),
        h("span", { role: "cell", raw: fr(x.pivot, 1) + " autres" }),
        h("span", { role: "cell", raw: fr(x.routesRang1, 1) }),
        h("span", { role: "cell", raw: fr(x.routesAutres, 1) }),
        h("span", { role: "cell", raw: fr(x.parArticulation, 2) })))),
      h("p", { class: "muted", text: "Tient à : à combien d’autres notions tient la plus articulée d’une pensée. Routes : le nombre de vraies routes qu’une notion garde à la fin, pour la plus centrale de son domaine (centre) et pour une notion ordinaire (autres : rangs 4 à 12). Coût : la dépense par articulation, à trafic égal. En gras, le monde de départ. " + P0().mondesBalayages + " mondes de " + P0().notions + " notions par ligne ; les erreurs types sont dans les infobulles et dans MAQUETTE.md." })];
  }
  function figPensees() {
    const grille = "grid-template-columns:minmax(0,1.7fr) repeat(4,minmax(0,1fr))";
    return h("div", { class: "figr", role: "table", "aria-label": "Dépense et idées selon la complexité des pensées" },
      h("div", { class: "figr-r tete", role: "row", style: grille }, h("span", { role: "columnheader", text: "Pensées" }), h("span", { role: "columnheader", text: "Coût" }), h("span", { role: "columnheader", text: "Routes par idée" }), h("span", { role: "columnheader", text: "Idées à 3 routes" }), h("span", { role: "columnheader", text: "Sans créer" })),
      REF.pensees.map((x) => h("div", { class: "figr-r" + (x.depart ? " ici" : ""), role: "row", style: grille, title: x.nom + " : " + fr(x.notions, 1) + " notions et " + fr(x.articulations, 1) + " articulations par pensée, " + fr(100 * x.partCroisees, 0) + " % d’articulations entre domaines ; dépense par articulation " + fr(x.parArticulation, 3) + " ± " + fr(x.parArticulationErr, 3) + " (" + fr(x.coutInterne, 2) + " dans un domaine, " + fr(x.coutCroisee, 2) + " entre deux) ; " + fr(x.traveesParIdee, 2) + " ± " + fr(x.traveesParIdeeErr, 2) + " routes par idée reliée, " + fr(100 * x.ideesATrois, 0) + " % ± " + fr(100 * x.ideesATroisErr, 0) + " à trois routes ou plus ; sans création " + ecartTxt(x.sansCreation) + " ± " + fr(x.sansCreationErr, 1) + " ; sans aucune activité libre " + ecartTxt(x.sansLibre) + " ± " + fr(x.sansLibreErr, 1) },
        h("span", { role: "cell" }, MQ_PENSEES[x.id] || x.nom, h("em", { class: "sous", raw: fr(x.notions, 1) + " notions · " + fr(x.articulations, 1) + " artic." })),
        h("span", { role: "cell", raw: fr(x.parArticulation, 2) }),
        h("span", { role: "cell", raw: fr(x.traveesParIdee, 2) }),
        h("span", { role: "cell", raw: fr(100 * x.ideesATrois, 0) + " %" }),
        h("span", { role: "cell", raw: ecartTxt(x.sansCreation, 0) }))));
  }
  /* Mesuré : ce que coûte de tenir la jauge d'ébullition à un niveau visé. */
  function figNiveaux() {
    const grille = "grid-template-columns:minmax(0,1.5fr) repeat(3,minmax(0,1fr))";
    return h("div", { class: "figr", role: "table", "aria-label": "Dépense selon le niveau d’ébullition visé" },
      h("div", { class: "figr-r tete", role: "row", style: grille }, h("span", { role: "columnheader", text: "Pondération" }), h("span", { role: "columnheader", text: "Jauge obtenue" }), h("span", { role: "columnheader", text: "Part libre" }), h("span", { role: "columnheader", text: "Dépense" })),
      REF.niveaux.map((x, i) => h("div", { class: "figr-r" + (x.id === "depart" ? " ici" : ""), role: "row", style: grille, title: x.nom + " : jauge " + fr(x.ebullition, 0) + ", part libre multipliée par " + fr(x.temperance, 2) + " en moyenne, dépense " + fr(x.total, 3) + " par pas dont " + fr(x.libre, 3) + " d’activité libre, " + milliers(x.creations) + " idées nées" + (i ? " ; " + ecartTxt(x.ecart) + " ± " + fr(x.err, 1) + " par rapport au système sans pondération" : "") },
        h("span", { role: "cell", text: x.id === "sans" ? "Aucune" : x.id === "depart" ? "Départ : " + P0().niveauEbullition + " ± " + P0().toleranceEbullition : "Viser " + x.niveau }),
        h("span", { role: "cell", raw: fr(x.ebullition, 0) }),
        h("span", { role: "cell", raw: "× " + fr(x.temperance, 2) }),
        h("span", { role: "cell", raw: i === 0 ? fr(x.total) : ecartTxt(x.ecart) }))));
  }
  const P0 = () => (REF && REF.protocole) || {};
  /* Quatre noms pris dans ce monde, pour les exemples : deux notions et leurs deux domaines. */
  function exempleNoms() {
    const cherche = (nom) => mq.lieux.find((l) => l.domaine.nom === nom);
    const a = cherche("Boulangerie") || mq.lieux[0], b = cherche("Océan") || mq.lieux[mq.lieux.length - 1];
    return [a.domaine.notions[4], b.domaine.notions[1], a.domaine.nom, b.domaine.nom];
  }
  /* L'aide sur l'architecture du monde : les familles et leurs domaines (un clic ouvre la fiche du domaine), ce qu'est un
     lien de base, un rapprochement, et ce que la carte décide. */
  function aideCarte() {
    const m = mq.monde, parFamille = new Map(), ex = exempleNoms();
    mq.lieux.forEach((l, d) => { if (l.savoir) return; if (!parFamille.has(l.famille)) parFamille.set(l.famille, []); parFamille.get(l.famille).push(d); });      // les domaines de la carte ; un savoir n'en fait pas partie
    const N0 = (mq.lieux.find((l) => l.domaine.nom === ex[2]) || mq.lieux[0]).domaine.notions;
    const base = m.relations.filter((q) => q.base), rapp = m.relations.filter((q) => !q.base);
    const dire = (q) => "« " + nomMonde(q.i) + " » et « " + nomMonde(q.j) + " » (" + nomDomaine(m.dom[q.i]) + ", " + nomDomaine(m.dom[q.j]) + ")";
    const avec = (L, mot) => L.find((q) => nomMonde(q.i) === mot || nomMonde(q.j) === mot) || L[0];
    const exB = avec(base, "farine"), exR = avec(rapp, "miel"), maxLiens = Math.max(...m.apparentes.map((l) => l.length));
    const H = REF && REF.architecture ? REF.architecture.find((x) => x.id === "hasard") : null;
    return [
      h("p", { text: "L’architecture de ce monde ne vient ni du hasard ni de la géométrie. Elle vient d’une carte, qui dit quels domaines sont liés, et par quelles notions. Ce monde compte " + m.DP + " domaines en " + parFamille.size + " familles. Cliquez un domaine pour ouvrir sa fiche : ses notions, et tout ce à quoi il est lié." }),
      h("div", { class: "lex" }, [...parFamille].map(([f, l]) => [h("span", { class: "nm", text: f.nom }),
        h("span", null, l.slice().sort((a, b) => nomDomaine(a).localeCompare(nomDomaine(b), "fr")).map((d, x) => [x ? " · " : null, h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine " + nomDomaine(d), onclick: () => select({ t: "domaine", id: String(d) }) }, nomDomaine(d))]))])),
      liste("ul", [
        [h("b", { text: "Un lien de base. " }), "Avoir les deux notions, c’est déjà avoir le lien : " + dire(exB) + ". Ce monde en compte " + base.length + ". " + (m.p.ponts === "base" ? "Ce sont tous des routes dès le départ." : m.p.ponts === "arbre" ? "Au réglage actuel, " + m.ponts.length + " seulement sont des routes au départ : juste de quoi tout relier." : "Ce sont tous des routes dès le départ, et les rapprochements aussi.")],
        exR ? [h("b", { text: "Un rapprochement. " }), "Un lien possible, que rien n’impose : " + dire(exR) + ". Ce monde en compte " + rapp.length + ". Le système ne les connaît pas au départ : il peut les trouver en tâtonnant, en explorant, en divaguant."] : null,
        [h("b", { text: "Ce que deux notions liées ont en commun. " }), m.p.echange > 0 ? "Chacune porte " + (m.p.echange === 1 ? "une unité" : m.p.echange + " unités") + " de l’autre. C’est pourquoi des liaisons directes sont possibles autour d’elles, entre leurs deux domaines. Entre deux domaines que la carte ne lie pas, il faut passer par d’autres domaines, ou former une idée." : "Au réglage actuel, rien : aucune liaison directe n’est possible entre deux domaines, hors les routes de départ."],
        [h("b", { text: "Dans un domaine. " }), "Les " + m.P + " notions ont un rang, de la plus centrale à la moins centrale : dans le domaine " + ex[2] + ", « " + N0[0] + " », puis « " + N0[1] + " », « " + N0[2] + " », jusqu’à « " + N0[N0.length - 1] + " ». " + (m.p.depart === "centre" ? "Au départ, les routes du domaine partent de sa notion centrale." : "Au réglage actuel, les routes du domaine partent au départ d’une notion quelconque.")],
        [h("b", { text: "Sur la sphère. " }), "Deux domaines liés sont placés aussi près que possible l’un de l’autre. Tous ne peuvent pas être voisins : un domaine a jusqu’à " + maxLiens + " liens. Les longs traits gris qui traversent le monde sont des liens de base entre domaines éloignés sur la sphère."],
        [h("b", { text: "Les pensées. " }), "Une pensée à plusieurs domaines prend le plus souvent des domaines liés, et passe de l’un à l’autre par les deux notions du lien. Parfois elle prend un domaine à deux pas, que seul un troisième relie au sien ; rarement, un domaine pris n’importe où."],
        [h("b", { text: "Les idées. " }), "Une notion créée par le système porte un nom qui dit d’où elle vient : une des deux notions qu’il a rapprochées, et le domaine de l’autre. Née de « " + ex[0] + " » et de « " + ex[1] + " », une notion du domaine " + ex[3] + ", elle s’appelle « " + (VOC ? VOC.nomIdee(ex[0], ex[3]) : ex[0]) + " ». Sa fiche donne les deux notions, et la façon dont elle est née."],
        [h("b", { text: "Les domaines nouveaux. " }), "La carte n’est pas figée : des domaines s’y ajoutent en cours de route, marqués d’une étoile. Le savoir d’une spécialité, qui apparaît quand sa première notion est apprise. Et un domaine né de notions créées : quand le système a créé et gardé deux notions entre les deux mêmes domaines, elles forment un domaine, qui porte le nom des deux (« " + (VOC ? VOC.nomDomaineNe(ex[2], ex[3]) : ex[2] + " et " + ex[3]) + " », par exemple). Des besoins y naissent, que le système est seul à avoir."],
      ].filter(Boolean)),
      h("p", { class: "muted", text: "À garder en tête : cette carte est de moi. J’ai choisi les domaines, leurs notions, et jugé ce qui va de soi et ce qui n’est qu’un rapprochement possible. Le moteur ne comprend pas le sens des mots : il reçoit la carte et s’en sert." + (H ? " Une carte tirée au hasard, avec autant de liens, donne une dépense de " + fr(H.total, 2) + " par pas, contre " + fr(REF.architecture[0].total, 2) + " avec la carte écrite : les mesures ne tiennent pas au détail de mes choix." : "") }),
    ];
  }
  function comprendre(refs) {
    const D = MQ.DEFAUTS.monde, S0 = MQ.DEFAUTS.systeme, G0 = MQ.DEFAUTS.regles, m = mq.monde, P = REF ? REF.protocole : null;
    const bt = (nom, o) => h("button", { class: "btn small", type: "button", onclick: () => mqRegler(o) }, nom);
    const gainAuto = 1 / MQ.vitesse(1, G0) - 1 / MQ.vitesse(4, G0);
    const I = REF && REF.idees, RG = REF && REF.regulation, EB = REF && REF.ebullition, mesure = (texte) => h("p", null, h("b", { text: "Mesuré. " }), texte);
    // ce que les besoins de ce monde réunissent et articulent, en moyenne
    const moyN = m.taches.length ? m.taches.reduce((a, q) => a + q.notions.length, 0) / m.taches.length : m.p.ampleur, moyA = m.taches.length ? m.taches.reduce((a, q) => a + q.liens.length, 0) / m.taches.length : m.articulationsParBesoin;
    refs.juste.replaceChildren(figJuste());
    return h("div", { class: "bloc note aide" }, h("h3", { text: "Comprendre la maquette" }),
      aide("voir", "Que représentent les points et les traits ?", [lex([
        ["Un point", "Une notion, une connaissance. Ce monde en compte " + milliers(nbTenues()) + ". Survolez un point pour lire son nom ; cliquez-le pour ouvrir sa fiche. Chaque point représente un petit ensemble d’unités, pas une unité isolée."],
        ["Un amas", "Un domaine : " + m.P + " notions qui vont ensemble. Il y en a " + m.DP + ", répartis sur une sphère, chacun avec son nom. Les domaines d’une même famille, dont le nom est écrit en capitales, sont voisins."],
        ["Un nom près d’un point", "À l’arrêt, les notions de la dernière pensée sont nommées sur la sphère. Quand vous choisissez une notion, ses voisines le sont aussi. En marche, seulement à vitesse lente."],
        ["Un gros point", "Une notion centrale : les pensées y reviennent souvent, et les autres notions s’articulent autour d’elle. La plus centrale de chaque domaine est au milieu de son amas. Tout point grossit aussi avec le trafic qu’il traite ; chargé au-delà de sa capacité, il ressort plus clair."],
        ["Les routes de départ", "En gris. Dans un domaine, elles partent de sa notion centrale : c’est autour d’elle que ce savoir est organisé. Entre deux domaines, chaque lien de base de la carte est une route : les longs traits gris relient des domaines que leurs notions rapprochent, même s’ils sont loin sur la sphère."],
        ["Le nom d’un domaine", "Cliquez-le : sa fiche donne ses notions, ses liens de base, et les rapprochements que le système peut encore trouver."],
        ["Ce qui va de soi reste relié", "Une route de base ne se ferme pas : si plus aucune pensée ne l’emprunte, elle rétrécit jusqu’à un sentier, et reste. La case « Liens de base toujours ouverts », dans « L’entretien des routes », permet de voir ce qui se passe autrement."],
        ["Un point orange", "Une notion créée par le système. Son nom dit d’où elle vient : une des deux notions qu’elle rapproche, et le domaine de l’autre. Elle se tient juste au-dessus de la surface, entre les notions qu’elle réunit, et plus haut si elles sont éloignées. Petite et pâle tant qu’elle n’a aucune route."],
        ["Une étoile", "Un domaine nouveau, que la carte ne comptait pas : le savoir d’une spécialité, qui apparaît avec sa première notion apprise, ou un domaine né de notions créées. Cliquez son nom pour ouvrir sa fiche."],
        ["Un trait", "Une route entre deux notions : une association. Une pensée en emprunte beaucoup à la fois."],
        ["Son épaisseur", "La largeur de la route. Plus elle est large, moins elle coûte à traverser."],
        ["Sa couleur", "Gris : réseau de départ. Orange : liaison trouvée par l’activité libre. Vert : route construite par un chantier. Bleu : chantier en cours."],
        ["Le halo", "Le foyer du moment : le domaine qui concentre une part des pensées. Il se déplace."],
        ["Points bleus, billes claires", "Une pensée : toutes ses notions s’allument en bleu, et des billes claires parcourent toutes ses articulations en même temps. À l’arrêt, la dernière pensée reste allumée, avec les routes qu’elle a prises."],
        ["Traîne orange", "Une marche libre : le système divague le long de ses routes."],
        ["Bille orange", "Un essai : le système teste si deux notions peuvent être reliées. Des billes qui convergent vers un point : une notion nouvelle vient de naître."],
      ])]),
      mq.lieux ? aide("noms", "Comment le monde est-il agencé ? Qu’est-ce qui relie deux domaines ?", aideCarte()) : null,
      mq.lieux ? aide("profil", "Qui pense : un généraliste ou un spécialiste ?", aideProfil()) : null,
      aide("etape", "Que se passe-t-il à chaque pas ? Qu’est-ce qu’un tour ?", [
        liste("ol", [
          "Une pensée arrive : plusieurs notions à tenir ensemble, et une toile d’articulations entre elles. Le système fait chaque articulation par le chemin le moins fatigant parmi les routes qu’il connaît, et on compte l’effort de l’ensemble : les routes traversées, et les carrefours chargés par lesquels il est passé.",
          "Une part de l’activité reste libre : autour d’une articulation qui fait un détour, le système peut tâtonner ; pour chaque articulation, il peut aussi essayer en plus une liaison au hasard, ou partir divaguer. Un rapprochement qui échoue peut donner naissance à une notion nouvelle.",
          "Le réseau change un peu : les routes empruntées s’élargissent si cela vaut leur entretien, celles qui ne servent pas rétrécissent, les chantiers avancent.",
          "Le système paie l’entretien de toutes les routes qu’il garde, lit sa jauge d’ébullition, et règle sa part libre pour la suite.",
        ]),
        h("p", { text: "Une pensée ne relie pas deux notions : dans ce monde, elle en réunit " + fr(moyN, 1) + " en moyenne, jusqu’à " + m.p.ampleurMax + ", par " + fr(moyA, 1) + " articulations. Ce monde traite " + Math.round(m.tour) + " pensées par tour, soit à peu près " + milliers(Math.round((m.tour * m.articulationsParBesoin) / 10) * 10) + " articulations. Ce qui se passe « en même temps » dans un cerveau devient ici une succession rapide de pensées entières : tant pour le foyer, tant pour le reste, et une part libre autour de chacune." }),
        h("p", { text: "Un tour est le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : " + Math.round(m.tour) + " pas dans ce monde. Les durées et les prix sont donnés en tours, pour valoir dans un monde de toute taille." }),
      ]),
      aide("representations", "De quoi une notion est-elle faite ? Qu’est-ce qui peut être relié ?", [
        h("p", { text: "Une notion n’est pas un point : elle est portée par " + D.unitesParNotion + " unités à elle. Chaque domaine a " + D.unitesParDomaine + " unités. La première est commune à toutes ses notions : c’est ce qui fait qu’elles vont ensemble. Les autres sont tirées au hasard dans le domaine. Et deux notions qu’un lien de la carte réunit portent en plus " + (m.p.echange === 1 ? "une unité" : m.p.echange + " unités") + " l’une de l’autre : la farine tient quelque chose du blé, le blé quelque chose de la farine." }),
        h("p", { text: "Deux notions peuvent être reliées directement si elles partagent au moins une unité, et seulement dans ce cas. Dans un même domaine, c’est toujours possible. Entre deux domaines liés, c’est possible autour des deux notions du lien : la notion d’en face, et celles de son domaine qui portent la même unité, soit huit paires environ par lien. Entre deux domaines que la carte ne lie pas, presque jamais. Le système ne le sait pas d’avance : il doit rapprocher deux notions pour le découvrir, et c’est ce qu’on appelle un essai." }),
        h("p", { text: "Une notion créée est faite de la même matière : " + D.unitesParNotion + " unités, prises tour à tour à chacune des notions qu’elle réunit. Elle peut donc être reliée à ces notions-là, et à leurs voisines qui portent les mêmes unités. À rien d’autre. Et plus elle réunit de choses, moins elle garde de chacune : une idée née de deux notions tient trois unités de chacune, une idée née de six notions n’en tient qu’une." }),
        h("p", { text: "C’est ce qui empêche une seule idée de tout relier. L’univers des notions est vaste, les domaines sont séparés, et il faut beaucoup d’idées, chacune de portée limitée, pour les articuler. Le bloc « Ce qui se passe » indique combien de domaines les idées reliées touchent." }),
        h("p", { class: "muted", text: "Non représenté : la fusion de deux notions en une seule, et le redécoupage d’une notion, que le modèle prévoit aussi." }),
      ]),
      aide("demandes", "Qu’est-ce qu’une pensée ? Combien de notions articule-t-elle ?", [
        h("p", { text: "Une pensée n’est pas un trait entre deux notions, ni une file où l’on irait de l’une à la suivante. C’est un assemblage : plusieurs notions tenues ensemble, où chacune s’articule avec une ou plusieurs autres. Elle a trois choses." }),
        liste("ul", [
          [h("b", { text: "Ses notions. " }), "De " + Math.min(m.p.ampleurMin, Math.floor(m.p.ampleur)) + " à " + m.p.ampleurMax + " dans ce monde, " + fr(m.p.ampleur, 0) + " en moyenne au réglage (un peu moins en pratique : un domaine n’en compte que " + m.P + ")."],
          [h("b", { text: "Ses domaines. " }), "Un seul pour " + pcent(1 - m.p.partTransversale) + " des besoins habituels. Sinon deux, parfois trois, rarement " + m.p.domainesMax + ". Le domaine ajouté est lié au précédent " + pcent(m.p.portee) + " du temps, à deux pas " + pcent(m.p.lointain) + " du temps, et pris n’importe où le reste du temps. Entre deux domaines liés, la pensée passe " + (m.p.charniere >= 1 ? "toujours" : m.p.charniere > 0 ? pcent(m.p.charniere) + " du temps" : "rarement") + " par les deux notions du lien : la farine et le blé. Entre deux domaines sans lien, rien ne se relie directement : c’est là que tout se complique."],
          [h("b", { text: "Sa toile. " }), "Quelles notions s’articulent avec quelles autres. Chaque notion s’articule d’abord avec une de celles qui la précèdent : cela suffit à tenir la pensée d’un seul tenant, et donne un arbre. Puis des articulations s’ajoutent entre notions qui n’étaient pas encore articulées : l’arbre devient une toile."],
          [h("b", { text: "Ses notions centrales. " }), "Toutes les notions n’ont pas le même poids. Dans chaque domaine, elles ont un rang : la première pèse deux fois plus que la deuxième, trois fois plus que la troisième, et ainsi de suite. Une pensée prend ses notions d’autant plus volontiers qu’elles sont centrales, et tisse sa toile autour d’elles : la plupart des notions tiennent à une ou deux autres, mais la plus centrale tient souvent à quatre, cinq ou davantage. La pensée y revient sans cesse. Et d’une pensée à l’autre, ce sont les mêmes notions centrales qui reviennent."],
        ]),
        mq.exemple ? [h("p", { class: "muted", text: "Un besoin de ce monde, pris en exemple : " + complexite(mq.exemple.notions, mq.exemple.liens) + ". Chaque point est une notion, chaque trait une articulation. Les notions qui tiennent à beaucoup d’autres sont au milieu ; les autres font le tour, celles d’un même domaine côte à côte." }), figPensee(mq.exemple.notions, mq.exemple.liens, null)] : null,
        REF && REF.centralite ? mesure("Dans le monde de départ, la notion la plus articulée d’une pensée tient à " + fr(REF.centralite.pivot, 1) + " autres en moyenne, et " + fr(100 * REF.centralite.partPivot, 0) + " % des articulations de la pensée passent par elle. La notion la plus centrale de chaque domaine figure dans " + fr(100 * REF.centralite.partRang1, 0) + " % des articulations. Le réseau de départ est organisé autour d’elle : elle part avec " + (mq.monde.P - 1) + " routes dans son domaine, et en garde " + fr(REF.centralite.routesRang1, 1) + " en tout à la fin (" + fr(REF.centralite.routesMaxRang1, 0) + " pour la mieux reliée), quand une notion ordinaire en garde " + fr(REF.centralite.routesAutres, 1) + ". Elle bute sur sa limite : " + fr(100 * REF.centralite.pleinsRang1, 0) + " % des notions les plus centrales ont atteint ce qu’elles peuvent distribuer.") : null,
        REF && REF.pensees && REF.pensees.some((x) => x.id === "egales") ? [h("p", { text: "Trois mondes qui ne diffèrent que par là : sans notion centrale, avec des notions centrales, avec des notions très centrales." }), figCentrales()] : null,
        h("p", { text: "Le monde a " + milliers(m.habituelles) + " besoins habituels : " + milliers(m.internes) + " dans un seul domaine et " + milliers(m.transversales) + " entre plusieurs domaines. Chacun est une pensée entière, qui revient. Leur nombre découle du trafic : le monde demande toujours autant d’articulations par tour (" + fr(m.p.trafic, 1) + " par notion), si bien que des pensées plus amples sont moins nombreuses. C’est ce qui permet de comparer des mondes de pensées simples et de pensées complexes." }),
        REF && REF.pensees && REF.pensees.length ? [mesure("Voici ce que change la complexité des pensées, à trafic égal. Chaque ligne est un monde : des paires, des files de quatre notions (la version précédente de la maquette), des arbres, des toiles."), figPensees(),
          h("p", { class: "muted", text: "Coût : tout ce que le système dépense, rapporté à une articulation, pour comparer des mondes où un pas n’a pas la même taille. Routes par idée : combien de routes partent d’une idée reliée, à la fin. Idées à 3 routes : la part de celles qui en ont trois ou plus. Sans créer : ce que le système dépense en plus quand on lui interdit de créer des notions. En gras, le monde de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne ; les erreurs types sont dans les infobulles et dans MAQUETTE.md." })] : null,
        h("p", { text: "Chaque pensée demandée est tirée au hasard, sans tenir compte de ce que fait le système :" }),
        liste("ul", [
          [h("b", { text: "Le foyer, " + pcent(D.focus) + " des pensées. " }), "À chaque instant un domaine concentre l’activité : c’est le fil dominant. Il change en moyenne tous les " + D.dureeFocus + " tours."],
          [h("b", { text: "Le fond, " + pcent(1 - D.focus - D.nouveaute) + ". " }), "N’importe quel besoin habituel, selon son poids."],
          [h("b", { text: "L’inédit, " + pcent(D.nouveaute) + ". " }), "Une pensée dont les notions viennent de domaines pris au hasard. Elle ne reviendra pas."],
        ]),
        h("p", { text: "Rien ne change à heure fixe. Chaque besoin a sa durée de vie : il monte, dure, décline et disparaît, et un autre le remplace ailleurs. Un besoin entre domaines vit " + D.vie + " tours en moyenne ; avant de naître, il est annoncé pendant " + D.annonce + " tours par quelques indices, dont " + Math.round(D.fiabilite * 10) + " sur 10 disent vrai." }),
        h("p", { text: (m.p.ponts === "base" ? "Au départ, tous les liens de base de la carte sont des routes" : m.p.ponts === "arbre" ? "Au réglage actuel, seuls les liens de base qu’il faut pour tout relier sont des routes au départ" : "Au réglage actuel, tous les liens de la carte sont des routes au départ, rapprochements compris") + ", et " + (m.p.depart === "centre" ? "chaque domaine est organisé autour de sa notion centrale" : "les routes d’un domaine partent d’une notion quelconque") + ". Ce qui reste à faire : élargir ce qui sert, trouver les rapprochements, et relier ce que la carte ne relie pas, par des détours ou par des idées. Ces proportions sont des réglages que j’ai choisis, pas des mesures. La section « Le monde » permet de les changer, et les tableaux « selon le monde » montrent ce qu’elles changent aux résultats." }),
      ]),
      aide("carrefours", "Qu’est-ce qu’un carrefour ? Quelles sont ses limites ?", [
        h("p", { text: "Toute notion par laquelle des articulations passent, sans s’y arrêter, joue le rôle de carrefour : elle reçoit ce qui arrive et le distribue plus loin. Au départ, ce rôle revient à la notion centrale de chaque domaine. Un carrefour a deux limites, qui tiennent à sa structure." }),
        liste("ul", [
          [h("b", { text: "Traiter. " }), "Une notion traite " + S0.capTraitement + " passages par tour sans peine. Au-delà, elle ralentit tout ce qui passe par elle : chaque passage coûte " + fr(G0.coutSature, 2) + " d’effort de plus quand elle est à sa capacité, huit fois plus quand elle est au double, presque rien quand elle est à la moitié. Le routage en tient compte : le trafic contourne un carrefour saturé dès qu’un autre chemin existe."],
          [h("b", { text: "Distribuer. " }), "Une notion ne peut pas entretenir plus de " + S0.capDistribution + " de largeur de routes en tout : de quoi garder une quinzaine de routes ordinaires, pas une quinzaine d’autoroutes. À sa limite, toutes ses routes cèdent un peu, et aucune route nouvelle ne peut plus s’y raccorder : il faut passer par ailleurs."],
        ]),
        h("p", { text: "Ces deux limites valent pour toutes les notions, créées ou non. Elles obligent le réseau à se répartir : plusieurs carrefours moyens plutôt qu’un seul très gros, et des idées qui soulagent les carrefours de départ." }),
        REF && REF.carrefours && REF.carrefours.length ? [mesure("Voici ce que ces limites changent : la dépense par pas, l’écart au réglage de départ, et la part des pensées qui passent par une notion créée."), figCarrefours(),
          h("p", { class: "muted", text: "Dernière colonne : la part des pensées qui passent par une notion créée. En gras, le réglage de départ. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne. Le niveau de ces limites est un réglage de ma part ; les deux curseurs du bloc « Les limites des carrefours » le changent." })] : null,
      ]),
      aide("libre", "Que fait la part libre : tâtonner, explorer, divaguer ?", [
        h("p", { text: "Le système ne consacre jamais tout à la pensée du moment. Une part de son activité est libre, et prend trois formes :" }),
        liste("ul", [
          [h("b", { text: "Tâtonner. " }), "Quand une articulation qui revient passe par un détour, il réexamine ce qu’il a en réserve ; à défaut il essaie la liaison directe entre ses deux bouts, puis une liaison qui garde l’un des deux bouts : vers une autre notion du domaine d’en face, ou vers une idée qui y mène déjà. Si rien n’est possible, il peut former une notion nouvelle. C’est une recherche guidée par un problème."],
          [h("b", { text: "Explorer au hasard. " }), "Il essaie une liaison entre deux notions quelconques, idées comprises, sans raison."],
          [h("b", { text: "Divaguer. " }), "Il part d’une notion qui vient de servir, se laisse porter le long de ses routes sur deux ou trois étapes, puis se demande si le point de départ et le point d’arrivée iraient ensemble."],
        ]),
        h("p", { text: "Une liaison trouvée laisse une trace sur la carte ; la projection décide si elle mérite un chantier ; sinon elle va en réserve. Tout cela coûte : un essai " + fr(G0.coutExploration / vImpro(), 1) + " d’effort, une marche l’effort de ses traversées, une notion créée " + fr(G0.coutCreation, 1) + ". La maquette compte cette dépense, et ce que les trouvailles font gagner ensuite." }),
        REF && REF.variantes ? mesure("Dans le monde de départ, retirer le tâtonnement " + lire(refV("sans-tatonnement")) + " ; retirer l’exploration au hasard " + lire(refV("sans-exploration")) + " ; retirer la divagation " + lire(refV("sans-divagation")) + " ; retirer toute l’activité libre " + lire(refV("habitudes")) + ".") : null,
        RG ? h("p", { text: "Le système règle lui-même ces parts. À la fin des mesures, il avait multiplié la part du tâtonnement par " + fr(RG.multTatonnement, 1) + ", celle de l’exploration au hasard par " + fr(RG.multExploration, 2) + " et celle de la divagation par " + fr(RG.multDivagation, 2) + " : il ne descend jamais sous un quart du réglage de départ, la part réservée." }) : null,
        h("p", { text: "À lire avec deux réserves. La divagation de la maquette suit les routes existantes : elle rapproche donc surtout des notions déjà proches, là où un raccourci rapporte peu. Et une trouvaille ne vaut ici que par les articulations qu’elle raccourcit : si la divagation sert surtout à faire naître des questions nouvelles, ce que votre modèle affirme, la maquette ne le voit pas." }),
      ]),
      aide("creation", "Comment naît une notion nouvelle ? À quoi sert-elle ?", [
        h("p", { text: "Le système bute sur une articulation : en tâtonnant autour d’elle, en explorant, en divaguant, il rapproche des notions qui ne partagent aucune unité et ne peuvent pas être reliées directement. Ce rapprochement manqué peut alors donner naissance à une notion nouvelle (" + pcent(S0.creation) + " du temps au départ, pour " + fr(G0.coutCreation, 1) + " d’effort) : une idée qui tient ensemble ce qui vient d’être rapproché." }),
        liste("ul", [
          [h("b", { text: "Elle naît de plusieurs notions. " }), "Quand elle naît d’un tâtonnement : les deux notions qu’il fallait articuler, puis celles qui s’articulent avec elles dans la pensée, puis les autres. Sinon, les deux notions d’un essai au hasard, ou toutes celles qu’une marche a traversées. Elle prend une unité à chacune, tour à tour, jusqu’à en avoir " + D.unitesParNotion + "."],
          [h("b", { text: "Elle fait le pont, puis davantage. " }), "Entre deux notions que rien ne peut relier directement, elle offre d’abord un passage en deux travées. Dès qu’elle les a, elle se relie aussi, si cela en vaut la peine, aux autres notions dont elle est née ; plus tard, d’autres viennent s’y relier en tâtonnant. Une idée n’articule donc pas seulement deux notions : elle devient un nœud où plusieurs se tiennent."],
          [h("b", { text: "Elle devient une notion à part entière. " }), "Les pensées passent par elle, les marches aussi. Les notions qui partagent ses unités peuvent s’y relier, et elle peut à son tour entrer dans une idée nouvelle."],
          [h("b", { text: "Sa portée est limitée. " }), "Elle ne touche que les domaines dont elle tient des unités : deux ou trois le plus souvent. Et comme tout carrefour, elle ne peut ni traiter ni distribuer sans limite."],
          [h("b", { text: "Elle a un nom. " }), "Il dit d’où elle vient : une des deux notions rapprochées (la moins centrale, celle que le nom distingue le mieux), et le domaine de l’autre. Si une notion créée porte déjà ce nom, les rôles s’échangent."],
          [h("b", { text: "Elle peut former un domaine. " }), "Quand le système a créé et gardé deux notions entre les deux mêmes domaines, elles forment un domaine nouveau, qui porte le nom des deux. Comme dans tout domaine, ses notions ont une unité en commun : elles peuvent être reliées entre elles, et le système se demande une fois, pour chaque paire, si cela vaut une route. Le domaine se défait s’il ne lui reste qu’une notion."],
          [h("b", { text: "Des besoins y naissent. " }), "Chaque notion créée qui entre dans un domaine nouveau y fait naître " + (Math.round(D.besoinsParCreation) > 1 ? Math.round(D.besoinsParCreation) + " besoins" : "un besoin") + " : une pensée qui la réunit aux autres notions du domaine, aux notions dont elles sont nées, et à d’autres notions des deux domaines d’origine. C’est par le domaine nouveau que cette pensée passe de l’un à l’autre. Le monde ne la demande pas : le système est seul à l’avoir, et la pense, à certains pas, à la place de celle que le monde présente. Une notion créée restée seule, hors de tout domaine, ne fait naître aucun besoin."],
        ]),
        h("p", { text: "Son sort se joue comme celui d’une liaison trouvée. La projection juge d’abord le pont, ses deux travées ensemble : s’il vaut son entretien, un chantier s’ouvre, et elle juge ensuite une à une les travées vers les autres notions dont l’idée est née. Sinon l’idée reste en réserve, sans route, donc sans frais ; elle sera réexaminée quand une articulation pénible reviendra entre les domaines qu’elle touche. Une idée restée " + G0.memoireIdee + " tours sans aucune route est oubliée." }),
        I ? mesure("Dans le monde de départ, " + milliers(I.creations) + " notions naissent par monde en " + P.tours + " tours : " + milliers(I.creationsTatonnement) + " en tâtonnant, " + milliers(I.creationsExploration) + " en explorant, " + milliers(I.creationsDivagation) + " en divaguant. " + milliers(I.gardees) + " reçoivent une route (" + milliers(I.gardeesTatonnement) + ", " + milliers(I.gardeesExploration) + " et " + milliers(I.gardeesDivagation) + "). En moyenne, " + milliers(I.ideesReliees) + " idées sont reliées au réseau, et " + fr(100 * I.parIdee, 1) + " % des pensées passent par l’une d’elles au moins. À la fin, une idée reliée a " + fr(I.traveesParIdee, 1) + " routes en moyenne, et " + fr(100 * I.ideesATrois, 0) + " % en ont trois ou plus. Retirer la création " + lire(refV("sans-creation")) + " ; ne plus créer en tâtonnant " + lire(refV("creation-libre")) + " ; faire naître les idées simples ponts, sans les relier aussitôt aux autres notions dont elles sont nées, " + lire(refV("idees-ponts")) + "." + (I.domainesNes != null ? " Il se forme " + fr(I.domainesNes, 1) + " domaines nouveaux par monde, et il en reste " + fr(I.domainesFin, 1) + " à la fin ; ne pas laisser les notions créées former de domaine " + lire(refV("sans-domaines")) + "." + (I.partPropre != null ? " Des besoins naissent dans ces domaines : " + fr(I.besoinsPropresFin, 1) + " sont en vie à la fin, et " + fr(100 * I.partPropre, 1) + " % des pensées du système en viennent. Une de leurs articulations coûte " + fr(I.coutPropre, 2) + ", contre " + fr(I.coutMonde, 2) + " pour une pensée du monde. À la fin, " + fr(I.routesDomaines, 1) + " paires de notions d’un même domaine nouveau sur " + fr(I.pairesDomaines, 1) + " ont une route. Couper ces besoins " + lire(refV("sans-besoins-domaines")) + "." : "") : "")) : null,
        h("p", { text: "La limite est importante. Dans la maquette, une idée n’est qu’un relais : elle ne vaut que par les articulations qu’elle raccourcit. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle : le monde ne demande que ce qu’il connaît. Seules les notions qu’une spécialité apprend font naître des besoins. Ce qu’une idée apporte de plus dans un esprit, la maquette ne le compte pas." }),
      ]),
      aide("regulation", "Qu’est-ce que la régulation : dosage, curiosité, métacognition ?", [
        h("p", { text: "C’est la troisième couche du modèle : ce qui règle la circulation et les chantiers. Dans la maquette, six régulateurs travaillent en permanence, chacun avec sa case à cocher. Le sixième, la pondération de l’ébullition, a sa propre section plus bas." }),
        liste("ul", [
          [h("b", { text: "Dosage. " }), "La part libre suit le contexte. Quand les articulations coûtent plus cher que d’habitude, les chemins connus ne suffisent pas : le système cherche davantage, jusqu’au double. Quand tout va mieux que d’habitude, il cherche moins, jusqu’à moitié."],
          [h("b", { text: "Méta-apprentissage. " }), "À chaque tour, il compare ce que chaque forme d’activité libre a rapporté (la valeur des chantiers ouverts grâce à elle) à ce qu’elle a coûté. Sa part monte ou descend de 10 %. Elle ne descend jamais sous un quart du réglage de départ : c’est la part réservée aux pistes qui ne paient pas de mine."],
          [h("b", { text: "Curiosité. " }), "Une articulation jamais vue, une articulation qui coûte tout autre chose que la dernière fois, une trouvaille : chacun éveille la curiosité pour les domaines concernés, et elle retombe en quelques tours. L’exploration et la divagation vont de préférence là où elle est vive."],
          [h("b", { text: "Métacognition. " }), "Le système juge ses propres jugements. Il compare ce qu’une route construite donne à ce que sa projection en attendait, et corrige ses projections suivantes. Et après " + G0.seuilVain + " essais manqués entre deux domaines, il cesse d’y chercher une liaison directe : il a reconnu qu’il tournait en rond."],
          [h("b", { text: "Métaplasticité. " }), "Une route neuve s’élargit vite, une route éprouvée lentement."],
        ]),
        h("p", { text: "La consolidation, elle, appartient à la première couche : une route qui a beaucoup servi devient solide. Elle s’érode jusqu’à cinq fois moins vite et échappe à quatre revues sur cinq. Si elle ne sert plus, sa solidité retombe en " + G0.tauSol + " tours : protéger n’est pas figer." }),
        REF && REF.variantes ? mesure("Retirer toute la régulation " + lire(refV("sans-regulation")) + ". Régulateur par régulateur : sans méta-apprentissage, cela " + lire(refV("sans-metaapprentissage")) + " ; sans métacognition, cela " + lire(refV("sans-metacognition")) + " ; sans dosage, cela " + lire(refV("sans-dosage")) + " ; sans curiosité, cela " + lire(refV("sans-curiosite")) + " ; sans métaplasticité, cela " + lire(refV("sans-metaplasticite")) + " ; sans pondération de l’ébullition, cela " + lire(refV("sans-ponderation")) + ". Sans consolidation, cela " + lire(refV("sans-consolidation")) + ".") : null,
        RG ? h("p", { text: "Ce que le système a appris pendant les mesures : la dose moyenne de sa part libre vaut " + fr(RG.dose, 2) + " fois le réglage de départ ; ses routes construites donnent " + fr(RG.calib, 2) + " fois ce que ses projections en attendaient ; il a cessé de chercher une liaison directe entre " + milliers(RG.renoncements) + " paires de domaines." }) : null,
        h("p", { text: "À lire avec réserve. Plusieurs de ces régulateurs ne changent rien de mesurable ici, et la raison tient au monde simulé : les besoins qui disparaissent ne reviennent pas, ce qui laisse peu de rôle à la consolidation ; et rien n’y presse jamais, alors que le dosage sert surtout quand le temps manque." }),
      ]),
      aide("ebullition", "Qu’est-ce que la jauge d’ébullition ? Que fait la pondération ?", [
        h("p", { text: "L’ébullition intellectuelle, c’est l’activité qui cherche et qui invente : ce que le système tente, ce qu’il trouve, ce qu’il crée, ce qu’il met en chantier, et ce qui le surprend. La jauge la lit en permanence, de 0 (calme plat) à 100 (bouillonnement). Elle réunit cinq signes, chacun avec son poids :" }),
        liste("ul", MQ_SIGNES.map((q) => [h("b", { text: q[1] + ", " + pcent(S0.poidsEbullition[q[0]]) + ". " }), q[2].charAt(0).toUpperCase() + q[2].slice(1) + ". Vaut 50 sur 100 à " + q[3](G0.refEbullition[q[0]]) + "."])),
        h("p", { text: "Chaque signe est noté de 0 à 100 : 50 quand il est à sa référence, 75 au triple, 25 au tiers. La jauge est la moyenne de ces notes, pondérée par les poids. Elle est lissée sur " + G0.tauEbullition + " tours : elle ne sursaute pas à chaque pensée. Les références sont calibrées pour que le modèle complet se lise à 50 en moyenne dans le monde de départ." }),
        h("p", { text: "La pondération est un régulateur de la troisième couche. Elle tient la jauge dans une zone autour d’un niveau visé (" + S0.niveauEbullition + " ± " + S0.toleranceEbullition + " au départ). Au-dessus de la zone, elle tempère toute la part libre d’un même facteur : tâtonner, explorer, divaguer, créer. En dessous, elle la relance. Dans la zone, elle laisse faire. Elle peut diviser la part libre par dix, ou la multiplier par huit." }),
        EB ? mesure("Dans le monde de départ, la jauge du modèle complet vaut " + fr(EB.moyenne, 0) + " en moyenne, et monte jusqu’à " + fr(EB.max, 0) + " après les premiers tours. Dans d’autres variantes : " + ["habitudes", "sans-creation", "sans-tatonnement", "sans-reserve", "sans-regulation"].map((id) => refV(id)).filter((v) => v && v.eb != null).map((v) => v.nom.charAt(0).toLowerCase() + v.nom.slice(1) + ", " + fr(v.eb, 0)).join(" ; ") + ". Retirer la pondération " + lire(refV("sans-ponderation")) + ".") : null,
        REF && REF.niveaux && REF.niveaux.length ? [h("p", { text: "Que se passe-t-il si l’on force le niveau ? Ici la pondération tient la jauge à un niveau visé, à 5 points près, du plus calme au plus bouillonnant. La dernière colonne compare la dépense à celle du système sans pondération, qui trouve son niveau tout seul." }), figNiveaux(),
          h("p", { class: "muted", text: "Jauge obtenue : la pondération ne peut pas tout. Elle ne fait pas descendre la jauge sous ce que l’étonnement et les chantiers entretiennent, ni monter au-delà de ce que huit fois plus de part libre produit. " + P.mondesBalayages + " mondes de " + P.notions + " notions par ligne." })] : null,
        REF && REF.gardefou && REF.gardefou.length ? h("p", null, h("b", { text: "À quoi sert-elle ? " }), "À rattraper une part libre mal réglée. " + REF.gardefou.map((x) => x.nom + " : sans pondération la jauge se lit à " + fr(x.sansEb, 0) + ", avec elle à " + fr(x.avecEb, 0) + ", et la pondération " + lire({ ecart: x.ecart, err: x.err })).join(". ") + ".") : null,
        h("p", { text: "À lire avec réserve. Les poids et les références sont des choix de ma part : 50 n’est pas le « bon » niveau en soi, c’est celui où ce système se place de lui-même dans ce monde. La jauge mesure une quantité d’activité, pas sa fécondité : une ébullition peut être stérile. Et la pondération ne sait rien de ce que l’ébullition rapporte ; c’est le méta-apprentissage qui en juge, forme par forme. Les curseurs du bloc « L’ébullition intellectuelle » permettent de changer le niveau visé, la tolérance et les poids." }),
      ]),
      aide("largeur", "Qu’est-ce que la largeur ? Qu’est-ce que l’effort ?", [
        h("p", { text: "La largeur d’une route va de 0 à 4. Elle grandit quand la route sert (c’est la plasticité) et diminue quand elle ne vaut plus ce qu’elle coûte à entretenir. Plus une route est large, moins elle coûte à traverser :" }),
        figLargeur(),
        h("p", { text: "L’effort est l’unité de mesure de toute la maquette. L’effort d’une pensée est la somme des efforts de toutes ses articulations : chaque route traversée, plus ce que coûte la traversée des carrefours chargés." }),
      ]),
      aide("budget", "Que coûte une route ? La largeur, le forfait, le plafond", [
        h("p", { text: "Garder une route coûte, qu’elle serve ou non. Elle coûte deux choses par tour : sa largeur (" + fr(S0.prixLargeur, 2) + " d’effort par unité de largeur) et un forfait pour sa seule existence (" + fr(S0.forfait, 2) + " par route). Une autoroute (largeur 4) coûte donc " + fr(4 * S0.prixLargeur + S0.forfait, 2) + " par tour, un sentier (largeur 1) " + fr(S0.prixLargeur + S0.forfait, 2) + ". Cette dépense est comptée avec l’effort des tâches." }),
        h("p", { text: "Le prix de la largeur décide de la largeur. Par rapport à un sentier, une autoroute fait gagner " + fr(gainAuto) + " d’effort à chaque passage et coûte " + fr(3 * S0.prixLargeur, 2) + " de plus par tour : elle n’est rentable que si elle sert plus d’une fois par tour. D’où la règle de départ, « au juste prix » : chaque route est jugée seule. Elle s’élargit à l’usage tant que sa largeur supplémentaire rapporte plus qu’elle ne coûte, et elle rétrécit dans le cas contraire. Voici la largeur qu’il vaut la peine de garder, selon ce que la route sert :" }),
        refs.juste,
        h("p", { text: "Le forfait décide d’autre chose : garder la route, ou la fermer. Régulièrement, le système passe ses routes en revue. Pour chacune, il compare ce qu’elle fait gagner (son trafic, multiplié par le détour qu’elle évite) à ce qu’elle coûte (largeur et forfait). Si elle coûte nettement plus, il la ferme, et le trafic prend le détour. La liaison n’est pas oubliée : elle va en réserve. Une exception, au réglage de départ : la route d’un lien de base. Elle peut rétrécir jusqu’à un sentier, pas se fermer." }),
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
        [h("b", { text: "Créer aussi en tâtonnant. " }), "Quand il bute sur une articulation qui revient et que la liaison directe est impossible, le système peut former une notion qui tient ensemble ce que la pensée articulait à cet endroit."],
        [h("b", { text: "Articuler une idée dès sa naissance. " }), "Une idée qui reçoit ses deux premières routes se relie aussitôt, si cela en vaut la peine, aux autres notions dont elle est née. Décochée, elle naît simple pont entre deux notions, et les autres ne s’y relient que plus tard."],
        [h("b", { text: "Fermeture de routes. " }), "Il ferme une route quand elle coûte plus que le détour qu’elle évite. Elle fait partie de la règle « au juste prix »."],
        [h("b", { text: "Projection et chantiers. " }), "Il calcule ce qu’une liaison trouvée, ou une idée, rapporterait une fois construite. Si cela vaut le coup, il la construit sans attendre le trafic."],
        [h("b", { text: "Réserve. " }), "Il se souvient des liaisons trouvées mais pas construites, des routes qu’il a fermées et des idées qui n’ont pas encore servi, sans payer de route pour elles. Sans elle, il les oublie et doit les retrouver."],
        [h("b", { text: "Anticipation. " }), "Il se sert des indices pour chercher et construire avant qu’un besoin apparaisse."],
        [h("b", { text: "Plasticité. " }), "Ce qui sert s’élargit. Décochée, le réseau reste figé."],
      ])]),
      aide("mesure", "Que mesure-t-on ?", [
        h("p", { text: "Un seul chiffre compte : la dépense par pas, c’est-à-dire tout l’effort que le système dépense en moyenne pour une pensée. Plus elle est basse, mieux le réseau est organisé. Elle additionne quatre postes :" }),
        lex([
          ["Tâches", "L’effort des articulations demandées : les routes, et les carrefours chargés."],
          ["Libre", "L’effort de l’activité libre : essais, marches, notions créées."],
          ["Chantiers", "L’effort dépensé à construire, et à calculer ce qui mérite de l’être."],
          ["Entretien", "Ce que coûtent les routes gardées : leur largeur, plus un forfait par route."],
        ]),
        h("p", { text: "Le témoin est un système jumeau qui vit la même histoire sans aucune activité libre : il consacre tout aux pensées demandées, et ne crée donc aucune notion. L’écart dit ce que la part libre rapporte, une fois payé ce qu’elle coûte. −5 % : votre système dépense 5 % de moins que lui." }),
        h("p", { text: "On peut aussi lire le tableau des postes autrement. Si l’on considère que l’activité libre existe de toute façon, comme dans un cerveau qui ne s’arrête jamais, il faut comparer les colonnes sans la colonne « Libre »." }),
      ]),
      aide("essais", "Six essais pour voir par vous-même", [liste("ol", [
        ["Lancez en vitesse lente : chaque pensée s’allume en entier, toutes ses notions en bleu et toutes ses articulations à la fois. Puis passez en rapide et laissez tourner une trentaine de tours : des routes vertes apparaissent, des points orange se relient au-dessus de la surface, le foyer se déplace. ", h("span", { class: "row" }, bt("Voir les pensées une à une", { lancer: 0 }), bt("Lancer en rapide", { lancer: 2 }))],
        ["Forcez l’ébullition, vers le haut puis vers le bas, et suivez la jauge et l’écart avec le témoin. ", h("span", { class: "row" }, bt("Viser 80", { ponderation: true, niveau: 80, tolerance: 5 }), bt("Viser 20", { ponderation: true, niveau: 20, tolerance: 5 }), bt("Réglage de départ", { ponderation: true, niveau: S0.niveauEbullition, tolerance: S0.toleranceEbullition }))],
        ["Levez les limites des carrefours, puis remettez-les : sans elles, le trafic se concentre sur quelques gros carrefours. ", h("span", { class: "row" }, bt("Sans limite", { carrefours: false }), bt("Carrefours limités", { carrefours: true }))],
        ["Empêchez la création de notions, puis rétablissez-la, et suivez l’écart avec le témoin. ", h("span", { class: "row" }, bt("Aucune création", { creation: 0 }), bt("Réglage de départ", { creation: S0.creation }))],
        ["Coupez toute la régulation : la part libre reste alors fixe, et les projections ne sont plus corrigées. ", h("span", { class: "row" }, bt("Sans régulation", { regulation: false }), bt("Avec régulation", { regulation: true }))],
        ["Passez à l’élagage dur sous un plafond serré : des routes disparaissent et la courbe de dépense monte. ", h("span", { class: "row" }, bt("Élagage dur, plafond 3", { entretien: "elagage", plafond: 3 }), bt("Revenir au juste prix", { entretien: "juste", plafond: S0.plafond }))],
      ])]));
  }

  /* ---- l'activité : la pensée qui vient de passer, et la dernière activité libre ---- */
  /* À quel point les domaines d'une pensée sont éloignés : 1, tous liés par la carte ; 2, l'un n'est qu'à deux pas ; 3, l'un n'a aucun lien avec les autres. */
  const ecartDomaines = (notions) => {
    const m = mq.monde, doms = domainesDe(notions), S = m.savoir;
    // un savoir tient aux domaines de sa spécialité : ses notions s'y appuient
    const lies = (a, b) => m.lienDe.has(a < b ? a * m.D + b : b * m.D + a) || (!!S && ((a === S.domaine && S.attaches.includes(b)) || (b === S.domaine && S.attaches.includes(a))));
    let pire = 0;
    for (let x = 1; x < doms.length; x++) { let mieux = 3; for (let y = 0; y < x; y++) { const a = doms[x], b = doms[y]; mieux = Math.min(mieux, lies(a, b) ? 1 : m.deuxPas[a].includes(b) ? 2 : 3); } pire = Math.max(pire, mieux); }
    return pire;
  };
  const direEcart = (notions) => ["", ", domaines liés entre eux", ", pensée lointaine : un de ses domaines n’est qu’à deux pas des autres", ", pensée très lointaine : un de ses domaines n’a aucun lien avec les autres"][ecartDomaines(notions)];
  const lienCarte = (i, j) => mq.relDe.get(Math.min(i, j) * mq.monde.n + Math.max(i, j));
  const complexite = (notions, liens) => { const doms = domainesDe(notions), crees = notions.filter(estIdee).length; return notions.length + " notions " + (doms.length > 1 ? "de " + doms.length + " domaines" : "d’un même domaine") + " (" + doms.map(nomDomaine).join(", ") + ")" + (crees ? ", dont " + crees + (crees > 1 ? " notions créées" : " notion créée") : "") + " · " + liens.length + (liens.length > 1 ? " articulations" : " articulation"); };
  /* Ce qu'une pensée a traversé en plus de ses propres notions, et combien de ses articulations ont dû faire un détour. */
  function traversee(notions, trajets) {
    const dans = new Set(notions), passage = new Set(), idees = new Set();
    let detours = 0, voies = 0;
    for (const tr of trajets) { voies += tr.noeuds.length - 1; if (tr.noeuds.length > 2) detours++; for (const x of tr.noeuds) if (!dans.has(x)) { passage.add(x); if (estIdee(x)) idees.add(x); } }
    return { passage: [...passage], idees: [...idees], detours, voies };
  }
  /* La notion à laquelle une pensée revient le plus : celle qui tient au plus grand nombre d'autres (s'il y en a une qui se détache). */
  function pivotDe(liens) {
    const deg = new Map();
    for (const l of liens) for (const x of l) deg.set(x, (deg.get(x) || 0) + 1);
    let best = -1, bd = 0;
    for (const [x, d] of deg) if (d > bd) { bd = d; best = x; }
    return bd >= 3 ? { i: best, deg: bd } : null;
  }
  const direTraversee = (v, nb) => (nb - v.detours) + " par une route directe, " + v.detours + " par un détour · " + v.voies + " routes parcourues · " + (v.passage.length ? v.passage.length + (v.passage.length > 1 ? " notions de passage" : " notion de passage") + (v.idees.length ? ", dont " + (v.idees.length > 1 ? v.idees.length + " idées créées" : "une idée créée") : "") : "aucune notion de passage");
  function mqActivite() {
    const r = mq.refs, d = mq.derniere, s = mq.sys;
    if (!d) { r.activite.replaceChildren(h("p", { class: "muted", text: "Rien pour l’instant. Lancez la simulation, ou avancez d’un pas." })); return; }
    const so = d.sortie, t = so.tache || d.ev.tache, l = mq.libre, v = traversee(t.notions, so.trajets), pv = pivotDe(t.liens);
    const vivante = so.trajets.every((tr) => tr.noeuds.every((i) => i < s.n || s.cree.has(i)));
    const suite = (x) => (x.trouvee ? "liaison trouvée." : x.idee ? "liaison impossible. Une notion nouvelle est née de ce rapprochement : l’idée « " + x.idee + " »." : "liaison impossible.");
    r.activite.replaceChildren(...[
      h("p", null, h("b", { raw: "Tenir ensemble " + enumerer(t.notions, 8) }), h("span", { raw: " · " + complexite(t.notions, t.liens) + (so.propre != null ? ", née d’un domaine nouveau" : direEcart(t.notions)) + (t.type === "inedite" ? ", pensée inédite" : t.type === "recente" ? ", besoin récent" : "") + (t.focal ? ", pensée du foyer" : "") + (so.savoir >= 0 ? ", née d’une notion apprise" : "") })),
      vivante ? figPensee(t.notions, t.liens, so.trajets) : null,
      so.savoir >= 0 ? h("p", { class: "muted", text: "Cette pensée est née de " + cite(so.savoir) + ", une notion de son savoir : " + (mq.qui ? mq.qui.un : "lui") + " est seul à l’avoir." }) : null,
      so.propre != null ? h("p", { class: "muted", text: "Cette pensée est née d’un domaine que ce système a formé" + (neDe(so.propre) ? ", « " + nomDomaineNe(neDe(so.propre)) + " »" : "") + " : il est seul à l’avoir. Il l’a pensée à la place de celle que le monde présentait à ce pas ; le témoin, lui, a pensé celle du monde." }) : null,
      mq.appris && mq.monde.t - mq.appris.t <= 2 * mq.monde.tour ? h("p", { class: "muted", text: "Il y a " + (mq.monde.t - mq.appris.t) + " pas, il a appris " + mq.appris.notions.map((z) => cite(z) + ", appuyée sur " + appuisDe(z).map(cite).join(" et ")).join(" ; ") + ". Des besoins en naissent." }) : null,
      h("p", { class: "muted", text: (pv ? "La pensée revient " + pv.deg + " fois à " + cite(pv.i) + ", " + direRang(pv.i) + ". " : "") + "Effort " + fr(so.effort) + " pour " + so.trajets.length + (so.trajets.length > 1 ? " articulations : " : " articulation : ") + direTraversee(v, so.trajets.length) + "." }),
      d.ev.indice ? h("p", { class: "muted", text: "Indice : une pensée à venir, qui articulera " + cite(d.ev.indice.a) + " et " + cite(d.ev.indice.b) + ", est annoncée." }) : null,
      l ? h("p", { class: "muted", text: "Dernière activité libre, il y a " + (mq.monde.t - l.t) + " pas : " + (l.marche ? "une marche partie de " + l.noms[0] + " et arrivée à " + l.noms[1] + ", en passant par " + (l.longueur - 1) + (l.longueur > 2 ? " autres notions" : " autre notion") + (l.essai ? ", puis un rapprochement de ces deux notions : " + suite(l) : ", sans suite : ce rapprochement était déjà connu.") : "un essai entre " + l.noms[0] + " et " + l.noms[1] + " : " + suite(l)) }) : null,
    ].filter(Boolean));
  }
  function mqBesoins() {
    const m = mq.monde, r = mq.refs, t = m.t, appris = m.savoir ? m.actives.filter((q) => q.savoir != null) : [], propres = mq.sys.propres.filter((q) => t >= q.naissance);
    const parPoids = (l) => l.slice().sort((x, y) => MQ.poidsDe(y, t) - MQ.poidsDe(x, t)).slice(0, 12);
    r.etat.textContent = typo(m.actives.length + " besoins du monde en vie, " + m.attente.length + " à naître, annoncés par des indices." + (m.savoir ? " " + appris.length + " sont nés d’une notion apprise." : "")
      + (propres.length ? " En plus, " + propres.length + (propres.length > 1 ? " besoins sont nés" : " besoin est né") + " d’un domaine nouveau : ce système est seul à " + (propres.length > 1 ? "les" : "l’") + " avoir." : "") + " Depuis le début : " + m.naissances + " naissances, " + m.morts + " disparitions.");
    const cle = [mq.graine, mq.taille, m.foyer, m.actives.length, appris.length, propres.length, propres.length ? propres[propres.length - 1].id : 0, Math.floor(enTours(t) / 2)].join("|");
    if (cle === mq.cleBesoins && r.besoins.firstChild) return;
    mq.cleBesoins = cle;
    const liste = parPoids(m.actives.filter((q) => q.domaines.includes(m.foyer)));
    r.besoins.replaceChildren(h("div", { class: "idx" },
      h("div", { class: "grp" }, h("h3", { raw: "Foyer du moment · " + nomDomaine(m.foyer) + " · " + liste.length + " besoins" }), liste.map(piluleBesoin)),
      appris.length ? h("div", { class: "grp" }, h("h3", { raw: "Nés d’une notion apprise · " + appris.length }), parPoids(appris).map(piluleBesoin)) : null,
      propres.length ? h("div", { class: "grp" }, h("h3", { raw: "Nés d’un domaine nouveau · " + propres.length }), parPoids(propres).map(piluleBesoin)) : null,
      h("p", { class: "muted", text: "Chaque besoin est une pensée : des notions à tenir ensemble, et une toile d’articulations entre elles. Cliquez-en un pour voir sa toile et comment le système s’y prendrait. Le foyer change en moyenne tous les " + m.p.dureeFocus + " tours." + (appris.length ? " Un besoin marqué « savoir » est né d’une notion apprise : il la réunit à ses deux appuis et à d’autres notions de la spécialité." : "")
        + (propres.length ? " Un besoin marqué « domaine nouveau » est né d’un domaine que ce système a formé avec ses notions créées : il les réunit aux notions dont elles sont nées. Le monde ne le demande pas, et le témoin ne l’a pas : à certains pas, ce système y pense à la place de la pensée que le monde présente." : "") })));
  }
  /* Ce que ferait un système d'un besoin, maintenant : chaque articulation par le chemin le moins coûteux. */
  function parcoursDe(s, q) {
    let cout = 0;
    const trajets = [];
    for (const l of q.liens) { const v = MQ.chemin(s, l[0], l[1], -1, false); cout += v.cout; trajets.push({ a: l[0], b: l[1], noeuds: v.noeuds, liens: v.liens, cout: v.cout }); }
    return { cout, trajets };
  }
  function ficheTache(id) {
    const m = mq.monde, q = besoinDe(id);
    if (!q) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("div", { class: "eyebrow" }, "Besoin disparu"), h("h2", { text: "Ce besoin n’existe plus" }), h("p", { class: "lead", text: +id < 0 ? "Ce besoin était né d’un domaine nouveau. Il s’est éteint, ou son domaine s’est défait." : "Le monde a changé depuis : ce besoin a disparu, un autre l’a remplacé ailleurs." }));
    const G = q.propre ? neDe(q.ne) : null;
    const va = parcoursDe(mq.sys, q), vb = q.propre ? null : parcoursDe(mq.temoin, q), ta = traversee(q.notions, va.trajets), tb = vb ? traversee(q.notions, vb.trajets) : null;
    const degre = new Map();
    for (const l of q.liens) for (const x of l) degre.set(x, (degre.get(x) || 0) + 1);
    const centre = q.notions.slice().sort((x, y) => degre.get(y) - degre.get(x))[0];
    const sorte = (a, b) => (estIdee(a) && estIdee(b) ? " · deux notions du domaine nouveau" : estIdee(a) || estIdee(b) ? " · une notion créée et une notion dont elle est née"
      : (m.dom[a] !== m.dom[b] ? " · entre deux domaines" + (lienCarte(a, b) ? (lienCarte(a, b).base ? " (lien de base)" : " (rapprochement)") : "") : "") + (estAppui(a, b) ? " · une notion apprise et son appui" : ""));
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, (q.propre ? "Besoin né d’un domaine nouveau · " : q.savoir != null ? "Besoin né d’une notion apprise · " : "Besoin habituel · ") + complexite(q.notions, q.liens) + (q.propre ? "" : direEcart(q.notions))),
      h("h2", { text: "Tenir ensemble " + enumerer(q.notions, 8) }),
      h("p", { class: "lead", text: (m.t < q.naissance ? "Cette pensée n’est pas encore née : elle est annoncée par des indices." : "Née il y a " + fr(enTours(m.t - q.naissance), 0) + " tours. Elle disparaîtra dans " + fr(enTours(q.fin - m.t), 0) + " tours, ce que le système ignore.") + " Sa notion la plus articulée, " + cite(centre) + ", tient à " + degre.get(centre) + (degre.get(centre) > 1 ? " autres." : " autre.") + (q.savoir != null ? " Elle est née de " + cite(q.savoir) + ", une notion de son savoir : " + (mq.qui ? mq.qui.un : "lui") + " est seul à l’avoir." : "") }),
      q.propre ? h("p", null, "Elle est née dans ", G ? h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche de ce domaine", onclick: () => select({ t: "domaine", id: String(MQ_NES + G.cle) }) }, "✦ " + nomDomaineNe(G)) : "un domaine nouveau", ", un domaine que ce système a formé avec ses notions créées. Le monde ne la demande pas : il est seul à l’avoir. Quand elle se présente, il la pense à la place de la pensée que le monde présentait à ce pas. C’est par les notions de ce domaine qu’elle relie ses deux domaines d’origine : " + nomDomaine(q.domaines[0]) + " et " + nomDomaine(q.domaines[1]) + ".") : null,
      h("div", { class: "bloc note" }, h("h3", { raw: "Sa toile, si elle se présentait maintenant · tour " + fr(enTours(m.t), 1) }),
        figPensee(q.notions, q.liens, va.trajets),
        lex([["Votre système", "effort " + fr(va.cout) + " · " + direTraversee(ta, q.liens.length)], ["Témoin", vb ? "effort " + fr(vb.cout) + " · " + direTraversee(tb, q.liens.length) : "il n’a pas ces notions : il ne peut pas avoir cette pensée"]]),
        ta.idees.length ? h("p", { class: "muted", text: "Votre système passe par " + (ta.idees.length > 1 ? "des notions qu’il a créées" : "une notion qu’il a créée") + " : " + ta.idees.map(nomCourt).join(", ") + "." }) : null),
      h("p", { text: "Sur le schéma, les notions de la pensée sont en bleu et les routes que votre système prendrait sont mises en évidence. Elles changent quand le réseau change : relancez la simulation, puis rouvrez cette fiche." }),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses articulations · " + q.liens.length }), h("div", { class: "scores" }, va.trajets.map((tr) => [
        h("span", { raw: nomCourt(tr.a) + " — " + nomCourt(tr.b) + sorte(tr.a, tr.b) }),
        h("span", { raw: (tr.noeuds.length > 2 ? "par " + tr.noeuds.slice(1, -1).map(nomCourt).join(", ") : "route directe") + " · effort " + fr(tr.cout) })]))),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses notions · " + q.notions.length }), h("div", { class: "idx" }, h("div", { class: "grp" }, q.notions.map((i) => h("button", { class: "pill", type: "button", title: "S’articule avec " + degre.get(i) + (degre.get(i) > 1 ? " autres notions" : " autre notion") + " dans cette pensée", onclick: () => select({ t: "notion", id: String(i) }) }, nomNotion(i), h("span", { class: "muted", raw: " · " + degre.get(i) })))),
        h("p", { class: "muted", text: "Le chiffre dit avec combien d’autres notions chacune s’articule dans cette pensée." }))));
  }
  /* ---- comparer les variantes : les résultats de référence ---- */
  const MQ_GROUPES = [
    ["Création et activité libre", ["sans-creation", "creation-libre", "idees-ponts", "sans-domaines", "sans-besoins-domaines", "sans-tatonnement", "sans-exploration", "sans-divagation", "habitudes"]],
    ["Régulation (couche 3)", ["sans-regulation", "sans-metaapprentissage", "sans-metacognition", "sans-ponderation", "sans-dosage", "sans-curiosite", "sans-metaplasticite"]],
    ["Projection, réserve, anticipation", ["sans-projection", "sans-reserve", "sans-anticipation"]],
    ["Carrefours", ["sans-carrefours"]],
    ["Entretien", ["sans-fermeture", "base-fermable", "proportionnel", "selectif", "egal", "elagage"]],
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
    assemblage: [["sans-creation", "Sans création de notions nouvelles"], ["idees-ponts", "Avec des idées qui naissent simples ponts entre deux notions"]],
    ebullition: [["sans-ponderation", "Sans pondération de l’ébullition"], ["habitudes", "Sans aucune activité libre"]],
    representations: [["sans-creation", "Sans création de notions nouvelles"]],
    connexions: [["sans-carrefours", "Sans limite aux carrefours"], ["base-fermable", "Si les liens de base peuvent se fermer faute d’usage"]],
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
      MQ_LIBRES[f.id] && REF.mondes ? h("p", { text: "Ces écarts valent pour le monde de départ, où tous les liens de base de la carte sont déjà des routes. Ils changent selon le monde : les tableaux « selon le monde » de la maquette donnent les autres cas." }) : null,
      f.id === "connexions" || f.id === "routage" || f.id === "budget" ? h("p", { text: "Un carrefour ne peut ni traiter ni distribuer sans limite. Lever ces limites fait baisser la dépense : ce sont elles qui obligent le réseau à se répartir sur beaucoup de notions." }) : null,
      f.id === "connexions" && refV("base-fermable") ? h("p", { text: "Laisser se fermer les liens de base " + lire(refV("base-fermable")) + ". Le modèle les garde quand même : avoir les deux notions, c’est déjà avoir le lien. C’est une prémisse, pas un résultat de la maquette." }) : null,
      f.id === "assemblage" && REF.pensees && REF.pensee ? h("p", { text: "Dans la maquette, une pensée réunit " + fr(REF.pensee.notions, 1) + " notions en moyenne, de " + fr(REF.pensee.domaines, 1) + " domaine, par " + fr(REF.pensee.articulations, 1) + " articulations, et en traverse " + fr(REF.pensee.passages, 1) + " autres. À trafic égal, la dépense par articulation va de " + fr(Math.min(...REF.pensees.map((x) => x.parArticulation)), 2) + " à " + fr(Math.max(...REF.pensees.map((x) => x.parArticulation)), 2) + " selon que les pensées sont des paires, des files, des arbres ou des toiles : le tableau « Qu’est-ce qu’une pensée ? » de la maquette donne le détail." }) : null,
      f.id === "ebullition" && REF.ebullition ? h("p", { text: "La jauge du modèle complet vaut " + fr(REF.ebullition.moyenne, 0) + " sur 100 en moyenne dans le monde de départ. Tenir la jauge à un autre niveau coûte : le tableau « Qu’est-ce que la jauge d’ébullition ? » de la maquette donne les chiffres. La pondération sert surtout quand la part libre est mal réglée." }) : null,
      h("p", { class: "muted", text: "Écart au modèle complet, sur " + REF.protocole.mondes + " mondes simulés de " + REF.protocole.notions + " notions. Un + veut dire que la variante dépense plus que le modèle complet. Un jouet : il dit dans quelles conditions un mécanisme paie, pas que le modèle est vrai. Il ne voit pas ce qu’une trouvaille pourrait faire naître." }));
  }

  /* ---- fiches ---- */
  const cleVoie = (s, e) => String(s.la[e] * s.N + s.lb[e]);
  /* De quels domaines viennent les unités d'une notion ? « 4 du domaine Boulangerie, 2 du domaine Fromagerie ». */
  function origineUnites(i) {
    const m = mq.monde, parDom = new Map();
    for (const u of MQ.unitesDe(mq.sys, i)) { const d = u >= m.D * m.uD ? -1 : Math.floor(u / m.uD); parDom.set(d, (parDom.get(d) || 0) + 1); }      // −1 : l'unité d'un domaine né de notions créées
    return [...parDom].sort((a, b) => b[1] - a[1]).map((x) => (x[0] < 0 ? x[1] + " d’un domaine nouveau, né de notions créées" : x[1] + " du domaine " + nomDomaine(x[0]))).join(", ");
  }
  /* Ce qui porte une notion, ce qu'elle traite et ce qu'elle distribue. */
  function etatNoeud(i) {
    const s = mq.sys, o = mq.o, charge = MQ.chargeDe(s, i), m = mq.monde;
    // avec combien de notions différentes les besoins en vie l'articulent-ils ?
    const partenaires = new Set();
    let besoins = 0;
    if (i < s.n) for (const q of m.actives.concat(mq.sys.propres)) { let dedans = false; for (const l of q.liens) { if (l[0] === i) { partenaires.add(l[1]); dedans = true; } else if (l[1] === i) { partenaires.add(l[0]); dedans = true; } } if (dedans) besoins++; }
    return h("div", { class: "scores" },
      i < s.n ? [h("span", null, "Centralité"), h("span", { raw: direRang(i).charAt(0).toUpperCase() + direRang(i).slice(1) })] : null,
      i < s.n ? [h("span", null, "Les pensées y reviennent"), h("span", { raw: fr(MQ.sollicitationsDe(s, i), 0) + " fois par tour · elle figure dans " + besoins + (besoins > 1 ? " besoins en vie" : " besoin en vie") + ", qui l’articulent avec " + partenaires.size + (partenaires.size > 1 ? " notions différentes" : " notion") })] : null,
      h("span", null, "Ce qui la porte"), h("span", { raw: MQ.unitesDe(s, i).length + " unités : " + origineUnites(i) }),
      h("span", null, "Trafic qu’elle traite"), h("span", { raw: passages(charge) + (o.carrefours ? " · capacité " + o.capTraitement + (charge > o.capTraitement ? " : saturée, chaque passage coûte " + fr(s.cn[i], 2) + " de plus" : "") : "") }),
      h("span", null, "Ce qu’elle distribue"), h("span", { raw: fr(s.lw[i], 1) + " de largeur de routes" + (o.carrefours ? " · limite " + o.capDistribution + (s.lw[i] > o.capDistribution - 0.5 ? " : atteinte" : "") : "") }));
  }
  /* Où en est un lien de la carte, pour le système : une route, un chantier, une liaison connue sans route, ou rien encore. */
  function etatLien(q) {
    const s = mq.sys, e = MQ.connue(s, q.i, q.j);
    // une route de départ que plus rien n'empruntait a pu être fermée : le lien reste connu, la route n'est plus entretenue
    return e === undefined ? "pas encore trouvé" : s.w[e] > 0 ? classeLargeur(s.w[e]).toLowerCase() + " · largeur " + fr(s.w[e], 1) : s.reste[e] > 0 ? "en chantier" : s.depart[e] ? "route fermée, lien toujours connu" : "trouvé, sans route";
  }
  /* Une ligne par lien de la carte : la notion d'ici, celle d'en face et son domaine, et où en est le lien. Un clic mène en face. */
  function lignesLiens(L, d, versDomaine) {
    const m = mq.monde;
    return h("div", { class: "rels" }, L.map((q) => {
      const ici = m.dom[q.i] === d ? q.i : q.j, la = ici === q.i ? q.j : q.i;
      return h("button", { class: "rel", type: "button", title: versDomaine ? "Ouvrir la fiche du domaine " + nomDomaine(m.dom[la]) : "Ouvrir la fiche de « " + nomMonde(la) + " »", onclick: () => select(versDomaine ? { t: "domaine", id: String(m.dom[la]) } : { t: "notion", id: String(la) }) },
        h("span", { class: "dot" }), h("span", { class: "nm", text: (versDomaine ? nomMonde(ici) + " — " : "") + nomMonde(la) + " · " + nomDomaine(m.dom[la]) }), h("span", { class: "vb", text: etatLien(q) }));
    }));
  }
  /* Un domaine : sa famille, ses notions de la plus centrale à la moins centrale, ses liens de base, les rapprochements
     que le système peut encore trouver, et où il en est. */
  function ficheDomaine(d) {
    const m = mq.monde, s = mq.sys, P = m.P;
    if (d >= MQ_NES) return ficheDomaineNe(d - MQ_NES);
    if (m.savoir && d === m.savoir.domaine) return ficheSavoir();
    if (!(d >= 0 && d < m.D)) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("h2", { text: "Domaine inconnu" }));
    const notions = Array.from({ length: P }, (_, x) => m.deRang[d * P + x]);
    const base = m.relations.filter((q) => q.base && (q.a === d || q.b === d)), rapp = m.relations.filter((q) => !q.base && (q.a === d || q.b === d));
    const trouves = rapp.filter((q) => MQ.connue(s, q.i, q.j) !== undefined).length;
    let dedans = 0, dehors = 0, versIdees = 0;
    for (const e of s.routes) { const a = s.la[e], b = s.lb[e], da = a < s.n && m.dom[a] === d, db = b < s.n && m.dom[b] === d; if (da && db) dedans++; else if (da || db) { if (a >= s.n || b >= s.n) versIdees++; else dehors++; } }
    const besoins = m.actives.filter((q) => q.domaines.includes(d));
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Domaine" + (nomFamille(d) ? " · " + nomFamille(d) : ""), m.foyer === d ? h("span", { class: "badge", text: "Foyer du moment" }) : null, mq.qui && m.zone[d] === 2 ? h("span", { class: "badge", text: "Spécialité" }) : mq.qui && m.zone[d] === 1 ? h("span", { class: "badge", text: "Alentours" }) : null),
      h("h2", { text: nomDomaine(d) }),
      h("p", { class: "lead", text: P + " notions, organisées autour de " + cite(notions[0]) + ". " + (m.moyeu[d] === notions[0] ? "Au départ, toutes ses routes partent d’elle." : "Au réglage actuel, ses routes de départ partent de " + cite(m.moyeu[d]) + ", une notion quelconque : le réseau doit se réorganiser autour de " + cite(notions[0]) + ".") + " " + base.length + (base.length > 1 ? " liens de base le rattachent" : " lien de base le rattache") + " à d’autres domaines" + (rapp.length ? ", et " + rapp.length + (rapp.length > 1 ? " rapprochements sont possibles" : " rapprochement est possible") + "." : ".") + (mq.qui ? (m.zone[d] === 2 ? " Ce domaine fait partie de la spécialité de celui qui pense ici, " + mq.qui.un + " : ses besoins y naissent bien plus qu’ailleurs." : m.zone[d] === 1 ? " Ce domaine est dans les alentours de la spécialité de celui qui pense ici, " + mq.qui.un + " : un lien de la carte l’y rattache." : " Ce domaine est loin de la spécialité de celui qui pense ici, " + mq.qui.un + " : peu de ses besoins y naissent.") : "") }),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses notions, de la plus centrale à la moins centrale" }), h("div", { class: "idx" }, h("div", { class: "grp" }, notions.map((i, x) => h("button", { class: "pill", type: "button", title: capitale(direRang(i)), onclick: () => select({ t: "notion", id: String(i) }) }, nomNotion(i), h("span", { class: "muted", raw: " · " + (x + 1) })))))),
      h("div", { class: "bloc note" }, h("h3", { raw: "Liens de base · " + base.length }),
        h("p", { class: "muted", text: "Avoir ces notions, c’est déjà avoir ces liens." + (m.p.ponts === "arbre" ? " Au réglage actuel, seuls ceux qu’il faut pour tout relier sont des routes au départ." : " Ce sont des routes dès le départ.") + (mq.o.baseOuverte ? " Faute d’usage, une de ces routes rétrécit jusqu’à un sentier, mais ne se ferme pas : ce qui va de soi reste relié." : " Au réglage actuel, une route que plus aucune pensée n’emprunte finit par être fermée, comme toute autre : le lien reste connu, et la route se rouvre quand un besoin revient.") + " À gauche la notion de ce domaine, à droite celle d’en face." }),
        lignesLiens(base, d, true)),
      rapp.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Rapprochements possibles · " + rapp.length }),
        h("p", { class: "muted", text: "Rien ne les impose. Le système ne les connaît pas au départ ; il en a trouvé " + trouves + " sur " + rapp.length + "." }),
        lignesLiens(rapp, d, true)) : null,
      h("div", { class: "scores" },
        h("span", null, "Routes dans le domaine"), h("span", { raw: dedans + " · " + (2 * (P - 1)) + " au départ" }),
        h("span", null, "Routes vers d’autres domaines"), h("span", { raw: dehors + " · " + m.voisins[d].length + " au départ" }),
        h("span", null, "Routes vers des idées"), h("span", { raw: String(versIdees) }),
        m.savoir && m.zone[d] === 2 ? [h("span", null, "Notions qui servent d’appui à son savoir"), h("span", { raw: appuisDans(d) })] : null,
        h("span", null, "Domaines liés"), h("span", { raw: String(m.apparentes[d].length) }),
        h("span", null, "Domaines à deux pas"), h("span", { raw: m.deuxPas[d].length + " sur " + m.DP }),
        h("span", null, "Besoins en vie qui le concernent"), h("span", { raw: String(besoins.length) })),
      h("p", { class: "muted", text: "Sur le schéma, les notions du domaine sont nommées, ainsi que celles d’en face pour ses liens de base. Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + "." }));
  }
  /* Les notions d'un domaine de la spécialité sur lesquelles s'appuie ce qui est appris du savoir. */
  function appuisDans(d) {
    const m = mq.monde, S = m.savoir, l = [];
    for (let x = 0; x < S.apprises; x++) for (const a of S.appuis[x]) if (m.dom[a] === d && !l.includes(a)) l.push(a);
    return l.length ? l.length + " : " + l.map(nomMonde).join(", ") : "aucune pour l’instant";
  }
  /* Le savoir d'une spécialité : un domaine que la carte ne compte pas. Ses notions, dans l'ordre où elles s'apprennent,
     chacune avec ses deux appuis ; ce qui reste à apprendre ; les besoins qui en sont nés. */
  function ficheSavoir() {
    const m = mq.monde, s = mq.sys, S = m.savoir, d = S.domaine, Q = mq.qui, apprises = [], avenir = [];
    for (let x = 0; x < S.total; x++) (m.tenue[S.base + x] ? apprises : avenir).push(S.base + x);
    const nes = m.taches.filter((q) => q.savoir != null), enVie = nes.filter((q) => m.t >= q.naissance).length;
    let dedans = 0, versSpe = 0, loin = 0, versIdees = 0;
    for (const e of s.routes) { const a = s.la[e], b = s.lb[e], da = a < s.n && m.dom[a] === d, db = b < s.n && m.dom[b] === d; if (!da && !db) continue; if (da && db) dedans++; else { const y = da ? b : a; if (y >= s.n) versIdees++; else if (m.zone[m.dom[y]] === 2) versSpe++; else loin++; } }
    const etat = (i, a) => { const e = MQ.connue(s, i, a); return e !== undefined && s.w[e] > 0 ? classeLargeur(s.w[e]).toLowerCase() + " " + fr(s.w[e], 1) : "sans route"; };
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Domaine nouveau · le savoir d’une spécialité", h("span", { class: "badge", text: "Spécialité" })),
      h("h2", { text: nomDomaine(d) }),
      h("p", { class: "lead", text: "Ce que sa spécialité apprend à " + Q.un + " : " + S.total + " notions que les autres n’ont pas. Personne ne les a au départ, et la carte ne les compte pas. Il les acquiert une à une, en pratiquant : chaque pensée compte pour la part de ses notions qui tient à sa spécialité, et il lui faut l’équivalent de " + nombre(m.p.apprentissage) + (m.p.apprentissage >= 2 ? " tours" : " tour") + " de pratique pour apprendre une notion de plus. " + (apprises.length ? apprises.length + " sur " + S.total + " sont apprises. " : "Rien n’est encore appris : ce domaine n’existe pas encore. ") + attenteApprise() }),
      apprises.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Notions apprises · " + apprises.length }),
        h("p", { class: "muted", text: "Chacune repose sur deux notions qu’il avait déjà : ses appuis. Les deux liens naissent avec elle, comme des sentiers ; ils s’élargissent à l’usage et ne se ferment pas." }),
        h("div", { class: "rels" }, apprises.map((i) => h("button", { class: "rel", type: "button", title: "Ouvrir la fiche de « " + nomMonde(i) + " »", onclick: () => select({ t: "notion", id: String(i) }) },
          h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(i) + " · tour " + fr(enTours(S.dates[i - S.base]), 1) }), h("span", { class: "vb", text: appuisDe(i).map((a) => nomMonde(a) + " (" + etat(i, a) + ")").join(" + ") }))))) : null,
      avenir.length ? h("div", { class: "bloc note" }, h("h3", { raw: "À apprendre · " + avenir.length }),
        h("p", { class: "muted", text: "Dans cet ordre. Tant qu’une notion n’est pas apprise, elle n’existe pas pour lui : aucune pensée ne la réunit, rien ne peut s’y relier." }),
        h("div", { class: "scores" }, avenir.map((i) => [h("span", null, capitale(nomMonde(i))), h("span", { raw: "s’appuiera sur " + appuisDe(i).map(cite).join(" et ") })]))) : null,
      h("div", { class: "scores" },
        h("span", null, "Routes entre ses notions"), h("span", { raw: String(dedans) }),
        h("span", null, "Routes vers sa spécialité"), h("span", { raw: String(versSpe) }),
        h("span", null, "Routes vers d’autres domaines"), h("span", { raw: String(loin) }),
        h("span", null, "Routes vers des idées"), h("span", { raw: String(versIdees) }),
        h("span", null, "Besoins nés de ces notions"), h("span", { raw: enVie + " en vie" + (nes.length > enVie ? " · " + (nes.length - enVie) + " à naître" : "") + " · " + m.p.besoinsParNotion + " par notion apprise" }),
        h("span", null, "Sa pratique"), h("span", { raw: m.t > 0 ? pct1(S.pratique / m.t) + " de ses pensées, en moyenne, tiennent à sa spécialité" : "—" })),
      h("p", { class: "muted", text: "Les notions de ce savoir et leurs appuis sont écrits dans la carte, à la main, comme le reste. Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + "." }));
  }
  /* Une notion apprise : quand, sur quoi elle s'appuie, ce qui s'appuie sur elle, les besoins qui en sont nés. */
  function ficheApprise(i) {
    const m = mq.monde, s = mq.sys, S = m.savoir, x = i - S.base, d = S.domaine, Q = mq.qui;
    const domaine = h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine", onclick: () => select({ t: "domaine", id: String(d) }) }, nomDomaine(d));
    if (!m.tenue[i]) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("div", { class: "eyebrow" }, domaine, " · notion à apprendre"), h("h2", { text: nomNotion(i) }),
      h("p", { class: "lead", text: "Cette notion n’est pas encore apprise : elle n’existe pas pour lui. Elle s’appuiera sur " + appuisDe(i).map(avecDomaine).join(" et ") + ". " + (x === S.apprises ? "C’est la prochaine. " + attenteApprise() : "Il lui reste " + (x - S.apprises) + " notions à apprendre avant elle.") }));
    const ap = appuisDe(i), voies = s.adj[i].filter((e) => s.w[e] > 0).sort((a, b) => s.w[b] - s.w[a]), chantiers = s.adj[i].filter((e) => s.reste[e] > 0 && !(s.w[e] > 0));
    const nes = m.taches.filter((q) => q.savoir === i), autres = m.actives.filter((q) => q.savoir !== i && q.notions.includes(i)), portes = porteesPar(i);
    const route = (j, e) => h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) + sorteDe(j) }), h("span", { class: "vb", text: s.w[e] > 0 ? classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) : "en construction, jusqu’à la largeur " + fr(s.cible[e], 0) }));
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, domaine, " · notion apprise", h("span", { class: "badge", text: "Apprise au tour " + fr(enTours(S.dates[x]), 1) })),
      h("h2", { text: nomNotion(i) }),
      h("p", { class: "lead", text: "Une notion que sa spécialité a apprise à " + Q.un + ", " + direRang(i) + ". Les autres ne l’ont pas. Elle s’appuie sur " + ap.map(avecDomaine).join(" et ") + " : ces liens sont nés avec elle, et ne se ferment pas." + (portes.length ? " " + portes.length + (portes.length > 1 ? " notions apprises ensuite s’appuient" : " notion apprise ensuite s’appuie") + " sur elle : " + portes.map(cite).join(", ") + "." : "") + (nes.length ? " " + nes.length + " besoins sont nés d’elle : des pensées qu’il est seul à avoir." : "") }),
      etatNoeud(i),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses appuis · " + ap.length }), h("div", { class: "rels" }, ap.map((a) => { const e = MQ.connue(s, i, a); return h("button", { class: "rel", type: "button", title: "Ouvrir la fiche de « " + nomMonde(a) + " »", onclick: () => select({ t: "notion", id: String(a) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(a) + " · " + nomDomaine(m.dom[a]) }), h("span", { class: "vb", text: e !== undefined && s.w[e] > 0 ? classeLargeur(s.w[e]).toLowerCase() + " · largeur " + fr(s.w[e], 1) : "sans route" })); }))),
      h("div", { class: "bloc note" }, h("h3", { raw: "Routes en ce moment · " + voies.length }), h("div", { class: "rels" }, voies.map((e) => route(s.la[e] === i ? s.lb[e] : s.la[e], e)))),
      chantiers.length ? h("div", { class: "bloc note" }, h("h3", { raw: "En chantier · " + chantiers.length }), h("div", { class: "rels" }, chantiers.map((e) => route(s.la[e] === i ? s.lb[e] : s.la[e], e)))) : null,
      nes.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Besoins nés d’elle · " + nes.length }),
        h("p", { class: "muted", text: "Chacun la réunit à ses appuis et à d’autres notions de la spécialité. " + capitale(Q.un) + " est seul à les avoir." }),
        h("div", { class: "idx" }, h("div", { class: "grp" }, nes.map((q) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "tache", id: String(q.id) }) }, enumerer(q.notions, 5), m.t < q.naissance ? h("span", { class: "badge", text: "à naître" }) : null))))) : null,
      autres.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Autres besoins qui la réunissent · " + autres.length }), h("div", { class: "idx" }, h("div", { class: "grp" }, autres.map((q) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "tache", id: String(q.id) }) }, enumerer(q.notions, 5)))))) : null,
      h("p", { class: "muted", text: "Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + ". Elles changent tant que la simulation tourne." }));
  }
  /* Un domaine né de notions créées : deux notions au moins, créées et gardées entre les deux mêmes domaines. */
  function ficheDomaineNe(cle) {
    const m = mq.monde, s = mq.sys, G = neDe(cle);
    if (!G) return h("article", { class: "fiche" }, back("← La maquette", () => select(null)), h("div", { class: "eyebrow" }, "Domaine nouveau"), h("h2", { text: "Domaine défait" }), h("p", { class: "lead", text: "Ce domaine n’existe plus : il ne lui restait qu’une notion, les autres ont été oubliées." }));
    const bouton = (d) => h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine " + nomDomaine(d), onclick: () => select({ t: "domaine", id: String(d) }) }, nomDomaine(d));
    const paires = [];
    for (let x = 0; x < G.membres.length; x++) for (let y = x + 1; y < G.membres.length; y++) { const e = MQ.connue(s, G.membres[x], G.membres[y]); paires.push({ a: G.membres[x], b: G.membres[y], e }); }
    const routes = paires.filter((p) => p.e !== undefined && s.w[p.e] > 0).length;
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Domaine nouveau · né de notions créées"),
      h("h2", { text: nomDomaineNe(G) }),
      h("p", { class: "lead", text: "Un domaine que la carte ne prévoyait pas. Il s’est formé au tour " + fr(enTours(G.ne), 1) + ", quand le système a gardé une deuxième notion créée entre les domaines " + nomDomaine(G.a) + " et " + nomDomaine(G.b) + ". Il en réunit " + G.membres.length + ". Comme les notions de tout domaine, elles portent une unité en commun : elles peuvent être reliées entre elles." }),
      h("p", null, "Ses deux domaines d’origine : ", bouton(G.a), " et ", bouton(G.b), "."),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses notions · " + G.membres.length }), h("div", { class: "rels" }, G.membres.map((z) => { const f = s.cree.get(z), nb = s.adj[z].filter((e) => s.w[e] > 0).length; return h("button", { class: "rel", type: "button", title: "Ouvrir la fiche de cette notion", onclick: () => select({ t: "notion", id: String(z) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(z) }), h("span", { class: "vb", text: "née de « " + nomCourt(f.i) + " » et « " + nomCourt(f.j) + " » · " + nb + (nb > 1 ? " routes" : " route") })); }))),
      h("div", { class: "bloc note" }, h("h3", { raw: "Entre ses notions · " + routes + (routes > 1 ? " routes" : " route") }),
        h("p", { class: "muted", text: "Leurs liaisons sont connues, comme dans tout domaine. Une route s’y construit quand elle évite un vrai détour aux pensées qui réunissent ces notions : deux notions nées d’une même troisième sont déjà proches l’une de l’autre." + (REF && REF.idees && REF.idees.pairesDomaines > 0 ? " Dans les mondes mesurés, à la fin, " + fr(REF.idees.routesDomaines, 1) + " paires sur " + fr(REF.idees.pairesDomaines, 1) + " ont une route." : "") }),
        h("div", { class: "scores" }, paires.map((p) => [h("span", null, nomNotion(p.a) + " — " + nomNotion(p.b)), h("span", { raw: p.e === undefined ? "liaison oubliée" : s.w[p.e] > 0 ? classeLargeur(s.w[p.e]).toLowerCase() + " · largeur " + fr(s.w[p.e], 1) : s.reste[p.e] > 0 ? "en chantier" : "connue, sans route" })]))),
      h("div", { class: "bloc note" }, h("h3", { raw: "Ses besoins · " + propresDe(G.cle).length }),
        propresDe(G.cle).length ? h("div", { class: "idx" }, h("div", { class: "grp" }, propresDe(G.cle).map(piluleBesoin))) : h("p", { class: "muted", text: mq.o.besoinsDomaines ? "Aucun en ce moment." : "Aucun : le réglage « Des besoins naissent dans les domaines nouveaux » est décoché." }),
        h("p", { class: "muted", text: "Chaque notion qui entre dans ce domaine y fait naître " + (Math.round(m.p.besoinsParCreation) > 1 ? Math.round(m.p.besoinsParCreation) + " besoins" : "un besoin") + " : une pensée qui la réunit aux autres notions du domaine, aux notions dont elles sont nées, et à d’autres notions des domaines " + nomDomaine(G.a) + " et " + nomDomaine(G.b) + ". Un besoin qui s’éteint est remplacé par un autre, tant que le domaine existe. Ce système est seul à les avoir : à certains pas, il pense à l’un d’eux à la place de la pensée que le monde présente." })),
      h("p", { class: "muted", text: "Ce domaine n’existe que chez ce système : le monde n’en sait rien, et le témoin ne l’a pas. Il se défera s’il ne lui reste qu’une notion. Ces valeurs sont celles du tour " + fr(enTours(m.t), 1) + "." }));
  }
  function ficheNotion(i) {
    if (estIdee(i)) return ficheIdee(i);
    if (estApprise(i)) return ficheApprise(i);
    const m = mq.monde, s = mq.sys, hub = m.moyeu[m.dom[i]] === i, central = m.p.centralite > 0 && m.rang[i] <= 3;
    const liensCarte = m.relations.filter((q) => q.i === i || q.j === i);
    const voies = s.adj[i].filter((e) => s.w[e] > 0).sort((x, y) => s.w[y] - s.w[x]);
    const chantiers = s.adj[i].filter((e) => s.reste[e] > 0 && !(s.w[e] > 0));          // des routes en construction, pas encore ouvertes
    const besoins = m.actives.filter((q) => q.notions.includes(i)).concat(propresAvec(i)), portes = porteesPar(i);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, h("button", { class: "lnk", type: "button", title: "Ouvrir la fiche du domaine", onclick: () => select({ t: "domaine", id: String(m.dom[i]) }) }, nomDomaine(m.dom[i])), nomFamille(m.dom[i]) ? " · " + nomFamille(m.dom[i]) : "", central ? h("span", { class: "badge", text: m.rang[i] === 1 ? "Notion centrale" : "Centrale, rang " + m.rang[i] }) : null, hub ? h("span", { class: "badge", text: "Carrefour de départ" }) : null),
      h("h2", { text: nomNotion(i) }),
      h("p", { class: "lead", text: (m.p.centralite > 0 ? (m.rang[i] === 1 ? "La notion la plus centrale du domaine " + nomDomaine(m.dom[i]) + " : presque toutes les pensées qui le touchent y reviennent, et les autres notions s’articulent autour d’elle." : m.rang[i] <= 3 ? "Une des notions centrales du domaine " + nomDomaine(m.dom[i]) + " : les pensées y reviennent souvent." : "Une notion ordinaire du domaine " + nomDomaine(m.dom[i]) + ", parmi " + milliers(nbTenues()) + ". Les pensées l’articulent à d’autres, le plus souvent à " + direCentrale(m.dom[i]) + ".") : "Une notion du domaine " + nomDomaine(m.dom[i]) + ", parmi " + milliers(nbTenues()) + ". Les pensées l’articulent à d’autres, dans son domaine ou ailleurs.") + (hub ? " Au départ, toutes les routes de son domaine partent d’elle." : "") + (liensCarte.length ? " C’est par elle que son domaine tient à " + [...new Set(liensCarte.map((q) => nomDomaine(m.dom[q.i === i ? q.j : q.i])))].join(", ") + "." : "") }),
      etatNoeud(i),
      h("div", { class: "bloc note" }, h("h3", { raw: "Routes en ce moment · " + voies.length }), h("div", { class: "rels" }, voies.map((e) => {
        const j = s.la[e] === i ? s.lb[e] : s.la[e];
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) + sorteDe(j) }), h("span", { class: "vb", text: classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) }));
      }))),
      liensCarte.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Ses liens avec d’autres domaines · " + liensCarte.length }),
        h("p", { class: "muted", text: "Ce que la carte lui donne : " + liensCarte.filter((q) => q.base).length + " de base, " + liensCarte.filter((q) => !q.base).length + " à découvrir." }),
        lignesLiens(liensCarte.slice().sort((a, b) => (b.base ? 1 : 0) - (a.base ? 1 : 0)), m.dom[i], false)) : null,
      portes.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Appui de son savoir · " + portes.length }),
        h("p", { class: "muted", text: "Des notions apprises s’appuient sur elle. Ces liens sont nés avec elles, et ne se ferment pas." }),
        h("div", { class: "rels" }, portes.map((z) => { const e = MQ.connue(s, i, z); return h("button", { class: "rel", type: "button", onclick: () => select({ t: "notion", id: String(z) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(z) + " · apprise" }), h("span", { class: "vb", text: e !== undefined && s.w[e] > 0 ? classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) : "sans route" })); }))) : null,
      chantiers.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Routes en chantier · " + chantiers.length }), h("div", { class: "rels" }, chantiers.map((e) => {
        const j = s.la[e] === i ? s.lb[e] : s.la[e];
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) + sorteDe(j) }), h("span", { class: "vb", text: "en construction, jusqu’à la largeur " + fr(s.cible[e], 0) }));
      }))) : null,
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
    for (let i = 0; i < m.n; i++) if (m.tenue[i] && MQ.communes(m.unites[i], f.unites) > 0) portee++;
    const reste = (s.o.reserve ? s.g.memoireIdee : s.g.essaiVoie) - enTours(m.t - f.utile), G = domaineDeIdee(z);
    return h("article", { class: "fiche" },
      back("← La maquette", () => select(null)),
      h("div", { class: "eyebrow" }, "Notion créée par le système", h("span", { class: "badge", text: voies.length ? "Reliée" : chantiers ? "En chantier" : "En réserve" }), G ? h("span", { class: "badge", text: "Domaine nouveau" }) : null),
      h("h2", { text: nomNotion(z) }),
      h("p", { class: "lead", text: "Née il y a " + fr(enTours(m.t - f.ne), 0) + " tours, " + MQ_FORMES[f.forme] + ", du rapprochement de " + origineIdee(f) + ", qui ne pouvaient pas être reliées directement" + (f.origine.length > 2 ? ", parmi " + f.origine.length + " notions réunies à ce moment-là." : ".") + (f.tete >= 0 ? " Son nom dit d’où elle vient : « " + nomMonde(f.tete) + " », et le domaine de l’autre notion, " + nomDomaine(m.dom[f.face]) + "." + (f.doublon ? " Une autre notion créée portait déjà ce nom : celui-ci précise l’autre notion entre parenthèses." : "") : "") + " Elle tient quelque chose de " + f.sources.length + " de ces notions, une ou deux unités à chacune : sa portée s’arrête là. C’est la " + f.num + (f.num === 1 ? "re" : "e") + " notion créée par ce système." }),
      h("div", { class: "scores" },
        h("span", null, "Routes"), h("span", { raw: voies.length + (chantiers ? " · " + chantiers + " en chantier" : "") }),
        h("span", null, "Ce qui la porte"), h("span", { raw: f.unites.length + " unités : " + origineUnites(z) }),
        h("span", null, "Notions qu’elle pourrait relier"), h("span", { raw: portee + " sur " + milliers(nbTenues()) + " · " + s.adj[z].length + " déjà essayées avec succès" }),
        h("span", null, "Trafic qu’elle traite"), h("span", { raw: passages(MQ.chargeDe(s, z)) + (mq.o.carrefours ? " · capacité " + mq.o.capTraitement : "") }),
        h("span", null, "Domaines reliés par elle"), h("span", { raw: String(doms.size) }),
        h("span", null, "Passages"), h("span", { raw: voies.length ? fr(passages / 2, 1) + " par tour" : "aucun" }),
        h("span", null, "Entretien de ses routes"), h("span", { raw: voies.length ? fr(voies.reduce((a, e) => a + mq.o.prixLargeur * s.w[e] + mq.o.forfait, 0), 2) + " par tour" : "aucun : pas de route" })),
      G ? h("p", null, "Elle fait partie d’un domaine nouveau, ", h("button", { class: "lnk", type: "button", onclick: () => select({ t: "domaine", id: String(MQ_NES + G.cle) }) }, "✦ " + nomDomaineNe(G)), " : " + G.membres.length + " notions créées entre les deux mêmes domaines. Elles portent une unité en commun, et peuvent être reliées entre elles." + (propresAvec(z).length ? " " + propresAvec(z).length + (propresAvec(z).length > 1 ? " besoins nés de ce domaine la réunissent" : " besoin né de ce domaine la réunit") + " aux autres : ce système est seul à les avoir." : "")) : null,
      h("p", { text: voies.length >= 3 ? "Elle est devenue un nœud d’articulation : " + voies.length + " notions s’y tiennent, et des pensées passent par elle pour les articuler entre elles. Comme tout carrefour, elle a ses limites."
        : voies.length === 2 ? "Elle fait le pont entre deux notions : des pensées passent par elle pour aller de l’une à l’autre."
        : voies.length ? "Elle a une route, mais pas encore de quoi faire un pont : il lui en faut au moins deux."
        : chantiers ? "Le système construit ses premières routes : la projection a jugé que le pont valait son entretien."
        : "Elle n’a aucune route : elle est en réserve et ne coûte rien. Si une articulation pénible revient entre les domaines qu’elle touche, le système la réexaminera. " + (reste > 0 ? "Sans cela, elle sera oubliée dans " + fr(reste, 0) + " tours." : "Elle sera bientôt oubliée.") }),
      voies.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Ses routes · " + voies.length }), h("div", { class: "rels" }, voies.map((e) => {
        const j = s.la[e] === z ? s.lb[e] : s.la[e];
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie-mq", id: cleVoie(s, e) }) }, h("span", { class: "dot" }), h("span", { class: "nm", text: nomNotion(j) + sorteDe(j) }), h("span", { class: "vb", text: classeLargeur(s.w[e]) + " · largeur " + fr(s.w[e], 1) }));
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
      h("p", { class: "lead", text: estIdee(i) && estIdee(j) ? "Une liaison entre deux notions créées" + (domaineDeIdee(i) && domaineDeIdee(i) === domaineDeIdee(j) ? " d’un même domaine nouveau." : ".") : estAppui(i, j) ? "Le lien d’une notion apprise avec un de ses appuis. Il est né avec elle : il s’élargit à l’usage, et ne se ferme pas." : estIdee(i) || estIdee(j) ? "Une travée entre une notion et une idée que le système a créée." : m.dom[i] === m.dom[j] ? "Une voie à l’intérieur d’un domaine." : "Une liaison directe entre deux domaines." }),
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
      grp(it(glyph("dot", "n"), "notion, articulation en cours"), it(glyph("dot", "b"), "notion de la pensée en cours"), it(glyph("dot", "c"), "notion créée, marche libre, essai"), it(glyph("dot", "a"), "notion qui vient d’être apprise")));
    elLegend.append(h("span", { class: "sep" }), mq.qui ? grp(it(h("b", { text: "◆" }), "domaine de la spécialité"), it(h("b", { text: "◇" }), "ses alentours"), it(h("b", { text: "✦" }), "domaine nouveau")) : grp(it(h("b", { text: "✦" }), "domaine nouveau")));
  }
