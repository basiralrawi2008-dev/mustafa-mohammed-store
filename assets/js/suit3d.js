/* 3D suit for the 360° section.
   Builds a real volume from the cut-out photo: the silhouette is "inflated" by its distance to the edge,
   so arms, shoulders, chest and legs get their own depth. Front photo on the front, back photo on the back,
   lit by real lights, so the sides and the shoulders read correctly while it turns. */
import * as THREE from "../vendor/three.module.min.js";

const loadImg = (src) => new Promise((ok, no) => { const im = new Image(); im.decoding = "async"; im.onload = () => ok(im); im.onerror = no; im.src = src; });

/* chamfer distance (in cells) from every inside cell to the nearest outside cell */
function distance(mask, w, h) {
  const INF = 1e9, d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mask[i] ? INF : 0;
  const a = 1, b = 1.4142;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue;
    let v = d[i];
    if (x > 0) v = Math.min(v, d[i - 1] + a); else v = Math.min(v, a);
    if (y > 0) { v = Math.min(v, d[i - w] + a); if (x > 0) v = Math.min(v, d[i - w - 1] + b); if (x < w - 1) v = Math.min(v, d[i - w + 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; if (!d[i]) continue;
    let v = d[i];
    if (x < w - 1) v = Math.min(v, d[i + 1] + a); else v = Math.min(v, a);
    if (y < h - 1) { v = Math.min(v, d[i + w] + a); if (x < w - 1) v = Math.min(v, d[i + w + 1] + b); if (x > 0) v = Math.min(v, d[i + w - 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  return d;
}

function blurInside(z, mask, w, h, r) {
  const out = new Float32Array(z.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!mask[i]) continue;
    let s = 0, n = 0;
    for (let dy = -r; dy <= r; dy++) { const yy = y + dy; if (yy < 0 || yy >= h) continue; for (let dx = -r; dx <= r; dx++) { const xx = x + dx; if (xx < 0 || xx >= w) continue; const j = yy * w + xx; s += mask[j] ? z[j] : 0; n++; } }
    out[i] = s / n;
  }
  return out;
}

/* one closed body: front and back surfaces meeting at the silhouette */
function buildGeometry(img) {
  const rows = 300, cols = Math.max(40, Math.round(rows * img.width / img.height));
  const cv = document.createElement("canvas"); cv.width = cols; cv.height = rows;
  const cx = cv.getContext("2d", { willReadFrequently: true }); cx.drawImage(img, 0, 0, cols, rows);
  const px = cx.getImageData(0, 0, cols, rows).data, n = cols * rows, mask = new Uint8Array(n);
  for (let i = 0; i < n; i++) mask[i] = px[i * 4 + 3] > 110 ? 1 : 0;
  const H = 2, cell = H / (rows - 1), W = cell * (cols - 1);
  const dt = distance(mask, cols, rows);
  const S = 0.12, edge = Math.sqrt(0.5 * cell * S);
  let z = new Float32Array(n);
  for (let i = 0; i < n; i++) if (mask[i]) z[i] = Math.max(0, Math.sqrt(dt[i] * cell * S) - edge);
  z = blurInside(z, mask, cols, rows, 2);
  for (let i = 0; i < n; i++) if (mask[i] && dt[i] <= 1.01) z[i] = 0;
  const pos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), idx = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = y * cols + x, X = x * cell - W / 2, Y = H / 2 - y * cell, u = x / (cols - 1), v = 1 - y / (rows - 1);
    pos.set([X, Y, z[i]], i * 3); uv.set([u, v], i * 2);
    pos.set([X, Y, -z[i]], (n + i) * 3); uv.set([1 - u, v], (n + i) * 2);
  }
  const front = [], back = [];
  for (let y = 0; y < rows - 1; y++) for (let x = 0; x < cols - 1; x++) {
    const a = y * cols + x, b = a + 1, c = a + cols, d = c + 1;
    if (!(mask[a] && mask[b] && mask[c] && mask[d])) continue;
    front.push(a, c, b, b, c, d);
    back.push(n + a, n + b, n + c, n + b, n + d, n + c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(front.concat(back));
  g.addGroup(0, front.length, 0); g.addGroup(front.length, back.length, 1);
  g.computeVertexNormals();
  return { g, aspect: W / H };
}

export function mount(host, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const cvs = renderer.domElement; cvs.className = "s3-gl"; cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; host.appendChild(cvs);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  cam.position.set(0, 0.05, 5.3); cam.lookAt(0, 0.02, 0);
  scene.add(new THREE.HemisphereLight(0xfff2dc, 0x2a2f3c, 1.05));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.3); key.position.set(2.2, 3, 3.2); scene.add(key);
  const fill = new THREE.DirectionalLight(0xc8d6ff, 0.55); fill.position.set(-3, 1, 2); scene.add(fill);
  const rimL = new THREE.DirectionalLight(0xffc27a, 2.2); rimL.position.set(-3.2, 2, -2.5); scene.add(rimL);
  const rimR = new THREE.DirectionalLight(0xffd9a0, 1.6); rimR.position.set(3.2, 1.5, -2.5); scene.add(rimR);
  const top = new THREE.SpotLight(0xfff0d0, 14, 12, 0.5, 0.6, 1.2); top.position.set(0, 5, 1.2); top.target.position.set(0, 0, 0); scene.add(top, top.target);
  const pivot = new THREE.Group(); scene.add(pivot);
  const loader = new THREE.TextureLoader();
  const mkMat = () => new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.04, alphaTest: 0.5, side: THREE.FrontSide });
  const mats = [mkMat(), mkMat()];
  let mesh = null, angle = 0, tok = 0, dirty = true, alive = true;
  const tex = (src) => new Promise((ok, no) => loader.load(src, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); ok(t); }, undefined, no));
  function size() {
    const r = host.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false); cam.aspect = w / h;
    /* keep the whole body in view on narrow screens too */
    const fitH = 2.35, fitW = 1.25;
    const dH = (fitH / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), dW = (fitW / 2) / (Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect);
    cam.position.z = Math.max(dH, dW); cam.updateProjectionMatrix(); dirty = true;
  }
  async function load(front, back) {
    const my = ++tok;
    const [img, tf, tb] = await Promise.all([loadImg(front), tex(front), tex(back || front)]);
    if (my !== tok || !alive) return;
    const { g } = buildGeometry(img);
    mats[0].map && mats[0].map.dispose(); mats[1].map && mats[1].map.dispose();
    mats[0].map = tf; mats[1].map = tb; mats[1].color.setScalar(back ? 1 : 0.3);
    mats.forEach((m) => (m.needsUpdate = true));
    if (mesh) { pivot.remove(mesh); mesh.geometry.dispose(); }
    mesh = new THREE.Mesh(g, mats); pivot.add(mesh); dirty = true;
    opt.onReady && opt.onReady();
  }
  const ro = new ResizeObserver(size); ro.observe(host); size();
  return {
    load,
    set(deg) { if (deg !== angle) { angle = deg; dirty = true; } },
    render() { if (!dirty || !mesh) return; pivot.rotation.y = THREE.MathUtils.degToRad(angle); renderer.render(scene, cam); dirty = false; },
    destroy() { alive = false; ro.disconnect(); if (mesh) mesh.geometry.dispose(); mats.forEach((m) => { m.map && m.map.dispose(); m.dispose(); }); renderer.dispose(); cvs.remove(); }
  };
}
