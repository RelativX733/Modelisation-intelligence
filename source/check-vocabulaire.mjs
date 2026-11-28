// Vérifie la carte du monde de la maquette (vocabulaire.js) :
//   - 10 familles de 8 domaines, 12 notions par domaine, aucun nom en double, aucun mot que la page emploie déjà ;
//   - chaque lien relie deux notions qui existent, dans deux domaines différents, et il n'y en a qu'un par paire de domaines ;
//   - à chaque taille de monde, les liens de base suffisent à tout relier.
//   node source/check-vocabulaire.mjs            affiche le bilan
//   node source/check-vocabulaire.mjs --liens    affiche aussi, domaine par domaine, ses liens
//   node source/check-vocabulaire.mjs --profils  affiche chaque profil : sa spécialité et ses alentours
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

export function chargerVocabulaire() { return createRequire(import.meta.url)("./vocabulaire.js"); }

export function validerVocabulaire(V) {
  const err = [];
  const plat = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe");
  if (!V || !Array.isArray(V.familles)) return { err: ["vocabulaire illisible"], bilan: "" };
  if (V.familles.length !== 10) err.push("il faut 10 familles, il y en a " + V.familles.length);
  const reserves = new Set((V.reserves || []).map(plat));
  const vus = new Map(), nomsDomaines = new Map(), domaines = new Map();
  let nb = 0, long = "";
  V.familles.forEach((f, rangF) => {
    if (!f.id || !f.nom) err.push("famille sans nom");
    if (f.domaines.length !== 8) err.push(f.nom + " : il faut 8 domaines, il y en a " + f.domaines.length);
    nomsDomaines.set(plat(f.nom), "la famille " + f.nom);
    for (const d of f.domaines) {
      if (nomsDomaines.has(plat(d.nom))) err.push("deux domaines s’appellent « " + d.nom + " »");
      nomsDomaines.set(plat(d.nom), "le domaine " + d.nom);
      domaines.set(d.nom, { d, f, rangF, base: [], rapp: [] });
      if (d.nom.length > 16) err.push("nom de domaine trop long : " + d.nom);
      if (d.notions.length !== V.parDomaine) err.push(d.nom + " : il faut " + V.parDomaine + " notions, il y en a " + d.notions.length);
      for (const x of d.notions) {
        nb++;
        const k = plat(x);
        if (!x || /[\s×,·—–;:()«»"~]/.test(x)) err.push(d.nom + " : nom de notion mal formé « " + x + " »");
        if (x.length > 13) err.push(d.nom + " : « " + x + " » est trop long (" + x.length + " caractères)");
        if (x.length > long.length) long = x;
        if (vus.has(k)) err.push("« " + x + " » figure dans " + vus.get(k) + " et dans " + d.nom);
        vus.set(k, d.nom);
        if (reserves.has(k)) err.push(d.nom + " : « " + x + " » est un mot que la page emploie pour décrire la maquette");
      }
    }
  });
  for (const [k, ou] of nomsDomaines) if (vus.has(k)) err.push("« " + k + " » est à la fois une notion (" + vus.get(k) + ") et " + ou);

  // ---- les liens ----
  const paires = new Map(), parNotion = new Map(), liens = [];
  for (const [liste, base] of [[V.base || [], true], [V.rapprochements || [], false]]) for (const t of liste) {
    const l = V.lire(t);
    if (!l) { err.push("lien mal écrit : « " + t + " »"); continue; }
    const A = domaines.get(l.da), B = domaines.get(l.db);
    if (!A) { err.push("« " + t + " » : domaine inconnu « " + l.da + " »"); continue; }
    if (!B) { err.push("« " + t + " » : domaine inconnu « " + l.db + " »"); continue; }
    if (A === B) { err.push("« " + t + " » : les deux notions sont du même domaine"); continue; }
    if (!A.d.notions.includes(l.na)) err.push("« " + t + " » : « " + l.na + " » n’est pas une notion du domaine " + l.da);
    if (!B.d.notions.includes(l.nb)) err.push("« " + t + " » : « " + l.nb + " » n’est pas une notion du domaine " + l.db);
    const k = [l.da, l.db].sort().join(" | ");
    if (paires.has(k)) err.push("deux liens entre " + l.da + " et " + l.db + " : « " + paires.get(k) + " » et « " + t + " »");
    paires.set(k, t);
    (base ? A.base : A.rapp).push({ ici: l.na, la: l.nb, dom: l.db }); (base ? B.base : B.rapp).push({ ici: l.nb, la: l.na, dom: l.da });
    for (const x of [l.da + ":" + l.na, l.db + ":" + l.nb]) parNotion.set(x, (parNotion.get(x) || 0) + 1);
    liens.push({ a: l.da, b: l.db, base, rangF: Math.max(A.rangF, B.rangF) });
  }
  // à chaque taille de monde, les liens de base doivent tout relier, et chaque domaine doit en avoir au moins un
  for (const taille of V.tailles || [V.familles.length]) {
    const presents = [...domaines].filter((x) => x[1].rangF < taille).map((x) => x[0]), racine = new Map(presents.map((x) => [x, x]));
    const trouver = (x) => { while (racine.get(x) !== x) { racine.set(x, racine.get(racine.get(x))); x = racine.get(x); } return x; };
    const degre = new Map(presents.map((x) => [x, 0]));
    for (const l of liens) if (l.base && l.rangF < taille) { racine.set(trouver(l.a), trouver(l.b)); degre.set(l.a, degre.get(l.a) + 1); degre.set(l.b, degre.get(l.b) + 1); }
    const blocs = new Map();
    for (const x of presents) { const r = trouver(x); if (!blocs.has(r)) blocs.set(r, []); blocs.get(r).push(x); }
    if (blocs.size > 1) err.push("monde de " + taille + " familles : les liens de base laissent " + blocs.size + " morceaux séparés ; à part : " + [...blocs.values()].sort((a, b) => a.length - b.length).slice(0, -1).map((b) => b.join(", ")).join(" / "));
    const seuls = presents.filter((x) => degre.get(x) < 2);
    if (seuls.length) err.push("monde de " + taille + " familles : moins de deux liens de base pour " + seuls.join(", "));
  }
  // ---- les profils : une spécialité nomme des domaines qui existent ----
  const ids = new Set();
  for (const p of V.profils || []) {
    if (!p.id || !p.nom || !p.un) err.push("profil mal écrit : " + JSON.stringify(p));
    if (ids.has(p.id)) err.push("deux profils portent l’identifiant « " + p.id + " »");
    ids.add(p.id);
    if (!Array.isArray(p.specialite) || p.specialite.length < 1 || p.specialite.length > 4) err.push("profil " + p.nom + " : une spécialité compte d’un à quatre domaines");
    else for (const d of p.specialite) if (!domaines.has(d)) err.push("profil " + p.nom + " : domaine inconnu « " + d + " »");
    if (new Set(p.specialite || []).size !== (p.specialite || []).length) err.push("profil " + p.nom + " : un domaine figure deux fois");
  }
  const charge = [...parNotion].sort((a, b) => b[1] - a[1]);
  if (charge.length && charge[0][1] > 4) err.push("une notion porte plus de quatre liens : " + charge.filter((x) => x[1] > 4).map((x) => x[0] + " (" + x[1] + ")").join(", "));
  const nbBase = liens.filter((l) => l.base).length, degres = [...domaines.values()].map((x) => x.base.length + x.rapp.length);
  return { err, domaines,
    bilan: V.familles.length + " familles · " + V.familles.reduce((a, f) => a + f.domaines.length, 0) + " domaines · " + nb + " notions · " + nbBase + " liens de base · " + (liens.length - nbBase) + " rapprochements · de " + Math.min(...degres) + " à " + Math.max(...degres) + " liens par domaine · nom le plus long : " + long + " (" + long.length + ")" };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const V = chargerVocabulaire(), { err, bilan, domaines } = validerVocabulaire(V);
  console.log(bilan);
  if (process.argv.includes("--liens")) for (const f of V.familles) {
    console.log("\n" + f.nom.toUpperCase());
    for (const d of f.domaines) { const x = domaines.get(d.nom); console.log("  " + d.nom + " — de base : " + (x.base.map((l) => l.ici + " ~ " + l.la + " (" + l.dom + ")").join(" ; ") || "aucun") + (x.rapp.length ? "\n      à découvrir : " + x.rapp.map((l) => l.ici + " ~ " + l.la + " (" + l.dom + ")").join(" ; ") : "")); }
  }
  // les profils : la spécialité de chacun, et ses alentours (les domaines qu'un lien de la carte réunit à la spécialité)
  if (process.argv.includes("--profils")) for (const p of V.profils || []) {
    const dedans = new Set(p.specialite), base = new Set(), rapp = new Set();
    for (const d of p.specialite) { const x = domaines.get(d); if (!x) continue; for (const l of x.base) if (!dedans.has(l.dom)) base.add(l.dom); for (const l of x.rapp) if (!dedans.has(l.dom)) rapp.add(l.dom); }
    for (const d of base) rapp.delete(d);
    console.log("\n" + p.nom + " — sa spécialité : " + p.specialite.join(", ") + "\n   alentours, par un lien de base (" + base.size + ") : " + [...base].join(", ") + "\n   alentours, par un rapprochement (" + rapp.size + ") : " + ([...rapp].join(", ") || "aucun"));
  }
  if (err.length) { console.error("\nCarte invalide :\n - " + err.join("\n - ")); process.exit(1); }
  console.log("carte valide");
}
