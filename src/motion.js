import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { inspection } from './inspection.js'

gsap.registerPlugin(ScrollTrigger)

const smooth = (n,a,b) => {
  const x = Math.min(1,Math.max(0,(n-a)/(b-a)))
  return x*x*(3-2*x)
}

// Each stop has a reading interval, a close-up, and the trip to the next stop.
// The reading interval expands with the actual copy (notably on small screens).
export function travel(sections,world,fail){
  const events = new AbortController()
  const listen = (el,name,fn) => el.addEventListener(name,fn,{signal:events.signal,passive:true})
  const root = document.documentElement
  const inspect = inspection(events.signal)
  const shots = sections.map(el=>el.querySelector('.intro-copy,.location-copy'))
  const hud = document.querySelector('.viewfinder')
  const title = hud.querySelector('b')
  const chapter = hud.querySelector('small')
  const names = sections.map(el=>el.querySelector('h1,h2').textContent.replace(/\.$/,''))
  const timeline = document.querySelector('.rail')
  const stages = ['Aperture','Optics',...names.slice(2)]
  const original = Math.max(0,sections.findLastIndex(el=>el.offsetTop<=scrollY+1))
  const before = scrollY-sections[original].offsetTop

  root.classList.add('journey')
  const lenis = new Lenis({lerp:.092,autoRaf:false,anchors:false,allowNestedScroll:true})
  lenis.on('scroll',ScrollTrigger.update)
  let offsets,extra,runways
  function measure(){
    offsets=sections.map(el=>el.offsetTop)
    extra=sections.map(el=>Math.max(0,el.offsetHeight-innerHeight))
    runways=sections.slice(0,-1).map((_,i)=>Math.max(1,offsets[i+1]-offsets[i]-extra[i]))
    lenis.resize()
    world.resize()
  }
  measure()
  const jumpTo = i=>lenis.scrollTo(offsets[i],{immediate:true,force:true})
  const initial = sections.findIndex(el=>'#'+el.id===location.hash)
  if(initial>=0 && (scrollY===0 || Math.abs(sections[initial].offsetTop-scrollY)>innerHeight)){
    jumpTo(initial)
  }else if(original>0){
    lenis.scrollTo(offsets[original]+before,{immediate:true,force:true})
  }
  const observer=new ResizeObserver(measure)
  observer.observe(document.querySelector('main'))
  listen(window,'resize',measure)
  // Let normal links jump straight to their fragment. A deliberate click on
  // Continue plays the next flight, with a steady speed through the bends.
  const cancelFlight=()=>{
    if(lenis.isScrolling==='smooth')lenis.scrollTo(scrollY,{immediate:true,force:true})
  }
  // Drive the same measured scroll path used by manual navigation. The tour
  // spends extra time on long mobile sections before accelerating into a bend.
  const play=document.querySelector('#tour')
  const pause=document.querySelector('#pause-tour')
  let touring=false, elapsed=0, step=0
  function stopTour(){
    touring=false
    pause.hidden=true
    pause.classList.remove('paused')
    pause.textContent='Pause tour'
  }
  listen(play,'click',()=>{
    cancelFlight()
    step=0
    elapsed=0
    touring=true
    pause.hidden=false
    pause.classList.remove('paused')
    pause.textContent='Pause tour'
    pause.focus({preventScroll:true})
  })
  listen(pause,'click',()=>{
    touring=!touring
    pause.classList.toggle('paused',!touring)
    pause.textContent=touring?'Pause tour':'Resume tour'
  })
  function interrupt(e){
    if(pause.hidden || e.target.closest?.('#tour,#pause-tour,#sound'))return
    stopTour()
  }
  for(const name of ['pointerdown','click'])listen(document,name,interrupt)
  listen(window,'wheel',stopTour)
  listen(window,'touchmove',stopTour)
  listen(window,'popstate',stopTour)
  listen(window,'keydown',e=>{
    if(['Escape','Tab','Home','End','PageUp','PageDown','ArrowUp','ArrowDown'].includes(e.key))stopTour()
  })
  function advance(dt){
    elapsed+=dt
    const read=(step===0?.85:2.6)+extra[step]/160
    const duration=2.55
    const f=Math.min(1,Math.max(0,(elapsed-read)/duration))
    const distance=extra[step]*smooth(elapsed,.35,read)+runways[step]*(f-.043*Math.sin(f*2*Math.PI))
    lenis.scrollTo(offsets[step]+distance,{immediate:true,force:true})
    if(f>=1){
      elapsed=0
      step++
      if(step===sections.length-1){
        stopTour()
        history.replaceState(null,'','#contact')
        sections[step].querySelector('a')?.focus({preventScroll:true})
      }
    }
  }
  listen(window,'popstate',cancelFlight)
  listen(window,'keydown',e=>{
    if(['Tab','Home','End','PageUp','PageDown','ArrowDown','ArrowUp',' '].includes(e.key))cancelFlight()
  })
  document.addEventListener('click',e=>{
    if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return
    const link=e.target.closest('a[href^="#"]')
    if(!link)return
    const i=sections.findIndex(el=>'#'+el.id===link.hash)
    if(i<0)return
    cancelFlight()
    if(!link.matches('.explore') || i===0 || offsets[i]<=scrollY){
      document.querySelector('#world').animate([{opacity:.2},{opacity:1}],{duration:440,easing:'ease-out'})
      return
    }
    e.preventDefault()
    const destination=link.hash
    const portion=Math.min(1,(offsets[i]-scrollY)/(offsets[i]-offsets[i-1]))
    lenis.scrollTo(offsets[i],{
      duration:.35+portion*1.75,
      easing:x=>x-Math.sin(2*Math.PI*x)*.032,
      onComplete:()=>history.pushState(null,'',destination)
    })
  },{signal:events.signal})
  // Keep Tab navigation usable even if the previous view has already faded out.
  listen(document,'focusin',e=>{
    const stop=e.target.closest('[data-stop]')
    if(!stop || !e.target.matches(':focus-visible'))return
    const i=sections.indexOf(stop)
    const y=e.target.getBoundingClientRect().top
    if(scrollY>offsets[i]+extra[i]+12 || y<72 || y>innerHeight-90){
      const dy=extra[i]?Math.min(extra[i],Math.max(0,e.target.offsetTop-innerHeight*.55)):0
      lenis.scrollTo(offsets[i]+dy,{immediate:true,force:true})
    }
  })
  const playhead={opening:scrollY<10?1:0}
  const animations=gsap.context(()=>{
    if(playhead.opening){
      gsap.to(playhead,{opening:0,duration:2.25,ease:'power3.out'})
      gsap.from('.intro-copy > *',{y:26,opacity:0,duration:.86,stagger:.07,ease:'power3.out',delay:.15,clearProps:'opacity,transform'})
    }
  })
  const pending = new Set(sections.slice(1))
  function reveal(){
    for(const section of pending){
      const i=sections.indexOf(section)
      if(offsets[i]-scrollY>innerHeight*.9 || scrollY>offsets[i]+extra[i]+innerHeight)continue
      pending.delete(section)
      animations.add(()=>gsap.from(section.querySelectorAll('[data-reveal]'),{
        y:24,opacity:0,stagger:.055,duration:.65,ease:'power3.out',clearProps:'transform,opacity'
      }))
    }
  }
  const trigger=ScrollTrigger.create({start:0,end:'max',onUpdate:reveal,onRefresh:reveal})
  reveal()

  let x=0,y=0,px=0,py=0,desired=0,hover=0
  listen(window,'pointermove',e=>{
    if(e.pointerType==='touch')return
    x=e.clientX/innerWidth*2-1
    y=1-e.clientY/innerHeight*2
    desired=e.target.closest('.project .location-copy,.work') || (x>.06 && x<.85 && Math.abs(y)<.66)?1:0
  })
  listen(document,'pointerleave',()=>{x=y=desired=0})

  let last=0,frames=0,total=0,prior=scrollY,velocity=0,previousStop=-1,previousPos=-1
  function compose(i,f){
    if(i!==previousStop){
      if(previousStop!==-1){
        const old=shots[previousStop]
        old.style.removeProperty('transform')
        old.style.removeProperty('opacity')
        old.style.removeProperty('pointer-events')
      }
      title.textContent=stages[i]
      chapter.textContent='0'+(i+1)+' / 08'
      previousStop=i
    }
    // Hide the next page until the camera clears the tunnel, even on short swipes.
    for(let n=0;n<shots.length;n++){
      if(n===i)continue
      const opacity=n===i+1 ? String(smooth(f,.78,.96)) : ''
      if(shots[n].style.opacity!==opacity)shots[n].style.opacity=opacity
    }
    const copy=shots[i]
    // Compensate for native scroll just long enough for the outgoing type to lift away.
    const lift=smooth(f,.015,.205)
    const shift=f*(runways[i]||0)-lift*innerHeight*.105
    copy.style.transform=f>0 && lift<1?'translate3d(0,'+shift+'px,0) scale('+(1-.09*lift)+')':''
    copy.style.opacity=String(1-lift)
    copy.style.pointerEvents=lift>.92?'none':''
    hud.style.opacity=String(smooth(f,.185,.285)*(1-smooth(f,.45,.555)))
    hud.style.setProperty('--scrub',String(smooth(f,.13,.5)))
    timeline.style.setProperty('--travel',String((i+f)/7))
    document.body.classList.toggle('in-flight',f>.18&&f<.84)
  }
  function frame(time){
    if(document.hidden)return
    lenis.raf(time*1000)
    const dt=Math.max(.001,Math.min(.1,time-last))
    last=time
    if(touring)advance(dt)
    if(dt>.002 && !playhead.opening){
      frames++
      total+=dt
      if(frames===55){
        if(total/frames>.022)world.reduce()
        total=frames=0
      }
    }
    const a=1-Math.exp(-dt*5)
    px+=(x-px)*a
    py+=(y-py)*a
    hover+=(desired-hover)*a
    const top=Math.max(0,scrollY)
    const index=Math.max(0,offsets.findLastIndex(n=>n<=top))
    const fraction=runways[index]?Math.max(0,(top-offsets[index]-extra[index])/runways[index]):0
    const pos=Math.min(7,index+fraction)
    const speed=Math.max(-1,Math.min(1,(top-prior)/(dt*innerHeight*2.1)))
    velocity+=(speed-velocity)*(1-Math.exp(-dt*(Math.abs(speed)>Math.abs(velocity)?14:5)))
    prior=top
    if(pos!==previousPos){
      compose(index,fraction)
      previousPos=pos
    }
    try{
      const pose=inspect.update(dt,index,fraction,top-offsets[index])
      world.render(time,pos,px,py,hover,playhead.opening,velocity,pose)
    }catch(error){
      console.warn('WebGL unavailable',error)
      fail()
    }
  }
  gsap.ticker.add(frame)
  return ()=>{
    stopTour()
    gsap.ticker.remove(frame)
    events.abort()
    observer.disconnect()
    trigger.kill()
    animations.revert()
    lenis.destroy()
    world.dispose()
    root.classList.remove('journey')
    document.body.classList.remove('in-flight')
    for(const copy of shots){
      for(const property of ['transform','opacity','pointer-events'])copy.style.removeProperty(property)
    }
    if(previousStop>=0)window.scrollTo(0,sections[previousStop].offsetTop)
  }
}
