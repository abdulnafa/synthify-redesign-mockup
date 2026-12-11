// Mechanical extraction only: this never evaluates scripts from the supplied HTML.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const source = process.argv[2]
const output = resolve(process.argv[3] || 'public/assets/reference')
if (!source) throw new Error('Usage: node testing/extract-reference-assets.mjs <reference.html> [output-directory]')
const html = await readFile(source, 'utf8')
const manifest = []
await mkdir(output, { recursive: true })
const digest = (value) => createHash('sha256').update(value).digest('hex')
async function extract(name, data, origin) {
  const match = data?.match(/^data:image\/(jpeg|webp|png);base64,([A-Za-z0-9+/=]+)$/)
  if (!match) throw new Error(`Unsupported image payload: ${origin}`)
  const extension = match[1] === 'jpeg' ? 'jpg' : match[1]
  const file = `${name}.${extension}`
  const bytes = Buffer.from(match[2], 'base64')
  const target = join(output, file)
  let existing
  try { existing = await readFile(target) } catch (error) { if (error.code !== 'ENOENT') throw error }
  if (existing && digest(existing) !== digest(bytes)) throw new Error(`Refusing to overwrite different existing asset: ${file}`)
  if (!existing) await writeFile(target, bytes)
  manifest.push({ file, origin, bytes: bytes.length, sha256: digest(bytes) })
}

for (const match of html.matchAll(/--([ch])-([\w-]+):url\((data:image[^)]+)\)/g)) {
  await extract(`industry-${match[2]}-${match[1] === 'c' ? 'card' : 'hero'}`, match[3], `CSS --${match[1]}-${match[2]}`)
}
const portraits = {
  'Umar Farooqui': 'umar-farooqui',
  'Ayesha Parveen': 'ayesha-parveen',
  'Hamza Ali': 'hamza-ali',
  'Syeda Yasmeen Fatima': 'syeda-yasmeen-fatima',
}
for (const match of html.matchAll(/<img\b[^>]*>/g)) {
  const tag = match[0]
  const name = tag.match(/alt="([^"]+)"/)?.[1]
  const data = tag.match(/src="(data:image[^"]+)"/)?.[1]
  if (portraits[name] && data) await extract(`team-${portraits[name]}`, data, `About portrait: ${name}`)
}
for (const view of html.split(/(?=<section class="view" id="v-)/g)) {
  const slug = view.match(/^<section class="view" id="v-ind-([^"]+)"/)?.[1]
  const data = view.match(/<img class="side" src="(data:image[^"]+)"/)?.[1]
  if (slug && data) await extract(`industry-${slug}-detail`, data, `Industry detail: ${slug}`)
}
if (manifest.length !== 53) throw new Error(`Expected 53 selected source assets; found ${manifest.length}`)
await writeFile(join(output, 'manifest.json'), JSON.stringify({ source: 'synthify-website (1).html', sourceSha256: digest(html), assets: manifest }, null, 2) + '\n')
console.log(`Extracted ${manifest.length} unchanged source assets to ${output}`)
