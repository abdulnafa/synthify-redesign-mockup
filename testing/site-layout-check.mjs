import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { allServices, sectors, jobs, insights } from '../src/data/siteData.js'
import { openBrowser, delay } from './browser-session.mjs'

const baseUrl = process.argv[2] || 'http://127.0.0.1:5173/'
const outputDir = resolve(process.argv[3] || 'testing/layout-evidence')
const mode = process.argv[4] || 'all'
const routes = ['/', '/about', '/team', '/services', ...allServices.map(({ slug }) => `/services/${slug}`),
  '/sectors', '/industries', ...sectors.map(({ slug }) => `/industries/${slug}`), '/emiratization', '/saudization', '/jobs', ...jobs.map(({ slug }) => `/jobs/${slug}`), '/careers', '/insights',
  ...insights.map(({ slug }) => `/insights/${slug}`), '/faq', '/contact', '/privacy', '/terms']
const sizes = mode === 'hero' ? [[1366, 650], [1440, 900], [1024, 768], [768, 1024], [390, 844], [320, 568], [844, 390]] : mode === 'mobile' ? [[320, 740], [390, 844], [720, 900]] : [[1440, 900], [768, 1024], [320, 740]]
const selectedRoutes = process.argv[5]?.split(',') || (mode === 'hero' ? ['/'] : routes)
await mkdir(outputDir, { recursive: true })
const browser = await openBrowser()
const results = []
try {
  for (const [width, height] of sizes) {
    await browser.resize(width, height)
    for (const route of selectedRoutes) {
      await browser.goto(`${baseUrl}#${route}`)
      // Trigger lazy assets and entrance effects throughout the page before capturing it.
      const pageHeight = await browser.evaluate('document.documentElement.scrollHeight')
      for (let y = 0; y < pageHeight; y += height * 0.8) {
        await browser.evaluate(`scrollTo(0, ${y})`)
        await delay(45)
      }
      await browser.evaluate('scrollTo(0, 0)')
      await browser.evaluate("Promise.all([...document.images].map(img => img.complete ? Promise.resolve() : new Promise(done => { img.onload = done; img.onerror = done; setTimeout(done, 10000) }))).then(() => true)")
      await delay(1500)
      const metrics = await browser.evaluate(`(() => {
        const rect = el => { const r = el.getBoundingClientRect(); return {x:r.x, y:r.y, right:r.right, bottom:r.bottom, width:r.width, height:r.height} }
        const textOverflow = [...document.querySelectorAll('main h1,main h2,main h3,main p,main label,main button')].filter(el => {
          const r = el.getBoundingClientRect()
          if (!r.width || !r.height || el.closest('[aria-hidden="true"]')) return false
          for(let p = el.parentElement;p && p!==document.body;p=p.parentElement) { if (['auto','scroll'].includes(getComputedStyle(p).overflowX)) return false }
          const range = document.createRange(); range.selectNodeContents(el); const ink = range.getBoundingClientRect()
          const parent = el.parentElement.getBoundingClientRect()
          const headingOutsideColumn = /^H[1-3]$/.test(el.tagName) && !el.closest('.premium-hero') && (ink.right > parent.right+3 || ink.left < parent.left-3)
          return ink.right > innerWidth+2 || ink.left < -2 || el.scrollWidth > el.clientWidth+3 || headingOutsideColumn
        }).map(el => ({tag:el.tagName, class:el.className, text:el.textContent.trim().slice(0,90), box:rect(el), scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}))
        const hero = document.querySelector('.premium-hero')
        const actions = document.querySelector('.premium-hero__actions')
        return {route:location.hash, title:document.title, heading:document.querySelector('main h1')?.textContent.trim(), width:innerWidth, scrollWidth:document.documentElement.scrollWidth, textOverflow,
          brokenImages:[...document.images].filter(img=>img.complete&&!img.naturalWidth).map(img=>img.currentSrc),
          hero:hero?rect(hero):null, actions:actions?rect(actions):null,
          masks:[...document.querySelectorAll('.premium-hero__title-mask')].map(rect)}
      })()`)
      const label = route === '/' ? 'home' : route.slice(1).replaceAll('/', '--')
      const imagePath = join(outputDir, `${width}x${height}-${label}.jpg`)
      await browser.screenshot(imagePath, mode !== 'hero')
      const issueCount = metrics.textOverflow.length + metrics.brokenImages.length + (metrics.scrollWidth > metrics.width ? 1 : 0)
      results.push({ viewport: `${width}x${height}`, ...metrics, screenshot: imagePath })
      console.log(`${width}x${height} ${route}: ${issueCount ? `${issueCount} findings` : 'PASS'}`)
    }
  }
  await writeFile(join(outputDir, 'results.json'), JSON.stringify({ results, errors: browser.errors }, null, 2))
  console.log(`Report: ${join(outputDir, 'results.json')}; browser errors: ${browser.errors.length}`)
  if (browser.errors.length || results.some(result => !result.heading || result.textOverflow.length || result.brokenImages.length || result.scrollWidth > result.width)) process.exitCode = 1
} finally { await browser.close() }
