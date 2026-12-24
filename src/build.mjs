// Builds every page of the site: node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { clinic as c, chief, consultants, allied, services, t as T } from './content.mjs';
import { specialties, x as X, imageFor, branchImage, needFor } from './specialties.mjs';
import { emblem, icon, TOOTH } from './art.mjs';
const out = new URL('../site/', import.meta.url);
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const all = [chief, ...consultants], byReg = n => all.find(d => d.reg === n);
const PAGES = { home: '', treatments: 'treatments/', specialists: 'specialists/', visit: 'visit/' };

const page = (lang, key) => {
  const t = T[lang], x = X[lang], other = lang === 'ml' ? 'en' : 'ml';
  const root = '../'.repeat((lang === 'ml' ? 1 : 0) + (key === 'home' ? 0 : 1)) || './';
  const to = (k, l = lang) => (root + (l === 'ml' ? 'ml/' : '') + PAGES[k]);
  const photo = (n, alt, w, h, sizes, eager) => `<img src="${root}assets/img/${n}-s.webp" srcset="${root}assets/img/${n}-s.webp 1100w, ${root}assets/img/${n}.webp 2200w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const face = (d, sizes, named) => d.photo ? `<img src="${root}assets/people/${d.photo}-480.webp" srcset="${root}assets/people/${d.photo}-480.webp 480w, ${root}assets/people/${d.photo}-900.webp 900w" sizes="${sizes}" alt="${named ? '' : esc(d[lang][0])}" width="480" height="600" loading="lazy" decoding="async">` : `<span class="mono" aria-hidden="true">${d.mono[lang]}</span>`;
  const person = d => {
    const s = specialties.find(q => q.who.includes(d.reg)), tag = s ? 'a' : 'div';
    return `<li><${tag}${s ? ` href="${to('specialists')}#${s.id}"` : ''}><span class="face">${face(d, '(max-width:700px) 46vw, (max-width:1199px) 31vw, 270px')}</span><b>${d[lang][0]}</b><span>${s && !d.post ? `${t.mds}, ` : ''}${esc(d[lang][1])}</span>${d.reg ? `<small>${t.reg} ${d.reg}</small>` : ''}</${tag}></li>`;
  };
  const scene = (view, alt) => `<div class="scene"><img class="flatpic" src="${root}assets/3d/${view}.webp" alt="" loading="lazy" width="2400" height="1350"><canvas id="chair" data-view="${view}" role="img" aria-label="${esc(alt)}"></canvas></div>`;
  const light = h => h.replace(/<br>/g, ' ').split(' ').map(w => `<span>${w}</span>`).join(' ');
  const who = s => s.who.length ? s.who.map(n => byReg(n)[lang][0]).join(', ') : t.anyDoc;
  const bookA = (need, cls = 'btn gold', label = t.bookWa) => `<a class="${cls}" href="${key === 'home' || key === 'visit' ? '' : to('visit')}#book"${need ? ` data-need="${need}"` : ''}>${icon.wa}${label}</a>`;
  const callA = `<a class="btn line" href="tel:+91${c.phone}">${icon.tel}${t.callNo}</a>`;
  const chip = (n, v, label, on) => `<label class="chip"><input type="radio" name="${n}" value="${v}"${on ? ' checked' : ''}><span>${esc(label)}</span></label>`;
  const title = key === 'home' ? t.title : `${{ treatments: x.tTitle, specialists: x.sTitle, visit: x.vTitle }[key]} | ${t.name}`;
  const desc = { home: t.desc, treatments: x.tLead + ' ' + t.address.join(', '), specialists: x.sLead, visit: x.vLead + ' ' + t.address.join(', ') }[key];
  const ld = { '@context': 'https://schema.org', '@type': 'Dentist', name: 'Smile N Shine Multispeciality Dental Clinic', foundingDate: String(c.since), telephone: ['+91' + c.phone, c.landlineIntl], email: c.email, address: { '@type': 'PostalAddress', streetAddress: 'Fathima Complex', addressLocality: 'Kannadiparamba, Kannur', addressRegion: 'Kerala', addressCountry: 'IN' }, openingHoursSpecification: [['10:00', '13:00'], ['14:00', '18:00']].map(([o, e]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: o, closes: e })) };
  const client = { lang, sessions: c.sessions, phone: '91' + c.phone, days: t.days, today: t.today, tomorrow: t.tomorrow, st: t.st, clock: t.clock, msg: t.msg, sesMsg: t.sesMsg, general: t.f.general, noTime: t.f.noTime, needs: Object.fromEntries(services.map(s => [s.id, s[lang][0]])) };

  const booking = `<section class="band ice" id="book"><div class="wrap"><h2>${t.bookH}</h2><p class="lede">${t.bookP}</p>
<form id="form"><div class="fields">
<fieldset><legend>${t.f.need}</legend><div class="chips">${chip('need', '', t.f.general, true)}${services.map(s => chip('need', s.id, s[lang][2])).join('')}</div></fieldset>
<fieldset id="dayset" hidden><legend>${t.f.day}</legend><div class="chips" id="days"></div></fieldset>
<fieldset><legend>${t.f.time}</legend><div class="chips">${chip('ses', 0, t.ses[0])}${chip('ses', 1, t.ses[1])}</div></fieldset>
<label class="name" for="name"><b>${t.f.name}</b> <span>(${t.f.nameOpt})</span><input id="name" autocomplete="name" maxlength="80"></label></div>
<div class="msg"><h3>${t.f.prev}</h3><p class="bubble" id="bubble" aria-live="polite">${esc(t.msg.hi)}</p>
<a class="btn wa" id="send" href="https://wa.me/91${c.phone}?text=${encodeURIComponent(t.msg.hi)}" target="_blank" rel="noopener">${icon.wa}${t.f.send}</a><p class="fine">${t.f.note}</p></div></form></div></section>`;

  const contact = `<section class="band" id="hours"><div class="wrap visit"><div><h2>${t.visitH}</h2>
<table><tbody>${[1, 2, 3, 4, 5, 6, 0].map(d => `<tr data-d="${d}"><th scope="row">${t.days[d]}</th>${d ? `<td>${t.am}</td><td>${t.pm}</td>` : `<td colspan="2" class="shut">${t.closed}</td>`}</tr>`).join('')}</tbody></table></div>
<div class="find"><p class="addr">${t.address.join('<br>')}</p><a class="btn solid" href="${esc(c.map)}" target="_blank" rel="noopener">${t.directions}</a>
<dl><dt>${t.wa}</dt><dd><a href="tel:+91${c.phone}">98956 36317</a></dd><dt>${t.land}</dt><dd><a href="tel:${c.landlineIntl}">${c.landline}</a></dd><dt>${t.mail}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></dl></div></div></section>`;

  const body = {
    home: () => `<section class="film" id="film"><div class="stage"><div class="scene"><img class="flatpic" src="${root}assets/open/still.webp" alt="" loading="lazy" width="2400" height="1350"><canvas id="open" data-words="${esc(JSON.stringify(x.words))}" role="img" aria-label="${esc(x.alt.home)}"></canvas></div>
<div class="cap c0"><h1>${x.h1}</h1><p>${x.lead}</p><div class="cta">${bookA()}${callA}</div><p class="status"><b id="status" hidden></b></p></div>
<div class="cap c1"><div><h2>${x.film[0][0].replace(/<br>/g, ' ')}</h2><p>${x.film[0][1]}</p></div><a class="btn solid" href="${to('treatments')}">${x.film[0][2]}</a></div>
<div class="cap c2"><h2 class="lit">${light(x.film[1][0])}</h2><p class="lit">${light(x.film[1][1])}</p><a class="btn pale" href="${to('specialists')}">${x.film[1][2]}</a></div>
<p class="hint">${x.hint}</p></div></section>

<section class="band over" id="find"><div class="wrap"><h2>${x.findH}</h2><div class="finder">${services.map((s, i) => `<details name="find"${i === 1 ? ' open' : ''}><summary><span>${esc(s[lang][2])}</span><i class="peek" aria-hidden="true"><img src="${root}assets/img/${imageFor[s.id]}-t.webp" alt="" width="112" height="112" loading="lazy" decoding="async"></i></summary><div class="ans">${photo(imageFor[s.id], '', 1000, 1000, '(max-width:900px) 92vw, 54vw')}<div><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p><div class="by">${s.who.map(n => { const d = byReg(n); return `<span class="face">${face(d.reg === chief.reg ? { ...d, photo: 'rakesh' } : d, '48px', true)}</span>`; }).join('')}<p class="who">${esc(who(s))}</p></div>${bookA(s.id, 'btn solid', t.ask)}</div></div></details>`).join('')}</div></div></section>

<section class="team" id="doctors"><div class="lead"><img src="${root}assets/people/chief-s.webp" srcset="${root}assets/people/chief-s.webp 780w, ${root}assets/people/chief.webp 1300w" sizes="(max-width:700px) 92vw, 52vw" alt="${chief[lang][0]}" width="1300" height="1500" loading="lazy" decoding="async"><div><h2>${x.docH}</h2><p class="big">${chief[lang][0]}</p><p class="post">${t.chief}</p><p>${chief[lang][1]}<br>${esc(chief[lang][2])}</p><p class="reg">${t.reg} ${chief.reg}</p></div></div>
<div class="wrap"><div class="visiting"><h3>${t.cons}</h3><p>${t.docNote}</p></div><ul class="wall">${[...consultants].sort((p, q) => !p.photo - !q.photo).map(person).join('')}${allied.map(person).join('')}</ul></div></section>

<section class="band nine"><div class="wrap"><h2>${x.nineH.join('<br>')}</h2><a class="btn solid" href="${to('specialists')}">${x.nineA}</a></div><ul class="strip" tabindex="0" aria-label="${esc(x.sH1)}">${specialties.map(s => `<li><a href="${to('specialists')}#${s.id}">${photo(branchImage[s.id], '', 900, 1200, '(max-width:900px) 70vw, 24vw')}<b>${esc(s[lang].plain)}</b><span>${esc(s[lang].official)}</span></a></li>`).join('')}</ul></section>
${booking}${contact}`,

    treatments: () => `<section class="hero smile"><div class="wrap copy"><h1>${x.tH1}</h1><p>${x.tLead}</p></div>${photo('smile', x.alt.smile, 2200, 1467, '100vw', true)}</section>
<section class="band"><div class="wrap mosaic">${services.map(s => `<article id="${s.id}">${photo(imageFor[s.id], '', 1000, 1000, '(max-width:900px) 92vw, 58vw')}<div><h2>${esc(s[lang][0])}</h2><p>${esc(s[lang][1])}</p><p class="who">${esc(who(s))}</p>${bookA(s.id, 'text', t.ask)}</div></article>`).join('')}</div></section>${contact}`,

    specialists: () => `<section class="hero tray">${scene('tools', x.alt.tray)}<div class="wrap copy"><h1>${x.sH1}</h1><p>${x.sLead}</p></div></section>
<nav class="index" aria-label="${esc(x.sH1)}"><ol>${specialties.map(s => `<li><a href="#${s.id}">${esc(s[lang].plain)}<small>${esc(s[lang].official)}</small></a></li>`).join('')}</ol></nav>
<div class="roles">${specialties.map(s => { const d = s[lang]; return `<section class="role r-${s.id}" id="${s.id}"><div class="shot">${photo(branchImage[s.id], '', 1100, 1400, '(max-width:900px) 100vw, 50vw')}</div><div class="info"><p class="off">${esc(d.official)}</p><h2>${esc(d.plain)}</h2><h3>${x.does}</h3><ul>${d.duties.map(q => `<li>${esc(q)}</li>`).join('')}</ul><h3>${s.who.length ? x.whenL : x.whenAlt}</h3><p>${esc(d.when)}</p>
<div class="at${s.who.length ? '' : ' no'}">${s.who.length ? `<div><span>${x.here}</span>${s.who.map(n => { const d = byReg(n); return `<p class="who2"><span class="face">${face(d.reg === chief.reg ? { ...d, photo: 'rakesh' } : d, '92px')}</span><b>${d[lang][0]}</b></p>`; }).join('')}</div>${bookA(needFor[s.id], 'btn solid', x.bookW)}` : `<p><span>${x.nothere}</span></p>`}</div></div></section>`; }).join('')}</div>
<section class="band blue"><div class="wrap"><h2>${x.pathH}</h2><ol class="path">${x.path.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="src">${x.src} <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2242888&amp;reg=3&amp;lang=2" target="_blank" rel="noopener">${x.srcA}</a></p></div></section>`,

    visit: () => `<section class="hero seat">${scene('seat', x.alt.seat)}<div class="wrap copy"><h1>${x.vH1}</h1><p>${x.vLead}</p><div class="cta">${bookA()}${callA}</div></div><p class="status wrap"><b id="status" hidden></b></p></section>${contact}${booking}`,
  }[key]();

  const nav = [['home', x.home], ['treatments', x.nav[0]], ['specialists', x.nav[1]], ['visit', x.nav[2]]];
  const label = (k, l) => x.short[k] ? `<span class="long">${l}</span><span class="short">${x.short[k]}</span>` : l;
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#dde2e7">
<link rel="alternate" hreflang="${other}" href="${to(key, other)}"><link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/anek-malayalam-${lang === 'ml' ? 'malayalam' : 'latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
 ${key === 'treatments' ? '' : key === 'home' ? `<link rel="preload" href="${root}assets/open/man.webp" as="image" type="image/webp" fetchpriority="high">` : `<link rel="preload" href="${root}assets/3d/chair.glb" as="fetch" crossorigin>`}<link rel="stylesheet" href="${root}assets/style.css"><script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body class="p-${key}"><a class="skip" href="#main">${t.skip}</a>
<header class="top"><a class="brand" href="${to('home')}" aria-label="${esc(t.name)}, ${x.home}">${emblem(t, 'h')}<b>${t.name}</b></a>
<nav aria-label="${x.menu}">${nav.slice(0, 3).map(([k, l]) => `<a href="${to(k)}"${k === key ? ' aria-current="page"' : ''}>${label(k, l)}</a>`).join('')}</nav>
<a class="lang" id="lang" href="${to(key, other)}" lang="${other}" aria-label="${t.otherLabel}">${icon.globe}${t.other}</a>
<a class="contact" href="${to('visit')}"${key === 'visit' ? ' aria-current="page"' : ''}>${x.nav[2]}</a></header>
<main id="main">${body}</main>
<footer><div class="wrap"><div class="fb">${emblem(t, 'f')}<p><b>${t.name}</b><br>${t.kind}<br>${t.address.join(', ')}</p></div><nav aria-label="${t.name}">${nav.map(([k, l]) => `<a href="${to(k)}">${l}</a>`).join('')}<a href="${to(key, other)}" lang="${other}">${t.other}</a></nav>${key === 'visit' ? '' : `<p class="stock">${x.stock}</p>`}</div></footer>
<a class="chat" href="https://wa.me/91${c.phone}?text=${encodeURIComponent(t.msg.hi)}" target="_blank" rel="noopener" aria-label="${t.chat}" title="${t.chat}">${icon.chat}</a>
<script type="application/json" id="data">${JSON.stringify(client).replace(/</g, '\\u003c')}</script><script src="${root}assets/app.js"></script>${key === 'treatments' ? '' : `<script type="module" src="${root}assets/${key === 'home' ? 'open' : 'hero'}.js"></script>`}</body></html>`;
};
for (const lang of ['en', 'ml']) for (const k in PAGES) {
  const dir = new URL((lang === 'ml' ? 'ml/' : '') + PAGES[k], out);
  mkdirSync(dir, { recursive: true }); writeFileSync(new URL('index.html', dir), page(lang, k));
}
writeFileSync(new URL('assets/icon.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#121d44"/><path fill="#fff" transform="translate(7 -1) scale(.25)" d="${TOOTH}"/></svg>`);
for (const f of ['style.css', 'app.js']) writeFileSync(new URL('assets/' + f, out), readFileSync(new URL(f, import.meta.url)));
console.log('Built 8 pages');
