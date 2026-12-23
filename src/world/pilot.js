import {
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, ShaderMaterial,
  CylinderGeometry, SphereGeometry, PlaneGeometry, Color,
  AdditiveBlending, DoubleSide, CanvasTexture, SRGBColorSpace
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Bake rigid parts sharing a finish into one draw call per joint.
function weld(joint) {
  const batches = new Map()
  for (const part of joint.children) {
    if (!part.isMesh || part.material.isShaderMaterial) continue
    if (!batches.has(part.material)) batches.set(part.material, [])
    batches.get(part.material).push(part)
  }
  for (const [material, parts] of batches) {
    if (parts.length < 2) continue
    const shapes = parts.map(part => {
      part.updateMatrix()
      const geo = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry
      geo.applyMatrix4(part.matrix)
      joint.remove(part)
      return geo
    })
    joint.add(new Mesh(mergeGeometries(shapes), material))
    shapes.forEach(geo => geo.dispose())
  }
}

export function pilot(low){
  const group = new Group()
  const finish = (color,metalness=.22,roughness=.29) => new MeshStandardMaterial({color,metalness,roughness})
  const shell=finish(0xf4f7ff), rubber=finish(0x10131e,.18,.55)
  const orange=finish(0xff5308,.25), alloy=finish(0x636e83,.64), trim=finish(0x262f42,.48)
  const cyan=new MeshBasicMaterial({color:new Color(.055,2.4,4.2)})
  const ember=new MeshBasicMaterial({color:new Color(4,.25,.03)})
  const seg=low?20:36
  function place(parent,obj,x,y,z){
    parent.add(obj)
    obj.position.set(x,y,z)
    return obj
  }
  const joint=(p,x,y,z)=>place(p,new Group(),x,y,z)
  const mount=(p,g,m,x,y,z)=>place(p,new Mesh(g,m),x,y,z)
  const box=(p,m,x,y,z,w,h,d,r)=>mount(p,new RoundedBoxGeometry(w,h,d,low?2:4,r),m,x,y,z)
  const ball=(p,m,x,y,z,r)=>mount(p,new SphereGeometry(r,seg,seg/2),m,x,y,z)
  const drum=(p,m,x,y,z,r,h)=>mount(p,new CylinderGeometry(r,r,h,seg),m,x,y,z)
  const head=joint(group,0,.7,0)
  const body=joint(group,0,-.55,0)
  box(head,shell,0,0,0,2.16,1.58,1.56,.64)
  box(head,alloy,0,.008,.155,2.14,1.46,1.31,.58)
  box(head,rubber,0,.008,.24,2.11,1.415,1.34,.575)
  // The face is a curved display. Its normals drive the moving studio reflections.
  const display=new ShaderMaterial({
    uniforms:{time:{value:0},lookX:{value:0},lookY:{value:0},boost:{value:0}},
    vertexShader:`
      varying vec3 normalV,viewV;
      varying vec2 coord;
      void main(){
        coord=position.xy;
        normalV=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        viewV=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 normalV,viewV;
      varying vec2 coord;
      uniform float time,lookX,lookY,boost;
      void main(){
        vec3 n=normalize(normalV), v=normalize(viewV);
        vec3 r=reflect(-v,n);
        float edge=pow(1.-abs(dot(n,v)),2.);
        vec3 c=vec3(.002,.006,.014)+edge*vec3(.085,.17,.27);
        c+=vec3(.18,.26,.4)*smoothstep(.54,.91,r.y)*(.74+.26*r.x);
        c+=vec3(.34,.55,.8)*exp(-abs(r.x+.7+r.y*.32)*27.)*smoothstep(.05,.65,r.y);
        c+=vec3(.4,.08,.01)*pow(max(0.,dot(r,normalize(vec3(.8,-.4,.15)))),13.);
        float blink=smoothstep(.02,.14,abs(mod(time,4.3)-2.15));
        vec2 p=coord-vec2(lookX*.13,.018+lookY*.08);
        p.x=abs(p.x)-.36;
        float eye=length(vec2(p.x,max(0.,abs(p.y)-.107*blink)))-.097;
        eye=max(eye,abs(p.y)-(.014+.21*blink));
        float smile=length(vec2(max(0.,abs(p.x)-.103),p.y-.055+3.3*p.x*p.x))-.041;
        float d=mix(eye,smile,boost);
        float led=1.-smoothstep(-.008,.008,d);
        vec3 light=mix(vec3(.055,1.76,3.8),vec3(3.8,.47,.02),boost);
        c+=light*(led*(.9+.1*sin(coord.y*235.))+.18*exp(-abs(d)*13.));
        gl_FragColor=vec4(c,1.);
      }`
  })
  box(head,display,0,.01,.419,1.99,1.285,1.24,.54)
  for(const s of [-1,1]){
    for(const [x,r,h,m] of [[1.03,.44,.17,trim],[1.13,.37,.11,orange],[1.19,.306,.06,rubber],[1.23,.225,.04,shell],[1.26,.105,.04,alloy]]){
      drum(head,m,s*x,0,-.045,r,h).rotation.z=Math.PI/2
    }
    for(let i=0;i<3;i++) box(head,rubber,s*.3,.795,-.21+i*.09,.26,.018,.036,.009)
    box(head,orange,s*.72,-.592,.498,.175,.057,.09,.024)
  }
  const aerial=joint(head,.78,.49,-.27)
  drum(aerial,trim,0,.21,0,.031,.5)
  drum(aerial,alloy,0,.045,0,.079,.23)
  ball(aerial,ember,0,.48,0,.075)
  drum(body,trim,0,.48,0,.37,.25)
  drum(body,orange,0,.43,0,.4,.06)
  box(body,rubber,0,0,0,1.11,.98,.84,.32)
  box(body,shell,0,.065,.044,1.2,.86,.92,.28)
  box(body,trim,0,-.08,-.57,1.26,.98,.54,.17)
  box(body,orange,0,.0,-.68,1.29,.58,.41,.13)
  box(body,trim,0,.05,.503,.74,.38,.07,.035)
  const panel=document.createElement('canvas')
  panel.width=256;panel.height=112
  const ink=panel.getContext('2d')
  ink.fillStyle='#11182a';ink.fillRect(0,0,256,112)
  ink.font='italic 900 78px Arial';ink.fillStyle='white';ink.fillText('R',23,84)
  ink.fillStyle='#ff5a14';ink.fillText('V',82,84)
  for(let i=0;i<3;i++) ink.fillRect(165+i*21,35,11,45)
  const badge=new CanvasTexture(panel)
  badge.colorSpace=SRGBColorSpace
  mount(body,new PlaneGeometry(.66,.294),new MeshBasicMaterial({map:badge}),0,.05,.541)
  const limbs=[]
  for(const s of [-1,1]){
    const arm=joint(body,s*.65,.22,0)
    ball(arm,trim,0,0,0,.22)
    drum(arm,orange,0,-.15,0,.216,.12)
    box(arm,shell,0,-.255,0,.41,.38,.43,.14)
    const elbow=joint(arm,0,-.51,0)
    ball(elbow,alloy,0,0,0,.177)
    box(elbow,shell,0,-.25,0,.402,.435,.409,.15)
    drum(elbow,rubber,0,-.46,0,.16,.12)
    const hand=joint(elbow,0,-.53,0)
    box(hand,trim,0,-.095,0,.35,.234,.21,.076)
    for(let k=-1;k<=1;k++){
      box(hand,rubber,k*.111,-.263,0,.097,.225,.145,.045).rotation.z=k*.12
      box(hand,shell,k*.119,-.323,.012,.095,.15,.147,.044).rotation.z=k*.12
    }
    box(hand,shell,-s*.2,-.134,.05,.127,.208,.146,.06).rotation.z=-s*.69
    const leg=joint(body,s*.311,-.428,0)
    ball(leg,alloy,0,-.04,0,.209)
    box(leg,trim,0,-.223,0,.4,.39,.45,.144)
    const boot=joint(leg,0,-.341,0)
    box(boot,shell,0,-.11,.053,.51,.44,.637,.147)
    box(boot,orange,0,-.26,.075,.518,.102,.636,.044)
    box(boot,rubber,0,-.345,.075,.524,.116,.646,.054)
    drum(boot,alloy,0,-.427,0,.181,.074)
    drum(boot,cyan,0,-.472,0,.121,.023)
    const plume=mount(boot,new CylinderGeometry(.123,.002,1,16),new ShaderMaterial({
      transparent:true,blending:AdditiveBlending,depthWrite:false,side:DoubleSide,forceSinglePass:true,
      vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 st;void main(){gl_FragColor=vec4(.04,.87,1.6,pow(st.y,2.)*.82);}`
    }),0,-.52,0)
    weld(hand);weld(elbow);weld(arm);weld(boot);weld(leg)
    limbs.push({s,arm,elbow,hand,leg,boot,plume})
  }
  weld(body);weld(head)
  return {group,update(t,x,y,boost,lift,entry){
    const run=t*1.72, sin=Math.sin
    const wave=Math.max(0,Math.sin(1.09*t-.6))**1.5
    const salute=Math.max(wave,boost)
    group.rotation.set(-.06+.05*sin(run)+boost*.16,-.31+.14*sin(t*.71)+x*.19+lift*3.6,.083*sin(run*.8)-lift*.67)
    group.position.set(.085*sin(run*.62)-lift*2,.093*sin(run)+lift*5.7-entry*1.2,lift*2.9)
    head.rotation.set(.057*sin(run-.5)-y*.17,.08+x*.23+.093*sin(t*1.4),-.095+.076*sin(t*1.66)+boost*.2)
    aerial.rotation.z=-.29+.09*sin(run*2)
    const u=display.uniforms
    u.time.value=t;u.lookX.value=x;u.lookY.value=y;u.boost.value=boost
    body.rotation.x=.1*sin(run-.28)
    for(const {s,arm,elbow,hand,leg,boot,plume} of limbs){
      const raise=s===1?salute:boost*.69
      arm.rotation.z=s*(.39+.103*sin(run+s)+raise*1.21+lift*.38)
      elbow.rotation.set(-.45+.19*sin(run+s),0,s*(.04+raise*(.93+.32*sin(7*t))))
      hand.rotation.z=raise*.28*sin(7*t-.33)
      leg.rotation.set(-.36*s+.22*sin(run+s),s*.13,s*(.16+.086*sin(run)))
      boot.rotation.x=.48+.22*s+.14*sin(run-.55)
      plume.scale.y=(.27+boost*.55+lift+.083*sin(24*t+s))*(1+entry)
      plume.position.y=-.478-plume.scale.y*.5
    }
  }}
}
