import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const content = require('./dist/data.js')
const root = path.resolve('dist')

const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const nav = `
<header><div class="wrap row"><a class="brand" href="/"><i class="bolt"></i> EE ASSOCIATION</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu ☰</button><nav id="nav"><a href="/">Home</a><a href="/events/">Events</a><a href="/technical/">Technical</a><a href="/cultural/">Cultural</a><a href="/placements/">Placements</a><a href="/academics/">Academics</a><a href="/manifesto/" class="on" aria-current="page">Manifesto</a><a href="/about/">About</a></nav></div></header>`
const footer = `<footer></footer><script src="/footer.js?v=20261231-1"></script>`

let written = 0
for (const item of content.manifesto) {
 const dir = path.join(root, 'manifesto', item.slug)
 fs.mkdirSync(dir, { recursive: true })
 const html = `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(item.title)} | Manifesto | EE Association · CET</title><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261231-1"><link rel="stylesheet" href="/style.css?v=20261231-1"></head><body>${nav}<main><div class="wrap page" id="detail"></div></main><script src="/association.js?v=20261231-1"></script>${footer}<script src="/data.js?v=20261231-1"></script><script src="/supabase-config.js?v=20261231-1"></script><script src="/lib/supabase-client.js?v=20261231-1"></script><script src="/cms.js?v=20261231-1"></script><script src="/site.js?v=20261231-1"></script><script src="/manifesto-detail.js?v=20261231-1" data-slug="${esc(item.slug)}"></script></body></html>\n`
 const file = path.join(dir, 'index.html')
 if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) {
  fs.writeFileSync(file, html)
  written++
 }
}

// Verify the built site is self-contained and has no broken internal links.
function walk(dir) {
 return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(dir, entry.name)
  return entry.isDirectory() ? walk(full) : [full]
 })
}
const files = walk(root)
const external = []
const broken = []
for (const file of files) {
 const text = fs.readFileSync(file, 'utf8')
 if (/workers\.dev/i.test(text)) external.push(path.relative(root, file))
 if (!file.endsWith('.html')) continue
 for (const match of text.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) {
  const target = path.join(root, match[1])
  const candidate = fs.existsSync(target) ? target : path.join(target, 'index.html')
  if (!fs.existsSync(candidate)) broken.push(`${path.relative(root, file)} -> ${match[1]}`)
 }
}
if (external.length) throw new Error('External redirects still present in: ' + external.join(', '))
if (broken.length) throw new Error('Broken internal links:\n' + broken.join('\n'))
console.log(`Build OK: ${content.manifesto.length} manifesto pages (${written} written), ${files.length} files, 0 external redirects, 0 broken links.`)
