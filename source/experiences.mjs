// Expériences sur la maquette (monde vaste, bâti sur la carte des liens entre domaines) : on retire un mécanisme à la fois, on change le monde, et on mesure.
//   node source/experiences.mjs             → toutes les expériences (cinquante minutes environ, sur plusieurs processus)
//   node source/experiences.mjs --rapide    → mondes plus petits et moins nombreux, pour un essai ; écrit resultats-rapide.json
//   node source/experiences.mjs --partie=variantes|pensees|ebullition|mondes|architecture|carrefours|prix|forfait|plafond|regles|taille|profils   → une seule partie (les autres sont reprises du dernier calcul)
//   node source/experiences.mjs --remplir   → réécrit seulement les tableaux de MAQUETTE.md
// Écrit source/resultats.json et remplit les blocs AUTO de MAQUETTE.md.
// L'étude du premier monde (24 notions) est dans archives/petit-monde ; celle du monde où une demande était une file de quatre notions, dans archives/monde-vaste-v5 ;
// celle du monde dont l'architecture venait de la géométrie (ponts vers le domaine le plus proche), dans archives/monde-vaste-v7.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { fork } from "node:child_process";
import { cpus } from "node:os";

const ici = dirname(fileURLToPath(import.meta.url)), moi = fileURLToPath(import.meta.url);
const MQ = createRequire(import.meta.url)("./maquette.js"), VOC = createRequire(import.meta.url)("./vocabulaire.js");
/* Le monde d'un essai : `familles: n` demande la carte écrite des n premières familles ; sans cela, le moteur tire une carte au hasard. */
const mondeDe = (m) => { const x = Object.assign({}, m); if (x.familles) x.carte = VOC.carte(x.familles); delete x.familles; return x; };

/* ---- un ouvrier : il reçoit un essai, le fait tourner, renvoie son bilan ---- */
if (process.argv.includes("--ouvrier")) {
  process.on("message", (j) => { process.send({ id: j.id, b: MQ.experience(j.graine, j.o, mondeDe(j.m), j.tours, j.g || null, j.q || null) }); });
} else principal();

async function principal() {
const arg = (nom) => { const a = process.argv.find((x) => x.startsWith("--" + nom + "=")); return a ? a.split("=")[1] : null; };
const rapide = process.argv.includes("--rapide"), remplir = process.argv.includes("--remplir"), partie = arg("partie");
const GRAND = { familles: rapide ? 3 : VOC.familles.length, parDomaine: VOC.parDomaine }, CARTE = VOC.carte(GRAND.familles);     // le monde de départ : la carte écrite
const GRAINES = rapide ? 3 : 6, PETIT = rapide ? 2 : 3, TOURS = rapide ? 50 : 150, COURT = rapide ? 40 : 100;   // COURT : durée des balayages, en tours
const fichier = join(ici, rapide ? "resultats-rapide.json" : "resultats.json");
const MESURES = ["total", "taches", "libre", "construction", "entretien", "partLibre", "tatonnement", "exploration", "divagation", "creation", "chantier", "evaluation", "largeurPayee", "forfait",
  "interne", "transversale", "inedite", "recente", "focal", "largeur", "routes", "visee", "notionsParDemande", "trajetsParDemande", "essais", "trouvees",
  "essaisTatonnement", "essaisExploration", "essaisDivagation", "trouveesTatonnement", "trouveesExploration", "trouveesDivagation",
  "chantiersTatonnement", "chantiersExploration", "chantiersDivagation", "chantiersIndice", "chantiersReserve",
  "creations", "creationsTatonnement", "creationsExploration", "creationsDivagation", "gardees", "gardeesTatonnement", "gardeesExploration", "gardeesDivagation",
  "idees", "ideesReliees", "parIdee", "effaces", "ponts", "articulations",
  "marches", "oublis", "reexamens", "chantiers", "fermetures", "elaguees", "improvisations", "projections", "pChapeau", "tour", "notions", "naissances",
  "dose", "multTatonnement", "multExploration", "multDivagation", "multCreation", "calib", "calibrations", "renoncements", "encombrement", "satures", "pleins",
  // la complexité des pensées
  "domainesParDemande", "passagesParDemande", "voiesParArticulation", "ideesParDemande", "effortParArticulation", "parArticulation", "surprises", "coutInterne", "coutCroisee", "partCroisees", "besoins",
  "traveesNaissance", "traveesParIdee", "traveesMax", "ideesATrois", "domainesNes", "domainesDissous", "domaines", "domainesFin", "notionsEnDomaine",
  // les besoins nés dans les domaines nouveaux, et ce que le réseau fait de ces domaines
  "besoinsPropresNes", "besoinsPropres", "besoinsPropresFin", "partPropre", "coutPropre", "coutMonde", "pairesDomaines", "routesDomaines", "largeurDomaines",
  // les notions centrales
  "pivotParDemande", "partPivot", "boutsRang1", "boutsRang3", "partRang1", "routesRang1", "routesRang23", "routesAutres", "routesMaxRang1", "largeurRang1", "largeurAutres", "pleinsRang1",
  // la jauge d'ébullition
  "ebullition", "ebMax", "ebHors", "temperance", "ebAgitation", "ebNaissances", "ebTrouvailles", "ebChantiers", "ebEtonnement", "brutAgitation", "brutNaissances", "brutTrouvailles", "brutChantiers", "brutEtonnement"];
const AVEC_ERREUR = ["parArticulation", "coutInterne", "coutCroisee", "ebullition", "traveesParIdee", "ideesATrois", "temperance", "parIdee", "gardees", "routesRang1", "routesAutres", "partRang1", "pivotParDemande"];   // mesures dont on garde aussi l'erreur type, d'un monde à l'autre

const moyenne = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);
const erreurType = (a) => { if (a.length < 2) return NaN; const m = moyenne(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1) / a.length); };
const f = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n).replace(".", ",") : "—");
const signe = (x, n = 1) => (!Number.isFinite(x) ? "—" : (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(n).replace(".", ","));
const pc = (x, err) => signe(x) + " % ± " + f(err, 1);
const pct = (x, n = 0) => f(100 * x, n) + " %";
const V = (id) => MQ.VARIANTES.find((v) => v.id === id);
const ecartDe = (a, ref) => { const d = a.map((x, g) => (100 * (x - ref[g])) / ref[g]).filter(Number.isFinite); return { ecart: moyenne(d), err: erreurType(d), pire: d.filter((x) => x > 0).length }; };

/* ---- les essais tournent en parallèle, sur plusieurs processus ---- */
const NB = Math.max(1, Math.min(12, cpus().length - 2));
let ouvriers = null, attente = [], enCours = new Map(), prochain = 0;
function demarrer() {
  ouvriers = [];
  for (let w = 0; w < NB; w++) {
    const c = fork(moi, ["--ouvrier"]);
    c.libre = true;
    c.on("message", (r) => { const j = enCours.get(r.id); enCours.delete(r.id); c.libre = true; j.fini(r.b); servir(); });
    ouvriers.push(c);
  }
}
function servir() { for (const c of ouvriers) { if (!attente.length) return; if (c.libre) { const j = attente.shift(); c.libre = false; enCours.set(j.id, j); c.send({ id: j.id, graine: j.graine, o: j.o, m: j.m, g: j.g, tours: j.tours, q: j.q }); } } }
function essai(graine, o, m, tours, g, q) { if (!ouvriers) demarrer(); return new Promise((fini) => { attente.push({ id: prochain++, graine, o, m, g, tours, q: q || null, fini }); servir(); }); }   // q : des questions à poser avant et après (voir MQ.experience)
function arreter() { if (ouvriers) for (const c of ouvriers) c.kill(); ouvriers = null; }

/* Toutes les configurations vivent la même histoire pour une graine donnée : la comparaison est appariée.
   La première de la liste sert de référence. Chaque configuration : { id, nom, o (système), m (monde), g (règles) }. */
async function comparer(configs, monde, graines, tours) {
  const brut = await Promise.all(configs.map((v) => Promise.all(Array.from({ length: graines }, (_, g) => essai(g + 1, v.o || {}, Object.assign({}, monde, v.m), tours, v.g || null)))));
  const ref = brut[0];
  return configs.map((v, i) => {
    const r = { id: v.id, nom: v.nom || "", graines };
    for (const k of MESURES) r[k] = moyenne(brut[i].map((b) => b[k]).filter(Number.isFinite));
    const e = ecartDe(brut[i].map((b) => b.total), ref.map((b) => b.total));
    r.ecart = e.ecart; r.ecartErr = e.err; r.pire = e.pire;
    // la même comparaison sans compter l'activité libre : ce qu'elle rapporte, si l'on tient qu'elle existe de toute façon
    const h = ecartDe(brut[i].map((b) => b.total - b.libre), ref.map((b) => b.total - b.libre));
    r.ecartHors = h.ecart; r.ecartHorsErr = h.err;
    // et la même, rapportée à une articulation : deux variantes ne pensent plus tout à fait les mêmes pensées, ni des pensées de même ampleur
    const pa = ecartDe(brut[i].map((b) => b.parArticulation), ref.map((b) => b.parArticulation));
    r.ecartArt = pa.ecart; r.ecartArtErr = pa.err;
    r.se = {};
    for (const k of AVEC_ERREUR) r.se[k] = erreurType(brut[i].map((b) => b[k]).filter(Number.isFinite));
    return r;
  });
}
const LIBRE0 = V("habitudes").o;
/* Des mondes où les pensées sont plus ou moins complexes, et plus ou moins centrées sur quelques notions. Le trafic est le même
   partout ; la part des besoins entre domaines est réglée pour que la part des articulations entre domaines reste voisine d'un
   monde à l'autre. Trois lignes ne diffèrent que par la centralité : aucune notion centrale, le réglage de départ, des notions
   très centrales. */
const PENSEES = [
  { id: "paires", nom: "Paires : deux notions, une articulation", m: { ampleurMin: 2, ampleur: 2, ampleurMax: 2, partTransversale: 0.075 } },
  { id: "files", nom: "Files de quatre notions", m: { ampleurMin: 2, ampleur: 4, ampleurMax: 8, tissage: 0, fil: 1, domainesMax: 3, domaineDePlus: 0.25, partTransversale: 0.28 } },
  { id: "arbres", nom: "Arbres de sept notions (sans articulation en plus)", m: { tissage: 0, partTransversale: 0.47 } },
  { id: "egales", nom: "Toiles de sept notions, sans notion centrale (la version précédente)", m: { centralite: 0, fil: 0.5 } },
  { id: "toiles", nom: "Toiles de sept notions, à notions centrales", depart: true, m: {} },
  { id: "centrees", nom: "Toiles de sept notions, à notions très centrales", m: { centralite: 1.5 } },
  { id: "serrees", nom: "Toiles serrées de sept notions", m: { tissage: 1, partTransversale: 0.26 } },
  { id: "amples", nom: "Toiles amples (jusqu’à 24 notions)", m: { ampleur: 16, ampleurMax: 24, partTransversale: 0.42 } },
];

const PARTIES = {
  // 1. Les variantes, dans le monde de départ
  async variantes(R) { R.variantes = await comparer(MQ.VARIANTES, GRAND, GRAINES, TOURS); },
  // 2. La complexité des pensées, à trafic égal : autant d'articulations par notion et par tour dans chaque monde, et à peu près la
  //    même part d'articulations entre domaines (c'est pour cela que la part des besoins entre domaines change d'une ligne à l'autre).
  //    Dans chaque monde, la référence est le modèle complet.
  async pensees(R) {
    const lignes = await Promise.all(PENSEES.map(async (c) => {
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, c.m), PETIT, COURT), x = r[0];
      return { id: c.id, nom: c.nom, depart: !!c.depart, m: c.m, besoins: x.besoins, tour: x.tour, notions: x.notionsParDemande, articulations: x.trajetsParDemande, domaines: x.domainesParDemande, partCroisees: x.partCroisees,
        total: x.total, parArticulation: x.parArticulation, parArticulationErr: x.se.parArticulation, coutInterne: x.coutInterne, coutInterneErr: x.se.coutInterne, coutCroisee: x.coutCroisee, coutCroiseeErr: x.se.coutCroisee,
        passages: x.passagesParDemande, voies: x.voiesParArticulation, encombrement: x.encombrement / x.trajetsParDemande, routes: x.routes, parIdee: x.parIdee, ideesParPensee: x.ideesParDemande, gardees: x.gardees,
        traveesParIdee: x.traveesParIdee, traveesParIdeeErr: x.se.traveesParIdee, traveesMax: x.traveesMax, ideesATrois: x.ideesATrois, ideesATroisErr: x.se.ideesATrois, parIdeeErr: x.se.parIdee, ebullition: x.ebullition,
        pivot: x.pivotParDemande, partPivot: x.partPivot, partRang1: x.partRang1, partRang1Err: x.se.partRang1, boutsRang1: x.boutsRang1, boutsRang3: x.boutsRang3,
        routesRang1: x.routesRang1, routesRang1Err: x.se.routesRang1, routesRang23: x.routesRang23, routesAutres: x.routesAutres, routesAutresErr: x.se.routesAutres, routesMaxRang1: x.routesMaxRang1, largeurRang1: x.largeurRang1, pleinsRang1: x.pleinsRang1,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr };
    }));
    R.pensees = lignes;
  },
  // 3. La jauge d'ébullition. (a) Le niveau visé : la pondération tient la jauge à un niveau, de calme à bouillonnant ; la référence est
  //    le système sans pondération. (b) Le garde-fou : la part libre réglée dix fois trop haut ou trop bas, avec et sans pondération.
  async ebullition(R) {
    const S = MQ.DEFAUTS.systeme, niveaux = rapide ? [20, 50, 80] : [20, 35, 50, 65, 80];
    const cfg = [{ id: "sans", nom: "Sans pondération", o: { ponderation: false } }, { id: "depart", nom: "Réglage de départ (" + S.niveauEbullition + " ± " + S.toleranceEbullition + ")", o: {} }]
      .concat(niveaux.map((n) => ({ id: "n" + n, nom: "Niveau visé " + n + " (± 5)", niveau: n, o: { ponderation: true, niveauEbullition: n, toleranceEbullition: 5 } })));
    const r = await comparer(cfg, GRAND, PETIT, COURT);
    R.niveaux = r.map((x, i) => ({ id: cfg[i].id, nom: cfg[i].nom, niveau: cfg[i].niveau == null ? null : cfg[i].niveau, total: x.total, libre: x.libre, ebullition: x.ebullition, temperance: x.temperance, creations: x.creations, gardees: x.gardees, parIdee: x.parIdee, ecart: x.ecart, ecartErr: x.ecartErr }));
    const trop = { exploration: S.exploration * 10, divagation: S.divagation * 10, tatonnement: 1, creation: 1 }, peu = { exploration: S.exploration / 10, divagation: S.divagation / 10, tatonnement: S.tatonnement / 10, creation: S.creation / 10 };
    const cas = [["juste", "Part libre au réglage de départ", {}], ["trop", "Part libre réglée dix fois trop haut", trop], ["peu", "Part libre réglée dix fois trop bas", peu]];
    R.gardefou = await Promise.all(cas.map(async ([id, nom, o]) => {
      const q = await comparer([{ id: "sans", o: Object.assign({ ponderation: false }, o) }, { id: "avec", o: Object.assign({ ponderation: true }, o) }], GRAND, PETIT, COURT);
      return { id, nom, sans: q[0].total, sansEb: q[0].ebullition, avec: q[1].total, avecEb: q[1].ebullition, temperance: q[1].temperance, ecart: q[1].ecart, ecartErr: q[1].ecartErr };
    }));
  },
  // 4. Le monde : ce qui est construit au départ (de quoi tout relier, tous les liens de base, ou les rapprochements aussi), et combien
  //    d'unités deux notions liées s'échangent. Dans chaque monde, la référence est le modèle complet.
  async mondes(R) {
    const ponts = ["arbre", "base", "tous"], echanges = rapide ? [0, 1] : [0, 1, 2], lignes = [];
    await Promise.all(ponts.flatMap((v) => echanges.map(async (d) => {
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, { ponts: v, echange: d }), PETIT, COURT);
      lignes.push({ ponts: v, echange: d, total: r[0].total, taches: r[0].taches, routes: r[0].routes, creations: r[0].creations, gardees: r[0].gardees, ideesReliees: r[0].ideesReliees, parIdee: r[0].parIdee, encombrement: r[0].encombrement, trouvees: r[0].trouvees,
        coutCroisee: r[0].coutCroisee, sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr });
    })));
    R.mondes = lignes.sort((a, b) => ponts.indexOf(a.ponts) - ponts.indexOf(b.ponts) || a.echange - b.echange);
  },
  // 4 bis. L'architecture : mes autres choix, un par un. Les routes de départ d'un domaine, la façon dont une pensée passe d'un domaine
  //    à un autre, la part des pensées lointaines, et la carte elle-même, remplacée par une carte tirée au hasard.
  async architecture(R) {
    const D0 = MQ.DEFAUTS.monde, CAS = [
      { id: "depart", nom: "Monde de départ", depart: true, m: {} },
      { id: "quelconque", nom: "Les routes d’un domaine partent d’une notion quelconque", m: { depart: "quelconque" } },
      { id: "sans-charniere", nom: "Les pensées ne passent pas par les notions qui lient leurs domaines", m: { charniere: 0 } },
      { id: "proches", nom: "Pensées entre domaines liés seulement", m: { portee: 1, lointain: 0 } },
      { id: "lointaines", nom: "Pensées plus lointaines", m: { portee: 0.4, lointain: 0.3 } },
      { id: "hasard", nom: "Carte tirée au hasard, de même densité", m: { familles: 0, domaines: CARTE.D } },
      // les besoins nés dans les domaines nouveaux : aucun, ou trois par notion (comme pour une notion apprise) au lieu d'un
      { id: "besoins-0", nom: "Aucun besoin dans les domaines nouveaux", m: {}, o: { besoinsDomaines: false } },
      { id: "besoins-3", nom: "Trois besoins par notion créée qui entre dans un domaine", m: { besoinsParCreation: 3 } },
    ];
    R.architecture = await Promise.all(CAS.map(async (c) => {
      const avec = (v) => Object.assign({}, v, { o: Object.assign({}, v.o, c.o) });           // le réglage du cas vaut pour les trois systèmes comparés
      const r = await comparer([avec(V("complet")), avec(V("sans-creation")), avec({ id: "rien", o: LIBRE0 })], Object.assign({}, GRAND, c.m), PETIT, COURT), x = r[0];
      return { id: c.id, nom: c.nom, depart: !!c.depart, m: c.m, total: x.total, entretien: x.entretien, fermetures: x.fermetures, parArticulation: x.parArticulation, parArticulationErr: x.se.parArticulation, notions: x.notionsParDemande, articulations: x.trajetsParDemande, taches: x.taches, routes: x.routes, coutInterne: x.coutInterne, coutCroisee: x.coutCroisee, partCroisees: x.partCroisees, domaines: x.domainesParDemande,
        gardees: x.gardees, parIdee: x.parIdee, trouvees: x.trouvees, routesRang1: x.routesRang1, routesRang1Err: x.se.routesRang1, routesAutres: x.routesAutres, routesAutresErr: x.se.routesAutres, largeurRang1: x.largeurRang1, pleinsRang1: x.pleinsRang1,
        partPropre: x.partPropre, coutPropre: x.coutPropre, coutMonde: x.coutMonde, besoinsPropresFin: x.besoinsPropresFin, domainesFin: x.domainesFin, notionsEnDomaine: x.notionsEnDomaine, pairesDomaines: x.pairesDomaines, routesDomaines: x.routesDomaines, largeurDomaines: x.largeurDomaines,
        portee: c.m.portee == null ? D0.portee : c.m.portee, lointain: c.m.lointain == null ? D0.lointain : c.m.lointain,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr };
    }));
  },
  // 5. Les limites des carrefours : ce qu'une notion peut traiter, ce qu'elle peut distribuer. Référence : le réglage de départ.
  async carrefours(R) {
    const T0 = MQ.DEFAUTS.systeme.capTraitement, D0 = MQ.DEFAUTS.systeme.capDistribution;
    const cfg = [{ id: "ref", nom: "Réglage de départ", o: {} }, { id: "t/2", nom: "Traitement deux fois plus limité", o: { capTraitement: T0 / 2 } }, { id: "t*2", nom: "Traitement deux fois moins limité", o: { capTraitement: T0 * 2 } },
      { id: "d-", nom: "Distribution plus limitée (" + Math.round(D0 * 0.67) + ")", o: { capDistribution: Math.round(D0 * 0.67) } }, { id: "d+", nom: "Distribution moins limitée (" + Math.round(D0 * 1.5) + ")", o: { capDistribution: Math.round(D0 * 1.5) } },
      { id: "sans", nom: "Sans aucune limite", o: { carrefours: false } }, { id: "sans-creation", nom: "Réglage de départ, sans création", o: { creation: 0 } }, { id: "sans-sans", nom: "Sans aucune limite, sans création", o: { carrefours: false, creation: 0 } }];
    const r = await comparer(cfg, GRAND, PETIT, COURT);
    R.carrefours = r.map((x, i) => ({ id: cfg[i].id, nom: cfg[i].nom, total: x.total, taches: x.taches, encombrement: x.encombrement, satures: x.satures, pleins: x.pleins, routes: x.routes, parIdee: x.parIdee, gardees: x.gardees, ecart: x.ecart, ecartErr: x.ecartErr }));
  },
  // 6. Le prix de la largeur : ce que le système garde, et ce qu'il dépense
  async prix(R) {
    const P0 = MQ.DEFAUTS.systeme.prixLargeur, valeurs = [0, P0 / 2, P0, 2 * P0];
    const r = await comparer(valeurs.map((p) => ({ id: "p" + p, o: { prixLargeur: p } })), GRAND, PETIT, COURT);
    R.prix = r.map((x, i) => ({ prix: valeurs[i], depart: valeurs[i] === P0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, notions: x.notions }));
  },
  // 7. Le forfait par route
  async forfait(R) {
    const F0 = MQ.DEFAUTS.systeme.forfait, valeurs = [0, F0, 3 * F0];
    const r = await comparer(valeurs.map((p) => ({ id: "f" + p, o: { forfait: p } })), GRAND, PETIT, COURT);
    R.forfait = r.map((x, i) => ({ forfait: valeurs[i], depart: valeurs[i] === F0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, fermetures: x.fermetures, notions: x.notions }));
  },
  // 8. Le plafond : une limite de capacité, quels que soient les prix. Référence : le plafond de départ.
  async plafond(R) {
    const L0 = MQ.DEFAUTS.systeme.plafond, valeurs = [...new Set([L0, 4, 3])];
    const avec = await comparer(valeurs.map((p) => ({ id: "l" + p, o: { plafond: p } })), GRAND, PETIT, COURT);
    R.plafond = valeurs.map((p, i) => ({ plafond: p, depart: p === L0, total: avec[i].total, largeur: avec[i].largeur, routes: avec[i].routes, notions: avec[i].notions, ecart: avec[i].ecart, ecartErr: avec[i].ecartErr }));
  },
  // 9. Les cinq règles d'entretien, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».
  async regles(R) {
    const regles = [["juste", "Au juste prix"], ["proportionnel", "Érosion proportionnelle"], ["selectif", "Priorité à l’usage"], ["egal", "La même largeur pour toutes"], ["elagage", "Élagage dur"]], plafonds = [MQ.DEFAUTS.systeme.plafond, 3];
    const r = await Promise.all(plafonds.map((p) => comparer(regles.map((x) => ({ id: x[0], nom: x[1], o: { entretien: x[0], plafond: p } })), GRAND, PETIT, COURT)));
    R.regles = { plafonds, lignes: regles.map((x, i) => ({ id: x[0], nom: x[1], cas: plafonds.map((p, k) => ({ plafond: p, total: r[k][i].total, taches: r[k][i].taches, entretien: r[k][i].entretien, largeur: r[k][i].largeur, routes: r[k][i].routes, notions: r[k][i].notions, ecart: r[k][i].ecart, ecartErr: r[k][i].ecartErr })) })) };
  },
  // 10. La taille du monde : les mondes de 3, 5 et 10 familles de la carte écrite, puis des cartes tirées au hasard, pour aller plus loin.
  async taille(R) {
    const tailles = rapide ? [{ familles: 3 }] : VOC.tailles.map((n) => ({ familles: n })).concat([{ domaines: CARTE.D }, { domaines: 2 * CARTE.D }]);
    R.taille = await Promise.all(tailles.map(async (t) => {
      const D = t.familles ? VOC.carte(t.familles).D : t.domaines, P = GRAND.parDomaine, gr = D * P >= 1800 ? Math.max(2, PETIT - 1) : PETIT;
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }, V("sans-carrefours")], Object.assign({ parDomaine: P }, t), gr, COURT);
      return { domaines: D, notions: D * P, familles: t.familles || 0, hasard: !t.familles, graines: gr, tour: r[0].tour, total: r[0].total, taches: r[0].taches, entretien: r[0].entretien, encombrement: r[0].encombrement, routes: r[0].routes, largeur: r[0].largeur, parIdee: r[0].parIdee, ideesReliees: r[0].ideesReliees,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr, sansCarrefours: r[3].ecart, sansCarrefoursErr: r[3].ecartErr };
    }));
  },
  // 11. Qui pense : un généraliste, à qui l'on demande de tout, ou un spécialiste. La carte et le trafic sont les mêmes ; changent
  //     les domaines où naissent les besoins, et ce que le métier apprend : douze notions que les autres n'ont pas, acquises en
  //     pratiquant, d'où naissent des besoins. (a) Chaque profil au degré de départ, avec ce que rapporte chaque mécanisme, et le
  //     même sans son savoir (ses notions sont alors celles de tout le monde). (b) Trois degrés de spécialisation. (c) Des
  //     questions, posées sans que le système apprenne : celles de la spécialité et des questions quelconques, avant le premier
  //     tour et après le dernier ; le généraliste répond aux mêmes. Une question ne réunit que des notions de la carte.
  async profils(R) {
    const D0 = MQ.DEFAUTS.monde, S0 = D0.specialisation, degres = rapide ? [S0] : [0.4, S0, 0.9], NQ = rapide ? 100 : 300, liste = CARTE.profils;
    const VAR = [V("complet"), V("sans-creation"), V("sans-tatonnement"), V("sans-divagation"), V("sans-exploration"), { id: "habitudes", o: LIBRE0 }, V("sans-projection"), V("base-fermable")];
    const CLES = ["total", "taches", "libre", "construction", "entretien", "parArticulation", "effortParArticulation", "routes", "largeur", "ideesReliees", "gardees", "creations", "parIdee", "satures", "pleins", "ebullition", "temperance",
      "coutInterne", "coutCroisee", "trouvees", "projections", "calibrations", "calib", "chantiers", "fermetures", "improvisations",
      "partSpecialite", "partAlentours", "partAilleurs", "coutSpecialite", "coutAlentours", "coutAilleurs", "largeurSpecialite", "largeurAlentours", "largeurAilleurs", "largeurParNotionSpecialite", "largeurParNotionAilleurs",
      "pleinsSpecialite", "densiteSpecialite", "densiteAilleurs", "baseSentiers", "baseRoutes", "ideesTerritoire", "notionsParDemande", "trajetsParDemande", "tour", "besoins", "notions",
      // ce que le métier apprend, et les domaines nés des créations
      "apprises", "partMetier", "coutMetier", "apprentissage", "routesMetier", "largeurMetier", "routesMetierDedans", "routesMetierSpecialite", "routesMetierLoin", "appuis", "appuisSentiers", "appuisLargeur",
      "premiereApprise", "derniereApprise", "besoinsFin", "besoinsMetier", "pratique", "domainesNes", "domainesDissous", "domaines", "domainesFin", "notionsEnDomaine", "besoinsPropresFin", "partPropre", "coutPropre", "coutMonde", "pairesDomaines", "routesDomaines"];
    const sondes = (l) => ({ nb: NQ, graine: 77, listes: [{ id: "quelconque", profil: null }].concat(l.map((p) => ({ id: p.id, profil: { specialite: p.specialite } }))) });
    // le monde d'un profil : sa spécialité, et (si on le lui laisse) ce que son métier lui apprend
    const mondeProfil = (p, d, avecSavoir) => ({ profil: { specialite: p.specialite, savoir: avecSavoir && p.savoir ? { appuis: p.savoir.appuis } : null }, specialisation: d });
    // un cas : un monde, PETIT graines, quelques variantes ; les questions ne sont posées qu'au modèle complet (la première variante)
    const cas = (m, variantes, q) => Promise.all(variantes.map((v, i) => Promise.all(Array.from({ length: PETIT }, (_, g) => essai(g + 1, v.o || {}, Object.assign({}, GRAND, m), COURT, null, i === 0 ? q : null)))));
    const resume = (brut, variantes) => {
      const x = {}, c = brut[0];
      for (const k of CLES) x[k] = moyenne(c.map((b) => b[k]).filter(Number.isFinite));
      x.parArticulationErr = erreurType(c.map((b) => b.parArticulation));
      x.parGraine = c.map((b) => b.parArticulation);                  // pour comparer au généraliste, monde par monde
      x.variantes = {};
      variantes.forEach((v, i) => { if (i) { const e = ecartDe(brut[i].map((b) => b.total), c.map((b) => b.total)); x.variantes[v.id] = { ecart: e.ecart, err: e.err }; } });
      x.questions = {}; x.questionsAvant = {};
      for (const id of Object.keys(c[0].questions || {})) { x.questions[id] = c.map((b) => b.questions[id]); x.questionsAvant[id] = moyenne(c.map((b) => b.questionsAvant[id])); }
      return x;
    };
    const [G, parProfil, sansSavoir] = await Promise.all([
      cas({}, VAR, sondes(liste)),
      Promise.all(liste.map((p) => Promise.all(degres.map((d) => cas(mondeProfil(p, d, true), d === S0 ? VAR : [VAR[0]], sondes([p])))))),
      Promise.all(liste.map((p) => cas(mondeProfil(p, S0, false), [VAR[0]], sondes([p])))),      // le même spécialiste, sans son savoir
    ]);
    const g = resume(G, VAR);
    // un écart apparié, monde par monde : (a − b) / b, en pour cent
    const apparie = (a, b) => { const e = ecartDe(a, b); return { ecart: e.ecart, err: e.err }; };
    const question = (x, id, idG) => ({ avant: x.questionsAvant[id], apres: moyenne(x.questions[id]), generaliste: moyenne(g.questions[idG]), ecart: apparie(x.questions[id], g.questions[idG]) });
    // les alentours d'une spécialité : les domaines qu'un lien de la carte lui réunit
    const alentours = (sp) => { const l = new Set(); for (const q of CARTE.relations) { if (sp.includes(q[0]) && !sp.includes(q[1])) l.add(q[1]); if (sp.includes(q[1]) && !sp.includes(q[0])) l.add(q[0]); } return l.size; };
    const propre = (x) => { const y = Object.assign({}, x); delete y.parGraine; delete y.questions; delete y.questionsAvant; return y; };
    const complet = (x, p) => Object.assign(propre(x), { ecartGeneraliste: apparie(x.parGraine, g.parGraine), question: question(x, p.id, p.id), quelconque: question(x, "quelconque", "quelconque") });
    const lignes = liste.map((p, i) => ({ id: p.id, nom: p.nom, un: p.un, specialite: p.specialite.map((k) => CARTE.domaines[k].nom), alentours: alentours(p.specialite), savoir: p.savoir ? p.savoir.nom : null,
      generaliste: { question: moyenne(g.questions[p.id]), questionAvant: g.questionsAvant[p.id] },   // le généraliste devant les questions de cette spécialité
      degres: degres.map((d, k) => {
        const x = resume(parProfil[i][k], d === S0 ? VAR : [VAR[0]]), ligne = Object.assign(complet(x, p), { specialisation: d, depart: d === S0 });
        // au degré de départ : le même sans son savoir, et ce que le savoir change à la dépense par articulation, monde par monde
        if (d === S0) { const y = resume(sansSavoir[i], [VAR[0]]); ligne.sans = complet(y, p); ligne.ecartSavoir = apparie(x.parGraine, y.parGraine); }
        return ligne;
      }) }));
    // la moyenne des profils ; l'erreur type est prise d'un profil à l'autre
    const NUM = CLES.concat(["parArticulationErr"]);
    const moyenneDe = (L) => {
      const x = { profils: L.length, se: {} };
      for (const c of NUM) { const a = L.map((y) => y[c]).filter(Number.isFinite); x[c] = moyenne(a); x.se[c] = erreurType(a); }
      const moyE = (fn) => { const a = L.map(fn).filter(Number.isFinite); return { ecart: moyenne(a), err: erreurType(a) }; };
      x.ecartGeneraliste = moyE((y) => y.ecartGeneraliste.ecart);
      x.variantes = {};
      for (const v of VAR.slice(1)) if (L[0].variantes && L[0].variantes[v.id]) x.variantes[v.id] = moyE((y) => y.variantes[v.id].ecart);
      for (const q of ["question", "quelconque"]) x[q] = { avant: moyenne(L.map((y) => y[q].avant)), apres: moyenne(L.map((y) => y[q].apres)), apresErr: erreurType(L.map((y) => y[q].apres)), generaliste: moyenne(L.map((y) => y[q].generaliste)), ecart: moyE((y) => y[q].ecart.ecart) };
      if (L[0].ecartSavoir) x.ecartSavoir = moyE((y) => y.ecartSavoir.ecart);
      return x;
    };
    const moyennes = degres.map((d, k) => {
      const L = lignes.map((l) => l.degres[k]), x = Object.assign(moyenneDe(L), { specialisation: d, depart: d === S0 });
      if (d === S0) x.sans = moyenneDe(L.map((y) => y.sans));
      return x;
    });
    R.profils = { specialisation: S0, partSpecialite: D0.partSpecialite, apprentissage: D0.apprentissage, besoinsParNotion: D0.besoinsParNotion, parSavoir: GRAND.parDomaine, degres, nbQuestions: NQ, mondes: PETIT, tours: COURT,
      generaliste: Object.assign(propre(g), { quelconque: { avant: g.questionsAvant.quelconque, apres: moyenne(g.questions.quelconque) } }), lignes, moyennes };
  },
};

async function calculer(base) {
  const t0 = Date.now(), R = base || {}, D = MQ.DEFAUTS;
  R.protocole = { mondes: GRAINES, mondesBalayages: PETIT, tours: TOURS, toursBalayages: COURT, notions: CARTE.D * GRAND.parDomaine, domaines: CARTE.D, familles: GRAND.familles,
    liensBase: CARTE.relations.filter((q) => q[4]).length, rapprochements: CARTE.relations.filter((q) => !q[4]).length,
    ponts: D.monde.ponts, depart: D.monde.depart, echange: D.monde.echange, portee: D.monde.portee, lointain: D.monde.lointain, charniere: D.monde.charniere,
    prix: D.systeme.prixLargeur, forfait: D.systeme.forfait, plafond: D.systeme.plafond, divagation: D.systeme.divagation, exploration: D.systeme.exploration, tatonnement: D.systeme.tatonnement, creation: D.systeme.creation,
    capTraitement: D.systeme.capTraitement, capDistribution: D.systeme.capDistribution,
    focus: D.monde.focus, ampleur: D.monde.ampleur, ampleurMin: D.monde.ampleurMin, ampleurMax: D.monde.ampleurMax, tissage: D.monde.tissage, fil: D.monde.fil, centralite: D.monde.centralite, attrait: D.monde.attrait, trafic: D.monde.trafic, besoinsParCreation: D.monde.besoinsParCreation, partTransversale: D.monde.partTransversale, domainesMax: D.monde.domainesMax,
    unitesParNotion: D.monde.unitesParNotion, unitesParDomaine: D.monde.unitesParDomaine,
    specialisation: D.monde.specialisation, partSpecialite: D.monde.partSpecialite, profils: CARTE.profils.length, apprentissage: D.monde.apprentissage, besoinsParNotion: D.monde.besoinsParNotion,
    ponderation: D.systeme.ponderation, niveauEbullition: D.systeme.niveauEbullition, toleranceEbullition: D.systeme.toleranceEbullition, poidsEbullition: D.systeme.poidsEbullition, refEbullition: D.regles.refEbullition, tauEbullition: D.regles.tauEbullition };
  console.log(`Maquette : monde de ${R.protocole.notions} notions · ${TOURS} tours · ${GRAINES} mondes (${PETIT} pour les balayages) · ${NB} processus`);
  for (const [nom, fn] of Object.entries(PARTIES)) {
    if (partie && partie !== nom) continue;
    await fn(R);
    console.log(`  ${nom} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    writeFileSync(fichier, JSON.stringify(R, null, 1) + "\n");       // chaque partie est gardée dès qu'elle est finie : on peut reprendre avec --partie
  }
  arreter();
  R.secondes = (R.secondes && partie ? R.secondes : 0) + Math.round((Date.now() - t0) / 1000);
  return R;
}

/* ---- tableaux ---- */
function tableaux(R) {
  const T = {}, P = R.protocole, tete = (...c) => ["| " + c.map((x) => x[0]).join(" | ") + " |", "|" + c.map((x) => (x[1] ? "---:" : "---")).join("|") + "|"];
  const gras = (oui, s) => (oui ? "**" + s + "**" : s);
  if (R.variantes) {
    const c0 = R.variantes[0];
    T.VARIANTES = tete(["Variante"], ["Dépense par pas", 1], ["dont tâches", 1], ["dont activité libre", 1], ["dont chantiers", 1], ["dont entretien", 1], ["Routes", 1], ["Pensées passant par une idée", 1], ["Pensées nées d’un de ses domaines nouveaux", 1], ["Écart au modèle complet", 1], ["Le même, sans compter l’activité libre", 1], ["Mondes où elle fait moins bien", 1])
      .concat(R.variantes.map((r, i) => `| ${gras(i === 0, r.nom)} | ${f(r.total, 3)} | ${f(r.taches, 3)} | ${f(r.libre, 3)} | ${f(r.construction, 3)} | ${f(r.entretien, 3)} | ${f(r.routes, 0)} | ${pct(r.parIdee, 1)} | ${pct(r.partPropre, 1)} | ${i === 0 ? "référence" : pc(r.ecart, r.ecartErr)} | ${i === 0 ? "référence" : pc(r.ecartHors, r.ecartHorsErr)} | ${i === 0 ? "—" : r.pire + " sur " + r.graines} |`)).join("\n");
    const formes = [["Tâtonner", "Tatonnement", c0.tatonnement, c0.multTatonnement], ["Explorer au hasard", "Exploration", c0.exploration, c0.multExploration], ["Divaguer", "Divagation", c0.divagation, c0.multDivagation]];
    T.FORMES = tete(["Forme d’activité libre"], ["Dépense par pas", 1], ["Essais par monde", 1], ["Liaisons trouvées", 1], ["Chantiers ouverts à cette occasion", 1], ["Idées nées", 1], ["Idées qui ont reçu une route", 1], ["Part apprise, à la fin", 1])
      .concat(formes.map(([nom, k, dep, mu]) => `| ${nom} | ${f(dep, 3)} | ${f(c0["essais" + k], 0)} | ${f(c0["trouvees" + k], 0)} | ${f(c0["chantiers" + k], 0)} | ${f(c0["creations" + k], 0)} | ${f(c0["gardees" + k], 1)} | × ${f(mu, 2)} |`)).join("\n");
    T.DETAIL = `Dans le modèle complet, un monde de ${f(c0.notions, 0)} notions compte ${f(c0.besoins, 0)} besoins habituels et ${f(c0.tour, 0)} pas par tour. Une pensée réunit ${f(c0.notionsParDemande, 1)} notions en moyenne, de ${f(c0.domainesParDemande, 2)} domaines, et les articule par ${f(c0.trajetsParDemande, 1)} articulations, dont ${f(100 * c0.partCroisees, 0)} % entre deux domaines. Pour les faire, elle emprunte ${f(c0.voiesParArticulation, 2)} voies par articulation et traverse ${f(c0.passagesParDemande, 1)} notions qui ne sont pas les siennes. Une articulation coûte ${f(c0.coutInterne, 2)} dans un domaine et ${f(c0.coutCroisee, 2)} entre deux domaines. Par pas (une pensée), le système dépense ${f(c0.taches, 3)} sur les tâches (dont ${f(c0.encombrement, 3)} dus à la charge des carrefours traversés), ${f(c0.libre, 3)} en activité libre (${f(c0.tatonnement, 3)} à tâtonner, ${f(c0.exploration, 3)} à explorer au hasard, ${f(c0.divagation, 3)} à divaguer ; la création de notions compte pour ${f(c0.creation, 3)} dans ces trois postes), ${f(c0.construction, 3)} en chantiers et projections, et ${f(c0.entretien, 3)} en entretien (${f(c0.largeurPayee, 3)} pour la largeur, ${f(c0.forfait, 3)} de forfaits). L’activité libre fait ${f(100 * c0.partLibre, 1)} % de la dépense, l’entretien ${f((100 * c0.entretien) / c0.total, 0)} %. Il garde en moyenne ${f(c0.largeur, 0)} de largeur (${f(c0.largeur / c0.notions, 1)} par notion) sur ${f(c0.routes, 0)} routes, ouvre ${f(c0.chantiers, 0)} chantiers et ferme ${f(c0.fermetures, 0)} routes. En moyenne, ${f(c0.satures, 1)} notions sont chargées au-delà de leur capacité de traitement, et ${f(c0.pleins, 0)} ont atteint leur limite de largeur. Toute la dépense, rapportée à une articulation : ${f(c0.parArticulation, 3)}.`;
    T.CENTRALITE = `Dans le modèle complet, la notion la plus articulée d’une pensée tient à ${f(c0.pivotParDemande, 1)} autres en moyenne : ${f(100 * c0.partPivot, 0)} % des articulations de la pensée passent par elle. D’une pensée à l’autre, la notion la plus centrale de chaque domaine figure dans ${f(100 * c0.partRang1, 0)} % des articulations ; les trois plus centrales prennent ${f(100 * c0.boutsRang3, 0)} % des bouts d’articulation, alors qu’elles ne sont que trois sur douze. À la fin, une notion de rang 1 garde ${f(c0.routesRang1, 1)} routes en moyenne (${f(c0.routesMaxRang1, 0)} pour la mieux reliée, en moyenne d’un monde à l’autre), pour ${f(c0.largeurRang1, 1)} de largeur en tout, et ${f(100 * c0.pleinsRang1, 0)} % d’entre elles ont atteint leur limite de distribution (${f(P.capDistribution, 0)}). Une notion de rang 2 ou 3 garde ${f(c0.routesRang23, 1)} routes, une notion ordinaire (rangs 4 à 12) ${f(c0.routesAutres, 1)}.`;
    T.IDEES = `Dans le modèle complet, ${f(c0.creations, 0)} notions nouvelles naissent par monde en ${P.tours} tours : ${f(c0.creationsTatonnement, 0)} en tâtonnant, ${f(c0.creationsExploration, 0)} en explorant au hasard, ${f(c0.creationsDivagation, 0)} en divaguant. ${f(c0.gardees, 0)} reçoivent au moins une route (${f(c0.gardeesTatonnement, 0)} nées du tâtonnement, ${f(c0.gardeesExploration, 0)} de l’exploration, ${f(c0.gardeesDivagation, 0)} de la divagation). En moyenne, ${f(c0.idees, 0)} idées sont en mémoire, dont ${f(c0.ideesReliees, 0)} reliées au réseau ; ${f(c0.articulations, 0)} fois, une notion de plus s’est révélée pouvoir s’y relier. À la fin, une idée reliée a ${f(c0.traveesParIdee, 2)} routes en moyenne (la plus reliée en a ${f(c0.traveesMax, 0)}, en moyenne d’un monde à l’autre), et ${f(100 * c0.ideesATrois, 0)} % en ont trois ou plus : ce ne sont plus des ponts entre deux notions, mais des nœuds où plusieurs s’articulent. ${f(c0.traveesNaissance, 0)} travées de plus que les deux premières ont été ouvertes dès la naissance. ${f(100 * c0.parIdee, 1)} % des pensées passent par au moins une notion créée. Quand deux notions créées et gardées sont nées entre les deux mêmes domaines, elles forment un domaine nouveau : il s’en forme ${f(c0.domainesNes, 1)} par monde en ${P.tours} tours, ${c0.domainesDissous < 0.05 ? "aucun ne se défait" : f(c0.domainesDissous, 1) + " se défont ensuite"}, et il en reste ${f(c0.domainesFin, 1)} à la fin, qui réunissent ${f(c0.notionsEnDomaine, 1)} notions en tout. Chaque notion créée qui entre dans un domaine nouveau y fait naître ${f(P.besoinsParCreation, 0) === "1" ? "un besoin" : f(P.besoinsParCreation, 0) + " besoins"}, que le système est seul à avoir : ${f(c0.besoinsPropresNes, 0)} naissent par monde, ${f(c0.besoinsPropres, 1)} sont en vie en moyenne, ${f(c0.besoinsPropresFin, 1)} à la fin. ${pct(c0.partPropre, 1)} des pensées du système en viennent : il les pense à la place de celles que le monde présente. Une de leurs articulations coûte ${f(c0.coutPropre, 2)}, contre ${f(c0.coutMonde, 2)} pour une pensée du monde. À la fin, sur ${f(c0.pairesDomaines, 1)} paires de notions d’un même domaine nouveau, ${f(c0.routesDomaines, 1)} ont une route${Number.isFinite(c0.largeurDomaines) ? ", de " + f(c0.largeurDomaines, 1) + " de largeur en moyenne" : ""}.`;
    T.REGULATION = `Dans le modèle complet, la dose de la part libre vaut en moyenne ${f(c0.dose, 2)} fois le réglage de départ. À la fin, le système a multiplié la part du tâtonnement par ${f(c0.multTatonnement, 2)}, celle de l’exploration au hasard par ${f(c0.multExploration, 2)}, celle de la divagation par ${f(c0.multDivagation, 2)} et la chance de créer par ${f(c0.multCreation, 2)}. Il a vérifié ${f(c0.calibrations, 0)} projections par monde : les routes construites donnent en moyenne ${f(c0.calib, 2)} fois ce qu’il en attendait. Il a cessé de chercher une liaison directe entre ${f(c0.renoncements, 0)} paires de domaines. Sa jauge d’ébullition vaut ${f(c0.ebullition, 0)} en moyenne ; la pondération a multiplié la part libre par ${f(c0.temperance, 2)} en moyenne, et la jauge a passé ${f(100 * c0.ebHors, 0)} % du temps à plus de ${f(P.toleranceEbullition, 0)} points du niveau visé.`;
    const signes = [["Agitation", "Agitation", (x) => f(100 * x, 2) + " % de l’effort"], ["Naissances", "Naissances", (x) => f(x, 2) + " par tour pour 100 notions"], ["Trouvailles", "Trouvailles", (x) => f(x, 2) + " par tour pour 100 notions"], ["Chantiers", "Chantiers", (x) => f(x, 2) + " par tour pour 100 notions"], ["Étonnement", "Etonnement", (x) => f(100 * x, 1) + " % des articulations"]];
    T.SIGNES = tete(["Signe"], ["Poids dans la jauge", 1], ["Référence (vaut 50 sur 100)", 1], ["Valeur moyenne, modèle complet", 1], ["Note moyenne sur 100", 1])
      .concat(signes.map(([nom, k, fmt]) => { const q = k.toLowerCase(); return `| ${nom} | ${f(P.poidsEbullition[q], 2)} | ${fmt(P.refEbullition[q])} | ${fmt(c0["brut" + k])} | ${f(c0["eb" + k], 0)} |`; })).join("\n");
    T.EBULLITION = tete(["Variante"], ["Jauge moyenne", 1], ["Agitation", 1], ["Naissances", 1], ["Trouvailles", 1], ["Chantiers", 1], ["Étonnement", 1], ["Pondération moyenne de la part libre", 1], ["Dépense : écart au modèle complet", 1])
      .concat(R.variantes.map((r, i) => `| ${gras(i === 0, r.nom)} | ${f(r.ebullition, 0)} | ${f(r.ebAgitation, 0)} | ${f(r.ebNaissances, 0)} | ${f(r.ebTrouvailles, 0)} | ${f(r.ebChantiers, 0)} | ${f(r.ebEtonnement, 0)} | × ${f(r.temperance, 2)} | ${i === 0 ? "référence" : pc(r.ecart, r.ecartErr)} |`)).join("\n");
  }
  if (R.pensees) {
    T.PENSEES = tete(["Monde"], ["Notions par pensée", 1], ["Articulations par pensée", 1], ["La notion la plus articulée tient à", 1], ["Articulations entre domaines", 1], ["Besoins habituels", 1], ["Dépense par articulation", 1], ["dans un domaine", 1], ["entre deux domaines", 1], ["Sans création", 1], ["Sans aucune activité libre", 1])
      .concat(R.pensees.map((x) => `| ${gras(x.depart, x.nom)} | ${f(x.notions, 1)} | ${f(x.articulations, 1)} | ${f(x.pivot, 1)} autres | ${pct(x.partCroisees, 1)} | ${f(x.besoins, 0)} | ${f(x.parArticulation, 3)} ± ${f(x.parArticulationErr, 3)} | ${f(x.coutInterne, 2)} | ${f(x.coutCroisee, 2)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} |`)).join("\n");
    T.CENTRALES = tete(["Monde"], ["Articulations où figure la notion la plus centrale d’un domaine", 1], ["Routes qu’elle garde, à la fin", 1], ["dont la mieux reliée", 1], ["Sa largeur de routes", 1], ["Celles qui ont atteint leur limite", 1], ["Routes d’une notion de rang 2 ou 3", 1], ["Routes d’une notion ordinaire (rangs 4 et plus)", 1])
      .concat(R.pensees.map((x) => `| ${gras(x.depart, x.nom)} | ${pct(x.partRang1, 0)} | ${f(x.routesRang1, 1)} ± ${f(x.routesRang1Err, 1)} | ${f(x.routesMaxRang1, 0)} | ${f(x.largeurRang1, 1)} | ${pct(x.pleinsRang1, 0)} | ${f(x.routesRang23, 1)} | ${f(x.routesAutres, 1)} ± ${f(x.routesAutresErr, 1)} |`)).join("\n");
    T.PENSEES_IDEES = tete(["Monde"], ["Idées qui ont reçu une route", 1], ["Routes par idée reliée", 1], ["Idées à trois routes ou plus", 1], ["Pensées passant par une idée", 1], ["Idées traversées par pensée", 1], ["Jauge d’ébullition", 1])
      .concat(R.pensees.map((x) => `| ${gras(x.depart, x.nom)} | ${f(x.gardees, 0)} | ${f(x.traveesParIdee, 2)} ± ${f(x.traveesParIdeeErr, 2)} | ${pct(x.ideesATrois, 0)} ± ${f(100 * x.ideesATroisErr, 0)} | ${pct(x.parIdee, 1)} | ${f(x.ideesParPensee, 2)} | ${f(x.ebullition, 0)} |`)).join("\n");
  }
  if (R.niveaux) T.NIVEAUX = tete(["Pondération"], ["Jauge obtenue", 1], ["Pondération moyenne de la part libre", 1], ["Dépense par pas", 1], ["dont activité libre", 1], ["Idées nées", 1], ["Idées qui ont reçu une route", 1], ["Écart à « sans pondération »", 1])
    .concat(R.niveaux.map((x, i) => `| ${gras(x.id === "depart", x.nom)} | ${f(x.ebullition, 0)} | × ${f(x.temperance, 2)} | ${f(x.total, 3)} | ${f(x.libre, 3)} | ${f(x.creations, 0)} | ${f(x.gardees, 0)} | ${i === 0 ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  if (R.gardefou) T.GARDEFOU = tete(["Réglage de la part libre"], ["Sans pondération : dépense", 1], ["jauge", 1], ["Avec pondération : dépense", 1], ["jauge", 1], ["pondération moyenne", 1], ["Ce que la pondération change", 1])
    .concat(R.gardefou.map((x) => `| ${x.nom} | ${f(x.sans, 3)} | ${f(x.sansEb, 0)} | ${f(x.avec, 3)} | ${f(x.avecEb, 0)} | × ${f(x.temperance, 2)} | ${pc(x.ecart, x.ecartErr)} |`)).join("\n");
  const nomPonts = { arbre: "De quoi tout relier, sans plus", base: "Tous les liens de base", tous: "Les liens de base et les rapprochements" };
  if (R.mondes) T.MONDES = tete(["Construit au départ"], ["Unités échangées par lien", 1], ["Dépense du modèle complet", 1], ["Articulation entre deux domaines", 1], ["Liaisons trouvées", 1], ["Idées qui ont reçu une route", 1], ["Pensées passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1])
    .concat(R.mondes.map((x) => { const ici = x.ponts === P.ponts && x.echange === P.echange; return `| ${gras(ici, nomPonts[x.ponts])} | ${gras(ici, String(x.echange))} | ${f(x.total, 3)} | ${f(x.coutCroisee, 2)} | ${f(x.trouvees, 0)} | ${f(x.gardees, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} |`; })).join("\n");
  if (R.architecture) T.ARCHITECTURE = tete(["Monde"], ["Notions par pensée", 1], ["Dépense par pas", 1], ["Dépense par articulation", 1], ["Articulation dans un domaine", 1], ["entre deux domaines", 1], ["Routes de la notion la plus centrale", 1], ["Routes d’une notion ordinaire", 1], ["Idées qui ont reçu une route", 1], ["Pensées passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1])
    .concat(R.architecture.filter((x) => !String(x.id).startsWith("besoins-")).map((x) => `| ${gras(x.depart, x.nom)} | ${f(x.notions, 1)} | ${f(x.total, 3)} | ${f(x.parArticulation, 3)} ± ${f(x.parArticulationErr, 3)} | ${f(x.coutInterne, 2)} | ${f(x.coutCroisee, 2)} | ${f(x.routesRang1, 1)} ± ${f(x.routesRang1Err, 1)} | ${f(x.routesAutres, 1)} ± ${f(x.routesAutresErr, 1)} | ${f(x.gardees, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} |`)).join("\n");
  // les besoins nés dans les domaines nouveaux : aucun, un par notion (le réglage de départ), ou trois
  if (R.architecture && R.architecture.some((x) => x.id === "besoins-3")) {
    const nomB = { "besoins-0": "Aucun", depart: "Un : le réglage de départ", "besoins-3": "Trois, comme pour une notion apprise" }, ordre = ["besoins-0", "depart", "besoins-3"];
    T.BESOINS_DOMAINES = tete(["Besoins que fait naître une notion créée en entrant dans un domaine"], ["Domaines nouveaux, à la fin", 1], ["Besoins nés de ces domaines, à la fin", 1], ["Pensées qui en viennent", 1], ["Une de leurs articulations coûte", 1], ["Une articulation d’une pensée du monde", 1], ["Paires de notions d’un même domaine nouveau reliées par une route", 1], ["Dépense par pas", 1], ["Dépense par articulation", 1])
      .concat(ordre.map((id) => R.architecture.find((x) => x.id === id)).filter(Boolean).map((x) => `| ${gras(x.depart, nomB[x.id])} | ${f(x.domainesFin, 1)} | ${f(x.besoinsPropresFin, 1)} | ${pct(x.partPropre, 1)} | ${Number.isFinite(x.coutPropre) ? f(x.coutPropre, 2) : "—"} | ${f(x.coutMonde, 2)} | ${f(x.routesDomaines, 1)} sur ${f(x.pairesDomaines, 1)} | ${f(x.total, 3)} | ${f(x.parArticulation, 3)} ± ${f(x.parArticulationErr, 3)} |`)).join("\n");
  }
  if (R.carrefours) T.CARREFOURS = tete(["Réglage"], ["Dépense par pas", 1], ["dont charge des carrefours", 1], ["Notions au-delà de leur capacité", 1], ["Notions à leur limite de largeur", 1], ["Routes", 1], ["Idées qui ont reçu une route", 1], ["Pensées passant par une idée", 1], ["Écart", 1])
    .concat(R.carrefours.map((x, i) => `| ${gras(i === 0, x.nom)} | ${f(x.total, 3)} | ${f(x.encombrement, 3)} | ${f(x.satures, 1)} | ${f(x.pleins, 0)} | ${f(x.routes, 0)} | ${f(x.gardees, 0)} | ${pct(x.parIdee, 1)} | ${i === 0 ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  if (R.prix) T.PRIX = tete(["Prix de la largeur, par tour", 1], ["Largeur gardée", 1], ["par notion", 1], ["Routes", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.prix.map((x) => `| ${gras(x.depart, f(x.prix, 3))} | ${f(x.largeur, 0)} | ${f(x.largeur / x.notions, 1)} | ${f(x.routes, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.forfait) T.FORFAIT = tete(["Forfait par route, par tour", 1], ["Routes", 1], ["Largeur gardée", 1], ["Routes fermées par décision", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.forfait.map((x) => `| ${gras(x.depart, f(x.forfait, 3))} | ${f(x.routes, 0)} | ${f(x.largeur, 0)} | ${f(x.fermetures, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.plafond) T.PLAFOND = tete(["Plafond, par notion", 1], ["Largeur gardée", 1], ["Dépense par pas", 1], ["Écart", 1])
    .concat(R.plafond.map((x) => `| ${gras(x.depart, f(x.plafond, 0))} | ${f(x.largeur / x.notions, 1)} par notion | ${f(x.total, 3)} | ${x.depart ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  if (R.regles) T.REGLES = tete(["Règle d’entretien"], ...R.regles.plafonds.flatMap((p) => [["Plafond " + f(p, 0) + " : dépense", 1], ["routes", 1], ["largeur par notion", 1], ["écart à la règle « au juste prix »", 1]]))
    .concat(R.regles.lignes.map((l, i) => `| ${gras(i === 0, l.nom)} | ` + l.cas.map((c) => `${f(c.total, 3)} | ${f(c.routes, 0)} | ${f(c.largeur / c.notions, 1)} | ${i === 0 ? "référence" : pc(c.ecart, c.ecartErr)}`).join(" | ") + " |")).join("\n");
  if (R.taille) T.TAILLE = tete(["Monde"], ["Notions", 1], ["Pas par tour", 1], ["Dépense par pas", 1], ["dont charge des carrefours", 1], ["Routes par notion", 1], ["Idées reliées", 1], ["Pensées passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1], ["Sans limite aux carrefours", 1])
    .concat(R.taille.map((x) => { const ici = !x.hasard && x.notions === P.notions; return `| ${gras(ici, x.hasard ? "Carte tirée au hasard" : "Carte écrite, " + x.familles + " familles")} | ${gras(ici, String(x.notions))} | ${f(x.tour, 0)} | ${f(x.total, 3)} | ${f(x.encombrement, 3)} | ${f(x.routes / x.notions, 2)} | ${f(x.ideesReliees, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} | ${pc(x.sansCarrefours, x.sansCarrefoursErr)} |`; })).join("\n");
  if (R.profils) {
    const Q = R.profils, G = Q.generaliste, dep = (l) => l.degres.find((d) => d.depart), M = Q.moyennes.find((d) => d.depart), qui = (l) => l.un.charAt(0).toUpperCase() + l.un.slice(1) + " (" + l.specialite.join(", ") + ")";
    const moyNom = "Moyenne des " + Q.lignes.length + " spécialistes", pcE = (e) => pc(e.ecart, e.err);
    T.PROFILS = tete(["Qui pense"], ["Dépense par pas", 1], ["Dépense par articulation", 1], ["Écart au généraliste", 1], ["Routes", 1], ["Largeur gardée", 1], ["dont dans la spécialité", 1], ["Notions de la spécialité à leur limite", 1], ["Liens de base réduits à un sentier", 1], ["Idées reliées", 1], ["Pensées passant par une idée", 1])
      .concat([`| ${gras(true, "Un généraliste")} | ${f(G.total, 3)} | ${f(G.parArticulation, 3)} | référence | ${f(G.routes, 0)} | ${f(G.largeur, 0)} | — | — | ${f(G.baseSentiers, 0)} sur ${f(G.baseRoutes, 0)} | ${f(G.ideesReliees, 0)} | ${pct(G.parIdee, 1)} |`])
      .concat(Q.lignes.map((l) => { const x = dep(l); return `| ${qui(l)} | ${f(x.total, 3)} | ${f(x.parArticulation, 3)} | ${pcE(x.ecartGeneraliste)} | ${f(x.routes, 0)} | ${f(x.largeur, 0)} | ${pct(x.largeurSpecialite)} | ${pct(x.pleinsSpecialite)} | ${f(x.baseSentiers, 0)} sur ${f(x.baseRoutes, 0)} | ${f(x.ideesReliees, 0)} | ${pct(x.parIdee, 1)} |`; }))
      .concat([`| ${moyNom} | ${f(M.total, 3)} | ${f(M.parArticulation, 3)} | ${pcE(M.ecartGeneraliste)} | ${f(M.routes, 0)} | ${f(M.largeur, 0)} | ${pct(M.largeurSpecialite)} | ${pct(M.pleinsSpecialite)} | ${f(M.baseSentiers, 0)} sur ${f(M.baseRoutes, 0)} | ${f(M.ideesReliees, 0)} | ${pct(M.parIdee, 1)} |`]).join("\n");
    T.PROFILS_ZONES = tete(["Qui pense"], ["Pensées qui restent dans la spécialité", 1], ["qui vont jusqu’aux alentours", 1], ["qui vont ailleurs", 1], ["Une articulation coûte : dans la spécialité", 1], ["dans les alentours", 1], ["ailleurs", 1], ["Paires de notions d’un même domaine reliées par une route : dans la spécialité", 1], ["ailleurs", 1])
      .concat([`| ${gras(true, "Un généraliste")} | — | — | 100 % | — | — | ${f(G.coutAilleurs, 2)} | — | ${pct(G.densiteAilleurs)} |`])
      .concat(Q.lignes.map((l) => { const x = dep(l); return `| ${qui(l)} | ${pct(x.partSpecialite)} | ${pct(x.partAlentours)} | ${pct(x.partAilleurs)} | ${f(x.coutSpecialite, 2)} | ${f(x.coutAlentours, 2)} | ${f(x.coutAilleurs, 2)} | ${pct(x.densiteSpecialite)} | ${pct(x.densiteAilleurs)} |`; }))
      .concat([`| ${moyNom} | ${pct(M.partSpecialite)} | ${pct(M.partAlentours)} | ${pct(M.partAilleurs)} | ${f(M.coutSpecialite, 2)} | ${f(M.coutAlentours, 2)} | ${f(M.coutAilleurs, 2)} | ${pct(M.densiteSpecialite)} | ${pct(M.densiteAilleurs)} |`]).join("\n");
    T.PROFILS_QUESTIONS = tete(["Qui répond"], ["Question de sa spécialité : au départ", 1], ["après " + Q.tours + " tours", 1], ["le généraliste, mêmes questions", 1], ["écart", 1], ["Question quelconque : au départ", 1], ["après " + Q.tours + " tours", 1], ["le généraliste", 1], ["écart", 1])
      .concat(Q.lignes.map((l) => { const x = dep(l); return `| ${qui(l)} | ${f(x.question.avant, 2)} | ${f(x.question.apres, 2)} | ${f(x.question.generaliste, 2)} | ${pcE(x.question.ecart)} | ${f(x.quelconque.avant, 2)} | ${f(x.quelconque.apres, 2)} | ${f(x.quelconque.generaliste, 2)} | ${pcE(x.quelconque.ecart)} |`; }))
      .concat([`| ${gras(true, moyNom)} | ${f(M.question.avant, 2)} | ${f(M.question.apres, 2)} | ${f(M.question.generaliste, 2)} | ${pcE(M.question.ecart)} | ${f(M.quelconque.avant, 2)} | ${f(M.quelconque.apres, 2)} | ${f(M.quelconque.generaliste, 2)} | ${pcE(M.quelconque.ecart)} |`]).join("\n");
    const vr = (x, id) => (x.variantes && x.variantes[id] ? pcE(x.variantes[id]) : "—");
    T.PROFILS_MECANISMES = tete(["Qui pense"], ["Sans création", 1], ["Sans tâtonnement", 1], ["Sans divagation", 1], ["Sans exploration au hasard", 1], ["Sans aucune activité libre", 1], ["Sans projection ni chantiers", 1], ["Si les liens de base peuvent se fermer", 1], ["Projections faites", 1], ["Chantiers ouverts", 1], ["Ce que donnent les routes construites, pour 1 attendu", 1], ["Jauge d’ébullition", 1])
      .concat([`| ${gras(true, "Un généraliste")} | ${vr(G, "sans-creation")} | ${vr(G, "sans-tatonnement")} | ${vr(G, "sans-divagation")} | ${vr(G, "sans-exploration")} | ${vr(G, "habitudes")} | ${vr(G, "sans-projection")} | ${vr(G, "base-fermable")} | ${f(G.projections, 0)} | ${f(G.chantiers, 0)} | ${f(G.calib, 2)} | ${f(G.ebullition, 0)} |`])
      .concat(Q.lignes.map((l) => { const x = dep(l); return `| ${qui(l)} | ${vr(x, "sans-creation")} | ${vr(x, "sans-tatonnement")} | ${vr(x, "sans-divagation")} | ${vr(x, "sans-exploration")} | ${vr(x, "habitudes")} | ${vr(x, "sans-projection")} | ${vr(x, "base-fermable")} | ${f(x.projections, 0)} | ${f(x.chantiers, 0)} | ${f(x.calib, 2)} | ${f(x.ebullition, 0)} |`; }))
      .concat([`| ${moyNom} | ${vr(M, "sans-creation")} | ${vr(M, "sans-tatonnement")} | ${vr(M, "sans-divagation")} | ${vr(M, "sans-exploration")} | ${vr(M, "habitudes")} | ${vr(M, "sans-projection")} | ${vr(M, "base-fermable")} | ${f(M.projections, 0)} | ${f(M.chantiers, 0)} | ${f(M.calib, 2)} | ${f(M.ebullition, 0)} |`]).join("\n");
    T.PROFILS_DEGRES = tete(["Degré de spécialisation"], ["Pensées qui restent dans la spécialité ou ses alentours", 1], ["Dépense par articulation", 1], ["Écart au généraliste", 1], ["Routes", 1], ["Largeur dans la spécialité", 1], ["Notions de la spécialité à leur limite", 1], ["Liens de base réduits à un sentier", 1], ["Idées reliées", 1], ["dont dans la spécialité ou ses alentours", 1], ["Notions apprises", 1], ["la dernière au tour", 1], ["Pensées nées d’une notion apprise", 1], ["Question de la spécialité", 1], ["Question quelconque", 1])
      .concat([`| Aucune : un généraliste | — | ${f(G.parArticulation, 3)} | référence | ${f(G.routes, 0)} | — | — | ${f(G.baseSentiers, 0)} | ${f(G.ideesReliees, 0)} | — | aucune | — | — | ${f(M.question.generaliste, 2)} | ${f(G.quelconque.apres, 2)} |`])
      .concat(Q.moyennes.map((x) => `| ${gras(x.depart, pct(x.specialisation) + " des besoins tiennent à la spécialité")} | ${pct(x.partSpecialite + x.partAlentours)} | ${f(x.parArticulation, 3)} | ${pcE(x.ecartGeneraliste)} | ${f(x.routes, 0)} | ${pct(x.largeurSpecialite)} | ${pct(x.pleinsSpecialite)} | ${f(x.baseSentiers, 0)} | ${f(x.ideesReliees, 0)} | ${pct(x.ideesTerritoire)} | ${f(x.apprises, 1)} sur ${Q.parSavoir} | ${f(x.derniereApprise, 0)} | ${pct(x.partMetier, 1)} | ${f(x.question.apres, 2)} | ${f(x.quelconque.apres, 2)} |`)).join("\n");
    // ce que le métier apprend, profil par profil : quand, ce que cela fait naître, ce que le réseau en fait, et ce que cela change
    if (M.sans) {
      const S = M.sans;
      T.PROFILS_SAVOIR = tete(["Qui pense"], ["Son savoir"], ["Première notion apprise, au tour", 1], ["Dernière, au tour", 1], ["Besoins en vie à la fin", 1], ["dont nés d’une notion apprise", 1], ["Pensées nées d’une notion apprise", 1], ["Une de leurs articulations coûte", 1], ["Une articulation de la spécialité, toutes pensées confondues", 1], ["Routes par notion apprise", 1], ["Largeur de ses routes", 1], ["Largeur moyenne d’un appui", 1], ["Dépense par articulation : sans son savoir", 1], ["avec", 1], ["Ce que le savoir change", 1])
        .concat(Q.lignes.map((l) => { const x = dep(l); return `| ${qui(l)} | ${l.savoir || "—"} | ${f(x.premiereApprise, 1)} | ${f(x.derniereApprise, 1)} | ${f(x.besoinsFin, 0)} | ${f(x.besoinsMetier, 0)} | ${pct(x.partMetier, 1)} | ${f(x.coutMetier, 2)} | ${f(x.coutSpecialite, 2)} | ${f(x.routesMetier, 1)} | ${f(x.largeurMetier, 1)} | ${f(x.appuisLargeur, 2)} | ${f(x.sans.parArticulation, 3)} | ${f(x.parArticulation, 3)} | ${pcE(x.ecartSavoir)} |`; }))
        .concat([`| ${gras(true, moyNom)} | — | ${f(M.premiereApprise, 1)} | ${f(M.derniereApprise, 1)} | ${f(M.besoinsFin, 0)} | ${f(M.besoinsMetier, 0)} | ${pct(M.partMetier, 1)} | ${f(M.coutMetier, 2)} | ${f(M.coutSpecialite, 2)} | ${f(M.routesMetier, 1)} | ${f(M.largeurMetier, 1)} | ${f(M.appuisLargeur, 2)} | ${f(S.parArticulation, 3)} | ${f(M.parArticulation, 3)} | ${pcE(M.ecartSavoir)} |`]).join("\n");
      // le même spécialiste avec et sans son savoir, devant le généraliste et devant les questions
      T.PROFILS_SANS = tete(["Moyenne des " + Q.lignes.length + " spécialistes"], ["Notions qu’il tient à la fin", 1], ["Dépense par pas", 1], ["Dépense par articulation", 1], ["Écart au généraliste", 1], ["Routes", 1], ["Largeur dans la spécialité", 1], ["Notions de la spécialité à leur limite", 1], ["Question de la spécialité", 1], ["écart au généraliste", 1], ["Question quelconque", 1], ["écart au généraliste", 1])
        .concat([`| Sans son savoir : les notions de tout le monde | ${f(S.notions, 0)} | ${f(S.total, 3)} | ${f(S.parArticulation, 3)} | ${pcE(S.ecartGeneraliste)} | ${f(S.routes, 0)} | ${pct(S.largeurSpecialite)} | ${pct(S.pleinsSpecialite)} | ${f(S.question.apres, 2)} | ${pcE(S.question.ecart)} | ${f(S.quelconque.apres, 2)} | ${pcE(S.quelconque.ecart)} |`,
          `| ${gras(true, "Avec son savoir : " + Q.parSavoir + " notions de plus, apprises en pratiquant")} | ${f(M.notions, 0)} | ${f(M.total, 3)} | ${f(M.parArticulation, 3)} | ${pcE(M.ecartGeneraliste)} | ${f(M.routes, 0)} | ${pct(M.largeurSpecialite)} | ${pct(M.pleinsSpecialite)} | ${f(M.question.apres, 2)} | ${pcE(M.question.ecart)} | ${f(M.quelconque.apres, 2)} | ${pcE(M.quelconque.ecart)} |`]).join("\n");
    }
  }
  T.PROTOCOLE = `Tous les mondes ont ${P.notions} notions en ${P.domaines} domaines, sauf dans le tableau des tailles. Tableau des variantes : ${P.mondes} mondes, ${P.tours} tours par monde. Autres tableaux : ${P.mondesBalayages} mondes, ${P.toursBalayages} tours. Tous les tours sont comptés, y compris ceux du début, où le réseau se construit. Monde de départ : la carte écrite, soit ${P.liensBase} liens de base et ${P.rapprochements} rapprochements entre ${P.domaines} domaines ; tous les liens de base sont des routes dès le départ, et aucune ne se ferme ensuite (faute d’usage, elle rétrécit jusqu’à un sentier) ; dans chaque domaine les routes partent de la notion la plus centrale ; chaque notion est portée par ${P.unitesParNotion} unités à elle, et deux notions qu’un lien réunit portent en plus ${P.echange} unité l’une de l’autre ; une pensée réunit de ${f(P.ampleurMin, 0)} à ${f(P.ampleurMax, 0)} notions (${f(P.ampleur, 0)} en moyenne au réglage, un peu moins en pratique parce qu’un domaine n’en compte que 12), d’un à ${f(P.domainesMax, 0)} domaines, tenues par une toile d’articulations ; quand elle prend un domaine de plus, il est lié au précédent ${pct(P.portee)} du temps, à deux pas ${pct(P.lointain)} du temps, quelconque sinon, et ${pct(P.charniere)} du temps elle passe de l’un à l’autre par les deux notions du lien ; dans chaque domaine les notions ont un rang, et une pensée prend ses notions et tisse sa toile d’autant plus volontiers autour d’une notion qu’elle est centrale (poids 1 / rang) ; le monde demande ${f(P.trafic, 1)} articulations par notion et par tour ; le foyer prend ${pct(P.focus)} des demandes. Système de départ : pour chaque articulation, il a ${pct(P.divagation, 1)} de chances de partir en plus pour une marche libre et ${pct(P.exploration, 1)} d’essayer une liaison au hasard ; il tâtonne une fois sur deux quand une articulation qui revient fait un détour, et un rapprochement impossible donne naissance à une notion ${pct(P.creation)} du temps ; ces quatre parts sont ensuite réglées par le système lui-même, et la pondération tient sa jauge d’ébullition à ${f(P.niveauEbullition, 0)} ± ${f(P.toleranceEbullition, 0)}. Une unité de largeur coûte ${f(P.prix, 3)} d’effort par tour, chaque route un forfait de ${f(P.forfait, 3)}, et la largeur totale est plafonnée à ${f(P.plafond, 0)} par notion. Une notion traite ${f(P.capTraitement, 0)} passages par tour sans peine, et ne peut entretenir plus de ${f(P.capDistribution, 0)} de largeur de voies. Dans un même monde, le monde présente à toutes les variantes exactement la même suite de pensées et d’indices. Un système qui a formé des domaines nouveaux y a des besoins que les autres n’ont pas (${f(P.besoinsParCreation == null ? 1 : P.besoinsParCreation, 0)} par notion créée qui entre dans un domaine) : à certains pas, il pense à l’un d’eux à la place de la pensée présentée${R.variantes && Number.isFinite(R.variantes[0].partPropre) ? " (" + pct(R.variantes[0].partPropre, 1) + " des pensées du modèle complet)" : ""}. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.` + (R.profils ? ` Tableaux des profils : ${R.profils.lignes.length} spécialistes et un généraliste, ${R.profils.mondes} mondes et ${R.profils.tours} tours chacun, sur la même carte et au même trafic ; chez un spécialiste, ${pct(R.profils.specialisation)} des besoins tiennent à la spécialité (${pct(R.profils.partSpecialite)} naissent dans ses domaines mêmes, les autres dans ses alentours), et le reste naît n’importe où ; sa spécialité lui apprend ${R.profils.parSavoir} notions que les autres n’ont pas, son savoir, une de plus chaque fois qu’il a pratiqué l’équivalent de ${String(R.profils.apprentissage).replace(".", ",")} tour, chacune reliée par un sentier à ses deux appuis, et chacune fait naître ${R.profils.besoinsParNotion} besoins en plus des siens ; une question est une pensée nouvelle, posée sans que le système apprenne (${R.profils.nbQuestions} par jeu) ; l’écart à un généraliste est pris monde par monde.` : "");
  return T;
}
function afficher(R) { const T = tableaux(R); for (const k of Object.keys(T)) console.log("\n" + k + "\n" + T[k]); }
function ecrire(R) {
  const md = join(ici, "..", "MAQUETTE.md");
  if (!existsSync(md)) return;
  let txt = readFileSync(md, "utf8");
  const absents = [];
  for (const [k, v] of Object.entries(tableaux(R))) {
    const re = new RegExp(`(<!-- AUTO:${k} -->)[^]*?(<!-- /AUTO:${k} -->)`);
    if (re.test(txt)) txt = txt.replace(re, (_, a, b) => `${a}\n${v}\n${b}`);
    else absents.push(k);
  }
  writeFileSync(md, txt);
  console.log("MAQUETTE.md mis à jour" + (absents.length ? " · blocs absents du document : " + absents.join(", ") : ""));
}

if (remplir) ecrire(JSON.parse(readFileSync(join(ici, "resultats.json"), "utf8")));
else {
  const ancien = partie && existsSync(fichier) ? JSON.parse(readFileSync(fichier, "utf8")) : null;
  const R = await calculer(ancien && ancien.protocole && "ponts" in ancien.protocole ? ancien : null);
  afficher(R);
  console.log(`\n${R.secondes} s`);
  writeFileSync(fichier, JSON.stringify(R, null, 1) + "\n");
  if (!rapide) ecrire(R);
}
}
