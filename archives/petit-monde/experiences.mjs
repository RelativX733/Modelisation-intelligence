// Expériences sur la maquette : on retire un mécanisme à la fois et on mesure.
//   node source/experiences.mjs             → toutes les expériences (huit minutes environ)
//   node source/experiences.mjs --rapide    → moins de mondes, pour un essai ; n'écrit rien
//   node source/experiences.mjs --remplir   → réécrit seulement les tableaux de MAQUETTE.md
// Écrit source/resultats.json et remplit les blocs AUTO de MAQUETTE.md.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ici = dirname(fileURLToPath(import.meta.url));
const MQ = createRequire(import.meta.url)("./maquette.js");
const rapide = process.argv.includes("--rapide"), remplir = process.argv.includes("--remplir");
// Pas de rodage : tout est compté dès la première étape, y compris ce que coûtent les premiers essais.
const GRAINES = rapide ? 12 : 60, PETIT = rapide ? 8 : 30, DUREE = 6400, RODAGE = 0;
const MESURES = ["total", "horsEntretien", "maintien", "forfait", "taches", "surcout", "exploration", "chantier", "evaluation", "interne", "transversale", "inedite", "recente", "entretien", "routes", "visee", "essais", "decouvertes", "oublis", "rouvertes", "chantiers", "reprises", "anticipes", "fermetures", "improvisations", "pChapeau"];
const PRIX = MQ.DEFAUTS.systeme.prixEntretien, FORFAIT = MQ.DEFAUTS.systeme.prixLiaison, PLAFOND = MQ.DEFAUTS.systeme.budget;

const moyenne = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);
const erreurType = (a) => { if (a.length < 2) return NaN; const m = moyenne(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1) / a.length); };
const f = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n).replace(".", ",") : "—");
const signe = (x, n = 1) => (!Number.isFinite(x) ? "—" : (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(n).replace(".", ","));
const pc = (x, err) => signe(x) + " % ± " + f(err, 1);
const prix3 = (c) => String(c).replace(".", ",");
const V = (id) => MQ.VARIANTES.find((v) => v.id === id);

/* Les bilans bruts d'une configuration, un par monde. */
const bruts = (o, monde, regles, graines = GRAINES) => { const b = []; for (let g = 1; g <= graines; g++) b.push(MQ.experience(g, o, monde || {}, DUREE, RODAGE, regles || null)); return b; };
/* L'écart d'une série de dépenses à une série de référence, monde par monde. */
const ecartDe = (a, ref) => { const d = a.map((x, g) => (100 * (x - ref[g])) / ref[g]); return { ecart: moyenne(d), err: erreurType(d), pire: d.filter((x) => x > 0).length }; };

/* Toutes les variantes vivent la même histoire pour une graine donnée : la comparaison est appariée.
   La première variante de la liste sert de référence. `base` : des réglages communs à toutes. */
function comparer(variantes, monde, regles, graines = GRAINES, base = null) {
  const brut = variantes.map((v) => bruts(Object.assign({}, base, v.o), Object.assign({}, monde, v.m), Object.assign({}, regles, v.g), graines));
  const ref = brut[0];
  return variantes.map((v, i) => {
    const r = { id: v.id, nom: v.nom, graines };
    for (const k of MESURES) r[k] = moyenne(brut[i].map((b) => b[k]).filter(Number.isFinite));
    const e = ecartDe(brut[i].map((b) => b.total), ref.map((b) => b.total));
    r.ecart = e.ecart; r.ecartErr = e.err; r.pire = e.pire;
    const eR = brut[i].map((b, g) => (100 * (b.recente - ref[g].recente)) / ref[g].recente).filter(Number.isFinite);
    r.ecartRecente = moyenne(eR); r.ecartRecenteErr = erreurType(eR);
    return r;
  });
}

function calculer() {
  const t0 = Date.now(), R = { protocole: { mondes: GRAINES, mondesBalayages: PETIT, duree: DUREE, rodage: RODAGE, prix: PRIX, forfait: FORFAIT, plafond: PLAFOND } };
  const etape = (nom) => console.log(`  ${nom} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  console.log(`Maquette : ${GRAINES} mondes × ${DUREE} étapes (rodage ${RODAGE}) · prix de la largeur ${PRIX} · forfait par route ${FORFAIT} · plafond ${PLAFOND}`);

  // 1. Les variantes, dans le monde par défaut : la largeur se paie, et chaque route coûte un forfait
  R.variantes = comparer(MQ.VARIANTES); etape("variantes");
  // 1 bis. Les mêmes dans les deux moteurs précédents : entretien gratuit sous un plafond de 60 ; puis largeur payée, sans forfait
  R.avant = comparer(MQ.VARIANTES.filter((v) => v.id !== "proportionnel"), {}, null, PETIT, MQ.ANCIEN); etape("variantes, entretien gratuit");
  R.sansForfait = comparer(MQ.VARIANTES, {}, null, PETIT, MQ.SANS_FORFAIT); etape("variantes, largeur payée sans forfait");

  // 2. Le dosage de l'exploration libre, selon le monde et selon ce que coûte un essai
  R.doses = [0, 0.02, 0.05, 0.08, 0.15, 0.3];
  const mondes = [
    { id: "stable", nom: "Monde stable (pas de bascule, peu d’inédit)", m: { bascule: 0, nouveaute: 0.02 } },
    { id: "defaut", nom: "Monde par défaut", m: {} },
    { id: "mouvant", nom: "Monde mouvant (bascules deux fois plus fréquentes, deux fois plus d’inédit)", m: { bascule: 400, nouveaute: 0.12 } },
    { id: "cher", nom: "Monde par défaut, essais dix fois plus chers", m: {}, g: { coutExploration: 0.5 } },
  ];
  R.dosage = mondes.map((md) => {
    const r = comparer(R.doses.map((e) => ({ id: "e" + e, nom: "", o: { exploration: e } })), md.m, md.g || null, PETIT);
    return { id: md.id, nom: md.nom, lignes: r.map((x, i) => ({ dose: R.doses[i], total: x.total, ecart: x.ecart, ecartErr: x.ecartErr })) };
  }); etape("dosage");

  // 3. Ce que coûte un essai
  R.cout = [0.01, 0.05, 0.1, 0.25, 0.5].map((c) => {
    const r = comparer([V("complet"), V("sans-exploration"), V("reactif")], {}, { coutExploration: c }, PETIT);
    return { cout: c, complet: r[0].total, sansExploration: r[1].total, reactif: r[2].total, ecart: r[1].ecart, ecartErr: r[1].ecartErr, ecartReactif: r[2].ecart, ecartReactifErr: r[2].ecartErr };
  }); etape("coût d’un essai");

  // 4. La rareté des liaisons possibles
  R.densite = [0.05, 0.1, 0.3, 1].map((dn) => {
    const r = comparer([V("complet"), V("sans-exploration"), V("reactif"), V("habitudes")], { densite: dn }, null, PETIT);
    return { densite: dn, complet: r[0].total, sansExploration: r[1].total, reactif: r[2].total, habitudes: r[3].total, ecartSans: r[1].ecart, ecartSansErr: r[1].ecartErr, ecartReactif: r[2].ecart, ecartReactifErr: r[2].ecartErr, ecartHabitudes: r[3].ecart, ecartHabitudesErr: r[3].ecartErr };
  }); etape("rareté");

  // 5. L'anticipation : lenteur des chantiers, fiabilité des indices
  R.lenteur = [0.2, 0.06, 0.03, 0.01].map((ry) => {
    const r = comparer([V("complet"), V("sans-anticipation")], {}, { rythmeChantier: ry }, PETIT);
    return { rythme: ry, etapes: Math.round(2 / ry), avec: r[0].total, sans: r[1].total, avecRecente: r[0].recente, sansRecente: r[1].recente, ecart: r[1].ecart, ecartErr: r[1].ecartErr, ecartRecente: r[1].ecartRecente, ecartRecenteErr: r[1].ecartRecenteErr };
  });
  R.fiabilite = [0.2, 0.5, 0.7, 0.95].map((p) => {
    const r = comparer([V("complet"), V("sans-anticipation")], { fiabilite: p }, null, PETIT);
    return { fiabilite: p, avec: r[0].total, sans: r[1].total, avecRecente: r[0].recente, sansRecente: r[1].recente, ecart: r[1].ecart, ecartErr: r[1].ecartErr, ecartRecente: r[1].ecartRecente, ecartRecenteErr: r[1].ecartRecenteErr, pChapeau: r[0].pChapeau };
  }); etape("anticipation");

  // 6. Ce que coûte la largeur. Un plafond fixe ne pèse rien : son comportement ne dépend pas du prix de la largeur,
  //    on le simule donc une fois par plafond (forfait compris), et sa dépense à chaque prix s'en déduit exactement.
  const plafonds = [30, 40, 50, 60, 70, 80, 100, 120];
  const fixes = plafonds.map((B) => bruts({ entretien: "proportionnel", econome: false, budget: B, prixEntretien: 0 }, {}, null, PETIT));
  R.prix = [0.002, 0.0035, 0.005, 0.007, 0.01, 0.014, 0.02].map((c) => {
    const juste = bruts({ prixEntretien: c }, {}, null, PETIT), prop = bruts({ prixEntretien: c, entretien: "proportionnel" }, {}, null, PETIT);
    const tj = juste.map((b) => b.total), m = (b, k) => moyenne(b.map((x) => x[k]));
    const totaux = fixes.map((b) => b.map((x) => x.total + c * x.entretien));
    let meilleur = 0;
    totaux.forEach((t, i) => { if (moyenne(t) < moyenne(totaux[meilleur])) meilleur = i; });
    const i60 = plafonds.indexOf(60), eP = ecartDe(prop.map((b) => b.total), tj), eM = ecartDe(totaux[meilleur], tj), e60 = ecartDe(totaux[i60], tj);
    return { prix: c, total: moyenne(tj), maintien: m(juste, "maintien"), largeur: m(juste, "entretien"), routes: m(juste, "routes"), inedite: moyenne(juste.map((b) => b.inedite).filter(Number.isFinite)),
      proportionnel: m(prop, "total"), largeurProportionnel: m(prop, "entretien"), ecartProportionnel: eP.ecart, ecartProportionnelErr: eP.err,
      meilleurPlafond: plafonds[meilleur], meilleur: moyenne(totaux[meilleur]), ecartMeilleur: eM.ecart, ecartMeilleurErr: eM.err,
      fixe60: moyenne(totaux[i60]), ecartFixe60: e60.ecart, ecartFixe60Err: e60.err };
  }); etape("prix de l’entretien");

  // 7. La manière d'entretenir, selon le plafond, au prix par défaut
  R.regles = [40, 60, 80, 120].map((b) => {
    const r = comparer(["juste", "proportionnel", "selectif", "egal", "elagage"].map((e) => ({ id: e, nom: "", o: { budget: b, entretien: e } })), {}, null, PETIT);
    return { plafond: b, lignes: r.map((x) => ({ id: x.id, total: x.total, largeur: x.entretien, routes: x.routes, inedite: x.inedite, ecart: x.ecart, ecartErr: x.ecartErr })) };
  }); etape("règles d’entretien");

  // 7 bis. Ce que coûte l'existence d'une route : le forfait, de zéro au double du prix d'une unité de largeur.
  //    Le modèle complet est comparé à lui-même sans la revue des routes, puis avec une réserve qui retrace
  //    les liaisons qu'elle ressort, puis aux autres règles d'entretien, qui paient le forfait sans en tenir compte.
  R.forfait = [0, 0.002, 0.0035, 0.007, 0.01, 0.014].map((F) => {
    const cfg = [{ id: "complet", o: {} }, { id: "sansRevue", o: { fermeture: false } }, { id: "retrace", o: { tracerReouverture: true } },
      { id: "selectif", o: { entretien: "selectif" } }, { id: "proportionnel", o: { entretien: "proportionnel" } }, { id: "elagage", o: { entretien: "elagage" } }];
    const r = comparer(cfg.map((x) => ({ id: x.id, nom: "", o: Object.assign({ prixLiaison: F }, x.o) })), {}, null, PETIT);
    const L = { forfait: F, total: r[0].total, part: r[0].forfait, largeur: r[0].entretien, routes: r[0].routes, fermetures: r[0].fermetures, improvisations: r[0].improvisations, inedite: r[0].inedite };
    r.slice(1).forEach((x) => { L[x.id] = x.total; L[x.id + "Ecart"] = x.ecart; L[x.id + "Err"] = x.ecartErr; L[x.id + "Routes"] = x.routes; });
    return L;
  }); etape("forfait par route");

  // 8. La règle « au juste prix » : sensibilité à ses propres réglages
  const reglages = [
    { nom: "Réglages par défaut", g: {} },
    { nom: "Règle trois fois plus lente (une voie inutile perd 0,3 % par étape)", g: { rythmeJuste: 0.003 } },
    { nom: "Règle trois fois plus rapide (3 % par étape)", g: { rythmeJuste: 0.03 } },
    { nom: "Mémoire de l’usage deux fois plus courte (75 étapes)", g: { tauUsage: 75 } },
    { nom: "Mémoire de l’usage quatre fois plus longue (600 étapes)", g: { tauUsage: 600 } },
    { nom: "Aucun délai d’observation au départ", g: { delaiReglage: 0 } },
    { nom: "Revue des routes quatre fois moins fréquente (toutes les 100 étapes)", g: { periodeRevue: 100 } },
    { nom: "Fermeture sans marge (dès que la route coûte plus qu’elle ne rapporte)", g: { marge: 0 } },
    { nom: "Fermeture sans mémoire longue (trafic des 150 dernières étapes seulement)", g: { tauLong: 150 } },
    { nom: "Une route nouvelle a 300 étapes pour faire ses preuves, au lieu de 100", g: { essaiVoie: 300 } },
  ];
  R.reglages = comparer(reglages.map((x, i) => ({ id: "r" + i, nom: x.nom, o: {}, g: x.g })), {}, null, PETIT)
    .map((r) => ({ nom: r.nom, total: r.total, largeur: r.entretien, routes: r.routes, inedite: r.inedite, ecart: r.ecart, ecartErr: r.ecartErr }));
  etape("réglages de la règle");
  R.secondes = Math.round((Date.now() - t0) / 1000);
  return R;
}

/* ---- tableaux ---- */
function tableaux(R) {
  const c0 = R.variantes[0], T = {}, P = R.protocole;
  T.VARIANTES = ["| Variante | Dépense totale | dont tâches | dont recherche et chantiers | dont largeur | dont forfait | Largeur gardée | Routes sur la carte | Tâches inédites | Écart au modèle complet | Mondes où elle fait moins bien |", "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.variantes.map((r, i) => `| ${i === 0 ? "**" + r.nom + "**" : r.nom} | ${f(r.total, 3)} | ${f(r.taches, 3)} | ${f(r.surcout, 3)} | ${f(r.maintien - r.forfait, 3)} | ${f(r.forfait, 3)} | ${f(r.entretien, 1)} | ${f(r.routes, 1)} | ${f(r.inedite)} | ${i === 0 ? "référence" : pc(r.ecart, r.ecartErr)} | ${i === 0 ? "—" : r.pire + " sur " + r.graines} |`)).join("\n");
  T.APRES = ["| Variante | Effort après une bascule | Écart au modèle complet |", "|---|---:|---:|"]
    .concat(R.variantes.map((r, i) => `| ${i === 0 ? "**" + r.nom + "**" : r.nom} | ${f(r.recente)} | ${i === 0 ? "référence" : pc(r.ecartRecente, r.ecartRecenteErr)} |`)).join("\n");
  // les trois moteurs : le même retrait, quand l'entretien était gratuit, quand seule la largeur se payait, et aujourd'hui
  const a0 = R.avant[0], s0 = R.sansForfait[0];
  T.AVANT = ["| Variante | Entretien gratuit, plafond 60 : écart | en effort par étape | Largeur payée, sans forfait : écart | en effort par étape | Largeur et forfait : écart | en effort par étape |", "|---|---:|---:|---:|---:|---:|---:|"]
    .concat(R.variantes.slice(1).map((n) => {
      const a = R.avant.find((v) => v.id === n.id), s = R.sansForfait.find((v) => v.id === n.id);
      return `| ${n.nom} | ${a ? pc(a.ecart, a.ecartErr) : "—"} | ${a ? signe(a.total - a0.total, 3) : "—"} | ${pc(s.ecart, s.ecartErr)} | ${signe(s.total - s0.total, 3)} | ${pc(n.ecart, n.ecartErr)} | ${signe(n.total - c0.total, 3)} |`;
    })).join("\n");
  T.MOTEURS = ["| Moteur | Dépense du modèle complet | dont tâches | dont recherche | dont largeur | dont forfait | Largeur gardée | Routes sur la carte |", "|---|---:|---:|---:|---:|---:|---:|---:|"]
    .concat([["Entretien gratuit, plafond 60", a0], ["Largeur payée, sans forfait", s0], ["Largeur et forfait (aujourd’hui)", c0]].map(([nom, r]) => `| ${nom} | ${f(r.total, 3)} | ${f(r.taches, 3)} | ${f(r.surcout, 3)} | ${f(r.maintien - r.forfait, 3)} | ${f(r.forfait, 3)} | ${f(r.entretien, 0)} | ${f(r.routes, 0)} |`)).join("\n");
  T.PRIX = ["| Prix d’une unité de largeur, par étape | Largeur gardée | Routes sur la carte | Dépense totale | dont entretien | Érosion proportionnelle réglée | Écart | Meilleur plafond fixe | Écart | Plafond fixe à 60 | Écart |", "|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.prix.map((x) => `| ${x.prix === P.prix ? "**" + prix3(x.prix) + "**" : prix3(x.prix)} | ${f(x.largeur, 0)} | ${f(x.routes, 0)} | ${f(x.total, 3)} | ${Math.round((100 * x.maintien) / x.total)} % | ${f(x.proportionnel, 3)} | ${pc(x.ecartProportionnel, x.ecartProportionnelErr)} | ${f(x.meilleur, 3)} (plafond ${x.meilleurPlafond}) | ${pc(x.ecartMeilleur, x.ecartMeilleurErr)} | ${f(x.fixe60, 3)} | ${pc(x.ecartFixe60, x.ecartFixe60Err)} |`)).join("\n");
  const col = (l, i) => (i === 0 ? f(l.total, 3) : f(l.total, 3) + " | " + pc(l.ecart, l.ecartErr));
  T.REGLES = ["| Plafond | Au juste prix | Érosion proportionnelle | Écart | Priorité à l’usage | Écart | Même entretien pour toutes | Écart | Élagage dur | Écart |", "|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.regles.map((b) => `| ${b.plafond} | ${b.lignes.map(col).join(" | ")} |`)).join("\n");
  T.LARGEURS = ["| Plafond | Au juste prix | Érosion proportionnelle | Priorité à l’usage | Même entretien pour toutes | Élagage dur |", "|---:|---:|---:|---:|---:|---:|"]
    .concat(R.regles.map((b) => `| ${b.plafond} | ${b.lignes.map((l) => f(l.largeur, 0) + " en " + f(l.routes, 0) + " routes").join(" | ")} |`)).join("\n");
  // ce que coûte l'existence d'une route : le forfait
  const gras = (x) => (x.forfait === P.forfait ? "**" + prix3(x.forfait) + "**" : prix3(x.forfait));
  T.FORFAIT = ["| Forfait par route, par étape | Routes sur la carte | Largeur gardée | Dépense totale | dont forfait | Routes fermées par monde | Sans la revue des routes | Écart | Réserve qui retrace | Écart |", "|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.forfait.map((x) => `| ${gras(x)} | ${f(x.routes, 0)} | ${f(x.largeur, 0)} | ${f(x.total, 3)} | ${Math.round((100 * x.part) / x.total)} % | ${f(x.fermetures, 0)} | ${f(x.sansRevue, 3)} | ${pc(x.sansRevueEcart, x.sansRevueErr)} | ${f(x.retrace, 3)} | ${pc(x.retraceEcart, x.retraceErr)} |`)).join("\n");
  T.FORFAITREGLES = ["| Forfait par route, par étape | Au juste prix | Priorité à l’usage | Écart | Érosion proportionnelle | Écart | Élagage dur | Écart |", "|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.forfait.map((x) => `| ${gras(x)} | ${f(x.total, 3)} en ${f(x.routes, 0)} routes | ${f(x.selectif, 3)} en ${f(x.selectifRoutes, 0)} | ${pc(x.selectifEcart, x.selectifErr)} | ${f(x.proportionnel, 3)} en ${f(x.proportionnelRoutes, 0)} | ${pc(x.proportionnelEcart, x.proportionnelErr)} | ${f(x.elagage, 3)} en ${f(x.elagageRoutes, 0)} | ${pc(x.elagageEcart, x.elagageErr)} |`)).join("\n");
  T.REGLAGES = ["| Réglage de la règle « au juste prix » | Dépense totale | Largeur gardée | Routes | Tâches inédites | Écart |", "|---|---:|---:|---:|---:|---:|"]
    .concat(R.reglages.map((x, i) => `| ${x.nom} | ${f(x.total, 3)} | ${f(x.largeur, 0)} | ${f(x.routes, 0)} | ${f(x.inedite)} | ${i === 0 ? "référence" : pc(x.ecart, x.ecartErr)} |`)).join("\n");
  T.DOSAGE = ["| Monde | " + R.doses.map((e) => Math.round(e * 100) + " %").join(" | ") + " |", "|---|" + R.doses.map(() => "---:").join("|") + "|"]
    .concat(R.dosage.map((d) => { const min = Math.min(...d.lignes.map((l) => l.total)); return `| ${d.nom} | ${d.lignes.map((l) => (l.total === min ? "**" + f(l.total, 3) + "**" : f(l.total, 3))).join(" | ")} |`; })).join("\n");
  T.COUT = ["| Coût d’un essai (part d’une improvisation) | Modèle complet | Sans exploration libre | Écart | Réseau réactif simple | Écart |", "|---:|---:|---:|---:|---:|---:|"]
    .concat(R.cout.map((x) => `| ${Math.round(x.cout * 100)} % | ${f(x.complet, 3)} | ${f(x.sansExploration, 3)} | ${pc(x.ecart, x.ecartErr)} | ${f(x.reactif, 3)} | ${pc(x.ecartReactif, x.ecartReactifErr)} |`)).join("\n");
  T.DENSITE = ["| Liaisons possibles entre deux domaines | Modèle complet | Sans exploration libre | Écart | Réseau réactif simple | Écart | Réseau d’habitudes | Écart |", "|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.densite.map((x) => `| ${Math.round(x.densite * 100)} % | ${f(x.complet, 3)} | ${f(x.sansExploration, 3)} | ${pc(x.ecartSans, x.ecartSansErr)} | ${f(x.reactif, 3)} | ${pc(x.ecartReactif, x.ecartReactifErr)} | ${f(x.habitudes, 3)} | ${pc(x.ecartHabitudes, x.ecartHabitudesErr)} |`)).join("\n");
  T.LENTEUR = ["| Étapes pour construire une route | Dépense totale avec anticipation | sans | Écart | Après une bascule, avec | sans | Écart |", "|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.lenteur.map((x) => `| ${x.etapes} | ${f(x.avec, 3)} | ${f(x.sans, 3)} | ${pc(x.ecart, x.ecartErr)} | ${f(x.avecRecente)} | ${f(x.sansRecente)} | ${pc(x.ecartRecente, x.ecartRecenteErr)} |`)).join("\n");
  T.FIABILITE = ["| Fiabilité réelle des indices | Dépense totale avec anticipation | sans | Écart | Après une bascule, avec | sans | Écart | Fiabilité estimée par le système |", "|---:|---:|---:|---:|---:|---:|---:|---:|"]
    .concat(R.fiabilite.map((x) => `| ${Math.round(x.fiabilite * 100)} % | ${f(x.avec, 3)} | ${f(x.sans, 3)} | ${pc(x.ecart, x.ecartErr)} | ${f(x.avecRecente)} | ${f(x.sansRecente)} | ${pc(x.ecartRecente, x.ecartRecenteErr)} | ${Math.round(x.pChapeau * 100)} % |`)).join("\n");
  T.PROTOCOLE = `${P.mondes} mondes tirés au hasard pour le tableau des variantes, ${P.mondesBalayages} pour chaque balayage ; ${P.duree} étapes par monde, toutes comptées. Sauf mention contraire, une unité de largeur coûte ${prix3(P.prix)} d’effort par étape, chaque route coûte en plus un forfait de ${prix3(P.forfait)}, et le plafond est à ${P.plafond}. Dans un même monde, toutes les variantes vivent exactement la même suite de tâches, d’indices et de bascules. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type.`;
  T.DETAIL = `Dans le modèle complet, un monde demande en moyenne ${f(c0.essais, 0)} essais pour ${f(c0.decouvertes, 1)} liaisons trouvées, ${f(c0.rouvertes, 0)} réexamens de liaisons en réserve et ${f(c0.chantiers, 1)} chantiers, dont ${f(c0.reprises, 1)} ouverts sur une liaison sortie de réserve et ${f(c0.anticipes, 1)} sur un indice ; ${f(c0.fermetures, 0)} routes sont fermées par décision et ${f(c0.improvisations, 0)} trajets empruntent une liaison sans route. Par étape, il dépense ${f(c0.taches, 3)} sur les tâches, ${f(c0.exploration, 3)} en essais, ${f(c0.chantier, 3)} en chantiers, ${f(c0.evaluation, 3)} en projections, ${f(c0.maintien - c0.forfait, 3)} pour la largeur de ses routes et ${f(c0.forfait, 3)} de forfaits. L’entretien fait ${Math.round((100 * c0.maintien) / c0.total)} % du total. Il garde en moyenne ${f(c0.entretien, 0)} de largeur, réparties sur ${f(c0.routes, 0)} routes.`;
  return T;
}
function afficher(R) {
  const T = tableaux(R);
  for (const k of ["VARIANTES", "APRES", "MOTEURS", "AVANT", "PRIX", "FORFAIT", "FORFAITREGLES", "REGLES", "LARGEURS", "REGLAGES", "DOSAGE", "COUT", "DENSITE", "LENTEUR", "FIABILITE"]) console.log("\n" + k + "\n" + T[k]);
  console.log("\n" + T.DETAIL);
}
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

const fichier = join(ici, "resultats.json");
if (remplir) ecrire(JSON.parse(readFileSync(fichier, "utf8")));
else {
  const R = calculer();
  afficher(R);
  console.log(`\n${R.secondes} s`);
  if (!rapide) { writeFileSync(fichier, JSON.stringify(R, null, 1) + "\n"); ecrire(R); }
}
