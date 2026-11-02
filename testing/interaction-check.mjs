import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { openBrowser, delay } from './browser-session.mjs'

const base = process.argv[2] || 'http://127.0.0.1:5173/'
const output = process.argv[3]
if (!output) throw new Error('Usage: node testing/interaction-check.mjs [site URL] <evidence directory>')
await mkdir(output, { recursive: true })
const browser = await openBrowser()
const checks = []
const record = (name, passed, evidence) => {
  const result = { name, passed, evidence }
  checks.push(result)
  console.log(JSON.stringify(result))
}
const rect = (selector) => browser.evaluate(`(() => {
  const el = document.querySelector(${JSON.stringify(selector)});
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
})()`)
const position = async (selector) => {
  await browser.evaluate(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'center', behavior:'instant'})`)
  await delay(120)
  const bounds = await rect(selector)
  if (!bounds || !bounds.width || !bounds.height) throw new Error(`Element is not visible: ${selector}`)
  return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }
}
const click = async (selector) => {
  const point = await position(selector)
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
  await browser.send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point })
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point })
  await delay(250)
}
const key = async (key, code = key, windowsVirtualKeyCode, modifiers = 0) => {
  const options = { key, code, modifiers, ...(windowsVirtualKeyCode ? { windowsVirtualKeyCode } : {}) }
  await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', ...options })
  await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', ...options })
  await delay(100)
}
const wheel = async (selector, deltaY) => {
  const r = await rect(selector)
  await browser.send('Input.dispatchMouseEvent', {
    type: 'mouseWheel', x: r.x + r.width / 2, y: Math.max(5, Math.min(r.y + r.height / 2, 380)), deltaX: 0, deltaY,
  })
  await delay(200)
}
const shot = (name) => browser.screenshot(join(output, `${name}.jpg`))

try {
  await browser.resize(844, 390)
  await browser.goto(`${base}#/`)
  await click('.site-header__menu-toggle')
  record('Landscape drawer opens and locks page', await browser.evaluate("!!document.querySelector('.mobile-menu__panel') && document.body.classList.contains('is-scroll-locked')"))
  await shot('landscape-drawer-top')
  await wheel('.mobile-menu__panel', 900)
  const drawer = await browser.evaluate(`(() => {
    const panel = document.querySelector('.mobile-menu__panel');
    const targets = [...panel.querySelectorAll('a')].filter(el => /Contact|consultation/.test(el.textContent)).map(el => {
      const r = el.getBoundingClientRect(); return { text: el.textContent.trim(), top: r.top, bottom: r.bottom, visible: r.top >= 0 && r.bottom <= innerHeight };
    });
    return { scrollTop: panel.scrollTop, scrollHeight: panel.scrollHeight, clientHeight: panel.clientHeight, targets };
  })()`)
  record('Landscape drawer scroll reaches Contact and consultation', drawer.scrollTop > 0 && drawer.targets.length === 2 && drawer.targets.every(el => el.visible), drawer)
  await shot('landscape-drawer-bottom')
  await key('Escape', 'Escape', 27)
  record('Escape closes drawer, restores focus and page scrolling', await browser.evaluate("!document.querySelector('.mobile-menu') && document.activeElement.matches('.site-header__menu-toggle') && !document.body.classList.contains('is-scroll-locked')"))

  await browser.resize(1280, 800)
  await browser.goto(`${base}#/jobs`)
  const initialHash = await browser.evaluate('location.hash')
  await browser.evaluate("document.querySelector('.skip-link').focus()")
  await key('Enter', 'Enter', 13)
  const skip = await browser.evaluate("({hash:location.hash,focus:document.activeElement.id,h1:document.querySelector('h1').textContent})")
  record('Skip link preserves job route and focuses main content', skip.hash === initialHash && skip.focus === 'main-content', skip)
  await click('.page-hero__copy a')
  const roles = await browser.evaluate("({hash:location.hash,focus:document.activeElement.id,top:document.querySelector('#open-roles').getBoundingClientRect().top,headerBottom:document.querySelector('.site-header').getBoundingClientRect().bottom})")
  record('View open roles preserves route, focuses roles and clears sticky header', roles.hash === initialHash && roles.focus === 'open-roles' && roles.top >= roles.headerBottom - 1, roles)
  await shot('jobs-open-roles')
  const startingCount = await browser.evaluate("document.querySelectorAll('.job-row').length")
  await click('.search-field input')
  await browser.send('Input.insertText', { text: 'zzzz-no-matching-role-qa' })
  await delay(300)
  record('Jobs search displays no-results state', await browser.evaluate("document.querySelectorAll('.job-row').length === 0 && !!document.querySelector('.empty-state') && document.querySelector('.jobs-heading p').textContent === '0 roles'"))
  await shot('jobs-no-results')
  await key('a', 'KeyA', 65, 2)
  await key('Backspace', 'Backspace', 8)
  await delay(300)
  record('Clearing job search restores all roles', await browser.evaluate("document.querySelectorAll('.job-row').length") === startingCount, { startingCount, finalCount: await browser.evaluate("document.querySelectorAll('.job-row').length") })
  const firstJob = await browser.evaluate("document.querySelector('.job-row').getAttribute('href')")

  await browser.goto(`${base}#/faq`)
  await click('.accordion__item:nth-child(1) .accordion__trigger')
  const firstExpanded = await browser.evaluate("document.querySelector('.accordion__trigger').getAttribute('aria-expanded') === 'true' && !document.querySelector('.accordion__panel').hidden")
  await click('.accordion__item:nth-child(2) .accordion__trigger')
  const accordion = await browser.evaluate("[...document.querySelectorAll('.accordion__trigger')].map(el => el.getAttribute('aria-expanded'))")
  record('FAQ opens answers and closes previous answer', firstExpanded && accordion[0] === 'false' && accordion[1] === 'true', accordion)
  await key('ArrowDown', 'ArrowDown', 40)
  record('FAQ keyboard navigation moves to next question', await browser.evaluate("document.activeElement === document.querySelectorAll('.accordion__trigger')[2]"))
  await shot('faq-open')

  await browser.resize(320, 740)
  await browser.goto(`${base}${firstJob}`)
  await click('.job-detail-hero button')
  const modalOpen = await browser.evaluate(`(() => {
    const el = document.querySelector('.application-modal__dialog'); const r = el?.getBoundingClientRect();
    return { exists: !!el, left: r?.left, right: r?.right, top: r?.top, bottom: r?.bottom, locked: document.body.classList.contains('is-scroll-locked'), focus: document.activeElement?.className };
  })()`)
  record('Application modal opens within 320px viewport and takes focus', modalOpen.exists && modalOpen.left >= 0 && modalOpen.right <= 320 && modalOpen.top >= 0 && modalOpen.bottom <= 740 && modalOpen.locked && modalOpen.focus.includes('application-modal'), modalOpen)
  await shot('application-mobile-top')
  await wheel('.application-modal__dialog', 1500)
  const modalBottom = await browser.evaluate(`(() => {
    const el = document.querySelector('.application-modal__dialog'); const r = document.querySelector('.application-modal__submit').getBoundingClientRect();
    const dr = el.getBoundingClientRect();
    return { scrollTop: el.scrollTop, top: r.top, bottom: r.bottom, width: document.documentElement.scrollWidth, viewport: innerWidth,
      dialogClientWidth: el.clientWidth, dialogScrollWidth: el.scrollWidth,
      overflowingChildren: [...el.querySelectorAll('*')].filter(child => child.getBoundingClientRect().right > dr.right).map(child => ({ tag: child.tagName, class: child.className, type: child.type, width: child.getBoundingClientRect().width, right: child.getBoundingClientRect().right }))
    };
  })()`)
  record('Application modal scroll reaches submit without horizontal overflow', modalBottom.scrollTop > 0 && modalBottom.top >= 0 && modalBottom.bottom <= 740 && modalBottom.width <= modalBottom.viewport && modalBottom.dialogScrollWidth <= modalBottom.dialogClientWidth, modalBottom)
  await shot('application-mobile-bottom')
  await key('Escape', 'Escape', 27)
  record('Application Escape closes and restores Apply button focus', await browser.evaluate("!document.querySelector('.application-modal') && document.activeElement.matches('.job-detail-hero button') && !document.body.classList.contains('is-scroll-locked')"))

  await browser.resize(1280, 800)
  await browser.goto(`${base}#/contact`)
  const point = await position('.contact-form-card button[type="submit"]')
  await browser.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point })
  await delay(800)
  const contact = await browser.evaluate(`(() => {
    const el = document.querySelector('.contact-form-card button[type="submit"]');
    const style = getComputedStyle(el); const before = getComputedStyle(el, '::before');
    return { text: el.textContent.trim(), hovered: el.matches(':hover'), color: style.color, background: style.backgroundColor, isolation: style.isolation, beforeZIndex: before.zIndex, beforeBackground: before.backgroundColor, beforeTransform: before.transform, width: el.getBoundingClientRect().width };
  })()`)
  record('Contact submit receives real pointer hover and retains label', contact.hovered && contact.text === 'Send enquiry', contact)
  await shot('contact-submit-hover')
  record('No browser exceptions or error logs', browser.errors.length === 0, browser.errors)
} catch (error) {
  record('QA execution', false, error.stack)
} finally {
  await browser.close()
  const report = { base, date: new Date().toISOString(), checks, passed: checks.every(check => check.passed) }
  await writeFile(join(output, 'results.json'), JSON.stringify(report, null, 2))
  if (!report.passed) process.exitCode = 1
}
