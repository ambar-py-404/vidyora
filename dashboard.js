// The dashboard derives its recommendations from this browser's attempts.
function kinematics(){
 const solved=bank.filter((r,i)=>state.answers[i]===r[2]).length
 const done=topics.filter((_,i)=>state.checks[i]===true).length
 const retry=topics.findIndex((_,i)=>state.checks[i]===false)
 const next=retry>=0?retry:topics.findIndex((_,i)=>!state.checks[i])
 const target=next<0?'practice':'k'+(next+1)
 const missed=bank.findIndex((r,i)=>state.answers[i]!==undefined&&state.answers[i]!==r[2])
 el.other.innerHTML=`<div class="dash"><div class="trail">Class 11 · JEE &nbsp; / &nbsp; Physics</div>
 <div class="title"><h1>Kinematics</h1><a href="#planner" class="outline">Study plan ${icon('calendar')}</a></div>
 <div class="dash-grid"><section class="feature">
 <svg viewBox="0 0 320 240" aria-hidden="true"><g transform="rotate(-32,160,120)" stroke="#76e8e0" fill="none">
 ${[42,75,108].map(r=>'<ellipse cx="160" cy="120" rx="'+r*1.53+'" ry="'+r*.71+'" stroke-opacity=".6"/>').join('')}
 <circle cx="160" cy="120" r="27" fill="#ffc260" stroke="#ffe0a4"/><circle cx="275" cy="120" r="10" fill="#76e8e0"/><circle cx="18" cy="80" r="6" fill="white"/></g></svg>
 <small>${retry>=0?'REVISIT':next<0?'PRACTICE':'UP NEXT'} &nbsp; / &nbsp; KINEMATICS</small>
 <h2>${next<0?'Projectile practice':topics[next][0]}</h2>
 <a class="primary" href="#${target}">${retry>=0?'Review concept':next<0?'Open questions':done?'Continue learning':'Start learning'} ${icon('right')}</a></section>
 <section class="card"><h2>My progress</h2>${[['Concept checks',done,12],['Board sections',state.done.length,6],['Practice solved',solved,15]].map(([name,n,total])=>'<div class="between small">'+name+'<strong>'+n+' / '+total+'</strong></div><div class="track"><div style="width:'+100*n/total+'%"></div></div>').join('')}</section></div>
 <div class="row stack"><a class="outline" href="#projectile">${icon('board')} Projectile Motion · Interactive board</a>
 ${missed>=0?'<a class="outline" id="retry" href="#practice">Retry question '+(missed+1)+' →</a>':''}</div>
 <h2 class="stack">Kinematics · 12 study blocks</h2>
 <div class="topicList">${topics.map(([name],i)=>`<a href="#k${i+1}" class="card"><span class="numBox">${state.checks[i]===true?icon('check'):pad(i+1)}</span><span>${name}<small>${state.checks[i]===false?'Review needed':state.checks[i]?'Check passed':'Concept check'} · 2 problems</small></span>${icon('right')}</a>`).join('')}</div></div>`
 if(missed>=0)$('#retry').onclick=()=>{q=missed}
}
function topic(i){
 const [name,formula,explain,question,right,wrong,why,a,b,hint,sa,sb,repair]=topics[i]
 const ordered=i%3===0||i%5===1?[wrong,right]:[right,wrong]
 el.other.innerHTML=`<div class="lesson">
 <a href="#kinematics">← Kinematics</a><div class="title"><h1>${name}</h1><span class="small">K${i+1} / 12</span></div>
 <section class="card"><h2>${formula}</h2><p>${explain}</p>
 <button class="textLink" id="listen">${icon('volume')} Listen</button> · <button class="textLink" id="topicVoice">Change voice</button>
 ${i===8?' · <a href="#projectile">Open interactive board →</a>':''}
 <h2>${question}</h2><div class="row">${ordered.map((x,j)=>'<button class="choice" data-opt="'+j+'">'+x+'</button>').join('')}</div>
 <p id="result" aria-live="polite"></p></section>
 <h2>Try it yourself</h2><p>Use SI units, positive east and up, g = 10 m/s² downward, level ground and no drag unless stated otherwise.</p>
 <div class="stack">${[a,b].map((prompt,j)=>`<section class="card"><span class="progress">${j?'B · Apply':'A · Foundation'}</span><p>${prompt}</p><details><summary>Hint</summary><p>${hint}</p></details><details><summary>Worked solution</summary><p>${j?sb:sa}</p><p>${repair}</p></details></section>`).join('')}</div>
 <div class="row stack"><a href="#${i?'k'+i:'home'}">← Previous</a><a class="outline right" href="#${i===11?'practice':'k'+(i+2)}">${i===11?'Projectile practice':'Next topic'} →</a></div></div>`
 $('#topicVoice').onclick=()=>{$('#listen').textContent='Listen';chooseVoice(false,i)}
 $('#listen').onclick=()=>{
  if(studio(false)){
   const button=$('#listen')
   if(track&&!track.paused){silence();button.textContent='Listen';return}
   button.textContent='Stop'
   playClip('k'+i,1,0,()=>button.textContent='Listen')
   return
  }
  const v=voice(false)
  if(!v)return toast('Install a local Hindi or English voice to listen.')
  if(synth.speaking){silence();$('#listen').textContent='Listen';return}
  const speech=new SpeechSynthesisUtterance(spokenLine(v,explain,hindiTopics[i]))
  speech.rate=.94
  speech.voice=v
  speech.lang=v.lang
  const btn=$('#listen')
  btn.textContent='Stop'
  speech.onend=speech.onerror=()=>btn.textContent='Listen'
  synth.speak(speech)
 }
 function feedback(){
  const pass=state.checks[i]
  $('#result').textContent=pass===undefined?'':pass?'Correct. '+why:'Try again. '+repair
  el.other.querySelectorAll('[data-opt]').forEach(btn=>{
   btn.className='choice'+(pass===undefined?'':(ordered[btn.dataset.opt]===right)===pass?pass?' correct':' wrong':'')
   btn.onclick=()=>{state.checks[i]=ordered[btn.dataset.opt]===right;persist();feedback()}
  })
 }
 feedback()
}
