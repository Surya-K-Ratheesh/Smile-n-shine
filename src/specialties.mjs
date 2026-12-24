// The nine MDS (postgraduate) branches of dentistry in India. General information, not specific to this clinic.
// who = registration numbers of the clinic’s own specialists in that branch.
export const specialties = [
  { id: 'omr', who: [8344],
    en: { official: 'Oral Medicine and Radiology', plain: 'The one who finds out what is wrong', duties: ['Diagnoses ulcers, patches, burning and other diseases of the mouth lining', 'Checks for mouth cancer and the changes that can come before it', 'Treats jaw joint and facial pain with medicines', 'Takes and reads dental X-rays and scans'], when: 'A sore or patch has not healed in two weeks, or you have pain nobody can explain.' },
    ml: { official: 'ഓറൽ മെഡിസിൻ & റേഡിയോളജി', plain: 'രോഗം എന്താണെന്ന് കണ്ടെത്തുന്ന ഡോക്ടർ', duties: ['വായിലെ പുണ്ണ്, പാടുകൾ, പുകച്ചിൽ തുടങ്ങിയ രോഗങ്ങൾ നിർണ്ണയിക്കുന്നു', 'വായിലെ അർബുദവും അതിന് മുമ്പുള്ള മാറ്റങ്ങളും പരിശോധിക്കുന്നു', 'താടിയെല്ലിന്റെ സന്ധിയിലെയും മുഖത്തെയും വേദന മരുന്നുകൊണ്ട് ചികിത്സിക്കുന്നു', 'പല്ലിന്റെ എക്സറേയും സ്കാനും എടുത്ത് വിലയിരുത്തുന്നു'], when: 'വായിലെ പുണ്ണോ പാടോ രണ്ടാഴ്ച കഴിഞ്ഞിട്ടും മാറാത്തപ്പോൾ, അല്ലെങ്കിൽ കാരണമറിയാത്ത വേദനയുള്ളപ്പോൾ.' } },
  { id: 'endo', who: [15754],
    en: { official: 'Conservative Dentistry and Endodontics', plain: 'The one who saves the tooth you have', duties: ['Removes decay and fills the tooth', 'Does root canal treatment, and redoes ones that failed', 'Rebuilds broken and worn teeth', 'Treats teeth hurt in a fall or accident'], when: 'A tooth aches, reacts to hot or cold, or has broken.' },
    ml: { official: 'കൺസർവേറ്റീവ് ഡെന്റിസ്ട്രി & എൻഡോഡോണ്ടിക്സ്', plain: 'സ്വന്തം പല്ല് നിലനിർത്തിത്തരുന്ന ഡോക്ടർ', duties: ['പല്ലിലെ കേട് നീക്കി അടയ്ക്കുന്നു', 'റൂട്ട് കനാൽ ചികിത്സ ചെയ്യുന്നു, പരാജയപ്പെട്ടവ വീണ്ടും ചെയ്യുന്നു', 'പൊട്ടിയതും തേഞ്ഞതുമായ പല്ലുകൾ പുനർനിർമ്മിക്കുന്നു', 'വീഴ്ചയിലോ അപകടത്തിലോ പരിക്കേറ്റ പല്ലുകൾ ചികിത്സിക്കുന്നു'], when: 'പല്ലുവേദനയോ, ചൂടും തണുപ്പും തട്ടുമ്പോൾ പുളിപ്പോ ഉള്ളപ്പോൾ, അല്ലെങ്കിൽ പല്ല് പൊട്ടിയപ്പോൾ.' } },
  { id: 'perio', who: [11237],
    en: { official: 'Periodontology', plain: 'The one who looks after what holds your teeth', duties: ['Treats gum disease and the bone loss it causes', 'Cleans deep below the gum line', 'Does gum surgery, including flap surgery and grafts', 'Prepares gum and bone for implants, and places them'], when: 'Your gums bleed, swell or shrink back, or a tooth feels loose.' },
    ml: { official: 'പെരിയോഡോണ്ടോളജി', plain: 'പല്ലിനെ താങ്ങിനിർത്തുന്ന മോണയുടെ ഡോക്ടർ', duties: ['മോണരോഗവും അതുമൂലമുള്ള എല്ല് തേയ്മാനവും ചികിത്സിക്കുന്നു', 'മോണയ്ക്കടിയിൽ ആഴത്തിൽ ക്ലീൻ ചെയ്യുന്നു', 'ഫ്ളാപ്പ് സർജറി, ഗ്രാഫ്റ്റ് തുടങ്ങിയ മോണ ശസ്ത്രക്രിയകൾ ചെയ്യുന്നു', 'ഇംപ്ലാന്റിനായി മോണയും എല്ലും ഒരുക്കുകയും ഇംപ്ലാന്റ് വയ്ക്കുകയും ചെയ്യുന്നു'], when: 'മോണയിൽ നിന്ന് രക്തം വരുമ്പോൾ, മോണ വീങ്ങുകയോ താഴുകയോ ചെയ്യുമ്പോൾ, പല്ലിന് ഇളക്കം തോന്നുമ്പോൾ.' } },
  { id: 'pros', who: [10008, 19025],
    en: { official: 'Prosthodontics and Crown & Bridge', plain: 'The one who replaces what is missing', duties: ['Makes crowns, bridges and dentures', 'Fits teeth on implants', 'Rebuilds the bite when many teeth are lost or worn', 'Makes artificial parts for the mouth and face after illness or injury'], when: 'You have lost one tooth, several or all of them.' },
    ml: { official: 'പ്രോസ്തോഡോണ്ടിക്സ്, ക്രൗൺ & ബ്രിഡ്ജ്', plain: 'നഷ്ടപ്പെട്ട പല്ലിന് പകരം വയ്ക്കുന്ന ഡോക്ടർ', duties: ['ക്രൗൺ, ബ്രിഡ്ജ്, വയ്പ്പുപല്ല് എന്നിവ നിർമ്മിക്കുന്നു', 'ഇംപ്ലാന്റിന് മുകളിൽ പല്ല് ഉറപ്പിക്കുന്നു', 'പല പല്ലുകൾ നഷ്ടപ്പെടുകയോ തേയുകയോ ചെയ്താൽ കടി പുനഃക്രമീകരിക്കുന്നു', 'രോഗമോ അപകടമോ മൂലം നഷ്ടമായ വായയുടെയും മുഖത്തിന്റെയും ഭാഗങ്ങൾക്ക് കൃത്രിമ ഭാഗങ്ങൾ നിർമ്മിക്കുന്നു'], when: 'ഒരു പല്ലോ, പല പല്ലുകളോ, മുഴുവൻ പല്ലുകളോ നഷ്ടപ്പെട്ടപ്പോൾ.' } },
  { id: 'omfs', who: [15755],
    en: { official: 'Oral and Maxillofacial Surgery', plain: 'The one who operates on the mouth and jaws', duties: ['Removes impacted wisdom teeth and other difficult teeth', 'Repairs broken jaws and facial injuries', 'Removes cysts and tumours of the jaws', 'Corrects jaw shape and cleft lip and palate by surgery'], when: 'A wisdom tooth is stuck, or your jaw is swollen or injured.' },
    ml: { official: 'ഓറൽ & മാക്സിലോഫേഷ്യൽ സർജറി', plain: 'വായയുടെയും താടിയെല്ലിന്റെയും സർജൻ', duties: ['കുടുങ്ങിയ അണപ്പല്ലുകളും എടുക്കാൻ പ്രയാസമുള്ള പല്ലുകളും നീക്കുന്നു', 'താടിയെല്ലിന്റെ ഒടിവും മുഖത്തെ പരിക്കുകളും ശരിയാക്കുന്നു', 'താടിയെല്ലിലെ സിസ്റ്റുകളും മുഴകളും നീക്കുന്നു', 'താടിയെല്ലിന്റെ ആകൃതി, മുച്ചുണ്ട്, അണ്ണാക്കിലെ വിടവ് എന്നിവ ശസ്ത്രക്രിയയിലൂടെ ശരിയാക്കുന്നു'], when: 'അണപ്പല്ല് പുറത്തുവരാതെ കുടുങ്ങുമ്പോൾ, താടിയെല്ലിൽ വീക്കമോ പരിക്കോ ഉള്ളപ്പോൾ.' } },
  { id: 'ortho', who: [16113],
    en: { official: 'Orthodontics and Dentofacial Orthopaedics', plain: 'The one who moves teeth into line', duties: ['Straightens teeth with braces and aligners', 'Corrects how the upper and lower teeth meet', 'Guides jaw growth while a child is still growing', 'Fits retainers so the teeth stay in place'], when: 'Teeth are crooked, crowded, gapped or sticking out.' },
    ml: { official: 'ഓർത്തോഡോണ്ടിക്സ് & ഡെന്റോഫേഷ്യൽ ഓർത്തോപീഡിക്സ്', plain: 'പല്ലുകൾ നിരയാക്കുന്ന ഡോക്ടർ', duties: ['കമ്പിയും അലൈനറും ഉപയോഗിച്ച് പല്ലുകൾ നേരെയാക്കുന്നു', 'മുകളിലെയും താഴെയും പല്ലുകൾ ചേരുന്ന രീതി ശരിയാക്കുന്നു', 'വളരുന്ന കുട്ടികളിൽ താടിയെല്ലിന്റെ വളർച്ച ക്രമീകരിക്കുന്നു', 'പല്ലുകൾ സ്ഥാനത്ത് നിൽക്കാൻ റീറ്റെയ്നർ നൽകുന്നു'], when: 'പല്ലുകൾ നിരതെറ്റിയോ, തിങ്ങിയോ, അകന്നോ, പൊങ്ങിയോ ഇരിക്കുമ്പോൾ.' } },
  { id: 'pedo', who: [11773],
    en: { official: 'Paediatric and Preventive Dentistry', plain: 'The one who looks after children’s teeth', duties: ['Treats milk teeth, including fillings and root canals', 'Protects new teeth with fluoride and sealants', 'Helps children stop habits such as thumb sucking', 'Keeps space open when a milk tooth is lost early'], when: 'Your child has a toothache, a dental habit or a first check-up due.' },
    ml: { official: 'പീഡിയാട്രിക് & പ്രിവന്റീവ് ഡെന്റിസ്ട്രി', plain: 'കുട്ടികളുടെ പല്ലിന്റെ ഡോക്ടർ', duties: ['പാൽപ്പല്ലുകൾ അടയ്ക്കലും റൂട്ട് കനാലും ഉൾപ്പെടെ ചികിത്സിക്കുന്നു', 'ഫ്ലൂറൈഡും സീലന്റും ഉപയോഗിച്ച് പുതിയ പല്ലുകൾ സംരക്ഷിക്കുന്നു', 'വിരൽ കുടിക്കൽ പോലുള്ള ശീലങ്ങൾ മാറ്റാൻ സഹായിക്കുന്നു', 'പാൽപ്പല്ല് നേരത്തെ പോയാൽ പുതിയ പല്ലിനുള്ള സ്ഥലം നിലനിർത്തുന്നു'], when: 'കുട്ടിക്ക് പല്ലുവേദനയോ വിരൽ കുടിക്കുന്ന ശീലമോ ഉള്ളപ്പോൾ, അല്ലെങ്കിൽ ആദ്യ പരിശോധനയ്ക്ക്.' } },
  { id: 'path', who: [],
    en: { official: 'Oral and Maxillofacial Pathology and Oral Microbiology', plain: 'The one who reads the biopsy', duties: ['Studies tissue from the mouth and jaws under a microscope', 'Reports whether a lump or patch is harmless, risky or cancer', 'Identifies the germs behind mouth infections', 'Can help identify people from their dental records'], when: 'You rarely meet this specialist. They work in a laboratory, and your biopsy goes to them.' },
    ml: { official: 'ഓറൽ & മാക്സിലോഫേഷ്യൽ പാത്തോളജി, ഓറൽ മൈക്രോബയോളജി', plain: 'ബയോപ്സി പരിശോധിക്കുന്ന ഡോക്ടർ', duties: ['വായിലെയും താടിയെല്ലിലെയും കോശങ്ങൾ മൈക്രോസ്കോപ്പിലൂടെ പരിശോധിക്കുന്നു', 'മുഴയോ പാടോ അപകടമില്ലാത്തതാണോ അർബുദമാണോ എന്ന് റിപ്പോർട്ട് ചെയ്യുന്നു', 'വായിലെ അണുബാധയ്ക്ക് കാരണമായ രോഗാണുക്കളെ തിരിച്ചറിയുന്നു', 'പല്ലിന്റെ രേഖകൾ ഉപയോഗിച്ച് ആളുകളെ തിരിച്ചറിയാൻ സഹായിക്കുന്നു'], when: 'ഈ ഡോക്ടറെ രോഗികൾ നേരിട്ട് കാണുന്നത് അപൂർവ്വമാണ്. ലാബിലാണ് ജോലി, നിങ്ങളുടെ ബയോപ്സി സാമ്പിൾ ഇവരുടെ അടുത്തെത്തും.' } },
  { id: 'phd', who: [],
    en: { official: 'Public Health Dentistry', plain: 'The one whose patient is the whole community', duties: ['Runs dental camps in schools, villages and workplaces', 'Studies how common dental disease is and why', 'Plans programmes that prevent decay and gum disease', 'Helps people give up tobacco'], when: 'You may meet them at a school check-up or a free dental camp.' },
    ml: { official: 'പബ്ലിക് ഹെൽത്ത് ഡെന്റിസ്ട്രി', plain: 'സമൂഹത്തിന്റെ മുഴുവൻ ദന്തഡോക്ടർ', duties: ['സ്കൂളുകളിലും ഗ്രാമങ്ങളിലും ജോലിസ്ഥലങ്ങളിലും ദന്തപരിശോധനാ ക്യാമ്പുകൾ നടത്തുന്നു', 'ദന്തരോഗങ്ങൾ എത്രത്തോളമുണ്ടെന്നും കാരണമെന്തെന്നും പഠിക്കുന്നു', 'പല്ലിന്റെ കേടും മോണരോഗവും തടയാനുള്ള പദ്ധതികൾ തയ്യാറാക്കുന്നു', 'പുകയില ഉപേക്ഷിക്കാൻ സഹായിക്കുന്നു'], when: 'സ്കൂളിലെ പരിശോധനയിലോ സൗജന്യ ദന്ത ക്യാമ്പിലോ ഇവരെ കാണാം.' } },
];
export const x = {
  en: {
    nav: ['Treatments', 'Specialists', 'Visit'], menu: 'Main', home: 'Home', short: {},
    h1: 'Eight dental specialists under one roof', lead: 'Smile N Shine has cared for teeth in Kannadiparamba, Kannur since 2011.', hint: 'Scroll to sit back', film: [
      ['Take your seat', 'Monday to Saturday, 10 am to 1 pm and 2 pm to 6 pm.'],
      ['Nine treatments in one place', 'Root canals, braces, implants, gum care, children’s dentistry and more.', 'See all treatments'],
      ['The right specialist looks at it', 'India trains nine kinds of dental specialist. Seven of them see patients here.', 'See what each one does']],
    stock: 'The photos are stock images. The people in them are not our doctors or patients.',
    findH: 'What is bothering you?', docH: 'The people who will treat you',
    nineH: ['India trains nine kinds of dental specialist.', 'Seven of them see patients here.'], nineA: 'See what each one does',
    tH1: 'Nine treatments, explained simply', tLead: 'What each one is for, and who does it here.', tTitle: 'Treatments',
    sH1: 'Nine kinds of dental specialist', sLead: 'Every one is a dentist who trained for three more years. Here is who does what.', sTitle: 'Dental specialists and what they do', here: 'At this clinic', nothere: 'Not at this clinic', does: 'What they do', whenL: 'See one when', whenAlt: 'When you would meet one', bookW: 'Book a visit',
    pathH: 'How a dentist becomes a specialist', path: [['BDS', 'Bachelor of Dental Surgery. The basic degree for dentists in India.'], ['NEET MDS', 'The national entrance exam for postgraduate dental seats.'], ['MDS', 'Master of Dental Surgery. Three years of full-time training in one of the nine branches.'], ['Registration', 'Every dentist must be registered to practise. Our doctors’ registration numbers are on this site.']],
    src: 'This page is general information. The nine branches and the three-year course come from the MDS course regulations of the Dental Council of India. The National Dental Commission took over the council’s role in March 2026.', srcA: 'Read the government notice',
    vH1: 'Open six days a week', vLead: 'Monday to Saturday, 10 am to 1 pm and 2 pm to 6 pm.', vTitle: 'Visit and book', callUs: 'Call',
    alt: { home: 'A navy and white dental chair with its lamp and instruments in a bright room', tray: 'Dental handpieces standing in their tray', smile: 'A close view of a smile', seat: 'A navy and white dental chair seen from behind the shoulder' },
  },
  ml: {
    nav: ['ചികിത്സകൾ', 'സ്പെഷ്യലിസ്റ്റുകൾ', 'സന്ദർശനം'], menu: 'പ്രധാന മെനു', home: 'ഹോം', short: { treatments: 'ചികിത്സ', specialists: 'ഡോക്ടർമാർ', visit: 'സമയം' }, // shorter menu words for phones
    h1: 'എട്ട് ദന്തരോഗ വിദഗ്ധർ, ഒരൊറ്റ ക്ലിനിക്കിൽ', lead: '2011 മുതൽ കണ്ണൂർ കണ്ണാടിപ്പറമ്പിൽ സ്മൈൽ എൻ ഷൈൻ.', hint: 'താഴേക്ക് നീക്കിയാൽ കസേര ചായും', film: [
      ['ഇവിടെ ഇരിക്കാം', 'തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 10 മുതൽ 1 വരെ, ഉച്ചയ്ക്ക് 2 മുതൽ 6 വരെ.'],
      ['ഒമ്പത് ചികിത്സകൾ ഒരിടത്ത്', 'റൂട്ട് കനാൽ, കമ്പിയിടൽ, ഇംപ്ലാന്റ്, മോണരോഗ ചികിത്സ, കുട്ടികളുടെ ദന്തചികിത്സ തുടങ്ങിയവ.', 'എല്ലാ ചികിത്സകളും കാണാം'],
      ['ശരിയായ സ്പെഷ്യലിസ്റ്റ് പരിശോധിക്കും', 'ഇന്ത്യയിൽ ഒമ്പത് തരം ദന്ത സ്പെഷ്യലിസ്റ്റുകളുണ്ട്. അതിൽ ഏഴ് തരക്കാർ ഇവിടെയുണ്ട്.', 'ഓരോരുത്തരും എന്ത് ചെയ്യുന്നുവെന്ന് കാണാം']],
    stock: 'ചിത്രങ്ങൾ മാതൃകയ്ക്ക് മാത്രമാണ്. അവയിലുള്ളവർ ഞങ്ങളുടെ ഡോക്ടർമാരോ രോഗികളോ അല്ല.',
    findH: 'എന്താണ് നിങ്ങളുടെ ബുദ്ധിമുട്ട്?', docH: 'നിങ്ങളെ ചികിത്സിക്കുന്നവർ',
    nineH: ['ഇന്ത്യയിൽ ഒമ്പത് തരം ദന്ത സ്പെഷ്യലിസ്റ്റുകളുണ്ട്.', 'അതിൽ ഏഴ് തരക്കാർ ഇവിടെയുണ്ട്.'], nineA: 'ഓരോരുത്തരും എന്ത് ചെയ്യുന്നുവെന്ന് കാണാം',
    tH1: 'ഒമ്പത് ചികിത്സകൾ, ലളിതമായി', tLead: 'ഓരോന്നും എന്തിനാണെന്നും ഇവിടെ ആരാണ് ചെയ്യുന്നതെന്നും അറിയാം.', tTitle: 'ചികിത്സകൾ',
    sH1: 'ഒമ്പത് തരം ദന്ത സ്പെഷ്യലിസ്റ്റുകൾ', sLead: 'ദന്തഡോക്ടറായ ശേഷം മൂന്ന് വർഷം കൂടി പഠിച്ചവരാണ് ഇവർ. ആര് എന്ത് ചെയ്യുന്നുവെന്ന് അറിയാം.', sTitle: 'ദന്ത സ്പെഷ്യലിസ്റ്റുകളും അവരുടെ ജോലിയും', here: 'ഈ ക്ലിനിക്കിൽ', nothere: 'ഈ ക്ലിനിക്കിൽ ഇല്ല', does: 'ചെയ്യുന്ന ജോലികൾ', whenL: 'എപ്പോൾ കാണണം', whenAlt: 'എപ്പോൾ കാണാനിടയാകും', bookW: 'ബുക്ക് ചെയ്യാം',
    pathH: 'ഒരു ദന്തഡോക്ടർ സ്പെഷ്യലിസ്റ്റ് ആകുന്നത് എങ്ങനെ', path: [['ബി.ഡി.എസ്', 'ബാച്ചിലർ ഓഫ് ഡെന്റൽ സർജറി. ഇന്ത്യയിൽ ദന്തഡോക്ടറാകാനുള്ള അടിസ്ഥാന ബിരുദം.'], ['നീറ്റ് എം.ഡി.എസ്', 'ബിരുദാനന്തര ദന്തപഠനത്തിനുള്ള ദേശീയ പ്രവേശന പരീക്ഷ.'], ['എം.ഡി.എസ്', 'മാസ്റ്റർ ഓഫ് ഡെന്റൽ സർജറി. ഒമ്പത് ശാഖകളിൽ ഒന്നിൽ മൂന്ന് വർഷത്തെ മുഴുവൻ സമയ പരിശീലനം.'], ['രജിസ്ട്രേഷൻ', 'ചികിത്സിക്കാൻ എല്ലാ ദന്തഡോക്ടർമാർക്കും രജിസ്ട്രേഷൻ വേണം. ഞങ്ങളുടെ ഡോക്ടർമാരുടെ നമ്പർ ഈ സൈറ്റിലുണ്ട്.']],
    src: 'ഈ പേജിലുള്ളത് പൊതുവായ വിവരങ്ങളാണ്. ഒമ്പത് ശാഖകളും മൂന്ന് വർഷത്തെ കോഴ്സും ഡെന്റൽ കൗൺസിൽ ഓഫ് ഇന്ത്യയുടെ എം.ഡി.എസ് ചട്ടങ്ങൾ പ്രകാരമാണ്. 2026 മാർച്ചിൽ നാഷണൽ ഡെന്റൽ കമ്മീഷൻ കൗൺസിലിന്റെ ചുമതല ഏറ്റെടുത്തു.', srcA: 'സർക്കാർ അറിയിപ്പ് വായിക്കാം',
    vH1: 'ആഴ്ചയിൽ ആറ് ദിവസവും തുറക്കും', vLead: 'തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 10 മുതൽ 1 വരെ, ഉച്ചയ്ക്ക് 2 മുതൽ 6 വരെ.', vTitle: 'സന്ദർശനവും ബുക്കിംഗും', callUs: 'വിളിക്കാം',
    alt: { home: 'വെളിച്ചമുള്ള മുറിയിൽ ലൈറ്റും ഉപകരണങ്ങളുമുള്ള നീല ഡെന്റൽ ചെയർ', tray: 'ട്രേയിൽ നിരത്തിയ ദന്തചികിത്സാ ഉപകരണങ്ങൾ', smile: 'ഒരു പുഞ്ചിരിയുടെ അടുത്ത കാഴ്ച', seat: 'നീല ഡെന്റൽ ചെയറും ലൈറ്റും' },
  },
};
// photo for each treatment, and for each of the nine branches
export const imageFor = { medicine: 'xray', rootcanal: 'endo', braces: 'braces', gums: 'gums', extraction: 'jaw', implant: 'implant', bridge: 'crown', children: 'child', habit: 'grin' };
export const branchImage = { omr: 'screen', endo: 'endo', perio: 'gums', pros: 'denture', omfs: 'surgery', ortho: 'ortho', pedo: 'child', path: 'lab', phd: 'camp' };
// the treatment a branch's Book button picks
export const needFor = { omr: 'medicine', endo: 'rootcanal', perio: 'gums', pros: 'bridge', omfs: 'extraction', ortho: 'braces', pedo: 'children' };
