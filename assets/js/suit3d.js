/* 3D three-piece suit, built in code (no photos, no person).
   A straight "ghost mannequin" pose: clean from the front, the sides and the back.
   Everything is driven by options, so the control panel can set colour, pattern,
   lapel, waistcoat, shirt, tie, pocket square, buttons and shoes per product. */
import * as THREE from "../vendor/three.module.min.js";

export const DEF = { color: "#1f2a48", pattern: "plain", vest: true, shirt: "#f4f3ef", tie: "#5b1b28", square: "#f4f3ef", lapel: "notch", buttons: 2, shoes: true };

const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const se = (t, n) => Math.sign(t) * Math.pow(Math.abs(t), 2 / n);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- jacket body profile: [height, half width, half depth] ---------- */
const TP = [[-0.06, .228, .146], [0.1, .218, .138], [0.3, .207, .132], [0.5, .222, .147], [0.66, .246, .156], [0.78, .268, .15], [0.84, .296, .136], [0.875, .282, .118], [0.9, .21, .1], [0.922, .125, .088], [0.94, .092, .08]];
const NX = 2.5, Y0 = -0.06, Y1 = 0.94;
const PROF = (() => {
  const c = new THREE.CatmullRomCurve3(TP.map((p) => V3(p[1], p[0], p[2])), false, "centripetal");
  return c.getPoints(500).map((v) => ({ y: v.y, w: v.x, d: v.z })).sort((a, b) => a.y - b.y);
})();
function prof(y) {
  y = clamp(y, Y0, Y1);
  let lo = 0, hi = PROF.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (PROF[m].y <= y) lo = m; else hi = m; }
  const a = PROF[lo], b = PROF[hi], t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
  return { w: lerp(a.w, b.w, t), d: lerp(a.d, b.d, t) };
}
const torsoZ = (x, y) => { const p = prof(y), r = Math.min(1, Math.abs(x) / p.w); return p.d * Math.pow(1 - Math.pow(r, NX), 1 / NX); };
const thetaOf = (x, p) => Math.sign(x) * Math.asin(Math.min(1, Math.pow(Math.min(1, Math.abs(x) / p.w), NX / 2)));

/* lapel roll line: where the jacket opens, from the neck to the top button */
const YB = 0.425, YN = 0.935;
const xV = (y) => (y <= YB ? 0 : 0.072 * Math.pow((y - YB) / (YN - YB), 0.92));

/* ---------- colour helpers ---------- */
const hex = (c) => "#" + c.getHexString();
const shade = (h, k) => { const c = new THREE.Color(h); c.r = clamp(c.r * k, 0, 1); c.g = clamp(c.g * k, 0, 1); c.b = clamp(c.b * k, 0, 1); return hex(c); };
const lum = (h) => { const c = new THREE.Color(h); return 0.3 * c.r + 0.59 * c.g + 0.11 * c.b; };

function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function patternLines(g, w, h, o, step) {
  if (o.pattern !== "pin" && o.pattern !== "check") return;
  g.fillStyle = lum(o.color) < 0.45 ? "rgba(235,235,235,.24)" : "rgba(20,20,20,.2)";
  for (let x = step / 2; x < w; x += step) g.fillRect(Math.round(x), 0, 1, h);
  if (o.pattern === "check") { g.globalAlpha = 0.7; for (let y = step / 2; y < h; y += step) g.fillRect(0, Math.round(y), w, 1); g.globalAlpha = 1; }
}
/* fine twill weave, used as a bump map on all cloth */
function twill() {
  const c = canvas(128, 128), g = c.getContext("2d"), im = g.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const v = 128 + 46 * Math.sin(((x + y) / 4) * PI) + (Math.random() - 0.5) * 36, i = (y * 128 + x) * 4;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function clothTile(o, rep) {
  const w = 256, h = 256, c = canvas(w, h), g = c.getContext("2d"); g.fillStyle = o.color; g.fillRect(0, 0, w, h); patternLines(g, w, h, o, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return t;
}

/* ---------- the painted jacket body: opening, waistcoat, shirt, tie, pockets, seams ---------- */
function paintTorso(o) {
  const W = 2048, H = 1024, c = canvas(W, H), g = c.getContext("2d");
  g.fillStyle = o.color; g.fillRect(0, 0, W, H);
  patternLines(g, W, H, o, 30);
  const vestC = shade(o.color, 0.93), dark = "rgba(0,0,0,.55)", soft = "rgba(0,0,0,.22)";
  for (let py = 0; py < H; py++) {
    const y = Y1 - ((py + 0.5) / H) * (Y1 - Y0), p = prof(y);
    const X = (x) => Math.round((0.5 + thetaOf(x, p) / (2 * PI)) * W);
    const span = (x0, x1, col) => { const a = X(x0), b = X(x1); g.fillStyle = col; g.fillRect(a, py, Math.max(1, b - a + 1), 1); };
    if (y > YB) {
      /* front opening above the top button */
      const xv = xV(y), vestTop = 0.8, xvv = y > 0.6 ? 0.052 * Math.pow((y - 0.6) / (vestTop - 0.6), 0.9) : 0;
      if (o.vest && y < vestTop) { span(-xv, xv, vestC); if (xvv > 0) span(-xvv, xvv, o.shirt); }
      else span(-xv, xv, o.shirt);
      /* tie: knot, then a blade that widens */
      if ((!o.vest || y > 0.6) && y < 0.905) {
        const tw = y > 0.872 ? lerp(0.016, 0.022, (y - 0.872) / 0.033) : Math.min(0.044, 0.017 + (0.872 - y) * 0.085);
        const lim = o.vest && y < vestTop ? Math.min(tw, xvv) : Math.min(tw, xv);
        if (lim > 0) { span(-lim, lim, y > 0.872 ? shade(o.tie, 0.86) : o.tie); if (y < 0.872) span(-lim * 0.12, lim * 0.12, shade(o.tie, 1.15)); }
      }
      /* shadow under the lapel edge */
      g.globalAlpha = 0.55; span(xv - 0.012, xv, soft); span(-xv, -xv + 0.012, soft); g.globalAlpha = 1;
      if (o.vest && y < vestTop && xvv > 0) { g.globalAlpha = 0.5; span(xvv - 0.006, xvv, soft); span(-xvv, -xvv + 0.006, soft); g.globalAlpha = 1; }
      if (o.vest) for (const by of [0.565, 0.495]) if (Math.abs(y - by) < 0.006) span(-0.005, 0.005, "#15120f");
    } else {
      /* closed front, then the cutaway curve towards the hem */
      const xe = y > 0.24 ? 0.004 : 0.004 + Math.pow((0.24 - y) / 0.3, 1.6) * 0.085;
      if (y <= 0.24) { span(-xe, xe, o.vest && y > 0.1 ? vestC : shade(o.color, 0.8)); span(-xe - 0.003, -xe, dark); }
      span(xe, xe + 0.003, dark);
    }
    /* flap pockets */
    if (y > 0.118 && y < 0.168) {
      const top = y > 0.161, bot = y < 0.124, col = top ? soft : bot ? dark : shade(o.color, 1.05);
      span(-0.205, -0.075, col); span(0.075, 0.205, col);
    }
    /* breast pocket and pocket square (wearer's left = viewer's right) */
    if (y > 0.624 && y < 0.648) span(0.095, 0.185, y < 0.628 ? dark : y > 0.644 ? soft : shade(o.color, 1.04));
    if (o.square && y >= 0.648 && y < 0.675) {
      const k = (y - 0.648) / 0.027;
      for (const cx of [0.118, 0.142, 0.166]) { const hw = 0.012 * (1 - k); if (hw > 0.001) span(cx - hw, cx + hw, o.square); }
    }
    /* back: centre seam and vent */
    const bw = y < 0.2 ? 4 : 2; g.fillStyle = dark; g.fillRect(0, py, bw, 1); g.fillRect(W - bw, py, bw, 1);
    /* faint side seams */
    if (y > 0.13 && y < 0.68) { g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(Math.round(0.2 * W), py, 2, 1); g.fillRect(Math.round(0.8 * W), py, 2, 1); }
  }
  const gr = g.createLinearGradient(0, H, 0, H * 0.9); gr.addColorStop(0, "rgba(0,0,0,.28)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, H * 0.9, W, H * 0.1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function paintLeg(o) {
  const W = 512, H = 1024, c = canvas(W, H), g = c.getContext("2d");
  g.fillStyle = o.color; g.fillRect(0, 0, W, H); patternLines(g, W, H, o, 30);
  /* pressed crease, front and back */
  g.fillStyle = shade(o.color, 1.35); g.fillRect(W / 2 - 1, 0, 2, H);
  g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(W / 2 + 1, 0, 3, H);
  g.fillStyle = shade(o.color, 1.2); g.fillRect(0, 0, 2, H); g.fillRect(W - 2, 0, 2, H);
  const gr = g.createLinearGradient(0, H, 0, H * 0.94); gr.addColorStop(0, "rgba(0,0,0,.3)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, H * 0.94, W, H * 0.06);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- geometry ---------- */
function gridGeo(rows, cols, fn, seam) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j <= cols; j++) { const r = fn(i, j); pos.push(r[0], r[1], r[2]); uv.push(r[3], r[4]); }
  const C = cols + 1;
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols; j++) { const a = i * C + j, b = a + 1, c = a + C, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  if (seam !== false) {
    const n = g.attributes.normal;
    for (let i = 0; i < rows; i++) { const a = i * C, b = a + cols; const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); }
  }
  return g;
}
function torsoGeo() {
  const rows = 170, cols = 128;
  return gridGeo(rows, cols, (i, j) => {
    const t = i / (rows - 1), y = lerp(Y1, Y0, Math.pow(t, 1.15)), p = prof(y), th = -PI + (2 * PI * j) / cols;
    return [p.w * se(Math.sin(th), NX), y, p.d * se(Math.cos(th), NX), j / cols, (y - Y0) / (Y1 - Y0)];
  });
}
function legGeo(s) {
  const rows = 90, cols = 60;
  return gridGeo(rows, cols, (i, j) => {
    const t = i / (rows - 1), y = lerp(0.08, -0.99, t);
    const w = t < 0.45 ? lerp(0.112, 0.08, sstep(0, 0.45, t)) : lerp(0.08, 0.074, (t - 0.45) / 0.55);
    const d = t < 0.45 ? lerp(0.122, 0.086, sstep(0, 0.45, t)) : lerp(0.086, 0.08, (t - 0.45) / 0.55);
    const cx = s * lerp(0.1, 0.118, sstep(0, 0.6, t)), th = -PI + (2 * PI * j) / cols;
    return [cx + w * se(Math.sin(th), 2.1), y, d * se(Math.cos(th), 2.1) - 0.004, j / cols, 1 - t];
  });
}
function sleeve(s) {
  const pts = [[0.243, 0.838, -0.008], [0.283, 0.66, 0], [0.303, 0.45, 0.02], [0.311, 0.25, 0.036], [0.315, 0.06, 0.05]].map((p) => V3(s * p[0], p[1], p[2]));
  const curve = new THREE.CatmullRomCurve3(pts), SEG = 56, R = 36, Z = V3(0, 0, 1);
  const rad = (t) => (t < 0.35 ? lerp(0.078, 0.066, t / 0.35) : lerp(0.066, 0.052, (t - 0.35) / 0.65));
  const geo = gridGeo(SEG + 1, R, (i, j) => {
    const t = i / SEG, P = curve.getPointAt(t), T = curve.getTangentAt(t), side = new THREE.Vector3().crossVectors(T, Z).normalize(), fwd = new THREE.Vector3().crossVectors(side, T).normalize();
    const a = (2 * PI * j) / R, r = rad(t), q = P.clone().addScaledVector(side, Math.cos(a) * r).addScaledVector(fwd, Math.sin(a) * r * 1.06);
    return [q.x, q.y, q.z, j / R, 1 - t];
  });
  if (s > 0) { const ix = geo.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } geo.computeVertexNormals(); }
  return { geo, curve, rad };
}
/* a patch that follows the chest: used for lapels and shirt collar points */
function resample(poly, n) {
  const d = [0]; for (let i = 1; i < poly.length; i++) d.push(d[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]));
  const L = d[d.length - 1], out = [];
  for (let k = 0; k < n; k++) { const s = (k / (n - 1)) * L; let i = 1; while (i < d.length - 1 && d[i] < s) i++; const t = (s - d[i - 1]) / (d[i] - d[i - 1] || 1); out.push([lerp(poly[i - 1][0], poly[i][0], t), lerp(poly[i - 1][1], poly[i][1], t)]); }
  return out;
}
function flipWinding(g) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); return g; }
function patch(inner, outer, lift, wall) {
  const N = 160, M = 9, I = resample(inner, N), O = resample(outer, N), pos = [], uv = [], idx = [];
  const zAt = (x, y) => torsoZ(x, Math.min(y, Y1 - 0.004));
  for (let k = 0; k < N; k++) for (let m = 0; m < M; m++) {
    const t = m / (M - 1), x = lerp(I[k][0], O[k][0], t), y = lerp(I[k][1], O[k][1], t);
    pos.push(x, y, zAt(x, y) + lift(t, y)); uv.push(x * 6, y * 6);
  }
  for (let k = 0; k < N - 1; k++) for (let m = 0; m < M - 1; m++) { const a = k * M + m, b = a + 1, c = a + M, d = c + 1; idx.push(a, b, c, b, d, c); }
  if (wall) {
    /* closes the gap between the outer edge and the chest, so it reads as thick cloth */
    const base = pos.length / 3;
    for (let k = 0; k < N; k++) { const x = O[k][0], y = O[k][1], z = zAt(x, y); pos.push(x, y, z + lift(1, y), x, y, z - 0.002); uv.push(x * 6, y * 6, x * 6, y * 6 + 0.01); }
    for (let k = 0; k < N - 1; k++) { const a = base + k * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function lapelGeo(s, style) {
  const inner = []; for (let k = 0; k <= 20; k++) { const y = lerp(YB, YN, k / 20); inner.push([xV(y), y]); }
  inner[0] = [0.004, YB]; inner.push([0.086, 0.946]);
  const outer = style === "peak"
    ? [[0.004, YB], [0.03, 0.445], [0.08, 0.5], [0.13, 0.59], [0.168, 0.68], [0.186, 0.76], [0.2, 0.832], [0.165, 0.808], [0.138, 0.806], [0.118, 0.872], [0.086, 0.946]]
    : [[0.004, YB], [0.03, 0.445], [0.08, 0.5], [0.13, 0.59], [0.165, 0.68], [0.178, 0.752], [0.173, 0.79], [0.134, 0.791], [0.143, 0.813], [0.118, 0.875], [0.086, 0.946]];
  const m = (p) => p.map(([x, y]) => [s * x, y]);
  const g = patch(m(inner), m(outer), (t, y) => 0.005 + 0.011 * (1 - t) * sstep(YB, 0.6, y), true);
  return s < 0 ? flipWinding(g) : g;
}
function collarPointGeo(s) {
  const inner = [[0.016, 0.992], [0.03, 0.93], [0.044, 0.878]], outer = [[0.016, 0.992], [0.07, 0.955], [0.044, 0.878]];
  const m = (p) => p.map(([x, y]) => [s * x, y]);
  const g = patch(m(inner), m(outer), () => 0.019, false);
  return s < 0 ? flipWinding(g) : g;
}
function bandGeo(a0, a1, yb, yt, wb, db, zb, wt, dt, zt) {
  return gridGeo(2, 64, (i, j) => {
    const a = lerp(a0, a1, j / 64), top = i === 0, w = top ? wt : wb, d = top ? dt : db, z0 = top ? zt : zb;
    return [w * Math.sin(a), top ? yt : yb, d * Math.cos(a) + z0, j / 64, top ? 1 : 0];
  }, false);
}

/* ---------- the suit ---------- */
function buildSuit(o, bump) {
  o = Object.assign({}, DEF, o || {});
  const grp = new THREE.Group(), trash = [];
  const sheen = new THREE.Color(o.color).lerp(new THREE.Color("#ffffff"), 0.18);
  const cloth = (map, rep, side) => {
    const b = bump.clone(); b.needsUpdate = true; b.repeat.set(rep[0], rep[1]); trash.push(b, map);
    const m = new THREE.MeshPhysicalMaterial({ map, bumpMap: b, bumpScale: 0.35, roughness: 0.82, metalness: 0, sheen: 0.45, sheenRoughness: 0.5, sheenColor: sheen, side: side || THREE.DoubleSide });
    trash.push(m); return m;
  };
  const flat = (col, extra) => { const m = new THREE.MeshStandardMaterial(Object.assign({ color: col, roughness: 0.6, side: THREE.DoubleSide }, extra || {})); trash.push(m); return m; };
  const add = (geo, mat) => { const me = new THREE.Mesh(geo, mat); grp.add(me); trash.push(geo); return me; };

  add(torsoGeo(), cloth(paintTorso(o), [26, 13]));
  const legMap = paintLeg(o), sleeveM = cloth(clothTile(o, [4, 9]), [6, 10]), btnM = flat("#17130f", { roughness: 0.32, metalness: 0.08 });
  for (const s of [-1, 1]) {
    add(legGeo(s), cloth(s < 0 ? legMap : legMap.clone(), [8, 16])).material.map.needsUpdate = true;
    const sl = sleeve(s);
    add(sl.geo, sleeveM);
    /* sleeve head: rounds off the shoulder */
    const T0 = sl.curve.getTangentAt(0), cm = add(new THREE.SphereGeometry(sl.rad(0), 36, 12, 0, 2 * PI, 0, PI / 2), sleeveM);
    cm.scale.set(1, 0.62, 1.06); cm.quaternion.setFromUnitVectors(V3(0, 1, 0), T0.clone().negate()); cm.position.copy(sl.curve.getPointAt(0));
    /* shirt cuff and the dark inside of the sleeve */
    const T1 = sl.curve.getTangentAt(1), P1 = sl.curve.getPointAt(1);
    const cuff = add(new THREE.CylinderGeometry(0.047, 0.046, 0.034, 32, 1, true), flat(o.shirt, { roughness: 0.5 }));
    cuff.quaternion.setFromUnitVectors(V3(0, 1, 0), T1); cuff.position.copy(P1).addScaledVector(T1, 0.004);
    const hole = add(new THREE.CircleGeometry(0.045, 32), flat("#0c0c0e"));
    hole.quaternion.setFromUnitVectors(V3(0, 0, 1), T1.clone().negate()); hole.position.copy(P1).addScaledVector(T1, 0.016);
    for (const tt of [0.935, 0.955, 0.975]) { const P = sl.curve.getPointAt(tt), b = add(new THREE.SphereGeometry(0.0055, 10, 8), btnM); b.position.set(P.x + s * sl.rad(tt) * 0.9, P.y, P.z - sl.rad(tt) * 0.35); }
  }
  /* lapels */
  const lapM = cloth(clothTile(o, [2, 2]), [3, 3]); lapM.sheen = 0.7;
  for (const s of [-1, 1]) add(lapelGeo(s, o.lapel), lapM);
  /* collars: shirt band, jacket collar, shirt collar points */
  const shirtM = flat(o.shirt, { roughness: 0.5, side: THREE.FrontSide }), shirtIn = flat(shade(o.shirt, 0.62), { side: THREE.BackSide });
  const sb = bandGeo(0.22, 2 * PI - 0.22, 0.922, 0.996, 0.086, 0.078, -0.004, 0.081, 0.074, -0.012);
  add(sb, shirtM); add(sb.clone(), shirtIn);
  const jackOut = cloth(clothTile(o, [3, 1]), [6, 2], THREE.FrontSide), jackIn = flat(shade(o.color, 0.55), { side: THREE.BackSide });
  const jb = bandGeo(0.62, 2 * PI - 0.62, 0.915, 0.978, 0.098, 0.089, -0.006, 0.09, 0.082, -0.018);
  add(jb, jackOut); add(jb.clone(), jackIn);
  const cpM = flat(o.shirt, { roughness: 0.5 });
  for (const s of [-1, 1]) add(collarPointGeo(s), cpM);
  /* jacket buttons */
  const ys = +o.buttons === 1 ? [0.4] : +o.buttons === 3 ? [0.44, 0.36, 0.28] : [0.4, 0.3];
  for (const y of ys) { const b = add(new THREE.CylinderGeometry(0.012, 0.012, 0.005, 24), btnM); b.rotation.x = PI / 2; b.position.set(0.004, y, torsoZ(0, y) + 0.004); }
  /* shoes */
  if (o.shoes) {
    const leather = flat("#0d0c0c", { roughness: 0.26, metalness: 0.05 });
    for (const s of [-1, 1]) {
      const g = new THREE.SphereGeometry(1, 32, 16), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) p.setY(i, y * 0.25); }
      g.computeVertexNormals();
      const sh = add(g, leather); sh.scale.set(0.052, 0.04, 0.128); sh.position.set(s * 0.12, -0.995, 0.036);
    }
  }
  /* anchors for the part labels: position and the direction it faces */
  const anchors = {
    lapel: [V3(0.15, 0.72, torsoZ(0.15, 0.72) + 0.012), V3(0.3, 0, 1)],
    pocket: [V3(0.14, 0.64, torsoZ(0.14, 0.64) + 0.004), V3(0.25, 0, 1)],
    buttons: [V3(0.004, 0.35, torsoZ(0, 0.35) + 0.006), V3(0, 0, 1)],
    vest: [V3(0.02, 0.53, torsoZ(0.02, 0.53) + 0.002), V3(0, 0, 1)],
    shirt: [V3(0, 0.8, torsoZ(0, 0.8) + 0.002), V3(0, 0.1, 1)],
    shoulder: [V3(0.31, 0.86, 0), V3(1, 0.4, 0)],
    cuff: [V3(0.33, 0.08, 0.05), V3(1, 0, 0.35)],
    flaps: [V3(-0.14, 0.15, torsoZ(-0.14, 0.15) + 0.003), V3(-0.25, 0, 1)],
    trousers: [V3(0.118, -0.45, 0.082), V3(0, 0, 1)],
    vent: [V3(0, 0.08, -0.14), V3(0, 0, -1)],
    collar: [V3(0, 0.96, -0.1), V3(0, 0.3, -1)]
  };
  return { grp, anchors, dispose() { trash.forEach((d) => d.dispose && d.dispose()); } };
}

export const PARTS = ["lapel", "pocket", "buttons", "vest", "shirt", "shoulder", "cuff", "flaps", "trousers", "vent", "collar"];

export function mount(host, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = opt.exposure || 1.05;
  const cvs = renderer.domElement; cvs.className = "s3-gl"; cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; host.appendChild(cvs);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x30384a, 0.8));
  const key = new THREE.DirectionalLight(0xfff0dc, 2.6); key.position.set(2.2, 3.2, 3.4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xcdd9ff, 0.7); fill.position.set(-3, 1.2, 2.2); scene.add(fill);
  const rimL = new THREE.DirectionalLight(0xffdcaa, 1.7); rimL.position.set(-3, 2, -2.6); scene.add(rimL);
  const rimR = new THREE.DirectionalLight(0xffe0b0, 1.5); rimR.position.set(3, 1.6, -2.6); scene.add(rimR);
  const front = new THREE.DirectionalLight(0xffffff, 0.55); front.position.set(0, 0.4, 4); scene.add(front);
  const pivot = new THREE.Group(); scene.add(pivot);
  /* soft floor shadow */
  const sc = canvas(256, 128), sg = sc.getContext("2d"), rg = sg.createRadialGradient(128, 64, 4, 128, 64, 124);
  rg.addColorStop(0, "rgba(0,0,0,.55)"); rg.addColorStop(1, "rgba(0,0,0,0)"); sg.fillStyle = rg; sg.fillRect(0, 0, 256, 128);
  const shTex = new THREE.CanvasTexture(sc), shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -PI / 2; shadow.position.y = -1.012; scene.add(shadow);
  const bump = twill();
  let suit = null, angle = 0, dirty = true, alive = true, W = 1, H = 1;
  function size() {
    const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); cam.aspect = W / H;
    const f = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), dH = 2.3 / 2 / f, dW = 1.05 / 2 / (f * cam.aspect);
    cam.position.set(0, 0.02, Math.max(dH, dW)); cam.lookAt(0, -0.01, 0); cam.updateProjectionMatrix(); dirty = true;
  }
  function load(o) {
    if (!alive) return Promise.resolve();
    const s = buildSuit(o, bump);
    if (suit) { pivot.remove(suit.grp); suit.dispose(); }
    suit = s; pivot.add(s.grp); dirty = true;
    return Promise.resolve();
  }
  const ro = new ResizeObserver(size); ro.observe(host); size();
  const v = new THREE.Vector3(), n = new THREE.Vector3(), camDir = new THREE.Vector3();
  return {
    load,
    set(deg) { if (deg !== angle) { angle = deg; dirty = true; } },
    render() { if (!dirty || !suit) return false; pivot.rotation.y = THREE.MathUtils.degToRad(angle); renderer.render(scene, cam); dirty = false; return true; },
    /* screen position of each labelled part, and whether it faces the viewer */
    spots() {
      if (!suit) return [];
      pivot.rotation.y = THREE.MathUtils.degToRad(angle); pivot.updateMatrixWorld();
      return Object.entries(suit.anchors).map(([id, [p, nn]]) => {
        v.copy(p).applyMatrix4(pivot.matrixWorld); n.copy(nn).normalize().applyQuaternion(pivot.quaternion);
        camDir.copy(cam.position).sub(v).normalize();
        const facing = n.dot(camDir); v.project(cam);
        return { id, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, vis: facing > 0.2 };
      });
    },
    faceAngle(id) { if (!suit || !suit.anchors[id]) return 0; const nn = suit.anchors[id][1]; return THREE.MathUtils.radToDeg(Math.atan2(-nn.x, nn.z)); },
    destroy() { alive = false; ro.disconnect(); if (suit) suit.dispose(); bump.dispose(); renderer.dispose(); cvs.remove(); }
  };
}
