// Réécrit dans MODELE.md les passages qui citent les mesures de la maquette (règles R1 à R11), d'après resultats.json
// et les relevés « après 150 tours ».   node source/lectures/lectures-modele.cjs [racine du projet] [dossier des relevés]
// Les relevés viennent de : node source/lectures/releves.cjs
const fs = require("fs"), path = require("path");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const racine = args[0] || path.join(__dirname, "../.."), W = args[1] || path.join(__dirname, "releves");
const R = JSON.parse(fs.readFileSync(path.join(racine, "source/resultats.json"), "utf8"));
const A = [1, 2, 3].map((g) => JSON.parse(fs.readFileSync(path.join(W, "apres-" + g + ".json"), "utf8")));
const FE = JSON.parse(fs.readFileSync(path.join(W, "apres-1-fermable.json"), "utf8"));
// où naissent les idées reliées (idees-ou.cjs)
const OU = JSON.parse(fs.readFileSync(path.join(W, "idees-ou.json"), "utf8"));
const ouNb = (k) => OU.reduce((t, x) => t + (x.compte[k] || 0), 0), ouTotal = OU.reduce((t, x) => t + x.nb, 0);
const F = path.join(racine, "MODELE.md");
let s = fs.readFileSync(F, "utf8");
const un = (a) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(n + " fois au lieu d'une : " + a.slice(0, 80)); return s.indexOf(a); };
const neufs = [];
const entre = (debut, fin, neuf) => { const a = un(debut), b = s.indexOf(fin, a); if (b < 0) throw new Error("fin introuvable : " + fin.slice(0, 80)); neufs.push(neuf); s = s.slice(0, a) + neuf + s.slice(b); };
const rep = (a, b) => { un(a); s = s.replace(a, () => b); };

const fr = (x, n = 1) => x.toFixed(n).replace(".", ",");
const mesurable = (e, err) => Math.abs(e) > 2 * err && Math.abs(e) >= 0.15;
const V = (id) => { const v = R.variantes.find((x) => x.id === id); if (!v) throw new Error("variante absente : " + id); return v; };
const M = (id) => mesurable(V(id).ecart, V(id).ecartErr);
const limite = (id) => M(id) && Math.abs(V(id).ecart) <= 2.5 * V(id).ecartErr;      // mesurable, mais de peu : à dire
const p0 = (id) => fr(Math.abs(V(id).ecart), 0), p1 = (id) => fr(Math.abs(V(id).ecart), 1) + " % de dépense, ± " + fr(V(id).ecartErr, 1);
const plage = (L, n = 0) => { const a = Math.min(...L), b = Math.max(...L); return fr(a, n) === fr(b, n) ? fr(a, n) : fr(a, n) + " à " + fr(b, n); };
const etendue = (L, n = 0) => { const p = plage(L, n); return p.includes(" à ") ? "de " + p : p; };
const entier = (x) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"][Math.round(x)] || String(Math.round(x));
const pct = (x, n = 0) => fr(100 * x, n) + " %";
const c0 = R.variantes[0], P = R.protocole;
const pe = (id) => R.pensees.find((y) => y.id === id), ar = (id) => R.architecture.find((y) => y.id === id), mo = (p, e) => R.mondes.find((y) => y.ponts === p && y.echange === e);
const gf = (id) => R.gardefou.find((y) => y.id === id), ca = (id) => R.carrefours.find((y) => y.id === id), rg = (id, k) => R.regles.lignes.find((l) => l.id === id).cas[k];
const dep = ar("depart"), quel = ar("quelconque"), loin = ar("lointaines");
const plusArt = (x) => (100 * (x.parArticulation - dep.parArticulation)) / dep.parArticulation;
const gainCentral = (100 * (pe("egales").parArticulation - pe("toiles").parArticulation)) / pe("egales").parArticulation;
const haut = R.niveaux.filter((x) => x.niveau != null && x.niveau > 50), bas = R.niveaux.filter((x) => x.niveau != null && x.niveau < 50), sansP = R.niveaux.find((x) => x.id === "sans");
const basMes = bas.filter((x) => mesurable(x.ecart, x.ecartErr));
const fois = (k) => (k < 9.5 ? entier(k) : String(Math.round(k)));
const moitie = (x) => x > 0.44 && x < 0.56;

/* ---- introduction ---- */
if (!s.includes("pas le hasard, et ce qui va de soi reste relié (fonctions **Représentations** et **Connexions**, règles R1 et R4)."))
  rep("Le réseau de départ suit donc le sens des notions, pas le hasard (fonctions **Représentations** et **Connexions**, règle R1).",
      "Le réseau de départ suit donc le sens des notions, pas le hasard, et ce qui va de soi reste relié (fonctions **Représentations** et **Connexions**, règles R1 et R4).");

/* ---- R1 ---- */
entre("*Dans la maquette.* Une pensée réunit de 3 à 16 notions", "\n\nLe monde de la maquette est bâti sur une carte",
  `*Dans la maquette.* Une pensée réunit de 3 à 16 notions (${fr(c0.notionsParDemande)} en moyenne), d’un à quatre domaines, par ${fr(c0.trajetsParDemande)} articulations en moyenne. La plupart de ses notions tiennent à une ou deux autres ; sa notion la plus articulée tient à ${fr(c0.pivotParDemande)} autres en moyenne, et ${pct(c0.partPivot)} des articulations de la pensée passent par elle. D’une pensée à l’autre, la notion la plus centrale de chaque domaine figure dans ${pct(c0.partRang1)} des articulations. Le réseau de départ est organisé autour d’elle : elle part avec onze voies dans son domaine, et en garde ${fr(c0.routesRang1, 0)} à la fin, jusqu’à ${fr(c0.routesMaxRang1, 0)}, quand une notion ordinaire en garde ${fr(c0.routesAutres)}. ${moitie(c0.pleinsRang1) ? "Une notion centrale sur deux a atteint" : pct(c0.pleinsRang1) + " des notions centrales ont atteint"} ce qu’un carrefour peut distribuer (R10). Si l’on organise le réseau de départ autour d’une notion quelconque, le système le réorganise de lui-même autour de la notion centrale, mais dépense ${fr(plusArt(quel), 0)} % de plus.`);
if (!s.includes("c’est une voie dès le départ, et elle le reste (R4)")) rep("la farine et le blé, la molécule et l’atome ; c’est une voie dès le départ.", "la farine et le blé, la molécule et l’atome ; c’est une voie dès le départ, et elle le reste (R4).");
entre("Une articulation coûte ", " Et des pensées complexes ne coûtent pas plus cher par articulation",
  `Une articulation coûte ${fr(c0.coutInterne, 2)} d’effort dans un domaine et ${fr(c0.coutCroisee, 2)} entre deux domaines. À trafic égal, des notions centrales rendent la pensée moins coûteuse : ${fr(gainCentral, 0)} % de moins par articulation que dans un monde où toutes les notions se valent, parce qu’on repasse par les mêmes voies.`);

/* ---- R3 ---- */
{
  const v = V("sans-consolidation");
  entre("Mesurée, la consolidation y ", " La règle attend un monde où ce qui a été appris redevient utile.",
    !M("sans-consolidation") ? `Mesurée, la consolidation y ne change rien de mesurable (${p1("sans-consolidation")}) : les besoins qui disparaissent n’y reviennent pas, et protéger une voie qui ne resservira pas n’apporte rien.`
    : v.ecart < 0 ? `Mesurée, la consolidation y coûte un peu plus qu’elle ne rapporte (${p1("sans-consolidation")}${limite("sans-consolidation") ? " : à la limite de ce que la maquette distingue" : ""}). Explication probable, que la maquette n’isole pas : les besoins qui disparaissent n’y reviennent pas, et protéger une voie qui ne resservira pas retarde seulement sa fermeture.`
    : `Mesurée, la consolidation y rapporte peu (${p1("sans-consolidation")}) : les besoins qui disparaissent n’y reviennent pas.`);
}

/* ---- R4 ---- */
entre("Sous une limite large, elles coûtent ", " Deux politiques sont donc à écarter",
  `Sous une limite large, elles coûtent ${["proportionnel", "selectif", "egal"].map((id) => p0(id) + " %").join(", ")} et ${p0("elagage")} % de dépense en plus. Sous une limite serrée, la priorité à l’usage ${mesurable(rg("selectif", 1).ecart, rg("selectif", 1).ecartErr) ? "est la moins mauvaise (" + fr(rg("selectif", 1).ecart, 0) + " % de plus)" : "ne se distingue pas de façon mesurable de la règle au juste prix"}, mais la même largeur pour toutes coûte ${fr(rg("egal", 1).ecart, 0)} % de plus et l’élagage dur ${fr(rg("elagage", 1).ecart, 0)} %.`);
{
  const v = V("base-fermable"), debut = s.includes("Une exception : ce qui va de soi reste relié.") ? "Une exception : ce qui va de soi reste relié." : "La règle vaut aussi pour ce qui va de soi.";
  // ce que la même règle fait de quelqu'un dont les besoins reviennent aux mêmes domaines : un spécialiste (mesuré dans la partie « profils »)
  let specialiste = "";
  if (R.profils) {
    const Q = R.profils, M = Q.moyennes.find((x) => x.depart), k = M.quelconque.apres / M.quelconque.generaliste;
    if (!(M.ecartGeneraliste.ecart < -2 && M.question.ecart.ecart < -2 && k > 1.3 && M.quelconque.apres > M.quelconque.avant)) throw new Error("profils : la phrase sur le spécialiste est à réécrire");
    // ce que sa spécialité lui apprend : des notions que les autres n'ont pas, mesurées avec et sans elles
    const S = M.sans, E = M.ecartSavoir;
    if (!S || !E) throw new Error("profils : il manque la mesure du spécialiste sans son savoir (node source/experiences.mjs --partie=profils)");
    if (!(M.apprises > Q.parSavoir - 0.5 && M.routesMetier >= 2 && M.largeurMetier > M.largeurParNotionAilleurs && M.partMetier > 0.02)) throw new Error("profils : la phrase sur les notions apprises est à réécrire");
    const prix = !mesurable(E.ecart, E.err) ? `Ce savoir ne change pas sa dépense de façon mesurable (${fr(Math.abs(E.ecart))} % par articulation, ± ${fr(E.err)}).`
      : E.ecart > 0 ? `Ce savoir a un prix : avec lui, il dépense ${fr(E.ecart)} % de plus par articulation (± ${fr(E.err)}) que sans${M.taches - S.taches > 0.6 * (M.total - S.total) ? ", surtout parce que ses pensées lui demandent plus d’effort" : ""}. Sans son savoir, il dépenserait ${fr(-S.ecartGeneraliste.ecart, 0)} % de moins qu’un généraliste.`
      : `Ce savoir lui fait même dépenser ${fr(-E.ecart)} % de moins par articulation (± ${fr(E.err)}) que sans.`;
    const savoir = ` Il n’a pas non plus les mêmes notions (R1) : en pratiquant, il en apprend ${entier(Q.parSavoir)} que les autres n’ont pas, la dernière au tour ${fr(M.derniereApprise, 0)}. Elles deviennent parmi les mieux reliées de son réseau : ${fr(M.routesMetier)} voies et ${fr(M.largeurMetier, 0)} de largeur chacune, quand une notion hors de sa spécialité en porte ${fr(M.largeurParNotionAilleurs)}. Et ${pct(M.partMetier)} de ses pensées naissent d’elles : ce sont des besoins que lui seul a. ${prix}`;
    specialiste = `\n\n*Ce que la règle fait d’un spécialiste.* Appliquée à quelqu’un dont les besoins reviennent sans cesse aux mêmes domaines, la même règle donne un réseau resserré. Dans la maquette, un spécialiste dépense ${fr(-M.ecartGeneraliste.ecart, 0)} % de moins qu’un généraliste pour autant de pensées (± ${fr(M.ecartGeneraliste.err)}), et une pensée nouvelle de sa spécialité lui coûte ${fr(-M.question.ecart.ecart, 0)} % de moins. Mais il a laissé se défaire le reste : une pensée nouvelle quelconque lui coûte ${k >= 2.75 ? "le triple" : k >= 1.8 ? "le double" : fr(100 * (k - 1), 0) + " % de plus"} de ce qu’elle coûte au généraliste, et plus qu’avant toute expérience. La spécialisation n’est pas un mécanisme de plus : c’est ce que donnent l’usage (R2) et l’entretien quand la demande se concentre.${savoir} Mesuré sur ${entier(Q.lignes.length)} profils, dont un boulanger, un professeur et un physicien : voir \`MAQUETTE.md\`, section 5.12.`;
  }
  const cout = !M("base-fermable") ? "Ce choix ne coûte rien de mesurable (" + p1("base-fermable") + ")" : v.ecart < 0 ? "Ce choix coûte " + fr(-v.ecart) + " % de dépense (± " + fr(v.ecartErr) + (Math.abs(v.ecart) <= 2.5 * v.ecartErr ? " : à la limite de ce que la maquette distingue" : "") + ")" : "Ce choix ne coûte rien : il fait même gagner " + fr(v.ecart) + " % de dépense (± " + fr(v.ecartErr) + ")";
  entre(debut, "\n\nUne limite à garder en tête",
    `Une exception : ce qui va de soi reste relié. La voie entre deux notions qui se supposent l’une l’autre peut rétrécir jusqu’à un sentier, pas se fermer : avoir les deux notions, c’est déjà avoir le lien. Dans la maquette, ce sont les ${A[0].base.nb} liens de base de la carte. Après 150 tours, ${etendue(A.map((x) => x.base.sentiers))} d’entre eux ne sont plus que des sentiers, selon le monde, et ${etendue(A.map((x) => x.base.autoroutes))} sont devenus des autoroutes. ${cout}. Si on laisse ces voies se fermer comme les autres, le système en ferme ${FE.base.fermees} sur ${FE.base.nb} dans le monde regardé : une première rédaction de la maquette le permettait, et la chimie s’y retrouvait sans voie vers la physique.${specialiste}`);
}

/* ---- R6 ---- */
{
  const mA = [0, 1, 2].map((e) => mo("arbre", e)), mB = [0, 1, 2].map((e) => mo("base", e));
  const div = V("sans-divagation"), deuxDom = A.reduce((t, x) => t + x.idees.parDomaines[1], 0) / A.reduce((t, x) => t + x.idees.nb, 0);
  const libres = !M("sans-exploration") && M("sans-divagation") && div.ecart < 0 ? "L’exploration au hasard ne change rien de mesurable. La divagation, telle qu’elle est programmée (une marche le long des voies existantes), coûte un peu plus qu’elle ne rapporte : le système, qui règle lui-même ses parts, réduit l’une et l’autre à leur part réservée."
    : !M("sans-exploration") && !M("sans-divagation") ? "L’exploration au hasard ne change rien de mesurable, et la divagation, telle qu’elle est programmée (une marche le long des voies existantes), non plus : le système, qui règle lui-même ses parts, réduit l’une et l’autre à leur part réservée."
    : null;
  if (!libres) throw new Error("exploration et divagation : la phrase est à réécrire (" + V("sans-exploration").ecart + ", " + div.ecart + ")");
  entre("*Ce que dit la maquette.* Les mesures qui suivent valent pour un monde de 960 notions", "Deux réserves pèsent sur ces résultats.",
`*Ce que dit la maquette.* Les mesures qui suivent valent pour un monde de 960 notions bâti sur une carte des liens entre domaines : ce qui va de soi y est relié dès le départ et le reste, les carrefours ont des limites (R10), et une pensée réunit ${fr(c0.notionsParDemande)} notions en moyenne, autour de quelques notions centrales (R1).

- Ce qui rapporte le plus est la recherche guidée par un problème qui revient : sans tâtonnement, la dépense monte de ${p0("sans-tatonnement")} %. Sans aucune activité libre, de ${p0("habitudes")} %.
- La création de notions rapporte ${p0("sans-creation")} %. Elle compte davantage quand la carte aide moins : ${fr(loin.sansCreation, 0)} % quand les pensées réunissent plus souvent des domaines éloignés, ${fr(mB[0].sansCreation, 0)} % quand aucune liaison directe n’est possible entre deux domaines, ${fr(mA[1].sansCreation, 0)} % quand le monde est peu relié au départ, et une dépense multipliée par ${fois(1 + mA[0].sansCreation / 100)} quand ces deux derniers cas se cumulent. Dans la version précédente de la maquette, où le réseau de départ était posé d’après la géométrie et non d’après le sens des notions, s’en priver doublait la dépense : ce chiffre devait beaucoup à un départ incohérent.
- ${libres}
- Le système retrouve de lui-même une part des rapprochements possibles : ${etendue(A.map((x) => x.rapprochements.trouves))} sur ${A[0].rapprochements.nb} en 150 tours, dont ${plage(A.map((x) => x.rapprochements.routes))} deviennent des voies.
- Une idée est un nœud plus qu’un pont. À la fin, une idée reliée a ${fr(c0.traveesParIdee)} voies en moyenne, et ${pct(c0.ideesATrois)} en ont trois ou plus. Cela tient à la complexité des pensées : dans un monde où l’on ne demande que des paires, ${pct(pe("paires").ideesATrois)} seulement des idées ont trois voies ; dans un monde de toiles, ${pct(pe("toiles").ideesATrois)}.
- Aucune idée ne devient un carrefour universel. ${pct(deuxDom)} des idées reliées touchent deux domaines, aucune plus de ${entier(Math.max(...A.map((x) => x.idees.domainesMax)))} ; ${fr(c0.ideesReliees, 0)} idées suffisent pour ${P.domaines} domaines, et ${pct(c0.parIdee)} des pensées passent par l’une d’elles. Les idées utiles naissent surtout là où la carte ne propose pas de lien direct : sur ${ouTotal} idées reliées, ${ouNb("deuxPas")} entre deux domaines qu’un troisième relie, ${ouNb("sansLien")} entre deux domaines sans lien, et ${ouNb("base") + ouNb("rapprochement")} entre deux domaines déjà liés. Le plus souvent, une idée raccourcit un détour.
- Des notions créées forment parfois un domaine nouveau : il s’en forme ${fr(c0.domainesNes)} par monde en ${P.tours} tours, et il en reste ${fr(c0.domainesFin)} à la fin. Des besoins y naissent, que le système est seul à avoir : ${pct(c0.partPropre, 1)} de ses pensées en viennent, à la place de pensées demandées, et à la fin ${fr(c0.routesDomaines)} paires de notions d’un même domaine nouveau sur ${fr(c0.pairesDomaines)} ont une voie (aucune dans la version précédente). ${M("sans-besoins-domaines") ? "Couper ces besoins change la dépense par pas : " + p1("sans-besoins-domaines") + "." : "Couper ces besoins ne change rien de mesurable à la dépense par pas (" + p1("sans-besoins-domaines") + ")."} Une de ces pensées coûte ${fr(c0.coutPropre, 2)} par articulation, contre ${fr(c0.coutMonde, 2)} pour une pensée demandée : deux systèmes ne pensent donc plus tout à fait les mêmes pensées, et leurs écarts se lisent avec cette réserve.
- Moins le monde est relié au départ, plus l’activité libre compte. Quand le réseau de départ n’a que de quoi tout relier, s’en priver multiplie la dépense par ${plage(mA.map((x) => 1 + x.sansLibre / 100))}.

`);
}

/* ---- R8 ---- */
entre("Dans la version actuelle, la réserve vaut ", " Elle garde aussi les notions créées qui n’ont pas encore de voie.",
  M("sans-reserve") ? `Dans la version actuelle, la réserve vaut ${fr(V("sans-reserve").ecart)} % de dépense (± ${fr(V("sans-reserve").ecartErr)}).` : `Dans la version actuelle, la réserve ne change rien de mesurable (${p1("sans-reserve")}).`);

/* ---- R9 ---- */
{
  const noms = { "sans-metaapprentissage": "le réglage appris des parts libres", "sans-metacognition": "la correction des projections, avec l’arrêt des recherches qui tournent en rond", "sans-dosage": "le dosage selon le contexte", "sans-curiosite": "la curiosité", "sans-metaplasticite": "la métaplasticité", "sans-ponderation": "la pondération" };
  const ids = Object.keys(noms), oui = ids.filter((id) => M(id) && V(id).ecart > 0), non = ids.filter((id) => !oui.includes(id));
  const maj = (t) => t[0].toUpperCase() + t.slice(1), liste = (L) => (L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0]);
  entre("cette régulation fait gagner ", "\n\n**R10 — Limites des carrefours.**",
    `cette régulation fait gagner ${p0("sans-regulation")} % de dépense. ${oui.length === 1 ? "Un seul régulateur compte : " + noms[oui[0]] + " (" + p0(oui[0]) + " %)" + (oui[0] === "sans-metaapprentissage" ? ", qui évite de chercher pour rien." : ".") : oui.length ? maj(entier(oui.length)) + " régulateurs comptent : " + liste(oui.map((id) => noms[id] + " (" + fr(V(id).ecart) + " %" + (limite(id) ? ", à la limite du mesurable" : "") + ")")) + "." : "Aucun régulateur ne se distingue seul."} ${non.length ? maj(liste(non.map((id) => noms[id]))) + " ne changent rien de mesurable dans ce monde, où ce qui va de soi est déjà relié, où rien ne presse, et où une trouvaille n’ouvre aucune question." : ""}`);
}

/* ---- R10 ---- */
entre("sont les premières à buter sur la limite de distribution : dans la maquette, ", " Elles ont trois conséquences.", `sont les premières à buter sur la limite de distribution : dans la maquette, ${moitie(c0.pleinsRang1) ? "une sur deux l’atteint" : pct(c0.pleinsRang1) + " l’atteignent"}.`);
{
  const avec = ca("sans-creation").ecart, sans = (100 * (ca("sans-sans").total - ca("sans").total)) / ca("sans").total;
  entre("Dans la maquette, ces limites coûtent ", "\n\n*Règle ajoutée après la maquette.*",
    `Dans la maquette, ces limites coûtent ${fr(-V("sans-carrefours").ecart, 0)} % de dépense. Dans le monde cohérent d’aujourd’hui, la création de notions compte ${Math.abs(avec - sans) < 2 ? "à peu près autant avec ou sans elles" : avec > sans ? "un peu plus sous ces limites (" + fr(avec, 0) + " % contre " + fr(sans, 0) + " %)" : "un peu moins sous ces limites (" + fr(avec, 0) + " % contre " + fr(sans, 0) + " %)"} ; dans la version précédente, où le réseau de départ était peu relié, c’est sous ces limites qu’elle comptait le plus.`);
}

/* ---- R11 ---- */
{
  const k = Math.max(...haut.map((x) => x.creations)) / sansP.creations;
  const kMin = Math.min(...haut.map((x) => x.creations)) / sansP.creations;
  const naissent = fr(kMin) === fr(k) ? fr(k) + " fois plus" : "de " + fr(kMin) + " à " + fr(k) + " fois plus";
  const signe = (e) => (/[1-9]/.test(fr(Math.abs(e))) ? (e >= 0 ? "+" : "−") : "") + fr(Math.abs(e));
  const calmeUn = (x) => "pour un niveau visé de " + x.niveau + ", " + (!mesurable(x.ecart, x.ecartErr) ? "rien de mesurable (" + signe(x.ecart) + " % ± " + fr(x.ecartErr) + ")" : (x.ecart < 0 ? "une économie de " : "un surcoût de ") + fr(Math.abs(x.ecart)) + " % (± " + fr(x.ecartErr) + ")");
  const calme = basMes.length ? `La forcer vers le bas change peu la dépense : ${bas.map(calmeUn).join(" ; ")}.` :`La forcer vers le bas ne coûte rien de mesurable : dans un monde où ce qui va de soi est déjà relié, une part libre ${entier(1 / Math.min(...bas.map((x) => x.temperance)))} fois plus petite donne à peu près le même résultat.`;
  const pond = V("sans-ponderation");
  const juste = M("sans-ponderation") && pond.ecart > 0 ? "rapporte " + fr(pond.ecart) + " % de dépense (± " + fr(pond.ecartErr) + ")" : "ne change rien de mesurable";
  const peu = mesurable(gf("peu").ecart, gf("peu").ecartErr) ? ", et " + fr(-gf("peu").ecart) + " % quand elle est réglée dix fois trop bas." : ". Quand elle est réglée dix fois trop bas, l’effet n’est pas mesurable.";
  entre("Mesuré : forcer la jauge vers le haut coûte ", " Elle ne dit pas lequel est le meilleur.",
    `Mesuré : forcer la jauge vers le haut coûte ${etendue(haut.map((x) => x.ecart))} % de dépense, et bouillonner davantage ne donne pas plus d’idées utiles : il en naît ${naissent}, il n’y en a pas plus qui servent. ${calme} La pondération ${juste} quand la part libre est bien réglée. Elle fait gagner ${fr(-gf("trop").ecart)} % quand la part libre est réglée dix fois trop haut, ce que le réglage appris (R9) ne rattrape pas seul${peu} La jauge distingue bien les régimes : ${fr(V("habitudes").ebullition, 0)} sans aucune activité libre, ${fr(V("sans-creation").ebullition, 0)} sans création, ${fr(V("sans-reserve").ebullition, 0)} quand le système oublie ce qu’il trouve.`);
}

{ const t = neufs.join("\n"); if (/undefined|NaN|\[object/.test(t)) throw new Error("une valeur manque : " + t.match(/.{0,60}(undefined|NaN|\[object).{0,40}/)[0]); }
fs.writeFileSync(F, s);
console.log("MODELE.md : passages chiffrés réécrits d'après les mesures");
