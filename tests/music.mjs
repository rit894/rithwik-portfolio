import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:960,height:600}})
  const errors = []
  page.on('pageerror', error=>errors.push(error.message))
  await page.addInitScript(()=>{
    const Context=window.AudioContext
    window.AudioContext=class extends Context {
      constructor(...args){super(...args); window.audio=this}
    }
  })
  await page.goto(process.env.URL || 'http://127.0.0.1:5173/')
  await page.waitForSelector('html[data-mode=webgl]',{timeout:10000})
  const status=async state=>page.waitForFunction(s=>window.audio?.state===s,state,{timeout:3500})
  assert.equal(await page.evaluate(()=>!!window.audio),false)
  await page.click('#tour')
  await status('running')
  await page.click('#sound')
  await status('suspended')
  await page.keyboard.press('Escape')
  await page.keyboard.press('Home')
  await page.waitForFunction(()=>scrollY<2)
  await page.click('#tour')
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false')
  await page.click('#sound')
  await status('running')
  await page.click('#sound')
  await status('suspended')
  await page.keyboard.press('Escape')
  assert.deepEqual(errors,[])
  // Render the score independently of the visitor's speaker volume.
  const result=await page.evaluate(async ()=>{
    const {score,bar,bars}=await import('/src/music.js')
    const ctx=new OfflineAudioContext(2,Math.ceil(24000*(bars+1)*bar),24000)
    const output=ctx.createGain()
    output.gain.value=.72
    output.connect(ctx.destination)
    const play=score(ctx,output)
    for(let i=0;i<=bars;i++)play(i,i*bar)
    const audio=await ctx.startRendering()
    let peak=0, minRms=1, maxRms=0
    for(let c=0;c<2;c++){
      const channel=audio.getChannelData(c)
      for(let j=0;j<channel.length;j+=12000){
        let energy=0
        for(let i=j;i<j+12000;i++){
          peak=Math.max(peak,Math.abs(channel[i]))
          energy+=channel[i]**2
        }
        minRms=Math.min(minRms,Math.sqrt(energy/12000))
        maxRms=Math.max(maxRms,Math.sqrt(energy/12000))
      }
    }
    return {peak,minRms,maxRms}
  })
  console.log(result)
  assert.ok(result.peak<1 && result.minRms>.001 && result.maxRms>2*result.minRms)
} finally {
  await browser.close()
}
