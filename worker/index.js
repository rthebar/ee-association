// Cloudflare Worker backend for EE Association · CET.
// Serves the static site from dist/ plus /api/* (password-protected content)
// and /assets/* (uploaded posters stored in KV). No secrets in the repo.

const COOKIE = 'ee_admin'
const SESSION_SECONDS = 60 * 60 * 24 * 7
const encoder = new TextEncoder()

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
 status,
 headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
})

async function digest(value) {
 const bytes = await crypto.subtle.digest('SHA-256', encoder.encode(value))
 return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('')
}
function equal(a, b) {
 if (a.length !== b.length) return false
 let diff = 0
 for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
 return diff === 0
}
async function signSession(env, exp) {
 const key = await crypto.subtle.importKey('raw', encoder.encode('ee-session::' + env.ADMIN_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
 const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(String(exp)))
 return exp + '.' + [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}
async function isAuthed(request, env) {
 if (!env.ADMIN_PASSWORD) return false
 const cookie = (request.headers.get('Cookie') || '').split(';').map(c => c.trim()).find(c => c.startsWith(COOKIE + '='))
 if (!cookie) return false
 const token = decodeURIComponent(cookie.slice(COOKIE.length + 1))
 const [exp, sig] = token.split('.')
 if (!exp || !sig || Number(exp) < Date.now()) return false
 return equal(sig, (await signSession(env, exp)).split('.')[1])
}
async function sessionCookie(request, env, exp) {
 const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
 return `${COOKIE}=${await signSession(env, exp)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_SECONDS}${secure}`
}

async function handleApi(request, env, path) {
 if (!env.CONTENT || !env.ADMIN_PASSWORD) return json({ error: 'Backend is not configured' }, 503)

 // Public read of published content only (drafts stay private).
 if (path === '/api/content' && request.method === 'GET') {
  const raw = await env.CONTENT.get('site_content')
  const row = raw ? JSON.parse(raw) : null
  return json(row && row.published ? row : { data: null, published: false, updated_at: row?.updated_at || null })
 }
 if (path === '/api/session' && request.method === 'GET') {
  return json({ authenticated: await isAuthed(request, env) })
 }
 if (path === '/api/login' && request.method === 'POST') {
  const { password } = await request.json().catch(() => ({}))
  const [given, expected] = await Promise.all([digest(String(password || '')), digest(env.ADMIN_PASSWORD)])
  if (!equal(given, expected)) return json({ error: 'Incorrect password' }, 401)
  const exp = Date.now() + SESSION_SECONDS * 1000
  return json({ ok: true }, 200, { 'Set-Cookie': await sessionCookie(request, env, exp) })
 }
 if (path === '/api/logout' && request.method === 'POST') {
  return json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` })
 }
 if (!(await isAuthed(request, env))) return json({ error: 'Sign in required' }, 401)

 if (path === '/api/content' && request.method === 'PUT') {
  const body = await request.json()
  if (!body || typeof body.data !== 'object' || !body.data) return json({ error: 'Invalid content' }, 400)
  const row = { data: body.data, published: !!body.published, updated_at: new Date().toISOString() }
  await env.CONTENT.put('site_content', JSON.stringify(row))
  return json({ ok: true, ...row })
 }
 if (path === '/api/upload' && request.method === 'POST') {
  const form = await request.formData()
  const file = form.get('file')
  if (!file || typeof file === 'string' || file.size > 20 * 1024 * 1024) return json({ error: 'Choose an image under 20 MB' }, 400)
  const safe = String(file.name || 'poster').replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase()
  const key = 'assets/' + crypto.randomUUID() + '-' + safe
  const type = file.type || 'application/octet-stream'
  if (!type.startsWith('image/')) return json({ error: 'Only image uploads are allowed' }, 400)
  await env.CONTENT.put(key, await file.arrayBuffer(), { metadata: { contentType: type } })
  return json({ ok: true, url: '/' + key })
 }
 return json({ error: 'Not found' }, 404)
}

async function handleAsset(request, env, path) {
 const key = path.slice(1)
 const object = await env.CONTENT.getWithMetadata(key, { type: 'arrayBuffer' })
 if (!object || !object.value) return new Response('Not found', { status: 404 })
 return new Response(object.value, {
  headers: {
   'Content-Type': (object.metadata && object.metadata.contentType) || 'application/octet-stream',
   'Cache-Control': 'public, max-age=31536000, immutable'
  }
 })
}

export default {
 async fetch(request, env) {
  const path = new URL(request.url).pathname
  if (path.startsWith('/api/')) return handleApi(request, env, path)
  if (path.startsWith('/assets/')) return handleAsset(request, env, path)
  if (env.ASSETS) return env.ASSETS.fetch(request)
  return new Response('Not found', { status: 404 })
 }
}
