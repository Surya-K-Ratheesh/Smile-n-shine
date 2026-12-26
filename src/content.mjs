// All clinic facts and wording live here. Edit, then run: node src/build.mjs
export const clinic = {
  phone: '9895636317', emergency: '8893321195', landline: '0497 2796195', landlineIntl: '+914972796195',
  email: 'smilenshinekannur@gmail.com', since: 2011,
  map: 'https://www.google.com/maps/search/?api=1&query=Smile+N+Shine+Dental+Clinic+Fathima+Complex+Kannadiparamba+Kannur',
  // minutes from midnight, India time. Sunday (0) is closed.
  sessions: [[600, 780], [840, 1080]],
};
export const chief = { en: ['Dr. Rakesh V.K.P.', 'BDS, MDS', 'Oral Medicine & Radiology'], ml: ['ഡോ. രാകേഷ് വി.കെ.പി.', 'ബി.ഡി.എസ്, എം.ഡി.എസ്', 'ഓറൽ മെഡിസിൻ & റേഡിയോളജി'], reg: 8344 };
export const consultants = [
  { reg: 11773, photo: 'jithin', en: ['Dr. Jithin P.M.', 'Pedodontist', "Children’s teeth"], ml: ['ഡോ. ജിതിൻ പി.എം.', 'കുട്ടികളുടെ സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 15754, photo: 'kavya', en: ['Dr. Kavya Maheeshan', 'Endodontist', 'Root canals'], ml: ['ഡോ. കാവ്യാ മഹീശൻ', 'റൂട്ട്കനാൽ സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 14644, photo: 'anjali', en: ['Dr. Anjali C.V.', 'Endodontist', 'Root canals'], ml: ['ഡോ. അഞ്ജലി സി.വി.', 'റൂട്ട്കനാൽ സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 11237, photo: 'shabeer', en: ['Dr. Shabeer Ali K.P.', 'Periodontist', 'Gums'], ml: ['ഡോ. ഷബീർ അലി കെ.പി.', 'മോണരോഗ സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 19050, photo: 'lakshmi', en: ['Dr. Lakshmi Damodaran', 'Periodontist', 'Gums'], ml: ['ഡോ. ലക്ഷ്മി ദാമോദരൻ', 'മോണരോഗ സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 10008, photo: 'nadeem', en: ['Dr. Nadeem Abdul Rahman', 'Prosthodontist', 'Replacement teeth'], ml: ['ഡോ. നദീം അബ്ദുൾ റഹ്‌മാൻ', 'കൃത്രിമ പല്ല് സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 19025, photo: 'neethu', en: ['Dr. Neethu N.P.', 'Prosthodontist', 'Replacement teeth'], ml: ['ഡോ. നീതു എൻ.പി.', 'കൃത്രിമ പല്ല് സ്പെഷ്യലിസ്റ്റ്', ''] },
  { reg: 15755, photo: 'jyothish', en: ['Dr. Jyothish K.', 'Oral & Maxillofacial Surgeon', 'Mouth and jaw surgery'], ml: ['ഡോ. ജ്യോതിഷ് കെ.', 'ഓറൽ സർജൻ', ''] },
  { reg: 16113, photo: 'arun', en: ['Dr. Arun P.', 'Orthodontist', 'Braces'], ml: ['ഡോ. അരുൺ പി.', 'ദന്തക്രമീകരണ സ്പെഷ്യലിസ്റ്റ്', ''] },
];
// The order on the wall of portraits: women in the first row, men in the second, five each.
export const wall = ['kavya', 'anjali', 'lakshmi', 'neethu', 'sumayya', 'jithin', 'shabeer', 'nadeem', 'jyothish', 'arun'];
// who = registration numbers of the matching specialists
// Not a dentist: no registration number, no MDS and no link to a dental branch.
export const allied = [
  { photo: 'sumayya', en: ['Sumayya C.P.', 'Consultant Psychologist'], ml: ['സുമയ്യ സി.പി.', 'കൺസൾട്ടന്റ് സൈക്കോളജിസ്റ്റ്'] },
];
export const services = [
  { id: 'medicine', who: [8344], en: ['Oral medicine & radiology', 'Tests and treatment for mouth cancer risk and other soft tissue conditions of the mouth, with the X-rays they need.', 'A sore or patch in the mouth'], ml: ['ഓറൽ മെഡിസിൻ & റേഡിയോളജി', 'വായിൽ വരുന്ന അർബുദരോഗ സാധ്യതയും, വായിൽ മറ്റ് മൃദുകോശ രോഗങ്ങൾക്കുള്ള ടെസ്റ്റുകളും, ചികിത്സകളും അതുമായി ബന്ധപ്പെട്ട എക്സറേ പരിശോധനയും.', 'വായിലെ പുണ്ണ് / പാട്'] },
  { id: 'rootcanal', who: [15754, 14644], en: ['Root canal treatment', 'Clears the infection from a painful tooth so it can stay in place instead of being pulled out.', 'Toothache'], ml: ['റൂട്ട് കനാൽ ചികിത്സ', 'വേദനയുള്ള പല്ലുകൾ പറിച്ച് മാറ്റാതെ പഴുപ്പ് നീക്കം ചെയ്ത് നിലനിർത്തുന്ന ചികിത്സ.', 'പല്ലുവേദന'] },
  { id: 'braces', who: [16113], en: ['Fixed orthodontic treatment', 'Braces that bring protruding, crooked and gapped teeth into line.', 'Crooked or gapped teeth'], ml: ['പല്ലിൽ കമ്പിയിടൽ', 'പൊങ്ങിയതും, നിരതെറ്റിയതും, വിടവുള്ളതുമായ പല്ലുകൾ ക്രമീകരിച്ച് സംരക്ഷിക്കുന്ന ചികിത്സ.', 'നിരതെറ്റിയ പല്ലുകൾ'] },
  { id: 'gums', who: [11237, 19050], en: ['Periodontal treatment', 'Gum disease care, cleaning and polishing that is safe for enamel, and flap surgery to stitch receding gums back in place.', 'Gum trouble or cleaning'], ml: ['മോണരോഗ ചികിത്സ', 'മോണരോഗ ചികിത്സ, ഇനാമലിന് കേടില്ലാതെയുള്ള ക്ലീനിംഗ് & പോളിഷിംഗ്, താഴേക്കിറങ്ങിയ മോണ തുന്നിപ്പിടിപ്പിക്കൽ / ഫ്ളാപ്പ് സർജറി.', 'മോണരോഗം / ക്ലീനിംഗ്'] },
  { id: 'extraction', who: [15755], en: ['Surgical extraction', 'Surgery to remove teeth that have not come through or are stuck in the jaw.', 'Impacted tooth'], ml: ['സർജറിയിലൂടെ പല്ല് നീക്കൽ', 'പുറത്ത് വരാത്തതും, താടിയെല്ലുകൾക്കിടയിൽ കുടുങ്ങിയതുമായ പല്ലുകൾ സർജറിയിലൂടെ നീക്കം ചെയ്യുന്നു.', 'കുടുങ്ങിയ പല്ല്'] },
  { id: 'implant', who: [], en: ['Dental implant', 'A new tooth in place of a lost one, held by a screw fixed in the jawbone.', 'Missing tooth: implant'], ml: ['ഡെന്റൽ ഇംപ്ലാന്റ്', 'നഷ്ടപ്പെട്ട പല്ലുകൾക്ക് പകരം എല്ലിൽ പല്ലുകൾ സ്ക്രൂ ചെയ്ത് ഉറപ്പിച്ച് നിർത്തുന്ന ചികിത്സ.', 'പല്ലില്ല: ഇംപ്ലാന്റ്'] },
  { id: 'bridge', who: [10008, 19025], en: ['Crown & bridge', 'Lost teeth replaced with a bridge that stays permanently in place.', 'Missing tooth: bridge'], ml: ['ക്രൗൺ & ബ്രിഡ്ജ്', 'നഷ്ടപ്പെട്ട പല്ലുകൾക്ക് പകരം ബ്രിഡ്ജുകൾ മുഖേന സ്ഥിരമായി പല്ലുകൾ ഉറപ്പിച്ച് നിർത്തുന്ന ചികിത്സ.', 'പല്ലില്ല: ബ്രിഡ്ജ്'] },
  { id: 'children', who: [11773], en: ['Pedodontics', "Children’s root canals, early correction of crooked teeth, and preventive care that keeps decay away.", "A child’s teeth"], ml: ['കുട്ടികളുടെ ദന്തചികിത്സ', 'കുട്ടികളിലെ വേരു ചികിത്സ, ബാല്യകാലത്തെ നിരതെറ്റൽ ക്രമീകരണം, കുട്ടികൾക്ക് പല്ലുകൾ കേടുവരാതിരിക്കാനുള്ള പ്രതിരോധ ചികിത്സ.', 'കുട്ടിയുടെ പല്ല്'] },
  { id: 'habit', who: [11773], en: ['Habit breaking appliances', 'For children aged 5 to 12, to stop teeth from protruding. This avoids surgery and braces later as far as possible.', "A child’s protruding teeth"], ml: ['ഹാബിറ്റ് ബ്രേക്കിംഗ് അപ്ലയൻസ്', '5 വയസ്സ് മുതൽ 12 വയസ്സ് വരെയുള്ള കുട്ടികൾക്ക് പല്ലുകൾ പൊങ്ങാതിരിക്കാനുള്ള ചികിത്സകൾ. ഇതുവഴി ശസ്ത്രക്രിയയും, കമ്പിയിടുന്നതും പരമാവധി ഒഴിവാക്കാൻ കഴിയുന്നു.', 'കുട്ടിയുടെ പൊങ്ങിയ പല്ല്'] },
];
export const t = {
  en: {
    lang: 'en', title: 'Smile N Shine Dental Clinic, Kannadiparamba, Kannur',
    desc: 'Multispeciality dental clinic in Fathima Complex, Kannadiparamba, Kannur. Root canals, braces, implants, gum care and children’s dentistry. Open Monday to Saturday.',
    name: 'Smile N Shine', kind: 'Multispeciality Dental Clinic', skip: 'Skip to content',
    nav: ['Treatments', 'Doctors', 'Hours & location'], book: 'Book a visit', call: 'Call', other: 'മലയാളം', otherLabel: 'Read this page in Malayalam', current: 'English',
    h1: 'Ten dental specialists, one clinic in Kannadiparamba', lead: 'Caring for teeth in Kannur since 2011, from children’s dentistry to implants and surgery.',
    bookWa: 'Book on WhatsApp', chat: 'Chat with the clinic on WhatsApp', callNo: 'Call 98956 36317',
    hoursShort: 'Monday to Saturday, 10 am to 1 pm and 2 pm to 6 pm', address: ['Fathima Complex', 'Kannadiparamba, Kannur'],
    servH: 'Treatments at the clinic', servP: 'Find what you need, and the specialist who does it.', ask: 'Book this', anyDoc: 'Ask the clinic which specialist you will see',
    docH: 'The doctors', chief: 'Chief dental surgeon', cons: 'Visiting consultants', docNote: 'Consultants visit the clinic, so ask which day yours is in before you come.', reg: 'Reg. no.', mds: 'MDS',
    bookH: 'Book a visit on WhatsApp', bookP: 'Pick what you need and the message writes itself. You send it from your own WhatsApp.',
    f: { need: 'What do you need?', general: 'Check-up', day: 'Which day?', time: 'What time?', name: 'Your name', nameOpt: 'optional', send: 'Open in WhatsApp', note: 'This is a request. Your visit is fixed once the clinic replies.', prev: 'Your message', noTime: 'any time' },
    ses: ['Morning, 10 to 1', 'Afternoon, 2 to 6'], sesMsg: ['morning (10 am to 1 pm)', 'afternoon (2 pm to 6 pm)'],
    visitH: 'Hours and location', days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed', today: 'Today', tomorrow: 'Tomorrow', am: '10 am to 1 pm', pm: '2 pm to 6 pm',
    directions: 'Find us on Google Maps', wa: 'WhatsApp and mobile', land: 'Landline', urgent: 'Emergency, Dr. Rakesh', parking: 'Parking available', mail: 'Email', addr: 'Address',
    st: { until: 'Open now, until {t}', later: 'Closed now, opens at {t}', next: 'Closed now, opens {d} at {t}' }, clock: { 600: '10 am', 780: '1 pm', 840: '2 pm', 1080: '6 pm' },
    msg: { hi: 'Hello Smile N Shine, I would like to book a visit.', need: 'For', day: 'Day', time: 'Time', name: 'Name' }, est: 'Est. 2011',
  },
  ml: {
    lang: 'ml', title: 'സ്മൈൽ എൻ ഷൈൻ ഡെന്റൽ ക്ലിനിക്ക്, കണ്ണാടിപ്പറമ്പ്, കണ്ണൂർ',
    desc: 'കണ്ണൂർ കണ്ണാടിപ്പറമ്പ് ഫാത്തിമ കോംപ്ലക്സിലെ മൾട്ടി സ്പെഷ്യാലിറ്റി ഡെന്റൽ ക്ലിനിക്ക്. റൂട്ട് കനാൽ, കമ്പിയിടൽ, ഇംപ്ലാന്റ്, മോണരോഗ ചികിത്സ, കുട്ടികളുടെ ദന്തചികിത്സ. തിങ്കൾ മുതൽ ശനി വരെ.',
    name: 'സ്മൈൽ എൻ ഷൈൻ', kind: 'മൾട്ടി സ്പെഷ്യാലിറ്റി ഡെന്റൽ ക്ലിനിക്ക്', skip: 'ഉള്ളടക്കത്തിലേക്ക് പോകുക',
    nav: ['ചികിത്സകൾ', 'ഡോക്ടർമാർ', 'സമയവും സ്ഥലവും'], book: 'ബുക്ക് ചെയ്യാം', call: 'വിളിക്കാം', other: 'English', otherLabel: 'Read this page in English', current: 'മലയാളം',
    h1: 'പത്ത് ദന്തരോഗ വിദഗ്ധർ, കണ്ണാടിപ്പറമ്പിൽ ഒരൊറ്റ ക്ലിനിക്കിൽ', lead: '2011 മുതൽ കണ്ണൂരിൽ. കുട്ടികളുടെ ദന്തചികിത്സ മുതൽ ഇംപ്ലാന്റും സർജറിയും വരെ.',
    bookWa: 'വാട്സാപ്പിൽ ബുക്ക് ചെയ്യാം', chat: 'വാട്സാപ്പിൽ ക്ലിനിക്കുമായി സംസാരിക്കാം', callNo: 'വിളിക്കാം 98956 36317',
    hoursShort: 'തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 10 മുതൽ 1 വരെ, ഉച്ചയ്ക്ക് 2 മുതൽ 6 വരെ', address: ['ഫാത്തിമ കോംപ്ലക്സ്', 'കണ്ണാടിപ്പറമ്പ്, കണ്ണൂർ'],
    servH: 'ഞങ്ങളുടെ സേവനങ്ങൾ', servP: 'നിങ്ങൾക്ക് വേണ്ട ചികിത്സയും അത് ചെയ്യുന്ന സ്പെഷ്യലിസ്റ്റിനെയും കണ്ടെത്താം.', ask: 'ബുക്ക് ചെയ്യാം', anyDoc: 'ഏത് സ്പെഷ്യലിസ്റ്റിനെയാണ് കാണേണ്ടതെന്ന് ക്ലിനിക്കിൽ ചോദിക്കാം',
    docH: 'ഡോക്ടർമാർ', chief: 'ചീഫ് ഡെന്റൽ സർജൻ', cons: 'വിസിറ്റിംഗ് കൺസൾട്ടന്റ്സ്', docNote: 'കൺസൾട്ടന്റുമാർ വരുന്ന ദിവസം മുൻകൂട്ടി ക്ലിനിക്കിൽ ചോദിച്ചറിഞ്ഞ ശേഷം വരിക.', reg: 'രജി. നം:', mds: 'എം.ഡി.എസ്',
    bookH: 'വാട്സാപ്പിൽ ബുക്ക് ചെയ്യാം', bookP: 'വേണ്ടത് തിരഞ്ഞെടുത്താൽ മെസേജ് തനിയെ തയ്യാറാകും. നിങ്ങളുടെ വാട്സാപ്പിൽ നിന്ന് അത് അയച്ചാൽ മതി.',
    f: { need: 'എന്തിനാണ് വരുന്നത്?', general: 'പരിശോധന', day: 'ഏത് ദിവസം?', time: 'ഏത് സമയം?', name: 'പേര്', nameOpt: 'നിർബന്ധമില്ല', send: 'വാട്സാപ്പ് തുറക്കാം', note: 'ഇത് ഒരു അപേക്ഷ മാത്രമാണ്. ക്ലിനിക്കിൽ നിന്ന് മറുപടി ലഭിക്കുമ്പോൾ മാത്രമേ സമയം ഉറപ്പാകൂ.', prev: 'നിങ്ങളുടെ മെസേജ്', noTime: 'ഏത് സമയവും' },
    ses: ['രാവിലെ 10 – 1', 'ഉച്ചയ്ക്ക് 2 – 6'], sesMsg: ['രാവിലെ (10 – 1)', 'ഉച്ചയ്ക്ക് ശേഷം (2 – 6)'],
    visitH: 'പരിശോധന സമയവും സ്ഥലവും', days: ['ഞായർ', 'തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി'], closed: 'അവധി', today: 'ഇന്ന്', tomorrow: 'നാളെ', am: 'രാവിലെ 10 – 1', pm: 'ഉച്ചയ്ക്ക് 2 – 6',
    directions: 'ഗൂഗിൾ മാപ്പിൽ കാണാം', wa: 'വാട്സാപ്പ്, മൊബൈൽ', land: 'ലാൻഡ്‌ലൈൻ', urgent: 'അടിയന്തര ആവശ്യങ്ങൾക്ക്, ഡോ. രാകേഷ്', parking: 'പാർക്കിംഗ് സൗകര്യമുണ്ട്', mail: 'ഇ-മെയിൽ', addr: 'വിലാസം',
    st: { until: 'ഇപ്പോൾ തുറന്നിരിക്കുന്നു, {t} വരെ', later: 'ഇപ്പോൾ അടച്ചിരിക്കുന്നു, {t}ക്ക് തുറക്കും', next: 'ഇപ്പോൾ അടച്ചിരിക്കുന്നു, {d} {t}ക്ക് തുറക്കും' }, clock: { 600: 'രാവിലെ 10 മണി', 780: '1 മണി', 840: '2 മണി', 1080: '6 മണി' },
    msg: { hi: 'നമസ്കാരം, സ്മൈൽ എൻ ഷൈനിൽ ഒരു അപ്പോയിന്റ്മെന്റ് വേണം.', need: 'ആവശ്യം', day: 'ദിവസം', time: 'സമയം', name: 'പേര്' }, est: 'EST. 2011',
  },
};
