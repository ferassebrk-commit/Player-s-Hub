import {createServer} from 'node:http'
import {readdirSync,readFileSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const types = {'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'}
const files = new Map()
for (const entry of readdirSync(root,{recursive:true,withFileTypes:true})) {
  if (!entry.isFile() || !types[extname(entry.name)]) continue
  const file = resolve(entry.parentPath,entry.name)
  files.set('/'+file.slice(root.length).split(sep).join('/'),file)
}
const server = createServer((req,res)=>{
  const pathname = req.url.split('?')[0]
  const file = files.get(pathname) ?? (!extname(pathname) && files.get('/index.html'))
  if (!file) { res.writeHead(404).end(); return }
  res.setHeader('Content-Type',types[extname(file)])
  res.setHeader('Cache-Control','no-store')
  res.end(readFileSync(file))
})
const port = Number(process.argv[2] ?? 4180)
server.on('error',err=>{console.error(err.message); process.exitCode=1})
server.listen(port,'127.0.0.1',()=>console.log('Player’s Hub  http://127.0.0.1:'+port+'/soutenance'))
