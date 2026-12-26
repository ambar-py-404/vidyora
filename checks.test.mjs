import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const rows = name => read('research/' + name + '.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','))
test('Six clips, two languages, fifteen self-checks',()=>{
 const [clips, bank, help] = runInNewContext(read('lessons.js')+'\n;[clips,bank,help]')
 assert.equal(clips.length,6)
 for(const [,pairs] of clips){
  assert.equal(pairs.length,2)
  for(const pair of pairs)assert.ok(pair.length===2 && pair.every(Boolean))
 }
 assert.equal(help.length,6)
 assert.equal(new Set(bank.map(b=>b[0])).size,15)
 const expected = ['10 m/s','Vertical velocity','13 m/s','1.5 s','16 m','16 m',
  '1 and 2 s','55°','15 m','40 m','Falling','1/2','60 m','24 m','Strictly between 0.3 and 0.6']
 assert.deepEqual(Array.from(bank,b=>b[1][b[2]]),expected)
 for(const [,options,correct,hint,why,clip] of bank)assert.ok(options[correct] && hint && why && clips[clip])
})
test('April tags match the 675-row index',()=>{
 const master=rows('main-index')
 const tags=[...rows('main-physics').map(r=>[...r.slice(0,2),'Physics',...r.slice(2,8)]),...rows('main-maths-chemistry').map(r=>r.slice(0,9))]
 assert.equal(tags.length,675)
 assert.equal(new Set(tags.map(row=>row[4])).size,675)
 assert.deepEqual(tags.map(r=>r.join()).sort(),master.map(r=>r.join()).sort())
})
test('January paired IDs, key exceptions and shift sizes',()=>{
 const jan=rows('january-key-index')
 assert.equal(jan.length,750)
 for(const i of [4,5])assert.equal(new Set(jan.map(r=>r[i])).size,750)
 for(let n=1;n<=10;n++)assert.equal(jan.filter(r=>+r[3]===n).length,75)
 assert.equal(jan.filter(r=>r[6]==='dropped').length,9)
 assert.equal(jan.filter(r=>r[6]==='alternatives').length,4)
})
test('No runtime external assets',()=>{
 const html=read('index.html')
 for(const [,file] of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
  assert.ok(!file.includes(':') && existsSync(new URL(file,import.meta.url)),file)
 }
 assert.ok(html.includes("connect-src 'self'"))
})
test('Hindi pronunciation and saved voice choice',()=>{
 const voices=['Ravi','Heera'].map(name=>({name,lang:'en-IN',voiceURI:name,localService:true}))
 const state={}
 const context={state,synth:{getVoices:()=>voices}}
 const [board,topics,choose,line]=runInNewContext(read('speech.js')+'\n;[hindiBoard,hindiTopics,voice,spokenLine]',context)
 assert.equal(board.length,12)
 assert.equal(topics.length,12)
 assert.equal(choose().name,'Heera')
 voices.push({name:'Hindi',lang:'hi-IN',voiceURI:'hi',localService:true})
 assert.equal(line(choose(),'test',board[0]),board[0])
 assert.equal(choose(true).name,'Heera')
 state.hindiVoice='Ravi'
 assert.equal(choose().name,'Ravi')
})
test('New Hindi voice is the default, and original narration remains selectable',()=>{
 const state={}
 const [path,studio]=runInNewContext(read('speech.js')+'\n;[audioPath,studio]',{state})
 assert.equal(path('c4'),'audio/teacher/c4.mp3')
 assert.equal(studio(false),true)
 assert.equal(studio(true),false)
 state.hindiTrack='original'
 assert.equal(path('c4'),'audio/c4.mp3')
 assert.equal(path('k1'),'audio/k1.mp3')
 assert.equal(path('b6',true),'audio/teacher/b6.mp3')
 assert.equal(path('b6'),'audio/b6.mp3', 'preview does not save a voice')
 state.narrator='device'
 assert.equal(studio(false),false)
})
test('Each new Hindi track has a script and a distinct recording',()=>{
 const lines=JSON.parse(read('narration/teacher.json'))
 assert.equal(Object.keys(lines).length,54)
 for(const [prefix,count] of [['c',30],['k',12],['b',12]]){
  for(let i=0;i<count;i++){
   const id=prefix+i
   assert.ok(lines[id]?.length>30,id)
   const voice=readFileSync(new URL('audio/teacher/'+id+'.mp3',import.meta.url))
   assert.ok(voice.length>9000 && voice.toString('ascii',0,3)==='ID3',id)
   assert.ok(!voice.equals(readFileSync(new URL('audio/'+id+'.mp3',import.meta.url))),id)
  }
 }
})
test('12 study blocks each have a check and two worked problems',()=>{
 const blocks=runInNewContext(read('topics.js')+'\n;topics')
 assert.equal(blocks.length,12)
 for(const block of blocks){
  assert.equal(block.length,13)
  assert.ok(block.every(Boolean))
  assert.notEqual(block[4],block[5])
 }
})

test('Six foundation lessons, 90 numeric answers, audio and hint coverage',()=>{
 const [batch,hints,walks]=runInNewContext(read('batch.js')+'\n'+read('study.js')+'\n;[courses,clues,walkthroughs]')
 assert.equal(batch.length,6)
 const questions=new Set()
 batch.forEach(({steps},i)=>{
  assert.equal(steps.length,5)
  steps.forEach((row,j)=>{
   assert.equal(row.length,14)
   assert.equal(walks[5*i+j].length,3)
   assert.ok(row.every(Boolean))
   for(let n=0;n<3;n++){
    questions.add(row[5+3*n])
    assert.ok(Number.isFinite(Number(row[6+3*n].replace('−','-'))))
    assert.ok(hints[5*i+j][n])
   }
  })
 })
 assert.equal(questions.size,90)
 for(const [prefix,count] of [['c',30],['b',12],['k',12]]){
  for(let n=0;n<count;n++){
   const track=readFileSync(new URL('audio/'+prefix+n+'.mp3',import.meta.url))
   assert.ok(track.length>9000 && track.toString('ascii',0,3)==='ID3', prefix+n)
  }
 }
})

import {ask} from './serve.mjs'
import {Readable} from 'node:stream'
test('Local tutor limits origin, port and payload, and returns only an answer',async()=>{
 let calls=0
 const origin='http://127.0.0.1:8041'
 async function run(from=origin,port='11434',question='Explain units'){
  const req=Readable.from([Buffer.from(JSON.stringify({context:'Physics',question}))])
  req.method='POST'
  req.headers={origin:from,'content-type':'application/json'}
  const res={setHeader(){},writeHead(code){this.code=code;return this},end(data){this.data=data}}
  const env={VIDYORA_MODEL:'demo',VIDYORA_PORT:port,VIDYORA_API_KEY:'test-only'}
  await ask(req,res,env,async(url,options)=>{
   calls++
   assert.equal(url,'http://127.0.0.1:11434/v1/chat/completions')
   assert.equal(options.redirect,'error')
   assert.equal(options.headers.Authorization,'Bearer test-only')
   assert.equal(JSON.parse(options.body).model,'demo')
   return Response.json({choices:[{message:{content:'1 m = 100 cm'}}],other:'unrelated'})
  })
  return res
 }
 assert.equal((await run('https://example.org')).code,403)
 assert.equal((await run(origin,'123')).code,503)
 assert.equal((await run(origin,'11434','x'.repeat(501))).code,400)
 const res=await run()
 assert.equal(calls,1)
 assert.equal(res.code,200)
 assert.deepEqual(JSON.parse(res.data),{answer:'1 m = 100 cm'})
})
