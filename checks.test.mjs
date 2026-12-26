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
 assert.ok(html.includes("connect-src 'none'"))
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
test('12 study blocks each have a check and two worked problems',()=>{
 const blocks=runInNewContext(read('topics.js')+'\n;topics')
 assert.equal(blocks.length,12)
 for(const block of blocks){
  assert.equal(block.length,13)
  assert.ok(block.every(Boolean))
  assert.notEqual(block[4],block[5])
 }
})
