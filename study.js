const subjects=['Physics','Maths','Chemistry']
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const workshops=['Position, distance & speed','Graphs & acceleration','Vectors & projectiles','Circular & mixed motion']
const lessonLink=(i,j=state.batch?.[i]||0)=>'#lesson'+(i+1)+'-'+(j+1)
const score=i=>Array.from({length:15},(_,n)=>state.solved?.[i*15+n]===true).filter(Boolean).length
const totalScore=()=>courses.reduce((sum,_,i)=>sum+score(i),0)
const complete=i=>i<6?score(i)===15:[0,1,2].every(n=>state.checks[(i-6)*3+n]===true)
const classLink=i=>i<6?lessonLink(i):'#workshop'+(i-5)
const courseTitle=i=>courses[i]?.title||workshops[i-6]
const courseSubject=i=>courses[i]?.subject||'Physics'
function classroomCatalog(){
 el.other.innerHTML=`<div class="batch"><div class="between"><span class="trail">Class 11 / JEE / Week 1</span><a class="textLink" href="#api">Tutor settings</a></div>
 <h1>Classroom</h1>
 <div class="row"><button class="primary" data-subject="All">All classes</button>${subjects.map(s=>'<button class="outline" data-subject="'+s+'">'+s+'</button>').join('')}</div>
 <div class="daily" id="catalog"></div>
 <div class="row stack"><a class="outline" href="#projectile">Projectile lab</a><a class="outline" href="#questions">Practice</a></div></div>`
 function filter(subject){
  document.querySelectorAll('[data-subject]').forEach(btn=>{
   const selected=subject===btn.dataset.subject
   btn.className=selected?'primary':'outline'
   btn.setAttribute('aria-pressed',selected)
  })
  $('#catalog').innerHTML=Array.from({length:10},(_,i)=>i).filter(i=>subject==='All'||courseSubject(i)===subject).map(classCard).join('')
 }
 document.querySelectorAll('[data-subject]').forEach(btn=>btn.onclick=()=>filter(btn.dataset.subject))
 filter('All')
}
function batchRoutes(){
 const table={}
 courses.forEach((course,i)=>course.steps.forEach((_,j)=>table[lessonLink(i,j).slice(1)]=()=>lesson(i,j)))
 workshops.forEach((_,i)=>table['workshop'+(i+1)]=()=>workshop(i))
 subjects.forEach(subject=>table[subject.toLowerCase()]=()=>subjectPage(subject))
 return table
}
function classCard(i){
 const subject=courseSubject(i)
 return `<a href="${classLink(i)}" class="card slot ${subject}">
 <span class="numBox">${complete(i)?icon('check'):pad(i+1)}</span>
 <span><small>${subject} · ${i<6?'Foundation':'Workshop'} · 90 min</small>${courseTitle(i)}
 <small>${i<6?score(i)+' / 15 solved':[0,1,2].filter(n=>state.checks[(i-6)*3+n]).length+' / 3 checks passed'}</small></span>${icon('right')}</a>`
}
function dashboard(plan=false){
 const remaining=Array.from({length:10},(_,i)=>i).find(i=>!complete(i))
 const first=remaining??10
 const week=plan?0:Math.floor(first/2)
 const target=first===10?'#questions':classLink(first)
 el.other.innerHTML=`<div class="dash batch">
 <div class="between"><span class="trail">Class 11 &nbsp; / &nbsp; JEE &nbsp; / &nbsp; Week 1</span><a class="textLink" href="#api">${icon('spark')} Tutor settings</a></div>
 <h1>${plan?'Weekly timetable':'Foundation batch'}</h1>
 ${plan?'':`<div class="dash-grid"><section class="feature heroStudy">
 <svg viewBox="0 0 280 220" aria-hidden="true">
 <defs><pattern id="gridWeek" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#a3ddff" stroke-opacity=".21"/></pattern></defs>
 <rect width="280" height="220" fill="url(#gridWeek)"/>
 <g stroke="#d7ecff" fill="none"><path d="M24 180H255m-8-5 8 5-8 5M49 206V16l-5 8m5-8 5 8"/>
 <path stroke="#72ead8" stroke-width="3" d="M49 180Q143 -96 237 180"/><path d="M143 42V180M49 180l40-116" stroke-dasharray="4 5"/></g>
 <circle cx="143" cy="42" r="7" fill="#ffca7a"/><circle cx="49" cy="180" r="5" fill="#72ead8"/><circle cx="237" cy="180" r="5" fill="#72ead8"/>
 <text x="156" y="39" fill="white" font-style="italic">vᵧ = 0</text></svg>
 <small>${first===10?'SATURDAY · REVIEW':days[week].toUpperCase()+' · CLASS '+(first%2+1)}</small>
 <h2>${first===10?'Weekly revision':courseTitle(first)}</h2>
 <p>${first===10?'Check your answers':courseSubject(first)+' · 90 min guided study'}</p>
 <a class="primary" href="${target}">${first===10?'Review':state.batch?.[first]!=null?'Continue':'Start class'} ${icon('right')}</a>
 </section><section class="card"><h2>My progress</h2>
 ${[['Foundation questions',totalScore(),90],['Kinematics checks',topics.filter((_,i)=>state.checks[i]).length,12],['Projectile practice',bank.filter((b,i)=>state.answers[i]===b[2]).length,15]].map(([name,n,max])=>`<div class="between small">${name}<strong>${n} / ${max}</strong></div><div class="track"><div style="width:${100*n/max}%"></div></div>`).join('')}
 </section></div>
 <div class="subjects">${subjects.map((s,i)=>`<a class="card slot ${s}" href="#${s.toLowerCase()}"><span class="numBox">${['Δ','∑','⚗'][i]}</span>${s} ${icon('right')}</a>`).join('')}</div>`}
 <h2 class="stack">${plan?'Classes & revision':'This week'}</h2>
 <p class="muted">Two 90-minute study slots with a 15-minute break. Start at your own pace.</p>
 <div class="weekNav">${days.map((d,n)=>`<button aria-pressed="false" data-day="${n}">${d.slice(0,3)}</button>`).join('')}</div>
 <div id="agenda"></div>
 <div class="row stack"><a class="outline" href="#kinematics">${icon('books')} Kinematics</a><a class="outline" href="#projectile">${icon('board')} Projectile lab</a><a class="outline" href="#library">Syllabus & past papers ${icon('right')}</a></div></div>`
 function showDay(n){
  document.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.day)===n))
  $('#agenda').innerHTML=n<5?`<div class="daily"><div><p>4:00 – 5:30 PM</p>${classCard(n*2)}</div><div><p>5:45 – 7:15 PM</p>${classCard(n*2+1)}</div></div>`:
   n===5?'<section class="card"><h2>Saturday revision</h2><p>Revisit unfinished questions, then take the 15-question Projectile Motion set.</p><div class="row stack"><a class="primary" href="#questions">Review questions</a><a class="outline" href="#practice">Start set</a></div></section>':
   '<section class="card"><h2>Sunday off</h2><p>Rest day. Your work is saved on this device.</p></section>'
 }
 document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>showDay(+b.dataset.day))
 showDay(week)
}
function subjectPage(subject){
 const list=Array.from({length:10},(_,i)=>i).filter(i=>courseSubject(i)===subject)
 el.other.innerHTML=`<a href="#home">← Foundation batch</a><h1>${subject}</h1><div class="daily">${list.map(classCard).join('')}</div>
 ${subject==='Physics'?'<a class="outline stack" href="#projectile">Open interactive board</a>':''}
 <h2 class="stack">Topics</h2>${list.filter(i=>i<6).map(i=>`<section class="card stack"><h2>${courseTitle(i)}</h2>${courses[i].steps.map(([name],j)=>`<a class="chapter" href="${lessonLink(i,j)}">${pad(j+1)} &nbsp; ${name} ${icon('right')}</a>`).join('')}</section>`).join('')}`
}
function workshop(i){
 document.title=workshops[i]+' · Vidyora'
 el.other.innerHTML=`<a href="#planner">← Study plan</a><h1>${workshops[i]}</h1><div class="card"><h2>90-minute workshop</h2><p class="stack">For each topic, spend 5 minutes on the concept check, 10 on each problem and 5 correcting your work. Write out each step before opening the solution.</p>
 ${topics.slice(i*3,i*3+3).map(([name],j)=>`<a class="chapter" href="#k${3*i+j+1}">${state.checks[3*i+j]?'✓ ':''}${name} · 30 min ${icon('right')}</a>`).join('')}</div>
 <a class="outline stack" href="${i===3?'#questions':classLink(i+7)}">${i===3?'Revision':'Next workshop'} →</a>`
}
let openPractice=false
function questionBank(){
 el.other.innerHTML=`<a href="#home">← Foundation batch</a><h1>Practice</h1><p>${totalScore()} / 90 foundation questions solved</p>
 <div class="daily">${courses.map((c,i)=>`<section class="card"><span class="small">${c.subject}</span><h2>${c.title}</h2>${c.steps.map(([name],j)=>`<a class="chapter" href="${lessonLink(i,j)}" data-practice>${name}<span>${[0,1,2].filter(k=>state.solved?.[i*15+j*3+k]).length} / 3</span></a>`).join('')}</section>`).join('')}</div>
 <div class="row stack"><a class="outline" href="#kinematics">24 Kinematics problems</a><a class="primary" href="#practice">15 Projectile questions →</a></div>`
 document.querySelectorAll('[data-practice]').forEach(a=>a.onclick=()=>{openPractice=true})
}

const walkthroughs = [
 [
  "Choose one unit for all marks. A centimetre is a convenient step on this ruler.",
  "1.2 m = 120 cm. Divide 1750 mm by 10 to get 175 cm.",
  "25 cm < 120 cm < 175 cm. The last tick is still 25 cm short of 2 m."
 ],
 [
  "Split one edge into 10 lengths of 1 mm each.",
  "One face has 10 rows of 10 tiny squares. To fill the cube, stack 10 such layers.",
  "10 × 10 × 10 = 1000 mm³. A linear factor is used once for each independent direction."
 ],
 [
  "For the reverse conversion, replace 1 m by 0.001 km and 1 s by 1/3600 h.",
  "1 m/s = 0.001 × 3600 km/h = 3.6 km/h. In density, convert both mass and volume.",
  "1 g/cm³ = 0.001 kg / (0.01 m)³ = 1000 kg/m³. The small denominator makes the number bigger."
 ],
 [
  "Distance over time gives L T⁻¹. A change of speed per second gives L T⁻².",
  "Multiply by mass to get force M L T⁻². Multiply by distance again to get work M L² T⁻².",
  "In x = ut + at, ut is length but at is speed. The terms cannot be added. A second time factor would fix the units."
 ],
 [
  "Ten equal divisions per cm means each step is 0.1 cm or 1 mm.",
  "Take a 10 cm cube with a possible +0.1 cm edge change. Its volume starts at 1000 cm³. Estimate 3 × 1% = 3%.",
  "The upper volume is 10.1³ = 1030.301 cm³. The exact increase is 3.0301%. The estimate drops higher powers of the small change."
 ],
 [
  "Look for whole-number products equal to 18. Stop after 1 × 18, 2 × 9 and 3 × 6.",
  "List the members once each. D = {1, 2, 3, 6, 9, 18}.",
  "Rule form is {d ∈ ℤ ∣ d > 0 and 18/d is an integer}. Division by zero is undefined."
 ],
 [
  "Write R, G, B on three levels. Each level has two branches, include or skip.",
  "Red fixed leaves two independent binary choices. The four subsets are R, RG, RB and RGB in shorthand.",
  "Exactly two means omit exactly one colour. RG, RB and GB work, so the count is 3."
 ],
 [
  "Begin with the 8 students in both circles. Each belongs to both subject totals.",
  "Chess only = 23 − 8 = 15. Football only = 19 − 8 = 11. Neither = 40 − 15 − 8 − 11 = 6.",
  "Check chess gives 15 + 8 = 23, football gives 11 + 8 = 19 and all four regions total 40."
 ],
 [
  "Draw the first interval from −2 inclusive to 4 exclusive. Start the second just after 1 and include 6.",
  "The intervals overlap. The union runs continuously from −2 through 6, including both endpoints.",
  "0 and 1 belong only to the first interval. 5 belongs only to the second. All three belong to the union."
 ],
 [
  "Let AB, BC, CA have totals 4, 3, 2 respectively. Remove the centre from each, leaving pair-only counts 3, 2, 1.",
  "Only A = 12 − 3 − 1 − 1 = 7. Only B = 10 − 3 − 2 − 1 = 4. Only C = 9 − 2 − 1 − 1 = 5.",
  "Add the seven disjoint regions. 7 + 4 + 5 + 3 + 2 + 1 + 1 = 23. The centre appears once."
 ],
 [
  "CO₂ contains one carbon and two oxygen atoms. NH₃ contains one nitrogen and three hydrogen atoms.",
  "In Al₂(SO₄)₃ the repeated part is SO₄. Expand three groups into three sulfur and twelve oxygen atoms.",
  "Add the two aluminium atoms outside the group. Totals are 3, 4 and 17 atoms per molecule or formula unit respectively."
 ],
 [
  "Begin with n mol NH₃. Multiply by the Avogadro constant to obtain n Nₐ molecules.",
  "Each molecule contributes one N and three H. Multiply the molecule count by 4 for total atoms.",
  "For 2 mol NH₃ you get 2 Nₐ molecules, 2 Nₐ nitrogen atoms and 6 Nₐ hydrogen atoms."
 ],
 [
  "Use H = 1, O = 16 and C = 12. A subscript counts copies of an atom.",
  "H₂ is 2 × 1 = 2 g/mol. O₂ is 2 × 16 = 32 g/mol. Both gases have two atoms per molecule.",
  "CH₄ is 12 + 4 = 16 g/mol. C₂H₆ is 24 + 6 = 30 g/mol."
 ],
 [
  "Write m → n → N. Divide by molar mass M and then multiply by Nₐ.",
  "Using 36 g water gives 2 mol, then about 1.204 × 10²⁴ molecules. For the way back, divide by Nₐ and multiply by M.",
  "At the same molecule count, two moles of CO₂ weigh 88 g while two moles of O₂ weigh 64 g."
 ],
 [
  "Water has M = 18 g/mol, so 36 g gives 2 mol. Carbon dioxide has M = 44 g/mol, so 44 g gives 1 mol.",
  "The total mass is 80 g. The total amount is 3 mol. Use the amount column for mole fractions.",
  "Water contributes 2/3 and CO₂ contributes 1/3. They add to 1. The water mass fraction would instead be 36/80."
 ],
 [
  "Moving the origin to −6 means subtracting −6 from both coordinates.",
  "Tree becomes 0. Bench becomes 3 − (−6) = 9 m. With the bench as origin, tree becomes −6 − 3 = −9 m.",
  "The separation stays 9 m. An origin changes coordinates without moving either object."
 ],
 [
  "Write signed changes. The three legs are +9, −13 and +6 m.",
  "Distance adds magnitudes to get 28 m. Displacement adds signs to get +2 m.",
  "In reverse, each change flips sign. Distance remains 28 m and displacement becomes −2 m."
 ],
 [
  "Pick a 10 s journey from 0 to 6 m. Travel directly in the first case.",
  "In the second case go to 10 m and return to 6 m in the same total time. Distances are 6 m and 14 m.",
  "Each displacement is +6 m, so each average velocity is +0.6 m/s. Average speeds differ at 0.6 and 1.4 m/s."
 ],
 [
  "Both legs are length d. Elapsed time is d/a + d/b. Use positive speeds.",
  "Write the time as d(a+b)/(ab). Divide total distance 2d by this expression.",
  "Cancel d to get 2ab/(a+b). Set both speeds to 5 as a check. The result is 5."
 ],
 [
  "During the first 2 s the slope is (8−0)/2 = 4 m/s. Draw a horizontal velocity segment at 4.",
  "From 2 to 5 s position stays at 8 m, so velocity is zero. From 5 to 7 s it is (2−8)/2 = −3 m/s.",
  "Signed area gives 4 × 2 + 0 × 3 − 3 × 2 = 2 m displacement. At sharp corners the instantaneous slope is undefined."
 ],
 [
  "Use x as row and y as column. The grid has 9 ordered pairs.",
  "Equality selects (1,1), (2,2) and (3,3). Strict inequality selects (1,2), (1,3) and (2,3).",
  "There are three pairs in each region and none overlap. The other three satisfy x > y."
 ],
 [
  "Count outgoing arrows from each input. Initially each has exactly one.",
  "Inputs 1 and 2 share output 5. This is allowed because each input still has one answer.",
  "Adding 2 → 8 gives input 2 both 5 and 8. The new relation fails the function rule."
 ],
 [
  "The root requires 7 − x ≥ 0, so x ≤ 7. The denominator requires x ≠ 3.",
  "Combine these using intersection. The allowed intervals are (−∞,3) and (3,7].",
  "At 7 the numerator is zero and denominator is 4. This is allowed. At 3 division by zero is undefined."
 ],
 [
  "The plotted heights are 4,1,0,1,4. Look for the two entries with height 1.",
  "Read the x-values directly. The intersections are (0,1) and (2,1).",
  "Check algebraically. (x−1)² = 1 gives x−1 = ±1, so x = 0 or 2."
 ],
 [
  "At −2, add 3 then square. The intermediate number is 1 and the final answer is 1.",
  "Reverse the order. Square −2 to get 4, then add 3 to get 7.",
  "At zero the two chains give 0 → 3 → 9 and 0 → 0 → 3. Function order matters again."
 ],
 [
  "Initially, Al counts are 1 and 2, and O counts are 2 and 3.",
  "To reach 6 oxygen atoms on each side, take 3O₂ and 2Al₂O₃. The product now needs 4 Al.",
  "4Al + 3O₂ → 2Al₂O₃. Each side has 4 aluminium and 6 oxygen atoms."
 ],
 [
  "28 g nitrogen divided by 28 g/mol gives 1 mol N₂.",
  "The ratio 1 ∶ 3 ∶ 2 requires 3 mol H₂ and gives 2 mol NH₃. Hydrogen used weighs 6 g.",
  "Product mass is 2 × 17 = 34 g. Reactant mass consumed is 28 + 6 = 34 g."
 ],
 [
  "Hydrogen permits 6/2 = 3 batches. Each mole of oxygen permits one batch.",
  "For 1, 2, 3 and 4 mol O₂ the actual batch counts are 1, 2, 3 and 3. Multiply each by 2.",
  "Plot (1,2), (2,4), (3,6), (4,6). The graph levels off once all hydrogen has been consumed."
 ],
 [
  "Use column order N₂, H₂, NH₃. Starting row in mol is (4,6,0).",
  "For two batches the change is (−2,−6,+4). The final row is (2,0,4).",
  "Starting mass = 112 + 12 = 124 g. Final mass = 56 + 68 = 124 g. Unused nitrogen matters."
 ],
 [
  "For 60 g theoretical product, a quarter is 15 g. This is the step between consecutive rows.",
  "25%, 50%, 75% and 100% correspond to 15, 30, 45 and 60 g of pure product.",
  "Water adds mass to a wet sample. Dividing that mass by the dry theoretical mass can give an apparent yield above 100%."
 ]
]
const clues = [
 [
  "1 m = 100 cm.",
  "Find the difference in mm first.",
  "There are two ends to trim."
 ],
 [
  "Milli means one thousandth.",
  "Square the length conversion factor.",
  "Use cm for every dimension."
 ],
 [
  "Write one kilometre and one hour in SI units.",
  "Divide mass by volume.",
  "One cubic metre contains a million cubic centimetres."
 ],
 [
  "Velocity changes per second.",
  "Force has one length factor already.",
  "Match the powers of T first, then L."
 ],
 [
  "Compare the error to the measured length.",
  "Volume scales with the third power.",
  "Density is proportional to mass divided by radius cubed."
 ],
 [
  "Cross out repeats.",
  "List factor pairs, including 1 and 12.",
  "Include negative integers and zero."
 ],
 [
  "Each member has two choices.",
  "Exclude both the empty and the full set.",
  "How many members are still free to choose?"
 ],
 [
  "The overlap got counted twice.",
  "Find the union by removing neither.",
  "Remove the overlap from the union."
 ],
 [
  "Include the left endpoint only.",
  "Draw the common segment.",
  "Subtract 1 everywhere before dividing by 2."
 ],
 [
  "Remove members of A.",
  "Find the union first.",
  "For exactly one, subtract each pair twice and restore each triple three times."
 ],
 [
  "An unwritten subscript is 1.",
  "Count oxygen in just one molecule first.",
  "Apply the outside 3 to both S and O inside the parentheses."
 ],
 [
  "Helium is monatomic.",
  "How many atoms per molecule?",
  "Use 6.02 × 10²³ per mole, then count both hydrogen atoms."
 ],
 [
  "Use N = 14 and H = 1.",
  "Use Ca = 40, O = 16, H = 1.",
  "Use C = 12, H = 1, O = 16."
 ],
 [
  "Divide mass by 44.",
  "Each water molecule has two H atoms.",
  "Match moles, not mass. Use 18 and 32 g/mol."
 ],
 [
  "Divide carbon's mass by the total.",
  "Convert each sample into moles before adding.",
  "Find moles of each molecule, then count atoms."
 ],
 [
  "Subtract the coordinate of the new origin.",
  "Subtracting a negative changes its sign.",
  "Reverse the sign after shifting the origin."
 ],
 [
  "Subtract initial position from final.",
  "Add the absolute sizes of the two changes.",
  "The return leg has length x − 5."
 ],
 [
  "Divide displacement by elapsed time.",
  "Where do you finish?",
  "Include the wait in total time."
 ],
 [
  "Choose one second at each speed.",
  "Choose 8 metres for each leg.",
  "Choose 12 metres per leg and compute the remaining time."
 ],
 [
  "Read the slope, not the height.",
  "Subtract the initial position carefully.",
  "Set the position to zero."
 ],
 [
  "Each input pairs with every output.",
  "List possibilities for each first coordinate.",
  "Each ordered pair can be included or excluded."
 ],
 [
  "Keep the negative sign in brackets.",
  "Count each height once.",
  "Remove assignments with only one output."
 ],
 [
  "Set the denominator to zero.",
  "The root must be strictly positive.",
  "Find the closed interval first, then remove the forbidden denominator."
 ],
 [
  "On the vertical axis x is zero.",
  "Remember both signs of the square root.",
  "The two x values lie on opposite sides of 2."
 ],
 [
  "Apply g first.",
  "Apply f first.",
  "Exclude inputs for which the inner square is below 3."
 ],
 [
  "Multiply the subscript by the coefficient.",
  "Balance C and H first.",
  "Start with two ethane molecules to avoid fractions."
 ],
 [
  "Read the nitrogen to ammonia ratio.",
  "Convert 85 g into moles first.",
  "Use three moles of oxygen per two moles of chlorate."
 ],
 [
  "Compare hydrogen divided by two with oxygen.",
  "Compare nitrogen moles with a third of the hydrogen moles.",
  "Convert both gases to moles first."
 ],
 [
  "One oxygen uses two hydrogens.",
  "Compute hydrogen used before converting to grams.",
  "Calculate oxygen used from available hydrogen."
 ],
 [
  "Divide collected mass by predicted mass.",
  "Divide the collected mass by the decimal yield.",
  "Identify the limiting gas first."
 ]
]
let sessionTimer
function stopSession(){
 clearInterval(sessionTimer)
 document.querySelector('#other audio')?.pause()
}
function lesson(i,j){
 const {title,subject,steps}=courses[i]
 const [name,formula,explain,example,task,...problems]=steps[j]
 const index=i*5+j
 state.batch??={}
 state.batch[i]=j
 state.solved??={}
 state.scratch??={}
 state.elapsed??={}
 persist()
 document.title=name+' · Vidyora'
 el.other.innerHTML=`<div class="batch">
 <div class="between"><a href="#${subject.toLowerCase()}">← ${subject}</a><span class="small">${days[Math.floor(i/2)]} · Class ${i%2+1}</span></div>
 <h1>${title}</h1>
 <div class="studyGrid"><aside>
 <section class="card syllabus"><h2>Class outline</h2><p class="small">5 × 18 min guided study</p>
 ${steps.map(([label],k)=>`<a class="chapter" aria-label="${label}" aria-current="${k===j?'step':'false'}" href="${lessonLink(i,k)}"><b>${pad(k+1)}</b>${label}<span id="tick${k}"></span></a>`).join('')}
 <div class="between stack"><span id="timeLeft"></span><button class="textLink" id="timer">Start timer</button></div>
 <div class="track"><div id="timed"></div></div><p class="small">Study time · 90 min target</p>
 </section></aside>
 <div class="unit">
 <section class="unitBoard"><small>PART ${j+1} / 5 &nbsp; · &nbsp; CONCEPT &nbsp; 4 MIN</small>
 <h2>${name}</h2><div class="equation">${formula}</div>
 <p>${explain}</p>
 <div class="row stack"><audio aria-label="Hindi explanation" controls preload="metadata" src="${audioPath('c'+index)}"></audio><button id="replay">${icon('repeat')} Replay</button></div>
 <div class="between stack"><label>Voice <select id="teacherVoice" aria-label="Hindi voice"><option value="teacher">Hindi · Male</option><option value="original">Hindi · Female</option></select></label><select aria-label="Audio speed" id="audioSpeed"><option>0.8×</option><option selected>1×</option><option>1.25×</option><option>1.5×</option></select></div></section>
 <section class="card stack"><span class="small">Worked example · 4 min</span><p>${example}</p></section>
 <section class="card stack notebook"><label for="scratch"><strong>Notebook</strong> · 4 min</label><p>${task}</p><textarea rows="3" id="scratch" aria-label="Notebook" maxlength="4000" placeholder="Work it out here or on paper"></textarea><span class="small">Saved on this device</span>
 <div class="walk"><div class="between"><b>Check your work</b><button class="textLink" id="walkNext">Show first step</button></div><ol id="walkSteps" aria-live="polite"></ol></div></section>
 <div id="drills" class="between stack"><h2>Practice</h2><span class="small">6 min</span></div>
 ${[0,1,2].map(n=>`<section class="card stack exercise"><span class="small">${['Warm-up','Apply','Challenge'][n]}</span><p>${problems[n*3]}</p>
 <form class="row stack" data-ex="${n}"><input aria-label="Answer ${n+1}" placeholder="Number only" autocomplete="off" required maxlength="24"><button class="primary">Check</button><button class="textLink" type="button">Hint</button></form>
 <p class="feedback" aria-live="polite"></p>
 <details><summary>Solution</summary><p>${problems[n*3+2]} <b>Answer &nbsp; ${problems[n*3+1]}</b></p></details></section>`).join('')}
 ${askBox()}
 <div class="between stack"><a class="outline" href="${j?lessonLink(i,j-1):'#classroom'}">← ${j?'Previous':'Classes'}</a>
 <a class="primary" href="${j<4?lessonLink(i,j+1):classLink(i+1)}">${j<4?'Next topic':'Next class'} →</a></div>
 </div></div></div>`
 let shown=0
 $('#walkNext').onclick=()=>{
  if(shown===3){shown=0;$('#walkSteps').replaceChildren();$('#walkNext').textContent='Show first step';return}
  const item=document.createElement('li')
  item.textContent=walkthroughs[index][shown++]
  $('#walkSteps').append(item)
  $('#walkNext').textContent=shown===3?'Hide steps':'Next step'
 }
 if(openPractice){openPractice=false;requestAnimationFrame(()=>$('#drills')?.scrollIntoView())}
 const player=$('.unit audio')
 const speedPicker=$('#audioSpeed')
 const voicePicker=$('#teacherVoice')
 if(['0.8×','1×','1.25×','1.5×'].includes(state.audioSpeed))speedPicker.value=state.audioSpeed
 const applySpeed=()=>{player.defaultPlaybackRate=player.playbackRate=parseFloat(speedPicker.value)}
 applySpeed()
 player.onloadedmetadata=applySpeed
 $('#replay').onclick=()=>{player.currentTime=0;player.play().catch(()=>toast('Audio unavailable'))}
 if(voicePicker){
  voicePicker.value=teacherSelected()?'teacher':'original'
  voicePicker.onchange=()=>{
   state.narrator='studio'
   state.hindiTrack=voicePicker.value
   soundIcon()
   persist()
   player.pause()
   player.src=audioPath('c'+index)
   player.play().catch(()=>toast('Press play to hear the selected voice.'))
  }
 }
 speedPicker.onchange=()=>{applySpeed();state.audioSpeed=speedPicker.value;persist()}
 const notes=$('#scratch')
 notes.value=state.scratch[index]||''
 notes.oninput=()=>{state.scratch[index]=notes.value;persist()}
 function update(){
  for(let k=0;k<5;k++){
   const n=[0,1,2].filter(a=>state.solved[i*15+k*3+a]).length
   $('#tick'+k).textContent=n===3?'✓':n+'/3'
  }
 }
 update()
 document.querySelectorAll('[data-ex]').forEach(form=>{
  const n=Number(form.dataset.ex),id=index*3+n
  const input=form.querySelector('input'),feedback=form.nextElementSibling
  const hint=clues[index][n]
  if(state.solved[id])feedback.textContent='✓ Solved'
  form.querySelector('[type=button]').onclick=()=>feedback.textContent=hint
  form.onsubmit=e=>{
   e.preventDefault()
   const cleaned=input.value.trim().replace('−','-')
   const answer=Number(problems[n*3+1].replace('−','-'))
   if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)){feedback.textContent='Enter a number, using a decimal if needed.';return}
   const ok=Number(cleaned)===answer
   state.solved[id]=ok
   feedback.textContent=ok?'✓ Correct. '+problems[n*3+2]:'Try again. '+hint
   persist()
   update()
  }
 })
 let active=false
 const renderTime=()=>{
  const t=state.elapsed[i]||0
  $('#timeLeft').textContent=clock(t)
  $('#timed').style.width=Math.min(100,t/54)+'%'
  $('#timer').textContent=active?'Pause':t?'Resume':'Start timer'
 }
 renderTime()
 $('#timer').onclick=()=>{
  clearInterval(sessionTimer)
  active=!active
  if(active)sessionTimer=setInterval(()=>{
   state.elapsed[i]=(state.elapsed[i]||0)+1
   renderTime()
   if(state.elapsed[i]%5===0)persist()
  },1000)
  renderTime()
  persist()
 }
 setupAsk(subject+' / '+name+'\n'+formula+'\n'+explain+'\n'+example+'\n'+[0,3,6].map(n=>problems[n]).join('\n'))
}
const localTutor=()=>location.origin==='http://127.0.0.1:8041'
function askBox(){
 return localTutor()?`<section class="card stack"><h2>Ask a doubt</h2>
 <form id="chat"><textarea required maxlength="500" placeholder="Which step is confusing?" aria-label="Question"></textarea>
 <div class="row"><button class="primary">Ask tutor</button><a href="#api">Settings</a></div></form><p id="reply" aria-live="polite"></p></section>`:
 '<a class="textLink stack" href="#api">Set up a local tutor →</a>'
}
function setupAsk(context){
 const form=$('#chat')
 if(!form)return
 const reply=$('#reply'),submit=form.querySelector('button')
 form.onsubmit=async e=>{
  e.preventDefault()
  submit.disabled=true
  reply.textContent='Thinking…'
  try{
   const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({context,question:form.querySelector('textarea').value})})
   if(!r.ok)throw Error()
   reply.textContent=(await r.json()).answer
  }catch{reply.textContent='Tutor unavailable. Check the local model and Tutor settings.'}
  finally{submit.disabled=false}
 }
}
function apiPage(){
 el.other.innerHTML=`<a href="#classroom">← Classroom</a><h1>Tutor settings</h1>
 <section class="card unit"><h2>Use your own API</h2>
 <p>Classes, audio and practice are free. No key is required.</p>
 <p>${localTutor()?'This local copy can send a question and lesson text to your local model. Check its answers against the worked examples.':'Open-ended questions need the local version. This page never asks for a key.'}</p>
 <ol><li>Download the <a class="textLink" href="https://github.com/ambar-py-404/vidyora">source on GitHub</a> and extract it.</li>
 <li>Run a local chat model on port 11434 or 1234. Choose a model that runs on your computer.</li>
 <li>In PowerShell, inside the project folder, set your model name. Use Node.js 22 or later.</li></ol>
 <pre>$env:VIDYORA_MODEL = "your-model-name"
$env:VIDYORA_PORT = "11434"
node serve.mjs</pre>
 <p>Open <strong>http://127.0.0.1:8041</strong> and choose a foundation lesson. Ask a doubt appears below practice.</p>
 <p>If your local server needs authentication, set VIDYORA_API_KEY in the server environment. Keep it out of files, questions and notes. Only use a local model you trust.</p></section>
 ${askBox()}`
 setupAsk('Class 11 JEE foundation')
}
