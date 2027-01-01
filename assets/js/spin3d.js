/* 360° suit viewer.
   The suit is a real volume built from the product's own photos: the cut-out silhouette is
   "inflated" by its distance to the edge, the front photo wraps the front and the back photo
   (the same silhouette seen from behind) wraps the back. Lit from the front and strongly from
   behind, so the outline glows and the suit stands out while it turns. */
import * as THREE from "../vendor/three.module.min.js";

const loadImg = (src) => new Promise((ok, no) => { const im = new Image(); im.decoding = "async"; im.crossOrigin = "anonymous"; im.onload = () => ok(im); im.onerror = no; im.src = src; });

/* chamfer distance (in cells) from each inside cell to the nearest outside cell */
function distance(mask, w, h) {
  const d = new Float32Array(w * h), a = 1, b = 1.4142;
  for (let i = 0; i < w * h; i++) d[i] = mask[i] ? 1e9 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue; let v = d[i];
    v = Math.min(v, x > 0 ? d[i - 1] + a : a);
    if (y > 0) { v = Math.min(v, d[i - w] + a); if (x > 0) v = Math.min(v, d[i - w - 1] + b); if (x < w - 1) v = Math.min(v, d[i - w + 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; if (!d[i]) continue; let v = d[i];
    v = Math.min(v, x < w - 1 ? d[i + 1] + a : a);
    if (y < h - 1) { v = Math.min(v, d[i + w] + a); if (x < w - 1) v = Math.min(v, d[i + w + 1] + b); if (x > 0) v = Math.min(v, d[i + w - 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  return d;
}
function smooth(z, mask, w, h, r) {
  const out = new Float32Array(z.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!mask[i]) continue; let s = 0, n = 0;
    for (let dy = -r; dy <= r; dy++) { const yy = y + dy; if (yy < 0 || yy >= h) continue; for (let dx = -r; dx <= r; dx++) { const xx = x + dx; if (xx < 0 || xx >= w) continue; const j = yy * w + xx; s += mask[j] ? z[j] : 0; n++; } }
    out[i] = s / n;
  }
  return out;
}

function buildGeometry(img, depth) {
  const rows = 320, cols = Math.max(40, Math.round(rows * img.width / img.height));
  const cv = document.createElement("canvas"); cv.width = cols; cv.height = rows;
  const cx = cv.getContext("2d", { willReadFrequently: true }); cx.drawImage(img, 0, 0, cols, rows);
  const px = cx.getImageData(0, 0, cols, rows).data, n = cols * rows, mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) mask[i] = px[i * 4 + 3] > 110 ? 1 : 0;
  const H = 2, cell = H / (rows - 1), W = cell * (cols - 1), dt = distance(mask, cols, rows);
  const S = depth, edge = Math.sqrt(0.5 * cell * S);
  let z = new Float32Array(n);
  /* near-round cross-sections: depth grows with the distance to the edge, eased at the ridge */
  for (let i = 0; i < n; i++) if (mask[i]) { const r = dt[i] * cell; z[i] = Math.max(0, S * Math.pow(r, 0.92) - edge * 0.2); }
  z = smooth(z, mask, cols, rows, 3); z = smooth(z, mask, cols, rows, 2);
  for (let i = 0; i < n; i++) if (mask[i] && dt[i] <= 1.01) z[i] = 0;
  const pos = new Float32Array(n * 6), uv = new Float32Array(n * 4), front = [], back = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = y * cols + x, X = x * cell - W / 2, Y = H / 2 - y * cell, u = x / (cols - 1), v = 1 - y / (rows - 1);
    pos[i * 3] = X; pos[i * 3 + 1] = Y; pos[i * 3 + 2] = z[i]; uv[i * 2] = u; uv[i * 2 + 1] = v;
    const k = n + i; pos[k * 3] = X; pos[k * 3 + 1] = Y; pos[k * 3 + 2] = -z[i]; uv[k * 2] = 1 - u; uv[k * 2 + 1] = v;
  }
  for (let y = 0; y < rows - 1; y++) for (let x = 0; x < cols - 1; x++) {
    const a = y * cols + x, b = a + 1, c = a + cols, d = c + 1;
    if (!(mask[a] && mask[b] && mask[c] && mask[d])) continue;
    front.push(a, c, b, b, c, d); back.push(n + a, n + b, n + c, n + b, n + d, n + c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(front.concat(back)); g.addGroup(0, front.length, 0); g.addGroup(front.length, back.length, 1);
  g.computeVertexNormals();
  return g;
}

export function mount(host, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = opt.exposure || 1.12;
  const cvs = renderer.domElement; cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; host.appendChild(cvs);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
  /* front light for the cloth, two warm lights behind for a bright outline */
  scene.add(new THREE.HemisphereLight(0xffffff, 0x30343c, 1.1));
  const key = new THREE.DirectionalLight(0xfff1de, 2.1); key.position.set(1.8, 2.6, 3.4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xdfe6f5, 0.7); fill.position.set(-3, 0.8, 2.2); scene.add(fill);
  const rimL = new THREE.DirectionalLight(0xffe2b0, 3.2); rimL.position.set(-2.6, 1.6, -3); scene.add(rimL);
  const rimR = new THREE.DirectionalLight(0xfff0d2, 2.6); rimR.position.set(2.6, 1.2, -3); scene.add(rimR);
  const pivot = new THREE.Group(); scene.add(pivot);
  const loader = new THREE.TextureLoader(), cache = new Map();
  const mkMat = () => new THREE.MeshStandardMaterial({ roughness: 0.74, metalness: 0.03, alphaTest: 0.5 });
  const mats = [mkMat(), mkMat()];
  let mesh = null, angle = 0, tok = 0, dirty = true, alive = true;
  const tex = (src) => new Promise((ok, no) => loader.load(src, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); ok(t); }, undefined, no));
  function size() {
    const r = host.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false); cam.aspect = w / h;
    const tanH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), dH = 2.2 / 2 / tanH, dW = 1.15 / 2 / (tanH * cam.aspect);
    cam.position.set(0, 0.02, Math.max(dH, dW)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); dirty = true;
  }
  async function load(front, back) {
    const my = ++tok;
    let c = cache.get(front);
    if (!c) {
      const [img, tf, tb] = await Promise.all([loadImg(front), tex(front), tex(back || front)]);
      c = { g: buildGeometry(img, opt.depth || 0.15), tf, tb, real: !!back }; cache.set(front, c);
    }
    if (my !== tok || !alive) return;
    mats[0].map = c.tf; mats[1].map = c.tb; mats[1].color.setScalar(c.real ? 1 : 0.32);
    mats.forEach((m) => (m.needsUpdate = true));
    if (mesh) pivot.remove(mesh);
    mesh = new THREE.Mesh(c.g, mats); pivot.add(mesh); dirty = true;
  }
  const ro = new ResizeObserver(size); ro.observe(host); size();
  return {
    load,
    set(deg) { if (deg !== angle) { angle = deg; dirty = true; } },
    render() { if (!dirty || !mesh) return; pivot.rotation.y = THREE.MathUtils.degToRad(angle); renderer.render(scene, cam); dirty = false; },
    destroy() { alive = false; ro.disconnect(); cache.forEach((c) => { c.g.dispose(); c.tf.dispose(); c.tb.dispose(); }); mats.forEach((m) => m.dispose()); renderer.dispose(); cvs.remove(); }
  };
}
