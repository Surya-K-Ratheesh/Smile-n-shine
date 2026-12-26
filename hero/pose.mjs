// Where everything stands in the first picture of the home page. The live drawing (open.js) and the still picture that is there
// before it (first.mjs) both ask here, so one can take over from the other without anything moving.
// Lengths are CSS pixels from the middle of the screen, y down. Both functions are also written into the page as text: keep them free of outside names.
// Upright screens fill the room between the menu and the first words (cap: their top): the clinic's name, then the face, whose chin
// stays above the words. Ask once without cap to learn the foot, place the words on it, then ask again.
export function pose(W, H, wide, high, cap, probe, ml) { // stage size, window size, top of the first words, width of each word at size 1
  // the lead photo in its own pixels: 2015 below the mouth is where the screen ends, 150 is the top of the head, 1985 the mouth, 6150 the end of the sweater
  const tall = W / H < .9, phone = wide <= 900, foot = phone ? 64 + Math.max(0, H - high) : 0, short = !tall && H < 560, top = short ? 54 : phone ? 124 : 82;
  let s = Math.min(H * .84, W * .56) / 3850, my = H / 2 - 2015 * s + 14, size = 0; const from = phone ? 114 : 96;
  if (tall) {
    const chin = (cap || H * .68) - 12, lines = ml ? 2.07 : 1.6, tuck = ml ? .3 : .27, most = (W - 36) / (probe ? Math.max(...probe) : 2.2);
    size = Math.min(most, (chin - from) * .44 / (lines - tuck));
    s = Math.max(Math.min((chin - from - size * (lines - tuck)) / 2335, W * 1.02 / 2100), (H + 14 - chin) / 3665);
    my = chin - 500 * s - H / 2;
  }
  my = Math.max(my, H / 2 + 14 - 4165 * s);
  return { tall, phone, foot, short, top, from, size, s, my, head: my - 1835 * s };
}
export function names(W, H, p, cap, probe, ml) { // p: the pose, cap: top of the first words, probe: width of each word at size 1
  const left = W / 2 - 900 * p.s - W * .035, size = p.tall ? p.size : Math.min(left * 1.06 / Math.max(...probe), H * .32, p.short ? (cap - 60) / (ml ? 1.25 : .92) : H);
  return probe.map((w, i) => {
    const tw = w * size, roof = cap - H / 2 - size * (ml ? .32 : .16) - 14;
    return { size, tw, x: p.tall ? (i ? W / 2 - 18 - tw / 2 : -W / 2 + 18 + tw / 2) : (i ? 1 : -1) * (W * .465 - tw / 2),
      base: p.tall ? -H / 2 + p.from + size * (ml ? .95 : .8) + i * size * (ml ? 1.12 : .8) : Math.min(roof, Math.max(p.head + size * (ml ? 1.05 : .95), -H / 2 + (H < 560 ? 60 : 96) + size * .8)) };
  });
}
