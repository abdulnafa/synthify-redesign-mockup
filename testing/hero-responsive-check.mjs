import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const chromePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const siteUrl = process.argv[2] || 'http://127.0.0.1:5173/'
const outputDir = resolve(process.argv[3] || join(tmpdir(), 'synthify-hero-check'))
const profileDir = await mkdtemp(join(tmpdir(), 'synthify-chrome-qa-'))
const viewports = [
  { name: 'desktop', width: 1600, height: 900 },
  { name: 'short-laptop', width: 1366, height: 650 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-320', width: 320, height: 740 },
  { name: 'tablet-720', width: 720, height: 900 },
  { name: 'tablet-1024', width: 1024, height: 768 },
]

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--remote-debugging-port=0',
  `--user-data-dir=${profileDir}`,
  'about:blank',
], { stdio: 'ignore', windowsHide: true })

const delay = (ms) => new Promise((done) => setTimeout(done, ms))
let socket

try {
  let devtoolsPort
  let browserId
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const activePort = (await readFile(join(profileDir, 'DevToolsActivePort'), 'utf8')).trim().split('\n')
      devtoolsPort = Number(activePort[0])
      browserId = activePort[1]
      break
    } catch {
      await delay(100)
    }
  }
  assert.ok(devtoolsPort && browserId, 'Chrome DevTools did not start')

  socket = new WebSocket(`ws://127.0.0.1:${devtoolsPort}${browserId}`)
  await new Promise((done, reject) => {
    socket.addEventListener('open', done, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })

  let nextId = 0
  const requests = new Map()
  const runtimeErrors = []
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data)
    if (message.method === 'Runtime.exceptionThrown') {
      runtimeErrors.push(message.params.exceptionDetails.text)
    }
    const request = requests.get(message.id)
    if (!request) return
    requests.delete(message.id)
    if (message.error) request.reject(new Error(message.error.message))
    else request.resolve(message.result)
  })

  const send = (method, params = {}, sessionId) => new Promise((resolveRequest, reject) => {
    const id = ++nextId
    requests.set(id, { resolve: resolveRequest, reject })
    socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
  })

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  await send('Page.enable', {}, sessionId)
  await send('Runtime.enable', {}, sessionId)
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  }, sessionId)
  await mkdir(outputDir, { recursive: true })

  for (const viewport of viewports) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.width <= 1024,
      screenWidth: viewport.width,
      screenHeight: viewport.height,
    }, sessionId)
    await send('Page.navigate', { url: siteUrl }, sessionId)

    let ready = false
    for (let attempt = 0; attempt < 300; attempt += 1) {
      const response = await send('Runtime.evaluate', {
        expression: "document.readyState === 'complete' && !!document.querySelector('.premium-hero__media img')?.complete && !!document.querySelector('.premium-hero__media img')?.naturalWidth",
        returnByValue: true,
      }, sessionId)
      ready = response.result.value === true
      if (ready) break
      await delay(100)
    }
    assert.ok(ready, `${viewport.name}: hero image did not load`)
    // Let the entrance reveal finish before evaluating the visible banner.
    await delay(1600)

    const response = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        image: document.querySelector('.premium-hero__media img').currentSrc,
        actionBottom: document.querySelector('.premium-hero__actions').getBoundingClientRect().bottom,
        heroBottom: document.querySelector('.premium-hero').getBoundingClientRect().bottom,
        titleRight: Math.ceil(Math.max(...[...document.querySelectorAll('.premium-hero__title-line')].map((line) => line.getBoundingClientRect().right)))
      })`,
      returnByValue: true,
    }, sessionId)
    const metrics = JSON.parse(response.result.value)
    assert.equal(metrics.width, viewport.width, `${viewport.name}: wrong viewport width`)
    assert.ok(metrics.scrollWidth <= metrics.width, `${viewport.name}: page overflows horizontally`)
    assert.ok(metrics.titleRight <= metrics.width, `${viewport.name}: headline is clipped`)
    assert.equal(metrics.image.includes('mobile'), viewport.width <= 1024, `${viewport.name}: wrong hero image selected`)
    assert.ok(metrics.actionBottom <= metrics.heroBottom - 24, `${viewport.name}: hero buttons need bottom breathing room`)

    const screenshot = await send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    }, sessionId)
    const screenshotPath = join(outputDir, `${viewport.name}.png`)
    await writeFile(screenshotPath, Buffer.from(screenshot.data, 'base64'))
    console.log(`${viewport.name}: PASS, screenshot=${screenshotPath}`)
  }

  for (const [label, index, expectedHash] of [
    ['Hire Talent', 0, '#/contact'],
    ['Find your next role', 1, '#/jobs'],
  ]) {
    await send('Page.navigate', { url: siteUrl }, sessionId)
    await delay(500)
    await send('Runtime.evaluate', {
      expression: `document.querySelectorAll('.premium-hero__actions a')[${index}].click()`,
    }, sessionId)
    await delay(350)
    const response = await send('Runtime.evaluate', {
      expression: 'location.hash',
      returnByValue: true,
    }, sessionId)
    assert.equal(response.result.value, expectedHash, `${label}: wrong destination`)
    console.log(`${label}: PASS, destination=${expectedHash}`)
  }
  assert.deepEqual(runtimeErrors, [], 'Browser reported JavaScript exceptions')
} finally {
  socket?.close()
  chrome.kill()
  await delay(200)
  if (resolve(profileDir).startsWith(resolve(tmpdir()))) {
    await rm(profileDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
  }
}
