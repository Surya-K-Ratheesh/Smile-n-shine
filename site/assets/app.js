{
  const D = JSON.parse(document.getElementById('data').textContent);
  const $ = s => document.querySelector(s);
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  // Clinic time is always India time, wherever the visitor is.
  const nowIST = () => new Date(Date.now() + 330 * 60000);
  const mins = d => d.getUTCHours() * 60 + d.getUTCMinutes();

  const status = () => {
    const n = nowIST(), m = mins(n), day = n.getUTCDay(), el = $('#status');
    let s = '', open = null;
    if (day) {
      open = D.sessions.find(([a, b]) => m >= a && m < b); const later = D.sessions.find(([a]) => m < a);
      s = open ? fill(D.st.until, { t: D.clock[open[1]] }) : later ? fill(D.st.later, { t: D.clock[later[0]] }) : '';
    }
    if (!s) s = fill(D.st.next, { d: day === 6 ? D.days[1] : D.tomorrow.toLowerCase(), t: D.clock[D.sessions[0][0]] });
    if (el) { el.textContent = s; el.classList.toggle('shut', !open); el.hidden = false; }
    document.querySelectorAll('tr[data-d]').forEach(r => r.classList.toggle('now', +r.dataset.d === day));
  };
  status(); setInterval(status, 30000);

  const top = $('.top'), reel = $('#film'), sheet = $('.show + .over'), solid = () => top.classList.toggle('on', sheet ? (reel.classList.contains('still') ? reel.querySelector('.sky').getBoundingClientRect().bottom : sheet.getBoundingClientRect().top) < 60 : reel ? reel.getBoundingClientRect().bottom < 90 : scrollY > 24);
  solid(); addEventListener('scroll', solid, { passive: true });

  // "What is bothering you?" On wide screens one answer always stays open beside the list.
  // On phones the answer opens under the row that was tapped. The row holds its place while the
  // previous answer closes, and glides up only as far as needed to fit the whole answer on screen.
  const rows = [...document.querySelectorAll('.finder details')], calm = matchMedia('(prefers-reduced-motion:reduce)');
  let settle = null;
  rows.forEach(d => { d.removeAttribute('name'); d.classList.toggle('on', d.open); });
  // Beside the list, the new photo slides over the last one from the side of the list it sits on, its words follow, and a
  // marker glides to the chosen name. Changing your mind halfway turns the photos around from where they are.
  const finder = $('.finder'), slides = new Map(), photoOf = r => r.lastElementChild.firstElementChild, level = r => +r.lastElementChild.style.zIndex;
  let picked = rows.find(r => r.open), asked = 0, layer = 0;
  const point = () => {
    rows.forEach(r => r.classList.toggle('sel', r === picked));
    if (picked) { const s = picked.firstElementChild; finder.style.setProperty('--y', s.offsetTop + 'px'); finder.style.setProperty('--h', s.offsetHeight + 'px'); }
  };
  const close = r => { slides.get(r)?.cancel(); slides.delete(r); r.open = false; r.classList.remove('on'); };
  const turn = (slide, rate) => { slide.updatePlaybackRate(rate); slide.play(); };
  const swap = async d => {
    if (d === picked) return;
    const down = !picked || rows.indexOf(d) > rows.indexOf(picked), mine = ++asked, photo = photoOf(d);
    picked = d; point();
    if (!d.open && !photo.complete) {
      photo.loading = 'eager';
      await Promise.race([photo.decode().catch(() => {}), new Promise(r => setTimeout(r, 600))]);
      if (mine !== asked) return;
    }
    if (d.open) rows.forEach(r => { const slide = slides.get(r); if (slide && level(r) >= level(d)) turn(slide, r === d ? 1 : -1); });
    else {
      d.open = true; d.lastElementChild.style.zIndex = ++layer; void d.offsetWidth;
      if (!calm.matches) {
        const h = photo.offsetHeight, s = h * .18, r = getComputedStyle(photo).borderRadius;
        const slide = photo.animate([
          { transform: `translateY(${down ? s : -s}px)`, clipPath: down ? `inset(${h - s}px 0 ${s}px round ${r})` : `inset(${s}px 0 ${h - s}px round ${r})` },
          { transform: 'none', clipPath: `inset(0px 0 0px round ${r})` },
        ], { duration: 760, easing: 'cubic-bezier(.45,.05,.1,1)', fill: 'backwards' });
        slides.set(d, slide);
        slide.onfinish = () => {
          if (slide.playbackRate < 0) return close(d);
          slides.delete(d); rows.forEach(r => { if (r !== d && r.open && level(r) < level(d)) close(r); });
        };
      }
    }
    rows.forEach(r => r.classList.toggle('on', r === d));
    if (calm.matches) rows.forEach(r => { if (r !== d) close(r); });
  };
  if (finder) {
    const wide = matchMedia('(min-width:901px)');
    finder.classList.add('live');
    new ResizeObserver(() => { if (wide.matches && !slides.size) picked = rows.find(r => r.classList.contains('on')); point(); }).observe(finder);
    // The photos are fetched just before the list comes into view, so none of them arrives late.
    new IntersectionObserver((es, io) => { if (wide.matches && es.some(e => e.isIntersecting)) { io.disconnect(); rows.forEach(r => { photoOf(r).loading = 'eager'; }); } }, { rootMargin: '600px' }).observe(finder);
    // The keyboard outline belongs to the keyboard: a click, even followed by a shortcut key, doesn't draw it.
    finder.addEventListener('pointerdown', () => finder.classList.add('hand'));
    addEventListener('keydown', e => { if (['Tab', 'Enter', ' '].includes(e.key)) finder.classList.remove('hand'); });
  }
  const pick = d => {
    if (settle) settle();
    if (innerWidth > 900) return swap(d);
    const was = rows.find(r => r.open && r !== d), opening = !d.open;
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

  // The specialties glide past without end. The row is followed by copies of itself and quietly jumps back by one full
  // length, so there is no start or finish. It slows to a stop under the mouse, follows a finger or a drag with its own
  // momentum, and rests while it is off screen. People who ask their device for less motion keep a plain row to scroll.
  const reelBox = $('#reel');
  if (reelBox && !calm.matches) {
    const row = reelBox.firstElementChild, own = [...row.children], rest = $('#rest'), labels = [rest.getAttribute('aria-label'), rest.dataset.start];
    let len = 0, wide = 0, cards = [], x = 0, v = 0, goal = null, wait = 0, over = false, held = false, focus = false, seen = false, paused = false, frame = 0, last = 0;
    const grow = () => {
      wide = reelBox.clientWidth; const step = own[1].offsetLeft - own[0].offsetLeft, need = Math.ceil(wide / (step * own.length)) + 2;
      const copy = () => own.map(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.firstElementChild.tabIndex = -1; return c; });
      if (row.firstElementChild === own[0]) row.prepend(...copy());
      while (row.children.length < need * own.length) row.append(...copy());
      const was = len; len = step * own.length; if (was) { x *= len / was; goal = null; }
      cards = [...row.children].map(li => ({ at: li.offsetLeft, w: li.offsetWidth, img: li.querySelector('img') }));
    };
    const paint = () => {
      const w = ((x % len) + len) % len + len; // one full length in, so there are always cards to the left as well
      row.style.transform = `translate3d(${-w}px,0,0)`;
      // each picture drifts a little inside its frame, like a view through a window
      for (const c of cards) { const p = (c.at - w + c.w / 2) / wide; if (p > -.3 && p < 1.3) c.img.style.transform = `translate3d(${((p - .5) * -11).toFixed(2)}%,0,0)`; }
    };
    const tick = t => {
      const dt = Math.min(50, t - last); last = t;
      if (!held) {
        if (goal !== null) { const d = (goal - x) * (1 - Math.exp(-dt / 170)); x += d; v = 0; if (Math.abs(goal - x) < .3) { x = goal; goal = null; wait = 1800; } }
        else {
          wait = Math.max(0, wait - dt); const still = over || focus || paused || wait > 0, aim = still ? 0 : innerWidth > 900 ? 42 : 30;
          v += (aim - v) * (1 - Math.exp(-dt / (Math.abs(v) > 80 ? 420 : still ? 260 : 650))); if (still && Math.abs(v) < .4) v = 0; x += v * dt / 1000;
        }
      }
      paint();
      frame = seen && (held || goal !== null || v || wait || !(over || focus || paused)) ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!frame && seen) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const turn = n => { const step = len / own.length, from = goal ?? x; goal = (n > 0 ? Math.floor(from / step + .02) + 1 : Math.ceil(from / step - .02) - 1) * step; go(); };

    reelBox.classList.add('loop'); row.removeAttribute('tabindex'); $('#turn').hidden = false; grow(); paint();
    new ResizeObserver(() => { if (reelBox.clientWidth !== wide) { grow(); paint(); } }).observe(reelBox);
    new IntersectionObserver(([i]) => { seen = i.isIntersecting; if (seen) { row.querySelectorAll('img').forEach(m => { m.loading = 'eager'; }); go(); } }, { rootMargin: '120px 0px' }).observe(reelBox);
    reelBox.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; });
    reelBox.addEventListener('pointerleave', () => { over = false; go(); });

    let px = 0, moved = 0, trail = [];
    reelBox.addEventListener('dragstart', e => e.preventDefault());
    reelBox.addEventListener('pointerdown', e => { if (e.button) return; held = true; goal = null; v = wait = moved = 0; px = e.clientX; trail = [[e.timeStamp, px]]; go(); });
    addEventListener('pointermove', e => {
      if (!held) return; const d = e.clientX - px; px = e.clientX; moved += Math.abs(d); x -= d; trail.push([e.timeStamp, px]); trail = trail.filter(q => e.timeStamp - q[0] < 90);
      if (moved > 6 && !reelBox.hasPointerCapture(e.pointerId)) { reelBox.setPointerCapture(e.pointerId); reelBox.classList.add('drag'); }
    });
    const drop = e => {
      if (!held) return; held = false; reelBox.classList.remove('drag'); const a = trail[0], b = trail.at(-1);
      if (e.type === 'pointerup' && moved > 6 && b[0] > a[0] && e.timeStamp - b[0] < 60) v = Math.max(-2600, Math.min(2600, (a[1] - b[1]) / (b[0] - a[0]) * 1000)); go();
    };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    reelBox.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    reelBox.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); goal = null; v = 0; wait = 900; x += e.deltaX; go(); }, { passive: false });
    row.addEventListener('focusin', e => { if (!e.target.matches(':focus-visible')) return; focus = true; const i = own.indexOf(e.target.closest('li')), to = i * len / own.length; goal = to + Math.round((x - to) / len) * len; go(); });
    row.addEventListener('focusout', () => { focus = false; go(); });
    $('#turn').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b !== rest) return turn(+b.dataset.turn); paused = !paused; rest.classList.toggle('halted', paused); rest.setAttribute('aria-label', labels[+paused]); go(); });
  }

  // pictures that are still on their way shimmer until they arrive
  document.querySelectorAll('img[loading=lazy]').forEach(i => { if (i.complete) return; i.classList.add('wait'); ['load', 'error'].forEach(k => i.addEventListener(k, () => i.classList.remove('wait'), { once: true })); });

  // On Home the round WhatsApp button comes in once the opening's own "Book on WhatsApp" has faded or scrolled away.
  const round = $('.chat.wait'), words = $('.c0');
  if (round) {
    const book = words.querySelector('.btn'), look = () => { const r = book.getBoundingClientRect(); round.classList.toggle('wait', r.height > 0 && r.bottom > 0 && (words.style.opacity || 1) > .02); };
    new MutationObserver(look).observe(words, { attributes: true, attributeFilter: ['style'] }); addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look();
  }

  // Visitor counts: nothing is loaded until the visitor says yes, and the answer can be changed from the footer.
  const ask = $('#ask'), again = $('#choice'), COUNT = 'sns-count', live = /\.vercel\.app$/.test(location.hostname) || !/^(localhost|127\.|\[)/.test(location.hostname);
  let answer; try { answer = localStorage.getItem(COUNT); } catch {}
  const count = () => { if (!live || $('#va')) return; window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); }; const s = document.createElement('script'); s.id = 'va'; s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.append(s); };
  const show = on => { ask.hidden = !on; document.body.classList.toggle('asking', on); if (on) document.body.style.setProperty('--ask', ask.offsetHeight + 'px'); };
  if (answer === 'yes') document.prerendering ? document.addEventListener('prerenderingchange', count, { once: true }) : count(); // a page made ready in advance is not a visit
  else if (answer !== 'no') {
    // on phones the question waits until the opening is over, so it does not cover the title and the booking button
    const due = () => { if (reel && innerWidth <= 900 && $('.over').getBoundingClientRect().top > innerHeight * .5) return; removeEventListener('scroll', due); show(true); };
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
  if ($('#sent')) { let m; try { m = JSON.parse(sessionStorage.getItem(SENT)); } catch {} if (m) { $('#sent').textContent = m.text; if (/^https:\/\/wa\.me\/\d+\?text=/.test(m.href)) $('#again').href = m.href; $('#change').addEventListener('click', () => keep(KEY, m.form)); } }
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

  // Line breaks, control characters and marks that turn text around can't get into the message. Joiners stay: Malayalam needs them.
  const clean = v => v.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069\ufeff]+/g, ' ').trim().slice(0, 80);
  const update = () => {
    const day = days[+f.day.value], m = mins(nowIST());
    f.querySelectorAll('[name=ses]').forEach(r => { r.disabled = day.today && m >= D.sessions[+r.value][1] - 30; if (r.disabled) r.checked = false; });
    const ses = f.ses.value, who = clean($('#name').value), M = D.msg;
    const text = [M.hi, '', `${M.need}: ${D.needs[f.need.value] || D.general}`, `${M.day}: ${day.full}`, `${M.time}: ${ses === '' ? D.noTime : D.sesMsg[+ses]}`, who && `${M.name}: ${who}`].filter((x, i) => x || i === 1).join('\n');
    $('#bubble').textContent = text;
    $('#send').href = `https://wa.me/${D.phone}?text=${encodeURIComponent(text)}`;
  };
  const choose = (name, v) => { const el = [...f.querySelectorAll(`[name=${name}]`)].find(r => r.value === v); if (el) el.checked = true; };
  const name = $('#name'), state = () => ({ need: f.need.value, day: f.day.value, ses: f.ses.value, name: name.value });
  const wrong = (el, box, text) => { $(box).textContent = text; if (el) el.toggleAttribute('aria-invalid', !!text); if (el && text) el.setAttribute('aria-invalid', 'true'); return !!text; };
  const nameError = () => { const v = clean(name.value); return !v ? D.err.name : /\p{L}/u.test(v) ? '' : D.err.letters; };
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
  if (s) { ['need', 'day', 'ses'].forEach(k => choose(k, s[k])); $('#name').value = clean(String(s.name || '')); }
  if (n) choose('need', n);
  leaving = () => keep(KEY, state());
  update();

  } else document.querySelectorAll('[data-need]').forEach(a => a.addEventListener('click', () => keep(NEED, a.dataset.need)));

  // Switching language keeps your place and whatever you had picked.
  document.querySelectorAll('a[lang]').forEach(a => a.addEventListener('click', () => {
    const show = document.querySelector('.acts.go'), here = show && show.getBoundingClientRect().bottom > innerHeight * 1.5 ? show.querySelector('.now') : [...document.querySelectorAll('section[id],article[id]')].filter(s => !s.closest('.acts.go') && s.getBoundingClientRect().top < innerHeight / 2).pop();
    a.hash = here ? here.id : ''; leaving();
  }));

  // The menu's highlight. It leaves for the page you pick the moment you pick it, and the page changes once it has arrived,
  // so nothing that loads can disturb it. Its front edge leads by a few pixels and its back edge follows. A faint one follows the pointer.
  const bar = $('.top nav'), ghost = $('.ghost'), rail = $('.rail i'), links = [...bar.querySelectorAll('a')], contact = $('.contact'), page = document.documentElement;
  const chosen = () => $('.top .sel'), mark = a => { document.querySelectorAll('.top .sel').forEach(x => x.classList.remove('sel')); a?.classList.add('sel'); };
  const edges = a => { const x = a.getBoundingClientRect(), y = rail.getBoundingClientRect(), more = parseFloat(getComputedStyle(bar).getPropertyValue('--ix')); const snap = v => Math.round(v * devicePixelRatio) / devicePixelRatio; return { l: snap(x.left - more) - y.left, r: y.right - snap(x.right + more) }; }, shape = e => `inset(0 ${e.r.toFixed(2)}px 0 ${e.l.toFixed(2)}px round 99px)`;
  const spring = t => t <= 0 ? 0 : t >= 1 ? 1 : (1 - (1 + 7.2 * t) * Math.exp(-7.2 * t)) / (1 - 8.2 * Math.exp(-7.2)); // starts from rest, settles without a bounce
  let trip = null, leave = 0, out = null;
  const rest = () => { trip?.run.cancel(); trip?.fade?.cancel(); trip = null; page.classList.remove('moving'); }; // from here the chosen link draws it
  const where = () => { const t = (performance.now() - trip.start) / trip.ms; return trip.at(Math.min(1, t)); };
  const glide = to => { // to = the link it travels to. Returns how long that takes.
    const old = trip ? where() : chosen() && chosen() !== contact ? edges(chosen()) : null, end = edges(to);
    const from = old || { l: end.l + 14, r: end.r + 14 }, far = Math.abs(end.l - from.l), ms = Math.round(Math.min(380, 270 + far * .25)), right = end.l > from.l;
    const lag = old ? Math.min(.06, 6 / (far + 1)) : 0;
    const at = t => { const lead = spring(t / (1 - lag)), tail = spring((t - lag) / (1 - lag)); return { l: from.l + (end.l - from.l) * (right ? tail : lead), r: from.r + (end.r - from.r) * (right ? lead : tail) }; };
    trip?.run.cancel(); trip?.fade?.cancel(); out?.cancel(); out = null;
    const steps = Math.ceil(ms / 8), run = rail.animate(Array.from({ length: steps + 1 }, (_, i) => ({ clipPath: shape(at(i / steps)) })), { duration: ms, fill: 'both' });
    const fade = old ? null : rail.animate({ opacity: [0, 1] }, { duration: 180, easing: 'ease-out' });
    trip = { start: performance.now(), ms, at, run, fade }; const mine = trip;
    page.classList.add('moving'); mark(to);
    run.onfinish = () => { if (trip === mine) rest(); };
    return ms;
  };
  if (matchMedia('(hover:hover)').matches) {
    links.forEach(a => a.addEventListener('pointerenter', () => {
      if (leave || a.classList.contains('sel')) { ghost.style.opacity = 0; return; }
      if (ghost.style.opacity !== '1') ghost.style.transition = 'opacity .2s';
      ghost.style.transform = `translateX(${a.offsetLeft}px)`; ghost.style.width = a.offsetWidth + 'px'; void ghost.offsetWidth; ghost.style.transition = ''; ghost.style.opacity = 1;
    }));
    bar.addEventListener('pointerleave', () => { ghost.style.opacity = 0; });
  }
  [...links, contact].forEach(a => a.addEventListener('click', ev => {
    if (calm.matches || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button || a.classList.contains('sel') && !leave) return;
    ev.preventDefault(); if (a.classList.contains('sel')) return;
    clearTimeout(leave); ghost.style.opacity = 0;
    let ms = 200;
    if (a === contact) { // the button lights up, and the highlight fades where it stands
      const now = chosen(); rest(); contact.classList.add('sel');
      out = now?.animate({ opacity: [1, 0] }, { duration: 180, easing: 'ease-out', fill: 'both', pseudoElement: '::before' });
    } else ms = glide(a);
    leave = setTimeout(() => { rest(); mark(a); out?.cancel(); if (a.href === location.href.split('#')[0]) leave = 0; else location.href = a.href; }, ms); // back to this page after a change of mind: nothing to load
  }));
  // coming back with the browser's Back button: the page is shown again as it was left, so the highlight goes back to this page's link
  addEventListener('pageshow', ev => { if (!ev.persisted) return; clearTimeout(leave); leave = 0; rest(); mark($('.top [aria-current]')); });

  // a link to one question opens it
  const open = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.matches('.faq details')) d.open = true; };
  open(); addEventListener('hashchange', open);

  // Dental Guide: the myths are crossed out as they are read, and the drawing shows what happens after a tooth is lost.
  const jaw = $('#jaw');
  if (jaw) {
    const lines = [...document.querySelectorAll('.myths li')], keys = [...jaw.querySelectorAll('button')], tell = jaw.querySelectorAll('.tell p');
    const set = n => { jaw.dataset.at = n; jaw.style.setProperty('--at', n); keys.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); tell.forEach((p, i) => p.classList.toggle('on', i === n)); };
    let own = false; keys.forEach((b, i) => b.addEventListener('click', () => { own = true; set(i); }));
    if (!calm.matches && 'IntersectionObserver' in window) {
      lines.forEach(l => l.classList.add('wait'));
      const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); eye.unobserve(e.target); } }), { rootMargin: '0px 0px -28% 0px' });
      lines.forEach(l => eye.observe(l));
      const look = new IntersectionObserver(es => { if (es[0].isIntersecting) { look.disconnect(); setTimeout(() => { if (!own) set(1); }, 1100); } }, { threshold: .6 });
      look.observe(jaw.querySelector('svg'));
    }
  }
}
