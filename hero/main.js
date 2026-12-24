import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const cv = document.querySelector('#chair'), stage = cv.parentElement, film = document.querySelector('.film'), view = cv.dataset.view; // film (home), tools (specialists), seat (visit)
const at = f => new URL('./3d/' + f, import.meta.url).href;
const caps = [...document.querySelectorAll('.cap')], hint = document.querySelector('.hint');
if (film && matchMedia('(prefers-reduced-motion:reduce)').matches) film.classList.add('still');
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

let gl; try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { stage.classList.add('flat'); throw e; }
gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .05, 60);
// a quiet plaster wall with morning light falling through a tall window
const wall = new T.Mesh(new T.SphereGeometry(8, 64, 48), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `varying vec3 w;
float bx(vec2 p,vec2 c,vec2 h,float s){vec2 d=smoothstep(h+s,h-s,abs(p-c));return d.x*d.y;}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 d=normalize(w);float a=atan(d.x,-d.z);float y=w.y;
vec3 lo=vec3(.735,.765,.80),hi=vec3(.60,.645,.70);vec3 c=mix(lo,hi,smoothstep(-.6,4.6,y));
c*=1.-.13*smoothstep(.4,1.9,abs(a+.35));
vec2 p=vec2(a*8.+y*.42,y);float l=0.;for(int i=0;i<3;i++)for(int j=0;j<3;j++)l+=bx(p,vec2(-6.9+float(i)*1.34,.95+float(j)*1.42),vec2(.60,.64),.035+.02*float(j));
c=mix(c,vec3(1.0,.965,.905),l*.62);
c+=(hs(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` })); wall.renderOrder = -2; scene.add(wall);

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

// where the camera stands [x, y, z], what it looks at, lens angle, picture offset; model space
const WIDE = {
  pos: [[0, [3.5, -4.1, 1.35]], [.33, [.3, -5.4, 1.0]], [.66, [-1.55, -1.25, 1.25]], [1, [-2.3, -2.9, 2.75]]],
  at: [[0, [-.1, .0, .86]], [.33, [-.05, 0, .82]], [.66, [-.62, -.02, .78]], [1, [-.12, .12, .72]]],
  fov: [[0, 27.5], [.33, 26], [.66, 24], [1, 32]], off: [[0, [.2, .035]], [.33, [.06, .06]], [.66, [.17, 0]], [1, [.18, 0]]]
};
const TALL = {
  pos: [[0, [4.5, -5.4, 1.7]], [.33, [.5, -8.4, 1.5]], [.66, [.75, -2.0, 1.95]], [1, [-3.2, -4.0, 4.0]]],
  at: [[0, [.12, .1, .9]], [.33, [-.12, 0, .85]], [.66, [-.8, 0, .74]], [1, [-.15, .15, .8]]],
  fov: [[0, 30], [.33, 30], [.66, 32], [1, 38]], off: [[0, [0, .2]], [.33, [0, .1]], [.66, [0, .19]], [1, [0, .21]]]
};
// the other pages hold one still view each
const STILL = {
  tools: { p: .3, wide: { pos: [.1, 2.5, 1.5], at: [.75, .65, 1.03], fov: 25.5, off: [.18, .03] }, tall: { pos: [.35, 2.7, 1.75], at: [.72, .62, .98], fov: 33, off: [0, .15] } },
  seat: { p: 0, wide: { pos: [-3.2, -4.2, 1.5], at: [-.1, 0, .9], fov: 25.5, off: [.2, .045] }, tall: { pos: [-3.9, -5.2, 1.75], at: [-.1, .1, .95], fov: 29.5, off: [0, .195] } }
}[view];
let intro = calm ? 0 : 1, mx = 0, my = 0, sx = 0, sy = 0;
function pose(p) {
  G.back.rotation.z = -rad(key(p, [[0, 60], [.33, 26], [.66, 9], [1, 9]])); G.head.rotation.z = -rad(key(p, [[0, -10], [.4, 2], [1, 4]]));
  G.tilt.rotation.z = -rad(key(p, [[0, 0], [.4, -8], [1, -8]])); G.lift.position.y = key(p, [[0, 0], [.4, .07], [1, .07]]);
  G.da.rotation.y = rad(key(p, [[0, 10], [.33, 6], [.66, 4], [1, 2]])); G.tb.rotation.y = rad(key(p, [[0, -12], [1, -20]]));
  G.la.rotation.y = rad(key(p, [[0, -96], [.4, -112], [1, -122]])); G.lb.rotation.y = rad(key(p, [[0, -14], [1, -24]]));
  const st = key(p, [[0, [-1.25, -.55, 0]], [.33, [-1.3, -.5, 40]], [.62, [-2.7, 1.3, 160]], [1, [-1.5, .06, 260]]]); G.stool.position.copy(B(st[0], st[1], 0)); G.stool.rotation.y = rad(st[2]); blob.position.x = st[0]; blob.position.z = -st[1];
  scene.updateMatrixWorld(); v.copy(B(.5, 0, -.2)); G.lb.localToWorld(v); G.hd.position.copy(v).y -= .09;
  tgt.copy(B(...key(p, [[0, [-.4, 0, .9]], [.5, [-.95, 0, .85]], [1, [-1, 0, .82]]])));
  G.hd.quaternion.setFromUnitVectors(UP, v.copy(G.hd.position).sub(tgt).normalize());
  const on = key(p, [[0, 0], [.62, 0], [.8, 1], [1, 1]]); M.led.color.setScalar(.62 + .9 * on); lampGlow.intensity = 9 * on; lampGlow.position.copy(G.hd.position); lampGlow.target.position.copy(tgt);
  const tall = W / H < .9, R = tall ? TALL : WIDE, S = STILL && STILL[tall ? 'tall' : 'wide'], a = S ? S.pos : key(p, R.pos), o = S ? S.off : key(p, R.off), fit = !tall ? Math.max(1, 1.62 / (W / H)) : Math.max(1, .5 / (W / H));
  cam.position.copy(B(...a)); tgt.copy(B(...(S ? S.at : key(p, R.at)))); v.copy(cam.position).sub(tgt).multiplyScalar(fit).applyAxisAngle(UP, -sx * .09 - intro * .5).multiplyScalar(1 + intro * .16); v.y += sy * .12 + intro * .35; cam.position.copy(tgt).add(v); cam.lookAt(tgt);
  const f = S ? S.fov : key(p, R.fov), z = room ? key(p, room) : 1, oy = z < 1 ? foot - .5 - z * (foot - .5 - o[1]) : o[1];
  cam.fov = 2 * Math.atan(Math.tan(rad(f) / 2) / z) / rad(1); cam.aspect = W / H; cam.setViewOffset(W, H, -o[0] * W * Math.min(1, 1.78 * H / W), -oy * H, W, H);
}
let now = 0, want = 0, busy = false;
const when = [[-1, -1, .1, .2], [.26, .33, .42, .5], [.58, .65, .74, .82], [.88, .96, 2, 3]];
let posed = -1;
function draw() {
  if (!ready) return; pose(now); if (posed !== now) { gl.shadowMap.needsUpdate = true; posed = now; } gl.render(scene, cam);
  caps.forEach((c, i) => { const [a, b, d, e] = when[i], o = Math.min(i ? clamp((now - a) / (b - a)) : 1, clamp((e - now) / (e - d))); c.style.opacity = o; c.style.visibility = o > .01 ? 'visible' : 'hidden'; c.style.setProperty('--y', `${((now < d ? 1 - o : o - 1) * 40).toFixed(1)}px`); });
  if (hint) hint.style.opacity = clamp(1 - now / .06);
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
const read = () => { const w = STILL ? STILL.p : calm ? 0 : clamp(-film.getBoundingClientRect().top / (film.offsetHeight - stage.offsetHeight)); if (w === want && w === now && !intro) return; want = w; wake(); };
// on phones the chair shrinks just enough to stand clear of the words above it
let room = null, foot = 1;
function measure() {
  room = null; if (W / H >= .9 || innerWidth > 900) return;
  const base = Math.min(H, innerHeight) - 64, z = (text, top) => Math.min(1, Math.max(.5, (base - text - 16) / (base - top * H))); foot = base / H;
  if (STILL) { const y = stage.getBoundingClientRect().top, els = [...stage.closest('section').querySelectorAll('.copy > *, .status')].filter(e => e.offsetHeight); room = [[0, z(Math.max(...els.map(e => e.getBoundingClientRect().bottom - y)), view === 'tools' ? .5 : .41)], [1, 1]]; if (view === 'tools') room[1][1] = room[0][1]; }
  else { const end = i => caps[i].offsetTop + caps[i].offsetHeight; room = [[0, z(end(0), .42)], [.33, z(end(1), .36)], [.66, 1], [1, z(end(3), .42)]]; }
}
document.fonts?.ready.then(() => ready && size());
function size() { W = stage.clientWidth; H = stage.clientHeight; posed = -1; full = ratio = Math.min(Math.max(devicePixelRatio, 2), 2.5); gl.setPixelRatio(full); gl.setSize(W, H, false); measure(); read(); draw(); }
addEventListener('scroll', read, { passive: true }); new ResizeObserver(size).observe(stage);
if (!calm && matchMedia('(pointer:fine)').matches) stage.addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; wake(); });

new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(at('chair.glb')).then(g => {
  g.scene.traverse(o => { G[o.name] = o; if (o.isMesh) { o.material = M[o.material.name] || M.shell; o.castShadow = o.material !== M.glass; o.receiveShadow = true; o.frustumCulled = false; } });
  scene.add(g.scene); if (view === 'tools') G.stool.visible = blob.visible = false; ready = true; size(); read(); now = want; draw(); wake(); stage.classList.add('live'); window.__hero = { STILL,  set(p) { now = want = p; sx = sy = mx = my = intro = 0; res(full); draw(); }, gl, G };
}).catch(() => stage.classList.add('flat'));
