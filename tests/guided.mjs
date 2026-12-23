import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:960,height:600}})
  const errors = []
  page.on('pageerror', e=>errors.push(e.message))
  page.on('console', m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(process.env.URL || 'http://127.0.0.1:5173/')
  await page.click('#tour')
  await page.waitForFunction(()=>scrollY>70)
  await page.click('#pause-tour')
  const y=await page.evaluate(()=>scrollY)
  await page.waitForTimeout(500)
  assert.equal(await page.evaluate(()=>scrollY),y)
  await page.click('#pause-tour')
  await page.waitForFunction(start=>scrollY>start+20,y)
  await page.mouse.wheel(0,120)
  await page.locator('#pause-tour').waitFor({state:'hidden'})
  await page.keyboard.press('Home')
  await page.waitForFunction(()=>scrollY<2)
  await page.click('#tour')
  for(const id of ['about','aum-sync','hackathons','refix','research','skills','contact']){
    await page.waitForFunction(id=>Math.abs(document.getElementById(id).getBoundingClientRect().top)<5,id,{timeout:35000})
    console.log(id)
  }
  await page.locator('#pause-tour').waitFor({state:'hidden'})
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
