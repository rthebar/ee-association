import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const root = path.resolve('dist')
const dataFile = path.resolve('admin-data.json')
const assetsDir = path.resolve('.dev-assets')
fs.mkdirSync(assetsDir, { recursive: true })
const port = Number(process.env.PORT) || 3000
const password = process.env.ADMIN_PASSWORD || 'cet-ee-admin'
const COOKIE = 'ee_admin'
const SESSION_SECONDS = 60 * 60 * 24 * 7
const encoder = new TextEncoder()

const types = {
 '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
 '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
 '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2'
}
const json = (res, body, status = 200, headers = {}) => {
 res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers })
 res.end(JSON.stringify(body))
}
const digest = value => crypto.createHash('sha256').update(value).digest('hex')
const equal = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b))
async function signSession(exp) {
 const key = await crypto.webcrypto.subtle.importKey('raw', encoder.encode('ee-session::' + password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
 const sig = await crypto.webcrypto.subtle.sign('HMAC', key, encoder.encode(String(exp)))
 return exp + '.' + Buffer.from(sig).toString('hex').slice(0, 32)
}
async function isAuthed(req) {
 const cookie = (req.headers.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith(COOKIE + '='))
 if (!cookie) return false
 const [exp, sig] = decodeURIComponent(cookie.slice(COOKIE.length + 1)).split('.')
 if (!exp || !sig || Number(exp) < Date.now()) return false
 return equal(sig, (await signSession(exp)).split('.')[1])
}
function readContent() {
 try { return JSON.parse(fs.readFileSync(dataFile, 'utf8')) } catch { return { data: null, published: false, updated_at: null } }
}
async function readBody(req) {
 const chunks = []
 for await (const chunk of req) chunks.push(chunk)
 return Buffer.concat(chunks)
}

http.createServer(async (req, res) => {
 const url = new URL(req.url, 'http://localhost')
 const pathname = decodeURIComponent(url.pathname)

 if (pathname.startsWith('/api/')) {
  if (pathname === '/api/session' && req.method === 'GET') return json(res, { authenticated: await isAuthed(req) })
  if (pathname === '/api/login' && req.method === 'POST') {
   const { password: given } = JSON.parse((await readBody(req)).toString() || '{}')
   if (!equal(digest(String(given || '')), digest(password))) return json(res, { error: 'Incorrect password' }, 401)
   const exp = Date.now() + SESSION_SECONDS * 1000
   return json(res, { ok: true }, 200, { 'Set-Cookie': `${COOKIE}=${await signSession(exp)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_SECONDS}` })
  }
  if (pathname === '/api/logout' && req.method === 'POST') {
   return json(res, { ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` })
  }
  if (!(await isAuthed(req))) return json(res, { error: 'Sign in required' }, 401)
  if (pathname === '/api/content' && req.method === 'GET') return json(res, readContent())
  if (pathname === '/api/content' && req.method === 'PUT') {
   const body = JSON.parse((await readBody(req)).toString())
   if (!body || !body.data) return json(res, { error: 'Invalid content' }, 400)
   const row = { data: body.data, published: !!body.published, updated_at: new Date().toISOString() }
   fs.writeFileSync(dataFile, JSON.stringify(row, null, 1))
   return json(res, { ok: true, ...row })
  }
  if (pathname === '/api/upload' && req.method === 'POST') {
   const boundary = (req.headers['content-type'] || '').split('boundary=')[1]
   if (!boundary) return json(res, { error: 'Expected multipart form data' }, 400)
   const parts = (await readBody(req)).toString('latin1').split('--' + boundary)
   const part = parts.find(p => p.includes('name="file"'))
   const start = part ? part.indexOf('\r\n\r\n') + 4 : -1
   const end = part ? part.lastIndexOf('\r\n') : -1
   if (start < 4 || end <= start) return json(res, { error: 'No image found' }, 400)
   const buffer = Buffer.from(part.slice(start, end), 'latin1')
   const nameMatch = part.match(/filename="([^"]+)"/)
   const safe = String(nameMatch?.[1] || 'poster').replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase()
   const key = crypto.randomUUID() + '-' + safe
   fs.writeFileSync(path.join(assetsDir, key), buffer)
   return json(res, { ok: true, url: '/assets/' + key })
  }
  return json(res, { error: 'Not found' }, 404)
 }

 if (pathname.startsWith('/assets/')) {
  const file = path.resolve(assetsDir, path.basename(pathname))
  if (!file.startsWith(assetsDir + path.sep) || !fs.existsSync(file)) {
   res.writeHead(404).end('Not found')
   return
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'public, max-age=31536000, immutable' })
  fs.createReadStream(file).pipe(res)
  return
 }

 let file = path.resolve(root, '.' + pathname)
 if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end('Forbidden'); return }
 if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
 if (!fs.existsSync(file)) { res.writeHead(404).end('Not found: ' + pathname); return }
 res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
 fs.createReadStream(file).pipe(res)
}).listen(port, () => console.log(`EE Association · CET running at http://localhost:${port} (${process.env.ADMIN_PASSWORD ? 'custom' : 'default'} admin password)`))
