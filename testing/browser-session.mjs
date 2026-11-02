import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'

export const delay = (ms) => new Promise((done) => setTimeout(done, ms))

export async function openBrowser() {
  const profile = await mkdtemp(join(tmpdir(), 'synthify-layout-browser-'))
  const chrome = spawn(process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0',
    `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore', windowsHide: true })
  let endpoint
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const [port, path] = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n')
      endpoint = `ws://127.0.0.1:${port}${path}`
      break
    } catch { await delay(100) }
  }
  if (!endpoint) { chrome.kill(); throw new Error('Chrome did not start') }
  const socket = new WebSocket(endpoint)
  await new Promise((done, reject) => {
    socket.addEventListener('open', done, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })
  let id = 0
  const pending = new Map()
  const errors = []
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data)
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text)
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text)
    const request = pending.get(message.id)
    if (!request) return
    clearTimeout(request.timeout)
    pending.delete(message.id)
    if (message.error) request.reject(new Error(message.error.message))
    else request.done(message.result)
  })
  const command = (method, params = {}, sessionId) => new Promise((done, reject) => {
    const requestId = ++id
    const timeout = setTimeout(() => { pending.delete(requestId); reject(new Error(`Timed out: ${method}`)) }, 30000)
    pending.set(requestId, { done, reject, timeout })
    socket.send(JSON.stringify({ id: requestId, method, params, ...(sessionId ? { sessionId } : {}) }))
  })
  const { targetId } = await command('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await command('Target.attachToTarget', { targetId, flatten: true })
  const send = (method, params = {}) => command(method, params, sessionId)
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Log.enable')
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
    return result.result.value
  }
  return {
    send, evaluate, errors,
    async resize(width, height) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 980, screenWidth: width, screenHeight: height })
    },
    async goto(url) {
      await send('Page.navigate', { url })
      await delay(400)
      for (let attempt = 0; attempt < 150; attempt += 1) {
        if (await evaluate("!!document.querySelector('main h1') && !document.querySelector('vite-error-overlay')")) break
        if (attempt === 149) throw new Error(`Page did not render: ${url}`)
        await delay(100)
      }
      await evaluate('document.fonts.ready.then(() => true)')
      await delay(250)
    },
    async screenshot(path, fullPage = false) {
      const size = await evaluate('({width:innerWidth,height:document.documentElement.scrollHeight})')
      const capture = await send('Page.captureScreenshot', {
        format: 'jpeg', quality: 82, captureBeyondViewport: fullPage,
        ...(fullPage ? { clip: { x: 0, y: 0, width: size.width, height: Math.min(size.height, 20000), scale: 1 } } : {}),
      })
      await writeFile(path, Buffer.from(capture.data, 'base64'))
    },
    async close() {
      socket.close()
      chrome.kill()
      await delay(200)
      if (resolve(profile).startsWith(resolve(tmpdir()) + sep)) {
        await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
      }
    },
  }
}
