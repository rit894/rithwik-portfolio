import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? { width:390, height:844 } : { width:1280, height:760 },
      isMobile:mobile, hasTouch:mobile, reducedMotion:'no-preference'
    })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
    await page.goto(process.env.URL || 'http://127.0.0.1:5173')
    const button = page.locator('#inspect')
    await button.waitFor()
    await page.waitForTimeout(2300)
    const check = async open => assert.equal(await button.getAttribute('aria-pressed'), String(open))
    if (!mobile) {
      const {x,y,width,height} = await button.boundingBox()
      await page.mouse.move(x+width/2,y+height/2)
      await page.mouse.down()
      await page.mouse.move(x+width*.8,y+height*.7,{ steps:8 })
      await page.mouse.up()
      await check(false)
    }
    for (const id of ['intro','about','aum-sync','hackathons','refix','research','skills']) {
      await page.evaluate(id => {location.hash=id},id)
      await page.waitForFunction(id => Math.abs(document.getElementById(id).getBoundingClientRect().top)<2,id)
      await page.waitForFunction(() => document.querySelector('#inspect').getAttribute('aria-pressed')==='false')
      if (mobile) await button.tap()
      else await button.press('Enter')
      await check(true)
      if (!mobile) await button.press('ArrowRight')
      if (id === 'intro') {
        await page.waitForTimeout(1000)
        await page.screenshot({path:'.verification/inspect-'+(mobile?'mobile':'desktop')+'.png'})
        await button.press('Escape')
        await check(false)
      }
    }
    await page.evaluate(() => {location.hash='contact'})
    await button.waitFor({state:'hidden'})
    assert.equal(await page.locator('html').getAttribute('data-mode'),'webgl')
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForSelector('html[data-mode=static]')
    await button.waitFor({state:'hidden'})
    assert.deepEqual(errors,[])
    console.log(mobile?'Mobile':'Desktop','inspection controls passed')
    await page.close()
  }
} finally {
  await browser.close()
}
