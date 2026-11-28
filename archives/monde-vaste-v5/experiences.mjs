// Expériences sur la maquette (monde vaste) : on retire un mécanisme à la fois, on change le monde, et on mesure.
//   node source/experiences.mjs             → toutes les expériences (quarante minutes environ, sur plusieurs processus)
//   node source/experiences.mjs --rapide    → mondes plus petits et moins nombreux, pour un essai ; écrit resultats-rapide.json
//   node source/experiences.mjs --partie=variantes|mondes|carrefours|prix|forfait|plafond|regles|taille   → une seule partie (les autres sont reprises du dernier calcul)
//   node source/experiences.mjs --remplir   → réécrit seulement les tableaux de MAQUETTE.md
// Écrit source/resultats.json et remplit les blocs AUTO de MAQUETTE.md.
// L'étude du premier monde (24 notions) est dans archives/petit-monde.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { fork } from "node:child_process";
import { cpus } from "node:os";

const ici = dirname(fileURLToPath(import.meta.url)), moi = fileURLToPath(import.meta.url);
const MQ = createRequire(import.meta.url)("./maquette.js");

/* ---- un ouvrier : il reçoit un essai, le fait tourner, renvoie son bilan ---- */
if (process.argv.includes("--ouvrier")) {
  process.on("message", (j) => { process.send({ id: j.id, b: MQ.experience(j.graine, j.o, j.m, j.tours, j.g || null) }); });
} else principal();

async function principal() {
const arg = (nom) => { const a = process.argv.find((x) => x.startsWith("--" + nom + "=")); return a ? a.split("=")[1] : null; };
const rapide = process.argv.includes("--rapide"), remplir = process.argv.includes("--remplir"), partie = arg("partie");
const GRAND = rapide ? { domaines: 20, parDomaine: 12 } : { domaines: MQ.DEFAUTS.monde.domaines, parDomaine: MQ.DEFAUTS.monde.parDomaine };
const GRAINES = rapide ? 3 : 6, PETIT = rapide ? 2 : 3, TOURS = rapide ? 50 : 150, COURT = rapide ? 40 : 100;   // COURT : durée des balayages, en tours
const fichier = join(ici, rapide ? "resultats-rapide.json" : "resultats.json");
const MESURES = ["total", "taches", "libre", "construction", "entretien", "partLibre", "tatonnement", "exploration", "divagation", "creation", "chantier", "evaluation", "largeurPayee", "forfait",
  "interne", "transversale", "inedite", "recente", "focal", "largeur", "routes", "visee", "notionsParDemande", "trajetsParDemande", "essais", "trouvees",
  "essaisTatonnement", "essaisExploration", "essaisDivagation", "trouveesTatonnement", "trouveesExploration", "trouveesDivagation",
  "chantiersTatonnement", "chantiersExploration", "chantiersDivagation", "chantiersIndice", "chantiersReserve",
  "creations", "creationsTatonnement", "creationsExploration", "creationsDivagation", "gardees", "gardeesTatonnement", "gardeesExploration", "gardeesDivagation",
  "idees", "ideesReliees", "parIdee", "effaces", "ponts", "articulations",
  "marches", "oublis", "reexamens", "chantiers", "fermetures", "elaguees", "improvisations", "projections", "pChapeau", "tour", "notions", "naissances",
  "dose", "multTatonnement", "multExploration", "multDivagation", "multCreation", "calib", "calibrations", "renoncements", "encombrement", "satures", "pleins"];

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
function servir() { for (const c of ouvriers) { if (!attente.length) return; if (c.libre) { const j = attente.shift(); c.libre = false; enCours.set(j.id, j); c.send({ id: j.id, graine: j.graine, o: j.o, m: j.m, g: j.g, tours: j.tours }); } } }
function essai(graine, o, m, tours, g) { if (!ouvriers) demarrer(); return new Promise((fini) => { attente.push({ id: prochain++, graine, o, m, g, tours, fini }); servir(); }); }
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
    return r;
  });
}
const LIBRE0 = V("habitudes").o;

const PARTIES = {
  // 1. Les variantes, dans le monde de départ
  async variantes(R) { R.variantes = await comparer(MQ.VARIANTES, GRAND, GRAINES, TOURS); },
  // 2. Le monde : combien de ponts au départ, quelle part d'unités empruntées aux domaines proches. Dans chaque monde, la référence est le modèle complet.
  async mondes(R) {
    const ponts = [1, 2, 3], partages = rapide ? [0, 0.15] : [0, 0.15, 0.3], lignes = [];
    await Promise.all(ponts.flatMap((v) => partages.map(async (d) => {
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, { voisins: v, partage: d }), PETIT, COURT);
      lignes.push({ voisins: v, partage: d, total: r[0].total, taches: r[0].taches, routes: r[0].routes, creations: r[0].creations, gardees: r[0].gardees, ideesReliees: r[0].ideesReliees, parIdee: r[0].parIdee, encombrement: r[0].encombrement,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr });
    })));
    R.mondes = lignes.sort((a, b) => a.voisins - b.voisins || a.partage - b.partage);
  },
  // 3. Les limites des carrefours : ce qu'une notion peut traiter, ce qu'elle peut distribuer. Référence : le réglage de départ.
  async carrefours(R) {
    const T0 = MQ.DEFAUTS.systeme.capTraitement, D0 = MQ.DEFAUTS.systeme.capDistribution;
    const cfg = [{ id: "ref", nom: "Réglage de départ", o: {} }, { id: "t/2", nom: "Traitement deux fois plus limité", o: { capTraitement: T0 / 2 } }, { id: "t*2", nom: "Traitement deux fois moins limité", o: { capTraitement: T0 * 2 } },
      { id: "d-", nom: "Distribution plus limitée (" + Math.round(D0 * 0.67) + ")", o: { capDistribution: Math.round(D0 * 0.67) } }, { id: "d+", nom: "Distribution moins limitée (" + Math.round(D0 * 1.5) + ")", o: { capDistribution: Math.round(D0 * 1.5) } },
      { id: "sans", nom: "Sans aucune limite", o: { carrefours: false } }, { id: "sans-creation", nom: "Réglage de départ, sans création", o: { creation: 0 } }, { id: "sans-sans", nom: "Sans aucune limite, sans création", o: { carrefours: false, creation: 0 } }];
    const r = await comparer(cfg, GRAND, PETIT, COURT);
    R.carrefours = r.map((x, i) => ({ id: cfg[i].id, nom: cfg[i].nom, total: x.total, taches: x.taches, encombrement: x.encombrement, satures: x.satures, pleins: x.pleins, routes: x.routes, parIdee: x.parIdee, gardees: x.gardees, ecart: x.ecart, ecartErr: x.ecartErr }));
  },
  // 4. Le prix de la largeur : ce que le système garde, et ce qu'il dépense
  async prix(R) {
    const P0 = MQ.DEFAUTS.systeme.prixLargeur, valeurs = [0, P0 / 2, P0, 2 * P0];
    const r = await comparer(valeurs.map((p) => ({ id: "p" + p, o: { prixLargeur: p } })), GRAND, PETIT, COURT);
    R.prix = r.map((x, i) => ({ prix: valeurs[i], depart: valeurs[i] === P0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, notions: x.notions }));
  },
  // 5. Le forfait par route
  async forfait(R) {
    const F0 = MQ.DEFAUTS.systeme.forfait, valeurs = [0, F0, 3 * F0];
    const r = await comparer(valeurs.map((p) => ({ id: "f" + p, o: { forfait: p } })), GRAND, PETIT, COURT);
    R.forfait = r.map((x, i) => ({ forfait: valeurs[i], depart: valeurs[i] === F0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, fermetures: x.fermetures, notions: x.notions }));
  },
  // 6. Le plafond : une limite de capacité, quels que soient les prix. Référence : le plafond de départ.
  async plafond(R) {
    const L0 = MQ.DEFAUTS.systeme.plafond, valeurs = [...new Set([L0, 4, 3])];
    const avec = await comparer(valeurs.map((p) => ({ id: "l" + p, o: { plafond: p } })), GRAND, PETIT, COURT);
    R.plafond = valeurs.map((p, i) => ({ plafond: p, depart: p === L0, total: avec[i].total, largeur: avec[i].largeur, routes: avec[i].routes, notions: avec[i].notions, ecart: avec[i].ecart, ecartErr: avec[i].ecartErr }));
  },
  // 7. Les cinq règles d'entretien, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».
  async regles(R) {
    const regles = [["juste", "Au juste prix"], ["proportionnel", "Érosion proportionnelle"], ["selectif", "Priorité à l’usage"], ["egal", "La même largeur pour toutes"], ["elagage", "Élagage dur"]], plafonds = [MQ.DEFAUTS.systeme.plafond, 3];
    const r = await Promise.all(plafonds.map((p) => comparer(regles.map((x) => ({ id: x[0], nom: x[1], o: { entretien: x[0], plafond: p } })), GRAND, PETIT, COURT)));
    R.regles = { plafonds, lignes: regles.map((x, i) => ({ id: x[0], nom: x[1], cas: plafonds.map((p, k) => ({ plafond: p, total: r[k][i].total, taches: r[k][i].taches, entretien: r[k][i].entretien, largeur: r[k][i].largeur, routes: r[k][i].routes, notions: r[k][i].notions, ecart: r[k][i].ecart, ecartErr: r[k][i].ecartErr })) })) };
  },
  // 8. La taille du monde
  async taille(R) {
    const tailles = rapide ? [[12, 8], [20, 12]] : [[20, 12], [40, 12], [80, 12], [160, 12]];
    R.taille = await Promise.all(tailles.map(async ([D, P]) => {
      const gr = D * P >= 1800 ? Math.max(2, PETIT - 1) : PETIT;
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }, V("sans-carrefours")], { domaines: D, parDomaine: P }, gr, COURT);
      return { domaines: D, notions: D * P, graines: gr, tour: r[0].tour, total: r[0].total, taches: r[0].taches, entretien: r[0].entretien, encombrement: r[0].encombrement, routes: r[0].routes, largeur: r[0].largeur, parIdee: r[0].parIdee, ideesReliees: r[0].ideesReliees,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr, sansCarrefours: r[3].ecart, sansCarrefoursErr: r[3].ecartErr };
    }));
  },
};

async function calculer(base) {
  const t0 = Date.now(), R = base || {}, D = MQ.DEFAUTS;
  R.protocole = { mondes: GRAINES, mondesBalayages: PETIT, tours: TOURS, toursBalayages: COURT, notions: GRAND.domaines * GRAND.parDomaine, domaines: GRAND.domaines,
    prix: D.systeme.prixLargeur, forfait: D.systeme.forfait, plafond: D.systeme.plafond, divagation: D.systeme.divagation, exploration: D.systeme.exploration, tatonnement: D.systeme.tatonnement, creation: D.systeme.creation,
    capTraitement: D.systeme.capTraitement, capDistribution: D.systeme.capDistribution,
    focus: D.monde.focus, voisins: D.monde.voisins, partage: D.monde.partage, ampleur: D.monde.ampleur, unitesParNotion: D.monde.unitesParNotion, unitesParDomaine: D.monde.unitesParDomaine };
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
    T.VARIANTES = tete(["Variante"], ["Dépense par pas", 1], ["dont tâches", 1], ["dont activité libre", 1], ["dont chantiers", 1], ["dont entretien", 1], ["Routes", 1], ["Demandes passant par une idée", 1], ["Écart au modèle complet", 1], ["Le même, sans compter l’activité libre", 1], ["Mondes où elle fait moins bien", 1])
      .concat(R.variantes.map((r, i) => `| ${gras(i === 0, r.nom)} | ${f(r.total, 3)} | ${f(r.taches, 3)} | ${f(r.libre, 3)} | ${f(r.construction, 3)} | ${f(r.entretien, 3)} | ${f(r.routes, 0)} | ${pct(r.parIdee, 1)} | ${i === 0 ? "référence" : pc(r.ecart, r.ecartErr)} | ${i === 0 ? "référence" : pc(r.ecartHors, r.ecartHorsErr)} | ${i === 0 ? "—" : r.pire + " sur " + r.graines} |`)).join("\n");
    const formes = [["Tâtonner", "Tatonnement", c0.tatonnement, c0.multTatonnement], ["Explorer au hasard", "Exploration", c0.exploration, c0.multExploration], ["Divaguer", "Divagation", c0.divagation, c0.multDivagation]];
    T.FORMES = tete(["Forme d’activité libre"], ["Dépense par pas", 1], ["Essais par monde", 1], ["Liaisons trouvées", 1], ["Chantiers ouverts à cette occasion", 1], ["Idées nées", 1], ["Idées qui ont reçu une route", 1], ["Part apprise, à la fin", 1])
      .concat(formes.map(([nom, k, dep, mu]) => `| ${nom} | ${f(dep, 3)} | ${f(c0["essais" + k], 0)} | ${f(c0["trouvees" + k], 0)} | ${f(c0["chantiers" + k], 0)} | ${f(c0["creations" + k], 0)} | ${f(c0["gardees" + k], 1)} | × ${f(mu, 2)} |`)).join("\n");
    T.DETAIL = `Dans le modèle complet, un monde de ${f(c0.notions, 0)} notions compte ${f(c0.tour, 0)} pas par tour. Une demande réunit ${f(c0.notionsParDemande, 1)} notions en moyenne, soit ${f(c0.trajetsParDemande, 1)} trajets. Par pas, le système dépense ${f(c0.taches, 3)} sur les tâches (dont ${f(c0.encombrement, 3)} dus à la charge des carrefours traversés), ${f(c0.libre, 3)} en activité libre (${f(c0.tatonnement, 3)} à tâtonner, ${f(c0.exploration, 3)} à explorer au hasard, ${f(c0.divagation, 3)} à divaguer ; la création de notions compte pour ${f(c0.creation, 3)} dans ces trois postes), ${f(c0.construction, 3)} en chantiers et projections, et ${f(c0.entretien, 3)} en entretien (${f(c0.largeurPayee, 3)} pour la largeur, ${f(c0.forfait, 3)} de forfaits). L’activité libre fait ${f(100 * c0.partLibre, 1)} % de la dépense, l’entretien ${f((100 * c0.entretien) / c0.total, 0)} %. Il garde en moyenne ${f(c0.largeur, 0)} de largeur (${f(c0.largeur / c0.notions, 1)} par notion) sur ${f(c0.routes, 0)} routes, ouvre ${f(c0.chantiers, 0)} chantiers et ferme ${f(c0.fermetures, 0)} routes. En moyenne, ${f(c0.satures, 1)} notions sont chargées au-delà de leur capacité de traitement, et ${f(c0.pleins, 0)} ont atteint leur limite de largeur.`;
    T.IDEES = `Dans le modèle complet, ${f(c0.creations, 0)} notions nouvelles naissent par monde en ${P.tours} tours : ${f(c0.creationsTatonnement, 0)} en tâtonnant, ${f(c0.creationsExploration, 0)} en explorant au hasard, ${f(c0.creationsDivagation, 0)} en divaguant. ${f(c0.gardees, 0)} reçoivent au moins une route (${f(c0.gardeesTatonnement, 0)} nées du tâtonnement, ${f(c0.gardeesExploration, 0)} de l’exploration, ${f(c0.gardeesDivagation, 0)} de la divagation). En moyenne, ${f(c0.idees, 0)} idées sont en mémoire, dont ${f(c0.ideesReliees, 0)} reliées au réseau ; ${f(c0.articulations, 0)} fois, une notion de plus s’est révélée pouvoir s’y relier. ${f(100 * c0.parIdee, 1)} % des demandes passent par au moins une notion créée.`;
    T.REGULATION = `Dans le modèle complet, la dose de la part libre vaut en moyenne ${f(c0.dose, 2)} fois le réglage de départ. À la fin, le système a multiplié la part du tâtonnement par ${f(c0.multTatonnement, 2)}, celle de l’exploration au hasard par ${f(c0.multExploration, 2)}, celle de la divagation par ${f(c0.multDivagation, 2)} et la chance de créer par ${f(c0.multCreation, 2)}. Il a vérifié ${f(c0.calibrations, 0)} projections par monde : les routes construites donnent en moyenne ${f(c0.calib, 2)} fois ce qu’il en attendait. Il a cessé de chercher une liaison directe entre ${f(c0.renoncements, 0)} paires de domaines.`;
  }
  if (R.mondes) T.MONDES = tete(["Ponts de départ par domaine", 1], ["Unités empruntées aux domaines proches", 1], ["Dépense du modèle complet", 1], ["Idées qui ont reçu une route", 1], ["Demandes passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1])
    .concat(R.mondes.map((x) => { const ici = x.voisins === P.voisins && x.partage === P.partage; return `| ${gras(ici, String(x.voisins))} | ${gras(ici, pct(x.partage))} | ${f(x.total, 3)} | ${f(x.gardees, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} |`; })).join("\n");
  if (R.carrefours) T.CARREFOURS = tete(["Réglage"], ["Dépense par pas", 1], ["dont charge des carrefours", 1], ["Notions au-delà de leur capacité", 1], ["Notions à leur limite de largeur", 1], ["Routes", 1], ["Idées qui ont reçu une route", 1], ["Demandes passant par une idée", 1], ["Écart", 1])
    .concat(R.carrefours.map((x, i) => `| ${gras(i === 0, x.nom)} | ${f(x.total, 3)} | ${f(x.encombrement, 3)} | ${f(x.satures, 1)} | ${f(x.pleins, 0)} | ${f(x.routes, 0)} | ${f(x.gardees, 0)} | ${pct(x.parIdee, 1)} | ${i === 0 ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  if (R.prix) T.PRIX = tete(["Prix de la largeur, par tour", 1], ["Largeur gardée", 1], ["par notion", 1], ["Routes", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.prix.map((x) => `| ${gras(x.depart, f(x.prix, 3))} | ${f(x.largeur, 0)} | ${f(x.largeur / x.notions, 1)} | ${f(x.routes, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.forfait) T.FORFAIT = tete(["Forfait par route, par tour", 1], ["Routes", 1], ["Largeur gardée", 1], ["Routes fermées par décision", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.forfait.map((x) => `| ${gras(x.depart, f(x.forfait, 3))} | ${f(x.routes, 0)} | ${f(x.largeur, 0)} | ${f(x.fermetures, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.plafond) T.PLAFOND = tete(["Plafond, par notion", 1], ["Largeur gardée", 1], ["Dépense par pas", 1], ["Écart", 1])
    .concat(R.plafond.map((x) => `| ${gras(x.depart, f(x.plafond, 0))} | ${f(x.largeur / x.notions, 1)} par notion | ${f(x.total, 3)} | ${x.depart ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  if (R.regles) T.REGLES = tete(["Règle d’entretien"], ...R.regles.plafonds.flatMap((p) => [["Plafond " + f(p, 0) + " : dépense", 1], ["routes", 1], ["largeur par notion", 1], ["écart à la règle « au juste prix »", 1]]))
    .concat(R.regles.lignes.map((l, i) => `| ${gras(i === 0, l.nom)} | ` + l.cas.map((c) => `${f(c.total, 3)} | ${f(c.routes, 0)} | ${f(c.largeur / c.notions, 1)} | ${i === 0 ? "référence" : pc(c.ecart, c.ecartErr)}`).join(" | ") + " |")).join("\n");
  if (R.taille) T.TAILLE = tete(["Notions", 1], ["Pas par tour", 1], ["Dépense par pas", 1], ["dont charge des carrefours", 1], ["Routes par notion", 1], ["Idées reliées", 1], ["Demandes passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1], ["Sans limite aux carrefours", 1])
    .concat(R.taille.map((x) => `| ${gras(x.notions === P.notions, String(x.notions))} | ${f(x.tour, 0)} | ${f(x.total, 3)} | ${f(x.encombrement, 3)} | ${f(x.routes / x.notions, 2)} | ${f(x.ideesReliees, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} | ${pc(x.sansCarrefours, x.sansCarrefoursErr)} |`)).join("\n");
  T.PROTOCOLE = `Tous les mondes ont ${P.notions} notions en ${P.domaines} domaines, sauf dans le tableau des tailles. Tableau des variantes : ${P.mondes} mondes, ${P.tours} tours par monde. Autres tableaux : ${P.mondesBalayages} mondes, ${P.toursBalayages} tours. Tous les tours sont comptés, y compris ceux du début, où le réseau se construit. Monde de départ : ${P.voisins} pont par domaine au départ ; chaque notion est portée par ${P.unitesParNotion} unités, dont ${pct(P.partage)} empruntées en moyenne à un domaine proche ; ${f(P.ampleur, 0)} notions par demande en moyenne (réglage) ; le foyer prend ${pct(P.focus)} des demandes. Système de départ : il divague à ${pct(P.divagation)} des pas, explore au hasard à ${pct(P.exploration)}, tâtonne une fois sur deux quand un trajet qui revient fait un détour, et un rapprochement impossible donne naissance à une notion ${pct(P.creation)} du temps ; ces quatre parts sont ensuite réglées par le système lui-même. Une unité de largeur coûte ${f(P.prix, 3)} d’effort par tour, chaque route un forfait de ${f(P.forfait, 3)}, et la largeur totale est plafonnée à ${f(P.plafond, 0)} par notion. Une notion traite ${f(P.capTraitement, 0)} passages par tour sans peine, et ne peut entretenir plus de ${f(P.capDistribution, 0)} de largeur de voies. Dans un même monde, toutes les variantes vivent exactement la même suite de demandes et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.`;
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
  const R = await calculer(ancien && ancien.protocole && "capTraitement" in ancien.protocole ? ancien : null);
  afficher(R);
  console.log(`\n${R.secondes} s`);
  writeFileSync(fichier, JSON.stringify(R, null, 1) + "\n");
  if (!rapide) ecrire(R);
}
}
