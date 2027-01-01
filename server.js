/* Mustafa Mohammed site server — bağımlılık yok (Node 18+).
   Çalıştır:  node server.js        Adres: http://localhost:8095
   Panel:     http://localhost:8095/admin/
   İlk şifre: konsolda yazar (data/admin.json içinde hash olarak saklanır). */
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const DATA = path.join(ROOT, "data");
const UP = path.join(DATA, "uploads");
const BK = path.join(DATA, "backups");
const PORT = +process.env.PORT || 8095;
for (const d of [DATA, UP, BK]) fs.mkdirSync(d, { recursive: true });

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".mp4": "video/mp4", ".webm": "video/webm", ".woff2": "font/woff2" };

/* ---------- yönetici şifresi ---------- */
const ADMIN = path.join(DATA, "admin.json");
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString("hex");
if (!fs.existsSync(ADMIN)) {
  const pw = process.env.ADMIN_PASSWORD || "mm-" + crypto.randomBytes(3).toString("hex");
  const salt = crypto.randomBytes(16).toString("hex");
  fs.writeFileSync(ADMIN, JSON.stringify({ salt, hash: hash(pw, salt), mustChange: !process.env.ADMIN_PASSWORD }, null, 2));
  console.log("\n  İlk yönetici şifresi / First admin password: " + pw + "\n  (Panelden değiştirin / change it in the panel)\n");
  if (!process.env.ADMIN_PASSWORD) fs.writeFileSync(path.join(DATA, "ILK-SIFRE.txt"), "كلمة المرور الأولى للوحة التحكم / First admin password:\n" + pw + "\n\nبعد الدخول غيّرها من صفحة الحساب واحذف هذا الملف.\nAfter signing in, change it on the Account page and delete this file.\n");
}
const admin = () => JSON.parse(fs.readFileSync(ADMIN, "utf8"));
const tokens = new Map();
const tries = new Map();

/* ---------- yardımcılar ---------- */
function send(res, code, body, type) {
  const isObj = typeof body === "object" && !Buffer.isBuffer(body);
  res.writeHead(code, { "Content-Type": type || (isObj ? MIME[".json"] : "text/plain; charset=utf-8"), "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  res.end(isObj ? JSON.stringify(body) : body);
}
function readBody(req, limit = 12e6) {
  return new Promise((ok, no) => {
    let n = 0; const chunks = [];
    req.on("data", (c) => { n += c.length; if (n > limit) { no(new Error("too large")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { try { ok(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {}); } catch (e) { no(e); } });
    req.on("error", no);
  });
}
function authed(req) {
  const tk = (req.headers.authorization || "").replace(/^Bearer /, "");
  const exp = tokens.get(tk);
  if (exp && exp > Date.now()) { tokens.set(tk, Date.now() + 12 * 3600e3); return true; }
  return false;
}
function backup() {
  const f = path.join(DATA, "content.json");
  if (!fs.existsSync(f)) return;
  fs.copyFileSync(f, path.join(BK, "content-" + new Date().toISOString().replace(/[:.]/g, "-") + ".json"));
  const all = fs.readdirSync(BK).filter((x) => x.endsWith(".json")).sort();
  all.slice(0, Math.max(0, all.length - 40)).forEach((x) => fs.unlinkSync(path.join(BK, x)));
}

/* ---------- çeviri (sunucu üzerinden, tarayıcı engellerine takılmaz) ---------- */
async function translate({ text, from = "ar", to = "en", provider = "google", libreUrl, libreKey }) {
  if (!text || !String(text).trim()) return "";
  if (provider === "libre" && libreUrl) {
    const r = await fetch(libreUrl.replace(/\/$/, "") + "/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, source: from, target: to, format: "text", api_key: libreKey || undefined }) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || "libre error"); return j.translatedText;
  }
  if (provider === "mymemory") {
    const r = await fetch(`https://api.mymemory.translated.net/get?langpair=${from}|${to}&q=${encodeURIComponent(text)}`);
    const j = await r.json(); return j.responseData.translatedText;
  }
  // Google (ücretsiz uç nokta; Sorani = ckb destekli). Uzun metni satır satır gönderir.
  const parts = String(text).split("\n");
  const out = [];
  for (const p of parts) {
    if (!p.trim()) { out.push(p); continue; }
    const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(p)}`);
    if (!r.ok) throw new Error("google " + r.status);
    const j = await r.json();
    out.push(j[0].map((x) => x[0]).join(""));
  }
  return out.join("\n");
}

/* ---------- API ---------- */
async function api(req, res, url) {
  const p = url.pathname.replace(/^\/api\//, "");
  const ip = req.socket.remoteAddress;
  try {
    if (p === "ping") return send(res, 200, { ok: true, server: true, mustChange: admin().mustChange });
    if (p === "content" && req.method === "GET") {
      const f = path.join(DATA, "content.json");
      return fs.existsSync(f) ? send(res, 200, fs.readFileSync(f), MIME[".json"]) : send(res, 200, {});
    }
    if (p === "login" && req.method === "POST") {
      const tr = tries.get(ip) || { n: 0, t: Date.now() };
      if (Date.now() - tr.t > 60e3) { tr.n = 0; tr.t = Date.now(); }
      if (tr.n >= 6) return send(res, 429, { error: "too many attempts, wait a minute" });
      const { password } = await readBody(req, 1e4); const a = admin();
      if (password && crypto.timingSafeEqual(Buffer.from(hash(String(password), a.salt), "hex"), Buffer.from(a.hash, "hex"))) {
        const tk = crypto.randomBytes(24).toString("hex"); tokens.set(tk, Date.now() + 12 * 3600e3); tries.delete(ip);
        return send(res, 200, { token: tk, mustChange: a.mustChange });
      }
      tr.n++; tries.set(ip, tr); return send(res, 401, { error: "wrong password" });
    }
    if (p === "event" && req.method === "POST") {
      const ev = await readBody(req, 4000);
      fs.appendFileSync(path.join(DATA, "events.jsonl"), JSON.stringify({ ...ev, t: Date.now() }).slice(0, 1000) + "\n");
      return send(res, 204, "");
    }
    if (!authed(req)) return send(res, 401, { error: "login required" });

    if (p === "content" && req.method === "PUT") {
      const body = await readBody(req, 30e6);
      if (!body || typeof body !== "object" || !body.company) return send(res, 400, { error: "invalid content" });
      backup();
      fs.writeFileSync(path.join(DATA, "content.json"), JSON.stringify(body, null, 1));
      return send(res, 200, { ok: true, savedAt: Date.now() });
    }
    if (p === "upload" && req.method === "POST") {
      const { data } = await readBody(req, 45e6);
      const m = /^data:(?:image|video)\/(png|jpe?g|webp|gif|mp4);base64,(.+)$/.exec(data || "");
      if (!m) return send(res, 400, { error: "only png, jpg, webp, gif or mp4" });
      const name = Date.now().toString(36) + crypto.randomBytes(4).toString("hex") + "." + m[1].replace("jpeg", "jpg");
      fs.writeFileSync(path.join(UP, name), Buffer.from(m[2], "base64"));
      return send(res, 200, { url: "data/uploads/" + name });
    }
    if (p === "translate" && req.method === "POST") {
      const b = await readBody(req, 2e5);
      return send(res, 200, { text: await translate(b) });
    }
    if (p === "events" && req.method === "GET") {
      const f = path.join(DATA, "events.jsonl");
      const lines = fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim().split("\n").slice(-5000) : [];
      return send(res, 200, lines.filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean));
    }
    if (p === "password" && req.method === "POST") {
      const { old, next } = await readBody(req, 1e4); const a = admin();
      if (hash(String(old || ""), a.salt) !== a.hash) return send(res, 403, { error: "current password is wrong" });
      if (!next || String(next).length < 8) return send(res, 400, { error: "min 8 characters" });
      const salt = crypto.randomBytes(16).toString("hex");
      fs.writeFileSync(ADMIN, JSON.stringify({ salt, hash: hash(String(next), salt), mustChange: false }, null, 2));
      try { fs.unlinkSync(path.join(DATA, "ILK-SIFRE.txt")); } catch (e) {}
      tokens.clear(); return send(res, 200, { ok: true });
    }
    if (p === "backups" && req.method === "GET") return send(res, 200, fs.readdirSync(BK).filter((x) => x.endsWith(".json")).sort().reverse());
    return send(res, 404, { error: "not found" });
  } catch (e) {
    return send(res, 500, { error: String(e.message || e) });
  }
}

/* ---------- statik dosyalar ---------- */
http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/api/")) return api(req, res, url);
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(ROOT, rel));
  const relToRoot = path.relative(ROOT, file).replace(/\\/g, "/");
  const blocked = relToRoot.startsWith("..") || (relToRoot.startsWith("data/") && !relToRoot.startsWith("data/uploads/")) || /^(server\.js|api\.php|package\.json|node_modules|_incoming|baslat\.bat|\.)/.test(relToRoot);
  if (blocked) return send(res, 403, "forbidden");
  fs.stat(file, (err, s) => {
    if (err || !s.isFile()) return send(res, 404, "not found");
    const ext = path.extname(file).toLowerCase();
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (range && ext === ".mp4") {
      const start = range[1] ? +range[1] : 0, end = range[2] ? Math.min(+range[2], s.size - 1) : s.size - 1;
      res.writeHead(206, { "Content-Type": MIME[ext], "Content-Range": `bytes ${start}-${end}/${s.size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1, "Cache-Control": "public, max-age=86400" });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": relToRoot.startsWith("data/uploads/") ? "public, max-age=604800" : "no-cache", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" });
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, () => console.log(`  Site:  http://localhost:${PORT}\n  Panel: http://localhost:${PORT}/admin/`));
