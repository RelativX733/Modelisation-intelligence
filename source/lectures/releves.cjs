// Refait les relevés dont se servent les lectures chiffrées des documents : l'état du système après 150 tours,
// dans trois mondes au réglage de départ, plus le premier monde sans limite aux carrefours et avec des liens de base
// qui peuvent se fermer ; et l'endroit où naissent les idées reliées. Quelques minutes, six processus.
//   node source/lectures/releves.cjs
const { spawn } = require("child_process"), path = require("path"), fs = require("fs");
const racine = path.join(__dirname, "../.."), dossier = path.join(__dirname, "releves");
fs.mkdirSync(dossier, { recursive: true });
const apres = path.join(__dirname, "apres-json.cjs"), ou = path.join(__dirname, "idees-ou.cjs");
const taches = [
  [apres, racine, "1", path.join(dossier, "apres-1.json")],
  [apres, racine, "2", path.join(dossier, "apres-2.json")],
  [apres, racine, "3", path.join(dossier, "apres-3.json")],
  [apres, racine, "1", path.join(dossier, "apres-1-sans-limites.json"), JSON.stringify({ carrefours: false })],
  [apres, racine, "1", path.join(dossier, "apres-1-fermable.json"), JSON.stringify({ baseOuverte: false })],
  [ou, racine, path.join(dossier, "idees-ou.json")],
];
const lancer = (a) => new Promise((ok, non) => {
  const p = spawn(process.execPath, a, { stdio: ["ignore", "inherit", "inherit"] });
  p.on("exit", (code) => (code === 0 ? ok() : non(new Error(path.basename(a[0]) + " s'est arrêté avec le code " + code))));
});
Promise.all(taches.map(lancer)).then(() => console.log("relevés refaits dans " + dossier), (e) => { console.error(e.message); process.exit(1); });
