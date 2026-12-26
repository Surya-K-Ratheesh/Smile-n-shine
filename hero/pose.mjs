// Where everything stands in the first picture of the home page. The live drawing (open.js) and the still picture that is there
// before it (first.mjs) both ask here, so one can take over from the other without anything moving.
// Lengths are CSS pixels from the middle of the screen, y down. Both functions are also written into the page as text: keep them free of outside names.
export function pose(W, H, wide, high) { // stage size, window size
  // the lead photo in its own pixels: 2015 below the mouth is where the screen ends, 150 is the top of the head, 1985 the mouth, 6150 the end of the sweater
  const tall = W / H < .9, phone = wide <= 900, foot = phone ? 64 + Math.max(0, H - high) : 0, short = !tall && H < 560, top = short ? 54 : phone ? 124 : 82;
  const s = tall ? Math.min((H - foot - top) * .73 / 3850, W * 1.02 / 2100) : Math.min(H * .84, W * .56) / 3850, floor = H / 2 + 14 - 4165 * s;
  const my = tall ? Math.max(floor, H / 2 - foot - 2015 * s + 14) : H / 2 - 2015 * s + 14;
  return { tall, phone, foot, short, top, s, my: Math.max(my, floor), head: my - 1835 * s };
}
export function names(W, H, p, cap, probe, ml) { // p: the pose, cap: top of the first words, probe: width of each word at size 1
  const left = W / 2 - 900 * p.s - W * .035, size = p.tall ? Math.min((W - 36) / Math.max(...probe), (ml ? .125 : .17) * H) : Math.min(left * 1.06 / Math.max(...probe), H * .32);
  return probe.map((w, i) => {
    const tw = w * size, roof = cap - H / 2 - size * (ml ? .32 : .16) - 14;
    return { size, tw, x: p.tall ? (i ? W / 2 - 18 - tw / 2 : -W / 2 + 18 + tw / 2) : (i ? 1 : -1) * (W * .465 - tw / 2),
      base: p.tall ? -H / 2 + 124 + size * (ml ? .95 : .8) + i * size * (ml ? 1.12 : .8) : Math.min(roof, Math.max(p.head + size * (ml ? 1.05 : .95), -H / 2 + (H < 560 ? 60 : 96) + size * .8)) };
  });
}
