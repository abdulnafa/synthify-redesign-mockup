import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { allServices, insights, jobs, sectors, serviceAliases } from '../src/data/siteData.js'
import { delay, openBrowser } from './browser-session.mjs'

// Flow: new navigation/content controls -> correct route/state -> visible, usable result.
const base = process.argv[2] || 'http://127.0.0.1:5173/'
const output = process.argv[3]
if (!output) throw new Error('Usage: node testing/reference-interaction-check.mjs <site URL> <evidence directory>')
await mkdir(output, { recursive: true })
const browser = await openBrowser()
const checks = []
const record = (name, passed, evidence) => {
  checks.push({ name, passed, evidence })
  console.log(`${passed ? 'PASS' : 'FAIL'}: ${name}${passed ? '' : ` ${JSON.stringify(evidence)}`}`)
}
const key = async (key, code = key, windowsVirtualKeyCode, modifiers = 0) => {
  const options = { key, code, modifiers, ...(windowsVirtualKeyCode ? { windowsVirtualKeyCode } : {}) }
  await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', ...options })
  await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', ...options })
  await delay(100)
}
const click = async (selector) => {
  await browser.evaluate(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'center', behavior:'instant'})`)
  await delay(100)
  const point = await browser.evaluate(`(() => { const el=document.querySelector(${JSON.stringify(selector)}); const r=el?.getBoundingClientRect(); return r && r.width && r.height ? {x:r.x+r.width/2,y:r.y+r.height/2} : null })()`)
  if (!point) throw new Error(`Not visible: ${selector}`)
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
  await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point })
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point })
  await delay(350)
}
const snapshot = (name) => browser.screenshot(join(output, `${name}.jpg`))
const expectHash = async (hash) => {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (await browser.evaluate(`location.hash === ${JSON.stringify(hash)} && !!document.querySelector('main h1')`)) return true
    await delay(100)
  }
  return false
}

try {
  await browser.resize(1280, 800)
  await browser.goto(`${base}#/`)
  const identity = await browser.evaluate("({url:location.href,title:document.title,heading:document.querySelector('main h1')?.textContent.trim(),overlay:!!document.querySelector('vite-error-overlay')})")
  record('Home identity, meaningful content and no error overlay', identity.heading?.includes('The right people') && identity.title.includes('Synthify') && !identity.overlay, identity)
  await click('.site-nav button[aria-label="Services pages"]')
  const dropdown = await browser.evaluate(`(() => {
    const toggle=document.querySelector('.site-nav button[aria-label="Services pages"]'); const panel=document.getElementById(toggle.getAttribute('aria-controls')); const r=panel.getBoundingClientRect();
    return {expanded:toggle.getAttribute('aria-expanded'),hidden:panel.hidden,links:panel.querySelectorAll('a').length,right:r.right,width:innerWidth};
  })()`)
  record('Desktop Services disclosure exposes eight links within viewport', dropdown.expanded === 'true' && !dropdown.hidden && dropdown.links === 8 && dropdown.right <= dropdown.width, dropdown)
  await snapshot('desktop-services-dropdown')
  await key('Tab', 'Tab', 9)
  record('Desktop Tab enters first service link', await browser.evaluate("document.activeElement.getAttribute('href') === '#/services/recruitment'"))
  await key('Escape', 'Escape', 27)
  record('Desktop Escape closes submenu and returns focus to toggle', await browser.evaluate("document.activeElement.matches('.site-nav button[aria-label=\"Services pages\"]') && document.activeElement.getAttribute('aria-expanded') === 'false'"))
  await key('Tab', 'Tab', 9)
  record('Collapsed desktop submenu links are excluded from keyboard order', await browser.evaluate("document.activeElement.getAttribute('href') === '#/sectors' && !document.activeElement.closest('[hidden]')"))
  await click('.site-nav button[aria-label="Services pages"]')
  await click('.premium-hero__lede')
  record('Click outside closes desktop disclosure', await browser.evaluate("document.querySelector('.site-nav button[aria-label=\"Services pages\"]').getAttribute('aria-expanded') === 'false'"))
  await click('.site-nav button[aria-label="Jobs pages"]')
  await click('.site-nav .nav-group__children a[href="#/careers"]')
  record('Jobs submenu navigates to careers', await expectHash('#/careers'))

  await browser.resize(390, 844)
  await browser.goto(`${base}#/`)
  await click('.site-header__menu-toggle')
  record('Mobile drawer opens with focus and scroll lock', await browser.evaluate("document.activeElement.matches('.mobile-menu__close') && document.body.classList.contains('is-scroll-locked')"))
  await key('Tab', 'Tab', 9, 8)
  record('Mobile Shift+Tab wraps to visible consultation CTA', await browser.evaluate("document.activeElement.matches('.mobile-menu__cta') && !document.activeElement.closest('[hidden]')"))
  await key('Tab', 'Tab', 9)
  record('Mobile Tab wraps back to drawer close', await browser.evaluate("document.activeElement.matches('.mobile-menu__close')"))
  await click('.mobile-menu button[aria-label="Services pages"]')
  await key('Tab', 'Tab', 9)
  record('Mobile expanded submenu is keyboard reachable', await browser.evaluate("document.activeElement.getAttribute('href') === '#/services/recruitment' && !document.activeElement.closest('[hidden]')"))
  await key('Escape', 'Escape', 27)
  record('First Escape closes mobile submenu, not drawer, and restores toggle', await browser.evaluate("!!document.querySelector('.mobile-menu') && document.activeElement.matches('.mobile-menu button[aria-label=\"Services pages\"]') && document.activeElement.getAttribute('aria-expanded') === 'false'"))
  await key('Tab', 'Tab', 9)
  record('Collapsed mobile submenu links are excluded from keyboard order', await browser.evaluate("document.activeElement.getAttribute('href') === '#/sectors' && !document.activeElement.closest('[hidden]')"))
  await key('Escape', 'Escape', 27)
  record('Second Escape closes drawer, unlocks page and restores opener', await browser.evaluate("!document.querySelector('.mobile-menu') && document.activeElement.matches('.site-header__menu-toggle') && !document.body.classList.contains('is-scroll-locked')"))
  await browser.resize(844, 390)
  await click('.site-header__menu-toggle')
  await click('.mobile-menu button[aria-label="Services pages"]')
  await browser.evaluate("document.querySelector('.mobile-menu a[href=\"#/saudization\"]').scrollIntoView({block:'center',behavior:'instant'})")
  const lastLink = await browser.evaluate("(() => { const r=document.querySelector('.mobile-menu a[href=\"#/saudization\"]').getBoundingClientRect(); const p=document.querySelector('.mobile-menu__panel'); return {top:r.top,bottom:r.bottom,height:innerHeight,scroll:p.scrollTop,overflow:p.scrollWidth>p.clientWidth} })()")
  record('Expanded landscape menu scroll reaches final nationalization link', lastLink.top >= 0 && lastLink.bottom <= lastLink.height && lastLink.scroll > 0 && !lastLink.overflow, lastLink)
  await snapshot('landscape-expanded-menu')
  await click('.mobile-menu a[href="#/saudization"]')
  record('Mobile nationalization link navigates and closes drawer', await expectHash('#/saudization') && await browser.evaluate("!document.querySelector('.mobile-menu') && !document.body.classList.contains('is-scroll-locked')"))

  await browser.resize(1280, 800)
  await browser.goto(`${base}#/industries`)
  record('Industry directory starts with seventeen linked industries', await browser.evaluate("document.querySelectorAll('.industry-card').length === 17"))
  await click('.industry-filter button:nth-child(2)')
  const filtered = await browser.evaluate("({count:document.querySelectorAll('.industry-card').length,badges:document.querySelectorAll('.industry-card .industry-specialist').length,status:document.querySelector('.industry-directory__toolbar [role=status]').textContent,pressed:document.querySelector('.industry-filter button:nth-child(2)').getAttribute('aria-pressed')})")
  record('Dedicated recruiter filter shows seven matching industries', filtered.count === 7 && filtered.badges === 7 && filtered.status === '7 industries' && filtered.pressed === 'true', filtered)
  await snapshot('industry-dedicated-filter')
  await click('.industry-filter button:nth-child(1)')
  record('All industries resets the list to seventeen', await browser.evaluate("document.querySelectorAll('.industry-card').length === 17 && document.querySelector('.industry-filter button:first-child').getAttribute('aria-pressed') === 'true'"))
  await click('.industry-card[href="#/industries/healthcare"]')
  record('Industry card opens its detail and activates Industries navigation', await expectHash('#/industries/healthcare') && await browser.evaluate("document.querySelector('main h1').textContent === 'Hospitals & Healthcare' && document.querySelector('.site-nav a[href=\"#/sectors\"]').classList.contains('site-nav__link--active')"))
  await click('.industry-support a[href="#/services/recruitment"]')
  record('Industry detail cross-link opens Recruitment service', await expectHash('#/services/recruitment'))
  for (const [oldSlug, newSlug] of Object.entries(serviceAliases)) {
    await browser.goto(`${base}#/services/${oldSlug}`)
    record(`Legacy ${oldSlug} redirects to ${newSlug}`, await expectHash(`#/services/${newSlug}`), { heading: await browser.evaluate("document.querySelector('main h1').textContent") })
  }
  await browser.goto(`${base}#/services/nationalization`)
  await click('.service-capabilities a[href="#/emiratization"]')
  record('Nationalization service opens Emiratization specialist page', await expectHash('#/emiratization') && await browser.evaluate("document.querySelector('main').textContent.includes('Sana Sadaf')"))
  await click('main a[href="#/saudization"]')
  record('Emiratization cross-link opens Saudization specialist page', await expectHash('#/saudization') && await browser.evaluate("document.querySelector('main').textContent.includes('Syed Daniyal')"))

  await browser.goto(`${base}#/contact`)
  record('Business form has six service choices and preview disclosure', await browser.evaluate("document.querySelector('select[name=service]').options.length === 7 && document.querySelector('.corporate-preview-note').textContent.includes('does not send or save')"))
  await click('input[name="company"]')
  await browser.send('Input.insertText', { text: 'QA company — do not send' })
  await click('label:has(input[name="audience"][value="candidate"])')
  const candidate = await browser.evaluate("({industryChoices:document.querySelector('select[name=industry]')?.options.length,hasCompany:!!document.querySelector('input[name=company]'),locationValue:document.querySelector('input[name=location]')?.value,hasProfile:!!document.querySelector('input[name=profile]'),hasExperience:!!document.querySelector('input[name=experience]')})")
  record('Job enquiry shows candidate-specific fields and seventeen industries', candidate.industryChoices === 18 && !candidate.hasCompany && candidate.hasProfile && candidate.hasExperience, candidate)
  record('Switching audience does not copy company into candidate location', candidate.locationValue === '', candidate)
  await snapshot('candidate-enquiry')
  await browser.goto(`${base}#/contact?service=training`)
  record('Service query preselects the intended business service', await browser.evaluate("document.querySelector('select[name=service]')?.value === 'training'"))
  await browser.goto(`${base}#/contact?audience=candidate`)
  record('Candidate deep link opens job enquiry fields', await browser.evaluate("document.querySelector('input[name=audience]:checked').value === 'candidate' && !!document.querySelector('select[name=industry]')"))

  const known = new Set(['/', '/about', '/team', '/services', '/sectors', '/industries', '/emiratization', '/saudization', '/jobs', '/careers', '/insights', '/contact', '/faq', '/privacy', '/terms',
    ...allServices.map(({ slug }) => `/services/${slug}`), ...sectors.map(({ slug }) => `/industries/${slug}`), ...jobs.map(({ slug }) => `/jobs/${slug}`), ...insights.map(({ slug }) => `/insights/${slug}`)])
  const destinations = new Set()
  for (const route of ['/', '/services', '/industries', '/about', '/team', '/contact', '/insights']) {
    await browser.goto(`${base}#${route}`)
    const links = await browser.evaluate("[...document.querySelectorAll('a[href^=\"#/\"]')].map(a=>a.getAttribute('href').slice(1).split(/[?#]/)[0])")
    links.forEach((link) => destinations.add(link))
  }
  const unknown = [...destinations].filter((link) => !known.has(link))
  record('New content/navigation internal links resolve to known routes', unknown.length === 0, { checked: destinations.size, unknown })
  record('No browser exceptions or relevant error logs', browser.errors.length === 0, browser.errors)
} catch (error) {
  record('Interaction execution completed', false, error.stack)
} finally {
  await browser.close()
  const report = { base, date: new Date().toISOString(), checks, passed: checks.every((check) => check.passed) }
  await writeFile(join(output, 'results.json'), JSON.stringify(report, null, 2))
  if (!report.passed) process.exitCode = 1
}
