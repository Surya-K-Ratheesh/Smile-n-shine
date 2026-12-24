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
    if (!s) s = fill(D.st.next, { d: day === 6 ? D.days[1] : D.tomorrow, t: D.clock[D.sessions[0][0]] });
    if (el) { el.textContent = s; el.hidden = false; }
    document.querySelectorAll('tr[data-d]').forEach(r => r.classList.toggle('now', +r.dataset.d === day));
  };
  status(); setInterval(status, 30000);

  const top = $('.top'), solid = () => top.classList.toggle('on', scrollY > 24);
  solid(); addEventListener('scroll', solid, { passive: true });

  // Home: turn the tooth by dragging it. Frames load only after the page has finished.
  const cv = $('#turn');
  if (cv && matchMedia('(min-width:901px)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData) {
    const N = 36, REST = 18, fr = [], hero = $('.home'), ctx = cv.getContext('2d');
    let at = REST, from = 0, x0 = null, ready = false;
    const draw = i => { i = Math.max(0, Math.min(N - 1, Math.round(i))); if (i === at && !cv.hidden) return; at = i; ctx.drawImage(fr[i], 0, 0, cv.width, cv.height); cv.hidden = false; };
    addEventListener('load', async () => {
      try {
        await Promise.all(Array.from({ length: N }, (_, i) => { const im = fr[i] = new Image(); im.src = `${cv.dataset.frames}${String(i).padStart(2, '0')}.webp`; return im.decode(); }));
        cv.width = fr[0].naturalWidth; cv.height = fr[0].naturalHeight; ready = true; $('#hint').hidden = false;
      } catch {}
    });
    hero.addEventListener('pointerdown', e => { if (!ready || e.button || e.target.closest('a,h1,p')) return; x0 = e.clientX; from = at; hero.classList.add('drag'); hero.setPointerCapture(e.pointerId); });
    hero.addEventListener('pointermove', e => { if (x0 !== null) draw(from + (e.clientX - x0) / 16); });
    for (const k of ['pointerup', 'pointercancel']) hero.addEventListener(k, () => { x0 = null; hero.classList.remove('drag'); });
    hero.addEventListener('dragstart', e => e.preventDefault());
  }

  // Home: on wide screens one answer always stays open.
  document.querySelectorAll('.finder summary').forEach(s => s.addEventListener('click', e => { if (s.parentElement.open && innerWidth > 900) e.preventDefault(); }));

  const NEED = 'sns-need', KEY = 'sns-form', f = $('#form');
  const keep = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const take = k => { try { const v = JSON.parse(sessionStorage.getItem(k)); sessionStorage.removeItem(k); return v; } catch {} };
  let leaving = () => {};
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
  f.addEventListener('input', update);
  f.addEventListener('submit', e => { e.preventDefault(); $('#send').click(); });
  document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => { choose('need', a.dataset.need); update(); }));
  const s = take(KEY), n = take(NEED);
  if (s) { ['need', 'day', 'ses'].forEach(k => choose(k, s[k])); $('#name').value = s.name; }
  if (n) choose('need', n);
  leaving = () => keep(KEY, { need: f.need.value, day: f.day.value, ses: f.ses.value, name: $('#name').value });
  update();

  } else document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => keep(NEED, a.dataset.need)));

  // Switching language keeps your place and whatever you had picked.
  document.querySelectorAll('a[lang]').forEach(a => a.addEventListener('click', () => {
    const here = [...document.querySelectorAll('section[id],article[id]')].filter(s => s.getBoundingClientRect().top < innerHeight / 2).pop();
    a.hash = here ? here.id : ''; leaving();
  }));
}
