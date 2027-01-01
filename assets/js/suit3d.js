/* Real 3D suit for the 360 viewer.
   Model: "Man Black Business Suit" by Style3D CG (sketchfab.com/Style3DMeta), CC-BY-4.0.
   The suit fabric is recoloured per product in the shader; shirt, tie and buttons keep their own colours. */
import * as THREE from "../vendor/three.module.min.js";
import { GLTFLoader } from "../vendor/GLTFLoader.js";
import { MeshoptDecoder } from "../vendor/meshopt_decoder.module.js";

const BASE_LUM = 0.0153; // average linear luminance of the model's dark fabric
const TIE = [0.435, 0.485, 0.53, 0.74]; // uv box of the tie in the fabric texture

export function mount(host, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  const cvs = renderer.domElement; cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; host.appendChild(cvs);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(26, 1, 0.05, 50);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2d33, 1.3));
  const key = new THREE.DirectionalLight(0xfff8f0, 2.3); key.position.set(1.6, 2.4, 3.2); scene.add(key);
  const fill = new THREE.DirectionalLight(0xdfe6f5, 0.9); fill.position.set(-3, 0.6, 2.4); scene.add(fill);
  const rimL = new THREE.DirectionalLight(0xfff0dc, 3.0); rimL.position.set(-2.6, 1.8, -3); scene.add(rimL);
  const rimR = new THREE.DirectionalLight(0xfff6ea, 2.4); rimR.position.set(2.6, 1.2, -3); scene.add(rimR);
  const pivot = new THREE.Group(); scene.add(pivot);

  const tint = { value: new THREE.Color(0x141414) }, lining = [];
  let angle = 0, dirty = true, ready = false, alive = true, H = 1.8;

  function fabric(m) {
    m.metalness = 0; m.roughness = 0.82;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTint = tint;
      sh.fragmentShader = "uniform vec3 uTint;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        {
          vec3 b = diffuseColor.rgb; float l = dot(b, vec3(0.2126, 0.7152, 0.0722));
          float suit = 1.0 - smoothstep(0.06, 0.2, l);
          #ifdef USE_MAP
          vec2 u = vMapUv; suit *= 1.0 - step(${TIE[0]}, u.x) * step(u.x, ${TIE[1]}) * step(${TIE[2]}, u.y) * step(u.y, ${TIE[3]});
          #endif
          vec3 t = uTint * clamp(l / ${BASE_LUM.toFixed(4)}, 0.55, 1.6);
          diffuseColor.rgb = mix(b, t, suit);
        }`);
    };
    m.needsUpdate = true;
  }

  const loaded = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(opt.model).then((g) => {
    if (!alive) return;
    const root = g.scene;
    root.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (m.name === "uniform_1001") fabric(m);
      else if (/blinn/i.test(m.name)) { m.metalness = 0; m.roughness = 0.85; lining.push(m); }
      if (m.map) m.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    });
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const s = 1.8 / size.y; root.scale.setScalar(s); root.position.set(-c.x * s, -c.y * s, -c.z * s);
    H = 1.8; pivot.add(root); ready = true; fit(); color(tint.value.getHexString());
  });

  function color(hex) {
    tint.value.set("#" + String(hex).replace("#", "")); // Color.set already stores it in linear space
    const L = 0.2126 * tint.value.r + 0.7152 * tint.value.g + 0.0722 * tint.value.b;
    if (L > 0.5) tint.value.multiplyScalar((0.5 + (L - 0.5) * 0.6) / L); // keep light cloth from blowing out under the lamps
    const lin = tint.value.clone().multiplyScalar(0.55);
    lining.forEach((m) => m.color.copy(lin));
    dirty = true;
  }
  function fit() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    const v = THREE.MathUtils.degToRad(cam.fov / 2), dH = (H * 0.56) / Math.tan(v), dW = (0.7 * 0.62) / (Math.tan(v) * cam.aspect);
    cam.position.set(0, 0.04, Math.max(dH, dW)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); dirty = true;
  }
  const ro = new ResizeObserver(fit); ro.observe(host); fit();

  return {
    loaded,
    color(hex) { color(hex); },
    set(deg) { if (deg !== angle) { angle = deg; dirty = true; } },
    render() { if (!dirty || !ready) return; pivot.rotation.y = THREE.MathUtils.degToRad(angle); renderer.render(scene, cam); dirty = false; },
    destroy() { alive = false; ro.disconnect(); renderer.dispose(); cvs.remove(); },
  };
}
