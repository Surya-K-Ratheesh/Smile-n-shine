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

  const top = $('.top'), reel = $('#film'), solid = () => top.classList.toggle('on', reel ? reel.getBoundingClientRect().bottom < innerHeight * .9 : scrollY > 24);
  solid(); addEventListener('scroll', solid, { passive: true });

  // Home: the dental chair film. Scrolling moves through the picture sequence.
  const film = $('#film');
  if (film) {
    const tall = matchMedia('(max-aspect-ratio:4/5)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData;
    if (calm) film.classList.add('still');
    else {
      const cv = $('#reel'), ctx = cv.getContext('2d', { alpha: false }), caps = [...film.querySelectorAll('.cap')], hint = film.querySelector('.hint'), bloom = film.querySelector('.bloom');
      // when each caption is on: fade in from, full at, full until, gone by
      const when = [[-1, -1, .05, .12], [.2, .26, .38, .45], [.57, .62, .70, .75], [.785, .815, .86, .89]];
      let N = 100, phone = false, fr = [], now = 0, want = 0, last = -1, busy = false;
      const clamp = v => Math.max(0, Math.min(1, v));
      // come to rest exactly on a picture
      const snap = v => Math.round(v * (N - 1)) / (N - 1);
      const near = i => { for (let d = 0; d < N; d++) { if (fr[i - d]) return i - d; if (fr[i + d]) return i + d; } return -1; };
      const draw = p => {
        const i = near(Math.round(p * (N - 1))); if (i < 0 || i === last) return; last = i;
        ctx.drawImage(fr[i], 0, 0, cv.width, cv.height);
        film.classList.add('live');
      };
      const paint = p => {
        draw(p);
        caps.forEach((c, i) => { const [a, b, d, e] = when[i], o = i ? Math.min(clamp((p - a) / (b - a)), clamp((e - p) / (e - d))) : clamp((e - p) / (e - d)); c.style.opacity = o; c.style.visibility = o > .01 ? 'visible' : 'hidden'; if (!phone) c.style.translate = `0 ${((p < d ? 1 - o : o - 1) * (i ? 36 : 60)).toFixed(1)}px`; });
        hint.style.opacity = clamp(1 - p / .04); bloom.style.opacity = clamp((p - .945) / .05);
      };
      const step = () => { now += (want - now) * .16; if (Math.abs(want - now) < .0004) now = want; paint(now); if (now !== want) requestAnimationFrame(step); else busy = false; };
      const go = () => { const r = film.getBoundingClientRect(); want = snap(clamp(-r.top / (r.height - innerHeight))); if (!busy) { busy = true; requestAnimationFrame(step); } };
      addEventListener('scroll', go, { passive: true }); addEventListener('resize', go);
      // coarse frames first, so scrolling works early and gets smoother as the rest arrive
      const start = () => {
        phone = tall.matches; N = phone ? 56 : 100; last = -1;
        const set = fr = [], order = [0];
        for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
        if (!order.includes(N - 1)) order.splice(3, 0, N - 1);
        const load = async () => {
          while (order.length && set === fr) {
            const i = order.shift(), im = new Image(); im.src = `${cv.dataset.frames}${phone ? 'p' : 'w'}${String(i).padStart(2, '0')}.webp`;
            try { await im.decode(); } catch { continue; }
            if (set !== fr) return;
            if (cv.width !== im.naturalWidth) { cv.width = im.naturalWidth; cv.height = im.naturalHeight; }
            fr[i] = im; last = -1; if (!busy) paint(now);
          }
        };
        for (let i = 0; i < 6; i++) load();
        caps.forEach(c => c.style.translate = '');
      };
      start(); tall.addEventListener('change', () => { start(); go(); });
      now = want = snap(clamp(-film.getBoundingClientRect().top / (film.offsetHeight - innerHeight))); paint(now); go();
    }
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
