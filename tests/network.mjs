import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
await mkdir('.verification',{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
const url=process.env.URL||'http://127.0.0.1:4173'
try{
  const page=await browser.newPage({viewport:{width:1366,height:768}})
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true})
  await cdp.send('Network.emulateNetworkConditions',{
    offline:false,latency:40,downloadThroughput:10e6/8,uploadThroughput:2e6/8
  })
  await page.goto(url,{waitUntil:'domcontentloaded'})
  await page.waitForSelector('body.is-ready',{state:'attached'})
  console.log('Chrome 10 Mbps, 40 ms latency, cold cache',await page.evaluate(()=>({
    readyMs:Math.round(performance.now()),mode:document.documentElement.dataset.mode,
    sizes:performance.getEntriesByType('resource').map(e=>[e.name.split('/').pop(),e.transferSize])
  })))
  const fallback=await browser.newPage({javaScriptEnabled:false,viewport:{width:360,height:720}})
  await fallback.goto(url)
  if(await fallback.locator('main section').count()!==8)throw Error('Missing HTML content')
  await fallback.screenshot({path:'.verification/noscript.png'})
  console.log('All eight locations in the JavaScript-disabled document')
}finally{await browser.close()}
