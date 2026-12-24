{
  const D = JSON.parse(document.getElementById('data').textContent);
  const $ = s => document.querySelector(s);
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  // Clinic time is always India time, wherever the visitor is.
  const nowIST = () => new Date(Date.now() + 330 * 60000);
  const mins = d => d.getUTCHours() * 60 + d.getUTCMinutes();

  const status = () => {
    const n = nowIST(), m = mins(n), day = n.getUTCDay(), el = $('#status');
    let s = '';
    if (day) {
      const open = D.sessions.find(([a, b]) => m >= a && m < b), later = D.sessions.find(([a]) => m < a);
      s = open ? fill(D.st.until, { t: D.clock[open[1]] }) : later ? fill(D.st.later, { t: D.clock[later[0]] }) : '';
    }
    if (!s) s = fill(D.st.next, { d: day === 6 ? D.days[1] : D.tomorrow.toLowerCase(), t: D.clock[D.sessions[0][0]] });
    if (el) { el.textContent = s; el.hidden = false; }
    document.querySelectorAll('tr[data-d]').forEach(r => r.classList.toggle('now', +r.dataset.d === day));
  };
  status(); setInterval(status, 30000);

  const top = $('.top'), reel = $('#film'), solid = () => top.classList.toggle('on', reel ? reel.getBoundingClientRect().bottom < 90 : scrollY > 24);
  solid(); addEventListener('scroll', solid, { passive: true });

  // "What is bothering you?" On wide screens one answer always stays open beside the list.
  // On phones the answer opens under the row that was tapped. The row holds its place while the
  // previous answer closes, and glides up only as far as needed to fit the whole answer on screen.
  const rows = [...document.querySelectorAll('.finder details')], calm = matchMedia('(prefers-reduced-motion:reduce)');
  let settle = null;
  rows.forEach(d => { d.removeAttribute('name'); d.classList.toggle('on', d.open); });
  const pick = d => {
    if (settle) settle();
    const wide = innerWidth > 900, was = rows.find(r => r.open && r !== d), opening = !d.open;
    if (wide) { if (opening) { d.open = true; d.classList.add('on'); if (was) { was.open = false; was.classList.remove('on'); } } return; }
    const row = d.firstElementChild, box = r => r.lastElementChild, from = row.getBoundingClientRect().top;
    const shut = opening ? was : d, h0 = shut ? box(shut).offsetHeight : 0;
    if (opening) d.open = true;
    const h1 = opening ? box(d).offsetHeight : 0, head = top.offsetHeight + 10;
    const to = opening ? Math.max(head, Math.min(from, innerHeight - 20 - row.offsetHeight - h1)) : from;
    if (opening) { box(d).style.height = 0; void d.offsetWidth; d.classList.add('on'); }
    if (shut) shut.classList.remove('on');
    let hold = true, frame, t0;
    const free = () => { hold = false; };
    const at = e => {
      if (opening) box(d).style.height = h1 * e + 'px';
      if (shut) box(shut).style.height = h0 * (1 - e) + 'px';
      if (hold) scrollBy({ top: row.getBoundingClientRect().top - (from + (to - from) * e), behavior: 'instant' });
    };
    settle = () => {
      cancelAnimationFrame(frame); settle = null; at(1);
      if (opening) box(d).style.height = '';
      if (shut) { shut.open = false; box(shut).style.height = ''; }
      ['touchmove', 'wheel'].forEach(k => removeEventListener(k, free));
    };
    if (calm.matches) return settle();
    ['touchmove', 'wheel'].forEach(k => addEventListener(k, free, { passive: true }));
    at(0);
    const step = t => { t0 ??= t; const p = Math.min((t - t0) / 460, 1); if (p === 1) settle(); else { at(1 - (1 - p) ** 4); frame = requestAnimationFrame(step); } };
    frame = requestAnimationFrame(step);
  };
  rows.forEach(d => d.firstElementChild.addEventListener('click', e => { e.preventDefault(); pick(d); }));

  // pictures that are still on their way shimmer until they arrive
  document.querySelectorAll('img[loading=lazy]').forEach(i => { if (i.complete) return; i.classList.add('wait'); ['load', 'error'].forEach(k => i.addEventListener(k, () => i.classList.remove('wait'), { once: true })); });

  // Visitor counts: nothing is loaded until the visitor says yes, and the answer can be changed from the footer.
  const ask = $('#ask'), again = $('#choice'), COUNT = 'sns-count', live = /\.vercel\.app$/.test(location.hostname) || !/^(localhost|127\.|\[)/.test(location.hostname);
  let answer; try { answer = localStorage.getItem(COUNT); } catch {}
  const count = () => { if (!live || $('#va')) return; window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); }; const s = document.createElement('script'); s.id = 'va'; s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.append(s); };
  const show = on => { ask.hidden = !on; document.body.classList.toggle('asking', on); if (on) document.body.style.setProperty('--ask', ask.offsetHeight + 'px'); };
  if (answer === 'yes') count();
  else if (answer !== 'no') {
    // on phones the question waits until the opening is over, so it does not cover the title and the booking button
    const due = () => { if (reel && innerWidth <= 900 && reel.nextElementSibling.getBoundingClientRect().top > innerHeight * .5) return; removeEventListener('scroll', due); show(true); };
    addEventListener('scroll', due, { passive: true }); setTimeout(due, 1200);
  }
  addEventListener('resize', () => { if (!ask.hidden) show(true); });
  ask.addEventListener('click', v => { const b = v.target.closest('[data-count]'); if (!b) return; try { localStorage.setItem(COUNT, b.dataset.count); } catch {} show(false); if (b.dataset.count === 'yes') count(); });
  again.hidden = false; again.addEventListener('click', () => { show(true); ask.querySelector('button').focus({ preventScroll: true }); });

  const NEED = 'sns-need', KEY = 'sns-form', SENT = 'sns-sent', f = $('#form');
  const keep = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const take = k => { try { const v = JSON.parse(sessionStorage.getItem(k)); sessionStorage.removeItem(k); return v; } catch {} };
  let leaving = () => {};
  // the thank-you page repeats the message that was just written
  if ($('#sent')) { let m; try { m = JSON.parse(sessionStorage.getItem(SENT)); } catch {} if (m) { $('#sent').textContent = m.text; $('#again').href = m.href; $('#change').addEventListener('click', () => keep(KEY, m.form)); } }
  if (f) {
  // the next six open days
  const fmt = new Intl.DateTimeFormat(D.lang === 'ml' ? 'ml-IN' : 'en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const days = [];
  for (let i = 0; days.length < 6; i++) {
    const n = nowIST(), d = new Date(n.getTime() + i * 864e5);
    if (!d.getUTCDay() || (!i && mins(n) >= D.sessions[1][1] - 30)) continue;
    const name = i === 0 ? D.today : i === 1 ? D.tomorrow : D.days[d.getUTCDay()];
    days.push({ today: i === 0, chip: `${name}, ${fmt.format(d)}`, full: `${D.days[d.getUTCDay()]}, ${fmt.format(d)}` });
  }
  days.forEach((d, i) => {
    const l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span');
    l.className = 'chip'; r.type = 'radio'; r.name = 'day'; r.value = i; r.checked = !i; s.textContent = d.chip; l.append(r, s); $('#days').append(l);
  });
  $('#dayset').hidden = false;

    const update = () => {
    const day = days[+f.day.value], m = mins(nowIST());
    f.querySelectorAll('[name=ses]').forEach(r => { r.disabled = day.today && m >= D.sessions[+r.value][1] - 30; if (r.disabled) r.checked = false; });
    const ses = f.ses.value, who = $('#name').value.trim(), M = D.msg;
    const text = [M.hi, '', `${M.need}: ${D.needs[f.need.value] || D.general}`, `${M.day}: ${day.full}`, `${M.time}: ${ses === '' ? D.noTime : D.sesMsg[+ses]}`, who && `${M.name}: ${who}`].filter((x, i) => x || i === 1).join('\n');
    $('#bubble').textContent = text;
    $('#send').href = `https://wa.me/${D.phone}?text=${encodeURIComponent(text)}`;
  };
  const choose = (name, v) => { const el = [...f.querySelectorAll(`[name=${name}]`)].find(r => r.value === v); if (el) el.checked = true; };
  const name = $('#name'), state = () => ({ need: f.need.value, day: f.day.value, ses: f.ses.value, name: name.value });
  const wrong = (el, box, text) => { $(box).textContent = text; if (el) el.toggleAttribute('aria-invalid', !!text); if (el && text) el.setAttribute('aria-invalid', 'true'); return !!text; };
  const nameError = () => { const v = name.value.trim(); return !v ? D.err.name : /\p{L}/u.test(v) ? '' : D.err.letters; };
  f.addEventListener('input', () => { update(); if (name.hasAttribute('aria-invalid')) wrong(name, '#nameerr', nameError()); wrong(null, '#senderr', ''); });
  f.addEventListener('submit', e => { e.preventDefault(); $('#send').click(); });
  $('#send').addEventListener('click', e => {
    const b = e.currentTarget, label = b.querySelector('span'), was = label.textContent;
    if (b.hasAttribute('aria-busy')) return e.preventDefault();
    if (wrong(name, '#nameerr', nameError())) { e.preventDefault(); name.focus(); return; }
    if (wrong(null, '#senderr', navigator.onLine === false ? D.err.offline : '')) return e.preventDefault();
    keep(SENT, { text: $('#bubble').textContent, href: b.href, form: state() });
    // WhatsApp opens in its own tab or app; this page moves on to the thank-you page
    b.setAttribute('aria-busy', 'true'); label.textContent = D.opening; setTimeout(() => { b.removeAttribute('aria-busy'); label.textContent = was; location.href = D.thanks; }, 900);
  });
  document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => { choose('need', a.dataset.need); update(); }));
  const s = take(KEY), n = take(NEED);
  if (s) { ['need', 'day', 'ses'].forEach(k => choose(k, s[k])); $('#name').value = s.name; }
  if (n) choose('need', n);
  leaving = () => keep(KEY, state());
  update();

  } else document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => keep(NEED, a.dataset.need)));

  // Switching language keeps your place and whatever you had picked.
  document.querySelectorAll('a[lang]').forEach(a => a.addEventListener('click', () => {
    const here = [...document.querySelectorAll('section[id],article[id]')].filter(s => s.getBoundingClientRect().top < innerHeight / 2).pop();
    a.hash = here ? here.id : ''; leaving();
  }));
}
