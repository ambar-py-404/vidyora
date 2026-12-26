const $=s=>document.querySelector(s)
const ids='play seek back next cur total sound speed expand lab angle deg measure launch steps count lines words language repeat notes save course profile ask doubt suggest panel panelTitle close body toast screen player other classroom labPanel'.split(' ')
const el=Object.fromEntries(ids.map(id=>[id,document.getElementById(id)]))
const paths={
 home:'M3 10l9-7 9 7v11h-6v-7H9v7H3z',
 board:'M3 4h18v14H3z M8 22l4-4 4 4 M7 13l3-4 3 3 4-5',
 books:'M4 4v16M8 4v16M12 6v14M16 4l5 15',calendar:'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18M8 14h1m5 0h1m-7 3h1',
 target:'M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l9-9m-4 1v3h3',
 atom:'M12 12h.1 M4 4C9-1 25 15 20 20S-1 9 4 4 M4 20C-1 15 15-1 20 4S9 25 4 20',
 person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 21a7 6 0 0 1 14 0',
 down:'M6 9l6 6 6-6', right:'M9 6l6 6-6 6',note:'M14 3H5a2 2 0 0 0-2 2v14q0 2 2 2h14q2 0 2-2v-9M10 11l9-9 3 3-9 9-4 1zM7 18h7',
 bookmark:'M6 3h12v18l-6-4-6 4z',sliders:'M3 7h6m4 0h8M3 17h11m4 0h3M13 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 play:'M6 4l14 8-14 8z', pause:'M6 4h3v16H6zM15 4h3v16h-3z',
 back:'M3 3v6h6M3.4 9a9 9 0 1 1 0 6',forward:'M21 3v6h-6M20.6 9a9 9 0 1 0 0 6',
 volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 wave:'M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4',
 repeat:'M17 2l4 4-4 4M3 11q0-5 5-5h13M7 22l-4-4 4-4m14-1q0 5-5 5H3',
 close:'M5 5l14 14M19 5 5 19', check:'M4 13l5 5L20 6',
 spark:'M10 3q1 9 8 10-7 1-8 9-1-8-8-9 7-1 8-10M19 2v6m-3-3h6M20 17v4m-2-2h4',
 send:'M12 20V4m-7 7 7-7 7 7'
}
function icon(k){
 return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/>'+(['back','forward'].includes(k)?'<text x="12" y="15" font-size="9" font-weight="700" stroke="none" fill="currentColor" text-anchor="middle">10</text>':'')+'</svg>'
}
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
const key='vidyora.pilot.1'
let state={checks:{},done:[],seen:{},answers:{},attempts:{},t:0,note:'',lang:0,bookmark:false,voice:true,plan:{}}
try {Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
let warn=false,timeout
function toast(text){
 clearTimeout(timeout)
 el.toast.textContent=text
 el.toast.hidden=false
 timeout=setTimeout(()=>el.toast.hidden=true,3500)
}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{if(!warn)toast('Storage unavailable. Progress will last only this session.');warn=true}
}
function modal(title,html){
 pause()
 el.panelTitle.textContent=title
 el.body.innerHTML=html
 el.panel.showModal()
}
el.close.onclick=()=>el.panel.close()
el.panel.onclick=e=>{if(e.target===el.panel && (e.clientX<el.panel.getBoundingClientRect().left || e.clientX>el.panel.getBoundingClientRect().right))el.panel.close()}
const pad=n=>String(n).padStart(2,'0')
const clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))
const duration=18,end=clips.length*duration*2
let cue=-1,current=-1,playing=false,lab=false,speed=1,frame,last,launchFrame,preview=0,utterance
let t=Math.min(end,Math.max(0,state.t||0))
el.seek.max=end
el.total.textContent=clock(end)
const formula=[
 ['uₓ = u cos θ','uᵧ = u sin θ','aᵧ = −g'],
 ['uₓ = u cos θ','uᵧ = u sin θ','u² = uₓ² + uᵧ²'],
 ['x = uₓ t','y = uᵧ t − ½gt²','vᵧ = uᵧ − gt'],
 ['vᵧ = 0','tₚ = uᵧ / g','H = uᵧ² / 2g'],
 ['T = 2uᵧ / g','R = uₓ T','R = u² sin 2θ / g'],
 ['u = 20 m/s','θ = 30°','g = 10 m/s²']
]
function ball(x,y){
 return '<g transform="translate('+x+' '+y+')"><circle r="15" fill="url(#gold)" stroke="#ffdc86" stroke-width="1.5"/><path d="M-14 -4Q1 4 14 4M-4 14Q3 2 4-14M-13 7Q0 2 -6-13M5 14Q2 1 14-6" fill="none" stroke="#814017" stroke-width="1.65"/></g>'
}
function board(){
 cancelAnimationFrame(launchFrame)
 const theta=lab?+el.angle.value:current===5?30:48
 const rad=theta*Math.PI/180,u=20,vx=u*Math.cos(rad),vy=u*Math.sin(rad),T=vy/5,R=vx*T,H=vy*vy/20
 const x0=90,y0=278,w=lab?R*16:660,h=w*Math.tan(rad)/4,mid=x0+w/2,top=y0-h
 const a='#7ce9dc',b='#ffd170',white='#edf5ff'
 const line=(x,y,x2,y2,c=white,dash='',arrow='')=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="2.1" stroke-dasharray="'+dash+'" '+(arrow?'marker-end="url(#'+arrow+')"':'')+'/>'
 const tag=(x,y,text,id,c=white,cl='hand')=>'<text role="button" tabindex="0" data-help="'+id+'" class="'+cl+'" x="'+x+'" y="'+y+'" fill="'+c+'">'+text+'</text>'
 const arrow=(id,c)=>'<marker id="'+id+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0L7 3.5L0 7Z" fill="'+c+'"/></marker>'
 const X=x0+129*Math.cos(rad),Y=y0-129*Math.sin(rad)
 const thetaArc='M142 278 A52 52 0 0 0 '+(90+52*Math.cos(rad))+' '+(278-52*Math.sin(rad))
 const details=lab?'':(cue===11?['H = 5 m','T = 2 s','R = 20√3 m']:formula[current]).map((s,j)=>tag([76,342,595][j],372,s,[[1,1,2],[1,1,1],[2,2,2],[3,3,3],[4,4,4],[5,5,5]][current][j],[a,white,b][j],'math')).join('')
 const tangent= lab?'':line(mid,top,mid+103,top,a,'','mint')+tag(mid+44,top-15,'vₓ',1,a,'math')
 el.screen.innerHTML=`<svg class="chalk" viewBox="0 0 840 ${lab?336:402}" aria-label="Projectile launched to the right. Vertical speed reaches zero at the peak. Choose a label for an explanation.">
 <defs>${arrow('white',white)+arrow('mint',a)+arrow('yellow',b)}
 <radialGradient id="gold" cx=".3" cy=".2" r=".85"><stop stop-color="#ffe397"/><stop offset=".55" stop-color="#ffad39"/><stop offset="1" stop-color="#e36c19"/></radialGradient>
 <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#77ddff" stop-opacity=".125"/><stop offset="1" stop-color="#77ddff" stop-opacity="0"/></linearGradient></defs>
 <path d="M90 278 Q${mid} ${278-2*h} ${90+w} 278Z" fill="url(#shade)"/>
 ${line(54,278,797,278,white,'','white')+line(90,298,90,37,white,'','white')}
 ${tag(808,286,'x',1,white,'math')+tag(62,42,'y',2,white,'math')+tag(62,302,'O',0,white,'math')}
 ${line(mid,top,mid,278,'#9eaec8','6 6')}
 <path id="curve" d="M90 278Q${mid} ${278-2*h} ${90+w} 278" fill="none" stroke="${b}" stroke-width="3.3" stroke-dasharray="9 9" stroke-linecap="round"/>
 ${tangent}
 ${tag(mid-45,top-21,'vᵧ = 0',3,a,'math')}
 ${tag(mid+12,top+h*.61,'H',3,white,'math')}
 ${line(x0,y0,X,Y,a,'','mint')+tag(X-30,Y-10,'u',1,a,'math')}
 <path d="${thetaArc}" stroke="${b}" stroke-width="2.5" fill="none"/>
 ${tag(150,269,lab||current===5?theta+'°':'θ',1,b,'math')}
 ${line(718,72,718,140,a,'','mint')+tag(734,115,'g',2,a,'math')}
 <path d="M96 311H${mid-72} M${mid+72} 311H${90+w-6}" stroke="#bccde4" stroke-width="1.6" marker-start="url(#white)" marker-end="url(#white)"/>
 ${tag(mid-53,318,'Range (R)',4,white)}
 ${current===1&&!lab?line(X,Y,X,y0,white,'5 4')+line(x0,Y,X,Y,white,'5 4'):''}
 ${!lab?'<g transform="translate(0 '+(current===5?67:0)+')">'+tag(197,85,'Trajectory',0,b)+ '<path d="M260 94q5 17 27 19l-6 -8m6 8-11 3" stroke="#ffd170" stroke-width="2" fill="none"/></g>':''}
 <circle cx="90" cy="278" r="5" fill="${b}"/><circle cx="${90+w}" cy="278" r="5" fill="${b}"/>
 <g id="ball">${ball(0,0)}</g>
 ${!lab?line(68,337,770,337,'#ffffff26'):''}${details}</svg>`
 el.screen.querySelectorAll('[data-help]').forEach(item=>{
   item.onclick=()=>answer(+item.dataset.help)
   item.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();item.onclick()}}
 })
 el.deg.textContent=theta+'°'
 el.measure.textContent='H = '+H.toFixed(2)+' m\nR = '+R.toFixed(2)+' m'
 preview=lab?0:.5
 move(preview)
 function move(f){$('#ball').setAttribute('transform','translate('+(90+w*f)+' '+(278-4*h*f*(1-f))+')')}
 el.launch.onclick=()=>{
  cancelAnimationFrame(launchFrame)
  const start=performance.now()
  function animate(now){const f=Math.min(1,(now-start)/(T*1000));move(f);if(f<1) launchFrame=requestAnimationFrame(animate)}
  launchFrame=requestAnimationFrame(animate)
 }
 board.move=move
}
function outline(){
 el.count.textContent=state.done.length+' / '+clips.length+' done'
 $('.track>div').style.width=100*state.done.length/clips.length+'%'
 el.steps.innerHTML=clips.map(([name],i)=>{
   const done=state.done.includes(i),active=current===i
   return '<button class="step '+(active?'active ':'')+(done?'done':'')+'" aria-current="'+(active?'step':'false')+'" data-jump="'+i+'"><span class="num">'+(active?icon('wave'):done?icon('check'):pad(i+1))+'</span>'+name+'<small>'+clock(i*duration*2)+'</small></button>'
 }).join('')
 el.steps.querySelectorAll('button').forEach(b=>b.onclick=()=>jump(+b.dataset.jump*duration*2))
}
const synth=window.speechSynthesis
function voice(){
 const voices=synth?.getVoices().filter(v=>v.localService)||[]
 return (!state.lang&&voices.find(v=>/^hi/i.test(v.lang)))||voices.find(v=>/^en[-_]IN/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))
}
function soundIcon(){
 const on=!!(state.voice&&voice())
 el.sound.innerHTML=icon(on?'volume':'mute')
 el.sound.title=on?'Mute local voice':'Enable local voice'
 el.sound.setAttribute('aria-label',el.sound.title)
}
synth?.addEventListener('voiceschanged',soundIcon)
function silence(){
 utterance=null
 synth?.cancel()
}
function speak(){
 silence()
 const v=voice()
 if(!v||!state.voice||!playing)return
 const line=el.words.textContent.split(' ')
 const offset=Math.floor((t%duration)/duration*line.length)
 utterance=new SpeechSynthesisUtterance(line.slice(offset).join(' '))
 utterance.voice=v
 utterance.lang=v.lang
 utterance.rate=speed
 utterance.onerror=e=>{if(e.utterance===utterance||e.target===utterance)toast('Voice unavailable. Read the explanation below.')}
 synth.speak(utterance)
}
function display(){
 el.cur.textContent=clock(t)
 el.seek.value=t
 el.seek.style.setProperty('--p',t/end*100+'%')
 const idx=Math.min(Math.floor(t/duration),clips.length*2-1)
 if(idx!==cue){
   cue=idx
   current=Math.floor(cue/2)
   el.words.textContent=clips[current][1][cue%2][state.lang]
   el.suggest.innerHTML='<button type="button">'+help[current][0]+'</button>'
   el.suggest.firstChild.onclick=()=>answer(current)
   el.lines.innerHTML=clips[current][1].map((_,i)=>'<button aria-pressed="'+(cue%2===i)+'">'+icon('play')+clock((2*current+i)*duration)+' · Part '+(i+1)+'</button>').join('')
   el.lines.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>jump((current*2+i)*duration))
   outline()
   board()
   speak()
 }
 if(!lab&&(playing||t>0))board.move(t===end?1:(t%duration)/duration)
}
function pause(){
 playing=false
 cancelAnimationFrame(frame)
 el.play.innerHTML=icon('play')
 el.play.setAttribute('aria-label','Play lesson')
 silence()
 state.t=t
 persist()
}
function tick(now){
 if(!playing)return
 const second=Math.floor(t)
 const old=Math.floor(second/(2*duration))
 t=Math.min(end,t+Math.min(0.35,(now-last)/1000)*speed)
 last=now
 if(Math.floor(t)>second)state.seen[second]=true
 if(Math.floor(t/(2*duration))>old&&!state.done.includes(old)&&
   Array.from({length:2*duration},(_,i)=>state.seen[old*2*duration+i]).every(Boolean)){
  state.done.push(old)
  outline()
  persist()
 }
 display()
 if(t>=end){pause();toast('Lesson finished. Try the practice questions.')}
 else frame=requestAnimationFrame(tick)
}
function setLab(on){
 lab=on
 if(on)pause()
 el.labPanel.hidden=!lab
 el.lab.setAttribute('aria-pressed',String(lab))
 el.lab.innerHTML=icon(lab?'close':'sliders')+(lab?'Exit experiment':'Experiment')
 board()
}
function start(){
 if(lab)setLab(false)
 if(t>=end){t=0;display()}
 if(playing)return
 playing=true
 el.play.innerHTML=icon('pause')
 el.play.setAttribute('aria-label','Pause lesson')
 last=performance.now()
 speak()
 if(state.voice&&!voice())toast('No local voice detected. Text playback is active.')
 frame=requestAnimationFrame(tick)
}
function jump(value,resume=true){
 pause()
 if(lab)setLab(false)
 t=Math.max(0,Math.min(value,end))
 display()
 state.t=t
 persist()
 if(resume&&t<end)start()
}
el.lab.onclick=()=>setLab(!lab)
el.angle.oninput=board
el.play.onclick=()=>playing?pause():start()
el.back.onclick=()=>jump(t-10,playing)
el.next.onclick=()=>jump(t+10,playing)
el.repeat.onclick=()=>jump(cue*duration)
el.seek.oninput=()=>jump(+el.seek.value,playing)
el.speed.onclick=()=>{
 const rates=[.75,1,1.25,1.5,2]
 speed=rates[(rates.indexOf(speed)+1)%rates.length]
 el.speed.textContent=speed+'×'
 speak()
}
el.sound.onclick=()=>{
 if(!voice()){toast('No local voice available. Install an English or Hindi system voice.');return}
 state.voice=!state.voice
 soundIcon()
 speak()
 persist()
 toast(state.voice?'Voice on · '+voice().name:'Voice muted')
}
el.language.onclick=()=>{
 state.lang=1-state.lang
 cue=-1
 el.language.innerHTML=(state.lang?'English':'Hinglish')+icon('down')
 display()
 soundIcon()
 persist()
}
function focusMode(active){
 el.player.classList.toggle('focus',active)
 document.body.style.overflow=active?'hidden':''
 el.expand.innerHTML=icon(active?'close':'expand')
 el.expand.setAttribute('aria-label',active?'Exit focus mode':'Focus mode')
}
el.expand.onclick=()=>focusMode(!el.player.classList.contains('focus'))
document.addEventListener('keydown',e=>{
 if(el.panel.open||el.classroom.hidden||e.target.matches('input,textarea,button,a,[role=button]'))return
 if(e.key==='Escape')focusMode(false)
 if(e.code==='Space'){e.preventDefault();el.play.click()}
})
window.addEventListener('pagehide',()=>{if(playing)pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
function answer(n){
 const match=help[n]
 modal(match?match[0]:'Choose a related explanation', '<span class="progress">Offline tutor · Prepared answers</span><p id="asked"></p><p>'+(match?match[2]:'I could not match this doubt to a lesson explanation. Try a topic below. You can also save the question in My notes.')+'</p>'+(match?'<button class="primary" id="revisit">Replay this topic</button>':'')+'<div class="stack">'+help.map(([q],i)=>i===n?'':'<button class="textLink" data-topic="'+i+'">'+q+'</button>').join('')+'</div>')
 el.body.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>answer(+b.dataset.topic))
 if(match)$('#revisit').onclick=()=>{el.panel.close();jump(2*duration*match[3])}
}
el.ask.onsubmit=e=>{
 e.preventDefault()
 const q=el.doubt.value.trim()
 if(!q)return
 const n=[4,2,3,1,5,0].find(i=>help[i][1].test(q))
 answer(n)
 $('#asked').textContent=q
}
el.doubt.onfocus=pause
function saved(){
 el.save.setAttribute('aria-pressed',String(state.bookmark))
 el.save.title=state.bookmark?'Remove bookmark':'Bookmark lesson'
}
el.save.onclick=()=>{state.bookmark=!state.bookmark;saved();persist();toast(state.bookmark?'Lesson saved to Library':'Bookmark removed')}
el.notes.onclick=()=>{
 modal('My notes','<p>Projectile Motion · '+clock(t)+' · Saved in this browser</p><textarea aria-label="Lesson notes" placeholder="Write a takeaway or a doubt…" maxlength="12000"></textarea><button id="stamp" class="outline">Insert time</button><button class="primary" id="finish">Done</button>')
 const field=$('textarea')
 field.value=state.note
 field.oninput=()=>{state.note=field.value;persist()}
 $('#stamp').onclick=()=>{field.value+='\n['+clock(t)+'] ';field.oninput();field.focus()}
 $('#finish').onclick=()=>el.panel.close()
 field.focus()
}
el.course.onclick=()=>modal('Class 11 · JEE','<p>Physics · Kinematics is the first interactive unit. The Maths and Chemistry outlines are in the Library.</p><p>Classes 1–10 and 12, other boards and entrance exams are planned.</p><button class="primary" id="browse">Open library</button>')
el.course.addEventListener('click',()=>$('#browse').onclick=()=>{el.panel.close();location.hash='library'})
el.profile.onclick=()=>{
 modal('Guest profile','<p>Study locally for free. This pilot has no cloud account, API key or online AI. Progress and notes stay in this browser. Anyone using the same browser profile can read them.</p><p>Device narration · <span id="voiceName"></span>. Pronunciation varies by device. Only local voices are used.</p><button class="outline" id="download">Export my work</button><button id="clear" class="outline">Reset progress</button>')
 $('#voiceName').textContent=voice()?.name||'unavailable'
 $('#download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}))
  a.download='vidyora-progress.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 $('#clear').onclick=()=>{
   modal('Clear all local work?','<p>This deletes your notes, answers, bookmark and lesson progress from this browser.</p><button id="yes" class="primary">Delete my local work</button>')
   $('#yes').onclick=()=>{
    try{localStorage.removeItem(key)}catch{}
    location.reload()
   }
 }
}
const levels=['Easy','Medium','Hard']
let q=0
const answered=()=>Object.keys(state.answers).length
function practice(){
 const [question,choices,correct,hint,why,lesson,level]=bank[q]
 const selected=state.answers[q],solved=selected===correct
 const score=bank.filter((item,i)=>state.answers[i]===item[2]).length
 el.other.innerHTML=`<div class="practice"><a href="#classroom" class="textLink">← Classroom</a><h1>Projectile Motion practice</h1>
 <div class="card"><div class="between"><span class="progress">${levels[level]} · Question ${q+1} of ${bank.length}</span><span class="muted">${score} solved</span></div>
 <p>Use g = 10 m/s². Neglect drag and assume level ground unless specified.</p><h2>${question}</h2>
 <div class="stack">${choices.map((c,i)=>'<button data-pick="'+i+'" class="choice '+(selected===i?(solved?'correct':'wrong'):'')+'">'+String.fromCharCode(65+i)+' · '+c+'</button>').join('')}</div>
 <div class="stack" aria-live="polite"><div class="row"><button class="textLink" id="hint">Hint</button><button class="textLink" id="reveal">Show solution</button><button class="textLink right" id="review">Review lesson</button></div>
 <div id="feedback">${solved?'Correct. '+why:selected===undefined?'':'Try again. '+hint}</div>
 <div class="row"><button id="prevQ" class="outline" ${q===0?'hidden':''}>Previous</button><button id="nextQ" class="primary right">${q===bank.length-1?'Review progress':'Next question'}</button></div></div></div>
 <div class="row stack">${bank.map((a,i)=>'<button aria-label="Question '+(i+1)+'" data-q="'+i+'" class="outline '+(i===q?'primary':state.answers[i]===a[2]?'success':'')+'">'+(i+1)+'</button>').join('')}</div></div>`
 el.other.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
  if(solved)return
  state.answers[q]=+b.dataset.pick
  state.attempts[q]=(state.attempts[q]||0)+1
  persist()
  practice()
  $('[data-pick="'+b.dataset.pick+'"]').focus({preventScroll:true})
 })
 el.other.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{q=+b.dataset.q;practice()})
 $('#hint').onclick=()=>$('#feedback').textContent=hint
 $('#reveal').onclick=()=>$('#feedback').textContent=choices[correct]+'. '+why
 $('#review').onclick=()=>{location.hash='classroom';jump(2*duration*lesson,false)}
 $('#prevQ').onclick=()=>{q--;practice()}
 $('#nextQ').onclick=()=>{
  if(q<bank.length-1){q++;practice();return}
  const todo=bank.findIndex((a,i)=>state.answers[i]!==a[2])
  modal('Practice progress','<p>'+score+' solved · '+(answered()-score)+' to correct · '+(bank.length-answered())+' unattempted</p><button id="again" class="primary">'+(todo>=0?'Continue with question '+(todo+1):'Back to lesson')+'</button>')
  $('#again').onclick=()=>{el.panel.close();if(todo<0)location.hash='classroom';else{q=todo;practice()}}
 }
}
function planner(){
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
 const schedule=[['Units & errors','Sets & intervals'],['Mole ratios','Position & direction'],['Function graphs','Limiting reactant'],['Graph areas','Angles & components'],['Uniform acceleration','Atomic models'],['Mixed check','Error review'],[],['Vectors','Trig practice'],['Orbitals','Relative motion'],['Quadratic roots','Periodic trends'],['Projectile Motion','Slope preview'],['Circular motion','Periodic reasoning'],['Mixed check','Error review'],[]]
 el.other.innerHTML='<div class="lesson"><span class="progress">Class 11 · Two-week trial</span><h1>Study plan</h1><p>Two study blocks per day. Take a break in between. Saturday is for review and Sunday stays free. Only Projectile Motion has an interactive player so far. Use the other slots with your own study materials.</p><div class="stack">'+schedule.map((day,i)=>'<div class="card"><strong>Week '+(1+Math.floor(i/7))+' · '+days[i%7]+'</strong><div class="row">'+(day.length?day.map((item,j)=>'<label><input type="checkbox" data-plan="'+(2*i+j)+'" '+(state.plan[2*i+j]?'checked':'')+'> '+item+'</label>').join(''):'Rest day')+(i===10?'<a class="right" href="#classroom">Open class →</a>':'')+'</div></div>').join('')+'</div></div>'
 el.other.querySelectorAll('[data-plan]').forEach(b=>b.onchange=()=>{state.plan[b.dataset.plan]=b.checked;persist()})
}
function library(){
 el.other.innerHTML=`<div class="lesson"><span class="progress">Class 11 · JEE</span><h1>Library</h1><div class="stack">
 <div class="card"><span class="small">Physics · Kinematics ${state.bookmark?' · Bookmarked':''}</span><h2>Projectile Motion</h2><p>${state.done.length} of 6 parts complete · ${answered()} of 15 questions attempted</p><div class="row"><a href="#classroom">Open lesson →</a><a href="#practice">Practice →</a></div></div>
 <div class="card"><h2>Reading materials</h2><p>Original exercises and teaching notes in Markdown. Open or download the files for offline reading.</p>
 <div class="stack">${[['curriculum/MOTION-PRACTICE','Kinematics · 24 questions with hints'],['curriculum/KINEMATICS','Projectile Motion · 15 written questions'],['curriculum/CLASS-11','Physics, Chemistry and Maths · topic map'],['curriculum/ADVANCED-MAP','Advanced syllabus comparison'],['research/MOTION','Past paper walkthroughs'],['research/MATHS-CHEMISTRY','Maths and Chemistry · exam analysis']].map(([url,name])=>'<a class="outline" href="'+url+'.md" download>'+name+'</a>').join('')}</div></div></div></div>`
}
function route(){
 silence()
 const section=location.hash.slice(1)||'home'
 const pages={home:dashboard,practice,planner,library}
 const block=/^k([1-9]|1[0-2])$/.test(section)
 const active=block||Object.hasOwn(pages,section)
 const page=block?()=>topic(Number(section.slice(1))-1):pages[section]
 document.title=(block?topics[Number(section.slice(1))-1][0]:section==='home'?'Study dashboard':active?section:'Projectile Motion')+' · Vidyora'
 el.classroom.hidden=active
 el.other.hidden=!active
 focusMode(false)
 if(active){pause();page()}
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(block?'home':active?section:'classroom')))
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
el.language.innerHTML=(state.lang?'English':'Hinglish')+icon('down')
saved()
soundIcon()
display()
pause()
route()
