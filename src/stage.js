{
  // Treatments, Specialists and Contact Us open under the same morning sky as the home page, and move with the scroll.
  const film = document.querySelector('#film'), sky = film.querySelector('.sky'), word = sky.querySelector('.giant'), sun = sky.querySelector('.sun');
  const acts = [...sky.querySelectorAll('.act')].map(el => ({ el, word: el.querySelector('.giant'), port: el.querySelector('.port'), img: el.querySelector('img'), tag: el.querySelector('.tag'), pic: el.dataset.pic, fit: el.dataset.fit.split(',').map(Number) }));
  const arts = [...film.querySelectorAll('article')], says = arts.map(a => a.lastElementChild);
  const first = film.querySelector('.first'), then = film.querySelector('.then'), noon = sky.querySelector('.noon'), dusk = sky.querySelector('.dusk');
  const less = matchMedia('(prefers-reduced-motion:reduce)');
  const clamp = v => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  let W, H, tall, still, tops = [], stops = [], span = 1, sx, sy, r;

  const shine = (x, y, r) => { sun.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${r / 300})`; };
  const show = (el, o, y) => { el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = `translate3d(0,${y}px,0)`; };

  // Treatments and Specialists: one sun, and one picture at a time. Each rises out of the sun, stays while its text is read,
  // and sinks back before the next one comes up. The word behind it travels sideways, and the light in the sky changes.
  const STEP = .9;
  const play = y => {
    let k = stops.length - 1; while (k > 0 && y < stops[k]) k--;
    const gap = (stops[k + 1] - stops[k]) || 1, t = k === stops.length - 1 ? 0 : clamp(((y - stops[k]) / gap - .26) / .7), slide = ease(t), down = clamp(t / .46) ** 2, up = 1 - (1 - clamp((t - .4) / .6)) ** 3;
    acts.forEach((a, i) => {
      const near = i === k || (i === k + 1 && t > 0); a.el.style.visibility = near ? 'visible' : 'hidden'; if (!near) return;
      const twin = acts[i === k ? k + 1 : k]?.pic === a.pic, q = twin ? 1 : i === k ? 1 - down : up; // how far it has come out of the sun
      a.port.style.visibility = twin && i > k && t < 1 ? 'hidden' : '';
      a.img.style.transform = `translate3d(0,${((1 - q) * a.drop).toFixed(1)}px,0)`; if (a.free) a.img.style.opacity = q;
      a.word.style.transform = `translate3d(${((i === k ? -slide : 1 - slide) * W * 1.04).toFixed(1)}px,0,0)`;
      if (a.tag) a.tag.style.opacity = i === k ? clamp(1 - t * 14) : clamp(t * 14 - 13);
    });
    if (still) return;
    show(first, clamp(1 - y / H * 3), 0);
    says.forEach((el, n) => { const v = (y - tops[n]) / H, end = (n === arts.length - 1 ? 9 : (tops[n + 1] - tops[n]) / H) - 1; el.style.opacity = v < 0 ? clamp((v + .34) / .26) : clamp((end + (tall ? .2 : .36) - v) / (tall ? .14 : .22)); if (tall) { const box = arts[n].getBoundingClientRect(), lost = Math.max(0, -(box.bottom - el.offsetHeight)); el.style.transform = v > 0 && lost ? `translateY(${lost}px)` : ''; } });
    const c = (k + slide) % 3; noon.style.opacity = clamp(1 - Math.abs(c - 1)); dusk.style.opacity = clamp(1 - Math.abs(c - 2));
  };
  const frame = () => {
    r = tall ? Math.min(W * .37, H * (H < 700 ? .163 : .185)) : Math.min(H * .345, W * .2); sx = tall ? W * .5 : W * .635; sy = tall ? 176 + r * 1.12 : H * .57; shine(sx, sy, r);
    const f = v => v.toFixed(1), far = r * 1.9;
    sky.style.setProperty('--pop', `path("M${f(sx - r)} ${f(sy)}A${f(r)} ${f(r)} 0 0 0 ${f(sx + r)} ${f(sy)}L${f(sx + far)} ${f(sy)}L${f(sx + far)} -99L${f(sx - far)} -99L${f(sx - far)} ${f(sy)}Z")`);
    sky.style.setProperty('--round', `circle(${f(r)}px at ${f(sx)}px ${f(sy)}px)`);
    ['sx', 'sy', 'r'].forEach((n, i) => film.style.setProperty('--' + n, [sx, sy, r][i].toFixed(1) + 'px'));
    acts.forEach(a => { const [w, x, b] = a.fit, m = a.img, wide = w * r, high = wide * m.height0 / m.width0; a.free = a.el.classList.contains('free');
      Object.assign(m.style, { width: wide + 'px', left: sx + x * r - wide / 2 + 'px', top: sy + b * r - high + 'px' }); a.drop = a.free ? r * .7 : high + (1.05 - b) * r; });
    stops = [0]; arts.forEach((a, n) => { for (let j = 0; j < (+a.dataset.acts || 1); j++) stops.push(tops[n] + j * STEP * H); });
  };

  // Contact Us: the chair turns (hero.js) while the sun crosses the sky.
  const seat = p => {
    const t = ease(p); show(first, clamp(1 - p * 2.6), -p * 60); show(then, clamp(p * 3 - 1.4), (1 - clamp(p * 3 - 1.4)) * 40);
    word.style.opacity = clamp(1 - p * 1.6); word.style.transform = `translate3d(-50%,${-p * H * .3}px,0)`; dusk.style.opacity = t * .8;
    shine(W * (tall ? mix(.5, .72, t) : mix(.575, .8, t)), H * (tall ? mix(.38, .64, t) : mix(.5, .42, t)), H * (tall ? .17 : mix(.33, .3, t)));
  };

  const draw = () => {
    const y = still ? 0 : Math.max(0, -film.getBoundingClientRect().top);
    if (acts.length) play(y); else seat(still ? 0 : clamp(y / span));
  };
  const size = () => {
    still = less.matches || innerHeight < 480; film.classList.toggle('go', !still); film.classList.toggle('still', still);
    W = sky.clientWidth; H = sky.clientHeight; tall = W / H < .9;
    sky.querySelectorAll('.giant').forEach(g => { g.style.fontSize = '100px'; g.style.fontSize = Math.min(W * .93 / g.offsetWidth * 100, H * (tall ? .16 : .44)) + 'px'; });
    // on a wide screen each word stops above the text it belongs to
    if (acts.length && !still && !tall) { let i = 1; says.forEach((el, n) => { const top = el.firstElementChild.offsetTop; for (let j = 0; j < (+arts[n].dataset.acts || 1); j++, i++) { const g = acts[i]?.el.querySelector('.giant'); if (g) g.style.fontSize = Math.min(parseFloat(g.style.fontSize), Math.max(H * .2, (top - g.offsetTop) / (g.offsetHeight / parseFloat(g.style.fontSize) * .93))) + 'px'; } }); }
    const t0 = film.getBoundingClientRect().top; tops = arts.map(a => a.getBoundingClientRect().top - t0); span = film.offsetHeight - 2 * H; if (acts.length) frame();
    [first, ...says].forEach(el => { if (still) el?.removeAttribute('style'); }); draw(); film.classList.add('set'); dispatchEvent(new Event('scroll')); // the menu bar reads the new height
  };
  let due = 0; const ask = () => { if (!due) due = requestAnimationFrame(() => { due = 0; draw(); }); };
  acts.forEach(({ img }) => { img.width0 = +img.getAttribute('width'); img.height0 = +img.getAttribute('height'); });
  size(); document.fonts?.ready.then(size); new ResizeObserver(size).observe(sky); less.addEventListener('change', size); addEventListener('scroll', ask, { passive: true });

  // a link from another page lands on its treatment or specialty at once instead of flying past all the others
  arts.forEach((a, n) => a.addEventListener('focusin', e => { if (!still && e.target.matches(':focus-visible')) scrollTo({ top: film.getBoundingClientRect().top + scrollY + tops[n], behavior: 'instant' }); }));
  const land = () => { const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!to) return; if (to.matches('details') && !to.open) to.firstElementChild.click(); (innerWidth > 900 && to.closest('.care') || to).scrollIntoView({ behavior: 'instant' }); };
  addEventListener('hashchange', land);
  let moved = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => { moved = true; }, { once: true, passive: true }));
  land(); addEventListener('load', () => { if (!moved) land(); }); document.fonts?.ready.then(() => requestAnimationFrame(() => { if (!moved) land(); }));
}
