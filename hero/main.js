import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const cv = document.querySelector('#chair'), stage = cv.parentElement, film = document.querySelector('#film'); // the chair on the Contact page turns as the page scrolls
const at = f => new URL('./3d/' + f, import.meta.url).href;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const B = (x, y, z) => new T.Vector3(x, z, -y); // model space is z-up
const rad = d => d * Math.PI / 180, clamp = v => Math.max(0, Math.min(1, v));

// smooth keyed values: [[progress, value or array], ...] with monotone cubic easing
function key(p, k) {
  const arr = Array.isArray(k[0][1]), get = i => arr ? k[i][1] : [k[i][1]], n = k.length;
  p = Math.max(k[0][0], Math.min(k[n - 1][0], p)); let i = 0; while (i < n - 2 && p > k[i + 1][0]) i++;
  const h = k[i + 1][0] - k[i][0], t = (p - k[i][0]) / h, out = get(0).map((_, c) => {
    const d = j => (get(j + 1)[c] - get(j)[c]) / (k[j + 1][0] - k[j][0]);
    const m = j => { if (j === 0 || j === n - 1) return 0; const a = d(j - 1), b = d(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
    const a = get(i)[c], b = get(i + 1)[c], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b + (t3 - t2) * h * m(i + 1);
  });
  return arr ? out : out[0];
}

let gl; try { gl = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { stage.classList.add('flat'); throw e; }
gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .05, 60);
// the light the chair reflects: a white studio with large soft panels and dark edges for contrast
function studio() {
  const s = new T.Scene(), box = (w, h, x, y, z, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, .8, 0); s.add(m); };
  const room = new T.Mesh(new T.SphereGeometry(12, 32, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.26,.28,.32),vec3(.44,.48,.55),smoothstep(-.3,.5,h));gl_FragColor=vec4(c,1.);}' })); s.add(room);
  box(5, 3, 0, 6, 1, '#ffffff', 5.5); box(2, 5, -6, 2.6, 2.5, '#f4f8ff', 6); box(.5, 5, 5.4, 2.4, 3.4, '#ffffff', 7); box(4, 1, 0, 2.8, -6.5, '#ffffff', 3.5);
  box(1.6, 5, -3.2, 2, 6, '#20262e', .5); box(1.2, 5, 6.4, 2, -1.2, '#20262e', .5); box(8, .5, 0, .2, 7, '#30363e', .5);
  const g = new T.PMREMGenerator(gl), t = g.fromScene(s, .015).texture; return t;
}
scene.environment = studio(); scene.environmentIntensity = .74;

const sun = new T.DirectionalLight('#fff0dc', 2.7); sun.position.set(-3.6, 5.2, 3.9); sun.target.position.set(0, .3, 0); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -3.4, right: 3.4, top: 3.2, bottom: -3.2, near: .5, far: 15 }); sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0002; sun.shadow.normalBias = .025; sun.shadow.radius = 3.2; scene.add(sun, sun.target);

const tl = new T.TextureLoader();
const grain = tl.load(at('leather.webp'), () => draw()); grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.repeat.set(9, 9); grain.anisotropy = 16;
const floorAO = tl.load(at('floor.webp'), () => draw());
// seamless floor: takes real shadows plus baked contact shade, fades into the background
const floorMat = new T.ShaderMaterial({
  lights: true, transparent: true, depthWrite: false, uniforms: T.UniformsUtils.merge([T.UniformsLib.lights, { ao: { value: null }, tone: { value: new T.Color('#2b3648') } }]),
  vertexShader: `#include <common>
#include <shadowmap_pars_vertex>
varying vec3 w;void main(){vec3 objectNormal=normal;vec3 transformedNormal=normalMatrix*objectNormal;vec4 worldPosition=modelMatrix*vec4(position,1.);w=worldPosition.xyz;gl_Position=projectionMatrix*viewMatrix*worldPosition;
#include <shadowmap_vertex>
}`,
  fragmentShader: `#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
uniform sampler2D ao;uniform vec3 tone;varying vec3 w;void main(){vec2 q=w.xz/5.+.5;float a=(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)?texture2D(ao,vec2(q.x,1.-q.y)).r:1.;float s=getShadowMask();float k=1.-(mix(.80,1.,s)*mix(.42,1.,a));gl_FragColor=vec4(tone,k*smoothstep(4.6,2.2,length(w.xz)));
#include <colorspace_fragment>
}` });
floorMat.uniforms.ao.value = floorAO;
const floor = new T.Mesh(new T.PlaneGeometry(12, 12), floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const blob = new T.Mesh(new T.PlaneGeometry(1.1, 1.1), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){float r=length(u);gl_FragColor=vec4(.17,.21,.28,.34*pow(max(0.,1.-r),1.6));\n#include <colorspace_fragment>\n}' })); blob.rotation.x = -Math.PI / 2; blob.position.y = .0005; scene.add(blob);
// baked shade only dims bounced light, never the sun
const shade = (m, pow = 1) => { m.vertexColors = false; m.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 color;varying float vAO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAO=color.r;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAO;').replace('#include <aomap_fragment>', `float bk=pow(clamp(vAO,.12,1.),${pow.toFixed(2)});reflectedLight.indirectDiffuse*=bk;reflectedLight.indirectSpecular*=mix(.25,1.,bk);\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect*=mix(.25,1.,bk);\n#endif`);
}; return m; };
const P = o => shade(new T.MeshPhysicalMaterial(o), 1.1);
const M = {
  lea: P({ color: '#121d44', roughness: .46, normalMap: grain, normalScale: new T.Vector2(.8, .8), clearcoat: .2, clearcoatRoughness: .38, sheen: .18, sheenRoughness: .5, sheenColor: new T.Color('#5c6ea6') }),
  lea2: P({ color: '#182350', roughness: .5 }), thr: P({ color: '#98a4c0', roughness: .8 }),
  shell: P({ color: '#dde2e7', roughness: .32, clearcoat: .9, clearcoatRoughness: .08 }), dark: P({ color: '#191e27', roughness: .4, clearcoat: .4 }),
  brass: P({ color: '#b9c0c8', roughness: .2, metalness: 1 }), steel: P({ color: '#d5dade', roughness: .16, metalness: 1 }), satin: P({ color: '#c3c9cf', roughness: .34, metalness: 1 }),
  hose: P({ color: '#8f99a6', roughness: .55 }), rub: P({ color: '#20252e', roughness: .7 }), glass: P({ color: '#ffffff', roughness: .04, transparent: true, opacity: .28, clearcoat: 1 }),
  screen: new T.MeshBasicMaterial({ color: '#3f6fd8' }), led: new T.MeshBasicMaterial({ color: '#fff' }), dot: new T.MeshBasicMaterial({ color: '#7fa6f2' })
};

const G = {}, UP = new T.Vector3(0, 1, 0), v = new T.Vector3(), tgt = new T.Vector3(); let ready = false, W = 1, H = 1;
const lampGlow = new T.SpotLight('#fff3df', 0, 4, rad(24), .55, 2); scene.add(lampGlow, lampGlow.target);

// where the camera stands [x, y, z], what it looks at, lens angle, picture offset; model space, keyed by scroll
const WIDE = {
  pos: [[0, [-3.2, -4.2, 1.5]], [.5, [-1.6, -5.2, 1.25]], [1, [.5, -5.4, 1.1]]], at: [[0, [-.1, 0, .9]], [1, [-.05, 0, .84]]],
  fov: [[0, 26.5], [1, 26.5]], off: [[0, [.075, .03]], [1, [.19, .03]]]
};
const TALL = {
  pos: [[0, [-3.9, -5.2, 1.75]], [.5, [-2, -6.6, 1.6]], [1, [.6, -7, 1.5]]], at: [[0, [-.1, .1, .95]], [1, [-.12, 0, .86]]],
  fov: [[0, 47], [1, 41]], off: [[0, [0, -.06]], [1, [0, .15]]]
};
let intro = calm ? 0 : 1, mx = 0, my = 0, sx = 0, sy = 0;
function pose(p) {
  G.back.rotation.z = -rad(key(p, [[0, 60], [1, 30]])); G.head.rotation.z = -rad(key(p, [[0, -10], [.4, 2], [1, 4]]));
  G.tilt.rotation.z = -rad(key(p, [[0, 0], [.4, -8], [1, -8]])); G.lift.position.y = key(p, [[0, 0], [.4, .07], [1, .07]]);
  G.da.rotation.y = rad(key(p, [[0, 10], [.33, 6], [.66, 4], [1, 2]])); G.tb.rotation.y = rad(key(p, [[0, -12], [1, -20]]));
  G.la.rotation.y = rad(key(p, [[0, -96], [.4, -112], [1, -122]])); G.lb.rotation.y = rad(key(p, [[0, -14], [1, -24]]));
  const st = key(p, [[0, [-1.25, -.55, 0]], [1, [-1.3, -.5, 40]]]); G.stool.visible = blob.visible = W / H >= .9; G.stool.position.copy(B(st[0], st[1], 0)); G.stool.rotation.y = rad(st[2]); blob.position.x = st[0]; blob.position.z = -st[1];
  scene.updateMatrixWorld(); v.copy(B(.5, 0, -.2)); G.lb.localToWorld(v); G.hd.position.copy(v).y -= .09;
  tgt.copy(B(...key(p, [[0, [-.4, 0, .9]], [.5, [-.95, 0, .85]], [1, [-1, 0, .82]]])));
  G.hd.quaternion.setFromUnitVectors(UP, v.copy(G.hd.position).sub(tgt).normalize());
  const on = key(p, [[0, 0], [.5, 0], [1, 1]]); M.led.color.setScalar(.62 + .9 * on); lampGlow.intensity = 9 * on; lampGlow.position.copy(G.hd.position); lampGlow.target.position.copy(tgt);
  const tall = W / H < .9, R = tall ? TALL : WIDE, a = key(p, R.pos), o = key(p, R.off), fit = !tall ? Math.max(1, 1.62 / (W / H)) : Math.max(1, .5 / (W / H));
  cam.position.copy(B(...a)); tgt.copy(B(...(key(p, R.at)))); v.copy(cam.position).sub(tgt).multiplyScalar(fit).applyAxisAngle(UP, -sx * .09 - intro * .5).multiplyScalar(1 + intro * .16); v.y += sy * .12 + intro * .35; cam.position.copy(tgt).add(v); cam.lookAt(tgt);
  cam.fov = key(p, R.fov); cam.aspect = W / H; cam.setViewOffset(W, H, -o[0] * W * Math.min(1, 1.78 * H / W), -o[1] * H, W, H);
}
let now = 0, want = 0, busy = false;
let posed = -1;
function draw() {
  if (!ready) return; pose(now); if (posed !== now) { gl.shadowMap.needsUpdate = true; posed = now; } gl.render(scene, cam);
}
// full sharpness whenever the picture is still; a slower machine drops resolution only while it moves
let t0 = 0, ratio = 1, full = 1, slow = 0, frames = 0;
const res = r => { if (r !== ratio) { ratio = r; gl.setPixelRatio(r); gl.setSize(W, H, false); } };
// a 30 frames a second screen is not a slow machine: keep a lower resolution only if it makes frames come faster
let trial = 0, before = 0, keep = false;
function pace(raw) {
  if (++frames < 5 || keep) return; slow += (raw - slow) * .12;
  if (trial) { if (++trial > 24) { if (slow > before * .85) { keep = true; res(full); } trial = 0; } }
  else if (slow > 27 && ratio > 1) { before = slow; trial = 1; res(Math.max(1, ratio * .7)); }
}
function step(t) {
  const raw = t - t0 || 16, dt = Math.min(50, raw); t0 = t; pace(raw); const k = 1 - Math.exp(-dt / 110), k2 = 1 - Math.exp(-dt / 260);
  now += (want - now) * k; sx += (mx - sx) * k2; sy += (my - sy) * k2;
  intro *= 1 - (1 - Math.exp(-dt / 420)); if (intro < .002) intro = 0;
  const rest = !intro && Math.abs(want - now) < 1e-5 && Math.abs(mx - sx) + Math.abs(my - sy) < 1e-3; if (rest) { now = want; res(full); } draw();
  if (rest) busy = false; else requestAnimationFrame(step);
}
const wake = () => { if (!busy && ready) { busy = true; frames = trial = 0; slow = 17; t0 = performance.now(); requestAnimationFrame(step); } };
const read = () => { const w = calm ? 0 : clamp(-film.getBoundingClientRect().top / (film.offsetHeight - 2 * stage.offsetHeight)); if (w === want && w === now && !intro) return; want = w; wake(); };
function size() { W = stage.clientWidth; H = stage.clientHeight; posed = -1; full = ratio = Math.min(Math.max(devicePixelRatio, 2), 2.5); gl.setPixelRatio(full); gl.setSize(W, H, false); read(); draw(); }
addEventListener('scroll', read, { passive: true }); new ResizeObserver(size).observe(stage);
if (!calm && matchMedia('(pointer:fine)').matches) stage.addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; wake(); });

new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(at('chair.glb')).then(g => {
  g.scene.traverse(o => { G[o.name] = o; if (o.isMesh) { o.material = M[o.material.name] || M.shell; o.castShadow = o.material !== M.glass; o.receiveShadow = true; o.frustumCulled = false; } });
  scene.add(g.scene); ready = true; size(); read(); now = want; draw(); wake(); stage.classList.add('live'); window.__hero = { set(p) { now = want = p; sx = sy = mx = my = intro = 0; res(full); draw(); }, gl, G };
}).catch(() => stage.classList.add('flat'));
