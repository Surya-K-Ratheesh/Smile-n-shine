// The first picture of the home page as plain page elements. When you come to Home from another page of the site it is complete
// from the first moment, and the live drawing takes its place unseen. A first visit still gets the entrance.
import { pose, names } from '../hero/pose.mjs';
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), soft = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, rgb = c => `rgb(${c.map(v => (v * 255).toFixed(1)).join(' ')})`;
const run = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n)).join(',');
// the same colours as the `sky` shader in open.js
const sky = run(24, y => `${rgb(mix(mix([.36, .60, .90], [.66, .81, .97], soft(0, .55, y)), [1, .835, .73], soft(.42, 1, y)))} ${(y * 100).toFixed(1)}%`);
const sun = run(12, y => `${rgb(mix([1, .80, .56], [1, .63, .47], soft(0, 1, y)))} ${(y * 100).toFixed(1)}%`);
const glow = run(24, k => `rgb(255 221.9 188.7/${(.55 * Math.exp(-k * 4 / .6)).toFixed(4)}) calc(var(--r)*${(1 + k * 4).toFixed(3)})`);
export const firstCss = `:root{--dawn:${sky}}
.first-look{display:none;position:absolute;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(var(--dawn))}.inside .first-look{display:block}.inside .live .first-look{visibility:hidden;transition:visibility 0s .6s}.inside .scene .load{display:none}
.first-look::before,.first-look i{content:"";position:absolute}.first-look::before{inset:0;background:radial-gradient(circle at var(--sx) var(--sy),${glow})}.first-look i{left:calc(var(--sx) - var(--r));top:calc(var(--sy) - var(--r));width:calc(var(--r)*2);height:calc(var(--r)*2);border-radius:50%;background:linear-gradient(${sun})}
.first-look svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.first-look text{font-family:AnekMenu,var(--sans);font-weight:680;fill:#fff}.first-look img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0}\n`;
const wide = { en: [2.172864, 2.196998], ml: [4.635495, 3.760996] }; // width of each word in Anek 680 at size 1
const put = `(probe,ml)=>{const pose=${pose},names=${names};
const el=document.querySelector('.first-look'),stage=document.querySelector('.stage'),cap=document.querySelector('.c0'),img=el.querySelector('img'),text=el.querySelectorAll('text');
if(document.documentElement.classList.contains('inside'))img.src=img.dataset.src;
const set=()=>{if(stage.classList.contains('live'))return;const W=stage.clientWidth,H=stage.clientHeight,r=Math.max(W,H)*.2;stage.style.setProperty('--foot',pose(W,H,innerWidth,innerHeight).foot+20+'px');const p=pose(W,H,innerWidth,innerHeight,cap.offsetTop,probe,ml);
for(const[k,v]of[['--sx',W/2+1150*p.s],['--sy',H/2+p.head+500*p.s],['--r',r]])el.style.setProperty(k,v+'px');
names(W,H,p,cap.offsetTop,probe,ml).forEach((n,i)=>{const t=text[i];t.setAttribute('x',W/2+n.x-n.tw/2);t.setAttribute('y',H/2+n.base);t.style.fontSize=n.size+'px';t.style.letterSpacing=ml?0:-.05*n.size+'px'});
img.style.width=4266*p.s+'px';img.style.height=6045*p.s+'px';img.style.transform='translate('+(W/2-1679*p.s)+'px,'+(H/2+p.my-1880*p.s)+'px)'};
set();const o=new ResizeObserver(set);o.observe(stage);o.observe(cap)}`;
export const firstLook = (words, root) => `<div class="first-look" aria-hidden="true"><i></i><svg>${words.map(w => `<text>${w}</text>`).join('')}</svg><img data-src="${root}assets/open/man-s.webp" alt="" decoding="async"></div>`;
export const firstPut = lang => `<script>(${put})(${JSON.stringify(wide[lang])},${lang === 'ml'})</script>`;
