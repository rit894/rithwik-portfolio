import { controls } from './controls.js'

const $ = query => document.querySelector(query)
const root = document.documentElement
const canvas = $('#world')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const sections = [...document.querySelectorAll('[data-stop]')]
// Some WebKit hosts omit links from the default tab sequence.
for(const link of document.links)link.tabIndex=0
const names = ['RV-01 · Pilot','Lens assembly','Score register','Depth field','Repair matrix','Signal spectrum','Compute stack','First light']
const nav = [...document.querySelectorAll('#nav a')]
const disposeControls = controls()
let disposeMotion, run = 0, current = -1
const band = $('.rail i')
const explore = $('.explore')
const two = n => String(n).padStart(2,'0')

function updateChrome(){
  const place = sections.findLastIndex(section=>section.getBoundingClientRect().top<=innerHeight*.44)
  const i=Math.max(place,0)
  document.body.classList.toggle('between',Math.abs(sections[i].offsetTop-scrollY)>12)
  band.style.transform='scaleY('+(.125+.875*scrollY/Math.max(1,root.scrollHeight-innerHeight))+')'
  if(current===i)return
  current=i
  $('.rail span').textContent=two(i+1)
  $('.caption span').textContent='Fig. '+two(i+1)
  $('.caption b').textContent=names[i]
  explore.href='#'+sections[(i+1)%sections.length].id
  $('.explore b').textContent=i===7?'Back to top':i?'Continue':'Scroll to explore'
  $('.explore svg').style.rotate=i===7?'180deg':'0deg'
  for(const a of nav){
    if(a.hash==='#'+sections[i===3||i===4?2:i].id)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
function progress(percent){
  $('#loader i').style.transform='scaleX('+percent/100+')'
  $('#loader span').textContent=two(percent)+'%'
}
function ready(){
  progress(100)
  root.classList.remove('loading')
  document.body.classList.add('is-ready')
  updateChrome()
}
function reset(){
  ++run
  disposeMotion?.()
  disposeMotion=null
  root.dataset.mode='static'
  ready()
}
async function start(){
  const id=++run
  if(motion.matches)return reset()
  try{
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'})
    if(!gl)return reset()
    progress(20)
    const [scene,animation]=await Promise.all([import('./world/scene.js'),import('./motion.js')])
    if(id!==run)return
    progress(65)
    const world=scene.createScene(canvas,gl)
    disposeMotion=()=>world.dispose()
    await world.loaded
    if(id!==run)return
    progress(91)
    disposeMotion=animation.travel(sections,world,reset)
    root.dataset.mode='webgl'
    ready()
  }catch(error){
    console.warn('Using static portfolio.',error)
    if(id===run)reset()
  }
}
function preference(){reset();if(!motion.matches)start()}
function lost(e){e.preventDefault();reset()}
function cleanup(){
  reset()
  disposeControls()
  removeEventListener('scroll',updateChrome)
  motion.removeEventListener('change',preference)
  canvas.removeEventListener('webglcontextlost',lost)
  canvas.removeEventListener('webglcontextrestored',start)
}
addEventListener('scroll',updateChrome,{passive:true})
motion.addEventListener('change',preference)
canvas.addEventListener('webglcontextlost',lost)
canvas.addEventListener('webglcontextrestored',start)
addEventListener('pagehide',e=>{if(!e.persisted)cleanup()})
if(import.meta.hot)import.meta.hot.dispose(cleanup)
if(location.hash==='#projects')location.replace('#aum-sync')
if(location.hash==='#profile')location.replace('#about')
// Keep old project bookmarks working after grouping the projects.
const entry=[...document.querySelectorAll('[data-entry]')].find(el=>'#'+el.dataset.entry===location.hash)
if(entry && !sections.some(section=>'#'+section.id===location.hash)){
  location.replace('#'+entry.closest('[data-stop]').id)
  if(entry.matches('button'))entry.click()
  else entry.open=true
}
start()
