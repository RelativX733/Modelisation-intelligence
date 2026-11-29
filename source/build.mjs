// Assemble la page à partir des sources, valide le modèle et génère :
//   ../intelligence-exploratoire-v2.html  (page autonome, à ouvrir d'un double-clic)
//   ../modele.json                        (le modèle en données)
//   dist/atlas.html                       (fragment publié comme Artifact)
//   les tableaux de ../MODELE.md          (entre les repères <!-- AUTO:... -->)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
import { chargerModele, valider } from "./check-modele.mjs";
import { chargerVocabulaire, validerVocabulaire } from "./check-vocabulaire.mjs";

const ici = dirname(fileURLToPath(import.meta.url));
const lire = (f) => readFileSync(join(ici, f), "utf8");

const M = chargerModele();
const { err, cout } = valider(M);
if (err.length) { console.error("Modèle invalide :\n - " + err.join("\n - ")); process.exit(1); }
// Le vocabulaire de la maquette : les noms concrets des domaines et des notions.
const voc = validerVocabulaire(chargerVocabulaire());
if (voc.err.length) { console.error("Vocabulaire invalide :\n - " + voc.err.join("\n - ")); process.exit(1); }

// L'application : app.js, dans lequel on insère la vue « Maquette ».
const app = lire("app.js").replace("/*__MAQUETTE_UI__*/", () => lire("app-maquette.js"));
new vm.Script(app, { filename: "app (assemblé)" });            // vérifie la syntaxe de l'ensemble
// Les résultats de référence de la maquette, s'ils ont été calculés (node source/experiences.mjs).
let reference = "null";
if (existsSync(join(ici, "resultats.json"))) {
  const R = JSON.parse(lire("resultats.json"));
  if (R.protocole && "ponts" in R.protocole && R.variantes) {               // résultats du monde bâti sur la carte des liens entre domaines
    const a = (x, n) => +(+x || 0).toFixed(n == null ? 4 : n), c0 = R.variantes[0];   // assez de décimales pour que la page arrondisse comme MAQUETTE.md
    const dose = (L) => (L || []).map((l) => ({ part: l.part, depart: !!l.depart, total: a(l.total, 4), ecart: a(l.ecart), err: a(l.ecartErr), parIdee: a(l.parIdee, 4) }));
    // ce que le système fait des domaines nés de notions créées, dans les trois mondes des relevés (node source/lectures/releves.cjs) :
    // combien existent après 150 tours, et combien de routes relient leurs notions entre elles
    const releves = [1, 2, 3].map((g) => join(ici, "lectures", "releves", "apres-" + g + ".json")).filter((f) => existsSync(f)).map((f) => JSON.parse(readFileSync(f, "utf8")).domaines).filter((d) => d && d.paires != null);
    const nes = releves.length === 3 ? { nesMondes: 3, nesNb: releves.reduce((t, d) => t + d.exemples.length, 0), nesPaires: releves.reduce((t, d) => t + d.paires, 0), nesRoutes: releves.reduce((t, d) => t + d.routes, 0) } : {};
    reference = JSON.stringify({ protocole: R.protocole,
      variantes: R.variantes.map((v) => ({ id: v.id, nom: v.nom, total: a(v.total, 4), libre: a(v.libre, 4), ecart: a(v.ecart), err: a(v.ecartErr), hors: a(v.ecartHors), eb: a(v.ebullition, 3) })),
      // la complexité des pensées, à trafic égal
      pensees: (R.pensees || []).map((x) => ({ id: x.id, nom: x.nom, depart: !!x.depart, notions: a(x.notions, 4), articulations: a(x.articulations, 4), domaines: a(x.domaines, 4), partCroisees: a(x.partCroisees, 5), besoins: a(x.besoins, 0),
        parArticulation: a(x.parArticulation, 5), parArticulationErr: a(x.parArticulationErr, 5), coutInterne: a(x.coutInterne, 4), coutCroisee: a(x.coutCroisee, 4), passages: a(x.passages, 3), parIdee: a(x.parIdee, 5), gardees: a(x.gardees, 2),
        traveesParIdee: a(x.traveesParIdee, 4), traveesParIdeeErr: a(x.traveesParIdeeErr, 4), ideesATrois: a(x.ideesATrois, 6), ideesATroisErr: a(x.ideesATroisErr, 6), ebullition: a(x.ebullition, 3),
        pivot: a(x.pivot, 4), partPivot: a(x.partPivot, 5), partRang1: a(x.partRang1, 5), routesRang1: a(x.routesRang1, 4), routesRang1Err: a(x.routesRang1Err, 4), routesRang23: a(x.routesRang23, 4), routesAutres: a(x.routesAutres, 4), routesAutresErr: a(x.routesAutresErr, 4),
        routesMaxRang1: a(x.routesMaxRang1, 2), largeurRang1: a(x.largeurRang1, 3), pleinsRang1: a(x.pleinsRang1, 5), sansCreation: a(x.sansCreation), sansCreationErr: a(x.sansCreationErr), sansLibre: a(x.sansLibre), sansLibreErr: a(x.sansLibreErr) })),
      // la jauge d'ébullition : le modèle complet, puis ce que coûte de la tenir à un niveau, et ce qu'elle rattrape
      ebullition: { moyenne: a(c0.ebullition, 3), max: a(c0.ebMax, 3), hors: a(c0.ebHors, 4), temperance: a(c0.temperance, 4),
        signes: { agitation: a(c0.ebAgitation, 1), naissances: a(c0.ebNaissances, 1), trouvailles: a(c0.ebTrouvailles, 1), chantiers: a(c0.ebChantiers, 1), etonnement: a(c0.ebEtonnement, 1) } },
      niveaux: (R.niveaux || []).map((x) => ({ id: x.id, nom: x.nom, niveau: x.niveau, total: a(x.total, 4), libre: a(x.libre, 4), ebullition: a(x.ebullition, 3), temperance: a(x.temperance, 4), creations: a(x.creations, 0), gardees: a(x.gardees, 1), ecart: a(x.ecart), err: a(x.ecartErr) })),
      gardefou: (R.gardefou || []).map((x) => ({ id: x.id, nom: x.nom, sans: a(x.sans, 4), sansEb: a(x.sansEb, 3), avec: a(x.avec, 4), avecEb: a(x.avecEb, 3), temperance: a(x.temperance, 4), ecart: a(x.ecart), err: a(x.ecartErr) })),
      // les notions créées, dans le modèle complet
      idees: { creations: a(c0.creations, 0), creationsTatonnement: a(c0.creationsTatonnement, 0), creationsDivagation: a(c0.creationsDivagation, 0), creationsExploration: a(c0.creationsExploration, 0), gardees: a(c0.gardees, 1), gardeesTatonnement: a(c0.gardeesTatonnement, 1), gardeesExploration: a(c0.gardeesExploration, 1), gardeesDivagation: a(c0.gardeesDivagation, 1),
        idees: a(c0.idees, 0), ideesReliees: a(c0.ideesReliees, 1), parIdee: a(c0.parIdee, 4), articulations: a(c0.articulations, 0), traveesParIdee: a(c0.traveesParIdee, 4), traveesMax: a(c0.traveesMax, 2), ideesATrois: a(c0.ideesATrois, 6), traveesNaissance: a(c0.traveesNaissance, 0),
        domainesNes: c0.domainesNes == null ? null : a(c0.domainesNes, 2), domainesDissous: c0.domainesNes == null ? null : a(c0.domainesDissous, 2), domainesFin: c0.domainesNes == null ? null : a(c0.domainesFin, 2), notionsEnDomaine: c0.domainesNes == null ? null : a(c0.notionsEnDomaine, 2), ...nes,
        // les besoins nés dans ces domaines, et ce que le réseau en fait
        ...(c0.partPropre == null ? {} : { besoinsPropresNes: a(c0.besoinsPropresNes, 1), besoinsPropres: a(c0.besoinsPropres, 2), besoinsPropresFin: a(c0.besoinsPropresFin, 2), partPropre: a(c0.partPropre, 5), coutPropre: a(c0.coutPropre, 4), coutMonde: a(c0.coutMonde, 4), pairesDomaines: a(c0.pairesDomaines, 2), routesDomaines: a(c0.routesDomaines, 2), largeurDomaines: a(c0.largeurDomaines, 2) }) },
      // les notions centrales, dans le modèle complet
      centralite: { pivot: a(c0.pivotParDemande, 4), partPivot: a(c0.partPivot, 5), partRang1: a(c0.partRang1, 5), boutsRang3: a(c0.boutsRang3, 5), routesRang1: a(c0.routesRang1, 4), routesMaxRang1: a(c0.routesMaxRang1, 2), largeurRang1: a(c0.largeurRang1, 3), pleinsRang1: a(c0.pleinsRang1, 5), routesRang23: a(c0.routesRang23, 4), routesAutres: a(c0.routesAutres, 4) },
      // ce qu'une pensée réunit et articule, dans le modèle complet
      pensee: { notions: a(c0.notionsParDemande, 2), articulations: a(c0.trajetsParDemande, 2), domaines: a(c0.domainesParDemande, 2), passages: a(c0.passagesParDemande, 2), voies: a(c0.voiesParArticulation, 3), partCroisees: a(c0.partCroisees, 4), coutInterne: a(c0.coutInterne, 3), coutCroisee: a(c0.coutCroisee, 3), parArticulation: a(c0.parArticulation, 4), besoins: a(c0.besoins, 0), tour: a(c0.tour, 0) },
      // ce que le système a réglé de lui-même
      regulation: { dose: a(c0.dose, 3), multTatonnement: a(c0.multTatonnement, 3), multExploration: a(c0.multExploration, 3), multDivagation: a(c0.multDivagation, 3), multCreation: a(c0.multCreation, 3), calib: a(c0.calib, 3), calibrations: a(c0.calibrations, 0), renoncements: a(c0.renoncements, 0) },
      // les limites des carrefours
      carrefours: (R.carrefours || []).map((x) => ({ id: x.id, nom: x.nom, total: a(x.total, 4), encombrement: a(x.encombrement, 4), satures: a(x.satures, 2), routes: a(x.routes, 0), parIdee: a(x.parIdee, 4), ecart: a(x.ecart), err: a(x.ecartErr) })),
      // ce que la création et l'activité libre rapportent, selon le monde
      mondes: (R.mondes || []).map((x) => ({ ponts: x.ponts, echange: x.echange, total: a(x.total, 4), parIdee: a(x.parIdee, 4), gardees: a(x.gardees, 1), trouvees: a(x.trouvees, 0), coutCroisee: a(x.coutCroisee, 3), sansCreation: a(x.sansCreation), sansCreationErr: a(x.sansCreationErr), sansLibre: a(x.sansLibre), sansLibreErr: a(x.sansLibreErr) })),
      // mes autres choix d'architecture, un par un : les routes de départ d'un domaine, les charnières, les pensées lointaines, une carte tirée au hasard
      architecture: (R.architecture || []).map((x) => ({ id: x.id, nom: x.nom, depart: !!x.depart, total: a(x.total, 4), parArticulation: a(x.parArticulation, 5), parArticulationErr: a(x.parArticulationErr, 5), notions: a(x.notions, 3), coutInterne: a(x.coutInterne, 3), coutCroisee: a(x.coutCroisee, 3), routesRang1: a(x.routesRang1, 3), routesRang1Err: a(x.routesRang1Err, 3), routesAutres: a(x.routesAutres, 3), routesAutresErr: a(x.routesAutresErr, 3),
        gardees: a(x.gardees, 1), parIdee: a(x.parIdee, 5), sansCreation: a(x.sansCreation), sansCreationErr: a(x.sansCreationErr), sansLibre: a(x.sansLibre), sansLibreErr: a(x.sansLibreErr) })),
      taille: (R.taille || []).map((x) => ({ notions: x.notions, domaines: x.domaines, familles: x.familles, hasard: !!x.hasard, total: a(x.total, 4), parIdee: a(x.parIdee, 5), sansCreation: a(x.sansCreation), sansCreationErr: a(x.sansCreationErr), sansLibre: a(x.sansLibre), sansLibreErr: a(x.sansLibreErr) })),
      // ce que le système garde selon les prix et le plafond, et les cinq règles d'entretien
      prix: (R.prix || []).map((x) => ({ prix: a(x.prix, 4), depart: !!x.depart, largeur: a(x.largeur, 0), routes: a(x.routes, 0), total: a(x.total, 4), entretien: a(x.entretien, 4) })),
      forfait: (R.forfait || []).map((x) => ({ forfait: a(x.forfait, 4), depart: !!x.depart, largeur: a(x.largeur, 0), routes: a(x.routes, 0), total: a(x.total, 4), entretien: a(x.entretien, 4) })),
      plafond: (R.plafond || []).filter((x, i, l) => l.findIndex((y) => y.plafond === x.plafond) === i).map((x) => ({ plafond: x.plafond, depart: !!x.depart, total: a(x.total, 4), ecart: a(x.ecart), parNotion: a(x.largeur / x.notions, 1) })),
      // qui pense : un généraliste, ou un spécialiste (chaque profil au degré de départ, avec et sans son savoir ; puis la moyenne des profils à chaque degré)
      profils: R.profils ? (() => {
        const Q = R.profils, e = (x) => (x ? { ecart: a(x.ecart), err: a(x.err) } : null), q = (x) => ({ avant: a(x.avant, 4), apres: a(x.apres, 4), generaliste: a(x.generaliste, 4), ecart: e(x.ecart) });
        const an = (x, n) => (Number.isFinite(x) ? a(x, n) : null);      // une mesure qui peut manquer : rien, plutôt que zéro
        const vr = (x) => { const o = {}; for (const k of Object.keys(x.variantes || {})) o[k] = e(x.variantes[k]); return o; };
        const ligne = (x) => ({ total: a(x.total, 4), parArticulation: a(x.parArticulation, 5), routes: a(x.routes, 0), largeur: a(x.largeur, 0), ideesReliees: a(x.ideesReliees, 1), parIdee: a(x.parIdee, 5), ebullition: a(x.ebullition, 2),
          partSpecialite: a(x.partSpecialite, 4), partAlentours: a(x.partAlentours, 4), partAilleurs: a(x.partAilleurs, 4), coutSpecialite: a(x.coutSpecialite, 4), coutAlentours: a(x.coutAlentours, 4), coutAilleurs: a(x.coutAilleurs, 4),
          largeurSpecialite: a(x.largeurSpecialite, 4), pleinsSpecialite: a(x.pleinsSpecialite, 4), densiteSpecialite: a(x.densiteSpecialite, 4), densiteAilleurs: a(x.densiteAilleurs, 4), baseSentiers: a(x.baseSentiers, 1), baseRoutes: a(x.baseRoutes, 0), ideesTerritoire: a(x.ideesTerritoire, 4),
          ecartG: e(x.ecartGeneraliste), variantes: vr(x),
          // ce que la spécialité apprend : notions apprises, quand, les besoins et les pensées qui en naissent, ce que le réseau en fait ; et le même sans ce savoir
          notions: a(x.notions, 1), apprises: x.apprises == null ? null : a(x.apprises, 2), premiereApprise: an(x.premiereApprise, 2), derniereApprise: an(x.derniereApprise, 2), besoinsFin: a(x.besoinsFin, 1), besoinsMetier: a(x.besoinsMetier, 1), partMetier: a(x.partMetier, 5), coutMetier: an(x.coutMetier, 4),
          routesMetier: an(x.routesMetier, 3), largeurMetier: an(x.largeurMetier, 3), appuisLargeur: an(x.appuisLargeur, 3), ecartSavoir: e(x.ecartSavoir), sans: x.sans ? ligne(x.sans) : null,
          question: x.question ? q(x.question) : null, quelconque: x.quelconque ? (x.quelconque.ecart ? q(x.quelconque) : { avant: a(x.quelconque.avant, 4), apres: a(x.quelconque.apres, 4) }) : null });
        return { specialisation: Q.specialisation, partSpecialite: Q.partSpecialite, apprentissage: Q.apprentissage == null ? null : Q.apprentissage, besoinsParNotion: Q.besoinsParNotion == null ? null : Q.besoinsParNotion, parSavoir: Q.parSavoir == null ? null : Q.parSavoir, degres: Q.degres, nbQuestions: Q.nbQuestions, mondes: Q.mondes, tours: Q.tours, generaliste: ligne(Q.generaliste),
          lignes: Q.lignes.map((l) => Object.assign({ id: l.id, nom: l.nom, un: l.un, specialite: l.specialite, alentours: l.alentours, savoir: l.savoir || null, questionGeneraliste: a(l.generaliste.question, 4) }, ligne(l.degres.find((d) => d.depart)))),
          moyennes: Q.moyennes.map((d) => Object.assign({ specialisation: d.specialisation, depart: !!d.depart }, ligne(d))) };
      })() : null,
      regles: R.regles ? { plafonds: R.regles.plafonds, lignes: R.regles.lignes.map((l) => ({ id: l.id, nom: l.nom, cas: l.cas.map((c) => ({ plafond: c.plafond, total: a(c.total, 4), ecart: a(c.ecart), err: a(c.ecartErr), routes: a(c.routes, 0), parNotion: a(c.largeur / c.notions, 1) })) })) } : null });
  }
}
const fragment = lire("page.html")
  .replace("/*__STYLE__*/", () => lire("style.css"))
  .replace("/*__MODELE__*/", () => lire("modele.js"))
  .replace("/*__MAQUETTE__*/", () => lire("vocabulaire.js") + "\n" + lire("maquette.js"))
  .replace("/*__RESULTATS__*/null", () => reference)
  .replace("/*__APP__*/", () => app);
if (/<\/script>/i.test(lire("modele.js") + lire("vocabulaire.js") + lire("maquette.js") + app)) throw new Error("balise </script> dans une source");

mkdirSync(join(ici, "dist"), { recursive: true });
writeFileSync(join(ici, "dist", "atlas.html"), fragment);
const autonome = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
</head>
<body>
${fragment}
</body>
</html>
`;
writeFileSync(join(ici, "..", "intelligence-exploratoire-v2.html"), autonome);
writeFileSync(join(ici, "..", "modele.json"), JSON.stringify(M, null, 2) + "\n");

// ---- tableaux de MODELE.md ----
const md = join(ici, "..", "MODELE.md");
if (existsSync(md)) {
  const F = new Map(M.fonctions.map((f) => [f.id, f]));
  const S = new Map(M.strates.map((s) => [s.id, s]));
  const esc = (s) => String(s).split("|").join("&#124;");
  const tFonctions = ["| Fonction | Strate | Rôle | Équivalent candidat en réseau artificiel | Solidité |", "|---|---|---|---|---|"]
    .concat(M.fonctions.map((f) => `| **${esc(f.nom)}**${f.nouveau ? " *(v2)*" : ""} | ${esc(S.get(f.strate).nom)} | ${esc(f.bref)} | ${esc(f.ia.court)} — ${esc(f.ia.texte)} | ${esc(M.statuts[f.statut].nom)} |`)).join("\n");
  const tLiens = ["| De | Vers | Ce que fait le lien | Type | Tempo | Boucles |", "|---|---|---|---|---|---|"]
    .concat(M.liens.map((l) => `| ${esc(F.get(l.de).nom)} | ${esc(F.get(l.vers).nom)} | ${esc(l.verbe)} | ${M.types[l.type].nom} | ${M.tempos[l.tempo].nom} | ${l.boucles.map((b) => M.boucles.find((x) => x.id === b).nom).join(", ")} |`)).join("\n");
  const tBoucles = M.boucles.map((b) => `### ${b.num}. ${b.nom} — ${b.sous}\n\n${b.phrase}\n\n- **Ce qu’elle apporte.** ${b.apporte}\n- **Sans elle.** ${b.sans}\n- **Dans un réseau artificiel.** ${b.ia}\n- **Liens (${b.chemin.length}).** ${b.chemin.map((id) => { const l = M.liens.find((x) => x.id === id); return `${F.get(l.de).nom} → ${F.get(l.vers).nom}`; }).join(" · ")}`).join("\n\n");
  const blocs = { FONCTIONS: tFonctions, LIENS: tLiens, BOUCLES: tBoucles, COMPTE: `${M.fonctions.length} fonctions, ${M.liens.length} liens, ${M.boucles.length} boucles` };
  let txt = readFileSync(md, "utf8");
  for (const [k, v] of Object.entries(blocs)) {
    const re = new RegExp(`(<!-- AUTO:${k} -->)[^]*?(<!-- /AUTO:${k} -->)`);
    if (re.test(txt)) txt = txt.replace(re, (_, a, b) => `${a}\n${v}\n${b}`);
  }
  writeFileSync(md, txt);
}
console.log(`${M.fonctions.length} fonctions · ${M.liens.length} liens · ${M.boucles.length} boucles · coût d’entretien ${cout.map((c) => c.toFixed(1)).join(" ")}`);
console.log(`vocabulaire : ${voc.bilan}`);
console.log(`page : ${(Buffer.byteLength(autonome) / 1024).toFixed(0)} Ko`);
