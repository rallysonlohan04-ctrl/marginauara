/* MARGINAUARA — servidor (sem dependências). Serve o site e a API de checkout.
   Uso:  MP_ACCESS_TOKEN=... SITE_URL=https://seu-dominio.com node server.js   (Node 18+) */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { createOrder, handleWebhook } = require("./server/checkout");
const ROOT = __dirname, PORT = process.env.PORT || 8787;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain" };
const PRIVATE = /^\/(server|node_modules|\.|server\.js|package)/;

const readBody = req => new Promise((ok, no) => { let d = ""; req.on("data", c => { d += c; if (d.length > 20000) { no(new Error("big")); req.destroy(); } }); req.on("end", () => ok(d)); });
const send = (res, status, obj) => { res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === "POST" && url.pathname === "/api/checkout") {
      let body; try { body = JSON.parse(await readBody(req)); } catch { return send(res, 400, { error: "bad_json", message: "Pedido inválido." }); }
      const origin = `${req.headers["x-forwarded-proto"] || "http"}://${req.headers.host}`;
      const r = await createOrder(body, process.env, origin); return send(res, r.status, r.body);
    }
    if (req.method === "POST" && url.pathname === "/api/webhook") {
      let body = {}; try { body = JSON.parse(await readBody(req) || "{}"); } catch {}
      const r = await handleWebhook(url.searchParams, body); res.writeHead(r.status); return res.end();
    }
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
    let p = decodeURIComponent(url.pathname); if (p === "/") p = "/index.html";
    const file = path.join(ROOT, path.normalize(p));
    if (!file.startsWith(ROOT) || PRIVATE.test(p)) { res.writeHead(404); return res.end("Não encontrado"); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Não encontrado"); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); res.end(buf);
    });
  } catch (e) { console.error(e); send(res, 500, { error: "server", message: "Erro interno." }); }
}).listen(PORT, () => console.log(`MARGINAUARA em http://localhost:${PORT}  ·  Mercado Pago: ${process.env.MP_ACCESS_TOKEN ? "token definido" : "SEM token (checkout responderá 503)"}`));
