// Petit serveur local pour prévisualiser la page : node source/serve.mjs  →  http://localhost:8765
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, normalize, extname } from "node:path";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".css": "text/css; charset=utf-8", ".md": "text/plain; charset=utf-8" };
const port = Number(process.env.PORT || 8765);
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") p = "/intelligence-exploratoire-v2.html";
  const f = normalize(join(racine, p));
  if (!f.startsWith(racine)) { res.writeHead(403).end(); return; }
  try { const data = await readFile(f); res.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream", "cache-control": "no-store" }).end(data); }
  catch { res.writeHead(404).end("introuvable"); }
}).listen(port, "127.0.0.1", () => console.log("http://localhost:" + port));
