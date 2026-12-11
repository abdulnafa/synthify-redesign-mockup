import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import {
  allServices, companyContent, contactInfo, headerCta, insights, jobs,
  legacyServices, legacyTeamMembers, navigation, offices, sectors,
  serviceAliases, serviceDetails, services, teamMembers, upcomingInsights, whySynthify,
} from '../src/data/siteData.js'

const root = resolve(import.meta.dirname, '..')
const digest = (value) => createHash('sha256').update(value).digest('hex')
const plain = (value) => value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").trim()
const sourcePath = process.argv[2]
const manifest = JSON.parse(await readFile(resolve(root, 'public/assets/reference/manifest.json'), 'utf8'))
let assertions = 0
function check(condition, message) { assert.ok(condition, message); assertions += 1 }
function same(actual, expected, message) { assert.deepEqual(actual, expected, message); assertions += 1 }

same(services.map(({ slug }) => slug), ['recruitment', 'executive-search', 'hr-advisory', 'training', 'nationalization', 'hr-outsourcing-bpo'], 'Six canonical services')
same(legacyServices.map(({ slug }) => slug), ['bulk-recruitment', 'payroll-solutions'], 'Legacy service pages remain available')
same(allServices.length, 8, 'Six core and two legacy services')
same(new Set(allServices.map(({ slug }) => slug)).size, 8, 'Service routes are unique')
same(serviceAliases, {
  'employee-training-developments': 'training',
  'hr-consulting-od-solutions': 'hr-advisory',
  'recruitment-executive-search': 'executive-search',
}, 'Legacy service aliases remain valid')

same(sectors.length, 17, 'Seventeen industry details')
same(new Set(sectors.map(({ slug }) => slug)).size, 17, 'Industry routes are unique')
same(sectors.filter(({ dedicatedRecruiter }) => dedicatedRecruiter).length, 7, 'Seven source industry recruiter badges, not an invented eight-sector claim')
const industrySlugs = new Set(sectors.map(({ slug }) => slug))
const routes = new Set([
  '/', '/about', '/team', '/services', '/sectors', '/jobs', '/careers', '/insights', '/contact', '/faq', '/privacy', '/terms',
  '/emiratization', '/saudization', ...allServices.map(({ slug }) => `/services/${slug}`),
  ...sectors.map(({ slug }) => `/industries/${slug}`),
])
for (const service of allServices) {
  const detail = serviceDetails[service.slug]
  check(detail, `Details for ${service.slug}`)
  for (const key of ['title', 'lede', 'overview', 'deliverables', 'benefits', 'process', 'idealFor']) {
    check(detail[key]?.length > 0, `${service.slug}.${key} is present`)
  }
  for (const slug of detail.relatedIndustries || []) check(industrySlugs.has(slug), `${service.slug} related industry ${slug}`)
  for (const capability of detail.capabilities || []) {
    check(capability.title && capability.description, `${service.slug} capability content`)
    if (capability.to) check(routes.has(capability.to), `${service.slug} capability link ${capability.to}`)
  }
}
for (const item of navigation.flatMap((item) => [item, ...(item.children || [])])) check(routes.has(item.to), `Navigation ${item.to}`)
same(headerCta.label, 'Book a consultation', 'Approved header CTA preserved')
same(navigation.map(({ label }) => label), ['About', 'Services', 'Industries', 'Jobs', 'Insights', 'Contact'], 'Approved top-level navigation preserved')

same(teamMembers.length, 10, 'Ten reference team members')
same(legacyTeamMembers.map(({ name }) => name), ['Sawarnadip Banerjee', 'Warda Bilal'], 'Previously published colleagues preserved')
same(teamMembers.filter(({ founding }) => founding).map(({ name }) => name), ['Shahbaz Ahmed', 'Umar Farooqui'], 'Founding team mapping')
same(teamMembers.filter(({ featured }) => featured).map(({ name }) => name), ['Umar Farooqui', 'Ayesha Parveen', 'Hamza Ali', 'Syeda Yasmeen Fatima'], 'Four featured names mapped to their supplied portraits')
same(teamMembers.filter(({ rolePending }) => rolePending).map(({ name }) => name), ['Hamza Ali', 'Syeda Yasmeen Fatima'], 'Unconfirmed roles explicit')
for (const member of teamMembers.filter(({ rolePending }) => rolePending)) same(member.title, null, `${member.name}: no invented title`)
same(teamMembers.filter(({ image }) => !image).length, 5, 'Five absent portraits remain null')
check(teamMembers.find(({ name }) => name === 'Shahbaz Ahmed').image.endsWith('shahbaz-ahmed.jpg'), 'Existing approved founder portrait retained')
same(offices.length, 3, 'Three office entries')
same(offices.find(({ country }) => country === 'KSA').status, 'Coming soon', 'KSA office status is not presented as open')
same(contactInfo.email, 'umar@synthify.ae', 'Reference enquiry email')
same(contactInfo.phoneHref, 'tel:+971502758627', 'Reference enquiry telephone')
same(contactInfo.address, 'Al Karama, Dubai, UAE', 'Reference Dubai address')
same(upcomingInsights.length, 3, 'Three upcoming insight topics')
same(insights.length, 1, 'Existing published article preserved')
same(jobs.length, 4, 'Existing job records preserved')
same(companyContent.values.length, 5, 'Five source company values')
same(whySynthify.length, 6, 'Six source differentiators')

const localImages = new Set([
  ...allServices.map(({ image }) => image),
  ...sectors.flatMap(({ image, heroImage, detailImage }) => [image, heroImage, detailImage]),
  ...[...teamMembers, ...legacyTeamMembers].map(({ image }) => image),
].filter(Boolean))
for (const image of localImages) {
  check(image.startsWith('./assets/'), `Local image path: ${image}`)
  check((await readFile(resolve(root, 'public', image))).length > 0, `Image exists: ${image}`)
}
same(manifest.assets.length, 53, 'Fifty-three selected embedded assets')
for (const asset of manifest.assets) {
  const bytes = await readFile(resolve(root, 'public/assets/reference', asset.file))
  same(bytes.length, asset.bytes, `Asset size unchanged: ${asset.file}`)
  same(digest(bytes), asset.sha256, `Asset hash unchanged: ${asset.file}`)
}

if (sourcePath) {
  const html = await readFile(sourcePath, 'utf8')
  same(digest(html), manifest.sourceSha256, 'Reference matches extraction source')
  const views = new Map(html.split(/(?=<section class="view" id="v-)/g)
    .map((view) => [view.match(/^<section class="view" id="v-([^"]+)"/)?.[1], view]))
  for (const industry of sectors) {
    const view = views.get(`ind-${industry.slug}`)
    check(view, `Source industry view ${industry.slug}`)
    same(industry.label, plain(view.match(/<h1>(.*?)<\/h1>/)[1]), `${industry.slug}: source heading`)
    same(industry.description, plain(view.match(/<h1>.*?<\/h1><p>(.*?)<\/p>/)[1]), `${industry.slug}: source description`)
    const list = view.match(/<ul class="checks">([\s\S]*?)<\/ul>/)[1]
    same(industry.roles, [...list.matchAll(/<li>(.*?)<\/li>/g)].map((match) => plain(match[1])), `${industry.slug}: source roles`)
    same(industry.dedicatedRecruiter, view.includes('<b>Dedicated recruiter</b>'), `${industry.slug}: source recruiter status`)
  }
  const serviceSourceSlugs = { 'hr-outsourcing-bpo': 'bpo' }
  for (const service of services) {
    const view = views.get(`svc-${serviceSourceSlugs[service.slug] || service.slug}`)
    const detail = serviceDetails[service.slug]
    same(detail.title, plain(view.match(/<h1>(.*?)<\/h1>/)[1]), `${service.slug}: source title`)
    same(detail.lede, plain(view.match(/<h1>.*?<\/h1><p>(.*?)<\/p>/)[1]), `${service.slug}: source introduction`)
    for (const item of [...detail.deliverables, ...detail.benefits]) check(plain(view).includes(item), `${service.slug}: source-supported ${item}`)
  }
  for (const member of teamMembers.filter(({ featured }) => featured)) {
    const sourceTag = [...views.get('about').matchAll(/<img\b[^>]*>/g)].map((match) => match[0]).find((tag) => tag.includes(`alt="${member.name}"`))
    const payload = sourceTag.match(/src="data:image\/jpeg;base64,([^"]+)"/)[1]
    const local = await readFile(resolve(root, 'public', member.image))
    same(digest(local), digest(Buffer.from(payload, 'base64')), `${member.name}: portrait matches the named source image`)
  }
}
console.log(`PASS: ${assertions} data/asset assertions; 6 core services, 2 legacy services, 17 industries, 10 + 2 colleagues, 53 source assets${sourcePath ? '; source copy and portrait mappings verified' : ''}.`)
