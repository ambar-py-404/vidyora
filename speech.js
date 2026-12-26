// Spoken text only. Keep the visible transcript in Roman Hinglish.
const hindiBoard = [
 'बॉल को एक ऐंगल पर थ्रो करो। वो आगे भी जाती है, और ऊपर भी। दोनों मोशन्स को साथ देखो, तो एक कर्व्ड पाथ मिलता है। इसी को प्रोजेक्टाइल मोशन कहते हैं।',
 'यहाँ एयर रेज़िस्टेंस इग्नोर करेंगे। ग्रैविटी सिर्फ़ नीचे लगती है। लॉन्च और लैंडिंग की हाइट सेम रखी है। एक्सपेरिमेंट में ऐंगल चेंज करके देखो।',
 'लॉन्च स्पीड को यू, और ऐंगल को थीटा बोलते हैं। हॉरिज़ॉन्टल पार्ट के लिए यू टाइम्स कॉस थीटा, और वर्टिकल पार्ट के लिए यू टाइम्स साइन थीटा लेंगे।',
 'ऐंगल ज़ीरो सोचो। पूरी वेलॉसिटी हॉरिज़ॉन्टल है, और वर्टिकल पार्ट ज़ीरो है। इसी चेक से याद रहेगा कि साइन कहाँ लगाना है।',
 'हॉरिज़ॉन्टल ऐक्सेलरेशन ज़ीरो है। इसलिए हॉरिज़ॉन्टल डिस्टेंस के लिए हॉरिज़ॉन्टल वेलॉसिटी को टाइम से मल्टिप्लाई करो। अब वर्टिकल डायरेक्शन का क्या होगा?',
 'अप पॉज़िटिव लेंगे। ग्रैविटी का ऐक्सेलरेशन माइनस जी है। इसलिए हाइट में हाफ जी टाइम्स टाइम स्क्वेयर्ड सब्ट्रैक्ट होता है। दोनों इक्वेशन्स में टाइम सेम है।',
 'हाइएस्ट पॉइंट पर सिर्फ़ वर्टिकल वेलॉसिटी ज़ीरो होती है। बॉल अभी भी आगे मूव कर रही है। ग्रैविटी भी अभी नीचे ही लग रही है।',
 'वर्टिकल वेलॉसिटी को ज़ीरो रखो। पीक का टाइम मिलेगा, इनिशियल वर्टिकल वेलॉसिटी डिवाइडेड बाय जी। इस टाइम को हाइट की इक्वेशन में रखो, तो मैक्सिमम हाइट मिलती है।',
 'लैंडिंग पे हाइट फिर ज़ीरो है। टाइम ज़ीरो वाला रूट लॉन्च है। दूसरा रूट लैंडिंग का टाइम है, जो पीक के टाइम का डबल है। ये तभी चलेगा जब हाइट्स सेम हों।',
 'रेंज के लिए हॉरिज़ॉन्टल वेलॉसिटी को टोटल टाइम से मल्टिप्लाई करो। डबल ऐंगल आइडेंटिटी से साइन ऑफ टू थीटा मिलेगा। फ़िक्स्ड स्पीड पे फॉर्टी फाइव डिग्रीज़ ट्राइ करो। रेंज मैक्सिमम है?',
 'अब स्पीड ट्वेंटी मीटर्स पर सेकंड, और ऐंगल थर्टी डिग्रीज़ लो। ग्रैविटी टेन मान लो। इनिशियल वर्टिकल स्पीड टेन है। पीक तक एक सेकंड लगेगा। हाइट खुद कैलकुलेट करो।',
 'हाइट फाइव मीटर्स है। टोटल टाइम टू सेकंड्स। हॉरिज़ॉन्टल स्पीड टेन रूट थ्री है, तो रेंज ट्वेंटी रूट थ्री मीटर्स होगी। अब प्रैक्टिस में एक नया ऐंगल सॉल्व करो।'
]
const hindiTopics = [
 'नए ओरिजिन को पुराने कोऑर्डिनेट से सब्ट्रैक्ट करो। अगर पॉज़िटिव डायरेक्शन भी रिवर्स हुई है, तो उसके बाद साइन पलटो।',
 'डिस्टेंस हर टर्न को काउंट करता है। डिस्प्लेसमेंट के लिए स्टार्ट से एंड तक एक ऐरो ड्रॉ करो। वापस स्टार्ट पर आए तो ऐरो ज़ीरो है।',
 'रुकने का टाइम भी जर्नी का पार्ट है। स्पीड के लिए टोटल डिस्टेंस लो। एवरेज वेलॉसिटी के लिए डिस्प्लेसमेंट लो।',
 'पोज़िशन ग्राफ का स्लोप वेलॉसिटी है। वेलॉसिटी ग्राफ का स्लोप ऐक्सेलरेशन है। टाइम ऐक्सिस के नीचे एरिया को डिस्प्लेसमेंट में माइनस करते हैं।',
 'कॉन्स्टेंट ऐक्सेलरेशन में वेलॉसिटी का ग्राफ स्ट्रेट लाइन है। एरिया को रेक्टैंगल और ट्रायंगल में स्प्लिट करो। ट्रायंगल का बेस टी, और हाइट ए टाइम्स टी है।',
 'मूविंग लिफ्ट से बॉल छोड़ने पर उसकी इनिशियल वेलॉसिटी लिफ्ट वाली होती है। अप पॉज़िटिव है तो ग्रैविटी नेगेटिव। ग्राउंड पर वाई ज़ीरो रखो।',
 'परपेंडिकुलर कम्पोनेंट्स एक राइट ट्रायंगल बनाते हैं। मैग्निट्यूड के लिए पाइथागोरस लगाओ। डायरेक्शन के लिए दोनों साइन्स देखो।',
 'ऑब्ज़र्वर को स्टेशनरी करने के लिए उसकी वेलॉसिटी सबसे सब्ट्रैक्ट करो। रिवर में अक्रॉस और डाउनस्ट्रीम डायरेक्शन्स को अलग रखो।',
 'एयर रेज़िस्टेंस इग्नोर करो। हॉरिज़ॉन्टल वेलॉसिटी कॉन्स्टेंट है। सेम लेवल पर लैंडिंग हो तो ऊपर और नीचे जाने का टाइम इक्वल है, जब ग्रैविटी कॉन्स्टेंट हो।',
 'राइटवर्ड फ्लाइट में वाई इक्वल्स एक्स टैन थीटा, माइनस बी एक्स स्क्वेयर्ड लिखो। टारगेट डालने पर बी मिलता है। स्लोप, टैन थीटा माइनस टू बी एक्स, पॉज़िटिव हो तो बॉल राइज़ कर रही है।',
 'स्पीड कॉन्स्टेंट हो सकती है, लेकिन वेलॉसिटी का डायरेक्शन हर मोमेंट चेंज होता है। इंस्टैंटेनियस ऐक्सेलरेशन सेंटर की तरफ़ है।',
 'दो बॉल्स पर सेम ग्रैविटी लगे तो रिलेटिव ऐक्सेलरेशन ज़ीरो है। मीटिंग के लिए एक ही टाइम पर हॉरिज़ॉन्टल और वर्टिकल पोज़िशन्स मैच करो।'
]
const isHindi = v=>/^hi(?:[-_]|$)/i.test(v?.lang)
function candidates(english=false){
 const rank=v=>(isHindi(v)?100:/^en[-_]IN/i.test(v.lang)?50:0)+(/natural|neural|premium|enhanced/i.test(v.name)?10:/heera/i.test(v.name)?5:0)
 return (synth?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)||(!english&&isHindi(v))).sort((a,b)=>rank(b)-rank(a))
}
function voice(english=!!state.lang){
 const list=candidates(english)
 return list.find(v=>v.voiceURI===state[english?'englishVoice':'hindiVoice']&&v.localService)||list.find(v=>v.localService)
}
function spokenLine(v,roman,hindi,english=false){
 if(english)return roman
 if(isHindi(v))return hindi
 return roman.replace(/\b(ek|hai|hain|ko|ki|bhi|aur|par|se|ka|kya|ab|liye|sirf|nahi|neeche|upar|toh|ho|woh|ye|cos|u)\b/gi,word=>({
  ek:'ake',hai:'hey',hain:'hen',ko:'koh',ki:'kee',bhi:'bhee',aur:'ore',par:'pur',se:'say',ka:'kaa',kya:'kyaa',ab:'ub',liye:'lee-yay',sirf:'sirf',nahi:'nahee',neeche:'nee-chay',upar:'oopar',toh:'toh',ho:'ho',woh:'voh',ye:'yeh',cos:'cosine',u:'you'
 })[word.toLowerCase()])
}
// Only use fixed file names and bundled voices. Old preferences keep their device selection in Kinematics.
const teacherSelected=()=>state.hindiTrack!=='original'
function audioPath(id,teacher=teacherSelected()){
 return (teacher?'audio/teacher/':'audio/')+id+'.mp3'
}
const bundledVoices=[
 {name:'Hindi',lang:'Male',voiceURI:'teacher'},
 {name:'Hindi',lang:'Female',voiceURI:'original'}
]
const trackName=()=>teacherSelected()?'Hindi · Male':'Hindi · Female'
let track
const studio=(english=!!state.lang)=>!english&&state.narrator!=='device'
function playClip(id,rate=1,offset=0,onDone=()=>{},teacher=teacherSelected()){
 silence()
 const a=track=new Audio(audioPath(id,teacher))
 a.playbackRate=rate
 if(offset)a.onloadedmetadata=()=>{a.currentTime=a.duration*offset}
 a.onended=onDone
 a.play().catch(()=>{if(track===a){onDone();toast('Audio could not load. Check your connection and try again.')}})
}
function chooseVoice(english=false,topicIndex=null){
 const field=english?'englishVoice':'hindiVoice'
 const text=english?'English':'Hinglish'
 modal(text+' voice','<p>Listen to this topic with a different voice.</p><select aria-label="Narrator" id="narrator" style="width:100%;padding:10px;border-radius:8px;margin-top:12px"></select><p id="availability"></p><button class="outline" id="sample">Preview</button><button class="primary" id="useVoice">Use voice</button>')
 const picker=$('#narrator'),sample=$('#sample'),saveVoice=$('#useVoice'),notice=$('#availability')
 let list=[]
 function refresh(){
  list=candidates(english).filter(v=>v.localService)
  if(!english)list.unshift(...bundledVoices)
  const chosen=picker.value||(studio(english)?(teacherSelected()?'teacher':'original'):voice(english)?.voiceURI)
  picker.replaceChildren(...list.map(v=>new Option(v.name+' · '+v.lang,v.voiceURI)))
  if(list.some(v=>v.voiceURI===chosen))picker.value=chosen
  sample.disabled=saveVoice.disabled=!list.length
  notice.textContent=english?(list.length?'Installed voices':'No English voice available.'):'The two Hindi recordings also work in foundation classes. Installed voices apply to Kinematics only.'
 }
 refresh()
 synth?.addEventListener('voiceschanged',refresh)
 el.panel.addEventListener('close',()=>{silence();synth?.removeEventListener('voiceschanged',refresh)},{once:true})
 picker.onchange=silence
 sample.onclick=()=>{
  silence()
  const v=list[picker.selectedIndex]
  const index=Math.max(0,cue)
  if(bundledVoices.includes(v)){
   return playClip(topicIndex===null?'b'+index:'k'+topicIndex,1,0,()=>{},v.voiceURI==='teacher')
  }
  const line=topicIndex===null?clips[Math.floor(index/2)][1][index%2][Number(english)]:topics[topicIndex][2]
  const hindi=topicIndex===null?hindiBoard[index]:hindiTopics[topicIndex]
  const speech=new SpeechSynthesisUtterance(spokenLine(v,line,hindi,english))
  speech.voice=v
  speech.lang=v.lang
  speech.rate=.94
  speech.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notice.textContent='Playback failed. Please try another voice.'}
  synth.speak(speech)
 }
 saveVoice.onclick=()=>{
  const bundled=bundledVoices.includes(list[picker.selectedIndex])
  if(!english)state.narrator=bundled?'studio':'device'
  if(bundled)state.hindiTrack=picker.value
  else state[field]=picker.value
  state.voice=true
  persist()
  soundIcon()
  el.panel.close()
  toast('Voice saved · '+picker.selectedOptions[0].textContent)
 }
}
