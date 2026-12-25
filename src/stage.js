{
  // Treatments, Specialists and Contact Us open under the same morning sky as the home page, and move with the scroll.
  const film = document.querySelector('#film'), sky = film.querySelector('.sky'), word = sky.querySelector('.giant'), sun = sky.querySelector('.sun');
  const acts = [...sky.querySelectorAll('.act')].map(el => ({ el, word: el.querySelector('.giant'), port: el.querySelector('.port'), img: el.querySelector('img'), tag: el.querySelector('.tag'), pic: el.dataset.pic, fit: el.dataset.fit.split(',').map(Number) }));
  const arts = [...film.querySelectorAll('article')], says = arts.map(a => a.lastElementChild);
  const first = film.querySelector('.first'), then = film.querySelector('.then'), noon = sky.querySelector('.noon'), dusk = sky.querySelector('.dusk');
  const less = matchMedia('(prefers-reduced-motion:reduce)');
  const clamp = v => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  let W, H, tall, still, span = 1, sx, sy, r;

  const shine = (x, y, r) => { sun.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${r / 300})`; };
  const show = (el, o, y) => { el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = `translate3d(0,${y}px,0)`; };

  // Treatments and Specialists: one sun, and one picture at a time. at = where the show is now, goal = where it is going.
  // It only ever rests on a whole number, so no screen can stop halfway. The word travels sideways, the picture sinks into
  // the sun and the next one rises out of it, and the light in the sky changes.
  let at = 0, goal = 0, speed = 0, last = 0, clock = 0;
  const N = acts.length, from = []; arts.reduce((n, a, i) => { from[i] = n; return n + (+a.dataset.acts || 1); }, 1);
  const till = n => from[n] + (+arts[n].dataset.acts || 1) - 1;
  const play = () => {
    const p = Math.max(0, Math.min(N - 1, at)), k = Math.min(Math.floor(p), Math.max(0, N - 2)), t = p - k, down = clamp(t / .5) ** 2, up = 1 - (1 - clamp((t - .2) / .8)) ** 2;
    acts.forEach((a, i) => {
      const near = (i === k && t < 1) || (i === k + 1 && t > 0); a.el.style.visibility = near ? 'visible' : 'hidden'; if (!near) return;
      const twin = acts[i === k ? k + 1 : k]?.pic === a.pic, q = twin ? 1 : i === k ? 1 - down : up; // how far it has come out of the sun
      a.port.style.visibility = twin && i > k && t < 1 ? 'hidden' : '';
      a.img.style.transform = `translate3d(0,${((1 - q) * a.drop).toFixed(1)}px,0)`; if (a.free) a.img.style.opacity = q;
      a.word.style.transform = `translate3d(${((i === k ? -t : 1 - t) * W * 1.04).toFixed(1)}px,0,0)`;
      if (a.tag) a.tag.style.opacity = clamp(1 - (i === k ? t : 1 - t) * 8);
    });
    const c = p % 3; noon.style.opacity = clamp(1 - Math.abs(c - 1)); dusk.style.opacity = clamp(1 - Math.abs(c - 2));
    if (still) return;
    [first, ...says].forEach((el, i) => { const a = i ? from[i - 1] : 0, b = i ? till(i - 1) : 0, d = p < a ? a - p : p > b ? b - p : 0; el.style.opacity = clamp(1 - Math.abs(d) * 2.4); el.style.transform = d ? `translate3d(${(Math.max(-1, Math.min(1, d)) * W * .16).toFixed(1)}px,0,0)` : ''; });
    arts.forEach((a, n) => a.classList.toggle('now', goal >= from[n] && goal <= till(n))); marks.forEach((m, n) => m.toggleAttribute('aria-current', arts[n].classList.contains('now')));
    film.classList.toggle('open', goal > 0);
  };
  const marks = [...film.querySelectorAll('.dots a')];
  // a soft spring, so a second scroll during the slide carries on from its speed instead of starting again
  const tick = now => {
    const dt = Math.min(.04, (now - last) / 1000 || .016); last = now;
    for (let i = 0; i < 4; i++) { const h = dt / 4; speed += (64 * (goal - at) - 16 * speed) * h; at += speed * h; }
    if (Math.abs(goal - at) < .0012 && Math.abs(speed) < .01) { at = goal; speed = 0; clock = 0; } else clock = requestAnimationFrame(tick);
    play();
  };
  const slide = (n, jump) => {
    if (n === goal && !jump) return; goal = n;
    if (jump || still) { at = n; speed = 0; return play(); }
    if (Math.abs(goal - at) > 1.6) at = goal - Math.sign(goal - at); // a long way: show only the last slide of it
    if (!clock) { last = performance.now(); clock = requestAnimationFrame(tick); }
  };
  const frame = () => {
    const full = film.classList.contains('full'), room = film.dataset.tab && tall && !still ? (S - (S < 700 ? 166 : 176) - 28 - Math.max(...says.map(el => el.lastElementChild.offsetTop + el.lastElementChild.offsetHeight - el.firstElementChild.offsetTop))) / 2.12 : 1e4;
    r = tall ? Math.max(38, Math.min(W * .37, H * (H < 700 ? .163 : .185), room)) : Math.min(H * .345, W * (full ? .165 : .2)); sx = tall || full ? W * .5 : W * .635; sy = tall ? (film.dataset.tab && S < 700 ? 166 : 176) + r * 1.12 : H * .57; shine(sx, sy, r);
    const f = v => v.toFixed(1), far = r * 1.9;
    sky.style.setProperty('--pop', `path("M${f(sx - r)} ${f(sy)}A${f(r)} ${f(r)} 0 0 0 ${f(sx + r)} ${f(sy)}L${f(sx + far)} ${f(sy)}L${f(sx + far)} -99L${f(sx - far)} -99L${f(sx - far)} ${f(sy)}Z")`);
    sky.style.setProperty('--round', `circle(${f(r)}px at ${f(sx)}px ${f(sy)}px)`);
    ['sx', 'sy', 'r'].forEach((n, i) => film.style.setProperty('--' + n, [sx, sy, r][i].toFixed(1) + 'px'));
    acts.forEach(a => { const [w0, x, b] = a.fit, w = full ? Math.min(w0, a.el.classList.contains('free') ? 2.1 : 9) : w0, m = a.img, wide = w * r, high = wide * m.height0 / m.width0; a.free = a.el.classList.contains('free');
      Object.assign(m.style, { width: wide + 'px', left: sx + x * r - wide / 2 + 'px', top: sy + b * r - high + 'px' }); a.drop = a.free ? r * .7 : high + (1.05 - b) * r; });
  };

  // Contact Us: the chair turns (hero.js) while the sun crosses the sky.
  const seat = p => {
    const t = ease(p); show(first, clamp(1 - p * 2.6), -p * 60); show(then, clamp(p * 3 - 1.4), (1 - clamp(p * 3 - 1.4)) * 40);
    word.style.opacity = clamp(1 - p * 1.6); word.style.transform = `translate3d(-50%,${-p * H * .3}px,0)`; dusk.style.opacity = t * .8;
    shine(W * (tall ? mix(.5, .72, t) : mix(.575, .8, t)), H * (tall ? mix(.38, .64, t) : mix(.5, .42, t)), H * (tall ? .17 : mix(.33, .3, t)));
  };

  const top0 = () => film.getBoundingClientRect().top + scrollY, y = () => scrollY - top0();
  const draw = () => {
    if (!N) return seat(still ? 0 : clamp(y() / span));
    if (still) return slide(0, true); if (!moving) slide(Math.max(0, Math.min(N - 1, Math.round(y() / S))), !ready);
  };
  const size = () => {
    still = less.matches || innerHeight < 480; film.classList.toggle('go', !still); film.classList.toggle('still', still);
    W = sky.clientWidth; H = sky.clientHeight; tall = W / H < .9; S = N ? film.querySelector('.opening').offsetHeight || H : H;
    const words = () => sky.querySelectorAll('.giant').forEach(g => { g.style.fontSize = '100px'; g.style.fontSize = Math.min(W * .93 / g.offsetWidth * 100, H * (tall ? .16 : .44)) + 'px'; });
    const roof = el => Math.min(el.firstElementChild.offsetTop, el.querySelector('.side')?.offsetTop || 1e4);
    words(); [first, ...says].forEach(el => { if (still) el?.removeAttribute('style'); });
    if (N) {
      film.style.height = still ? '' : (N - 1) * S + 2 * H + 'px';
      // everything about a treatment stands around the picture when the window has room for it, otherwise one part at a time
      if (film.dataset.tab) { film.classList.toggle('full', !still && !tall && W >= 1100); if (film.classList.contains('full') && says.some(el => roof(el) < acts[0].word.offsetTop + H * .165)) film.classList.remove('full'); }
      // on a wide screen each word stops above the text it belongs to
      if (!still && !tall) says.forEach((el, n) => { for (let i = from[n]; i <= till(n); i++) { const g = acts[i].word, f = parseFloat(g.style.fontSize); g.style.fontSize = Math.min(f, Math.max(H * .13, (roof(el) - g.offsetTop) / (g.offsetHeight / f * .93))) + 'px'; } });
      frame();
    }
    span = film.offsetHeight - 2 * H; if (N && ready && !still && goal && y() < edge() + 2) { goTo(goal); } draw(); if (N) play(); film.classList.add('set'); dispatchEvent(new Event('scroll')); // the menu bar reads the new height
  };

  // One scroll, one swipe or one key press = one screen. The page itself jumps there at once behind the fixed stage, and the slide
  // plays in time, not in step with the wheel. After the last screen the next section glides over it.
  let S = 0, moving = 0, ready = false, held = false, lock = 0, lastT = 0, lastD = 0, finger = null, rest = 0;
  const edge = () => (N - 1) * S, goTo = n => scrollTo({ top: Math.round(top0() + n * S), behavior: 'instant' });
  const glide = to => {
    cancelAnimationFrame(moving); const a = scrollY, b = Math.round(top0() + to), t0 = performance.now();
    const run = now => { const t = clamp((now - t0) / 780), e = t < .5 ? 8 * t ** 4 : 1 - (2 - 2 * t) ** 4 / 2; scrollTo({ top: a + (b - a) * e, behavior: 'instant' }); if (t < 1) moving = requestAnimationFrame(run); else { moving = 0; ask(); } };
    moving = requestAnimationFrame(run);
  };
  const can = dir => { if (still || !N) return false; const v = y(); return v < -2 ? false : dir > 0 ? v < edge() + H - 2 : v <= edge() + H + 2 && !(goal === 0 && v < S / 2); };
  const step = dir => {
    const v = y();
    if (v > edge() + 2) return glide(edge() + (dir > 0 ? H : 0));
    if (goal + dir > N - 1) return glide(edge() + H);
    const n = Math.max(0, goal + dir); slide(n); goTo(n);
  };
  if (N) {
    addEventListener('wheel', e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY || still) return;
      const now = e.timeStamp, d = Math.abs(e.deltaY), dir = Math.sign(e.deltaY);
      // the long tail of a touchpad swipe gets smaller and smaller: it belongs to the slide that has already played
      const fresh = now - lastT > (d < lastD ? 400 : 160) || d > lastD * 1.4 + 6 || (d >= 50 && d === lastD); lastT = now; lastD = d;
      if (now < lock || moving || Math.abs(goal - at) > .08 || (held && !fresh)) return e.preventDefault();
      held = false; if (!can(dir)) return;
      e.preventDefault(); step(dir); held = true; lock = now + 600;
    }, { passive: false });
    addEventListener('touchstart', e => { finger = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, mine: null, done: false } : null; }, { passive: true });
    addEventListener('touchmove', e => {
      if (!finger || e.touches.length > 1) return; const dx = finger.x - e.touches[0].clientX, dy = finger.y - e.touches[0].clientY;
      if (finger.mine === null) { if (Math.abs(dx) + Math.abs(dy) < 4) return; finger.mine = e.cancelable && Math.abs(dy) >= Math.abs(dx) && can(Math.sign(dy)); }
      if (!finger.mine) return; if (e.cancelable) e.preventDefault();
      if (!finger.done && Math.abs(dy) > 22 && can(Math.sign(dy))) { finger.done = true; if (!moving) step(Math.sign(dy)); }
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(k => addEventListener(k, () => { finger = null; settle(); }, { passive: true }));
    addEventListener('keydown', e => {
      const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
      if (!dir || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea,[contenteditable]') || (e.key === ' ' && e.target.closest('button,a,summary')) || !can(dir)) return;
      e.preventDefault(); if (!moving) step(dir);
    });
    marks.forEach((m, n) => m.addEventListener('click', e => { if (still) return; e.preventDefault(); slide(from[n]); goTo(from[n]); history.replaceState(null, '', m.hash); }));
    film.addEventListener('click', e => { const b = e.target.closest('.tabs button'); if (!b) return; film.dataset.tab = b.dataset.tab; film.querySelectorAll('.tabs button').forEach(q => q.setAttribute('aria-pressed', q.dataset.tab === b.dataset.tab)); });
  }
  // whatever moved the page (a dragged scroll bar, a flick up from below), it never rests between two screens
  const settle = () => { clearTimeout(rest); if (N && !still) rest = setTimeout(() => {
    const v = y(); if (finger || moving || v <= 0 || v >= edge() + H - 2) return;
    if (v > edge() + 2) glide(edge() + (v > edge() + H / 2 ? H : 0)); else if (Math.abs(v - goal * S) > 1) goTo(goal);
  }, 130); };
  let due = 0; const ask = () => { if (!due) due = requestAnimationFrame(() => { due = 0; draw(); }); };
  acts.forEach(({ img }) => { img.width0 = +img.getAttribute('width'); img.height0 = +img.getAttribute('height'); });
  size(); document.fonts?.ready.then(size); new ResizeObserver(size).observe(sky); less.addEventListener('change', size); addEventListener('scroll', () => { ask(); settle(); }, { passive: true });

  // a link from another page lands on its treatment or specialty at once instead of flying past all the others
  arts.forEach((a, n) => a.addEventListener('focusin', e => { if (!still && e.target.matches(':focus-visible')) { if (goal < from[n] || goal > till(n) || y() > edge()) { slide(from[n]); goTo(from[n]); } } }));
  const land = () => {
    const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!to) return; const n = arts.indexOf(to);
    if (n >= 0 && !still) { slide(from[n], true); return goTo(from[n]); }
    if (to.matches('details') && !to.open) to.firstElementChild.click(); to.scrollIntoView({ behavior: 'instant' });
  };
  addEventListener('hashchange', land);
  let moved = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => { moved = true; }, { once: true, passive: true }));
  land(); ready = true; addEventListener('load', () => { if (!moved) land(); }); document.fonts?.ready.then(() => requestAnimationFrame(() => { if (!moved) land(); }));
}
