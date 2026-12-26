import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.html':'text/html','.md':'text/plain','.csv':'text/csv'}
createServer(async(req,res)=>{
 const path=req.url.split('?')[0]
 const file=path==='/'?'/index.html':path
 const mime=types[extname(file)]
 if(!/^\/(?:[a-zA-Z-]+\/)?[a-zA-Z0-9-]+\.[a-z]+$/.test(file)||!mime){res.writeHead(404).end();return}
 try{
  const data=await readFile(new URL('.'+file,import.meta.url))
  res.writeHead(200,{'Content-Type':mime+'; charset=utf-8','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Cache-Control':'no-store'}).end(data)
 }catch{res.writeHead(404).end()}
}).listen(8041,'127.0.0.1',()=>console.log('Vidyora on http://127.0.0.1:8041/'))
