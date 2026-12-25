// What a patient can expect from each treatment. General information, to be approved by Dr. Rakesh.
// need = signs, steps = what happens, after = looking after it
export const labels = {
  en: { h: 'Every treatment, explained', lead: 'When you may need it, what happens in the chair, and how to look after it. This is general information. Your dentist will tell you what fits your case.', need: 'You may need it if', steps: 'What happens', after: 'Afterwards', more: 'Full details' },
  ml: { h: 'ഓരോ ചികിത്സയും വിശദമായി', lead: 'എപ്പോൾ വേണ്ടിവരും, എന്തെല്ലാം ചെയ്യും, അതിന് ശേഷം എന്ത് ശ്രദ്ധിക്കണം. ഇത് പൊതുവായ വിവരങ്ങളാണ്. നിങ്ങൾക്ക് വേണ്ടത് എന്താണെന്ന് ഡോക്ടർ പരിശോധിച്ച ശേഷം പറയും.', need: 'എപ്പോൾ വേണ്ടിവരും', steps: 'എന്തെല്ലാം ചെയ്യും', after: 'ചികിത്സയ്ക്ക് ശേഷം', more: 'വിശദമായി' },
};
export const details = {
  medicine: {
    en: { need: ['A sore, or a red or white patch, has not healed in two weeks', 'Your mouth burns, feels dry or is hard to open', 'You use tobacco or areca nut and want your mouth checked'],
      steps: ['The dentist asks about your health, medicines and habits', 'The lips, cheeks, tongue, gums and jaw joints are examined', 'X-rays are taken if they are needed', 'If something looks doubtful, a small sample may be sent for testing'],
      after: ['Use the medicines and mouthwash exactly as advised', 'Come back for the review, even if the sore has gone', 'Stopping tobacco and areca nut is the best protection against mouth cancer'] },
    ml: { need: ['വായിലെ പുണ്ണോ, ചുവന്നതോ വെളുത്തതോ ആയ പാടോ രണ്ടാഴ്ച കഴിഞ്ഞിട്ടും മാറാത്തപ്പോൾ', 'വായിൽ പുകച്ചിലോ വരൾച്ചയോ, വായ തുറക്കാൻ പ്രയാസമോ ഉള്ളപ്പോൾ', 'പുകയിലയോ അടയ്ക്കയോ ഉപയോഗിക്കുന്നവർക്ക് വായ പരിശോധിപ്പിക്കാൻ'],
      steps: ['ആരോഗ്യം, കഴിക്കുന്ന മരുന്നുകൾ, ശീലങ്ങൾ എന്നിവ ഡോക്ടർ ചോദിച്ചറിയും', 'ചുണ്ട്, കവിൾ, നാവ്, മോണ, താടിയെല്ലിന്റെ സന്ധി എന്നിവ പരിശോധിക്കും', 'ആവശ്യമെങ്കിൽ എക്സറേ എടുക്കും', 'സംശയമുള്ള ഭാഗമുണ്ടെങ്കിൽ ചെറിയൊരു സാമ്പിൾ പരിശോധനയ്ക്ക് അയച്ചേക്കാം'],
      after: ['മരുന്നും മൗത്ത് വാഷും പറഞ്ഞതുപോലെ തന്നെ ഉപയോഗിക്കുക', 'പുണ്ണ് മാറിയാലും വീണ്ടും കാണിക്കാൻ പറഞ്ഞ ദിവസം വരിക', 'പുകയിലയും അടയ്ക്കയും നിർത്തുന്നതാണ് വായിലെ അർബുദം തടയാനുള്ള ഏറ്റവും നല്ല വഴി'] } },
  rootcanal: {
    en: { need: ['A tooth throbs, or hurts when you bite', 'Hot or cold causes pain that stays', 'There is swelling or a pimple on the gum near a tooth'],
      steps: ['An X-ray shows the roots and how far the infection has gone', 'An injection numbs the tooth', 'The infected pulp is removed and the root canals are cleaned and shaped', 'The canals are sealed and the tooth is filled. This often takes two or more visits'],
      after: ['The tooth can stay sore for some days. Take the medicine you were given', 'Do not chew hard food on that side until the final filling or crown is in place', 'A crown may be needed to stop the tooth from breaking'] },
    ml: { need: ['പല്ലിന് വിങ്ങുന്ന വേദനയോ, കടിക്കുമ്പോൾ വേദനയോ ഉള്ളപ്പോൾ', 'ചൂടോ തണുപ്പോ തട്ടിയാൽ വേദന ഏറെ നേരം നിൽക്കുമ്പോൾ', 'പല്ലിനടുത്തുള്ള മോണയിൽ വീക്കമോ കുരുവോ കാണുമ്പോൾ'],
      steps: ['വേരുകളും പഴുപ്പ് എത്രത്തോളമുണ്ടെന്നും എക്സറേയിൽ നോക്കും', 'കുത്തിവയ്പ്പിലൂടെ പല്ല് മരവിപ്പിക്കും', 'പഴുപ്പ് ബാധിച്ച ഭാഗം നീക്കി വേരിന്റെ ഉള്ള് വൃത്തിയാക്കും', 'വേരിന്റെ ഉള്ള് അടച്ച് പല്ല് ഫിൽ ചെയ്യും. പലപ്പോഴും രണ്ടോ അതിലധികമോ തവണ വരേണ്ടിവരും'],
      after: ['കുറച്ച് ദിവസം ചെറിയ വേദന ഉണ്ടാകാം. തന്ന മരുന്ന് കഴിക്കുക', 'അവസാനത്തെ ഫില്ലിംഗോ ക്രൗണോ ആകുന്നതുവരെ ആ വശത്ത് കട്ടിയുള്ളത് ചവയ്ക്കരുത്', 'പല്ല് പൊട്ടാതിരിക്കാൻ ക്രൗൺ വേണ്ടിവന്നേക്കാം'] } },
  braces: {
    en: { need: ['Teeth stick out, are crooked or overlap', 'There are gaps between your teeth', 'The upper and lower teeth do not meet well when you bite'],
      steps: ['Photos, X-rays and a model of the teeth are used to plan the treatment', 'Small brackets are fixed to the teeth and joined with a wire', 'The wire is adjusted at regular visits, usually every few weeks', 'Treatment commonly takes one to two years, and longer in some cases'],
      after: ['Brush around every bracket after meals', 'Avoid hard and sticky food, which can break the brackets', 'Wear the retainer as advised once the braces are off, or the teeth can move back'] },
    ml: { need: ['പല്ലുകൾ പൊങ്ങിയതോ, നിരതെറ്റിയതോ, ഒന്നിനുമേൽ ഒന്നായി കയറിയതോ ആണെങ്കിൽ', 'പല്ലുകൾക്കിടയിൽ വിടവുണ്ടെങ്കിൽ', 'കടിക്കുമ്പോൾ മേൽനിരയും കീഴ്നിരയും ശരിയായി ചേരുന്നില്ലെങ്കിൽ'],
      steps: ['ഫോട്ടോ, എക്സറേ, പല്ലിന്റെ മോഡൽ എന്നിവ നോക്കി ചികിത്സ തീരുമാനിക്കും', 'പല്ലുകളിൽ ചെറിയ ബ്രാക്കറ്റുകൾ ഒട്ടിച്ച് കമ്പികൊണ്ട് ബന്ധിപ്പിക്കും', 'ഏതാനും ആഴ്ച കൂടുമ്പോൾ കമ്പി ക്രമീകരിക്കും', 'സാധാരണയായി ഒന്ന് മുതൽ രണ്ട് വർഷം വരെ എടുക്കും, ചിലർക്ക് കൂടുതലും'],
      after: ['ഭക്ഷണശേഷം ഓരോ ബ്രാക്കറ്റിന് ചുറ്റും ബ്രഷ് ചെയ്യുക', 'കട്ടിയുള്ളതും ഒട്ടിപ്പിടിക്കുന്നതുമായ ഭക്ഷണം ഒഴിവാക്കുക, ബ്രാക്കറ്റ് പൊട്ടിപ്പോകാം', 'കമ്പി മാറ്റിയ ശേഷം റിറ്റെയ്നർ പറഞ്ഞതുപോലെ ധരിക്കുക, ഇല്ലെങ്കിൽ പല്ലുകൾ പഴയപടി നീങ്ങാം'] } },
  gums: {
    en: { need: ['Your gums bleed when you brush', 'You have bad breath that does not go, or swollen gums', 'Your gums are shrinking back, or a tooth feels loose'],
      steps: ['The gums are measured around each tooth, with X-rays if needed', 'Tartar and stains are cleaned off and the teeth are polished', 'If the disease is deeper, the roots are cleaned below the gum line', 'In advanced cases flap surgery is done under local anaesthetic, and the gum is stitched back'],
      after: ['Teeth can feel sensitive for a few days after cleaning', 'Brush twice a day and clean between the teeth daily', 'Keep your check-ups, because gum disease can come back. Smoking makes it worse'] },
    ml: { need: ['ബ്രഷ് ചെയ്യുമ്പോൾ മോണയിൽ നിന്ന് രക്തം വരുമ്പോൾ', 'മാറാത്ത വായ്നാറ്റമോ മോണവീക്കമോ ഉള്ളപ്പോൾ', 'മോണ താഴേക്കിറങ്ങുകയോ പല്ലിന് ഇളക്കം തോന്നുകയോ ചെയ്യുമ്പോൾ'],
      steps: ['ഓരോ പല്ലിനും ചുറ്റുമുള്ള മോണ പരിശോധിക്കും, ആവശ്യമെങ്കിൽ എക്സറേ എടുക്കും', 'കക്കയും കറയും നീക്കി പല്ല് പോളിഷ് ചെയ്യും', 'രോഗം ആഴത്തിലാണെങ്കിൽ മോണയ്ക്കടിയിൽ വേരിന്റെ ഭാഗവും വൃത്തിയാക്കും', 'രോഗം കൂടിയാൽ മരവിപ്പിച്ച ശേഷം ഫ്ളാപ്പ് സർജറി ചെയ്ത് മോണ തുന്നിപ്പിടിപ്പിക്കും'],
      after: ['ക്ലീനിംഗിന് ശേഷം കുറച്ച് ദിവസം പല്ലിന് പുളിപ്പ് തോന്നാം', 'ദിവസം രണ്ടുനേരം ബ്രഷ് ചെയ്യുക, പല്ലുകൾക്കിടയും ദിവസവും വൃത്തിയാക്കുക', 'മോണരോഗം വീണ്ടും വരാം, അതിനാൽ പരിശോധന മുടക്കരുത്. പുകവലി രോഗം കൂട്ടും'] } },
  extraction: {
    en: { need: ['A wisdom tooth has only partly come through and keeps hurting', 'The gum around a back tooth swells again and again', 'A tooth is stuck in the jaw, or is harming the one beside it'],
      steps: ['An X-ray shows how the tooth is lying in the jaw', 'An injection numbs the area, so you feel pressure but not pain', 'The gum is opened and the tooth is removed, sometimes in pieces', 'The gum is closed with stitches if needed'],
      after: ['Bite on the cotton as told, and do not spit or use a straw that day', 'Eat soft food. Do not smoke or drink alcohol while it heals', 'Swelling and soreness can last up to two weeks. Call us if pain gets worse, bleeding does not stop or you have a fever'] },
    ml: { need: ['വിസ്ഡം ടൂത്ത് പകുതി മാത്രം പുറത്തുവന്ന് വേദനിക്കുമ്പോൾ', 'പിന്നിലെ പല്ലിന് ചുറ്റുമുള്ള മോണ ഇടയ്ക്കിടെ വീങ്ങുമ്പോൾ', 'പല്ല് എല്ലിനുള്ളിൽ കുടുങ്ങിയിരിക്കുമ്പോൾ, അല്ലെങ്കിൽ അടുത്ത പല്ലിന് കേടുവരുത്തുമ്പോൾ'],
      steps: ['പല്ല് എല്ലിനുള്ളിൽ എങ്ങനെ കിടക്കുന്നുവെന്ന് എക്സറേയിൽ നോക്കും', 'കുത്തിവയ്പ്പിലൂടെ മരവിപ്പിക്കും. അമർത്തുന്നത് അറിയാം, വേദന അറിയില്ല', 'മോണ തുറന്ന് പല്ല് പുറത്തെടുക്കും, ചിലപ്പോൾ കഷണങ്ങളായി', 'ആവശ്യമെങ്കിൽ മോണ തുന്നിച്ചേർക്കും'],
      after: ['പറഞ്ഞ സമയം വരെ പഞ്ഞി കടിച്ചുപിടിക്കുക. അന്ന് തുപ്പുകയോ സ്ട്രോ ഉപയോഗിക്കുകയോ ചെയ്യരുത്', 'മൃദുവായ ഭക്ഷണം കഴിക്കുക. മുറിവ് ഉണങ്ങുന്നതുവരെ പുകവലിയും മദ്യവും പാടില്ല', 'വീക്കവും വേദനയും രണ്ടാഴ്ച വരെ നിൽക്കാം. വേദന കൂടുകയോ, രക്തം നിൽക്കാതിരിക്കുകയോ, പനി വരുകയോ ചെയ്താൽ വിളിക്കുക'] } },
  implant: {
    en: { need: ['You have lost one or more teeth', 'You want a fixed tooth without trimming the teeth beside the gap', 'A removable denture is loose or uncomfortable'],
      steps: ['X-rays or a scan show whether there is enough healthy bone', 'The implant, a small screw, is placed in the jaw under local anaesthetic', 'The bone is left to join with it, usually for three months or more', 'The new tooth is then fixed on top. If bone has to be added first, it takes longer'],
      after: ['Eat soft food and keep the area clean while it heals', 'Brush and clean around the implant every day, like your own teeth', 'Do not smoke. Smoking and uncontrolled diabetes make failure more likely'] },
    ml: { need: ['ഒന്നോ അതിലധികമോ പല്ലുകൾ നഷ്ടപ്പെട്ടപ്പോൾ', 'അടുത്തുള്ള പല്ലുകൾ രാകാതെ ഉറപ്പുള്ള പല്ല് വേണമെങ്കിൽ', 'ഊരിവയ്ക്കുന്ന വയ്പ്പുപല്ലിന് ഇളക്കമോ അസ്വസ്ഥതയോ ഉണ്ടെങ്കിൽ'],
      steps: ['ആവശ്യത്തിന് ആരോഗ്യമുള്ള എല്ലുണ്ടോയെന്ന് എക്സറേയിലോ സ്കാനിലോ നോക്കും', 'മരവിപ്പിച്ച ശേഷം ഇംപ്ലാന്റ് എന്ന ചെറിയ സ്ക്രൂ എല്ലിൽ ഉറപ്പിക്കും', 'എല്ല് അതിനോട് ചേരാൻ സാധാരണ മൂന്ന് മാസമോ അതിലധികമോ കാത്തിരിക്കും', 'പിന്നീട് അതിന് മുകളിൽ പുതിയ പല്ല് ഉറപ്പിക്കും. ആദ്യം എല്ല് വച്ചുപിടിപ്പിക്കേണ്ടിവന്നാൽ കൂടുതൽ സമയമെടുക്കും'],
      after: ['മുറിവ് ഉണങ്ങുന്നതുവരെ മൃദുവായ ഭക്ഷണം കഴിക്കുക, ആ ഭാഗം വൃത്തിയായി സൂക്ഷിക്കുക', 'സ്വന്തം പല്ലുപോലെ ഇംപ്ലാന്റിന് ചുറ്റും ദിവസവും ബ്രഷ് ചെയ്യുക', 'പുകവലിക്കരുത്. പുകവലിയും നിയന്ത്രണമില്ലാത്ത പ്രമേഹവും ഇംപ്ലാന്റ് പരാജയപ്പെടാൻ കാരണമാകാം'] } },
  bridge: {
    en: { need: ['A tooth is badly broken, worn or weak after a root canal', 'One or a few teeth in a row are missing', 'You want replacement teeth that do not come out'],
      steps: ['The tooth, or the teeth on each side of the gap, are shaped under local anaesthetic', 'An impression is taken and the colour is matched', 'You wear a temporary cover while the lab makes the crown or bridge', 'It is tried in, adjusted to your bite and cemented in place'],
      after: ['It can feel new for a few days. If the bite feels high, come back to have it adjusted', 'Clean under the bridge and along the gum every day', 'Do not bite ice, bones or bottle caps with it'] },
    ml: { need: ['പല്ല് ഏറെ പൊട്ടുകയോ തേയുകയോ, റൂട്ട് കനാലിന് ശേഷം ദുർബലമാകുകയോ ചെയ്താൽ', 'അടുത്തടുത്തുള്ള ഒന്നോ ഏതാനും പല്ലുകളോ നഷ്ടപ്പെട്ടാൽ', 'ഊരിവയ്ക്കേണ്ടാത്ത, സ്ഥിരമായ പല്ലുകൾ വേണമെങ്കിൽ'],
      steps: ['മരവിപ്പിച്ച ശേഷം ആ പല്ലോ, വിടവിന്റെ ഇരുവശത്തുമുള്ള പല്ലുകളോ രാകി രൂപപ്പെടുത്തും', 'അളവെടുത്ത് പല്ലിന്റെ നിറം നോക്കി തിരഞ്ഞെടുക്കും', 'ക്രൗണോ ബ്രിഡ്ജോ തയ്യാറാകുന്നതുവരെ താൽക്കാലിക കവർ വയ്ക്കും', 'വച്ചുനോക്കി കടി ശരിയാക്കിയ ശേഷം ഒട്ടിച്ച് ഉറപ്പിക്കും'],
      after: ['കുറച്ച് ദിവസം പുതുമ തോന്നാം. കടിക്കുമ്പോൾ ഉയർന്നുനിൽക്കുന്നതായി തോന്നിയാൽ വന്ന് ശരിയാക്കിക്കുക', 'ബ്രിഡ്ജിന് അടിയും മോണയോട് ചേർന്ന ഭാഗവും ദിവസവും വൃത്തിയാക്കുക', 'ഐസ്, എല്ല്, കുപ്പിയുടെ അടപ്പ് എന്നിവ അതുകൊണ്ട് കടിക്കരുത്'] } },
  children: {
    en: { need: ['Your child has tooth pain, dark spots or a broken tooth', 'New teeth are coming in crooked or behind the milk teeth', 'Your child has not seen a dentist yet. The first birthday is a good time to start'],
      steps: ['The child gets to know the chair and the dentist first', 'The teeth are counted and checked, and you learn how to brush them', 'Decay is filled. An infected milk tooth may need a small root canal and a cap', 'Fluoride or sealants can be used to protect the teeth from decay'],
      after: ['After an injection, watch that the child does not bite the numb lip or cheek', 'Help with brushing twice a day until about the age of seven', 'Keep sweets and sweet drinks to mealtimes, and give no milk bottle in bed'] },
    ml: { need: ['കുട്ടിക്ക് പല്ലുവേദനയോ, പല്ലിൽ കറുത്ത പാടോ, പൊട്ടലോ ഉള്ളപ്പോൾ', 'പുതിയ പല്ലുകൾ നിരതെറ്റിയോ പാൽപ്പല്ലിന് പിന്നിലോ വരുമ്പോൾ', 'കുട്ടിയെ ഇതുവരെ ദന്തഡോക്ടറെ കാണിച്ചിട്ടില്ലെങ്കിൽ. ഒന്നാം പിറന്നാളോടെ തുടങ്ങുന്നത് നല്ലതാണ്'],
      steps: ['ആദ്യം കുട്ടിയെ കസേരയും ഡോക്ടറെയും പരിചയപ്പെടുത്തും', 'പല്ലുകൾ പരിശോധിക്കും, എങ്ങനെ ബ്രഷ് ചെയ്യണമെന്ന് കാണിച്ചുതരും', 'കേടുള്ള പല്ല് അടയ്ക്കും. പഴുപ്പുള്ള പാൽപ്പല്ലിന് ചെറിയ റൂട്ട് കനാലും ക്യാപ്പും വേണ്ടിവന്നേക്കാം', 'പല്ല് കേടുവരാതിരിക്കാൻ ഫ്ളൂറൈഡോ സീലന്റോ ഉപയോഗിക്കാം'],
      after: ['മരവിപ്പിച്ചിട്ടുണ്ടെങ്കിൽ കുട്ടി ചുണ്ടോ കവിളോ കടിക്കാതെ ശ്രദ്ധിക്കുക', 'ഏകദേശം ഏഴ് വയസ്സുവരെ ദിവസം രണ്ടുനേരം ബ്രഷ് ചെയ്യാൻ സഹായിക്കുക', 'മധുരം ഭക്ഷണസമയത്ത് മാത്രം നൽകുക. കിടക്കുമ്പോൾ പാൽക്കുപ്പി നൽകരുത്'] } },
  habit: {
    en: { need: ['Your child still sucks a thumb or finger after the age of about five', 'The tongue pushes against the front teeth when swallowing', 'The child breathes through the mouth, or the front teeth are starting to stick out'],
      steps: ['The dentist looks for the habit and what it has done to the teeth and bite', 'You and your child first get simple ways to stop the habit', 'If that is not enough, a small appliance made to fit the mouth is given. It can be fixed or removable', 'The child is seen regularly until the habit has stopped'],
      after: ['Speech and eating can feel strange for the first few days', 'Praise works better than scolding', 'Clean the appliance and teeth daily, and tell us if it is loose or hurts'] },
    ml: { need: ['ഏകദേശം അഞ്ച് വയസ്സ് കഴിഞ്ഞിട്ടും കുട്ടി വിരൽ കുടിക്കുന്നുണ്ടെങ്കിൽ', 'വിഴുങ്ങുമ്പോൾ നാവ് മുൻപല്ലിൽ തള്ളുന്നുണ്ടെങ്കിൽ', 'കുട്ടി വായിലൂടെ ശ്വസിക്കുകയോ, മുൻപല്ലുകൾ പൊങ്ങിത്തുടങ്ങുകയോ ചെയ്താൽ'],
      steps: ['ശീലവും അത് പല്ലിനും കടിക്കും വരുത്തിയ മാറ്റവും ഡോക്ടർ പരിശോധിക്കും', 'ശീലം മാറ്റാനുള്ള ലളിതമായ വഴികൾ ആദ്യം പറഞ്ഞുതരും', 'അത് പോരെങ്കിൽ വായുടെ അളവിൽ നിർമ്മിച്ച ചെറിയ അപ്ലയൻസ് വയ്ക്കും. ഉറപ്പിച്ചതോ ഊരാവുന്നതോ ആകാം', 'ശീലം മാറുന്നതുവരെ ഇടയ്ക്കിടെ പരിശോധിക്കും'],
      after: ['ആദ്യ ദിവസങ്ങളിൽ സംസാരിക്കാനും കഴിക്കാനും ചെറിയ പ്രയാസം തോന്നാം', 'വഴക്കുപറയുന്നതിനേക്കാൾ പ്രോത്സാഹനമാണ് ഫലം ചെയ്യുക', 'അപ്ലയൻസും പല്ലും ദിവസവും വൃത്തിയാക്കുക. ഇളകുകയോ വേദനിക്കുകയോ ചെയ്താൽ അറിയിക്കുക'] } },
};
