import {
  WebGLRenderer, Scene, DirectionalLight, HemisphereLight, PerspectiveCamera, Vector3,
  FogExp2, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, AdditiveBlending,
  MathUtils, Group
} from 'three'
import { aperture } from './aperture.js'
import { pilot } from './pilot.js'
import { landscape, dataField } from './landscape.js'
import { film } from './film.js'

import { SPAN, tracks, buildTransit, sparks } from './transit.js'
import { orbits } from './orbits.js'
import { lightField } from './light-field.js'

const {lerp,smoothstep}=MathUtils
// Hand-tuned angles for the seven inspection moves. The camera returns to
// the track before entering each portal so the sweep is reversible.
const yaw = [ .48, -.86, .61, -.75, .98, -.96, .84 ]
const pitch = [ .23, .4, .34, .5, -.34, .17, .56 ]
const side = [0, 1, -1, 1, -1, -1, 1]

function atmosphere(low){
  const count=low?1100:2800
  const p=[]
  for(let i=0;i<count;i++)p.push((Math.random()-.5)*32,(Math.random()-.5)*19,3-Math.random()*37)
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(p,3))
  const material=new ShaderMaterial({
    uniforms:{time:{value:0},pixel:{value:1}},
    transparent:true,blending:AdditiveBlending,depthWrite:false,
    vertexShader:`
      uniform float time,pixel;
      varying float strength,seed;
      void main(){
        seed=fract(position.x*125.87);
        vec3 p=position+vec3(.16*sin(time*.27+position.y),.16*cos(time*.33+position.x),0.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        strength=(.25+.75*seed)*(.74+.26*sin(time+position.x*18.))*(1.-smoothstep(8.,35.,-mv.z));
        gl_PointSize=clamp(pixel*(17.+seed*21.)/(-mv.z),1.,6.);
      }`,
    fragmentShader:`
      varying float strength,seed;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=1.-smoothstep(0.,.5,length(p));
        gl_FragColor=vec4(seed>.91?vec3(1.,.22,.05):vec3(.53,.61,.7),strength*a*a*.56);
      }`
  })
  const dust=new Points(geometry,material)
  dust.frustumCulled=false
  return dust
}

function disposeTree(root){
  const assets=new Set()
  root.traverse(obj=>{
    if(obj.isInstancedMesh)assets.add(obj)
    if(obj.geometry)assets.add(obj.geometry)
    for(const mat of [obj.material].flat()){
      if(mat?.map)assets.add(mat.map)
      if(mat)assets.add(mat)
    }
  })
  assets.forEach(asset=>asset.dispose())
}

export function createScene(canvas,context){
  const low=matchMedia('(max-width:760px), (pointer:coarse)').matches || navigator.hardwareConcurrency<=4
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:false,powerPreference:'high-performance'})
  renderer.setClearColor(0,0)
  const scene=new Scene()
  scene.fog=new FogExp2(0x0a0c11,.038)
  const camera=new PerspectiveCamera(42,1,.08,102)
  const post=film(renderer,low)
  const dust=atmosphere(low)
  scene.add(dust,new HemisphereLight(0xdde8ff,0xa27d6b,1.05))
  for(const [x,y,z,c,power] of [[-5,6,3,0xfffaff,3.8],[5,4,-3,0xb5cfff,5],[2,-3,2,0xff733b,1.45]]){
    const light=new DirectionalLight(c,power)
    light.position.set(x,y,z)
    scene.add(light)
  }
  const transit=buildTransit(low)
  const plume=sparks(low)
  const rings=orbits(low)
  scene.add(transit.group,plume.trails,rings.group)
  transit.group.visible=false
  const field=lightField(low)
  scene.add(field.group)
  function mount(unit) {
    const pivot=new Group()
    pivot.add(unit.group)
    scene.add(pivot)
    return {group:pivot, update:unit.update}
  }
  const units=[mount(aperture(low))]
  const guide=pilot(low)
  const land=landscape(low), signals=dataField(low)
  scene.add(land.group,signals.mesh)
  const rig=new Group()
  rig.add(guide.group)
  scene.add(rig)
  let factory,disposed=false
  const instruments=import('./instruments.js').then(({createInstrument})=>{factory=createInstrument})
  let width,height,mobile,ratio,quality=1
  function resize(){
    width=innerWidth
    height=innerHeight
    mobile=width<=760
    ratio=Math.min(devicePixelRatio,low?1.32:1.55,Math.sqrt((low?850000:2250000)/(width*height)))*quality
    const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio))
    renderer.setSize(w,h,false)
    post.resize(w,h)
    camera.aspect=width/height
    rings.quality(quality,ratio)
    field.quality(quality,ratio)
    dust.material.uniforms.pixel.value=ratio
    dust.geometry.setDrawRange(0,Math.floor(dust.geometry.attributes.position.count*quality))
  }
  resize()
  const loaded=Promise.all([instruments,post.prepare(scene,camera)])
  const axis = new Vector3()
  const eye = new Vector3()
  const look = new Vector3()
  const offset = new Vector3()
  let lastUnit=-1
  function render(t,pos,px,py,hover,opening,velocity,inspect){
    if(disposed)return
    const leg=Math.min(6,Math.floor(pos))
    const f=pos-leg
    const energy=Math.abs(velocity)
    const beat=smoothstep(f,.012,.485)
    const close=smoothstep(f,.08,.315)
    const leave=smoothstep(f,.43,.55)
    const dive=smoothstep(f,.46,.625)
    const arrive=smoothstep(f,.748,.945)
    const rush=smoothstep(f,.56,.655)*(1-smoothstep(f,.715,.805))
    const passage=smoothstep(f,.47,.585)*(1-smoothstep(f,.745,.84))
    const end=leg===6?smoothstep(f,.757,.949):0
    // Accelerate after clearing the exhibit, with a slow push at either end.
    const distance=12*dive+(SPAN-24)*smoothstep(f,.60,.773)+12*arrive
    const track=tracks[leg]
    const q=distance/SPAN
    const depth=SPAN*leg+distance
    track.getPoint(q,axis)
    axis.z-=SPAN*leg
    track.getTangent(q,look)
    const aspect=width/height
    const stageRadius=mobile?Math.min(.39*aspect,.2):Math.min(.236*aspect,.347)
    const scale=stageRadius*8.6*Math.tan(21*Math.PI/180)
    const targetRadius=mobile?Math.min(.422*aspect,.285):Math.min(.395*aspect,.405)
    const maxZoom=8.6*stageRadius/targetRadius
    const sweep=Math.sin(beat*Math.PI)
    const distanceToSubject=lerp(8.6,maxZoom,close)*(1+.082*sweep)
    const azimuth=yaw[leg]*sweep
    const elevation=pitch[leg]*sweep
    const sway=1-smoothstep(f,.38,.52)+arrive
    offset.setFromSphericalCoords(distanceToSubject,Math.PI*.5-elevation,azimuth)
    eye.copy(offset)
    eye.z-=8.6
    eye.multiplyScalar(1-leave)
    // Dive through the opening iris, then bank around the sides of the other instruments.
    const bypass=smoothstep(f,.424,.558)*(1-smoothstep(f,.56,.643))
    eye.x+=side[leg]*scale*3.18*bypass
    eye.y+=side[leg]*scale*.75*bypass
    eye.z+=opening*5
    camera.position.copy(axis).add(eye)
    camera.position.x+=px*.25*sway
    camera.position.y+=py*.17*sway
    look.multiplyScalar(8.6)
    look.sub(eye)
    look.add(camera.position)
    // Outgoing objects pass just outside the frustum, avoiding a scale-to-zero cut.
    look.x+=eye.x*leave*.84
    look.y+=eye.y*leave*.84
    camera.lookAt(look)
    const bank=mobile?.64:1
    camera.rotateZ(bank*(opening*.48+Math.sin(beat*Math.PI*2)*.13+
      rush*(.16*Math.cos(q*5+leg*1.5)+.09*velocity)+side[leg]*bypass*.17))
    camera.fov=42+20*dive*(1-arrive)+rush*(13+energy*10)-sweep*2
    const centered=close*(1-smoothstep(f,.77,.975))+end
    const cx=lerp(mobile?.5:.716,.5,Math.min(1,centered))
    const cy=lerp(mobile?.3:.5,.5,Math.min(1,centered))
    camera.setViewOffset(width,height,(.5-cx)*width,(.5-cy)*height,width,height)

    const launch=smoothstep(pos,.055,.232)
    const reveal=smoothstep(pos,.07,.224)
    land.update(t,reveal,mobile)
    rig.visible=launch<1
    if(rig.visible){
      rig.position.set(0,0,-8.6)
      rig.rotation.set(inspect.pitch,inspect.yaw,0,'YXZ')
      rig.scale.setScalar(scale*(mobile?.88:.94))
      guide.update(t,px,py,inspect.open,launch,opening)
    }
    const index=distance<SPAN*.5?leg:leg+1
    const incoming=index>leg
    const visible=index<7 && (incoming?distance>SPAN-42:distance<16)
    if(lastUnit>=0 && (!visible || index!==lastUnit))units[lastUnit].group.visible=false
    if(visible){
      if(!units[index]){
        units[index]=mount(factory(index,low))
      }
      const unit=units[index]
      lastUnit=index
      unit.group.visible=index!==0 || reveal>0
      unit.group.position.set(0,0,-SPAN*index-8.6-(index===0?9*(1-reveal):0))
      const manual=incoming?0:1-smoothstep(f,.035,.16)
      const unfold=index===0?0:inspect.open*manual
      const turn=Math.atan2(Math.sin(inspect.yaw),Math.cos(inspect.yaw))
      unit.group.rotation.set(inspect.pitch*manual, turn*manual,0,'YXZ')
      unit.group.scale.setScalar(scale*(index===0?Math.max(.001,reveal):1.07)*(1-unfold*.14))
      const focus=incoming?smoothstep(f,.76,.93):1-smoothstep(f,.51,.63)
      const pose=incoming?0:lerp(beat,.56,unfold)
      unit.update(t,focus,hover,pose,energy+unfold*.45)
      rings.group.position.copy(unit.group.position)
      rings.group.scale.setScalar(scale)
      rings.update(t,index,pose,energy,(1-passage)*reveal)
      field.orbit.position.copy(unit.group.position)
      field.orbit.scale.setScalar(scale)
      field.orbit.quaternion.copy(unit.group.quaternion)
    }
    rings.group.visible=visible && passage<.992 && reveal>0
    signals.update(t,index,visible?1-passage:0,scale)
    signals.mesh.position.set(0,0,-SPAN*index-11.2)
    field.update(t,visible?(1-passage)*reveal:0,end,energy,px,py,SPAN*7,aspect)
    dust.position.copy(axis)
    dust.material.uniforms.time.value=t
    transit.update(leg,t,passage,rush)
    plume.update(t,depth,passage*.8+energy*.19,rush*(.24+energy*.76)+energy*.12)
    post.render(scene,camera,t,cx,cy,end,rush,energy,leg,passage,1-reveal,px,py,pos)
  }
  return {render,resize,loaded,
    reduce(){
      if(quality<=.64)return
      quality=Math.max(.62,quality*.8)
      resize()
    },
    dispose(){
      disposed=true
      disposeTree(scene)
      post.dispose()
      renderer.dispose()
    }
  }
}
