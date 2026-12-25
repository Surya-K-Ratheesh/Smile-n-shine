// Cut-out pictures that rise out of the sun on Treatments and Specialists.
// size = [pixels wide, pixels high], fit = [width, centre from the sun's centre, bottom from the sun's centre], all in sun radii.
export const acts = {
  anjali: { size: [1302, 1736], fit: [2.1, 0, 1.46] },
  arun: { size: [759, 957], fit: [2.3, 0, 1.56] },
  block: { size: [880, 822], fit: [1.42, 0, 0.66] },
  braces: { size: [1066, 1094], fit: [1.72, 0, 0.72] },
  bridge: { size: [1860, 1550], fit: [3.0, -0.42, 1.02] },
  child: { size: [1085, 1421], fit: [1.75, 0, 0.99] },
  dentist: { size: [1426, 1251], fit: [2.3, 0.0, 1.02] },
  film: { size: [1705, 1229], fit: [2.75, 0, 0.72], shape: 'free' },
  grin: { size: [1271, 1522], fit: [2.05, -0.03, 1.15] },
  hand: { size: [1116, 1903], fit: [1.8, -0.05, 1.73] },
  jithin: { size: [1395, 1674], fit: [2.25, 0.12, 1.36] },
  jyothish: { size: [1271, 1713], fit: [2.05, 0, 1.42] },
  kavya: { size: [1209, 1827], fit: [1.95, 0, 1.61] },
  lakshmi: { size: [1519, 1519], fit: [2.45, -0.1, 1.11] },
  lips: { size: [1829, 1742], fit: [2.95, 0.22, 1.62], shape: 'round' },
  mirror: { size: [992, 2036], fit: [1.6, -0.02, 1.95] },
  nadeem: { size: [1302, 1647], fit: [2.1, 0, 1.32] },
  neethu: { size: [1271, 1851], fit: [2.05, 0.05, 1.65] },
  rakesh: { size: [1581, 1581], fit: [2.55, 0.15, 1.21] },
  shabeer: { size: [1333, 1566], fit: [2.15, 0, 1.19] },
};
// the picture for each treatment, and the short word that fills the sky behind it
export const treat = {
  medicine: { act: 'mirror', en: 'Check-up', ml: 'പരിശോധന' },
  rootcanal: { act: 'dentist', en: 'Root canal', ml: 'റൂട്ട് കനാൽ' },
  braces: { act: 'braces', en: 'Braces', ml: 'കമ്പി' },
  gums: { act: 'lips', en: 'Gums', ml: 'മോണ' },
  extraction: { act: 'film', en: 'Extraction', ml: 'പല്ലെടുക്കൽ' },
  implant: { act: 'block', en: 'Implant', ml: 'ഇംപ്ലാന്റ്' },
  bridge: { act: 'bridge', en: 'Bridge', ml: 'ബ്രിഡ്ജ്' },
  children: { act: 'child', en: 'Children', ml: 'കുട്ടികൾ' },
  habit: { act: 'grin', en: 'Habits', ml: 'ശീലങ്ങൾ' },
};
// one entry for each clinic specialist, in the order the page shows them: their own photo and first name
export const people = {
  8344: { act: 'rakesh', en: 'Rakesh', ml: 'രാകേഷ്' }, 15754: { act: 'kavya', en: 'Kavya', ml: 'കാവ്യ' }, 14644: { act: 'anjali', en: 'Anjali', ml: 'അഞ്ജലി' },
  11237: { act: 'shabeer', en: 'Shabeer', ml: 'ഷബീർ' }, 19050: { act: 'lakshmi', en: 'Lakshmi', ml: 'ലക്ഷ്മി' }, 10008: { act: 'nadeem', en: 'Nadeem', ml: 'നദീം' }, 19025: { act: 'neethu', en: 'Neethu', ml: 'നീതു' },
  15755: { act: 'jyothish', en: 'Jyothish', ml: 'ജ്യോതിഷ്' }, 16113: { act: 'arun', en: 'Arun', ml: 'അരുൺ' }, 11773: { act: 'jithin', en: 'Jithin', ml: 'ജിതിൻ' },
};
// a specialty whose doctor has no photo yet shows a stock picture and its own word: { pedo: { act: 'grin', en: 'Children', ml: 'കുട്ടികൾ' } }
export const noPhoto = {};
