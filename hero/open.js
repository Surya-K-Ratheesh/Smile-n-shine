// The home page opening: one camera move, drawn with WebGL2 and driven by the scroll.
const film = document.querySelector('.film'), stage = film.querySelector('.stage'), cv = document.querySelector('#open'), next = film.nextElementSibling;
const top = document.querySelector('.top'), caps = [...film.querySelectorAll('.cap')], hint = film.querySelector('.hint'), words = JSON.parse(cv.dataset.words);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; if (calm) film.classList.add('still');
const url = f => new URL('./open/' + f, import.meta.url).href;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, glide = (a, b, t) => a * (b / a) ** t; // glide: even-feeling zoom
const span = (p, a, b) => clamp((p - a) / (b - a)), soft = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3, inout = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

const g = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
if (!g) { stage.classList.add('flat'); throw new Error('no webgl2'); }
const compile = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); return o; };
const VS = `#version 300 es
in vec2 q;uniform vec4 box;uniform mat4 m;uniform vec3 view;out vec2 l;
void main(){l=mix(box.xy,box.zw,q);vec4 w=m*vec4(l,0,1);gl_Position=vec4(w.x*2./view.x,-w.y*2./view.y,0,(view.z-w.z)/view.z);}`;
// hole: tooth-shaped window. xy centre in screen px, z tile size, w tilt; z=0 means no window
const HEAD = `#version 300 es
precision highp float;in vec2 l;out vec4 o;uniform vec3 view;uniform float dpr;uniform vec4 hole;uniform sampler2D tooth;
vec2 at(){return vec2(gl_FragCoord.x/dpr-view.x*.5,view.y*.5-gl_FragCoord.y/dpr);}
float sd(){vec2 d=at()-hole.xy;float c=cos(hole.w),s=sin(hole.w);d=vec2(c*d.x+s*d.y,c*d.y-s*d.x)/hole.z;return (texture(tooth,d+vec2(.5,.493)).r-.5)*.5*hole.z;}
float cut(){return hole.z<=0.?1.:clamp(sd()*dpr+.5,0.,1.);}
float grain(){return fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;}`;
const FS = {
  sky: `uniform vec4 sun;uniform float day;
void main(){vec2 p=at();float y=clamp(p.y/view.y+.5,0.,1.);
vec3 a=mix(vec3(.36,.60,.90),vec3(.66,.81,.97),smoothstep(0.,.55,y));a=mix(a,vec3(1.,.835,.73),smoothstep(.42,1.,y));
vec3 b=mix(vec3(.79,.875,.965),vec3(.955,.97,.985),smoothstep(.0,1.,y));vec3 c=mix(a,b,day);
float d=length(p-sun.xy),r=sun.z;c=mix(c,vec3(1.,.87,.74),exp(-max(d-r,0.)/(r*.6))*.55*sun.w);c=mix(c,mix(vec3(1.,.80,.56),vec3(1.,.63,.47),smoothstep(-r,r,p.y-sun.y)),smoothstep(r+1.,r-1.,d)*sun.w);
o=vec4(min(c,1.)+grain()/255.,1.)*cut();}`,
  pic: `uniform sampler2D tex;uniform float a;uniform vec3 lift;
void main(){vec2 u=vec2(l.x,l.y);vec4 c=texture(tex,u);c.rgb=c.rgb*(1.+lift.x);o=c*a*cut();}`,
  panel: `uniform sampler2D tex;uniform vec2 c[4];uniform vec4 uv;uniform vec4 k;uniform float ready;
float edge(vec2 p,vec2 a,vec2 b){vec2 e=normalize(b-a);return e.x*(p.y-a.y)-e.y*(p.x-a.x);}
void main(){float d=min(min(edge(l,c[0],c[1]),edge(l,c[1],c[2])),min(edge(l,c[2],c[3]),edge(l,c[3],c[0])))-k.x;
if(k.z<0.){float s=smoothstep(-k.y,k.y*.55,d);o=vec4(.05,.09,.22,1.)*s*-k.z;return;}
float w=max(fwidth(d),1e-4);float inside=clamp(d/w+.5,0.,1.);float white=k.y<=0.?0.:1.-clamp((d-k.y)/w+.5,0.,1.);
vec3 t=mix(vec3(.80,.86,.93),texture(tex,(l-uv.xy)*uv.zw+.5).rgb,ready);float lum=dot(t,vec3(.3,.59,.11));t=mix(t,mix(vec3(.035,.06,.17),vec3(.30,.44,.80),lum*.72),k.w);
o=vec4(mix(t,vec3(1.),white),1.)*inside*k.z;}`,
  ring: `uniform vec3 k;
void main(){float d=sd();float w=1./dpr;float a=clamp((d+k.x)/w+.5,0.,1.);float n=clamp((d+k.x+k.y)/w+.5,0.,1.);
float s=smoothstep(-k.z,0.,d+k.x+k.y)*.34;vec3 c=mix(vec3(.071,.114,.267),vec3(1.),a);o=mix(vec4(.05,.09,.22,1.)*s,vec4(c,1.),n);}`
};
const P = {}; for (const n in FS) {
  const p = g.createProgram(); g.attachShader(p, compile(g.VERTEX_SHADER, VS)); g.attachShader(p, compile(g.FRAGMENT_SHADER, HEAD + FS[n])); g.bindAttribLocation(p, 0, 'q'); g.linkProgram(p);
  const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const a = g.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = g.getUniformLocation(p, a); } P[n] = { p, u };
}
g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
const aniso = g.getExtension('EXT_texture_filter_anisotropic');
function texture(src, mips = true) {
  const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  if (mips) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); } else g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
  return t;
}
const T = {};
const load = async (n, f = n + '.webp', mips) => { const i = new Image(); i.src = url(f); await i.decode(); T[n] = { t: texture(i, mips), w: i.naturalWidth, h: i.naturalHeight }; wake(); };

// the tooth outline is stored as distances, 16 bits split over red and green, so its edge stays clean at any size
async function shape() {
  const i = new Image(); i.src = url('tooth.png'); await i.decode(); const c = document.createElement('canvas'), n = c.width = c.height = i.naturalWidth, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0);
  const d = x.getImageData(0, 0, n, n).data, f = new Float32Array(n * n); for (let k = 0; k < f.length; k++) f[k] = (d[k * 4] * 256 + d[k * 4 + 1]) / 65535;
  const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.texImage2D(g.TEXTURE_2D, 0, g.R16F, n, n, 0, g.RED, g.FLOAT, f); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.LINEAR); T.tooth = { t };
}

// ---- drawing helpers; lengths are CSS pixels measured from the middle of the screen, y down, z towards the viewer
let W = 1, H = 1, D = 1, R = 1, tall = false, hole = [0, 0, 0, 0];
const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const place = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)]; return [s * c * e, s * (a * f + b * d * e), s * (b * f - a * d * e), 0, -s * c * f, s * (a * e - b * d * f), s * (b * e + a * d * f), 0, d, -b * c, a * c, 0, x, y, z, 1]; };
function use(n, m, box, tex, windowed) {
  const { p, u } = P[n]; g.useProgram(p); g.uniform3f(u.view, W, H, D); g.uniformMatrix4fv(u.m, false, m); g.uniform4f(u.box, ...box); if (u.dpr) g.uniform1f(u.dpr, R); if (u.hole) g.uniform4f(u.hole, ...(windowed ? hole : [0, 0, 0, 0]));
  if (u.tooth) { g.uniform1i(u.tooth, 1); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T.tooth?.t || null); } if (u.tex) { g.uniform1i(u.tex, 0); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tex); } return u;
}
const go = () => g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
const full = () => [-W / 2, -H / 2, W / 2, H / 2];
function sky(sun, day, windowed) { const u = use('sky', I, full(), null, windowed); g.uniform4f(u.sun, ...sun); g.uniform1f(u.day, day); go(); }
// a picture whose whole area maps to x,y,w,h
function pic(t, x, y, w, h, a, z = 0, lift = 0, windowed = true) { const m = [w, 0, 0, 0, 0, h, 0, 0, 0, 0, 1, 0, x, y, z, 1], u = use('pic', m, [0, 0, 1, 1], t, windowed); g.uniform1f(u.a, a); g.uniform3f(u.lift, lift, 0, 0); go(); }

// ---- the lead photo, in its own pixels: where its layers sit and where the mouth is
const MAN = [1011, 105, 5277, 6150], FACE = [1950, 900, 3400, 2850], MOUTH = [2690, 1985], HEADTOP = 150;
// ---- the mosaic: corners on a 0..1 frame, [picture, corners, focus x, focus y, zoom]
const WIDE = [
  ['scarf', [0, 0, .238, 0, .226, .5, 0, .468], .5, .42, 1.02], ['aligner', [0, .468, .226, .5, .214, 1, 0, 1], .5, .36, 1.25],
  ['room', [.238, 0, .508, 0, .5, .52, .226, .556], .66, .42, 1.5], ['laugh', [.226, .556, .5, .52, .49, 1, .214, 1], .42, .36, 1.35],
  ['crown', [.508, 0, .764, 0, .776, .49, .5, .45], .56, .5, 1.2], ['curl', [.5, .45, .776, .49, .788, 1, .49, 1], .56, .5, 1.12],
  ['grin', [.764, 0, 1, 0, 1, .52, .776, .56], .5, .33, 1.3], ['braces', [.776, .56, 1, .52, 1, 1, .788, 1], .5, .48, 1.1]];
const TALL = [
  ['scarf', [0, 0, .5, 0, .515, .25, 0, .232], .5, .36, 1.05], ['crown', [.5, 0, 1, 0, 1, .225, .515, .25], .5, .5, 1.1],
  ['curl', [0, .232, .515, .25, .5, .5, 0, .515], .44, .46, 1.05], ['room', [.515, .25, 1, .225, 1, .49, .5, .5], .6, .4, 1.25],
  ['aligner', [0, .515, .5, .5, .488, .755, 0, .735], .38, .32, 1.1], ['laugh', [.5, .5, 1, .49, 1, .765, .488, .755], .6, .34, 1.05],
  ['braces', [0, .735, .488, .755, .5, 1, 0, 1], .5, .48, 1], ['grin', [.488, .755, 1, .765, 1, 1, .5, 1], .5, .36, 1.05]];
// phones: upright photos on a 3 by 3 grid with slightly slanted lines, and the middle left free for the tooth
const GX = [[0, .34, .67, 1], [0, .325, .68, 1], [0, .34, .665, 1], [0, .325, .675, 1]], GY = [[0, 0, 0, 0], [.325, .336, .322, .335], [.665, .656, .67, .66], [1, 1, 1, 1]];
const PHONE = [['scarf', 0, 0, .46, .4, 1.25], ['crown', 0, 1, .56, .5, 1.05], ['curl', 0, 2, .5, .47, 1.3], ['aligner', 1, 0, .5, .38, 1.12], ['room', 1, 2, .68, .5, 1.12], ['laugh', 2, 0, .54, .36, 1.75], ['braces', 2, 1, .56, .5, 1.1], ['grin', 2, 2, .47, .42, 1.75]]
  .map(([n, a, b, ...f]) => [n, [GX[a][b], GY[a][b], GX[a][b + 1], GY[a][b + 1], GX[a + 1][b + 1], GY[a + 1][b + 1], GX[a + 1][b], GY[a + 1][b]], ...f]);
const order = ['laugh', 'crown', 'scarf', 'braces', 'curl', 'aligner', 'grin', 'room'];

let L = {}, type = [];
// where the mouth sits when the lead photo, drawn at scale s, just runs off the bottom of the screen; below 4000 the sweater was extended so there is always enough of it
const floor = s => H / 2 + 14 - (MAN[3] - MOUTH[1]) * s;
function layout() {
  tall = W / H < .9; D = Math.max(W, H) * 1.3; const phone = innerWidth <= 900, foot = phone ? 64 + Math.max(0, H - innerHeight) : 0, short = !tall && H < 560, top = short ? 54 : phone ? 124 : 82;
  if (tall) { const s = Math.min((H - foot - top) * .73 / 3850, W * 1.02 / 2100); L.s0 = s; L.mx = 0; L.my = Math.max(floor(s), H / 2 - foot - 2015 * s + 14); }
  else { const s = Math.min(H * .84, W * .56) / (4000 - HEADTOP); L.s0 = s; L.mx = 0; L.my = H / 2 - 2015 * s + 14; }
  stage.style.setProperty('--foot', foot + 20 + 'px'); L.head = L.my - (MOUTH[1] - HEADTOP) * L.s0;
  caps[1].style.setProperty('--w', tall ? Math.min(W * .9, 900) + 'px' : W * .7 + 'px'); const cap = caps[1].offsetHeight; let fw, fh, cy, ox = 0; const grid = tall && phone; const small = phone || short; L.edge = small ? 1.5 : 5; L.gap = small ? 1.5 : tall ? 2.5 : 4; L.ring = small ? 2.5 : 5; L.shade = small ? [12, .2] : [24, .34];
  if (grid) { const room = H - (foot - 64) - top - cap - 46; fw = Math.min(W - 20, 640); fh = Math.min(fw * 1.26, room); const y0 = top + 12 + Math.max(0, (room - fh) * .4); cy = y0 + fh / 2 - H / 2; L.tile = Math.min(fw * .45, fh * .4); caps[1].style.top = y0 + fh + 16 + 'px'; }
  else if (tall) { fw = W * .84; fh = Math.min(fw * 1.42, H - foot - top - cap - 62); fw = Math.min(fw, fh / 1.2); const y0 = top + 18 + Math.max(0, (H - foot - top - fh - cap - 62) * .4); cy = y0 + fh / 2 - H / 2; L.tile = Math.min(fw * .74, fh * .56); caps[1].style.top = y0 + fh + 20 + 'px'; }
  else if (short) { fh = H - foot - top - 26; fw = fh * 1.8; cy = top + 12 + fh / 2 - H / 2; ox = W / 2 - W * .05 - fw / 2; L.tile = fh * .74; caps[1].style.top = top + 30 + 'px'; }
  else { fh = Math.min(H - top - cap - 74, W * .84 / 1.66); fw = fh * 1.66; cy = top + 8 + fh / 2 - H / 2; L.tile = fh * .7; caps[1].style.top = top + 8 + fh + 26 + 'px'; }
  if (!short) caps[1].style.setProperty('--w', (grid ? Math.min(W - 40, fw) : fw) + 'px'); L.ox = ox;
  Object.assign(L, { fw, fh, cy, panels: (grid ? PHONE : tall ? TALL : WIDE).map(([n, c, fx, fy, z]) => {
    const xs = [c[0], c[2], c[4], c[6]].map(v => (v - .5) * fw + ox), ys = [c[1], c[3], c[5], c[7]].map(v => (v - .5) * fh + cy), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    return { n, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, c: xs.flatMap((v, i) => [v - (x0 + x1) / 2, ys[i] - (y0 + y1) / 2]), fx, fy, z, i: order.indexOf(n) };
  }) });
}
// the clinic's name, set in the site's own type, standing behind the lead photo
function setType() {
  type.forEach(t => g.deleteTexture(t.t)); const c = document.createElement('canvas'), x = c.getContext('2d'), fam = getComputedStyle(document.body).fontFamily, ml = document.documentElement.lang === 'ml', wt = 680;
  const probe = words.map(w => { x.font = `${wt} 100px ${fam}`; if ('letterSpacing' in x) x.letterSpacing = ml ? '0px' : '-5px'; return x.measureText(w).width / 100; });
  const left = W / 2 - 900 * L.s0 - W * .035, size = tall ? Math.min((W - 36) / Math.max(...probe), (ml ? .125 : .17) * H) : Math.min(left * 1.06 / Math.max(...probe), H * .32);
  type = words.map((w, i) => {
    const over = Math.min(1.5, 3600 / (size * R * probe[i])), px = size * R * over; x.font = `${wt} ${px}px ${fam}`; const cw = Math.ceil(probe[i] * px + px * .3), ch = Math.ceil(px * 1.6); c.width = cw; c.height = ch;
    x.font = `${wt} ${px}px ${fam}`; if ('letterSpacing' in x) x.letterSpacing = ml ? '0px' : -.05 * px + 'px'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillText(w, px * .15, px * 1.1); const k = 1 / (R * over), tw = probe[i] * size;
    const cx = tall ? (i ? W / 2 - 18 - tw / 2 : -W / 2 + 18 + tw / 2) : (i ? 1 : -1) * (W * .465 - tw / 2);
    const roof = caps[0].offsetTop - H / 2 - size * (ml ? .32 : .16) - 14, base = tall ? -H / 2 + 124 + size * (ml ? .95 : .8) + i * size * (ml ? 1.12 : .8) : Math.min(roof, Math.max(L.head + size * (ml ? 1.05 : .95), -H / 2 + (H < 560 ? 60 : 96) + size * .8));
    return { t: texture(c), w: cw * k, h: ch * k, x: cx, y: base - size * .3, bx: -tw / 2 - size * .15, by: -size * .8 };
  });
}

// ---- one frame
const lit = caps[2].querySelectorAll('.lit span'); let now = 0, want = 0, end = 0, wantEnd = 0, intro = calm ? 0 : 1, sx = 0, sy = 0, mx = 0, my = 0;
function draw() {
  const p = now, e = out(1 - intro) , px = sx, py = sy; g.viewport(0, 0, cv.width, cv.height);
  const dolly = span(p, 0, .3), close = span(p, .2, .43), settle = soft(span(p, .4, .56)), dive = inout(span(p, .69, .85)), dim = soft(span(p, .87, .95));
  const big = Math.max(W, H), s0 = big * 5.2, s1 = tall ? Math.min(W * 1.02, H * .62) : H * .92; let tile = close <= 0 ? 0 : close < 1 ? glide(s0, s1, out(close)) : glide(s1, L.tile, settle);
  const midY = tall ? L.cy * .4 : H * .04, hx = L.ox * settle, hy = mix(midY, L.cy, settle) + Math.max(0, tile - s1) * .13; // the window closes around the face, its fork coming up from below
  // diving into the room: everything in the mosaic grows about that panel
  const room = L.panels.find(q => q.n === 'room'), Z = glide(1, Math.max(W / room.w, H / room.h) * 1.02, dive), fx = room.x * (1 - dive), fy = room.y * (1 - dive), gx = x => (x - room.x) * Z + fx, gy = y => (y - room.y) * Z + fy;
  hole = [gx(hx) + (dive ? 0 : px * -6 * settle), gy(hy) + (dive ? 0 : py * -4 * settle), tile * Z, mix(-.22, 0, soft(close)) * (close > 0 ? 1 : 0)];
  const open = tile > 0;
  // surroundings and the mosaic
  if (open && dive < 1) sky([W * .32, -H * .5, big * .1, .0], 1, false);
  if (p > .33) {
    const show = L.panels.slice().sort((a, b) => a.i - b.i);
    for (const q of show) {
      const main = q.n === 'room'; if (dive >= 1 && !main) continue;
      const t = calm ? 1 : span(p, .335 + q.i * .015, .515 + q.i * .012); if (t <= 0) continue; const k = 1 - out(t), a = clamp(t * 5);
      const dx = q.x - L.ox || 1, dy = q.y - L.cy, far = 1 + 1.7 * k, tilt = 1 - dive;
      let m, c = q.c, bx = q.w / 2 + 40, by = q.h / 2 + 40, edge = L.edge, gap = L.gap, uvw = q.w, uvh = q.h, foc = [q.fx, q.fy], zoom = q.z * (1 + .25 * k);
      const X = gx(q.x + dx * (far - 1)) + px * (6 + q.i * 1.5) * tilt, Y = gy(q.y + dy * (far - 1)) + py * (4 + q.i) * tilt;
      m = place(X, Y, k * D * .62, (dy / L.fh) * k * 2.2 - py * .05 * tilt, -(dx / L.fw) * k * 2.6 + px * .07 * tilt, (q.i % 2 ? 1 : -1) * k * .5, Z);
      if (main && dive) { const w = W / 2 / Z + 2, h = H / 2 / Z + 2, r = [-w, -h, w, -h, w, h, -w, h]; c = c.map((v, i) => mix(v, r[i], dive)); bx = w + 40; by = h + 40; edge = mix(L.edge, 0, dive) / Z; gap = mix(gap, -4, dive) / Z; uvw = mix(q.w, 2 * w, dive); uvh = mix(q.h, 2 * h, dive); foc = [mix(q.fx, tall ? .62 : .5, dive), mix(q.fy, .42, dive)]; zoom = mix(q.z, 1.1 - .08 * span(p, .8, 1), dive); }
      const tex = T[q.n], box = [-bx, -by, bx, by]; let u;
      if (dive < .9) { m[13] += 10; u = use('panel', m, box, tex?.t); g.uniform2fv(u.c, c); g.uniform4f(u.uv, 0, 0, 0, 0); g.uniform4f(u.k, gap, L.shade[0], -L.shade[1] * a * (1 - dive), 0); go(); m[13] -= 10; }
      u = use('panel', m, box, tex?.t); g.uniform2fv(u.c, c); g.uniform1f(u.ready, tex ? 1 : 0);
      if (tex) { const s = Math.max(uvw / tex.w, uvh / tex.h) * zoom, iw = tex.w * s, ih = tex.h * s, ox = clamp((.5 - foc[0]) * iw, -(iw - uvw) / 2, (iw - uvw) / 2) - px * 5 * tilt, oy = clamp((.5 - foc[1]) * ih, -(ih - uvh) / 2, (ih - uvh) / 2); g.uniform4f(u.uv, ox, oy, 1 / iw, 1 / ih); }
      g.uniform4f(u.k, gap, edge, a, main ? dim * .93 : 0); go();
    }
  }
  if (open && dive < 1) { const u = use('ring', I, full(), null, true); g.uniform3f(u.k, Math.max(L.ring, tile * .018) * Z, Math.max(L.ring * .3, tile * .005) * Z, tile * .09 * Z); go(); }
  // the lead photo against the morning sky, later seen through the tooth
  if (dive < 1) {
    const z = inout(dolly), face = Math.max(W / 2300, H / 2150), inTooth = tile * .69 / 1980, S = open ? glide(glide(L.s0, face, z), inTooth, soft(close)) * Z : glide(L.s0, face, z);
    const cx = mix(L.mx, 0, soft(dolly)), cy = Math.max(mix(L.my, H * .06, soft(dolly)), floor(glide(L.s0, face, z))), X = open ? mix(cx, hole[0], soft(close)) : cx, Y = open ? mix(cy, hole[1] - tile * Z * .03, soft(close)) : cy;
    const up = (1 - e) * H * .12, r = big * mix(.12, .2, e) * mix(1, 1.9, z); sky([mix(L.mx + 1150 * L.s0, X, z * .8) + px * 8, mix(L.head + 500 * L.s0, Y - 500 * S, z) + (1 - e) * H * .3 + py * 6, r, 1], 0, true);
    type.forEach((t, i) => { const dir = i ? 1 : -1, q = span(p, 0, .24), a = (1 - span(p, .14, .24)) * clamp(e * 1.6 - i * .25); if (a <= 0) return; const s = glide(1, 3.4, q ** 1.35), x = t.x + dir * (W * .62 * q ** 1.5 + (1 - e) * W * .06) + px * -10, y = t.y + (tall ? -H * .25 * q ** 1.4 : -H * .02 * q) + py * -6; pic(t.t, x + t.bx * s, y + t.by * s, t.w * s, t.h * s, a); });
    const ox = px * 14 * (1 - close), oy = py * 8 * (1 - close) + up; const lay = (n, b) => T[n] && pic(T[n].t, X + (b[0] - MOUTH[0]) * S + ox, Y + (b[1] - MOUTH[1]) * S + oy, (b[2] - b[0]) * S, (b[3] - b[1]) * S, 1);
    lay('man', MAN); if (S * R > .5) lay('face', FACE);
  }
  top.classList.toggle('glass', p > .1 || end > 0);
  // words
  const when = [[-1, -1, .035, .1], [.52, .57, .675, .71], [.885, .9, 2, 3]];
  caps.forEach((c, i) => { const [a, b, d, f] = when[i], o = Math.min(i ? span(p, a, b) : 1, 1 - span(p, d, f)) * (i ? 1 : clamp(e * 2 - .8)); c.style.opacity = o; c.style.visibility = o > .01 ? 'visible' : 'hidden'; c.style.setProperty('--y', `${((p < d ? 1 - o : o - 1) * 36).toFixed(1)}px`); });
  lit.forEach((s, i) => { s.style.opacity = calm ? 1 : mix(.16, 1, span(p, .895 + i / lit.length * .075, .915 + i / lit.length * .075)); });
  if (hint) hint.style.opacity = 1 - span(p, 0, .04);
  stage.style.transform = end > .001 ? `scale(${1 - .06 * end})` : ''; stage.style.borderRadius = end > .001 ? `${28 * end}px` : '';
}

// ---- timing: follow the scroll smoothly, rest when nothing moves, and give up resolution only if a slow machine falls behind
let busy = false, ready = false, t0 = 0, fullR = 1, slow = 17, frames = 0;
const res = r => { if (r !== R) { R = r; cv.width = Math.round(W * R); cv.height = Math.round(H * R); } };
// Some screens and battery savers simply run at 30 frames a second. So try one step down, and if that does not make frames come faster, go back to full sharpness and stay there.
let trial = 0, before = 0, keep = false;
function pace(raw) {
  if (++frames < 5 || keep) return; slow += (raw - slow) * .12;
  if (trial) { if (++trial > 24) { if (slow > before * .85) { keep = true; res(fullR); } trial = 0; } }
  else if (slow > 27 && R > 1.25) { before = slow; trial = 1; res(Math.max(1.25, R * .7)); }
}
function step(t) {
  const raw = t - t0 || 16, dt = Math.min(50, raw); t0 = t; pace(raw);
  const k = 1 - Math.exp(-dt / 95), k2 = 1 - Math.exp(-dt / 240); now += (want - now) * k; end += (wantEnd - end) * k; sx += (mx - sx) * k2; sy += (my - sy) * k2; intro = Math.max(0, intro - dt / 1500);
  const rest = !intro && Math.abs(want - now) < 2e-5 && Math.abs(wantEnd - end) < 1e-3 && Math.abs(mx - sx) + Math.abs(my - sy) < 2e-3; if (rest) { now = want; end = wantEnd; res(fullR); } draw(); if (rest) busy = false; else requestAnimationFrame(step);
}
function wake() { if (!busy && ready) { busy = true; frames = trial = 0; slow = 17; t0 = performance.now(); requestAnimationFrame(step); } }
function read() { if (calm) return; const y = -film.getBoundingClientRect().top, run = film.offsetHeight - 2 * stage.offsetHeight; const w = clamp(y / run), v = clamp((y - run) / stage.offsetHeight); if (w === want && v === wantEnd) return; want = w; wantEnd = v; wake(); }
function size() { W = stage.clientWidth; H = stage.clientHeight; fullR = Math.min(Math.max(devicePixelRatio, 2), 2.5, Math.sqrt(9e6 / (W * H))); R = 0; res(fullR); layout(); setType(); read(); if (ready) draw(); }
addEventListener('scroll', read, { passive: true });
if (!calm && matchMedia('(pointer:fine)').matches) stage.addEventListener('pointermove', e => { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; wake(); });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); stage.classList.add('flat'); });

(async () => {
  await Promise.all([load('man'), shape(), document.fonts.load(`680 100px Anek`, words.join('')).catch(() => {})]);
  ready = true; new ResizeObserver(size).observe(stage); size(); now = want; end = wantEnd; if (now > .05) intro = 0; stage.classList.add('live'); wake();
  await Promise.all(['face', 'room', 'laugh', 'crown', 'scarf', 'braces', 'curl', 'aligner', 'grin'].map(n => load(n)));
  window.__hero = { set(p, q = 0) { now = want = p; end = wantEnd = q; intro = sx = sy = mx = my = 0; res(fullR); draw(); }, time(n = 60) { const a = performance.now(); for (let i = 0; i < n; i++) { now = i / n; draw(); g.finish(); } return (performance.now() - a) / n; } };
})().catch(e => { console.error(e); stage.classList.add('flat'); });
