import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

// Record the actual site, including loading, the intro move and all seven transitions.
const url = process.env.URL || 'http://127.0.0.1:5173'
const browser = await chromium.launch({channel: 'chrome'})
try {
  const size = { width:1280, height:720 }
  await mkdir('.verification', {recursive:true})
  const context = await browser.newContext({
    viewport:size, recordVideo:{dir:'.verification/video',size}
  })
  const page = await context.newPage()
  const capture = page.video()
  await page.goto(url)
  await page.waitForSelector('body.is-ready',{state:'attached'})
  await page.waitForTimeout(2850)
  for(const stop of (await page.locator('[data-stop]').all()).slice(1)){
    await stop.evaluate(el=>new Promise(resolve=>{
      const from=scrollY, delta=el.offsetTop-from
      const start=performance.now()
      const move=now=>{
        const progress=Math.max(0,Math.min(1,(now-start)/5450))
        scrollTo(0,from+delta*(progress-Math.sin(progress*2*Math.PI)*.032))
        if(progress===1)resolve()
        else requestAnimationFrame(move)
      }
      requestAnimationFrame(move)
    }))
    await page.waitForTimeout(1500)
  }
  await context.close()
  await capture.saveAs('.verification/Parallax-Flight.webm')
  await capture.delete()
}finally{
  await browser.close()
}
