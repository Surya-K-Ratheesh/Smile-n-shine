// The clinic emblem and icons as inline SVG.
const r = n => +n.toFixed(1);
export const TOOTH = 'M100 52C84 40 66 30 48 34C20 40 12 72 20 104C26 128 34 140 36 164C38 192 44 220 58 222C74 224 74 190 80 170C84 156 92 150 100 150C108 150 116 156 120 170C126 190 126 224 142 222C156 220 162 192 164 164C166 140 174 128 180 104C188 72 180 40 152 34C134 30 116 40 100 52Z';

export const emblem = (t, id) => {
  const ml = t.lang === 'ml';
  const top = ml ? 'മൾട്ടി സ്പെഷ്യാലിറ്റി' : 'MULTISPECIALITY', bot = ml ? 'ഡെന്റൽ ക്ലിനിക്ക്' : 'DENTAL CLINIC';
  const arc = (R, a, b, s = 1) => { const p = d => [r(200 + R * Math.cos(d * Math.PI / 180)), r(200 + R * Math.sin(d * Math.PI / 180))].join(' '); return `M${p(a)}A${R} ${R} 0 0 ${s} ${p(b)}`; };
  return `<svg class="emblem ${ml ? 'eml' : ''}" viewBox="0 0 400 400" aria-hidden="true"><path fill="var(--tint)" transform="translate(96 72) scale(1.04)" d="${TOOTH}"/>
<g fill="none" stroke="currentColor" stroke-width="5"><path d="${arc(188, 191, 349)}"/><path d="${arc(188, 169, 11, 0)}"/><path d="${arc(128, 208, 332)}"/><path d="${arc(128, 152, 28, 0)}"/></g>
<defs><path id="${id}a" d="${arc(147, 180, 360)}"/><path id="${id}b" d="${arc(ml ? 172 : 169, 180, 0, 0)}"/></defs>
<g fill="currentColor" text-anchor="middle"><text class="ring"><textPath href="#${id}a" startOffset="50%">${top}</textPath></text><text class="ring"><textPath href="#${id}b" startOffset="50%">${bot}</textPath></text>
<text class="word" x="200" y="219" ${ml ? 'textLength="372"' : 'textLength="392"'} lengthAdjust="spacingAndGlyphs">${ml ? t.name : 'SMILE N SHINE'}</text><text class="est" x="200" y="296">${t.est}</text></g></svg>`;
};

export const icon = {
  wa: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.100-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.100l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .2-1.200c-.1-.2-.3-.2-.5-.3Z"/></svg>',
  globe: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.500 9h17M3.500 15h17"/></g></svg>',
  tel: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11.400 11.400 0 0 0 .57 3.570 1 1 0 0 1-.25 1Z"/></svg>',
};
