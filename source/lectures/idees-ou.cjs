// Où naissent les idées qui ont reçu une route : entre des domaines liés par la carte, à deux pas, ou sans lien ?
//   node idees-ou.cjs <racine> <sortie.json> [graines, par défaut 1,2,3]
const path = require("path"), fs = require("fs");
const racine = process.argv[2], sortie = process.argv[3], graines = (process.argv[4] || "1,2,3").split(",").map(Number);
const M = require(path.join(racine, "source/maquette.js")), V = require(path.join(racine, "source/vocabulaire.js"));
const C = V.carte(10);
const res = [];
for (const graine of graines) {
  const m = M.creerMonde(graine, { carte: C }), s = M.creerSysteme(m, {}, null, graine);
  const court = (i) => C.domaines[m.dom[i]].notions[m.rang[i] - 1];
  const racineDe = (x, c) => (x < m.n ? x : s.cree.get(x) ? racineDe(c ? s.cree.get(x).j : s.cree.get(x).i, c) : -1);
  // le nom d'une notion créée : une des deux notions rapprochées, et le domaine de l'autre (le moteur dit lesquelles)
  const nomIdee = (f) => (f.tete < 0 ? "idée" : V.nomIdee(court(f.tete), C.domaines[m.dom[f.face]].nom) + (f.doublon ? " (" + court(f.face) + ")" : ""));
  // les liens de la carte, domaine à domaine
  const cle = (a, b) => (a < b ? a + "-" + b : b + "-" + a);
  const base = new Set(), rapp = new Set(), vois = new Map();
  for (const q of m.relations) {
    const a = m.dom[q.i], b = m.dom[q.j];
    (q.base ? base : rapp).add(cle(a, b));
    if (q.base) { if (!vois.has(a)) vois.set(a, new Set()); if (!vois.has(b)) vois.set(b, new Set()); vois.get(a).add(b); vois.get(b).add(a); }
  }
  const sorte = (a, b) => {
    if (a === b) return "meme";
    if (base.has(cle(a, b))) return "base";
    if (rapp.has(cle(a, b))) return "rapprochement";
    const va = vois.get(a) || new Set(); for (const x of va) if ((vois.get(x) || new Set()).has(b)) return "deuxPas";
    return "sansLien";
  };
  for (let t = 0; t < 150 * m.tour; t++) M.pas(s, M.evenement(m));
  const idees = [];
  for (const z of s.reliees) {
    let v = 0; for (const e of s.adj[z]) if (s.w[e] >= 1) v++;
    if (!v) continue;
    const f = s.cree.get(z), a = racineDe(f.i, 0), b = racineDe(f.j, 1);
    if (a < 0 || b < 0) { idees.push({ nom: "?", sorte: "inconnue", charge: M.chargeDe(s, z), routes: v }); continue; }
    idees.push({ nom: nomIdee(f), de: [court(a), court(b)], da: C.domaines[m.dom[a]].nom, db: C.domaines[m.dom[b]].nom, sorte: sorte(m.dom[a], m.dom[b]), charge: M.chargeDe(s, z), routes: v });
  }
  idees.sort((x, y) => y.charge - x.charge);
  const compte = {}; for (const x of idees) compte[x.sorte] = (compte[x.sorte] || 0) + 1;
  const chargeTot = idees.reduce((t, x) => t + x.charge, 0), parCharge = {}; for (const x of idees) parCharge[x.sorte] = (parCharge[x.sorte] || 0) + x.charge;
  // la même question pour les pensées : entre quels domaines une pensée à plusieurs domaines articule-t-elle ? (pas mesuré ici)
  res.push({ graine, nb: idees.length, compte, chargeTot, parCharge, premieres: idees.slice(0, 12) });
  console.log("monde", graine, ":", idees.length, "idées reliées", JSON.stringify(compte));
}
fs.writeFileSync(sortie, JSON.stringify(res, null, 1));
console.log("écrit", sortie);
