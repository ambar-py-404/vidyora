import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import {pathToFileURL} from 'node:url'
const types={'.mp3':'audio/mpeg','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.html':'text/html','.md':'text/plain','.csv':'text/csv'}
const origin='http://127.0.0.1:8041'
export async function ask(req,res,config=process.env,request=fetch){
 res.setHeader('Cache-Control','no-store')
 if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return res.writeHead(403).end()
 const {VIDYORA_MODEL:model,VIDYORA_PORT:port='11434',VIDYORA_API_KEY:key}=config
 if(!model||!['11434','1234'].includes(port))return res.writeHead(503).end()
 try{
  let size=0
  const chunks=[]
  for await(const part of req){
   size+=part.length
   if(size>12000)return res.writeHead(413).end()
   chunks.push(part)
  }
  const {question,context}=JSON.parse(Buffer.concat(chunks).toString())
  if(typeof question!=='string'||!question.trim()||question.length>500||typeof context!=='string'||context.length>2500)return res.writeHead(400).end()
  const headers={'Content-Type':'application/json'}
  if(key)headers.Authorization='Bearer '+key
  const result=await request('http://127.0.0.1:'+port+'/v1/chat/completions',{
   method:'POST',headers,redirect:'error',signal:AbortSignal.timeout(60000),
   body:JSON.stringify({model,stream:false,max_tokens:500,messages:[
    {role:'system',content:'Teach Class 11 Maths, Physics or Chemistry in everyday Roman Hinglish. Use English technical terms. Explain from basics with one short example. Check units. Ask a quick follow-up. Stay on the lesson.'},
    {role:'user',content:'Lesson material\n'+context+'\nStudent question\n'+question}
   ]})
  })
  if(!result.ok)throw Error()
  const answer=(await result.json()).choices?.[0]?.message?.content
  if(typeof answer!=='string'||!answer.trim())throw Error()
  res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({answer:answer.slice(0,6000)}))
 }catch{res.writeHead(502).end()}
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)createServer(async(req,res)=>{
 if(req.headers.host!=='127.0.0.1:8041')return res.writeHead(403).end()
 if(req.url==='/api/ask')return ask(req,res)
 if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end()
 const path=req.url.split('?')[0]
 const file=path==='/'?'/index.html':path
 const mime=types[extname(file)]
 if(!mime||!/^\/(?:[a-zA-Z-]+\/|audio\/teacher\/)?[a-zA-Z0-9-]+\.[a-z0-9]+$/.test(file)){res.writeHead(404).end();return}
 try{
  const data=await readFile(new URL('.'+file,import.meta.url))
  res.writeHead(200,{'Content-Type':mime==='audio/mpeg'?mime:mime+'; charset=utf-8','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Cache-Control':'no-store'}).end(data)
 }catch{res.writeHead(404).end()}
}).listen(8041,'127.0.0.1',()=>console.log('Vidyora on http://127.0.0.1:8041/'))
