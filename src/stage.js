{
  // Treatments, Specialists and Contact Us open under the same morning sky as the home page, and move with the scroll.
  const film = document.querySelector('#film'), sky = film.querySelector('.sky'), word = sky.querySelector('.giant'), sun = sky.querySelector('.sun');
  const prints = [...sky.querySelectorAll('.print')], arts = [...film.querySelectorAll('article')], says = arts.map(a => a.lastElementChild);
  const first = film.querySelector('.first'), then = film.querySelector('.then'), noon = sky.querySelector('.noon'), dusk = sky.querySelector('.dusk');
  const less = matchMedia('(prefers-reduced-motion:reduce)');
  const clamp = v => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3;
  const TILT = [-2.6, 2.2, -1.6, 2.8, -2.4, 1.6, -2, 2.4, -1.4, 1.8];
  let W, H, tall, still, base, tops = [], span = 1;

  const place = (el, q) => {
    const on = q.o === undefined || q.o > .01; el.style.visibility = on ? '' : 'hidden'; if (!on) return;
    el.style.opacity = q.o ?? 1; el.style.transform = `translate3d(${q.x - base[0] / 2}px,${q.y - base[1] / 2}px,0) rotate(${q.r}deg) scale(${q.s})`;
  };
  const between = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), r: mix(a.r, b.r, t), s: mix(a.s, b.s, t), o: mix(a.o ?? 1, b.o ?? 1, t) });
  const shine = (x, y, r) => { sun.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${r / 300})`; };
  const show = (el, o, y) => { el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = `translate3d(0,${y}px,0)`; };

  // Treatments: nine photos stand in the curve of a smile, gather into a pile, and leave it one by one.
  const smile = i => { const u = (i - 4) / 4; return tall
    ? { x: W * (.5 + u * .4), y: H * .55 - H * .13 * u * u, r: -u * 20, s: .47 - .14 * u * u }
    : { x: W * (.575 + u * .385), y: H * .735 - H * .2 * u * u, r: -u * 17, s: .5 - .14 * u * u }; };
  const pile = (i, e) => {
    const x = W * (tall ? .5 : .73), y = tall ? base[1] / 2 + 130 : H * .54;
    if (e >= 0) return { x: x + e * (tall ? 0 : 7), y: y - e * base[1] * .034, r: TILT[i], s: 1 - .045 * e, o: clamp(4 - e) };
    const t = -e; return tall ? { x: x - t * W * 1.15, y: y - t * H * .06, r: TILT[i] - t * 16, s: 1 } : { x: x + t * W * .12, y: y - t * H * 1.2, r: TILT[i] + t * 14, s: 1 };
  };
  const deal = y => {
    const h = clamp(y / tops[0]); let c = 0, i = arts.length - 1; while (i > 0 && y < tops[i]) i--;
    if (y > tops[0]) c = i === arts.length - 1 ? i : i + ease(clamp(((y - tops[i]) / H - .22) / ((tops[i + 1] - tops[i]) / H - .3)));
    prints.forEach((el, n) => { place(el, h < 1 ? between(smile(n), pile(n, n), ease(clamp(h * 1.5 - .5 * n / 8))) : pile(n, n - c)); el.style.pointerEvents = h < .4 ? '' : 'none'; el.tabIndex = h < .4 ? 0 : -1; });
    show(first, clamp(1 - h * 2.6), 0); word.style.opacity = clamp(1 - h * 1.7); word.style.transform = `translate3d(-50%,${-h * H * .35}px,0)`;
    if (!still) says.forEach((el, n) => { const r = (y - tops[n]) / H, last = n === arts.length - 1; el.style.opacity = r < 0 ? clamp((r + .42) / .3) : last ? 1 : clamp((.44 - r) / .24); });
    const k = c / 8, t = ease(h), up = Math.sin(Math.PI * k);
    shine(mix(W * .5, W * (tall ? .92 - .84 * k : .93 - .42 * k), t), mix(H * (tall ? .5 : .55), H * (tall ? .4 - .2 * up : .74 - .5 * up), t), mix(H * (tall ? .17 : .3), H * (tall ? .15 : .24), t));
    noon.style.opacity = up; dusk.style.opacity = k * k;
  };

  // Specialists: portraits crowd in, then settle into one wall with everyone's name.
  const seatOf = i => { if (tall) { const row = i < 3 ? 0 : i < 7 ? 1 : 2, n = [3, 4, 3][row], j = i - [0, 3, 7][row]; return [j - (n - 1) / 2, row - 1]; } return [[2, 0], [1, 1], [3, 1], [0, 0], [4, 0], [1, 0], [3, 0], [0, 1], [4, 1], [2, 1]][i].map((v, k) => v - (k ? .5 : 2)); };
  const crew = p => {
    const t = ease(clamp(p * 1.15));
    prints.forEach((el, i) => {
      const [a, b] = seatOf(i), wob = TILT[i];
      const far = tall ? { x: W * .5 + a * W * .27, y: H * .49 + b * H * .135 + wob * 2, r: wob * 2, s: i === 0 ? .92 : .8 } : { x: W * .69 + a * W * .16, y: H * .92 + b * H * .52 + (i === 0 ? -.03 : wob * .012) * H, r: wob * 1.8, s: i === 0 ? 1.12 : 1 };
      const near = tall ? { x: W * .5 + a * W * .235, y: H * .66 + b * Math.min(H * .185, W * .31), r: wob * .5, s: W * .215 / base[0] } : { x: W * .66 + a * W * .122, y: H * .5 + b * H * .41, r: wob * .32, s: Math.min(W * .112 / base[0], H * .34 / base[1]) };
      place(el, between(far, near, t)); el.style.setProperty('--name', clamp(p * 4 - 2.6));
    });
    show(first, clamp(1 - p * 2.6), -p * 60); show(then, clamp(p * 3 - 1.4), (1 - clamp(p * 3 - 1.4)) * 40);
    word.style.opacity = clamp(1 - p * 1.8); word.style.transform = `translate3d(-50%,${-p * H * .3}px,0)`;
    shine(mix(W * (tall ? .5 : .68), W * (tall ? .84 : .3), t), mix(H * .5, H * (tall ? .2 : .86), t), H * (tall ? .2 : .36));
  };

  // Contact Us: the chair turns (hero.js) while the sun crosses the sky.
  const seat = p => {
    const t = ease(p); show(first, clamp(1 - p * 2.6), -p * 60); show(then, clamp(p * 3 - 1.4), (1 - clamp(p * 3 - 1.4)) * 40);
    word.style.opacity = clamp(1 - p * 1.6); word.style.transform = `translate3d(-50%,${-p * H * .3}px,0)`; dusk.style.opacity = t * .8;
    shine(W * (tall ? mix(.5, .72, t) : mix(.575, .8, t)), H * (tall ? mix(.38, .64, t) : mix(.5, .42, t)), H * (tall ? .17 : mix(.33, .3, t)));
  };

  const draw = () => {
    const y = still ? 0 : Math.max(0, -film.getBoundingClientRect().top);
    if (arts.length) deal(y); else (prints.length ? crew : seat)(still ? 0 : clamp(y / span));
  };
  const size = () => {
    still = less.matches || innerHeight < 480; film.classList.toggle('go', !still); film.classList.toggle('still', still);
    W = sky.clientWidth; H = sky.clientHeight; tall = W / H < .9;
    if (arts.length) base = tall ? [Math.min(W * .64, H * .34), Math.min(W * .7, H * (H < 700 ? .26 : .345))] : [Math.min(W * .36, H * .6), Math.min(W * .45, H * .72)];
    else if (prints.length) base = tall ? [W * .34, W * .425] : [W * .165, W * .206];
    film.style.setProperty('--pile', (base ? base[1] : 0) + 'px');
    prints.forEach((el, i) => { if (arts.length) el.style.zIndex = 9 - i; el.style.width = base[0] + 'px'; el.style.height = base[1] + 'px'; });
    word.style.fontSize = '100px'; word.style.fontSize = Math.min(W * .93 / word.offsetWidth * 100, H * (tall ? .3 : .46)) + 'px';
    const t0 = film.getBoundingClientRect().top; tops = arts.map(a => a.getBoundingClientRect().top - t0); span = film.offsetHeight - 2 * H;
    says.forEach(el => { if (still) el.removeAttribute('style'); }); draw(); film.classList.add('set'); dispatchEvent(new Event('scroll')); // the menu bar reads the new height
  };
  let due = 0; const ask = () => { if (!due) due = requestAnimationFrame(() => { due = 0; draw(); }); };
  size(); document.fonts?.ready.then(size); new ResizeObserver(size).observe(sky); less.addEventListener('change', size); addEventListener('scroll', ask, { passive: true });

  // Specialists: every specialty is a sheet that slides over the one before. Sheets taller than the screen scroll to their end first.
  const roles = [...document.querySelectorAll('.role')];
  if (roles.length) {
    const fit = () => roles.forEach(r => { r.style.top = Math.min(0, innerHeight - r.offsetHeight) + 'px'; });
    const ro = new ResizeObserver(fit); roles.forEach(r => ro.observe(r)); addEventListener('resize', fit); fit();
    // with the keyboard, going back to a covered sheet brings it forward again
    roles.forEach((r, i) => r.addEventListener('focusin', () => { const next = roles[i + 1]; if (next && next.getBoundingClientRect().top < innerHeight * .6) r.previousElementSibling.scrollIntoView(); }));
  }
  // a link from another page lands on its treatment or specialty at once instead of flying past all the others
  const land = () => { const to = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView({ behavior: 'instant' }); };
  let moved = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => { moved = true; }, { once: true, passive: true }));
  land(); addEventListener('load', () => { if (!moved) land(); }); document.fonts?.ready.then(() => requestAnimationFrame(() => { if (!moved) land(); }));
}
