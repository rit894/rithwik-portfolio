// Start Vite first. Set URL for a production preview, BROWSER for additional engines.
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium, firefox, webkit } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const url = process.env.URL || 'http://127.0.0.1:5173'
const quick = process.env.QUICK === '1'
const sizes = [
  ['desktop', 1440, 900],
  ['laptop', 1280, 720],
  ['mobile', 390, 844],
  ['reduced', 1280, 720],
  ['no-webgl', 390, 844],
]
const engines = { chrome: chromium, chromium, firefox, webkit }

async function checkKeyboard(page) {
  // Only use keyboard input to find and activate a link beyond the introduction.
  for (let i = 0; i < 24; i++) {
    await page.keyboard.press('Tab')
    const id = await page.evaluate(() => {
      const el = document.activeElement
      if (!el.matches('a[href^="#"]')) return
      const target = document.getElementById(el.hash.slice(1))
      if (target && target.getBoundingClientRect().top + scrollY >= innerHeight * .7) {
        return target.id
      }
    })
    if (!id) continue
    await page.keyboard.press('Enter')
    await page.waitForFunction(id => {
      const rect = document.getElementById(id).getBoundingClientRect()
      return rect.top < innerHeight * .65 && rect.bottom >= 0
    }, id, { timeout: 6500 })
    return id
  }
  throw new Error('Tab did not reach an in-page link beyond the introduction')
}

async function inspectAccessibility(page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  return {
    passes: result.passes.length,
    manualChecks: result.incomplete.map(rule => rule.id),
    violations: result.violations.map(({ id, help, impact, nodes }) => ({
      id, help, impact,
      elements: nodes.map(node => [node.target, node.failureSummary]),
    })),
  }
}

// This measures the browser's animation callback cadence, not GPU completion.
async function profile(page, chromiumBased) {
  const session = chromiumBased ? await page.context().newCDPSession(page) : null
  async function sampleMemory() {
    if (!session) return null
    await session.send('HeapProfiler.collectGarbage')
    const { usedSize } = await session.send('Runtime.getHeapUsage')
    const { nodes, jsEventListeners } = await session.send('Memory.getDOMCounters')
    return { heapMiB: +(usedSize / 1048576).toFixed(2), nodes, jsEventListeners }
  }
  const samples = [await sampleMemory()]
  const trips = []
  for (let trip = 0; trip < 2; trip++) {
    trips.push(await page.evaluate(async () => {
      const frame = () => new Promise(requestAnimationFrame)
      const maxY = document.documentElement.scrollHeight - innerHeight
      const start = await frame()
      let previous = start
      const deltas = []
      while (previous - start < 4600) {
        const t = (previous - start) / 4600
        scrollTo({ top: maxY * (1 - Math.abs(2 * t - 1)), behavior: 'instant' })
        const now = await frame()
        deltas.push(now - previous)
        previous = now
      }
      scrollTo({ top: 0, behavior: 'instant' })
      deltas.sort((a, b) => a - b)
      return {
        fps: +(1000 * deltas.length / (previous - start)).toFixed(1),
        p95FrameMs: +deltas[Math.floor(.95 * deltas.length)].toFixed(1),
        framesOver50ms: deltas.filter(n => n > 50).length,
      }
    }))
    samples.push(await sampleMemory())
  }
  await session?.detach()
  return { trips, memoryBeforeAndAfterTrips: session ? samples : 'Chromium only' }
}

async function run(engine) {
  if (!Object.hasOwn(engines, engine)) throw new Error('Unknown browser ' + engine)
  const cases = process.env.CASES?.split(',')
  const dir = '.verification/' + engine + (cases ? '-' + cases.join('-') : '')
  await mkdir(dir, { recursive: true })
  const browser = await engines[engine].launch({
    channel: engine === 'chrome' ? 'chrome' : undefined,
    headless: process.env.HEADED !== '1',
  })
  const report = { url, engine, version: browser.version(), quick, cases: [] }
  try {
    for (const [name, width, height] of sizes) {
      if(cases && !cases.includes(name))continue
      const mobile = width < 600
      const fallback = name === 'reduced' || name === 'no-webgl'
      const context = await browser.newContext({
        viewport: { width, height },
        // Windows WebKit's mobile emulation returned a 325px viewport for a
        // 390px document, even on empty HTML. Test its touch viewport at 1:1.
        isMobile: mobile && (engine === 'chromium' || engine === 'chrome'),
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
        reducedMotion: name === 'reduced' ? 'reduce' : 'no-preference',
      })
      const page = await context.newPage()
      const errors = new Set()
      const warnings = new Set()
      const data = { name, width, height }
      report.cases.push(data)
      const check = (good, message) => { if (!good) errors.add(message) }
      const capture = label => page.screenshot({ path: dir + '/' + name + '-' + label + '.png' })
      page.setDefaultTimeout(15000)
      page.on('pageerror', err => errors.add(err.message))
      page.on('response', response => {
        if (response.status() >= 400) errors.add(response.status() + ' ' + response.url())
      })
      page.on('console', msg => {
        if (msg.type() === 'error') errors.add(msg.text())
        if (msg.type() === 'warning') warnings.add(msg.text())
      })
      try {
        if (name === 'no-webgl') {
          await page.addInitScript(() => {
            const original = HTMLCanvasElement.prototype.getContext
            HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
              return /webgl/i.test(kind) ? null : original.call(this, kind, ...args)
            }
          })
        }
        await page.goto(url, { waitUntil: 'domcontentloaded' })
        await page.waitForSelector('body.is-ready', { state: 'attached' })
        data.readyMs = await page.evaluate(() => Math.round(performance.now()))
        if (data.readyMs > 3000) warnings.add('Ready time exceeded 3 seconds in this local run')
        await page.evaluate(() => document.fonts.ready.then(() => true))
        // Let the opening camera and text settle before capturing their final positions.
        await page.waitForTimeout(fallback ? 100 : 1900)
        await capture('intro')
        data.dom = await page.evaluate(() => ({
          mode: document.documentElement.dataset.mode,
          canvases: document.querySelectorAll('canvas#world').length,
          stops: [...document.querySelectorAll('[data-stop]')].map(el => el.dataset.stop),
          brokenLinks: [...document.querySelectorAll('a[href^="#"]')]
            .map(a => a.getAttribute('href')).filter(hash => !document.getElementById(hash.slice(1))),
          overflow: document.documentElement.scrollWidth - innerWidth,
          title: document.querySelector('h1')?.innerText,
        }))
        check(data.dom.stops.join() === '0,1,2,3,4,5,6,7', 'Incorrect journey order')
        check(data.dom.title?.trim(), 'Missing main heading')
        check(data.dom.overflow <= 1, 'Horizontal overflow')
        check(!data.dom.brokenLinks.length, 'Unresolved anchor links')
        check((data.dom.mode === 'static') === fallback, 'Unexpected rendering mode')
        if (!fallback) {
          check(data.dom.canvases === 1, 'Expected one #world canvas')
          await page.evaluate(() => { window.__initialCanvas = document.querySelector('#world') })
        }
        if (!quick && name !== 'laptop') {
          data.axe = await inspectAccessibility(page)
          for (const rule of data.axe.violations) errors.add('axe ' + rule.id + ' – ' + rule.help)
        }
        if (name === 'desktop' || name === 'reduced') {
          data.keyboardDestination = await checkKeyboard(page)
        }
        if (!quick && (name === 'mobile' || name === 'laptop') && data.dom.mode !== 'static') {
          data.profile = await profile(page, engines[engine] === chromium)
          if (data.profile.trips[1].fps < (mobile ? 30 : 55)) {
            warnings.add('Slow animation callbacks. Retest on physical hardware with GPU acceleration.')
          }
        }
        const stops = !quick && ['desktop', 'mobile'].includes(name) ? [1, 2, 3, 4, 5, 6, 7] : [7]
        for (const stop of stops) {
          const section = page.locator('[data-stop="' + stop + '"]')
          await section.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'start' }))
          await page.waitForTimeout(fallback ? 100 : 1100)
          await capture(stop)
          const visible = await section.evaluate(el => {
            const rect = el.getBoundingClientRect()
            return !!el.innerText.trim() && rect.top < innerHeight / 2 && rect.bottom > 0
              && getComputedStyle(el).visibility === 'visible' && +getComputedStyle(el).opacity > .1
          })
          check(visible, 'Unable to view stop ' + stop)
        }
        if (!fallback) check(await page.evaluate(() =>
          window.__initialCanvas?.isConnected && window.__initialCanvas === document.querySelector('#world')
        ), 'Canvas replaced during travel')
      } catch (err) {
        errors.add(err.message)
        await capture('failure').catch(() => {})
      } finally {
        data.errors = [...errors]
        data.warnings = [...warnings]
        if (errors.size) process.exitCode = 1
        console.log(engine, name, data.readyMs + 'ms', errors.size ? data.errors : 'OK',
          data.profile || '', data.warnings)
        await writeFile(dir + '/report.json', JSON.stringify(report, null, 2))
        await context.close()
      }
    }
  } finally {
    await browser.close()
  }
}

for (const engine of (process.env.BROWSER || 'chrome').split(',')) {
  try {
    await run(engine.trim())
  } catch (err) {
    console.error(engine, err.message)
    process.exitCode = 1
  }
}
