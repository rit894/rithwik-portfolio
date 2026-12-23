// Start Vite and run node tests/motion.mjs. Set URL for the production preview.
import { strict as assert } from 'node:assert'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const url = process.env.URL || 'http://127.0.0.1:5173'
const browser = await chromium.launch({ channel: 'chrome' })

async function inspect(name, width, height) {
  const mobile = name === 'mobile'
  const dir = '.verification/motion/' + name
  await mkdir(dir, { recursive: true })
  const context = await browser.newContext({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile,
    deviceScaleFactor: mobile ? 2 : 1, reducedMotion: 'no-preference'
  })
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  const errors = new Set()
  const report = { name, url, width, height, stops: [], frames: [], navigation: [] }
  page.on('pageerror', error => errors.add(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.add(message.text())
  })
  page.on('response', response => {
    if (response.status() >= 400) errors.add(response.status() + ' ' + response.url())
  })
  const capture = label => page.screenshot({ path: dir + '/' + label + '.png', scale: 'css' })
  const ready = async () => {
    await page.waitForSelector('html[data-mode="webgl"] body.is-ready', { state: 'attached' })
    await page.evaluate(() => document.fonts.ready.then(() => true))
  }
  async function arrived(id) {
    await page.waitForFunction(id => {
      const rect = document.getElementById(id).getBoundingClientRect()
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      return Math.abs(rect.top) <= 3 || (atEnd && rect.top > 0 && rect.top < innerHeight * .25)
    }, id)
    report.navigation.push(id)
  }
  const checkCanvas = async canvas => {
    const intact = await canvas.evaluate(el =>
      el.isConnected && document.querySelectorAll('canvas').length === 1 &&
      el === document.querySelector('canvas') && el.clientWidth > 0 && el.clientHeight > 0 &&
      document.documentElement.dataset.mode === 'webgl' && el.getContext('webgl2')?.isContextLost() === false)
    assert.ok(intact, 'WebGL canvas replaced, hidden or lost during travel')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Horizontal overflow')
  }

  try {
    const start = new URL(url)
    start.hash = ''
    await page.goto(start.href)
    await ready()
    const canvas = await page.locator('canvas').elementHandle()
    await page.waitForTimeout(2100)
    report.stops = await page.locator('[data-stop]').evaluateAll(nodes =>
      nodes.map(el => ({ id: el.id, top: el.getBoundingClientRect().top + scrollY })))
    const stops = report.stops
    assert.equal(stops.length, 8)
    await capture('intro')

    // Use absolute positions so each sample is repeatable even if copy wraps.
    async function seek(index, fraction, reverse = false) {
      const from = stops[index]
      const distance = stops[index + 1].top - from.top
      const top = Math.round(from.top + distance * fraction)
      await page.evaluate(top => scrollTo({ top, behavior: 'instant' }), top)
      await page.waitForFunction(top => Math.abs(scrollY - top) <= 2, top)
      await page.waitForTimeout(350)
      await checkCanvas(canvas)
      const label = (reverse ? 'back-' : '') + index + '-' + from.id + '-' + Math.round(fraction * 100)
      await capture(label)
      report.frames.push({ label, top })
    }
    for (let i = 0; i < stops.length - 1; i++) {
      const contentHeight = await page.locator('#'+stops[i].id).evaluate(el=>el.offsetHeight)
      const gap = (stops[i + 1].top - stops[i].top - contentHeight) / height
      if (Math.abs(gap - (mobile ? .8 : 1.1)) > .02) errors.add(stops[i].id + ' has incorrect tunnel spacing')
      const beats = mobile && ![0, 3, 6].includes(i) ? [.55] : [.33, .55, .72]
      for (const beat of beats) await seek(i, beat)
    }
    await page.keyboard.press('End')
    await arrived('contact')
    await page.waitForTimeout(850)
    await capture('contact')
    // Cross the same scene twice from opposite directions, then return to start.
    await seek(3, .72, true)
    await seek(3, .33, true)
    await seek(3, .55, true)
    await page.keyboard.press('Home')
    await arrived('intro')
    await checkCanvas(canvas)

    // Fail each navigation check independently to keep evidence for later anchors.
    for (const id of ['aum-sync', 'skills', 'contact']) {
      try {
        const link = page.locator('header a[href="#' + id + '"]')
        if (mobile) {
          if (!await link.isVisible()) await page.locator('button[aria-controls="nav"]').tap()
          await link.tap()
        } else if (id === 'skills') {
          const tabStops = await page.locator('a[href],button,summary,[tabindex]').count()
          for (let i = 0; i <= tabStops && !await link.evaluate(el => el === document.activeElement); i++) {
            await page.keyboard.press('Tab')
          }
          assert.ok(await link.evaluate(el => el === document.activeElement), 'Skills link unreachable by Tab')
          await page.keyboard.press('Enter')
        } else {
          await link.click()
        }
        await arrived(id)
        await checkCanvas(canvas)
      } catch (error) {
        errors.add(id + ' navigation failed. ' + error.message)
        await capture('failed-' + id)
      }
    }
    await page.keyboard.press('Home')
    await arrived('intro')
    await checkCanvas(canvas)
    await capture('return')

    // Navigate via a fresh document to catch shifts during WebGL initialization.
    await page.goto('about:blank')
    await page.goto(new URL('#depthwizard', url).href)
    await ready()
    await page.waitForTimeout(550)
    await arrived('aum-sync')
    assert.equal(await page.locator('dialog[open] h2').innerText(), 'DepthWizard')
    await capture('deep-link')
  } catch (error) {
    errors.add(error.message)
    await capture('failure').catch(() => {})
  } finally {
    report.errors = [...errors]
    await writeFile(dir + '/report.json', JSON.stringify(report, null, 2))
    console.log(name, report.frames.length, 'frames', errors.size ? report.errors : 'OK')
    if (errors.size) process.exitCode = 1
    await context.close()
  }
}

try {
  await inspect('desktop', 1366, 768)
  await inspect('mobile', 390, 844)
} finally {
  await browser.close()
}
