// Réécrit dans MAQUETTE.md les lectures chiffrées (sections 1 et 5) à partir de resultats.json et des relevés « après 150 tours ».
//   node source/lectures/lectures.cjs [racine du projet] [dossier des relevés] [--quand-meme]
// Les tableaux eux-mêmes sont remplis ensuite par : node source/experiences.mjs --remplir
// Avant d'écrire, le script vérifie que les mesures confirment encore les phrases qui en dépendent (« le tâtonnement est ce qui
// rapporte le plus », l'ordre des règles d'entretien…). Sinon il s'arrête et les nomme : la phrase est alors à réécrire ici.
// --quand-meme écrit malgré tout. Les relevés viennent de : node source/lectures/releves.cjs
const fs = require("fs"), path = require("path");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const racine = args[0] || path.join(__dirname, "../.."), W = args[1] || path.join(__dirname, "releves");
const R = JSON.parse(fs.readFileSync(path.join(racine, "source/resultats.json"), "utf8"));
const A = [1, 2, 3].map((g) => JSON.parse(fs.readFileSync(path.join(W, "apres-" + g + ".json"), "utf8")));
const SL = JSON.parse(fs.readFileSync(path.join(W, "apres-1-sans-limites.json"), "utf8")), FE = JSON.parse(fs.readFileSync(path.join(W, "apres-1-fermable.json"), "utf8"));
// où naissent les idées reliées (idees-ou.cjs) : entre deux domaines liés par la carte, à deux pas, ou sans lien
const OU = JSON.parse(fs.readFileSync(path.join(W, "idees-ou.json"), "utf8"));
const ouNb = (k) => OU.reduce((t, x) => t + (x.compte[k] || 0), 0), ouTotal = OU.reduce((t, x) => t + x.nb, 0);
const ouPremiere = (sortes) => OU.flatMap((x) => x.premieres).filter((x) => sortes.includes(x.sorte)).sort((a, b) => b.charge - a.charge)[0];
const ouDit = { deuxPas: "à deux pas", sansLien: "sans lien", base: "liés par un lien de base", rapprochement: "que la carte rapproche" };
const ouExemple = (sortes) => { const x = ouPremiere(sortes); return x ? "« " + x.nom + " » (" + (x.de ? "née de « " + x.de[0] + " » et « " + x.de[1] + " », " : "") + x.da + " et " + x.db + ", " + ouDit[x.sorte] + ")" : null; };
const F = path.join(racine, "MAQUETTE.md");
let s = fs.readFileSync(F, "utf8");
const entre = (debut, fin, neuf) => { const a = s.indexOf(debut), b = s.indexOf(fin, a); if (a < 0 || b < 0) throw new Error("repères introuvables : " + debut.slice(0, 60)); if (s.indexOf(debut, a + 1) >= 0) throw new Error("repère de début en double : " + debut.slice(0, 60)); s = s.slice(0, a) + neuf + s.slice(b); };
const AUTO = (k) => "<!-- AUTO:" + k + " -->\n<!-- /AUTO:" + k + " -->";

/* ---- écrire un nombre, un écart ---- */
const fr = (x, n = 1) => x.toFixed(n).replace(".", ",");
const mille = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const pct = (x, n = 0) => fr(100 * x, n) + " %";
const mesurable = (e, err) => Math.abs(e) > 2 * err && Math.abs(e) >= 0.15;
const signe = (e, n = 1) => (/[1-9]/.test(fr(Math.abs(e), n)) ? (e >= 0 ? "+" : "−") : "") + fr(Math.abs(e), n);
const ec = (e, err, n = 1) => signe(e, n) + " % (± " + fr(err, 1) + ")";
const ecp = (e, err, n = 1) => signe(e, n) + " % ± " + fr(err, 1);                                 // à l'intérieur d'une parenthèse
const val = (e, err) => fr(Math.abs(e)) + " % (± " + fr(err) + ")";
const valp = (e, err) => fr(Math.abs(e)) + " % ± " + fr(err);                                       // à l'intérieur d'une parenthèse
const plus = (e, err) => fr(Math.abs(e)) + " % de " + (e >= 0 ? "plus" : "moins") + " (± " + fr(err) + ")";
const PB = [];                                                                                      // ce que les mesures ne confirment plus
const tenir = (vrai, phrase) => { if (!vrai) PB.push(phrase); };
const V = (id) => { const v = R.variantes.find((x) => x.id === id); if (!v) throw new Error("variante absente : " + id); return v; };
const E = (id) => ec(V(id).ecart, V(id).ecartErr), EP = (id) => ecp(V(id).ecart, V(id).ecartErr);
const M = (id) => mesurable(V(id).ecart, V(id).ecartErr);
// « coûte 5,0 % (± 0,4) » / « fait gagner … » / « ne change rien de mesurable (…) », pour ce que coûte de retirer un mécanisme
// un écart entre 2 et 2,5 erreurs types est annoncé comme tel : « à la limite de ce que ces mesures distinguent »
const juste = (id) => (M(id) && Math.abs(V(id).ecart) <= 2.5 * V(id).ecartErr ? ", à la limite de ce que ces mesures distinguent" : "");
const retirer = (id) => { const v = V(id); return !M(id) ? "ne change rien de mesurable (" + EP(id) + ")" : (v.ecart > 0 ? "coûte " + val(v.ecart, v.ecartErr) : "fait économiser " + val(v.ecart, v.ecartErr)) + juste(id); };
const entier = (x) => { const r = Math.round(x); return ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"][r] || String(r); };
const ecrire = (x, n) => (n === 0 && Math.abs(x) >= 1000 ? mille(x) : fr(x, n));
const plage = (L, n = 0) => { const a = Math.min(...L), b = Math.max(...L); return ecrire(a, n) === ecrire(b, n) ? ecrire(a, n) : ecrire(a, n) + " à " + ecrire(b, n); };
const etendue = (L, n = 0) => { const p = plage(L, n); return p.includes(" à ") ? "de " + p : p; };
const fois = (e) => { const k = 1 + e / 100; return k >= 1.95 ? "multiplie la dépense par " + (k < 9.5 ? entier(k) : String(Math.round(k))) : "coûte " + fr(e, 0) + " %"; };

const c0 = R.variantes[0], P = R.protocole;
const pe = (id) => { const x = R.pensees.find((y) => y.id === id); if (!x) throw new Error("monde de pensées absent : " + id); return x; };
const ar = (id) => { const x = R.architecture.find((y) => y.id === id); if (!x) throw new Error("architecture absente : " + id); return x; };
const mo = (p, e) => { const x = R.mondes.find((y) => y.ponts === p && y.echange === e); if (!x) throw new Error("monde absent : " + p + " " + e); return x; };
const ca = (id) => { const x = R.carrefours.find((y) => y.id === id); if (!x) throw new Error("carrefours absent : " + id); return x; };
const nv = (id) => R.niveaux.find((y) => y.id === id), gf = (id) => R.gardefou.find((y) => y.id === id);
const ta = R.taille, ecrite = ta.filter((x) => !x.hasard), hasard = ta.filter((x) => x.hasard);
const rg = (id, k) => R.regles.lignes.find((l) => l.id === id).cas[k];
// qui pense : un généraliste (QG), les spécialistes un par un au degré de départ (QL), leur moyenne à ce degré (QM) et à chaque degré (QD)
if (!R.profils) throw new Error("les profils n’ont pas été mesurés : node source/experiences.mjs --partie=profils");
const Q = R.profils, QG = Q.generaliste, QD = Q.moyennes.slice().sort((a, b) => a.specialisation - b.specialisation), QM = QD.find((x) => x.depart);
const QL = Q.lignes.map((l) => Object.assign({ un: l.un, nom: l.nom, specialite: l.specialite }, l.degres.find((d) => d.depart)));
const ecE = (e) => ec(e.ecart, e.err), ecpE = (e) => ecp(e.ecart, e.err), valE = (e) => val(e.ecart, e.err), mesE = (e) => mesurable(e.ecart, e.err);
const qv = (x, id) => { if (!x.variantes[id]) throw new Error("profils : variante absente, " + id); return x.variantes[id]; };
const deuxFois = (k) => (k >= 2.75 ? "le triple" : k >= 1.8 ? "le double" : k >= 1.4 ? "moitié plus" : fr(100 * (k - 1), 0) + " % de plus");
// ce que la spécialité apprend : le même spécialiste sans son savoir, et de quoi le dire
const QS = QM.sans;
if (!QS) throw new Error("les profils n’ont pas été mesurés avec et sans savoir : node source/experiences.mjs --partie=profils");
const pareil = (a, b, seuil = 0.03) => Math.abs(a - b) <= seuil * Math.abs(b);
const comparer = (a, b, n = 2) => (pareil(a, b) ? "à peu près autant (" + fr(a, n) + " et " + fr(b, n) + ")" : fr(a, n) + " au lieu de " + fr(b, n));
const savoirChange = mesE(QM.ecartSavoir) ? (QM.ecartSavoir.ecart > 0 ? "plus" : "moins") : "";
// les domaines nés de notions créées, dans les trois mondes regardés
const nesTous = A.flatMap((x) => (x.domaines ? x.domaines.exemples : []));
const nesDire = (d) => "« " + d.nom + " » (" + d.notions.map((n) => "« " + n.nom + " », née de « " + n.de[0] + " » et « " + n.de[1] + " »").join(" ; ") + ")";
// ce que le système fait d'un domaine nouveau : ses notions peuvent être reliées entre elles ; le sont-elles ?
if (nesTous.some((d) => d.paires === undefined)) throw new Error("les relevés ne disent pas si les notions d’un domaine nouveau sont reliées entre elles : node source/lectures/releves.cjs");
const nesPaires = nesTous.reduce((t, d) => t + d.paires, 0), nesRoutes = nesTous.reduce((t, d) => t + d.routes, 0);
const nesReliees = !nesTous.length ? "" : " Ces " + nesTous.length + " domaines réunissent " + nesPaires + " paires de notions créées, qui peuvent maintenant être reliées entre elles : " + (nesRoutes === 0 ? "aucune n’a reçu de route" : nesRoutes === 1 ? "une seule a reçu une route" : nesRoutes + " ont reçu une route") + ".";
// une durée de pratique, en tours
const dePratique = (x) => (x === 1 ? "d’un tour" : "de " + String(x).replace(".", ",") + (x >= 2 ? " tours" : " tour"));
// comparer ce que rapporte un mécanisme au généraliste et aux spécialistes : « autant », ou les deux chiffres
const memeOuPas = (id, seuil) => { const g = qv(QG, id), m = qv(QM, id); return Math.abs(g.ecart - m.ecart) <= Math.max(seuil, 2 * Math.hypot(g.err, m.err)) ? "pareil" : m.ecart > g.ecart ? "plus" : "moins"; };

/* ---- quelques grandeurs composées ---- */
const reg = ["sans-metaapprentissage", "sans-metacognition", "sans-dosage", "sans-curiosite", "sans-metaplasticite", "sans-ponderation"];
const nomReg = { "sans-metaapprentissage": "méta-apprentissage", "sans-metacognition": "métacognition", "sans-dosage": "dosage", "sans-curiosite": "curiosité", "sans-metaplasticite": "métaplasticité", "sans-ponderation": "pondération de l’ébullition" };
const regOui = reg.filter(M), regNon = reg.filter((id) => !M(id));
const regles = ["proportionnel", "selectif", "egal", "elagage"];
const aIdees = A.map((x) => x.idees), moyA = (f) => A.reduce((t, x) => t + f(x), 0) / A.length;
const haut = R.niveaux.filter((x) => x.niveau != null && x.niveau > 50), bas = R.niveaux.filter((x) => x.niveau != null && x.niveau < 50), n50 = R.niveaux.find((x) => x.niveau === 50), sansP = nv("sans");
const basMes = bas.filter((x) => mesurable(x.ecart, x.ecartErr));
// forcer la jauge vers le calme : un niveau à la fois, sans mêler ce qui est mesurable et ce qui ne l'est pas
const calmeUn = (x) => "pour un niveau visé de " + x.niveau + ", " + (!mesurable(x.ecart, x.ecartErr) ? "rien de mesurable (" + ecp(x.ecart, x.ecartErr) + ")" : x.ecart < 0 ? "une économie de " + val(x.ecart, x.ecartErr) : "un surcoût de " + val(x.ecart, x.ecartErr));
const calmeBref = basMes.length ? "La forcer vers le calme change peu la dépense : " + bas.map(calmeUn).join(" ; ") + "." : "La forcer vers le calme ne coûte rien de mesurable : dans ce monde, une part libre " + entier(1 / bas[0].temperance) + " fois plus petite suffit.";
const libreSelonTaille = ecrite.map((x) => fr(x.sansLibre, 0) + " % à " + mille(x.notions) + " notions").join(", ");
const chargees = (x, nb) => x.chargees.slice(0, nb).map((c) => (c.idee ? "l’idée « " + c.nom + " »" : "« " + c.nom + " »") + " (" + Math.round(c.charge) + ")").join(", ");
const auDela = A.slice(1).flatMap((x) => x.auDela);
// de quelle sorte sont les cinq notions les plus chargées du premier monde ?
const sortesChargees = (() => {
  const top = A[0].chargees.slice(0, 5), c = top.filter((x) => x.centrale).length, b = top.filter((x) => !x.idee && !x.centrale && x.base).length, i = top.filter((x) => x.idee).length, autres = top.length - c - b - i;
  const dire = (n, un, des) => (n === 1 ? "une " + un : entier(n) + " " + des), L = [];
  if (c) L.push(dire(c, "notion centrale", "notions centrales"));
  if (b) L.push(dire(b, "autre notion qui porte un lien de base", "autres notions qui portent un lien de base"));
  if (i) L.push(dire(i, "idée", "idées"));
  if (autres) L.push(dire(autres, "notion ordinaire", "notions ordinaires"));
  return "Les cinq plus chargées, avec les limites : " + (L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0]) + ".";
})();
const sansCreaLim = ca("sans-creation"), sansSans = ca("sans-sans"), sansLim = ca("sans");
const creaSansLim = (100 * (sansSans.total - sansLim.total)) / sansLim.total;
const mArbre = [0, 1, 2].map((e) => mo("arbre", e)), mBase = [0, 1, 2].map((e) => mo("base", e)), mTous = [0, 1, 2].map((e) => mo("tous", e));
const dep = ar("depart"), quel = ar("quelconque"), sch = ar("sans-charniere"), proc = ar("proches"), loin = ar("lointaines"), has = ar("hasard");
// les besoins nés dans les domaines nouveaux : le même système sans eux, et les deux autres réglages essayés (aucun besoin, trois par notion)
const SB = V("sans-besoins-domaines"), b0 = ar("besoins-0"), b3 = ar("besoins-3");
if (c0.partPropre === undefined || SB.coutMonde === undefined) throw new Error("les besoins des domaines nouveaux n’ont pas été mesurés : node source/experiences.mjs");
const unBesoin = Math.round(P.besoinsParCreation) > 1 ? entier(P.besoinsParCreation) + " besoins" : "un besoin";
const memeMonde = Math.abs(c0.coutMonde - SB.coutMonde) <= 0.015 * SB.coutMonde;
const plusArt = (x) => (100 * (x.parArticulation - dep.parArticulation)) / dep.parArticulation;
const gainCentral = (a, b) => (100 * (pe(a).parArticulation - pe(b).parArticulation)) / pe(a).parArticulation;
const formes = ["paires", "files", "arbres", "toiles", "serrees", "amples"].map(pe);

/* ==========================================================================
   SECTION 1
   ========================================================================== */
const bref = `## 1. Ce que la maquette dit, en bref

Dans le monde de départ : ${mille(P.notions)} notions en ${P.domaines} domaines, bâtis sur la carte. Tous les liens de base sont des routes dès le début, et le restent ; chaque domaine est organisé autour de sa notion centrale. Les carrefours ont des limites. Une pensée réunit ${fr(c0.notionsParDemande)} notions en moyenne, tenues par ${fr(c0.trajetsParDemande)} articulations.

**Ce que la nouvelle architecture change aux résultats.** Dans la version précédente, le monde de départ était un arbre de ponts posés d’après la géométrie, et les routes d’un domaine partaient d’une notion quelconque. Le système devait presque tout construire : sans création de notions, la dépense doublait ; sans activité libre, elle était multipliée par six. Dans un monde cohérent, ce qui va de soi est déjà relié. Le système a moins à inventer, et les mêmes mécanismes rapportent moins : ${fr(V("sans-creation").ecart, 0)} % pour la création, ${fr(V("habitudes").ecart, 0)} % pour l’ensemble de l’activité libre. Les anciens chiffres devaient donc beaucoup à un départ incohérent. Les sections 5.7 et 5.8 redonnent des mondes peu reliés ou plus dispersés, où ces mécanismes comptent davantage.

- **Le réseau doit pouvoir changer.** Figé, sans plasticité ni activité libre, il dépense ${fr(V("fige").ecart, 0)} % de plus.
- **Chercher autour d’un problème qui revient est ce qui rapporte le plus.** Sans tâtonnement, ${E("sans-tatonnement")}. Sans aucune activité libre, ${E("habitudes")}.
- **Construire avant le trafic paie** : ${E("sans-projection")} sans projection ni chantiers.
- **Créer des notions rapporte ${fr(V("sans-creation").ecart, 0)} %** (± ${fr(V("sans-creation").ecartErr)}) dans le monde de départ. Davantage quand les pensées sont plus lointaines (${fr(loin.sansCreation, 0)} %), quand aucune liaison directe n’est possible entre deux domaines (${fr(mBase[0].sansCreation, 0)} %), et quand le monde est peu relié au départ (${fr(mArbre[1].sansCreation, 0)} %). Si les deux se cumulent, un monde peu relié et aucune liaison directe possible, s’en priver ${fois(mArbre[0].sansCreation)}.
- **Ce qui va de soi reste relié.** Un lien de base ne se ferme jamais : faute d’usage, sa route rétrécit jusqu’à un sentier. Après 150 tours, sur ${A[0].base.nb} routes de base, ${etendue(A.map((x) => x.base.sentiers))} ne sont plus que des sentiers, selon le monde, et ${etendue(A.map((x) => x.base.autoroutes))} sont devenues des autoroutes. Les laisser se fermer comme les autres ${retirer("base-fermable")} : le système en fermerait alors ${FE.base.fermees} dans le premier monde.
- **Le système retrouve une part des rapprochements de la carte.** En 150 tours, il en trouve ${etendue(A.map((x) => x.rapprochements.trouves))} sur ${A[0].rapprochements.nb}, et ${etendue(A.map((x) => x.rapprochements.routes))} deviennent des routes.
- **Une pensée s’organise autour d’une notion centrale.** La notion la plus articulée d’une pensée tient à ${fr(c0.pivotParDemande)} autres en moyenne, et ${pct(c0.partPivot)} des articulations de la pensée passent par elle.
- **Les notions centrales portent le réseau, et butent sur leurs limites.** La notion la plus centrale de chaque domaine figure dans ${pct(c0.partRang1)} des articulations. Elle garde ${fr(c0.routesRang1, 0)} routes en moyenne, ${fr(c0.routesMaxRang1, 0)} pour la mieux reliée, contre ${fr(c0.routesAutres)} pour une notion ordinaire. ${pct(c0.pleinsRang1)} d’entre elles ont atteint ce qu’un carrefour peut distribuer.
- **Organiser un domaine autour de sa notion centrale vaut ${fr(plusArt(quel), 0)} %.** Si les routes de départ partent d’une notion quelconque, le système se réorganise, mais dépense ${fr(plusArt(quel))} % de plus sur ${P.toursBalayages} tours (section 5.8).
- **Des notions centrales rendent la pensée moins coûteuse.** À trafic égal, une articulation coûte ${fr(gainCentral("egales", "toiles"), 0)} % de moins que dans un monde où toutes les notions se valent (section 5.2).
- **Plus les pensées sont complexes, plus les idées deviennent des nœuds.** Dans un monde de paires, ${pct(pe("paires").ideesATrois)} des idées reliées ont trois routes ou plus. Dans un monde de files de quatre notions, ${pct(pe("files").ideesATrois)}. Dans le monde de départ, ${pct(pe("toiles").ideesATrois)}.
- **L’exploration au hasard ${retirer("sans-exploration").startsWith("ne change") ? "ne change rien de mesurable" : "change peu de chose (" + EP("sans-exploration") + ")"} ; ${M("sans-divagation") && V("sans-divagation").ecart < 0 ? "la divagation coûte un peu plus qu’elle ne rapporte (" + valp(V("sans-divagation").ecart, V("sans-divagation").ecartErr) + ")" : "la divagation ne change rien de mesurable non plus (" + EP("sans-divagation") + ")"}.** Ces deux résultats contredisent le modèle ; la section 7 dit ce qui, dans la maquette, peut les expliquer.
- **Aucune idée ne relie tout.** Une idée reliée touche ${fr(moyA((x) => x.idees.domaines))} domaines en moyenne, ${entier(Math.max(...aIdees.map((x) => x.domainesMax)))} au plus, sur ${P.domaines}. ${fr(c0.ideesReliees, 0)} sont reliées en même temps, et ${pct(c0.parIdee)} des pensées passent par l’une d’elles.
- **Une notion créée porte un nom qui dit d’où elle vient, et plusieurs peuvent former un domaine nouveau, où naissent des besoins.** Le nom : une des deux notions rapprochées, et le domaine de l’autre${nesTous.length ? " (« " + nesTous[0].notions[0].nom + " », née de « " + nesTous[0].notions[0].de[0] + " » et « " + nesTous[0].notions[0].de[1] + " »)" : ""}. Quand deux notions créées et gardées sont nées entre les deux mêmes domaines, elles forment un domaine, qui porte le nom des deux : il s’en forme ${fr(c0.domainesNes)} par monde en ${P.tours} tours, et il en reste ${fr(c0.domainesFin)} à la fin. Chaque notion qui y entre fait naître ${unBesoin}, que le système est seul à avoir : ${pct(c0.partPropre, 1)} de ses pensées en viennent, à la place de pensées du monde. À la fin, ${fr(c0.routesDomaines)} paires de notions d’un même domaine nouveau sur ${fr(c0.pairesDomaines)} ont une route ; dans la version précédente, aucune. Par pas, couper ces besoins ${retirer("sans-besoins-domaines")}${mesurable(SB.ecartArt, SB.ecartArtErr) ? " ; rapportée à une articulation, la dépense est " + fr(Math.abs(SB.ecartArt)) + " % (± " + fr(SB.ecartArtErr) + ") plus " + (SB.ecartArt > 0 ? "haute" : "basse") + " sans eux, parce que le système pense alors autre chose" : ""} (section 5.3).
- **La jauge d’ébullition se lit à ${fr(sansP.ebullition, 0)} quand le système se règle seul.** La forcer vers le bouillonnement coûte ${etendue(haut.map((x) => x.ecart), 0)} %. ${calmeBref} La pondération ${M("sans-ponderation") && V("sans-ponderation").ecart > 0 ? "rapporte " + val(V("sans-ponderation").ecart, V("sans-ponderation").ecartErr) + " au réglage de départ" : "ne change rien de mesurable au réglage de départ"} ; elle fait gagner ${fr(-gf("trop").ecart)} % quand la part libre est réglée dix fois trop haut${mesurable(gf("peu").ecart, gf("peu").ecartErr) ? ", et " + fr(-gf("peu").ecart) + " % quand elle est réglée dix fois trop bas" : ". Quand elle est réglée dix fois trop bas, l’effet n’est pas mesurable"} (section 5.5).
- **Les limites des carrefours coûtent ${fr(-V("sans-carrefours").ecart, 0)} % et répartissent le trafic.**
- **La régulation rapporte ${fr(V("sans-regulation").ecart, 0)} %.** ${regOui.length === 1 ? "Presque tout vient du " + (regOui[0] === "sans-metaapprentissage" ? "réglage appris des parts libres" : nomReg[regOui[0]]) + " (" + fr(V(regOui[0]).ecart) + " %)." : "Ce qui compte : " + regOui.map((id) => nomReg[id] + " (" + fr(V(id).ecart) + " %" + (juste(id) ? ", à la limite du mesurable" : "") + ")").join(", ") + "."} ${regNon.length ? "Ne changent rien de mesurable ici : " + regNon.map((id) => nomReg[id]).join(", ") + "." : ""} ${M("sans-consolidation") ? (V("sans-consolidation").ecart < 0 ? "La consolidation coûte un peu plus qu’elle ne rapporte (" + valp(V("sans-consolidation").ecart, V("sans-consolidation").ecartErr) + (juste("sans-consolidation") ? ", à la limite du mesurable" : "") + "), ce que le modèle n’attend pas." : "La consolidation rapporte " + val(V("sans-consolidation").ecart, V("sans-consolidation").ecartErr) + ".") : "La consolidation ne change rien de mesurable non plus."}
- **La réserve ${M("sans-reserve") ? "vaut " + fr(V("sans-reserve").ecart) + " %" : "ne change rien de mesurable"}, la fermeture des routes inutiles ${M("sans-fermeture") ? fr(V("sans-fermeture").ecart) + " %" : "non plus"}.** L’anticipation sur indices ${retirer("sans-anticipation").startsWith("ne change") ? "ne change rien de mesurable" : "vaut " + fr(V("sans-anticipation").ecart) + " %"}.
- **Juger chaque route sur ce qu’elle rapporte reste la meilleure règle d’entretien.** Les quatre autres coûtent ${etendue(regles.map((id) => V(id).ecart), 0)} % de plus. Sous un plafond serré, la même largeur pour toutes coûte ${fr(rg("egal", 1).ecart, 0)} % de plus et l’élagage dur ${fr(rg("elagage", 1).ecart, 0)} %.
- **Plus l’univers est vaste, plus l’activité libre compte.** S’en priver coûte ${libreSelonTaille}${hasard.length > 1 ? ", " + fr(hasard[hasard.length - 1].sansLibre, 0) + " % à " + mille(hasard[hasard.length - 1].notions) + " (carte tirée au hasard)" : ""}.
- **Les ordres de grandeur ne tiennent pas au détail de la carte.** Avec une carte tirée au hasard, de même densité, une articulation coûte ${fr(has.parArticulation, 3)} au lieu de ${fr(dep.parArticulation, 3)} ; sur les mêmes ${P.toursBalayages} tours, la création vaut ${fr(has.sansCreation)} % au lieu de ${fr(dep.sansCreation)} %, l’activité libre ${fr(has.sansLibre)} % au lieu de ${fr(dep.sansLibre)} % (section 5.8).
- **Un spécialiste dépense ${fr(-QM.ecartGeneraliste.ecart, 0)} % de moins qu’un généraliste, pour autant de pensées.** Mesuré sur ${entier(Q.lignes.length)} profils, dont un boulanger, un bûcheron et un physicien : ${etendue(QL.map((x) => -x.ecartGeneraliste.ecart), 0)} % selon le profil. Son réseau se resserre sur sa spécialité, et le reste s’étiole : ${fr(QM.baseSentiers, 0)} liens de base sur ${fr(QM.baseRoutes, 0)} ne sont plus que des sentiers, contre ${fr(QG.baseSentiers, 0)} (section 5.12).
- **Un spécialiste n’a pas les mêmes notions qu’un autre.** En pratiquant, il en acquiert ${entier(Q.parSavoir)} que les autres n’ont pas, son savoir : la première au tour ${fr(QM.premiereApprise, 0)}, la dernière au tour ${fr(QM.derniereApprise, 0)} en moyenne. Chacune repose sur deux notions qu’il avait déjà, et fait naître ${entier(Q.besoinsParNotion)} besoins qu’il est seul à avoir : à la fin, ${fr(QM.besoinsMetier, 0)} de ses ${fr(QM.besoinsFin, 0)} besoins. Elles deviennent parmi les mieux reliées de son réseau : ${fr(QM.routesMetier)} routes et ${fr(QM.largeurMetier, 0)} de largeur chacune. ${savoirChange ? "Ce savoir lui fait dépenser " + valE(QM.ecartSavoir) + " de " + savoirChange + " par articulation : sans lui, il dépenserait " + fr(-QS.ecartGeneraliste.ecart, 0) + " % de moins qu’un généraliste, au lieu de " + fr(-QM.ecartGeneraliste.ecart, 0) + " %" : "Ce savoir ne change pas sa dépense par articulation de façon mesurable (" + ecpE(QM.ecartSavoir) + ")"} (section 5.12).
- **Une question de sa spécialité lui coûte ${fr(-QM.question.ecart.ecart, 0)} % de moins qu’au généraliste. Une question quelconque lui coûte ${deuxFois(QM.quelconque.apres / QM.quelconque.generaliste)}.** ${fr(QM.quelconque.apres, 2)} par articulation contre ${fr(QM.quelconque.generaliste, 2)}, et plus qu’avant toute expérience (${fr(QM.quelconque.avant, 2)}) : il a fermé ce qui ne lui servait pas. Se spécialiser, c’est aussi défaire le reste.
- **Plus on se spécialise, plus l’écart se creuse.** De ${pct(QD[0].specialisation)} à ${pct(QD[QD.length - 1].specialisation)} de spécialisation, la dépense baisse de ${fr(-QD[0].ecartGeneraliste.ecart, 0)} à ${fr(-QD[QD.length - 1].ecartGeneraliste.ecart, 0)} %, et une question quelconque passe de ${fr(QD[0].quelconque.apres, 2)} à ${fr(QD[QD.length - 1].quelconque.apres, 2)} par articulation.
- **L’activité libre et les chantiers comptent davantage pour un spécialiste.** Sans aucune activité libre, +${fr(qv(QM, "habitudes").ecart, 0)} % contre +${fr(qv(QG, "habitudes").ecart, 0)} % ; sans projection ni chantiers, +${fr(qv(QM, "sans-projection").ecart, 0)} % contre +${fr(qv(QG, "sans-projection").ecart, 0)} %. La création de notions rapporte autant aux deux, et la divagation coûte autant aux deux.

`;

/* ==========================================================================
   SECTION 5
   ========================================================================== */
const div = V("sans-divagation"), expl = V("sans-exploration");
const resultats = `## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

${AUTO("VARIANTES")}

${AUTO("DETAIL")}

**Le réseau doit pouvoir changer.** Figé, sans plasticité ni activité libre, il dépense ${plus(V("fige").ecart, V("fige").ecartErr)} : il garde toutes ses routes de départ à leur largeur de départ, paie leur entretien, et n’élargit rien de ce qui sert.

**Chercher autour d’un problème qui revient est ce qui rapporte le plus.** Sans tâtonnement, ${E("sans-tatonnement")}. Sans aucune activité libre, ${E("habitudes")}. L’essentiel du gain vient donc de la recherche guidée par une articulation pénible : elle trouve ${mille(c0.trouveesTatonnement)} liaisons par monde, et ouvre ${mille(c0.chantiersTatonnement)} des ${mille(c0.chantiers)} chantiers.

**La création de notions rapporte ${fr(V("sans-creation").ecart, 0)} %.** Sans elle, ${E("sans-creation")} ; en gardant le tâtonnement mais en lui interdisant de créer, ${E("creation-libre")}. Dans la version précédente, la dépense doublait. La différence tient au monde : il était alors un arbre de ponts, entre des domaines que la géométrie avait rapprochés. Deux domaines qu’une pensée réunissait étaient souvent loin l’un de l’autre, sans liaison directe possible, et seule une notion nouvelle pouvait raccourcir le chemin. Ici, deux domaines qu’une pensée réunit sont le plus souvent liés par la carte, et la route existe déjà. La création garde son rôle là où la carte ne propose pas de lien direct (sections 5.3, 5.7 et 5.8).

**L’exploration au hasard ${retirer("sans-exploration").startsWith("ne change") ? "ne change rien de mesurable" : "compte peu"}** (${ecp(expl.ecart, expl.ecartErr)}) : ${mille(c0.essaisExploration)} essais par monde, ${mille(c0.trouveesExploration)} liaisons trouvées. **${M("sans-divagation") && div.ecart < 0 ? "La divagation coûte un peu plus qu’elle ne rapporte" : "La divagation ne change rien de mesurable"}** : la retirer ${retirer("sans-divagation")}. Elle trouve pourtant ${mille(c0.trouveesDivagation)} liaisons par monde, mais ${mille(c0.chantiersDivagation)} seulement donnent lieu à un chantier : en suivant les routes existantes, elle rapproche des notions déjà proches. Le système l’a d’ailleurs réduite de lui-même à sa part réservée (section 5.4). Ces deux résultats contredisent le modèle ; la section 7 dit ce qui, dans la maquette, peut les expliquer.

**Faire naître les idées simples ponts ${retirer("idees-ponts")}.** Une idée qui reçoit ses deux premières travées se relie aussitôt, si cela vaut la peine, aux autres notions dont elle est née ; mais cela n’arrive que ${mille(c0.traveesNaissance)} fois par monde, pour ${mille(c0.gardees)} idées construites.

**Construire avant le trafic paie** : se priver de projection et de chantiers ${retirer("sans-projection")}. Se priver de la réserve ${retirer("sans-reserve")} ; de la fermeture des routes inutiles, ${retirer("sans-fermeture").replace("coûte ", "")}. Se priver de l’anticipation sur indices ${retirer("sans-anticipation")}.

**Laisser les liens de base se fermer ${retirer("base-fermable")}.** Au réglage de départ, la route d’un lien de base ne se ferme jamais : faute d’usage, elle rétrécit jusqu’à un sentier, et le système paie son entretien. Si on la laisse se fermer comme une autre, il en ferme ${FE.base.fermees} sur ${FE.base.nb} en 150 tours, dans le premier monde. ${!M("base-fermable") ? "Garder relié ce qui va de soi ne coûte donc rien de mesurable." : V("base-fermable").ecart < 0 ? "Garder relié ce qui va de soi a donc un prix, " + (V("base-fermable").ecart > -2 ? "faible" : "réel") + " : " + (juste("base-fermable") ? "de l’ordre de " : "") + fr(-V("base-fermable").ecart) + " % de la dépense" + (juste("base-fermable") ? ", dans " + (P.mondes - V("base-fermable").pire) + " mondes sur " + P.mondes : "") + ". C’est le prix d’une prémisse du modèle, pas un gain que la maquette aurait trouvé." : "Garder relié ce qui va de soi ne coûte donc rien : le système y gagne même."}

**${M("sans-consolidation") ? (V("sans-consolidation").ecart < 0 ? "La consolidation coûte un peu plus qu’elle ne rapporte" : "La consolidation rapporte un peu") : "La consolidation ne change rien de mesurable"}** (${EP("sans-consolidation")} sans elle${juste("sans-consolidation")}). Elle ralentit l’érosion et la revue des routes qui ont beaucoup servi. Explication probable, que je n’ai pas isolée : dans ce monde, un besoin qui disparaît ne revient pas, et protéger une route qui ne resservira pas retarde seulement sa fermeture. ${M("sans-consolidation") && V("sans-consolidation").ecart < 0 ? "Le modèle attend qu’elle rapporte : la mesure ne le confirme pas ici." : "Le modèle attend qu’elle rapporte nettement : la mesure ne le montre pas ici."}

**Les limites des carrefours** coûtent ${fr(-V("sans-carrefours").ecart, 0)} % (section 5.6). **La régulation** est reprise en section 5.4, **la jauge d’ébullition** en section 5.5, **les règles d’entretien** en section 5.11.

### 5.2 La complexité des pensées, et leurs notions centrales

${AUTO("CENTRALITE")}

Huit mondes, bâtis sur la même carte, qui demandent tous le même trafic : ${fr(P.trafic)} articulations par notion et par tour. Seule change la façon dont ces articulations sont regroupées en pensées, et le poids des notions centrales. La part des besoins entre domaines a été réglée, monde par monde, pour que la part des articulations entre domaines reste voisine de 16 %. Trois lignes ne diffèrent que par la centralité : sans notion centrale, avec des notions centrales (le monde de départ), avec des notions très centrales. Dans chaque monde, la référence est le modèle complet.

${AUTO("PENSEES")}

Ce que le réseau fait des notions centrales :

${AUTO("CENTRALES")}

Et ce que deviennent les idées :

${AUTO("PENSEES_IDEES")}

**Des notions centrales rendent la pensée moins coûteuse.** À trafic égal, la dépense par articulation passe de ${fr(pe("egales").parArticulation, 3)} (± ${fr(pe("egales").parArticulationErr, 3)}) dans le monde où toutes les notions se valent à ${fr(pe("toiles").parArticulation, 3)} (± ${fr(pe("toiles").parArticulationErr, 3)}) avec des notions centrales, et à ${fr(pe("centrees").parArticulation, 3)} (± ${fr(pe("centrees").parArticulationErr, 3)}) quand elles sont très centrales : ${fr(gainCentral("egales", "toiles"), 0)} % et ${fr(gainCentral("egales", "centrees"), 0)} % de moins. Explication probable, que je n’ai pas isolée : les mêmes articulations reviennent plus souvent, donc moins de routes différentes suffisent (${mille(pe("toiles").routes)} contre ${mille(pe("egales").routes)}), et elles sont plus larges.

**Les notions centrales portent le réseau.** Dans le monde de départ, la notion de rang 1 d’un domaine figure dans ${pct(pe("toiles").partRang1)} des articulations. Elle part avec 11 routes dans son domaine, et en garde ${fr(pe("toiles").routesRang1)} en tout à la fin, la mieux reliée ${fr(pe("toiles").routesMaxRang1, 0)}, quand une notion ordinaire n’en garde que ${fr(pe("toiles").routesAutres)}. Dans le monde où toutes les notions se valent, la notion d’où partent les routes de départ ne figure que dans ${pct(pe("egales").partRang1)} des articulations, comme n’importe quelle autre ; elle garde pourtant ${fr(pe("egales").routesRang1)} routes : le système continue à se servir de l’étoile qu’on lui a donnée, même quand rien dans les pensées ne la justifie.

**Elles butent sur ce qu’un carrefour peut distribuer.** Une notion de rang 1 entretient ${fr(pe("toiles").largeurRang1, 0)} de largeur de routes en moyenne, pour une limite de ${P.capDistribution}, et ${pct(pe("toiles").pleinsRang1)} d’entre elles l’ont atteinte (${pct(c0.pleinsRang1)} dans la mesure de référence, plus longue). Au-delà, plus aucune route ne peut s’y raccorder : c’est la règle R10 qui empêche une notion centrale de tout relier.

**Des pensées complexes ne coûtent pas plus cher par articulation.** Avec des notions centrales, la dépense par articulation va de ${fr(Math.min(...formes.map((x) => x.parArticulation)), 2)} à ${fr(Math.max(...formes.map((x) => x.parArticulation)), 2)} dans les six mondes qui ne diffèrent que par la forme des pensées : ${fr(pe("paires").parArticulation, 2)} pour des paires, ${fr(pe("files").parArticulation, 2)} pour des files, ${fr(pe("arbres").parArticulation, 2)} pour des arbres, puis ${fr(pe("toiles").parArticulation, 2)} pour des toiles, ${fr(pe("serrees").parArticulation, 2)} pour des toiles serrées et ${fr(pe("amples").parArticulation, 2)} pour des toiles amples. Dans un domaine, une articulation coûte de ${fr(Math.min(...formes.map((x) => x.coutInterne)), 2)} à ${fr(Math.max(...formes.map((x) => x.coutInterne)), 2)} ; entre deux domaines, de ${fr(Math.min(...formes.slice(1).map((x) => x.coutCroisee)), 2)} à ${fr(Math.max(...formes.slice(1).map((x) => x.coutCroisee)), 2)}, et ${fr(pe("paires").coutCroisee, 2)} dans le monde de paires. Explication probable de ce dernier chiffre, que je n’ai pas isolée : dans un monde de paires, une pensée entre deux domaines ne prend jamais la charnière de la carte avec d’autres notions autour, et une pensée inédite est tout entière une liaison entre deux domaines pris au hasard.

**Plus les pensées sont complexes, plus les idées deviennent des nœuds.** La part des idées qui ont trois routes ou plus passe de ${pct(pe("paires").ideesATrois)} dans le monde de paires à ${pct(pe("files").ideesATrois)} dans celui des files, ${pct(pe("arbres").ideesATrois)} dans celui des arbres, ${pct(pe("toiles").ideesATrois)} dans le monde de départ, et ${pct(pe("serrees").ideesATrois)} (± ${fr(100 * pe("serrees").ideesATroisErr, 0)}) dans celui des toiles serrées.

**La création et l’activité libre comptent dans tous ces mondes, modérément.** Se priver de création coûte ${etendue(R.pensees.map((x) => x.sansCreation), 1)} % ; se priver de toute activité libre, ${etendue(R.pensees.map((x) => x.sansLibre), 0)} %.

Ces lignes reposent sur ${P.mondesBalayages} mondes et ${P.toursBalayages} tours chacune.

### 5.3 Les notions créées

${AUTO("IDEES")}

Ce que chaque forme d’activité libre coûte, ce qu’elle trouve, et la part que le système lui a laissée :

${AUTO("FORMES")}

**Une idée sur ${entier(c0.creations / c0.gardees)} reçoit une route.** Sur ${mille(c0.creations)} idées nées par monde, ${mille(c0.gardees)} sont construites. Presque toutes viennent du tâtonnement (${mille(c0.gardeesTatonnement)}) : elles naissent d’une articulation qui revient, entre les notions mêmes qu’elle doit relier. L’exploration au hasard et la divagation en font naître ${mille(c0.creationsExploration + c0.creationsDivagation)} à elles deux, et ${fr(c0.gardeesExploration + c0.gardeesDivagation)} seulement, en moyenne par monde, reçoivent une route.

**Où naissent les idées utiles.** Surtout là où la carte ne propose pas de lien direct. Sur les ${ouTotal} idées reliées de trois mondes, après 150 tours, ${ouNb("deuxPas")} sont nées entre deux domaines à deux pas l’un de l’autre (un troisième les relie), ${ouNb("sansLien")} entre deux domaines sans lien, et ${ouNb("base") + ouNb("rapprochement")} entre deux domaines que la carte lie déjà (${ouNb("base")} par un lien de base, ${ouNb("rapprochement")} par un rapprochement), mais entre deux notions que ce lien ne réunit pas. Le plus souvent, une idée raccourcit donc un détour par un troisième domaine. Les plus empruntées de chaque sorte : ${[["deuxPas"], ["sansLien"], ["rapprochement"], ["base"]].map(ouExemple).filter(Boolean).join(", ")}. Ce ne sont pas des concepts que le système aurait compris. Ce sont des notions nouvelles par lesquelles une pensée qui revient peut passer.

**Une idée est un nœud, pas seulement un pont.** À la fin, une idée reliée a ${fr(c0.traveesParIdee)} routes en moyenne, ${Math.max(...aIdees.map((x) => x.routesMax))} au plus dans les trois mondes regardés, et ${pct(c0.ideesATrois)} en ont trois ou plus. ${mille(c0.articulations)} fois par monde, une notion de plus s’est révélée pouvoir s’y relier.

**Aucune ne devient un carrefour universel.** Dans trois mondes, après 150 tours, ${etendue(aIdees.map((x) => x.nb))} idées ont au moins une vraie route. Elles touchent ${fr(moyA((x) => x.idees.domaines))} domaines en moyenne : deux pour ${pct(A.reduce((t, x) => t + x.idees.parDomaines[1], 0) / A.reduce((t, x) => t + x.idees.nb, 0))} d’entre elles, trois pour ${pct(A.reduce((t, x) => t + x.idees.parDomaines[2], 0) / A.reduce((t, x) => t + x.idees.nb, 0))}, ${entier(Math.max(...aIdees.map((x) => x.domainesMax)))} au plus, sur ${P.domaines} domaines. C’est la conséquence directe des unités : une idée ne tient que six unités, prises aux notions dont elle est née. Une idée traite ${etendue(aIdees.map((x) => x.charge), 0)} passages par tour en moyenne, selon le monde ; la plus chargée en traite ${Math.round(Math.max(...aIdees.map((x) => x.chargeMax)))}${Math.max(...aIdees.map((x) => x.chargeMax)) > P.capTraitement ? ", au-delà de sa capacité" : ""}.

**Chaque notion créée porte un nom qui dit d’où elle vient.** Une des deux notions que le système a rapprochées, et le domaine de l’autre${nesTous.length ? " : née de « " + nesTous[0].notions[0].de[0] + " » et de « " + nesTous[0].notions[0].de[1] + " », elle s’appelle « " + nesTous[0].notions[0].nom + " »" : ""}. Celle des deux qui donne le nom est la moins centrale : c’est elle que le nom distingue le mieux. Le moteur ne connaît pas les noms. Il dit seulement de quoi ils sont faits, et veille à ce que deux notions créées en vie ne portent pas le même : au besoin les rôles s’échangent.

**Des notions créées forment parfois un domaine nouveau.** Quand le système a créé et gardé deux notions entre les deux mêmes domaines, elles forment un domaine, qui porte le nom des deux. Elles reçoivent alors une unité commune, comme les notions de tout domaine : elles peuvent être reliées entre elles, et leur liaison est connue. Il s’en forme ${fr(c0.domainesNes)} par monde en ${P.tours} tours ; ${c0.domainesDissous < 0.05 ? "aucun ne se défait ensuite" : fr(c0.domainesDissous) + " se défont ensuite, quand il ne leur reste qu’une notion"}, et il en reste ${fr(c0.domainesFin)} à la fin, qui réunissent ${fr(c0.notionsEnDomaine)} notions en tout. ${nesTous.length ? "Dans les trois mondes regardés, après 150 tours, il y en a " + nesTous.length + ". Par exemple : " + nesTous.slice(0, 4).map(nesDire).join(" ; ") + "." + nesReliees : "Dans les trois mondes regardés, aucun n’existait encore après 150 tours."}

**Des besoins y naissent, que le système est seul à avoir.** Chaque notion créée qui entre dans un domaine nouveau y fait naître ${unBesoin} : une pensée qui la réunit aux autres notions du domaine, aux notions dont elles sont nées, et à d’autres notions des deux domaines d’origine. C’est par le domaine nouveau que cette pensée passe de l’un à l’autre. ${fr(c0.besoinsPropresNes, 0)} besoins de ce genre naissent par monde en ${P.tours} tours ; ${fr(c0.besoinsPropres)} sont en vie en moyenne, et ${fr(c0.besoinsPropresFin)} à la fin, à côté des ${fr(c0.besoins, 0)} besoins du monde. Le monde ne les demande pas : à certains pas, le système pense à l’un d’eux à la place de la pensée présentée. Sur les ${P.tours} tours, cela fait ${pct(c0.partPropre, 1)} de ses pensées. ${(() => { const d = nesTous.find((x) => x.exemple); return d ? "Un exemple, dans « " + d.nom + " » : tenir ensemble " + d.exemple.notions.map((n) => "« " + n + " »").join(", ") + ", par " + d.exemple.articulations + " articulations. " : ""; })()}Une notion créée restée seule, hors de tout domaine, ne fait naître aucun besoin.

**Ces domaines deviennent des structures.** Dans la version précédente, aucune route ne reliait entre elles les notions d’un même domaine nouveau. À la fin, ${fr(c0.routesDomaines)} paires sur ${fr(c0.pairesDomaines)} en ont maintenant une, de ${fr(c0.largeurDomaines)} de largeur en moyenne. ${c0.routesDomaines < 0.8 * c0.pairesDomaines ? "Les autres n’en ont pas. Explication probable, que je n’ai pas isolée : deux notions nées d’une même troisième sont déjà proches l’une de l’autre, et une route de plus n’éviterait aucun détour." : ""}${c0.domainesDissous < 0.5 * Math.max(0.5, SB.domainesDissous) ? " Et ces domaines ne se défont " + (c0.domainesDissous < 0.05 ? "plus : aucun dans les " + entier(P.mondes) + " mondes" : "presque plus : " + fr(c0.domainesDissous) + " par monde") + ", contre " + fr(SB.domainesDissous) + " par monde sans ces besoins. Leurs besoins font passer des pensées par leurs notions, dont les routes se gardent." : " Il s’en défait " + fr(c0.domainesDissous) + " par monde, contre " + fr(SB.domainesDissous) + " sans ces besoins."}

Selon le nombre de besoins qu’une notion créée fait naître en entrant dans un domaine (${P.mondesBalayages} mondes, ${P.toursBalayages} tours) :

${AUTO("BESOINS_DOMAINES")}

**Ce que ces besoins changent à la dépense.** Par pas, les couper ${retirer("sans-besoins-domaines")}. Une pensée née d’un domaine nouveau coûte ${fr(c0.coutPropre, 2)} par articulation, contre ${fr(c0.coutMonde, 2)} pour une pensée du monde : elle passe d’un domaine à l’autre par des notions créées à cet endroit, et ses autres articulations restent chacune dans un domaine. ${memeMonde ? "Ce que coûte une pensée du monde, lui, ne change pas : " + fr(c0.coutMonde, 3) + " par articulation avec ces besoins, " + fr(SB.coutMonde, 3) + " sans." : "Une pensée du monde coûte " + fr(c0.coutMonde, 3) + " par articulation avec ces besoins, " + fr(SB.coutMonde, 3) + " sans."} Toute la dépense, rapportée à une articulation, vaut ${fr(c0.parArticulation, 3)} avec et ${fr(SB.parArticulation, 3)} sans${mesurable(SB.ecartArt, SB.ecartArtErr) ? " : " + fr(Math.abs(SB.ecartArt)) + " % (± " + fr(SB.ecartArtErr) + ") de " + (SB.ecartArt > 0 ? "plus" : "moins") + " sans eux" : ", un écart qui n’est pas mesurable (" + ecp(SB.ecartArt, SB.ecartArtErr) + ")"}${mesurable(SB.ecartArt, SB.ecartArtErr) && SB.ecartArt > 0 && memeMonde ? ". Cet écart-là vient de ce que le système pense à la place, des pensées plus amples et moins coûteuses par articulation, pas d’un réseau devenu meilleur pour ce qu’on lui demande" : ""}. C’est ce qui rend les écarts entre variantes moins nets qu’avant (section 4) : une variante qui ne crée rien n’a pas ces pensées-là.

**Le nombre de besoins est un choix de ma part.** Avec trois besoins par notion, comme pour une notion apprise, ${pct(b3.partPropre, 1)} des pensées viennent des domaines nouveaux en ${P.toursBalayages} tours, au lieu de ${pct(dep.partPropre, 1)}, et ${fr(b3.besoinsPropresFin, 0)} besoins de ce genre vivent à la fin, au lieu de ${fr(dep.besoinsPropresFin, 0)}. Un domaine de deux notions aurait alors six besoins, quand un domaine de la carte, avec ses douze notions, en a ${fr(c0.besoins / P.domaines)} en moyenne : j’ai retenu un besoin par notion.

**Rien ne borne cette part.** Ces domaines s’ajoutent et ne se défont plus : ${fr(c0.besoinsPropres)} besoins de ce genre sont en vie en moyenne sur les ${P.tours} tours, ${fr(c0.besoinsPropresFin)} à la fin. Dans un essai de 300 tours sur un seul monde, hors de ce protocole, ils faisaient 40 besoins à la fin, et 7 % des pensées sur toute la durée. Un système qui tournerait très longtemps penserait de plus en plus à ses propres domaines : c’est une limite (section 7).

**Empêcher ces domaines de se former** ${retirer("sans-domaines")} : on retire alors à la fois les domaines et les besoins qui y naissent.

**Il en faut moins qu’avant.** En moyenne, ${fr(c0.ideesReliees, 0)} idées sont reliées au réseau en même temps, et ${pct(c0.parIdee, 1)} des pensées passent par l’une d’elles au moins. Dans le monde bâti sur la géométrie, il en fallait 83, et une pensée sur trois y passait : la carte fait une part du travail que les idées faisaient.

**Ce que la création ne fait pas ici.** Une idée ne raccourcit que des articulations, et ne décharge que des carrefours. Elle ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle (section 7).

### 5.4 La régulation

${AUTO("REGULATION")}

**Ce que le système règle de lui-même.** Il multiplie la part du tâtonnement par ${fr(c0.multTatonnement)}, la chance de créer par ${fr(c0.multCreation)}, et réduit l’exploration au hasard et la divagation à ${fr(c0.multExploration, 2)} et ${fr(c0.multDivagation, 2)} fois leur réglage de départ : leur part réservée, ou presque. Il retrouve ainsi ce que les mesures de la section 5.1 montrent de l’extérieur.

**Ce que la régulation rapporte.** Retirer les six régulateurs à la fois ${retirer("sans-regulation")}. ${regOui.length ? "Ce qui compte : " + regOui.map((id) => "sans " + nomReg[id] + ", " + E(id) + juste(id)).join(" ; ") + "." : "Aucun ne se distingue seul."} ${regNon.length ? "Ne changent rien de mesurable : " + regNon.map((id) => nomReg[id] + " " + E(id)).join(", ") + "." : ""}

**D’où vient le gain.** Le méta-apprentissage économise l’activité libre qui ne rapportait pas : sans lui, elle coûte ${fr(V("sans-metaapprentissage").libre, 3)} par pas au lieu de ${fr(c0.libre, 3)}. Si l’on ne compte pas l’activité libre dans la dépense, retirer toute la régulation ${mesurable(V("sans-regulation").ecartHors, V("sans-regulation").ecartHorsErr) ? "change encore la dépense de " + ec(V("sans-regulation").ecartHors, V("sans-regulation").ecartHorsErr) : "ne change plus rien de mesurable (" + ecp(V("sans-regulation").ecartHors, V("sans-regulation").ecartHorsErr) + ") : la régulation ne rend pas le réseau meilleur, elle évite de chercher pour rien"}.

**La métacognition ${!M("sans-metacognition") ? "ne se voit plus" : juste("sans-metacognition") ? "compte à peine" : "compte encore"}.** Dans la version précédente, elle valait 2,1 % ; ici, ${M("sans-metacognition") ? val(V("sans-metacognition").ecart, V("sans-metacognition").ecartErr) + juste("sans-metacognition") : "rien de mesurable (" + EP("sans-metacognition") + ")"}. Elle fait toujours cesser la recherche d’une liaison directe entre ${mille(c0.renoncements)} paires de domaines par monde, et les routes construites donnent ${fr(c0.calib, 2)} fois ce que leur projection en attendait. Mais dans un monde où les domaines qu’une pensée réunit sont le plus souvent liés, les recherches qui tournent en rond sont plus rares, et y renoncer rapporte moins.

**La réserve.** S’en priver ${retirer("sans-reserve")}. Sans elle, le système oublie ce qu’il a trouvé et le retrouve sans cesse : sa jauge d’ébullition passe de ${fr(c0.ebullition, 0)} à ${fr(V("sans-reserve").ebullition, 0)}, et son signe « trouvailles » de ${fr(c0.ebTrouvailles, 0)} à ${fr(V("sans-reserve").ebTrouvailles, 0)}. Il n’oublie jamais un lien de base, ni une liaison à l’intérieur d’un domaine.

**Pourquoi plusieurs régulateurs ne se voient pas.** Les raisons tiennent au monde simulé. Rien n’y presse jamais, alors que le dosage du modèle sert surtout à réduire l’exploration quand le temps manque. Une trouvaille n’y vaut que par les articulations qu’elle raccourcit : la curiosité ne peut pas y mener à une question nouvelle, et l’exploration qu’elle oriente est déjà réduite au minimum. La métaplasticité change la vitesse à laquelle une route s’élargit, pas la largeur où elle se stabilise.${M("sans-ponderation") && V("sans-ponderation").ecart > 0 ? "" : " Et la pondération n’a rien à corriger quand la part libre est déjà bien réglée (section 5.5)."}

### 5.5 La jauge d’ébullition

Les cinq signes, dans le modèle complet :

${AUTO("SIGNES")}

La jauge, variante par variante :

${AUTO("EBULLITION")}

**Ce que la jauge lit.** Dans le modèle complet, elle vaut ${fr(c0.ebullition, 0)} en moyenne (${fr(V("sans-ponderation").ebullition, 0)} quand la pondération est coupée : c’est ainsi qu’elle a été calibrée, dans ce monde), et monte jusqu’à ${fr(c0.ebMax, 0)} après les premiers tours. Sans aucune activité libre, elle tombe à ${fr(V("habitudes").ebullition, 0)} : il ne reste que l’étonnement, qui vient du monde. Sans création, ${fr(V("sans-creation").ebullition, 0)}. Sans projection ni chantiers, ${fr(V("sans-projection").ebullition, 0)}. Sans réserve, ${fr(V("sans-reserve").ebullition, 0)} : le système retrouve sans cesse ce qu’il a oublié. Sans aucune régulation, ${fr(V("sans-regulation").ebullition, 0)}.

**Une ébullition plus haute n’est pas une meilleure ébullition.** Les variantes qui dépensent le plus ne sont ni les plus calmes ni les plus agitées. La jauge mesure une quantité d’activité, pas ce qu’elle vaut.

Que se passe-t-il si l’on force le niveau ? Ici la pondération tient la jauge à un niveau visé, à 5 points près. La référence est le système sans pondération, qui trouve son niveau tout seul.

${AUTO("NIVEAUX")}

**Bouillonner davantage coûte.** Forcer la jauge vers le haut coûte ${haut.map((x) => val(x.ecart, x.ecartErr) + " à " + x.niveau).join(" et ")}. La part libre est alors multipliée par ${plage(haut.map((x) => x.temperance), 0)}, les idées naissent en masse (${etendue(haut.map((x) => Math.round(x.creations / 10) * 10), 0)} par monde au lieu de ${mille(sansP.creations)}), mais il n’y en a pas plus qui reçoivent une route (${etendue(haut.map((x) => x.gardees), 0)} contre ${fr(sansP.gardees, 0)}). Bouillonner davantage ne produit pas plus d’idées utiles.

**Se calmer.** ${bas.map((x) => "Visée à " + x.niveau + ", la jauge descend à " + fr(x.ebullition, 0) + ", la part libre est divisée par " + fr(1 / x.temperance, 0) + ", et la dépense " + (mesurable(x.ecart, x.ecartErr) ? (x.ecart > 0 ? "monte de " : "baisse de ") + val(x.ecart, x.ecartErr) : "ne bouge pas de façon mesurable (" + ecp(x.ecart, x.ecartErr) + ")") + ".").join(" ")} ${basMes.length ? "" : "Dans la version précédente, se calmer coûtait de 2 à 3 %. Ici, le système cherche plus qu’il n’en a besoin : dans un monde où ce qui va de soi est déjà relié, un peu de tâtonnement suffit. Cela ne veut pas dire que le tâtonnement est inutile (s’en priver tout à fait coûte " + fr(V("sans-tatonnement").ecart, 0) + " %), mais qu’une petite fraction de ce que le système en fait de lui-même donne à peu près le même résultat. "}La jauge ne descend pas plus bas : l’étonnement et les chantiers ne dépendent pas de la part libre.

**Tenir la jauge serrée à son niveau naturel** (${n50.niveau}, à 5 points près) ${mesurable(n50.ecart, n50.ecartErr) ? (n50.ecart < 0 ? "rapporte un peu : " : "coûte un peu : ") + ec(n50.ecart, n50.ecartErr) : "ne change rien de mesurable (" + ecp(n50.ecart, n50.ecartErr) + ")"}.

À quoi sert alors la pondération ? À rattraper une part libre mal réglée :

${AUTO("GARDEFOU")}

**Elle rattrape un excès.** Avec une part libre réglée dix fois trop haut, la jauge se lit à ${fr(gf("trop").sansEb, 0)} et la dépense monte de ${fr((100 * (gf("trop").sans - gf("juste").sans)) / gf("juste").sans, 0)} %. La pondération ramène la jauge à ${fr(gf("trop").avecEb, 0)}, en divisant la part libre par ${fr(1 / gf("trop").temperance, 0)}, et fait gagner ${val(gf("trop").ecart, gf("trop").ecartErr)}.

**${mesurable(gf("peu").ecart, gf("peu").ecartErr) ? "Elle rattrape aussi un défaut." : "Pour un défaut, l’effet n’est pas mesurable."}** Avec une part libre réglée dix fois trop bas, la jauge se lit à ${fr(gf("peu").sansEb, 0)}. La pondération la remonte à ${fr(gf("peu").avecEb, 0)}, en multipliant la part libre par ${fr(gf("peu").temperance, 0)}, et ${mesurable(gf("peu").ecart, gf("peu").ecartErr) ? "fait gagner " + val(gf("peu").ecart, gf("peu").ecartErr) : "ne change rien de mesurable (" + ecp(gf("peu").ecart, gf("peu").ecartErr) + ")"}.

**Au réglage de départ, ${M("sans-ponderation") && V("sans-ponderation").ecart > 0 ? "elle rapporte peu" : "elle ne change rien de mesurable"}.** Sur les ${P.mondes} mondes et les ${P.tours} tours de la section 5.1, la retirer ${retirer("sans-ponderation")}. Sur les ${P.mondesBalayages} mondes de ce tableau, ${mesurable(gf("juste").ecart, gf("juste").ecartErr) ? "elle " + (gf("juste").ecart < 0 ? "fait gagner " : "coûte ") + val(gf("juste").ecart, gf("juste").ecartErr) : "l’écart n’est pas mesurable (" + ecp(gf("juste").ecart, gf("juste").ecartErr) + ")"}.

Ces lignes reposent sur ${P.mondesBalayages} mondes et ${P.toursBalayages} tours chacune. Les poids et les références de la jauge sont des choix de ma part ; les références ont été recalculées pour ce monde. La page permet de changer les poids, le niveau visé et la tolérance.

### 5.6 Les limites des carrefours

${AUTO("CARREFOURS")}

**Ces limites coûtent ${fr(-V("sans-carrefours").ecart, 0)} %, et changent la forme du réseau.** Sans elles, la dépense baisse de ${val(sansLim.ecart, sansLim.ecartErr)} dans les mondes de ce tableau (${P.toursBalayages} tours), et le trafic se concentre. Dans le premier monde, au cent-cinquantième tour, les notions les plus chargées voient alors passer, par tour : ${chargees(SL, 3)}. Avec les limites : ${chargees(A[0], 3)}${A[0].auDela.length ? "" : ", et aucune ne dépasse sa capacité (" + P.capTraitement + ")"}. ${sortesChargees} ${auDela.length ? "Dans les deux autres mondes regardés, " + auDela.map((x) => (x.idee ? "l’idée « " + x.nom + " »" : "« " + x.nom + " »") + " (" + Math.round(x.charge) + ")").join(" et ") + (auDela.length > 1 ? " restent" : " reste") + " au-delà de sa capacité." : "Dans les deux autres mondes regardés, aucune notion ne dépasse sa capacité."}

**La création compte ${Math.abs(sansCreaLim.ecart - creaSansLim) < 2 ? "à peu près autant avec ou sans ces limites" : sansCreaLim.ecart > creaSansLim ? "davantage sous ces limites" : "moins sous ces limites"}.** Avec elles, se priver de création coûte ${val(sansCreaLim.ecart, sansCreaLim.ecartErr)} ; sans elles, ${fr(creaSansLim)} % (${fr(sansSans.total, 2)} contre ${fr(sansLim.total, 2)} par pas). Dans la version précédente, la création comptait surtout sous ces limites (121 % contre 21 %), parce que tout le trafic passait par quelques carrefours de départ, que les idées déchargeaient. Ici le trafic est réparti dès le départ sur beaucoup de liens.

**Les deux capacités comptent, à peu près autant.** Diviser par deux ce qu’une notion peut traiter coûte ${val(ca("t/2").ecart, ca("t/2").ecartErr)} ; le doubler fait gagner ${val(ca("t*2").ecart, ca("t*2").ecartErr)}. Réduire d’un tiers ce qu’elle peut distribuer coûte ${val(ca("d-").ecart, ca("d-").ecartErr)} : ${fr(ca("d-").pleins, 0)} notions butent alors sur leur limite au lieu de ${fr(ca("ref").pleins, 0)}, à commencer par les notions centrales. L’augmenter de moitié fait gagner ${val(ca("d+").ecart, ca("d+").ecartErr)} : presque plus aucune notion n’est limitée (${fr(ca("d+").pleins, 0)}).

Le niveau de ces limites est un réglage de ma part, comme leur forme. Ce tableau dit ce qu’elles changent, pas où elles se situent dans un cerveau.

### 5.7 Selon le monde : ce qui est construit au départ

Le même système, placé dans neuf mondes bâtis sur la même carte. Ce qui change : ce qui est déjà construit au départ (juste de quoi tout relier, soit ${P.domaines - 1} routes entre domaines ; tous les liens de base, soit ${P.liensBase} ; ou les rapprochements aussi, soit ${P.liensBase + P.rapprochements}), et le nombre d’unités que deux notions liées s’échangent (sans échange, aucune liaison directe n’est possible entre deux domaines, hors les routes de départ). Dans chaque monde, la référence est le modèle complet.

Le premier de ces mondes ne respecte pas la prémisse « ce qui va de soi est relié », et c’est voulu : il sert à mesurer ce qu’elle vaut. Les liens de base qui n’y sont pas construits au départ ne sont pas connus du système. Il doit les trouver, et leurs routes peuvent ensuite se fermer comme les autres.

${AUTO("MONDES")}

**Le modèle complet dépense à peu près la même chose partout**, de ${fr(Math.min(...R.mondes.map((x) => x.total)), 2)} à ${fr(Math.max(...R.mondes.map((x) => x.total)), 2)} par pas. Parti d’un monde où ${P.domaines - 1} routes seulement relient les domaines, il arrive au même point qu’en partant des ${P.liensBase} liens de base (${fr(mArbre[1].total, 2)} contre ${fr(mBase[1].total, 2)}) : il construit ce qui manque, avec plus d’idées (${fr(mArbre[1].gardees, 0)} contre ${fr(mBase[1].gardees, 0)}). Ce sont les systèmes privés d’un mécanisme qui souffrent d’un mauvais départ.

**Moins le monde est relié au départ, plus l’activité libre compte.** S’en priver coûte ${etendue(mTous.map((x) => x.sansLibre), 0)} % quand tout est construit, ${etendue(mBase.map((x) => x.sansLibre), 0)} % avec les liens de base, et multiplie la dépense par ${plage(mArbre.map((x) => 1 + x.sansLibre / 100), 0)} quand le monde n’a que de quoi tout relier : rien ne se construit, et tout le trafic passe par les mêmes routes.

**La création compte quand rien d’autre ne peut relier.** Dans le monde de départ, s’en priver coûte ${val(mBase[1].sansCreation, mBase[1].sansCreationErr)}. Sans aucun échange d’unités, donc sans liaison directe possible, ${val(mBase[0].sansCreation, mBase[0].sansCreationErr)}. Dans un monde peu relié, ${val(mArbre[1].sansCreation, mArbre[1].sansCreationErr)}. Et quand les deux se cumulent, s’en priver ${fois(mArbre[0].sansCreation)} : créer une notion est alors le seul moyen de relier deux domaines autrement que par les routes de départ.

**Les liaisons trouvées suivent les unités échangées** : ${etendue([mArbre[0], mBase[0], mTous[0]].map((x) => x.trouvees), 0)} par monde sans échange (les seules liaisons possibles sont alors celles qui passent par une idée), ${etendue([mArbre[1], mBase[1], mTous[1]].map((x) => x.trouvees), 0)} avec une unité, ${etendue([mArbre[2], mBase[2], mTous[2]].map((x) => x.trouvees), 0)} avec deux.

Ces lignes reposent sur ${P.mondesBalayages} mondes et ${P.toursBalayages} tours chacune. Là où la dépense explose, l’erreur type est large : l’ordre de grandeur est sûr, le chiffre ne l’est pas.

### 5.8 L’architecture : mes autres choix, un par un

La carte et la façon de s’en servir sont des choix de ma part. Ce tableau en change un à la fois. Les pensées n’ont pas tout à fait la même taille d’un monde à l’autre (une pensée qui prend la charnière d’un lien contient ses deux notions) : c’est la dépense par articulation qui se compare.

${AUTO("ARCHITECTURE")}

**Les routes d’un domaine partent d’une notion quelconque.** C’était la version précédente. Le système dépense ${fr(plusArt(quel))} % de plus (${fr(quel.parArticulation, 3)} contre ${fr(dep.parArticulation, 3)} par articulation, sur les mêmes pensées). Il se réorganise : la notion centrale, partie avec trois routes le plus souvent, en garde ${fr(quel.routesRang1)} à la fin, et une notion ordinaire ${fr(quel.routesAutres)}. Mais il ne rattrape pas en ${P.toursBalayages} tours un domaine organisé d’emblée autour de sa notion centrale (${fr(dep.routesRang1)} routes). Se priver d’activité libre y coûte ${fr(quel.sansLibre, 0)} % au lieu de ${fr(dep.sansLibre, 0)} % : il y a plus à construire.

**Les pensées ne passent pas par les notions du lien.** Une articulation entre deux domaines coûte alors ${fr(sch.coutCroisee, 2)} au lieu de ${fr(dep.coutCroisee, 2)} : la pensée réunit deux notions que rien, dans la carte, ne rapproche, et la route de base ne sert que de détour. La création y vaut ${val(sch.sansCreation, sch.sansCreationErr)}, et ${fr(sch.gardees, 0)} idées reçoivent une route au lieu de ${fr(dep.gardees, 0)}.

**Pensées entre domaines liés seulement.** Tout coûte moins cher (${fr(proc.parArticulation, 3)} par articulation), ${fr(proc.gardees, 0)} idées seulement reçoivent une route, et la création ${mesurable(proc.sansCreation, proc.sansCreationErr) ? "ne vaut plus que " + val(proc.sansCreation, proc.sansCreationErr) : "ne vaut plus rien de mesurable (" + ecp(proc.sansCreation, proc.sansCreationErr) + ")"}. Le système trouve en revanche plus de liaisons (${mille(proc.trouvees)} contre ${mille(dep.trouvees)}) : il tâtonne autour des liens de la carte. Sans pensées lointaines, il n’y a presque plus rien à inventer.

**Pensées plus lointaines** (quatre fois sur dix un domaine lié, trois fois sur dix un domaine à deux pas, trois fois sur dix n’importe lequel). Une articulation coûte ${fr(plusArt(loin), 0)} % de plus (${fr(loin.parArticulation, 3)}), ${fr(loin.gardees, 0)} idées reçoivent une route, et la création vaut ${val(loin.sansCreation, loin.sansCreationErr)}. C’est dans ce sens que le monde précédent, où un domaine ajouté sur deux était pris n’importe où, exagérait le rôle de la création.

**Une carte tirée au hasard, de même densité.** Autant de liens de base et de rapprochements, posés entre domaines voisins sur la sphère ou, quatre fois sur dix, entre deux domaines quelconques ; les notions du lien sont tirées au hasard. La dépense par articulation est ${Math.abs(has.parArticulation - dep.parArticulation) < 2 * (has.parArticulationErr + dep.parArticulationErr) ? "la même" : "voisine"} (${fr(has.parArticulation, 3)} ± ${fr(has.parArticulationErr, 3)} contre ${fr(dep.parArticulation, 3)} ± ${fr(dep.parArticulationErr, 3)}). La création vaut ${val(has.sansCreation, has.sansCreationErr)} au lieu de ${val(dep.sansCreation, dep.sansCreationErr)}, l’activité libre ${val(has.sansLibre, has.sansLibreErr)} au lieu de ${val(dep.sansLibre, dep.sansLibreErr)}. Les ordres de grandeur ne tiennent donc pas au détail de mes choix : ce qui compte est qu’il y ait une carte, avec cette densité de liens, pas que « farine » soit liée à « blé » plutôt qu’à autre chose. C’est aussi une limite : la maquette ne peut pas dire si ma carte est juste.

Ces lignes reposent sur ${P.mondesBalayages} mondes et ${P.toursBalayages} tours chacune.

### 5.9 La taille du monde

Les mondes de 3, 5 et 10 familles de la carte écrite, puis deux mondes bâtis sur une carte tirée au hasard, pour aller au-delà de ce que la carte écrite sait nommer.

${AUTO("TAILLE")}

**Le modèle complet dépense à peu près la même chose à toutes les tailles**, de ${fr(Math.min(...ta.map((x) => x.total)), 2)} à ${fr(Math.max(...ta.map((x) => x.total)), 2)} par pas, et garde le même nombre de routes par notion (${fr(moyenne(ta.map((x) => x.routes / x.notions)), 1)}). Le nombre d’idées reliées suit la taille du monde : ${ta.filter((x, i) => !x.hasard || x.notions > P.notions).map((x) => fr(x.ideesReliees, 0)).join(", ")}, soit une idée pour ${plage(ta.map((x) => x.notions / x.ideesReliees), 0)} notions.

**Plus l’univers est vaste, plus l’activité libre compte.** S’en priver coûte ${ecrite.map((x) => val(x.sansLibre, x.sansLibreErr) + " à " + mille(x.notions) + " notions").join(", ")}${hasard.length > 1 ? ", et " + val(hasard[hasard.length - 1].sansLibre, hasard[hasard.length - 1].sansLibreErr) + " à " + mille(hasard[hasard.length - 1].notions) : ""}. La création, elle, vaut ${etendue(ecrite.map((x) => x.sansCreation), 1)} % dans les trois mondes de la carte écrite ; avec une carte au hasard, ${hasard.map((x) => val(x.sansCreation, x.sansCreationErr) + " à " + mille(x.notions) + " notions").join(" et ")}.

**Les limites des carrefours coûtent ${etendue(ta.map((x) => -x.sansCarrefours), 0)} % selon la taille**, davantage dans un monde plus vaste.

Dans la version précédente, la dépense d’un système sans création était multipliée par dix à 1 920 notions. Rien de tel ici : dans un monde cohérent, les détours ne s’allongent pas avec la taille, parce que chaque domaine reste lié à ceux dont il a besoin.

Ces lignes reposent sur ${P.mondesBalayages} mondes par taille, ${Math.min(...ta.map((x) => x.graines))} pour le plus grand.

### 5.10 Ce que coûte une liaison : le prix de la largeur, le forfait, le plafond

Avec la règle « au juste prix ». Le prix de la largeur :

${AUTO("PRIX")}

Le forfait par route :

${AUTO("FORFAIT")}

Le plafond :

${AUTO("PLAFOND")}

**Le prix de la largeur règle la largeur.** De zéro à deux fois le prix de départ, le système garde de ${fr(R.prix[0].largeur / R.prix[0].notions)} à ${fr(R.prix[R.prix.length - 1].largeur / R.prix[R.prix.length - 1].notions)} de largeur par notion, et de ${mille(R.prix[0].routes)} à ${mille(R.prix[R.prix.length - 1].routes)} routes. Les pensées coûtent alors plus cher (de ${fr(R.prix[0].taches, 2)} à ${fr(R.prix[R.prix.length - 1].taches, 2)} par pas), parce que les routes sont plus étroites. Personne ne fixe la taille du réseau : elle découle du prix.

**Le forfait règle le nombre de routes, moins nettement.** De zéro à trois fois le forfait de départ, le système garde de ${mille(R.forfait[0].routes)} à ${mille(R.forfait[R.forfait.length - 1].routes)} routes, et l’entretien passe de ${fr(R.forfait[0].entretien, 2)} à ${fr(R.forfait[R.forfait.length - 1].entretien, 2)} par pas.

**Le plafond est une limite de capacité.** Aux prix de départ, le système garde ${fr(R.plafond[0].largeur / R.plafond[0].notions)} de largeur par notion : un plafond de ${fr(R.plafond[0].plafond, 0)} ne joue pas. ${R.plafond.slice(1).map((x) => "À " + fr(x.plafond, 0) + ", " + (mesurable(x.ecart, x.ecartErr) ? "la dépense " + (x.ecart > 0 ? "monte de " : "baisse de ") + val(x.ecart, x.ecartErr) : "rien ne change de façon mesurable (" + ecp(x.ecart, x.ecartErr) + ")") + ".").join(" ")}

### 5.11 Les cinq règles d’entretien

Aux prix de départ, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».

${AUTO("REGLES")}

**Sous le plafond de départ, que le système n’atteint pas avec la règle « au juste prix ».** Les quatre autres règles laissent le réseau grossir, puis reprennent de la largeur sans regarder ce que chaque route rapporte. L’érosion proportionnelle et la même largeur pour toutes gardent ${mille(rg("proportionnel", 0).routes)} routes au lieu de ${mille(rg("juste", 0).routes)}, et paient l’entretien de toutes : ${ec(rg("proportionnel", 0).ecart, rg("proportionnel", 0).ecartErr)} et ${ec(rg("egal", 0).ecart, rg("egal", 0).ecartErr)}. La priorité à l’usage fait mieux (${ecp(rg("selectif", 0).ecart, rg("selectif", 0).ecartErr)}). L’élagage dur est le moins coûteux des quatre (${ecp(rg("elagage", 0).ecart, rg("elagage", 0).ecartErr)}) : il garde à peu près autant de routes (${mille(rg("elagage", 0).routes)}), plus larges que nécessaire (${fr(rg("elagage", 0).largeur / rg("elagage", 0).notions)} de largeur par notion contre ${fr(rg("juste", 0).largeur / rg("juste", 0).notions)}).

**Sous un plafond serré, le classement change.** À ${fr(R.regles.plafonds[1], 0)} de largeur par notion, la priorité à l’usage ${mesurable(rg("selectif", 1).ecart, rg("selectif", 1).ecartErr) ? "est la moins mauvaise" : "ne se distingue pas de la règle « au juste prix »"} (${ecp(rg("selectif", 1).ecart, rg("selectif", 1).ecartErr)}) : quand il faut choisir, épargner ce qui sert revient à peu près au même que juger chaque route. L’érosion proportionnelle coûte ${val(rg("proportionnel", 1).ecart, rg("proportionnel", 1).ecartErr)}. L’élagage dur devient coûteux (${ecp(rg("elagage", 1).ecart, rg("elagage", 1).ecartErr)}) : il supprime des routes entières dont le système a encore besoin. Il n’en garde que ${mille(rg("elagage", 1).routes)} contre ${mille(rg("juste", 1).routes)}, et l’effort des pensées passe de ${fr(rg("juste", 1).taches, 2)} à ${fr(rg("elagage", 1).taches, 2)} par pas. La même largeur pour toutes est la pire (${ecp(rg("egal", 1).ecart, rg("egal", 1).ecartErr)}) : elle rabote les grandes routes, celles qui portent le trafic, et d’abord celles des notions centrales.

Deux politiques sont donc à écarter : donner la même largeur à toutes les routes, et supprimer d’un coup les moins utilisées quand la place manque. Le tableau de la section 5.1 donne les mêmes règles sur ${P.mondes} mondes et ${P.tours} tours, sous le plafond de départ : ${regles.map((id) => "+" + fr(V(id).ecart, 0) + " %").join(", ")}.

### 5.12 Qui pense : un généraliste ou un spécialiste

Dans tout ce qui précède, celui qui pense est un généraliste : ses besoins naissent dans les ${P.domaines} domaines, autant dans l’un que dans l’autre. C’est le cas d’une intelligence à qui l’on demande de tout. Ici, la même carte est donnée à ${entier(Q.lignes.length)} spécialistes. Le réseau de départ et le trafic sont les mêmes : un spécialiste pense autant, mais pas aux mêmes choses. Chez lui, ${pct(Q.specialisation)} des besoins tiennent à sa spécialité. Et il n’a pas les mêmes notions : en pratiquant, il en acquiert ${entier(Q.parSavoir)} que les autres n’ont pas, son savoir, et chacune fait naître des besoins qu’il est seul à avoir (section 2). Sauf mention contraire, les chiffres qui suivent sont ceux du spécialiste avec son savoir.

${AUTO("PROFILS")}

**Un spécialiste dépense ${fr(-QM.ecartGeneraliste.ecart, 0)} % de moins.** ${ecE(QM.ecartGeneraliste)} par articulation en moyenne, et ${etendue(QL.map((x) => -x.ecartGeneraliste.ecart), 0)} % de moins selon le profil : aucun ne fait exception. Il garde moins de routes (${mille(QM.routes)} contre ${mille(QG.routes)}) et surtout moins de largeur (${mille(QM.largeur)} contre ${mille(QG.largeur)}). L’entretien passe de ${fr(QG.entretien, 2)} à ${fr(QM.entretien, 2)} par pas, l’effort des pensées de ${fr(QG.taches, 2)} à ${fr(QM.taches, 2)}. Les mêmes routes servent à beaucoup de pensées : il en faut moins, et chacune vaut d’être plus large.

**Son réseau se resserre sur sa spécialité.** ${pct(QM.largeurSpecialite)} de la largeur de ses routes s’y trouve, pour deux ou trois domaines sur ${P.domaines}. Une notion de sa spécialité porte ${fr(QM.largeurParNotionSpecialite, 0)} de largeur de routes ; une notion d’ailleurs, ${fr(QM.largeurParNotionAilleurs, 1)}. ${pct(QM.pleinsSpecialite)} des notions de sa spécialité ont atteint ce qu’un carrefour peut distribuer (${P.capDistribution}) : la limite de la règle R10 est celle qui borne un spécialiste.

**Le reste s’étiole, sans se défaire tout à fait.** ${fr(QM.baseSentiers, 0)} liens de base sur ${fr(QM.baseRoutes, 0)} ne sont plus que des sentiers, contre ${fr(QG.baseSentiers, 0)} chez le généraliste. Ils restent ouverts : ce qui va de soi reste relié. Si on les laisse se fermer, la dépense ${mesE(qv(QM, "base-fermable")) ? "baisse de " + valE(qv(QM, "base-fermable")) : "ne change pas de façon mesurable (" + ecpE(qv(QM, "base-fermable")) + ")"}, ${memeOuPas("base-fermable", 0.3) === "pareil" ? "autant que chez le généraliste" : "contre " + fr(Math.abs(qv(QG, "base-fermable").ecart)) + " % chez le généraliste"} : cette prémisse ne coûte pas plus cher à un spécialiste.

Où vont ses pensées, et ce qu’une articulation lui coûte selon l’endroit :

${AUTO("PROFILS_ZONES")}

**${fr(100 * QM.partSpecialite, 0)} % de ses pensées ne sortent pas de sa spécialité.** ${pct(QM.partAlentours)} vont jusqu’à ses alentours, ${pct(QM.partAilleurs)} vont ailleurs : parce que ${pct(1 - Q.specialisation)} de ses besoins naissent n’importe où, et parce qu’une pensée née dans les alentours s’étend souvent au-delà. Une articulation lui coûte ${fr(QM.coutSpecialite, 2)} dans sa spécialité, ${fr(QM.coutAlentours, 2)} dans ses alentours, ${fr(QM.coutAilleurs, 2)} ailleurs ; chez le généraliste, ${fr(QG.coutAilleurs, 2)} partout.

**Dans sa spécialité, presque tout est relié directement.** ${pct(QM.densiteSpecialite)} des paires de notions d’un même domaine y ont une route, contre ${pct(QM.densiteAilleurs)} ailleurs. Chez le généraliste : ${pct(QG.densiteAilleurs)}. Ailleurs, le spécialiste a donc moins de routes que le généraliste : il les a fermées.

Ce que coûterait une question, c’est-à-dire une pensée nouvelle, posée sans que le système apprenne :

${AUTO("PROFILS_QUESTIONS")}

**Une question de sa spécialité lui coûte ${fr(-QM.question.ecart.ecart, 0)} % de moins qu’au généraliste** (${ecpE(QM.question.ecart)}) : ${fr(QM.question.apres, 2)} par articulation contre ${fr(QM.question.generaliste, 2)}. Avant toute expérience, elle coûtait ${fr(QM.question.avant, 2)} à l’un comme à l’autre. Le généraliste a progressé aussi sur ces questions, moins.

**Une question quelconque lui coûte ${deuxFois(QM.quelconque.apres / QM.quelconque.generaliste)}** (${ecpE(QM.quelconque.ecart)}) : ${fr(QM.quelconque.apres, 2)} contre ${fr(QM.quelconque.generaliste, 2)}. Et surtout plus qu’au départ (${fr(QM.quelconque.avant, 2)}). Le spécialiste n’a pas seulement moins appris hors de sa spécialité : il y a défait une part du réseau de départ, parce que ces routes lui coûtaient plus qu’elles ne lui servaient (règle R4). Les liaisons restent connues ; il faut les improviser. Le généraliste, lui, est passé de ${fr(QG.quelconque.avant, 2)} à ${fr(QG.quelconque.apres, 2)}.

C’est le prix de la dépense plus basse : les ${fr(-QM.ecartGeneraliste.ecart, 0)} % économisés ne se voient que tant qu’on lui demande ce dont il a l’habitude.

Ce que sa spécialité lui apprend :

${AUTO("PROFILS_SAVOIR")}

**Il apprend ses ${entier(Q.parSavoir)} notions en ${fr(QM.derniereApprise, 0)} tours.** La première au tour ${fr(QM.premiereApprise, 0)}, la dernière au tour ${fr(QM.derniereApprise, 0)} en moyenne (${etendue(QL.map((x) => x.derniereApprise), 0)} selon le profil). En moyenne, ${pct(QM.pratique)} des notions qu’il réunit dans ses pensées sont de sa spécialité même, alentours non compris : c’est sa pratique, et il lui en faut l’équivalent ${dePratique(Q.apprentissage)} par notion. Chaque notion entre dans son réseau reliée à ses deux appuis, par deux sentiers qui ne se fermeront pas.

**Des besoins naissent, que lui seul a.** À la fin, ${fr(QM.besoinsMetier, 0)} de ses ${fr(QM.besoinsFin, 0)} besoins sont nés d’une notion apprise ; le même spécialiste sans son savoir en a ${fr(QS.besoinsFin, 0)} en tout, un généraliste ${fr(QG.besoinsFin, 0)}. Sur les ${Q.tours} tours, ${pct(QM.partMetier, 1)} de ses pensées en viennent : moins au début, où il n’a encore rien appris, davantage à la fin. Une articulation d’une de ces pensées coûte ${fr(QM.coutMetier, 2)}${QM.coutMetier > 1.03 * QM.coutSpecialite ? ". C’est plus que pour l’ensemble des pensées de sa spécialité (" + fr(QM.coutSpecialite, 2) + "), et plus que ce qu’une pensée de sa spécialité coûte au même spécialiste sans son savoir (" + fr(QS.coutSpecialite, 2) + "). Explication probable, que je n’ai pas isolée : ces pensées sont plus récentes, et leurs routes ont eu moins de temps pour s’élargir." : ", contre " + fr(QM.coutSpecialite, 2) + " pour l’ensemble des pensées de sa spécialité" + (QM.coutMetier < 0.97 * QM.coutSpecialite ? "." : " : à peu près autant.")}

**Les notions apprises sont parmi les mieux reliées de son réseau.** À la fin, une notion apprise garde ${fr(QM.routesMetier)} routes, pour ${fr(QM.largeurMetier, 0)} de largeur ; dans sa spécialité, savoir compris, une notion porte ${fr(QM.largeurParNotionSpecialite, 0)} de largeur en moyenne, et une notion d’ailleurs ${fr(QM.largeurParNotionAilleurs, 1)}. ${pct(QM.routesMetierDedans)} de ses routes vont vers d’autres notions apprises, ${pct(QM.routesMetierSpecialite)} vers les domaines de sa spécialité, ${pct(QM.routesMetierLoin)} plus loin. Ses appuis, nés sentiers (largeur 1), ont ${fr(QM.appuisLargeur)} de largeur en moyenne, pour un maximum de 4 ; ${QM.appuisSentiers < 1 ? "sur " + fr(QM.appuis, 0) + ", moins d’un est resté un sentier" : "sur " + fr(QM.appuis, 0) + ", " + fr(QM.appuisSentiers) + " sont restés des sentiers"}. Les notions ne sont donc ni les mêmes, ni reliées de la même façon, ni avec la même force, d’un spécialiste à l’autre.

Le même spécialiste, sans et avec son savoir (moyenne des ${entier(Q.lignes.length)} profils) :

${AUTO("PROFILS_SANS")}

**Ce que son savoir change à la dépense.** ${savoirChange ? "Avec son savoir, il dépense " + valE(QM.ecartSavoir) + " de " + savoirChange + " par articulation que sans" + (savoirChange === "plus" ? ". Par pas, cela fait " + fr(QM.total - QS.total, 2) + " de plus (ses pensées ont aussi un peu plus d’articulations : " + fr(QM.trajetsParDemande, 2) + " contre " + fr(QS.trajetsParDemande, 2) + ") : " + fr(QM.taches - QS.taches, 2) + " pour l’effort des pensées, " + fr(QM.entretien - QS.entretien, 2) + " pour l’entretien, " + fr(QM.construction - QS.construction + QM.libre - QS.libre, 2) + " pour les chantiers et l’activité libre. L’essentiel vient donc des pensées elles-mêmes, pas de l’entretien de " + entier(Q.parSavoir) + " notions de plus. Explication probable, que je n’ai pas isolée : il a " + fr(QM.besoinsFin, 0) + " besoins à la fin au lieu de " + fr(QS.besoinsFin, 0) + ", pour le même nombre de pensées ; chacun revient donc moins souvent, et les pensées nées d’une notion apprise sont les plus coûteuses de sa spécialité" : "") + ". Par rapport à un généraliste, il dépense " + fr(-QM.ecartGeneraliste.ecart, 0) + " % de moins avec son savoir, " + fr(-QS.ecartGeneraliste.ecart, 0) + " % sans." : "Avec ou sans son savoir, sa dépense par articulation ne diffère pas de façon mesurable (" + ecpE(QM.ecartSavoir) + ") : " + fr(-QM.ecartGeneraliste.ecart, 0) + " % de moins qu’un généraliste dans un cas, " + fr(-QS.ecartGeneraliste.ecart, 0) + " % dans l’autre."} Apprendre lui-même coûte peu : construire les deux sentiers de chaque notion apprise coûte ${fr(QM.apprentissage * Q.tours * QM.tour, 0)} d’effort en tout sur les ${Q.tours} tours, soit ${fr(QM.apprentissage, 4)} par pas.

**Ce qu’il change aux questions.** Une question de sa spécialité lui coûte ${comparer(QM.question.apres, QS.question.apres)} avec et sans son savoir ; une question quelconque, ${comparer(QM.quelconque.apres, QS.quelconque.apres)}. Ces questions ne réunissent que des notions de la carte, pour qu’un généraliste puisse y répondre. Une question qui réunirait ses notions apprises n’a pas de coût pour un autre que lui : il ne peut pas la penser, il lui manque les notions.

Ce que rapporte chaque mécanisme, selon qui pense :

${AUTO("PROFILS_MECANISMES")}

**L’activité libre compte davantage pour un spécialiste** : s’en priver tout à fait lui coûte ${valE(qv(QM, "habitudes"))}, contre ${valE(qv(QG, "habitudes"))} au généraliste. Pourtant le tâtonnement seul rapporte ${memeOuPas("sans-tatonnement", 2) === "pareil" ? "autant aux deux" : "différemment"} (${ecpE(qv(QM, "sans-tatonnement"))} et ${ecpE(qv(QG, "sans-tatonnement"))}). Les formes d’activité libre se remplacent donc mieux chez un spécialiste : quand le tâtonnement manque, les autres rattrapent une part de ce qu’il faisait. Je n’ai pas isolé laquelle.

**La divagation coûte autant à l’un qu’à l’autre** (${ecpE(qv(QM, "sans-divagation"))} sans elle chez les spécialistes, ${ecpE(qv(QG, "sans-divagation"))} chez le généraliste), et l’exploration au hasard ne rapporte rien de mesurable ni à l’un ni à l’autre (${ecpE(qv(QM, "sans-exploration"))} et ${ecpE(qv(QG, "sans-exploration"))}). Les deux résultats qui contredisent le modèle (section 5.1) tiennent donc aussi pour un spécialiste.

**Construire avant le trafic lui rapporte plus** : ${valE(qv(QM, "sans-projection"))} contre ${valE(qv(QG, "sans-projection"))}. Il fait à peu près autant de projections (${mille(QM.projections)} contre ${mille(QG.projections)} en ${Q.tours} tours) et ouvre ${QM.chantiers < QG.chantiers ? "un peu moins" : "autant"} de chantiers (${mille(QM.chantiers)} contre ${mille(QG.chantiers)}) ; chacun sert à plus de pensées. Les routes construites donnent ${fr(QM.calib, 2)} fois ce que leur projection en attendait, ${fr(QG.calib, 2)} fois chez le généraliste : d’un profil à l’autre, ce chiffre va ${etendue(QL.map((x) => x.calib), 2)}, et je n’en tire rien.

**La création de notions rapporte autant** : ${valE(qv(QM, "sans-creation"))} contre ${valE(qv(QG, "sans-creation"))}. Le spécialiste garde autant d’idées reliées (${fr(QM.ideesReliees, 0)} contre ${fr(QG.ideesReliees, 0)}), et ${pct(QM.parIdee, 1)} de ses pensées passent par l’une d’elles (${pct(QG.parIdee, 1)}). Mais ${pct(QM.ideesTerritoire)} seulement de ses idées ne relient que des notions de sa spécialité ou de ses alentours : les autres naissent hors de son territoire, là où les détours sont longs. Dans sa spécialité, presque tout est déjà relié directement, et il n’y a rien à inventer.

Selon le degré de spécialisation (moyenne des ${entier(Q.lignes.length)} profils) :

${AUTO("PROFILS_DEGRES")}

**Plus on se spécialise, moins on dépense, et plus le reste coûte.** ${QD.map((x) => "À " + pct(x.specialisation) + ", " + fr(-x.ecartGeneraliste.ecart, 0) + " % de dépense en moins, et une question quelconque à " + fr(x.quelconque.apres, 2)).join(". ")}. Chez le généraliste : ${fr(QG.quelconque.apres, 2)}.

**Le gain dans la spécialité est acquis tôt.** Une question de la spécialité coûte ${QD.map((x) => fr(x.question.apres, 2) + " à " + pct(x.specialisation)).join(", ")}, contre ${fr(QM.question.generaliste, 2)} pour le généraliste.${QD[QD.length - 1].question.apres > QD[0].question.apres + 0.02 ? " Au plus haut degré, elle coûte de nouveau un peu plus : " + pct(QD[QD.length - 1].pleinsSpecialite) + " des notions de la spécialité y ont atteint leur limite, contre " + pct(QD[0].pleinsSpecialite) + " au plus bas, et les alentours des alentours se sont vidés. Explication probable, que je n’ai pas isolée." : ""}

Ces lignes reposent sur ${Q.mondes} mondes et ${Q.tours} tours par profil et par degré. La liste des profils, la part des besoins qui tiennent à la spécialité et sa répartition entre la spécialité et ses alentours sont des choix de ma part. Le sont aussi les notions de chaque savoir, leurs appuis, le rythme auquel on les apprend et le nombre de besoins que chacune fait naître. Deux choses manquent encore : personne ne perd une notion de la carte (tout le monde garde les ${mille(P.notions)}), et un généraliste n’apprend aucun savoir. La section 7 dit ce que cela laisse de côté.

`;
function moyenne(a) { return a.reduce((x, y) => x + y, 0) / a.length; }

{
  const g = (id) => V(id).ecart, sup = (id, x) => M(id) && g(id) > x;
  tenir(sup("fige", 20), "le réseau figé dépense nettement plus");
  tenir(sup("sans-tatonnement", 5) && g("sans-tatonnement") > g("sans-creation") && g("sans-tatonnement") > g("sans-projection"), "le tâtonnement est ce qui rapporte le plus");
  tenir(sup("habitudes", 5) && g("habitudes") >= g("sans-tatonnement") - 1, "sans activité libre coûte au moins autant que sans tâtonnement");
  tenir(sup("sans-projection", 3), "construire avant le trafic paie");
  tenir(sup("sans-creation", 1) && g("sans-creation") < 30, "la création rapporte, modérément");
  tenir(sup("creation-libre", 1), "créer sans tâtonnement coûte");
  tenir(!(M("sans-divagation") && g("sans-divagation") > 0), "la divagation n’apporte rien de mesurable (elle contredit le modèle)");
  tenir(!(M("sans-exploration") && g("sans-exploration") > 0.5), "l’exploration au hasard n’apporte rien de mesurable (elle contredit le modèle)");
  tenir(M("sans-carrefours") && g("sans-carrefours") < -2, "les limites des carrefours coûtent");
  tenir(sup("sans-regulation", 1), "la régulation rapporte");
  tenir(M("sans-metaapprentissage") && g("sans-metaapprentissage") > 0, "le méta-apprentissage compte");
  tenir(!M("sans-metacognition") || g("sans-metacognition") < 1, "la métacognition ne se voit plus");
  tenir(c0.multExploration < 0.5 && c0.multDivagation < 0.5 && c0.multTatonnement > 1.5 && c0.multCreation > 1.2, "le système réduit exploration et divagation, augmente tâtonnement et création");
  tenir(regles.every((id) => M(id) && g(id) > 0), "les quatre autres règles d’entretien coûtent plus");
  tenir(pe("egales").parArticulation > pe("toiles").parArticulation && pe("toiles").parArticulation > pe("centrees").parArticulation, "des notions centrales rendent la pensée moins coûteuse");
  tenir(pe("toiles").routes < pe("egales").routes, "moins de routes avec des notions centrales");
  tenir(pe("egales").routesRang1 > 4 && pe("egales").partRang1 < 0.3, "dans le monde sans centralité, l’étoile de départ sert encore");
  tenir(Math.max(...formes.map((x) => x.parArticulation)) / Math.min(...formes.map((x) => x.parArticulation)) < 1.25, "des pensées complexes ne coûtent pas plus cher par articulation");
  tenir(pe("paires").coutCroisee >= Math.max(...formes.slice(1).map((x) => x.coutCroisee)), "le monde de paires a les articulations entre domaines les plus chères");
  tenir(pe("paires").ideesATrois < pe("files").ideesATrois && pe("files").ideesATrois < pe("arbres").ideesATrois + 0.05 && pe("arbres").ideesATrois < pe("serrees").ideesATrois, "plus les pensées sont complexes, plus les idées sont des nœuds");
  tenir(c0.gardeesTatonnement > 0.8 * c0.gardees, "presque toutes les idées gardées viennent du tâtonnement");
  tenir(c0.ideesReliees < 60 && c0.parIdee < 0.25, "il faut moins d’idées qu’avant");
  tenir(V("sans-metaapprentissage").libre > c0.libre * 1.3, "le méta-apprentissage économise l’activité libre");
  tenir(V("sans-reserve").ebullition > c0.ebullition && V("sans-reserve").ebTrouvailles > c0.ebTrouvailles, "sans réserve, la jauge monte");
  tenir(haut.every((x) => mesurable(x.ecart, x.ecartErr) && x.ecart > 0), "bouillonner davantage coûte");
  tenir(haut.every((x) => x.creations > 1.3 * sansP.creations && x.gardees < 1.25 * sansP.gardees), "bouillonner donne plus d’idées, pas plus d’idées gardées");
  tenir(bas.every((x) => x.ebullition < sansP.ebullition && x.temperance < 0.5), "se calmer réduit la part libre");
  tenir(mesurable(gf("trop").ecart, gf("trop").ecartErr) && gf("trop").ecart < 0 && gf("trop").temperance < 1 && gf("peu").temperance > 1 && gf("peu").ecart < 0, "la pondération rattrape un excès et un défaut");
  tenir(sansLim.ecart < 0 && SL.chargees[0].charge > 1.3 * A[0].chargees[0].charge, "sans limites, le trafic se concentre");
  tenir(ca("t/2").ecart > 0 && ca("t*2").ecart < 0 && ca("d-").ecart > 0 && ca("d+").ecart < 0, "les deux capacités comptent");
  tenir(Math.abs(ca("t/2").ecart - ca("d-").ecart) < 3, "les deux capacités comptent à peu près autant");
  tenir(Math.max(...R.mondes.map((x) => x.total)) / Math.min(...R.mondes.map((x) => x.total)) < 1.15, "le modèle complet dépense à peu près la même chose dans les neuf mondes");
  tenir(mArbre[1].gardees > mBase[1].gardees, "parti d’un monde peu relié, le système construit plus d’idées");
  tenir(Math.min(...mArbre.map((x) => x.sansLibre)) > 100 && Math.max(...mBase.map((x) => x.sansLibre)) < 60 && Math.max(...mTous.map((x) => x.sansLibre)) <= Math.max(...mBase.map((x) => x.sansLibre)) + 3, "moins le monde est relié, plus l’activité libre compte");
  tenir(mBase[0].sansCreation > mBase[1].sansCreation && mArbre[1].sansCreation > mBase[1].sansCreation && mArbre[0].sansCreation > 100, "la création compte quand rien d’autre ne peut relier");
  tenir(Math.max(...[mArbre[0], mBase[0], mTous[0]].map((x) => x.trouvees)) < Math.min(...[mArbre[1], mBase[1], mTous[1]].map((x) => x.trouvees)) && Math.max(...[mArbre[1], mBase[1], mTous[1]].map((x) => x.trouvees)) < Math.min(...[mArbre[2], mBase[2], mTous[2]].map((x) => x.trouvees)), "les liaisons trouvées suivent les unités échangées");
  tenir(plusArt(quel) > 2 && quel.routesRang1 < dep.routesRang1 && quel.sansLibre > dep.sansLibre, "partir d’une notion quelconque coûte");
  tenir(sch.coutCroisee > dep.coutCroisee && sch.gardees > dep.gardees && sch.sansCreation > dep.sansCreation, "sans charnière : articulations entre domaines plus chères, plus d’idées");
  tenir(proc.parArticulation < dep.parArticulation && proc.gardees < dep.gardees && proc.trouvees > dep.trouvees && proc.sansCreation < dep.sansCreation, "pensées proches : moins cher, moins d’idées, plus de liaisons");
  tenir(plusArt(loin) > 1 && loin.gardees > dep.gardees && loin.sansCreation > dep.sansCreation, "pensées lointaines : plus cher, plus d’idées, création plus utile");
  tenir(Math.abs(plusArt(has)) < 5 && has.sansCreation > 0 && has.sansLibre > 5, "une carte au hasard donne les mêmes ordres de grandeur");
  tenir(Math.max(...ta.map((x) => x.total)) / Math.min(...ta.map((x) => x.total)) < 1.12, "le modèle complet dépense à peu près la même chose à toutes les tailles");
  tenir(ecrite.every((x, i) => !i || x.sansLibre > ecrite[i - 1].sansLibre), "plus l’univers est vaste, plus l’activité libre compte");
  tenir(-ta[ta.length - 1].sansCarrefours > -ta[0].sansCarrefours, "les limites des carrefours coûtent davantage dans un monde plus vaste");
  tenir(Math.max(...ta.map((x) => x.sansCreation)) < 30, "rien n’explose sans création, à aucune taille");
  tenir(R.prix[0].largeur > R.prix[R.prix.length - 1].largeur && R.prix[0].taches < R.prix[R.prix.length - 1].taches, "le prix de la largeur règle la largeur");
  tenir(R.forfait[0].routes > R.forfait[R.forfait.length - 1].routes && R.forfait[0].entretien < R.forfait[R.forfait.length - 1].entretien, "le forfait règle le nombre de routes");
  tenir(R.plafond[0].largeur / R.plafond[0].notions < R.plafond[0].plafond, "le plafond de départ ne joue pas");
  const r0 = (id) => rg(id, 0).ecart, r1 = (id) => rg(id, 1).ecart;
  tenir(r0("elagage") < r0("selectif") && r0("selectif") < r0("proportionnel") && r0("selectif") < r0("egal"), "sous le plafond de départ : élagage < priorité à l’usage < les deux autres");
  tenir(Math.abs(rg("proportionnel", 0).routes - rg("egal", 0).routes) < 150 && rg("proportionnel", 0).routes > 1.3 * rg("juste", 0).routes, "érosion proportionnelle et même largeur gardent beaucoup plus de routes");
  tenir(Math.abs(rg("elagage", 0).routes - rg("juste", 0).routes) < 150 && rg("elagage", 0).largeur > rg("juste", 0).largeur, "l’élagage garde autant de routes, plus larges");
  tenir(r1("selectif") < r1("proportionnel") && r1("proportionnel") < r1("elagage") && r1("elagage") < r1("egal"), "sous un plafond serré : priorité à l’usage < érosion < élagage < même largeur");
  tenir(rg("elagage", 1).routes < 0.85 * rg("juste", 1).routes && rg("elagage", 1).taches > rg("juste", 1).taches, "sous un plafond serré, l’élagage supprime des routes utiles");
  tenir(A.every((x) => x.base.fermees === 0 && x.base.routes === x.base.nb), "aucun lien de base n’est fermé au réglage de départ");
  tenir(FE.base.fermees > 20, "si on le permet, le système ferme des liens de base");
  // qui pense
  tenir(mesE(QM.ecartGeneraliste) && QM.ecartGeneraliste.ecart < -3 && QL.every((x) => x.ecartGeneraliste.ecart < 0), "un spécialiste dépense moins qu’un généraliste, quel que soit le profil");
  tenir(QM.routes < QG.routes && QM.largeur < QG.largeur && QM.entretien < QG.entretien && QM.taches < QG.taches, "un spécialiste garde moins de routes, moins de largeur, et ses pensées coûtent moins");
  tenir(QM.largeurParNotionSpecialite > 2 * QM.largeurParNotionAilleurs && QM.densiteSpecialite > 2 * QM.densiteAilleurs && QM.densiteAilleurs < QG.densiteAilleurs, "le réseau d’un spécialiste se resserre sur sa spécialité, et se vide ailleurs");
  tenir(QM.baseSentiers > QG.baseSentiers + 10, "chez un spécialiste, plus de liens de base ne sont que des sentiers");
  tenir(QM.coutSpecialite < QM.coutAlentours && QM.coutAlentours < QM.coutAilleurs, "une articulation coûte moins dans la spécialité que dans ses alentours, et moins là qu’ailleurs");
  tenir(mesE(QM.question.ecart) && QM.question.ecart.ecart < -5 && QM.question.generaliste < QM.question.avant, "une question de la spécialité coûte moins au spécialiste qu’au généraliste, qui a progressé aussi");
  tenir(mesE(QM.quelconque.ecart) && QM.quelconque.apres > 1.3 * QM.quelconque.generaliste && QM.quelconque.apres > QM.quelconque.avant && QG.quelconque.apres < QG.quelconque.avant, "une question quelconque coûte plus au spécialiste qu’au généraliste, et plus qu’au départ");
  tenir(QD.every((x, i) => !i || (x.ecartGeneraliste.ecart < QD[i - 1].ecartGeneraliste.ecart && x.quelconque.apres > QD[i - 1].quelconque.apres)), "plus on se spécialise, moins on dépense et plus une question quelconque coûte");
  tenir(QD.every((x) => x.question.apres < QM.question.generaliste), "à tout degré, la question de la spécialité coûte moins qu’au généraliste");
  tenir(qv(QM, "habitudes").ecart > qv(QG, "habitudes").ecart + 3 && memeOuPas("sans-tatonnement", 2) === "pareil", "l’activité libre compte davantage pour un spécialiste, le tâtonnement seul autant");
  tenir(qv(QM, "sans-projection").ecart > qv(QG, "sans-projection").ecart + 2, "la projection rapporte plus à un spécialiste");
  tenir(memeOuPas("sans-creation", 2) === "pareil" && Math.abs(QM.ideesReliees - QG.ideesReliees) < 8, "la création rapporte autant aux deux, pour autant d’idées");
  tenir(!(qv(QM, "sans-divagation").ecart > 0.3) && !(qv(QG, "sans-divagation").ecart > 0.3) && Math.abs(qv(QM, "sans-divagation").ecart - qv(QG, "sans-divagation").ecart) < 1 && !mesE(qv(QM, "sans-exploration")) && !mesE(qv(QG, "sans-exploration")), "la divagation coûte autant aux deux, et l’exploration au hasard ne rapporte rien");
  tenir(QM.ideesTerritoire < 0.5, "la plupart des idées d’un spécialiste naissent hors de son territoire");
  tenir(bas.every((x) => Math.abs(x.ecart) < 2), "forcer la jauge vers le calme change peu la dépense");
  tenir(ouNb("deuxPas") + ouNb("sansLien") > 0.6 * ouTotal && ouNb("deuxPas") >= ouNb("sansLien"), "les idées naissent surtout entre deux domaines sans lien direct, d’abord à deux pas");
  // ce que la spécialité apprend, et les domaines nés des créations
  tenir(QM.apprises > Q.parSavoir - 0.5 && QM.derniereApprise < 0.8 * Q.tours, "un spécialiste apprend tout son savoir avant la fin");
  tenir(QM.besoinsMetier > 0.8 * Q.besoinsParNotion * Q.parSavoir && QM.partMetier > 0.02, "les notions apprises gardent leurs besoins, et des pensées en naissent");
  tenir(QM.routesMetier >= 2 && QM.appuisLargeur > 2 && QM.largeurMetier > QM.largeurParNotionAilleurs, "les notions apprises sont bien reliées, et leurs appuis se sont élargis");
  tenir(c0.domainesNes > 0.3 && c0.domainesNes < 30, "des domaines nouveaux se forment, rarement");
  tenir(c0.partPropre > 0.003 && c0.besoinsPropresFin > 1, "des besoins naissent dans les domaines nouveaux, et le système y pense");
  tenir(c0.routesDomaines > 0, "des routes se construisent entre les notions d’un même domaine nouveau");
  tenir(c0.coutPropre < c0.coutMonde, "une pensée née d’un domaine nouveau coûte moins par articulation qu’une pensée du monde");
  tenir(b3.partPropre > 1.5 * dep.partPropre && b0.partPropre === 0, "trois besoins par notion donnent bien plus de pensées nées des domaines nouveaux qu’un seul");
  tenir(savoirChange !== "plus" || QM.taches - QS.taches > 0.6 * (QM.total - QS.total), "le surcoût du savoir vient surtout de l’effort des pensées, pas de l’entretien");
  tenir(savoirChange !== "plus" || (QM.besoinsFin > QS.besoinsFin + 10 && QM.coutMetier > QM.coutSpecialite), "avec son savoir, le spécialiste a plus de besoins, et les pensées nées d’une notion apprise sont les plus coûteuses de sa spécialité");
  if (PB.length) { console.error("Les mesures ne confirment plus " + PB.length + " phrase(s) :\n - " + PB.join("\n - ")); if (!process.argv.includes("--quand-meme")) process.exit(1); }
}
entre("## 1. Ce que la maquette dit, en bref", "## 2. Le monde", bref);
entre("## 5. Résultats\n", "## 6. Ce que la maquette a changé dans le modèle", resultats);
// section 7 : deux phrases qui citent des mesures
const limites = [
  ["- **Une idée naît ", "\n- **Rien ne presse jamais.**",
   `- **Une idée naît d’un détour, pas d’un sens.** Elle apparaît quand une pensée qui revient réunit deux notions sans route directe : ${fr((10 * (ouNb("deuxPas") + ouNb("sansLien"))) / ouTotal, 0)} fois sur dix entre deux domaines que la carte ne lie pas directement (section 5.3). Son nom (${ouExemple(["deuxPas"]).split(" (")[0]}) dit d’où elle vient, pas ce qu’elle signifie. La maquette ne fait jamais naître une idée parce que deux notions se ressemblent, ni pour regrouper des notions proches.`],
  ["- **Les résultats dépendent du monde.**", "\n- **Le monde et les règles ont été ajustés en cours de route**",
   `- **Les résultats dépendent du monde.** Les sections 5.2 et 5.6 à 5.9 le montrent. Le passage d’un monde bâti sur la géométrie à un monde bâti sur la carte a fait passer de 100 % à ${fr(V("sans-creation").ecart, 0)} % ce que rapporte la création de notions, et de 550 % à ${fr(V("habitudes").ecart, 0)} % ce que rapporte l’activité libre.`],
];
for (const [debut, fin, neuf] of limites) entre(debut, fin, neuf);
{ const tout = bref + resultats + limites.map((x) => x[2]).join("\n"); if (/undefined|NaN|\[object|\bnull\b/.test(tout)) throw new Error("une valeur manque dans les lectures : " + tout.match(/.{0,60}(undefined|NaN|\[object|\bnull\b).{0,40}/)[0]); }
fs.writeFileSync(F, s);
console.log("MAQUETTE.md : lectures réécrites d'après les mesures (" + (bref.length + resultats.length) + " caractères)");
