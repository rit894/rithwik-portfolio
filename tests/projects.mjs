import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({channel:'chrome'})
const url = process.env.URL || 'http://127.0.0.1:5173/'
try {
  for (const width of [1366,390,320]) {
    const page=await browser.newPage({
      viewport:{width,height:width===1366?768:844},deviceScaleFactor:.65,
      reducedMotion:width===320?'reduce':'no-preference'
    })
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(url)
    await page.waitForSelector('body.is-ready')
    page.setDefaultTimeout(6000)
    assert.equal(await page.locator('[data-stop]').count(),8)
    const ids=await page.locator('button[data-entry]').evaluateAll(all=>all.map(b=>b.dataset.entry))
    assert.equal(new Set(ids).size,11)
    assert.equal(await page.locator('.portfolio-entries a').count(),2)
    for(const section of ['aum-sync','hackathons','refix','research']){
      await page.evaluate(id=>location.hash=id,section)
      await page.waitForFunction(id=>Math.abs(document.getElementById(id).getBoundingClientRect().top)<3,section)
      await page.waitForTimeout(850)
      await page.screenshot({path:'.verification/'+section+width+'.jpg'})
      const buttons=page.locator('#'+section+' button[data-entry]')
      for(const button of await buttons.all()){
        const name=await button.locator('.entry-name').textContent()
        await button.click()
        const dialog=page.locator('dialog[open]')
        assert.equal(await dialog.locator('h2').textContent(),name)
        assert.ok(await dialog.evaluate(el=>el.clientWidth>=el.scrollWidth-1))
        if(name==='WarmRoute'){
          await page.waitForTimeout(340)
          await page.screenshot({path:'.verification/details'+width+'.jpg'})
          await dialog.locator('button').click()
        }else await page.keyboard.press('Escape')
        await dialog.waitFor({state:'hidden'})
      }
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    }
    assert.deepEqual(errors,[])
    console.log(width,'all entries passed')
    await page.close()
  }
}finally{await browser.close()}
