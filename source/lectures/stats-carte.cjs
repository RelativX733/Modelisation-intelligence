// Les chiffres de la carte et du monde cités à la main dans MAQUETTE.md (lexique et section 2), recalculés : nombre de liens,
// unités par notion, paires reliables, domaines qu'une pensée réunit, charnières. À relancer après toute retouche de la carte.
//   node source/lectures/stats-carte.cjs [maquette.js] [vocabulaire.js] [nombre de mondes, 6 par défaut]
const path = require("path");
const MQ = require(path.resolve(process.argv[2] || path.join(__dirname, "../maquette.js"))), V = require(path.resolve(process.argv[3] || path.join(__dirname, "../vocabulaire.js"))), nbMondes = +(process.argv[4] || 6);
const C = V.carte(10), D = C.domaines.length;
const moy = (a) => a.reduce((x, y) => x + y, 0) / a.length, f = (x, n = 1) => x.toFixed(n);

// ---- la carte seule ----
const base = C.relations.filter((r) => r[4]), rapp = C.relations.filter((r) => !r[4]);
const nbBase = new Array(D).fill(0), nbRapp = new Array(D).fill(0);
for (const r of base) { nbBase[r[0]]++; nbBase[r[1]]++; }
for (const r of rapp) { nbRapp[r[0]]++; nbRapp[r[1]]++; }
const fam = (k) => C.domaines[k].famille;
const dedans = base.filter((r) => fam(r[0]) === fam(r[1])).length;
console.log("liens de base : " + base.length + " ; par domaine de " + Math.min(...nbBase) + " à " + Math.max(...nbBase) + ", " + f(moy(nbBase)) + " en moyenne ; " + dedans + " dans une même famille, " + (base.length - dedans) + " entre deux familles");
console.log("rapprochements : " + rapp.length + " ; par domaine de " + Math.min(...nbRapp) + " à " + Math.max(...nbRapp));
const tous = nbBase.map((x, k) => x + nbRapp[k]);
console.log("liens par domaine : de " + Math.min(...tous) + " à " + Math.max(...tous) + " ; les plus liés : " + tous.map((x, k) => [x, C.domaines[k].nom]).sort((a, b) => b[0] - a[0]).slice(0, 4).map((x) => x[1] + " " + x[0]).join(", ") + " ; les moins liés : " + tous.map((x, k) => [x, C.domaines[k].nom]).sort((a, b) => a[0] - b[0]).slice(0, 4).map((x) => x[1] + " " + x[0]).join(", "));
for (const nb of V.tailles) { const c = V.carte(nb); console.log("   " + nb + " familles : " + c.domaines.length * 12 + " notions, " + c.relations.filter((r) => r[4]).length + " liens de base, " + c.relations.filter((r) => !r[4]).length + " rapprochements"); }

// ---- la place sur la sphère ----
{
  const or = Math.PI * (3 - Math.sqrt(5)), pts = [];
  for (let k = 0; k < D; k++) { const y = 1 - (2 * (k + 0.5)) / D, ray = Math.sqrt(1 - y * y), th = or * k; pts.push([Math.cos(th) * ray, y, Math.sin(th) * ray]); }
  const d = (a, b) => Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1], pts[a][2] - pts[b][2]);
  const rang = (a, b) => { const l = []; for (let x = 0; x < D; x++) if (x !== a) l.push(x); l.sort((x, y) => d(a, x) - d(a, y)); return l.indexOf(b) + 1; };
  const proches = base.filter((r) => rang(r[0], r[1]) <= 6 || rang(r[1], r[0]) <= 6).length;
  console.log("sphère : " + proches + " liens de base sur " + base.length + " (" + f((100 * proches) / base.length, 0) + " %) réunissent deux domaines dont l’un est parmi les six plus proches de l’autre");
}

// ---- le monde : unités, paires reliables, besoins, pensées ----
const R = { unites: [], unitesMax: [], pairesParLien: [], reliables: [], besoins: [], unDomaine: [], plusieurs: [], charnieres: [], articulationsCroisees: [] };
const ajoute = { base: 0, rapprochement: 0, deuxPas: 0, sansLien: 0 }, pensees = { liees: 0, deuxPas: 0, sansLien: 0, total: 0 };
const nbDomaines = { 1: 0, 2: 0, 3: 0, 4: 0 };
for (let g = 1; g <= nbMondes; g++) {
  const m = MQ.creerMonde(g, { carte: C }), s = MQ.creerSysteme(m, {}, null, g), n = m.n, P = m.P;
  const u = []; for (let i = 0; i < n; i++) u.push(MQ.unitesDe(s, i).length);
  R.unites.push(moy(u)); R.unitesMax.push(Math.max(...u));
  // paires reliables entre deux domaines différents
  const lies = new Set(); for (const q of m.relations) lies.add(Math.min(q.a, q.b) * D + Math.max(q.a, q.b));
  let possibles = 0, entreLies = 0, total = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = m.dom[i], b = m.dom[j]; if (a === b) continue; total++; if (MQ.possible(m, i, j)) { possibles++; if (lies.has(Math.min(a, b) * D + Math.max(a, b))) entreLies++; } }
  R.reliables.push((100 * possibles) / total); R.pairesParLien.push(entreLies / m.relations.length);
  if (g === 1) console.log("monde 1 : " + possibles + " paires reliables entre domaines différents sur " + total + ", dont " + entreLies + " entre deux domaines liés par la carte (" + m.relations.length + " liens)");
  // les besoins
  const sorte = (a, b) => { const q = m.apparentes[a].find((x) => x.d === b); return q ? (q.w > 1 ? "base" : "rapprochement") : m.deuxPas[a].includes(b) ? "deuxPas" : "sansLien"; };
  const multi = m.taches.filter((q) => q.domaines.length > 1);
  R.besoins.push(m.taches.length); R.unDomaine.push(m.taches.length - multi.length); R.plusieurs.push(multi.length);
  for (const q of m.taches) nbDomaines[Math.min(4, q.domaines.length)]++;
  const charn = new Set(); for (const q of m.relations) charn.add(Math.min(q.i, q.j) * n + Math.max(q.i, q.j));
  let croisees = 0, ch = 0;
  for (const q of multi) {
    let pire = "liees";
    for (let x = 1; x < q.domaines.length; x++) { const k = sorte(q.domaines[x - 1], q.domaines[x]); ajoute[k]++; if (k === "sansLien") pire = "sansLien"; else if (k === "deuxPas" && pire !== "sansLien") pire = "deuxPas"; }
    pensees[pire]++; pensees.total++;
  }
  for (const q of m.taches) for (const l of q.liens) if (m.dom[l[0]] !== m.dom[l[1]]) { croisees++; if (charn.has(Math.min(l[0], l[1]) * n + Math.max(l[0], l[1]))) ch++; }
  R.charnieres.push((100 * ch) / croisees); R.articulationsCroisees.push(croisees);
}
const tot = ajoute.base + ajoute.rapprochement + ajoute.deuxPas + ajoute.sansLien;
console.log("unités par notion : " + f(moy(R.unites), 2) + " en moyenne, " + Math.max(...R.unitesMax) + " au plus");
console.log("paires de notions reliables par lien de la carte : " + f(moy(R.pairesParLien), 1) + " ; paires reliables entre domaines différents : " + f(moy(R.reliables), 2) + " %");
console.log("besoins : " + f(moy(R.besoins), 0) + " (" + f(moy(R.unDomaine), 0) + " dans un seul domaine, " + f(moy(R.plusieurs), 0) + " entre plusieurs) ; par nombre de domaines : " + JSON.stringify(nbDomaines));
console.log("domaine ajouté : lien de base " + f((100 * ajoute.base) / tot, 1) + " %, rapprochement " + f((100 * ajoute.rapprochement) / tot, 1) + " %, à deux pas " + f((100 * ajoute.deuxPas) / tot, 1) + " %, sans lien " + f((100 * ajoute.sansLien) / tot, 1) + " %  (" + tot + " ajouts, " + nbMondes + " mondes)");
console.log(JSON.stringify({ liensBase: base.length, memeFamille: dedans, entreFamilles: base.length - dedans, baseMin: Math.min(...nbBase), baseMax: Math.max(...nbBase), baseMoy: moy(nbBase), rappMin: Math.min(...nbRapp), rappMax: Math.max(...nbRapp), liensMin: Math.min(...tous), liensMax: Math.max(...tous), unites: moy(R.unites), unitesMax: Math.max(...R.unitesMax), pairesParLien: moy(R.pairesParLien), reliables: moy(R.reliables), unDomaine: moy(R.unDomaine), ajoute, pensees, charnieres: moy(R.charnieres) }));
console.log("pensées à plusieurs domaines : seulement des domaines liés " + f((100 * pensees.liees) / pensees.total, 0) + " %, un à deux pas " + f((100 * pensees.deuxPas) / pensees.total, 0) + " %, un sans lien " + f((100 * pensees.sansLien) / pensees.total, 0) + " %");
console.log("charnières : " + f(moy(R.charnieres), 0) + " % des articulations entre deux domaines réunissent les deux notions d’un lien de la carte");
