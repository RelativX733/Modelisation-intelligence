// Validation du modèle : références, champs obligatoires, cohérence des étapes.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ici = dirname(fileURLToPath(import.meta.url));
export function chargerModele() {
  const code = readFileSync(join(ici, "modele.js"), "utf8");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(code + "\n;globalThis.__M = MODELE;", ctx, { filename: "modele.js" });
  return JSON.parse(JSON.stringify(ctx.__M));
}

export function valider(M) {
  const err = [];
  const ok = (c, m) => { if (!c) err.push(m); };
  const F = new Map(M.fonctions.map((f) => [f.id, f]));
  ok(F.size === M.fonctions.length, "identifiants de fonctions en double");
  const strates = new Set(M.strates.map((s) => s.id));
  for (const f of M.fonctions) {
    ok(strates.has(f.strate), `strate inconnue : ${f.id}`);
    ok(M.natures[f.nature], `nature inconnue : ${f.id}`);
    ok(M.statuts[f.statut], `statut inconnu : ${f.id}`);
    ok(typeof f.nom === "string" && f.nom.length > 2, `nom manquant : ${f.id}`);
    for (const k of ["bref", "role", "exemple"]) ok(typeof f[k] === "string" && f[k].length > 8, `champ ${k} manquant : ${f.id}`);
    ok(f.ia && f.ia.court && f.ia.texte, `équivalent IA manquant : ${f.id}`);
    ok(Array.isArray(f.pos) && f.pos.length === 3, `position : ${f.id}`);
    const y = M.strates.find((s) => s.id === f.strate).y;
    ok(f.pos[1] === y, `hauteur incohérente avec la strate : ${f.id}`);
    if (f.voir) ok(["routes", "arbre"].includes(f.voir.scene), `renvoi : ${f.id}`);
  }
  const L = new Map();
  const B = new Map(M.boucles.map((b) => [b.id, b]));
  for (const l of M.liens) {
    ok(F.has(l.de) && F.has(l.vers), `lien vers une fonction inconnue : ${l.id}`);
    ok(!L.has(l.id), `lien en double : ${l.id}`);
    L.set(l.id, l);
    ok(M.types[l.type], `type inconnu : ${l.id}`);
    ok(M.tempos[l.tempo], `tempo inconnu : ${l.id}`);
    ok(l.boucles.length > 0 && l.boucles.every((b) => B.has(b)), `boucle inconnue : ${l.id}`);
    ok(l.texte && l.texte.length > 20, `explication manquante : ${l.id}`);
  }
  for (const b of M.boucles) {
    for (const id of b.chemin) {
      ok(L.has(id), `boucle ${b.id} : lien inconnu ${id}`);
      if (L.has(id)) ok(L.get(id).boucles.includes(b.id), `boucle ${b.id} : le lien ${id} ne la déclare pas`);
    }
    for (const l of M.liens) if (l.boucles.includes(b.id)) ok(b.chemin.includes(l.id), `boucle ${b.id} : lien ${l.id} absent du chemin`);
  }
  for (const f of M.fonctions) {
    const deg = M.liens.filter((l) => l.de === f.id || l.vers === f.id).length;
    ok(deg > 0, `fonction isolée : ${f.id}`);
  }
  // Routes
  const R = M.routes, V = new Map(R.villes.map((v) => [v.id, v]));
  const n = R.etapes.length;
  for (const v of R.voies) {
    ok(V.has(v.a) && V.has(v.b), `voie : ville inconnue ${v.id}`);
    ok(v.l.length === n, `voie ${v.id} : ${v.l.length} largeurs pour ${n} étapes`);
  }
  const voie = (a, b) => R.voies.find((v) => (v.a === a && v.b === b) || (v.a === b && v.b === a));
  R.etapes.forEach((e, i) => {
    for (const f of e.fonctions) ok(F.has(f), `routes étape ${i} : fonction inconnue ${f}`);
    for (const chemin of e.trafic) for (let k = 0; k < chemin.length - 1; k++) {
      const v = voie(chemin[k], chemin[k + 1]);
      ok(v, `routes étape ${i} : pas de voie ${chemin[k]}–${chemin[k + 1]}`);
      if (v) ok(v.l[i] !== 0, `routes étape ${i} : voie absente ${v.id}`);
      for (const id of [chemin[k], chemin[k + 1]]) ok(V.has(id) && (V.get(id).de || 0) <= i, `routes étape ${i} : ville absente ${id}`);
    }
  });
  const cout = R.etapes.map((_, i) => R.voies.reduce((s, v) => s + (v.l[i] === "e" ? 0.3 : v.l[i]), 0));
  ok(cout[5] > R.budget, `routes : le coût de l’étape 5 (${cout[5].toFixed(1)}) devrait dépasser le budget`);
  ok(cout[6] <= R.budget && cout[7] <= R.budget, `routes : étapes 6 et 7 sous le budget attendu (${cout[6].toFixed(1)}, ${cout[7].toFixed(1)})`);
  ok(cout.slice(0, 5).every((c) => c <= R.budget), "routes : étapes 0 à 4 sous le budget attendu");
  // Arbre
  const A = M.arbre, N = new Map(A.noeuds.map((x) => [x.id, x])), na = A.etapes.length;
  for (const s of A.segments) {
    ok(N.has(s.a) && N.has(s.b), `segment : nœud inconnu ${s.id}`);
    ok(s.k.length === na && s.m.length === na, `segment ${s.id} : ${s.k.length}/${s.m.length} valeurs pour ${na} étapes`);
    ok(A.destins[s.destin], `segment ${s.id} : destin inconnu`);
    const de = s.k.findIndex((x) => x > 0);
    if (N.has(s.a)) ok(de >= N.get(s.a).de, `segment ${s.id} : apparaît avant son point de départ`);
  }
  for (const x of A.noeuds) if (x.branche) ok(A.branches[x.branche], `nœud ${x.id} : branche inconnue`);
  for (const [id, b] of Object.entries(A.branches)) ok(b.scores.length === A.criteres.length && A.destins[b.destin], `branche ${id}`);
  A.etapes.forEach((e, i) => e.fonctions.forEach((f) => ok(F.has(f), `arbre étape ${i} : fonction inconnue ${f}`)));
  // Parcours
  M.parcours.forEach((p, i) => {
    ok(["systeme", "routes", "arbre", "maquette"].includes(p.scene), `parcours ${i} : scène`);
    if (p.scene === "routes") ok(p.etape < n, `parcours ${i} : étape`);
    if (p.scene === "arbre") ok(p.etape < na, `parcours ${i} : étape`);
    if (p.boucle) ok(B.has(p.boucle), `parcours ${i} : boucle`);
  });
  return { err, cout };
}

if (process.argv[1] && process.argv[1].endsWith("check-modele.mjs")) {
  const M = chargerModele();
  const { err, cout } = valider(M);
  console.log(`${M.fonctions.length} fonctions · ${M.liens.length} liens · ${M.boucles.length} boucles`);
  console.log("coût d’entretien par étape :", cout.map((c) => c.toFixed(1)).join("  "), "· budget", M.routes.budget);
  const deg = M.fonctions.map((f) => [f.id, M.liens.filter((l) => l.de === f.id || l.vers === f.id).length]).sort((a, b) => b[1] - a[1]);
  console.log("degrés :", deg.map((d) => d.join(":")).join(" "));
  if (err.length) { console.error("ERREURS\n - " + err.join("\n - ")); process.exit(1); }
  console.log("modèle valide");
}
