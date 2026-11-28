// Ce que le système a fait de la carte après 150 tours : un fichier JSON par monde, pour les lectures du document.
//   node apres-json.cjs <racine> <graine> <sortie.json> [options système JSON]
const path = require("path"), fs = require("fs");
const racine = process.argv[2], graine = +process.argv[3], sortie = process.argv[4], o = process.argv[5] ? JSON.parse(process.argv[5]) : {};
const M = require(path.join(racine, "source/maquette.js")), V = require(path.join(racine, "source/vocabulaire.js"));
const C = V.carte(10), m = M.creerMonde(graine, { carte: C }), s = M.creerSysteme(m, o, null, graine);
const court = (i) => C.domaines[m.dom[i]].notions[m.rang[i] - 1];
const racineDe = (x, c) => (x < m.n ? x : s.cree.get(x) ? racineDe(c ? s.cree.get(x).j : s.cree.get(x).i, c) : -1);
const nom = (i) => { if (i < m.n) return court(i); const f = s.cree.get(i), a = racineDe(f.i, 0), b = racineDe(f.j, 1); return (a >= 0 ? court(a) : "…") + " × " + (b >= 0 ? court(b) : "…"); };
for (let t = 0; t < 150 * m.tour; t++) M.pas(s, M.evenement(m));
const moy = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const idees = [];
for (const z of s.reliees) { const d = new Set(); let v = 0; for (const e of s.adj[z]) if (s.w[e] >= 1) { v++; const y = s.la[e] === z ? s.lb[e] : s.la[e]; if (y < s.n) d.add(m.dom[y]); } if (v) idees.push({ nom: nom(z), routes: v, domaines: d.size, charge: M.chargeDe(s, z) }); }
const ch = [];
for (let i = 0; i < s.nbNoeuds; i++) if (i < m.n || s.cree.has(i)) ch.push({ nom: nom(i), idee: i >= m.n, domaine: i < m.n ? C.domaines[m.dom[i]].nom : "", charge: M.chargeDe(s, i), centrale: i < m.n && m.rang[i] === 1, base: i < m.n && m.relations.some((q) => q.base && (q.i === i || q.j === i)) });
ch.sort((a, b) => b.charge - a.charge);
const rapp = m.relations.filter((q) => !q.base).map((q) => { const e = M.connue(s, q.i, q.j); return { nom: court(q.i) + "–" + court(q.j), etat: e === undefined ? 0 : s.w[e] >= 1 ? 2 : 1 }; });
const base = m.relations.filter((q) => q.base).map((q) => { const e = M.connue(s, q.i, q.j); return { nom: court(q.i) + "–" + court(q.j), w: e === undefined ? -1 : s.w[e] }; });
const b = M.bilan(s);
fs.writeFileSync(sortie, JSON.stringify({ graine, o, total: b.total, capTraitement: s.o.capTraitement,
  idees: { nb: idees.length, domaines: moy(idees.map((x) => x.domaines)), domainesMax: Math.max(0, ...idees.map((x) => x.domaines)), parDomaines: [1, 2, 3, 4, 5].map((k) => idees.filter((x) => x.domaines === k).length), routes: moy(idees.map((x) => x.routes)), routesMax: Math.max(0, ...idees.map((x) => x.routes)), charge: moy(idees.map((x) => x.charge)), chargeMax: Math.max(0, ...idees.map((x) => x.charge)), exemples: idees.slice().sort((x, y) => y.charge - x.charge).slice(0, 6).map((x) => x.nom) },
  chargees: ch.slice(0, 10), auDela: ch.filter((x) => x.charge > s.o.capTraitement).map((x) => ({ nom: x.nom, idee: x.idee, charge: x.charge })),
  rapprochements: { nb: rapp.length, trouves: rapp.filter((x) => x.etat > 0).length, routes: rapp.filter((x) => x.etat === 2).length, exemples: rapp.filter((x) => x.etat === 2).map((x) => x.nom) },
  base: { nb: base.length, routes: base.filter((x) => x.w >= 0.5).length, sentiers: base.filter((x) => x.w >= 0.5 && x.w <= 1.05).length, autoroutes: base.filter((x) => x.w >= 3.5).length, fermees: base.filter((x) => x.w >= 0 && x.w < 0.5).length, largeur: moy(base.filter((x) => x.w >= 0).map((x) => x.w)) } }, null, 1));
console.log("écrit", sortie);
