// Builds every page of the site: node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { clinic as c, chief, consultants, allied, services, t as T } from './content.mjs';
import { details, labels } from './details.mjs';
import { specialties, x as X, imageFor, branchImage, needFor } from './specialties.mjs';
import { site, updated, e as E, alts } from './extra.mjs';
import { acts, treat, people, noPhoto } from './acts.mjs';
import { emblem, icon, TOOTH } from './art.mjs';
const out = new URL('../site/', import.meta.url);
// a real photo of the whole team, taken at the clinic, appears on Specialists as soon as this file exists (2400 px wide or more)
const TEAM = existsSync(new URL('assets/people/team.webp', out));
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const all = [chief, ...consultants], byReg = n => all.find(d => d.reg === n);
const PAGES = { home: '', treatments: 'treatments/', specialists: 'specialists/', visit: 'visit/', thanks: 'thanks/', privacy: 'privacy/', terms: 'terms/' };
const INDEXED = Object.keys(PAGES).filter(k => k !== 'thanks');

const page = (lang, key) => {
  const t = T[lang], x = X[lang], e = E[lang], lost = key === 'lost', small = lost || ['thanks', 'privacy', 'terms'].includes(key), other = lang === 'ml' ? 'en' : 'ml';
  const root = lost ? '/' : '../'.repeat((lang === 'ml' ? 1 : 0) + (key === 'home' ? 0 : 1)) || './';
  const to = (k, l = lang) => (root + (l === 'ml' ? 'ml/' : '') + (PAGES[k] ?? ''));
  const full = (k, l = lang) => site + '/' + (l === 'ml' ? 'ml/' : '') + PAGES[k];
  const seen = n => alts[n][lang === 'ml' ? 1 : 0];
  const load = `<span class="load" aria-hidden="true"></span>`;
  const photo = (n, alt, w, h, sizes, eager) => `<img src="${root}assets/img/${n}-s.webp" srcset="${root}assets/img/${n}-s.webp 1100w, ${root}assets/img/${n}.webp 2200w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const face = (d, sizes, named) => d.photo ? `<img src="${root}assets/people/${d.photo}-480.webp" srcset="${root}assets/people/${d.photo}-480.webp 480w, ${root}assets/people/${d.photo}-900.webp 900w" sizes="${sizes}" alt="${named ? '' : esc(d[lang][0])}" width="480" height="600" loading="lazy" decoding="async">` : `<span class="mono" aria-hidden="true">${d.mono[lang]}</span>`;
  const person = d => {
    const s = specialties.find(q => q.who.includes(d.reg)), tag = s ? 'a' : 'div';
    return `<li><${tag}${s ? ` href="${to('specialists')}#${s.id}"` : ''}><span class="face">${face(d, '(max-width:700px) 46vw, (max-width:999px) 31vw, 270px')}</span><b>${d[lang][0]}</b><span>${s ? `${t.mds}, ` : ''}${esc(d[lang][1])}</span>${d.reg ? `<small>${t.reg} ${d.reg}</small>` : ''}</${tag}></li>`;
  };
  const scene = (view, alt) => `<div class="scene"><img class="flatpic" src="${root}assets/3d/${view}.webp" alt="" loading="lazy" width="2400" height="1350"><canvas id="chair" data-view="${view}" role="img" aria-label="${esc(alt)}"></canvas>${load}</div>`;
  // the morning sky shared by the inner pages: one huge word, the sun, and whatever stands in front of them
  const sky = (word, extra = '') => `${extra}<i class="sun"></i><span class="giant" aria-hidden="true">${word}</span>`;
  const portrait = (d, sizes, named) => face(d.reg === chief.reg ? { ...d, photo: 'rakesh' } : d, sizes, named);
  const act = (n, word, i, label = '') => { const a = acts[n], [w, h] = a.size; return `<div class="act ${a.shape || 'pop'}" data-pic="${n}" data-fit="${a.fit}"><span class="giant" aria-hidden="true">${word}</span><div class="port"><img src="${root}assets/acts/${n}-s.webp" srcset="${root}assets/acts/${n}-s.webp ${Math.round(w * .484)}w, ${root}assets/acts/${n}.webp ${w}w" sizes="(max-aspect-ratio:9/10) ${Math.round(a.fit[0] * 37)}vw, ${Math.round(a.fit[0] * 34)}vh" alt="" width="${w}" height="${h}" fetchpriority="${i ? 'low' : 'high'}" decoding="async"></div>${label}</div>`; };
  const by = s => `<div class="by">${s.who.map(n => `<span class="face">${portrait(byReg(n), '64px', true)}</span>`).join('')}<p class="who">${esc(who(s))}</p></div>`;
  const light = h => h.replace(/<br>/g, ' ').split(' ').map(w => `<span>${w}</span>`).join(' ');
  const who = s => s.who.length ? s.who.map(n => byReg(n)[lang][0]).join(', ') : t.anyDoc;
  const bookA = (need, cls = 'btn gold', label = t.bookWa) => `<a class="${cls}" href="${key === 'home' || key === 'visit' ? '' : to('visit')}#book"${need ? ` data-need="${need}"` : ''}>${icon.wa}${label}</a>`;
  const callA = `<a class="btn line" href="tel:+91${c.phone}">${icon.tel}${t.callNo}</a>`;
  const chip = (n, v, label, on) => `<label class="chip"><input type="radio" name="${n}" value="${v}"${on ? ' checked' : ''}><span>${esc(label)}</span></label>`;
  const title = key === 'home' ? t.title : `${{ treatments: x.tTitle, specialists: x.sTitle, visit: x.vTitle }[key] || e[key].title} | ${t.name}`;
  const desc = { home: t.desc, treatments: x.tLead + ' ' + t.address.join(', '), specialists: x.sLead, visit: x.vLead + ' ' + t.address.join(', ') }[key] || e[key].desc || e[key].p;
  const ld = { '@context': 'https://schema.org', '@type': 'Dentist', url: site + '/', image: site + '/assets/share-en.jpg', logo: site + '/assets/icon-512.png', name: 'Smile N Shine Multispeciality Dental Clinic', foundingDate: String(c.since), telephone: ['+91' + c.phone, c.landlineIntl], email: c.email, address: { '@type': 'PostalAddress', streetAddress: 'Fathima Complex', addressLocality: 'Kannadiparamba, Kannur', addressRegion: 'Kerala', addressCountry: 'IN' }, openingHoursSpecification: [['10:00', '13:00'], ['14:00', '18:00']].map(([o, e]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: o, closes: e })) };
  const client = { lang, sessions: c.sessions, phone: '91' + c.phone, days: t.days, today: t.today, tomorrow: t.tomorrow, st: t.st, clock: t.clock, msg: t.msg, sesMsg: t.sesMsg, general: t.f.general, noTime: t.f.noTime, err: e.err, opening: e.opening, thanks: to('thanks'), needs: Object.fromEntries(services.map(s => [s.id, s[lang][0]])) };

  const booking = `<section class="band ice" id="book"><div class="wrap"><h2>${t.bookH}</h2><p class="lede">${t.bookP}</p>
<form id="form" novalidate><div class="fields">
<fieldset><legend>${t.f.need}</legend><div class="chips">${chip('need', '', t.f.general, true)}${services.map(s => chip('need', s.id, s[lang][2])).join('')}</div></fieldset>
<fieldset id="dayset" hidden><legend>${t.f.day}</legend><div class="chips" id="days"></div></fieldset>
<fieldset><legend>${t.f.time}</legend><div class="chips">${chip('ses', 0, t.ses[0])}${chip('ses', 1, t.ses[1])}</div></fieldset>
<label class="name" for="name"><b>${t.f.name}</b><input id="name" autocomplete="name" maxlength="80" required aria-describedby="nameerr"><strong class="err" id="nameerr" role="alert"></strong></label></div>
<div class="msg"><h3>${t.f.prev}</h3><p class="bubble" id="bubble" aria-live="polite">${esc(t.msg.hi)}</p>
<a class="btn wa" id="send" href="https://wa.me/91${c.phone}?text=${encodeURIComponent(t.msg.hi)}" target="_blank" rel="noopener">${icon.wa}<span>${t.f.send}</span></a><strong class="err" id="senderr" role="alert"></strong><p class="fine">${t.f.note}</p></div></form></div></section>`;

  const contact = `<section class="band" id="hours"><div class="wrap visit"><div><h2>${t.visitH}</h2>
<table><tbody>${[1, 2, 3, 4, 5, 6, 0].map(d => `<tr data-d="${d}"><th scope="row">${t.days[d]}</th>${d ? `<td>${t.am}</td><td>${t.pm}</td>` : `<td colspan="2" class="shut">${t.closed}</td>`}</tr>`).join('')}</tbody></table></div>
<div class="find"><p class="addr">${t.address.join('<br>')}</p><a class="btn solid" href="${esc(c.map)}" target="_blank" rel="noopener">${t.directions}</a>
<dl><dt>${t.wa}</dt><dd><a href="tel:+91${c.phone}">98956 36317</a></dd><dt>${t.land}</dt><dd><a href="tel:${c.landlineIntl}">${c.landline}</a></dd><dt>${t.mail}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></dl></div></div></section>`;

  const body = {
    home: () => `<section class="film" id="film"><div class="stage"><div class="scene"><img class="flatpic" src="${root}assets/open/still.webp" alt="" loading="lazy" width="2400" height="1350"><canvas id="open" data-words="${esc(JSON.stringify(x.words))}" role="img" aria-label="${esc(x.alt.home)}"></canvas>${load}</div>
<div class="cap c0"><h1>${x.h1}</h1><p>${x.lead}</p><div class="cta">${bookA()}${callA}</div><p class="status"><b id="status" hidden></b></p></div>
<div class="cap c1"><div><h2>${x.film[0][0].replace(/<br>/g, ' ')}</h2><p>${x.film[0][1]}</p></div><a class="btn solid" href="${to('treatments')}">${x.film[0][2]}</a></div>
<div class="cap c2"><h2 class="lit">${light(x.film[1][0])}</h2><p class="lit">${light(x.film[1][1])}</p><a class="btn pale" href="${to('specialists')}">${x.film[1][2]}</a></div>
<p class="hint">${x.hint}</p></div></section>

<section class="band over" id="find"><div class="wrap"><h2>${x.findH}</h2><div class="finder">${services.map((s, i) => `<details name="find"${i === 1 ? ' open' : ''}><summary><span>${esc(s[lang][2])}</span><i class="peek" aria-hidden="true"><img src="${root}assets/img/${imageFor[s.id]}-t.webp" alt="" width="112" height="112" loading="lazy" decoding="async"></i></summary><div class="ans">${photo(imageFor[s.id], seen(imageFor[s.id]), 1000, 1000, '(max-width:900px) 92vw, 54vw')}<div><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p><div class="by">${s.who.map(n => `<span class="face">${portrait(byReg(n), '48px', true)}</span>`).join('')}<p class="who">${esc(who(s))}</p></div>${bookA(s.id, 'btn solid', t.ask)}</div></div></details>`).join('')}</div></div></section>

<section class="team" id="doctors"><div class="lead"><img src="${root}assets/people/chief-s.webp" srcset="${root}assets/people/chief-s.webp 780w, ${root}assets/people/chief.webp 1300w" sizes="(max-width:700px) 92vw, 52vw" alt="${chief[lang][0]}" width="1300" height="1500" loading="lazy" decoding="async"><div><h2>${x.docH}</h2><p class="big">${chief[lang][0]}</p><p class="post">${t.chief}</p><p>${chief[lang][1]}<br>${esc(chief[lang][2])}</p><p class="reg">${t.reg} ${chief.reg}</p></div></div>
<div class="wrap"><div class="visiting"><h3>${t.cons}</h3><p>${t.docNote}</p></div><ul class="wall">${[...consultants].sort((p, q) => !p.photo - !q.photo).map(person).join('')}${allied.map(person).join('')}</ul></div></section>

<section class="band nine"><div class="wrap"><h2>${x.nineH.join('<br>')}</h2><a class="btn solid" href="${to('specialists')}">${x.nineA}</a></div><div class="reel" id="reel"><ul class="strip" tabindex="0" aria-label="${esc(x.sH1)}">${specialties.map(s => `<li><a href="${to('specialists')}#${s.id}"><i class="pic">${photo(branchImage[s.id], seen(branchImage[s.id]), 900, 1200, '(max-width:900px) 80vw, 27vw')}</i><b>${esc(s[lang].plain)}</b><span>${esc(s[lang].official)}</span></a></li>`).join('')}</ul></div><div class="wrap turn" id="turn" hidden><button type="button" data-turn="-1" aria-label="${e.reel[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5.500 8 12l6.500 6.500"/></svg></button><button type="button" id="rest" aria-label="${e.reel[2]}" data-start="${e.reel[3]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="halt" d="M9 6.500v11M15 6.500v11"/><path class="play" d="M9 6.200v11.600l9-5.800Z"/></svg></button><button type="button" data-turn="1" aria-label="${e.reel[1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.500 5.500 6.500 6.500-6.500 6.500"/></svg></button></div></section>
${booking}${contact}`,

    treatments: () => `<section class="show acts" id="film"><div class="sky"><i class="noon"></i><i class="dusk"></i><i class="sun"></i>${act('hand', x.nav[0], 0)}${services.map((s, i) => act(treat[s.id].act, treat[s.id][lang], i + 1)).join('')}</div>
<div class="opening"><div class="first"><h1>${x.tH1}</h1><p>${x.tLead}</p></div></div>
${services.map(s => `<article id="${s.id}">${photo(imageFor[s.id], seen(imageFor[s.id]), 800, 1000, '(max-width:900px) 92vw, 40vw')}<div class="say"><h2>${esc(s[lang][0])}</h2><p>${esc(s[lang][1])}</p>${by(s)}<div class="pair">${bookA(s.id, 'btn solid text', t.ask)}<a class="btn more" href="#more-${s.id}" aria-label="${labels[lang].more}: ${esc(s[lang][0])}">${labels[lang].more}</a></div></div></article>`).join('')}</section><div class="over"><section class="band" id="details"><div class="wrap"><h2>${labels[lang].h}</h2><p class="lede">${labels[lang].lead}</p><div class="finder kinds care">${services.map((s, i) => { const d = details[s.id][lang], l = labels[lang], ul = (k, tag) => `<div class="${k === 'steps' ? 'way' : k}"><h4>${l[k]}</h4><${tag}>${d[k].map(q => `<li>${esc(q)}</li>`).join('')}</${tag}></div>`; return `<details name="find" id="more-${s.id}"${i === 0 ? ' open' : ''}><summary><span>${esc(s[lang][0])}</span><i class="peek" aria-hidden="true"><img src="${root}assets/img/${imageFor[s.id]}-t.webp" alt="" width="112" height="112" loading="lazy" decoding="async"></i></summary><div class="ans">${photo(imageFor[s.id], seen(imageFor[s.id]), 1000, 1000, '(max-width:900px) 92vw, 54vw')}<div><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p><div class="know">${ul('need', 'ul')}${ul('steps', 'ol')}${ul('after', 'ul')}</div>${by(s)}${bookA(s.id, 'btn solid', t.ask)}</div></div></details>`; }).join('')}</div></div></section>${contact}</div>`,

    specialists: () => { const here = specialties.filter(s => s.who.length), tag = d => `<p class="tag"><i></i><b>${d[lang][0]}</b><span>${d === chief ? t.chief : `${t.mds}, ` + esc(d[lang][1]).replace(/^കൺസൾട്ടന്റ് /, '<em>$&</em>')}</span></p>`; return `<section class="show acts" id="film"><div class="sky"><i class="noon"></i><i class="dusk"></i><i class="sun"></i>${act('rakesh', x.nav[1], 0)}${here.flatMap(s => noPhoto[s.id] ? [act(noPhoto[s.id].act, noPhoto[s.id][lang], 1, tag(byReg(s.who[0])))] : s.who.filter(n => people[n]).map(n => act(people[n].act, people[n][lang], 1, tag(byReg(n))))).join('')}</div>
<div class="opening"><div class="first"><h1>${x.h1}</h1><p>${x.sLead}</p></div></div>
${here.map(s => `<article id="${s.id}" data-acts="${Math.max(1, s.who.filter(n => people[n]).length)}">${photo(branchImage[s.id], seen(branchImage[s.id]), 800, 1000, '(max-width:900px) 92vw, 40vw')}<div class="say"><h2>${esc(s[lang].plain)}</h2><p><b>${x.whenL}</b> ${esc(s[lang].when)}</p>${s.who.length > 1 ? `<p class="who">${esc(who(s))}</p>` : ''}${bookA(needFor[s.id], 'btn solid', x.bookW)}</div></article>`).join('')}</section>
<div class="over">${TEAM ? `<figure class="team-photo"><img src="${root}assets/people/team.webp" alt="${esc(x.docH)}" loading="lazy" decoding="async"><figcaption>${x.docH}</figcaption></figure>` : ''}<section class="band"><div class="wrap"><h2>${x.nineH[0]}</h2><p class="lede">${x.nineH[1]}</p><div class="finder kinds">${specialties.map((s, i) => { const d = s[lang]; return `<details name="find"${s.who.length ? '' : ` id="${s.id}"`}${i === 0 ? ' open' : ''}><summary><span>${esc(d.official)}</span><i class="peek" aria-hidden="true"><img src="${root}assets/img/${branchImage[s.id]}-s.webp" alt="" width="112" height="112" loading="lazy" decoding="async"></i></summary><div class="ans">${photo(branchImage[s.id], seen(branchImage[s.id]), 1000, 1000, '(max-width:900px) 92vw, 54vw')}<div><h3>${esc(d.plain)}</h3><ul>${d.duties.map(q => `<li>${esc(q)}</li>`).join('')}</ul><p class="who">${s.who.length ? esc(who(s)) : x.nothere}</p>${s.who.length ? bookA(needFor[s.id], 'btn solid', x.bookW) : ''}</div></div></details>`; }).join('')}</div></div></section></div>
<section class="climb"><i class="sun"></i><div class="wrap"><h2>${x.pathH}</h2><ol class="path">${x.path.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="src">${x.src} <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2242888&amp;reg=3&amp;lang=2" target="_blank" rel="noopener">${x.srcA}</a></p></div></section>`; },

    visit: () => `<section class="show seat" id="film"><div class="sky">${sky(x.nav[2], '<i class="dusk"></i>')}${scene('seat', x.alt.seat)}
<div class="first"><h1>${x.vH1}</h1><p>${x.vLead}</p><div class="cta">${bookA()}${callA}</div><p class="status"><b id="status" hidden></b></p></div>
<div class="then"><p class="huge">${t.address.join('<br>')}</p><a class="btn solid" href="${esc(c.map)}" target="_blank" rel="noopener">${t.directions}</a></div></div></section><div class="over">${contact}</div>${booking}`,

    thanks: () => `<section class="plain"><div class="wrap thanks"><div><h1>${e.thanks.title}</h1><p class="lede">${e.thanks.lead}</p><h2>${e.thanks.nextH}</h2><ol class="steps">${e.thanks.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>
<div class="sent"><h3>${e.thanks.msg}</h3><p class="bubble" id="sent">${esc(t.msg.hi)}</p><a class="btn wa" id="again" href="https://wa.me/91${c.phone}?text=${encodeURIComponent(t.msg.hi)}" target="_blank" rel="noopener">${icon.wa}${e.thanks.again}</a><a class="btn line" href="tel:+91${c.phone}">${icon.tel}${t.callNo}</a><a class="text" id="change" href="${to('visit')}#book">${e.thanks.change}</a></div></div></section>`,

    lost: () => `<section class="plain lost"><div class="wrap"><p class="gap" aria-hidden="true">4<svg viewBox="0 20 200 216"><path d="${TOOTH}"/></svg>4</p>${['en', 'ml'].map(l => `<div lang="${l}"><${l === 'en' ? 'h1' : 'h2'}>${E[l].lost.h}</${l === 'en' ? 'h1' : 'h2'}><p>${E[l].lost.p}</p><a class="btn ${l === 'en' ? 'solid' : 'line'}" href="${to('home', l)}">${E[l].lost.home}</a></div>`).join('')}</div></section>`,

    ...Object.fromEntries(['privacy', 'terms'].map(k => [k, () => `<section class="plain"><article class="wrap legal"><h1>${e[k].title}</h1><p class="lede">${e[k].lead}</p>${e[k].parts.map(([h, ps]) => `<h2>${h}</h2>${ps.map(p => `<p>${p}</p>`).join('')}`).join('')}<h2>${e.contactH}</h2><p>${t.name}, ${t.kind}<br>${t.address.join('<br>')}<br><a href="mailto:${c.email}">${c.email}</a><br><a href="tel:+91${c.phone}">98956 36317</a>, <a href="tel:${c.landlineIntl}">${c.landline}</a></p><p class="date">${e.updated}: ${updated[lang]}</p></article></section>`])),
  }[key]();

  const nav = [['home', x.home], ['treatments', x.nav[0]], ['specialists', x.nav[1]], ['visit', x.nav[2]]];
  const label = (k, l) => x.short[k] ? `<span class="long">${l}</span><span class="short">${x.short[k]}</span>` : l;
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#dde2e7">
${small && !INDEXED.includes(key) ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${full(key)}"><link rel="alternate" hreflang="en" href="${full(key, 'en')}"><link rel="alternate" hreflang="ml" href="${full(key, 'ml')}"><link rel="alternate" hreflang="x-default" href="${full(key, 'en')}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(t.name)}"><meta property="og:locale" content="${lang === 'ml' ? 'ml_IN' : 'en_IN'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${lost ? '' : `<meta property="og:url" content="${full(key)}">`}<meta property="og:image" content="${site}/assets/share-${lang}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(t.name + ', ' + e.og.join(' '))}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.ico" sizes="32x32"><link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png"><link rel="manifest" href="${root}site.webmanifest">
<link rel="preload" href="${root}assets/fonts/anek-malayalam-${lang === 'ml' ? 'malayalam' : 'latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
 ${key === 'home' ? `<link rel="preload" href="${root}assets/open/man.webp" as="image" type="image/webp" fetchpriority="high" media="(min-width:600.02px)"><link rel="preload" href="${root}assets/open/man-s.webp" as="image" type="image/webp" fetchpriority="high" media="(max-width:600px)">` : key !== 'visit' ? '' : `<link rel="preload" href="${root}assets/3d/chair.glb" as="fetch" crossorigin>`}<link rel="stylesheet" href="${root}assets/style.css"><script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body class="p-${key}${small ? ' p-small' : ' see'}"><a class="skip" href="#main">${t.skip}</a>
<header class="top"><a class="brand" href="${to('home')}" aria-label="${esc(t.name)}, ${x.home}">${emblem(t, 'h')}<b>${t.name}</b></a>
<nav aria-label="${x.menu}">${nav.slice(0, 3).map(([k, l]) => `<a href="${to(k)}"${k === key ? ' aria-current="page"' : ''}>${label(k, l)}</a>`).join('')}</nav>
<a class="lang" id="lang" href="${to(key, other)}" lang="${other}" aria-label="${t.otherLabel}">${icon.globe}${t.other}</a>
<a class="contact" href="${to('visit')}"${key === 'visit' ? ' aria-current="page"' : ''}>${x.nav[2]}</a></header>
<main id="main">${body}</main>
<footer><div class="wrap"><div class="fb">${emblem(t, 'f')}<p><b>${t.name}</b><br>${t.kind}<br>${t.address.join(', ')}<br><a href="tel:+91${c.phone}">98956 36317</a><br><a href="mailto:${c.email}">${c.email}</a></p></div><nav aria-label="${t.name}">${nav.map(([k, l]) => `<a href="${to(k)}">${l}</a>`).join('')}<a href="${to(key, other)}" lang="${other}">${t.other}</a></nav><p class="small"><a href="${to('privacy')}">${e.legal.privacy}</a><a href="${to('terms')}">${e.legal.terms}</a><button type="button" id="choice" hidden>${e.legal.choice}</button></p>${small || key === 'visit' ? '' : `<p class="stock">${x.stock}</p>`}</div></footer>
<a class="chat" href="https://wa.me/91${c.phone}?text=${encodeURIComponent(t.msg.hi)}" target="_blank" rel="noopener" aria-label="${t.chat}" title="${t.chat}">${icon.chat}</a>
<section class="ask" id="ask" aria-labelledby="askh" hidden><h2 id="askh">${e.ask.h}</h2><p>${e.ask.p} <a href="${to('privacy')}">${e.ask.more}</a></p><div><button type="button" class="btn" data-count="no">${e.ask.no}</button><button type="button" class="btn" data-count="yes">${e.ask.yes}</button></div></section>
<script type="application/json" id="data">${JSON.stringify(client).replace(/</g, '\\u003c')}</script><script src="${root}assets/app.js"></script>${small || key === 'home' ? '' : `<script src="${root}assets/stage.js"></script>`}${key === 'home' || key === 'visit' ? `<script type="module" src="${root}assets/${key === 'home' ? 'open' : 'hero'}.js"></script>` : ''}</body></html>`;
};
for (const lang of ['en', 'ml']) for (const k in PAGES) {
  const dir = new URL((lang === 'ml' ? 'ml/' : '') + PAGES[k], out);
  mkdirSync(dir, { recursive: true }); writeFileSync(new URL('index.html', dir), page(lang, k));
}
writeFileSync(new URL('assets/icon.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#121d44"/><path fill="#fff" transform="translate(7 -1) scale(.25)" d="${TOOTH}"/></svg>`);
for (const f of ['style.css', 'app.js', 'stage.js']) writeFileSync(new URL('assets/' + f, out), readFileSync(new URL(f, import.meta.url)));
writeFileSync(new URL('404.html', out), page('en', 'lost'));
// Search engines may read robots.txt and the sitemap, but vercel.json still asks them not to list anything until the clinic has approved the site.
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
const at = (k, l) => `${site}/${l === 'ml' ? 'ml/' : ''}${PAGES[k]}`;
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${INDEXED.flatMap(k => ['en', 'ml'].map(l => `<url><loc>${at(k, l)}</loc>${['en', 'ml'].map(o => `<xhtml:link rel="alternate" hreflang="${o}" href="${at(k, o)}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('site.webmanifest', out), JSON.stringify({ name: 'Smile N Shine Dental Clinic', short_name: 'Smile N Shine', start_url: '/', display: 'browser', background_color: '#fdfeff', theme_color: '#121d44', icons: [{ src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1));
console.log(`Built ${Object.keys(PAGES).length * 2 + 1} pages`);
