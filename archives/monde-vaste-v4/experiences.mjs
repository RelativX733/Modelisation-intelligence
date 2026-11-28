// Expériences sur la maquette (monde vaste) : on retire un mécanisme à la fois, on change le monde, et on mesure.
//   node source/experiences.mjs             → toutes les expériences (un quart d'heure environ, sur plusieurs processus)
//   node source/experiences.mjs --rapide    → mondes plus petits et moins nombreux, pour un essai ; écrit resultats-rapide.json
//   node source/experiences.mjs --partie=variantes|mondes|doses|prix|forfait|plafond|regles|ampleur|taille|foyer   → une seule partie (les autres sont reprises du dernier calcul)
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
const GRAND = rapide ? { domaines: 20, parDomaine: 12 } : { domaines: 40, parDomaine: 12 };
const GRAINES = rapide ? 3 : 8, PETIT = rapide ? 2 : 6, TOURS = rapide ? 50 : 150;
const fichier = join(ici, rapide ? "resultats-rapide.json" : "resultats.json");
const MESURES = ["total", "taches", "libre", "construction", "entretien", "partLibre", "tatonnement", "exploration", "divagation", "creation", "chantier", "evaluation", "largeurPayee", "forfait",
  "interne", "transversale", "inedite", "recente", "focal", "largeur", "routes", "visee", "notionsParDemande", "trajetsParDemande", "essais", "trouvees",
  "essaisTatonnement", "essaisExploration", "essaisDivagation", "trouveesTatonnement", "trouveesExploration", "trouveesDivagation",
  "chantiersTatonnement", "chantiersExploration", "chantiersDivagation", "chantiersIndice", "chantiersReserve",
  "creations", "creationsTatonnement", "creationsExploration", "creationsDivagation", "gardees", "gardeesTatonnement", "gardeesExploration", "gardeesDivagation",
  "idees", "ideesReliees", "parIdee", "effaces", "ponts", "articulations",
  "marches", "oublis", "reexamens", "chantiers", "fermetures", "elaguees", "improvisations", "projections", "pChapeau", "tour", "notions", "naissances"];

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
  // 2. Le monde : combien de ponts au départ, quelle part de liaisons directes possibles. Dans chaque monde, la référence est le modèle complet.
  async mondes(R) {
    const ponts = [1, 2, 3], directes = rapide ? [0, 0.01, 0.1] : [0, 0.005, 0.01, 0.02, 0.05, 0.1], lignes = [];
    await Promise.all(ponts.flatMap((v) => directes.map(async (d) => {
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, { voisins: v, densite: d }), PETIT, TOURS);
      lignes.push({ voisins: v, densite: d, total: r[0].total, taches: r[0].taches, routes: r[0].routes, creations: r[0].creations, gardees: r[0].gardees, ideesReliees: r[0].ideesReliees, parIdee: r[0].parIdee,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr, sansLibreHors: r[2].ecartHors, sansLibreHorsErr: r[2].ecartHorsErr });
    })));
    R.mondes = lignes.sort((a, b) => a.voisins - b.voisins || a.densite - b.densite);
  },
  // 3. La dose de chaque forme d'activité libre. Référence : le réglage de départ.
  async doses(R) {
    const D0 = MQ.DEFAUTS.systeme;
    const balayer = async (cle, valeurs) => {
      const cfg = [{ id: "ref", o: {} }].concat(valeurs.map((p) => ({ id: cle + p, o: { [cle]: p } })));
      const r = await comparer(cfg, GRAND, PETIT, TOURS);
      return valeurs.map((p, i) => { const x = r[i + 1]; return { part: p, depart: p === D0[cle], total: x.total, taches: x.taches, libre: x.libre, ecart: x.ecart, ecartErr: x.ecartErr, ecartHors: x.ecartHors, ecartHorsErr: x.ecartHorsErr, gardees: x.gardees, parIdee: x.parIdee, chantiers: x.chantiers, creations: x.creations }; });
    };
    const [divagation, exploration, creation, tatonnement] = await Promise.all([balayer("divagation", [0, 0.02, 0.08, 0.16, 0.32]), balayer("exploration", [0, 0.01, 0.02, 0.04, 0.08, 0.16]), balayer("creation", [0, 0.1, 0.3, 0.6, 1]), balayer("tatonnement", [0, 0.25, 0.5, 1])]);
    R.doses = { divagation, exploration, creation, tatonnement };
  },
  // 4. Le prix de la largeur : ce que le système garde, et ce qu'il dépense
  async prix(R) {
    const P0 = MQ.DEFAUTS.systeme.prixLargeur, valeurs = [0, P0 / 4, P0 / 2, P0, 2 * P0, 3 * P0];
    const r = await comparer(valeurs.map((p) => ({ id: "p" + p, o: { prixLargeur: p } })), GRAND, PETIT, TOURS);
    R.prix = r.map((x, i) => ({ prix: valeurs[i], depart: valeurs[i] === P0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, notions: x.notions }));
  },
  // 5. Le forfait par route
  async forfait(R) {
    const F0 = MQ.DEFAUTS.systeme.forfait, valeurs = [0, F0 / 2, F0, 2 * F0, 3 * F0];
    const r = await comparer(valeurs.map((p) => ({ id: "f" + p, o: { forfait: p } })), GRAND, PETIT, TOURS);
    R.forfait = r.map((x, i) => ({ forfait: valeurs[i], depart: valeurs[i] === F0, total: x.total, taches: x.taches, entretien: x.entretien, largeur: x.largeur, routes: x.routes, fermetures: x.fermetures, notions: x.notions }));
  },
  // 6. Le plafond : une limite de capacité, quels que soient les prix. Référence : le plafond de départ.
  async plafond(R) {
    const L0 = MQ.DEFAUTS.systeme.plafond, valeurs = [...new Set([L0, 6, 4, 3, 2])];
    const [avec, sans] = await Promise.all([
      comparer(valeurs.map((p) => ({ id: "l" + p, o: { plafond: p } })), GRAND, PETIT, TOURS),
      comparer(valeurs.map((p) => ({ id: "g" + p, o: { plafond: p, prixLargeur: 0, forfait: 0 } })), GRAND, PETIT, TOURS)]);
    R.plafond = valeurs.map((p, i) => ({ plafond: p, depart: p === L0, total: avec[i].total, largeur: avec[i].largeur, routes: avec[i].routes, notions: avec[i].notions, ecart: avec[i].ecart, ecartErr: avec[i].ecartErr,
      gratuitTotal: sans[i].total, gratuitLargeur: sans[i].largeur, gratuitRoutes: sans[i].routes, gratuitEcart: sans[i].ecart, gratuitEcartErr: sans[i].ecartErr }));
  },
  // 6 bis. Les cinq règles d'entretien, sous trois plafonds. À chaque plafond, la référence est la règle « au juste prix ».
  async regles(R) {
    const regles = [["juste", "Au juste prix"], ["proportionnel", "Érosion proportionnelle"], ["selectif", "Priorité à l’usage"], ["egal", "La même largeur pour toutes"], ["elagage", "Élagage dur"]], plafonds = [MQ.DEFAUTS.systeme.plafond, 4, 3];
    const r = await Promise.all(plafonds.map((p) => comparer(regles.map((x) => ({ id: x[0], nom: x[1], o: { entretien: x[0], plafond: p } })), GRAND, PETIT, TOURS)));
    R.regles = { plafonds, lignes: regles.map((x, i) => ({ id: x[0], nom: x[1], cas: plafonds.map((p, k) => ({ plafond: p, total: r[k][i].total, taches: r[k][i].taches, entretien: r[k][i].entretien, largeur: r[k][i].largeur, routes: r[k][i].routes, notions: r[k][i].notions, ecart: r[k][i].ecart, ecartErr: r[k][i].ecartErr })) })) };
  },
  // 7. L'ampleur des demandes : combien de notions chacune réunit
  async ampleur(R) {
    R.ampleur = await Promise.all([2, 3, 4, 6].map(async (a) => {
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, { ampleur: a }), PETIT, TOURS);
      return { ampleur: a, depart: a === MQ.DEFAUTS.monde.ampleur, mesure: r[0].notionsParDemande, trajets: r[0].trajetsParDemande, total: r[0].total, taches: r[0].taches, entretien: r[0].entretien, routes: r[0].routes, largeur: r[0].largeur, transversale: r[0].transversale, parIdee: r[0].parIdee,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr };
    }));
  },
  // 8. La taille du monde
  async taille(R) {
    const tailles = rapide ? [[12, 8], [20, 12]] : [[12, 8], [20, 12], [40, 12], [80, 12]];
    R.taille = await Promise.all(tailles.map(async ([D, P]) => {
      const gr = D * P >= 900 ? Math.max(2, Math.floor(PETIT / 2)) : PETIT;
      const r = await comparer([V("complet"), V("sans-creation"), { id: "rien", o: LIBRE0 }, V("sans-projection")], { domaines: D, parDomaine: P }, gr, TOURS);
      return { domaines: D, notions: D * P, graines: gr, tour: r[0].tour, total: r[0].total, taches: r[0].taches, entretien: r[0].entretien, partLibre: r[0].partLibre, routes: r[0].routes, largeur: r[0].largeur, inedite: r[0].inedite, parIdee: r[0].parIdee,
        sansCreation: r[1].ecart, sansCreationErr: r[1].ecartErr, sansLibre: r[2].ecart, sansLibreErr: r[2].ecartErr, sansProjection: r[3].ecart, sansProjectionErr: r[3].ecartErr };
    }));
  },
  // 9. La part du foyer : le fil dominant
  async foyer(R) {
    R.foyer = await Promise.all([0, 0.2, 0.4, 0.6, 0.8].map(async (fo) => {
      const r = await comparer([V("complet"), { id: "rien", o: LIBRE0 }], Object.assign({}, GRAND, { focus: fo }), PETIT, TOURS);
      return { focus: fo, depart: fo === MQ.DEFAUTS.monde.focus, total: r[0].total, taches: r[0].taches, focal: r[0].focal, routes: r[0].routes, largeur: r[0].largeur, sansLibre: r[1].ecart, sansLibreErr: r[1].ecartErr };
    }));
  },
};

async function calculer(base) {
  const t0 = Date.now(), R = base || {}, D = MQ.DEFAUTS;
  R.protocole = { mondes: GRAINES, mondesBalayages: PETIT, tours: TOURS, notions: GRAND.domaines * GRAND.parDomaine, domaines: GRAND.domaines,
    prix: D.systeme.prixLargeur, forfait: D.systeme.forfait, plafond: D.systeme.plafond, divagation: D.systeme.divagation, exploration: D.systeme.exploration, tatonnement: D.systeme.tatonnement, creation: D.systeme.creation,
    focus: D.monde.focus, voisins: D.monde.voisins, densite: D.monde.densite, ampleur: D.monde.ampleur };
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
    T.VARIANTES = tete(["Variante"], ["Dépense par pas", 1], ["dont tâches", 1], ["dont activité libre", 1], ["dont chantiers", 1], ["dont entretien", 1], ["Routes", 1], ["Écart au modèle complet", 1], ["Le même, sans compter l’activité libre", 1], ["Mondes où elle fait moins bien", 1])
      .concat(R.variantes.map((r, i) => `| ${gras(i === 0, r.nom)} | ${f(r.total, 3)} | ${f(r.taches, 3)} | ${f(r.libre, 3)} | ${f(r.construction, 3)} | ${f(r.entretien, 3)} | ${f(r.routes, 0)} | ${i === 0 ? "référence" : pc(r.ecart, r.ecartErr)} | ${i === 0 ? "référence" : pc(r.ecartHors, r.ecartHorsErr)} | ${i === 0 ? "—" : r.pire + " sur " + r.graines} |`)).join("\n");
    const formes = [["Tâtonner", "Tatonnement", c0.tatonnement], ["Explorer au hasard", "Exploration", c0.exploration], ["Divaguer", "Divagation", c0.divagation]];
    T.FORMES = tete(["Forme d’activité libre"], ["Dépense par pas", 1], ["Essais par monde", 1], ["Liaisons trouvées", 1], ["Chantiers ouverts à cette occasion", 1], ["Idées nées", 1], ["Idées qui ont reçu une route", 1])
      .concat(formes.map(([nom, k, dep]) => `| ${nom} | ${f(dep, 3)} | ${f(c0["essais" + k], 0)} | ${f(c0["trouvees" + k], 0)} | ${f(c0["chantiers" + k], 0)} | ${f(c0["creations" + k], 0)} | ${f(c0["gardees" + k], 1)} |`)).join("\n");
    T.DETAIL = `Dans le modèle complet, un monde de ${f(c0.notions, 0)} notions compte ${f(c0.tour, 0)} pas par tour. Une demande réunit ${f(c0.notionsParDemande, 1)} notions en moyenne, soit ${f(c0.trajetsParDemande, 1)} trajets. Par pas, le système dépense ${f(c0.taches, 3)} sur les tâches, ${f(c0.libre, 3)} en activité libre (${f(c0.tatonnement, 3)} à tâtonner, ${f(c0.exploration, 3)} à explorer au hasard, ${f(c0.divagation, 3)} à divaguer ; la création de notions compte pour ${f(c0.creation, 3)} dans ces trois postes), ${f(c0.construction, 3)} en chantiers et projections, et ${f(c0.entretien, 3)} en entretien (${f(c0.largeurPayee, 3)} pour la largeur, ${f(c0.forfait, 3)} de forfaits). L’activité libre fait ${f(100 * c0.partLibre, 1)} % de la dépense, l’entretien ${f((100 * c0.entretien) / c0.total, 0)} %. Il garde en moyenne ${f(c0.largeur, 0)} de largeur (${f(c0.largeur / c0.notions, 1)} par notion) sur ${f(c0.routes, 0)} routes, fait ${f(c0.marches, 0)} marches libres et ${f(c0.essais, 0)} essais, ouvre ${f(c0.chantiers, 0)} chantiers (${f(c0.chantiersIndice, 0)} sur un indice, ${f(c0.chantiersReserve, 0)} sur une liaison ou une idée en réserve) et ferme ${f(c0.fermetures, 0)} routes. Pendant ce temps, ${f(c0.naissances, 0)} besoins naissent.`;
    T.IDEES = `Dans le modèle complet, ${f(c0.creations, 0)} notions nouvelles naissent par monde en ${P.tours} tours : ${f(c0.creationsDivagation, 0)} en divaguant, ${f(c0.creationsExploration, 0)} en explorant au hasard. ${f(c0.gardees, 1)} reçoivent au moins une route (${f(c0.gardeesExploration, 1)} nées de l’exploration, ${f(c0.gardeesDivagation, 1)} de la divagation). En moyenne, ${f(c0.idees, 0)} idées sont en mémoire, dont ${f(c0.ideesReliees, 1)} reliées au réseau ; ${f(c0.articulations, 0)} fois, une notion de plus s’est révélée pouvoir s’y relier. ${f(100 * c0.parIdee, 1)} % des demandes passent par une notion créée.`;
  }
  if (R.mondes) T.MONDES = tete(["Ponts de départ par domaine", 1], ["Liaisons directes possibles", 1], ["Dépense du modèle complet", 1], ["Idées qui ont reçu une route", 1], ["Demandes passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1], ["Le même, sans compter l’activité libre", 1])
    .concat(R.mondes.map((x) => { const ici = x.voisins === P.voisins && x.densite === P.densite; return `| ${gras(ici, String(x.voisins))} | ${gras(ici, pct(x.densite, x.densite && x.densite < 0.01 ? 1 : 0))} | ${f(x.total, 3)} | ${f(x.gardees, 1)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} | ${pc(x.sansLibreHors, x.sansLibreHorsErr)} |`; })).join("\n");
  if (R.doses) {
    const dose = (L, nom, unite) => tete([nom, 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont activité libre", 1], ["Écart au réglage de départ", 1], ["Le même, sans compter l’activité libre", 1], ["Demandes passant par une idée", 1])
      .concat(L.map((x) => `| ${gras(x.depart, unite(x.part))} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.libre, 3)} | ${x.depart ? "référence" : pc(x.ecart, x.ecartErr)} | ${x.depart ? "référence" : pc(x.ecartHors, x.ecartHorsErr)} | ${pct(x.parIdee, 1)} |`)).join("\n");
    T.DOSEDIV = dose(R.doses.divagation, "Part des pas passés à divaguer", (p) => pct(p));
    T.DOSEEXP = dose(R.doses.exploration, "Part des pas avec un essai au hasard", (p) => pct(p));
    T.DOSETAT = dose(R.doses.tatonnement, "Chance de tâtonner sur un détour", (p) => pct(p));
    T.DOSECREA = dose(R.doses.creation, "Chance qu’un rapprochement impossible crée une notion", (p) => pct(p));
  }
  if (R.prix) T.PRIX = tete(["Prix de la largeur, par tour", 1], ["Largeur gardée", 1], ["par notion", 1], ["Routes", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.prix.map((x) => `| ${gras(x.depart, f(x.prix, 3))} | ${f(x.largeur, 0)} | ${f(x.largeur / x.notions, 1)} | ${f(x.routes, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.forfait) T.FORFAIT = tete(["Forfait par route, par tour", 1], ["Routes", 1], ["Largeur gardée", 1], ["Routes fermées par décision", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1])
    .concat(R.forfait.map((x) => `| ${gras(x.depart, f(x.forfait, 3))} | ${f(x.routes, 0)} | ${f(x.largeur, 0)} | ${f(x.fermetures, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} |`)).join("\n");
  if (R.plafond) R.plafond = R.plafond.filter((x, i, l) => l.findIndex((y) => y.plafond === x.plafond) === i);   // un plafond ne figure qu'une fois
  if (R.plafond) T.PLAFOND = tete(["Plafond, par notion", 1], ["Largeur gardée aux prix de départ", 1], ["Dépense", 1], ["Écart", 1], ["Largeur gardée si l’entretien est gratuit", 1], ["Dépense", 1], ["Écart", 1])
    .concat(R.plafond.map((x) => `| ${gras(x.depart, f(x.plafond, 0))} | ${f(x.largeur / x.notions, 1)} par notion | ${f(x.total, 3)} | ${x.depart ? "référence" : pc(x.ecart, x.ecartErr)} | ${f(x.gratuitLargeur / x.notions, 1)} par notion | ${f(x.gratuitTotal, 3)} | ${x.depart ? "référence" : pc(x.gratuitEcart, x.gratuitEcartErr)} |`)).join("\n");
  if (R.regles) T.REGLES = tete(["Règle d’entretien"], ...R.regles.plafonds.flatMap((p) => [["Plafond " + f(p, 0) + " : dépense", 1], ["routes", 1], ["largeur par notion", 1], ["écart à la règle « au juste prix »", 1]]))
    .concat(R.regles.lignes.map((l, i) => `| ${gras(i === 0, l.nom)} | ` + l.cas.map((c) => `${f(c.total, 3)} | ${f(c.routes, 0)} | ${f(c.largeur / c.notions, 1)} | ${i === 0 ? "référence" : pc(c.ecart, c.ecartErr)}`).join(" | ") + " |")).join("\n");
  if (R.ampleur) T.AMPLEUR = tete(["Réglage", 1], ["Notions par demande, mesuré", 1], ["Trajets par demande", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1], ["Largeur gardée", 1], ["Demandes passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1])
    .concat(R.ampleur.map((x) => `| ${gras(x.depart, String(x.ampleur))} | ${f(x.mesure, 1)} | ${f(x.trajets, 1)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} | ${f(x.largeur, 0)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} |`)).join("\n");
  if (R.taille) T.TAILLE = tete(["Notions", 1], ["Pas par tour", 1], ["Dépense par pas", 1], ["dont tâches", 1], ["dont entretien", 1], ["Routes par notion", 1], ["Demandes passant par une idée", 1], ["Sans création", 1], ["Sans aucune activité libre", 1], ["Sans projection ni chantiers", 1])
    .concat(R.taille.map((x) => `| ${gras(x.notions === P.notions, String(x.notions))} | ${f(x.tour, 0)} | ${f(x.total, 3)} | ${f(x.taches, 3)} | ${f(x.entretien, 3)} | ${f(x.routes / x.notions, 2)} | ${pct(x.parIdee, 1)} | ${pc(x.sansCreation, x.sansCreationErr)} | ${pc(x.sansLibre, x.sansLibreErr)} | ${pc(x.sansProjection, x.sansProjectionErr)} |`)).join("\n");
  if (R.foyer) T.FOYER = tete(["Part du foyer dans les demandes", 1], ["Dépense par pas", 1], ["Effort d’une demande du foyer", 1], ["Routes", 1], ["Sans aucune activité libre", 1])
    .concat(R.foyer.map((x) => `| ${gras(x.depart, pct(x.focus))} | ${f(x.total, 3)} | ${f(x.focal)} | ${f(x.routes, 0)} | ${pc(x.sansLibre, x.sansLibreErr)} |`)).join("\n");
  T.PROTOCOLE = `Tous les mondes ont ${P.notions} notions en ${P.domaines} domaines, sauf dans le tableau des tailles. Tableau des variantes : ${P.mondes} mondes. Autres tableaux : ${P.mondesBalayages} mondes. ${P.tours} tours par monde, tous comptés. Monde de départ : ${P.voisins} pont par domaine au départ, une liaison directe possible pour ${pct(P.densite)} des paires de notions de domaines différents, ${f(P.ampleur, 0)} notions par demande en moyenne (réglage), le foyer prend ${pct(P.focus)} des demandes. Système de départ : il divague à ${pct(P.divagation)} des pas, explore au hasard à ${pct(P.exploration)}, tâtonne une fois sur deux quand un trajet qui revient fait un détour, et un rapprochement impossible donne naissance à une notion ${pct(P.creation)} du temps ; une unité de largeur coûte ${f(P.prix, 3)} d’effort par tour, chaque route un forfait de ${f(P.forfait, 3)}, et la largeur totale est plafonnée à ${f(P.plafond, 0)} par notion. Dans un même monde, toutes les variantes vivent exactement la même suite de demandes et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.`;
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
  const R = await calculer(ancien && ancien.protocole && "densite" in ancien.protocole ? ancien : null);
  afficher(R);
  console.log(`\n${R.secondes} s`);
  writeFileSync(fichier, JSON.stringify(R, null, 1) + "\n");
  if (!rapide) ecrire(R);
}
}
