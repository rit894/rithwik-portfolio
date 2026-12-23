import {
  Vector3, CatmullRomCurve3, Group, Mesh, LineSegments, BufferAttribute, BufferGeometry, ShaderMaterial,
  DoubleSide, AdditiveBlending, InstancedMesh, Object3D, BoxGeometry, MathUtils
} from 'three'

const TAU=2*Math.PI
const {smoothstep}=MathUtils
// One shallow bend with straight approaches at both ends.
export const SPAN=112
export const tracks=Array.from({length:7},(_,leg)=>{
  const controls=Array.from({length:17},(_,n)=>{
    const envelope=smoothstep(n,1,5)*smoothstep(16-n,1,5)
    const x=Math.sin(n*.36+leg*2.06)*3.1
    const y=Math.sin(n*.39-leg*1.62)*1.8
    return new Vector3(x*envelope,y*envelope,-SPAN*n/16)
  })
  return new CatmullRomCurve3(controls,false,'catmullrom',.5)
})

// Generate one reusable sleeve and instanced ribs. Reconfigure the cross-section
// when changing legs. Only one leg can be visible at a time.
const vertex=`
  varying vec2 polar;
  varying float depth;
  varying vec3 normalEye;
  void main(){
    vec4 p=vec4(position,1.);
    vec3 n=normal;
    #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      n=mat3(instanceMatrix)*n;
    #endif
    vec4 mv=modelViewMatrix*p;
    normalEye=normalize(normalMatrix*n);
    depth=-mv.z;
    polar=vec2(uv.x,-p.z);
    gl_Position=projectionMatrix*mv;
  }`
const common=`
  varying vec2 polar;
  varying float depth;
  varying vec3 normalEye;
  uniform float time,leg,amount,drive;
  uniform vec3 ink;
  const vec3 silver=vec3(.6,.78,1.);
  const float tau=6.2831853;
  float hash(vec2 p){
    vec3 h=fract(vec3(p.xyx)*.1031);
    h+=dot(h,h.yzx+33.33);
    return fract((h.x+h.y)*h.z);
  }
  float band(float x,float w){
    float aa=max(.00001,min(.35,fwidth(x)));
    return (1.-smoothstep(max(.0,w-aa),w+aa,abs(fract(x+.5)-.5)))*min(1.,w/aa);
  }
  float depthFade(){
    return amount*(1.-smoothstep(19.,87.,depth))*smoothstep(1.,3.,depth);
  }
`
const wall=common+`
  void main(){
    float u=polar.x, z=polar.y;
    float r=u*tau;
    float travel=z*.06+time*.17;
    float light=pow(.5+.5*cos(r*3.-travel),4.);
    vec2 tile=vec2(u*32.,z*.33);
    float seed=hash(floor(tile));
    float spin=sin(r*2.-z*.147+time*.55);
    float pulse=.25+.75*pow(.5+.5*sin(z*.55+time*3.),3.);
    vec3 c=silver*(.008+.064*light);
    float alpha=1.;
    float longline=band(u*16.,.024);
    float rim=band(z*.25,.034);
    if(leg<.5){
      // Machined steel and engraved graduation marks behind the iris.
      c*=.5+.72*seed+.18*sin(z*26.);
      c+=silver*(.16+light)*band(z*1.5,.038);
      c+=ink*(.6+1.6*light)*rim*(.12+.88*band(u*8.,.375));
      c+=ink*longline*.38;
      c+=silver*band(u*192.,.16)*band(z*.25+.1,.035)*.72;
      c+=ink*exp(-abs(spin)*17.)*.74;
    }else if(leg<1.5){
      // Copper circuit runs with luminous packets and via holes.
      float a=u*24.+.48*clamp(sin(z*.54)*3.,-1.,1.);
      float flow=fract(z*.06+hash(vec2(floor(a),2.))+time*.6);
      c*=.23+seed*.6;
      c+=ink*band(a,.035)*(.13+2.*pow(flow,5.));
      c+=silver*band(a+.18,.018)*.5;
      c+=ink*band(a+.43,.12)*band(z*.82,.15)*seed*pulse*1.2;
      c+=silver*rim*.17;
    }else if(leg<2.5){
      // Depth field crossing. The surface falls away to a sampled contour map.
      float s=sin(r*5.+z*.14)+sin(r*3.-z*.33+time*.5);
      float dots=band(z*2.+s,.17)*band(u*144.,.13);
      float scan=band(z*.081+time*.28,.044);
      c=(silver*.32+ink*.84)*dots*(.65+.33*s)+vec3(1.,.23,.05)*scan*(dots+longline*.6);
      c+=ink*band(z*.56+s*.42,.025)*.45;
      alpha=.24+dots;
    }else if(leg<3.5){
      // Fragments of a lattice click into place around the viewer.
      float edges=max(band(tile.x,.032),band(tile.y,.017));
      c*=.16+step(.62,seed)*3.;
      c+=mix(ink,silver,seed)*edges*(.1+step(.72,seed)*.9);
      c+=ink*band(u*8.,.073)*band(z*.45,.26)*seed;
      c+=ink*rim*.3;
    }else if(leg<4.5){
      // Sound travels along two luminous helices.
      float w=cos(2.*r-z*.26+.6*sin(z*.35+time));
      float comb=band(z*1.3,.16)*smoothstep(.23,1.,abs(w));
      c=ink*(.055+comb)*(.22+.78*w*w);
      c+=vec3(1.,.22,.045)*exp(-abs(w)*17.)*2.;
      c+=silver*band(u*80.,.1)*band(z*2.,.1)*.8;
      alpha=.65;
    }else if(leg<5.5){
      // Parallel channels on the edges of the stacked silicon wafers.
      float bar=band(u*40.,.28)*band(z*.9,.32);
      c*=.56+seed;
      c+=ink*bar*(.12+.8*seed*light);
      c+=silver*longline*1.35;
      c+=vec3(1.,.27,.08)*band(z*.13,.016)*1.9;
    }else{
      float flare=exp(-abs(spin)*8.);
      c=ink*(.013+.15*light+flare*.6+longline*.68);
      c+=silver*band(u*64.,.075)*pulse*.42;
      c+=ink*band(z*.165,.018)*(1.+drive);
      alpha=.64;
    }
    float falloff=depthFade()*smoothstep(10.,24.,z)*(1.-smoothstep(${SPAN-23}.,${SPAN-1}.,z));
    c+=ink*.18*pow(clamp(depth/64.,0.,1.),2.);
    gl_FragColor=vec4(c,clamp(alpha,0.,1.)*falloff);
  }`
const rib=common+`
  void main(){
    float v=polar.y;
    float key=abs(dot(normalize(normalEye),normalize(vec3(-.42,.7,.36))));
    float spec=pow(key,7.);
    float stripe=band(polar.x,.043);
    float pulse=.5+.5*cos(v*.75+time*2.);
    vec3 c=silver*(.025+key*.1+spec*.25);
    c+=ink*(.05+stripe*(.8+pulse));
    gl_FragColor=vec4(c,depthFade()*.96);
  }`

const accents=[0xff602b,0xff823d,0x42cbff,0xff693b,0x5a96ff,0xf38346,0xff5321]
export function buildTransit(low){
  const group=new Group()
  const uniforms={
    time:{value:0},leg:{value:0},amount:{value:0},drive:{value:0},
    ink:{value:new Vector3(1,.18,.046)}
  }
  const material=(fragmentShader)=>new ShaderMaterial({
    vertexShader:vertex,fragmentShader,uniforms,side:DoubleSide,transparent:true,
    depthWrite:false,forceSinglePass:true
  })
  const around=low?40:72,along=low?56:96
  const arr=new Float32Array((around+1)*(along+1)*3)
  const pos=new BufferAttribute(arr,3)
  const uvs=[],indices=[]
  for(let j=0;j<=along;j++){
    for(let k=0;k<=around;k++){
      uvs.push(k/around,j/along)
      if(k<around && j<along){
        const a=j*(around+1)+k,b=a+around+1
        indices.push(a,b,a+1,b,b+1,a+1)
      }
    }
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',pos)
  geo.setAttribute('uv',new BufferAttribute(new Float32Array(uvs),2))
  geo.setIndex(indices)
  const sleeve=new Mesh(geo,material(wall))
  sleeve.frustumCulled=false
  sleeve.renderOrder=-3
  const count=low?12:24,tiers=Math.floor((SPAN-24)/11)
  const ribs=new InstancedMesh(new BoxGeometry(),material(rib),count*tiers)
  ribs.frustumCulled=false
  ribs.renderOrder=-2
  group.add(sleeve,ribs)
  const tmp=new Object3D()
  const center=new Vector3()
  const radius=(leg,a,z)=>{
    const round=4.8+.54*Math.cos(z*.32)
    const box=4.25/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))
    if(leg===1 || leg===3 || leg===5)return box
    if(leg===2)return 5.5+1.65*Math.sin(3*a+z*.14)+.6*Math.cos(a*7-z*.28)
    if(leg===4)return 5+.95*Math.sin(a*2-z*.26)
    return round
  }
  let previous=-1
  function build(leg){
    const path=tracks[leg]
    const twist=[.013,.012,.021,-.04,.0,-.017,.048][leg]
    group.position.z=-leg*SPAN
    uniforms.leg.value=leg
    const rgb=accents[leg]
    uniforms.ink.value.set((rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255)
    const ink=uniforms.ink.value
    ink.set(ink.x**2.2,ink.y**2.2,ink.z**2.2)
    for(let j=0;j<=along;j++){
      const z=SPAN*j/along
      path.getPoint(j/along,center)
      for(let k=0;k<=around;k++){
        const theta=TAU*k/around
        const r=radius(leg,theta,z), a=theta+z*twist
        pos.setXYZ(j*(around+1)+k,center.x+r*Math.cos(a),center.y+r*Math.sin(a),-z)
      }
    }
    pos.needsUpdate=true
    let n=0
    const skip=[6,4,3,5,2,6,8][leg]
    for(let j=0;j<tiers;j++){
      const z=18+j*11
      path.getPoint(z/SPAN,center)
      for(let k=0;k<count;k++){
        if((j+k)%skip===0)continue
        const theta=k*TAU/count, a=theta+z*twist
        const r=radius(leg,theta,z)*(.86+.028*Math.cos(j))
        tmp.position.set(center.x+r*Math.cos(a),center.y+r*Math.sin(a),-z)
        tmp.rotation.set(.08*Math.cos(j+k),leg===3?.43*Math.sin(j+k):0,a)
        tmp.scale.set(leg===3?.92:.32,r*TAU/count*.87,leg===5?2.5:.74)
        tmp.updateMatrix()
        ribs.setMatrixAt(n++,tmp.matrix)
      }
    }
    ribs.count=n
    ribs.instanceMatrix.needsUpdate=true
    previous=leg
  }
  return {group,update(leg,t,amount,drive){
    group.visible=amount>.001
    if(!group.visible)return
    if(previous!==leg)build(leg)
    uniforms.time.value=t
    uniforms.drive.value=drive
    uniforms.amount.value=amount
  }}
}

// Star trails use real perspective and a smoothed velocity rather than a
// screen-space blur. One batch is recycled as the camera overtakes it.
export function sparks(low){
  const count=low?460:1280
  const data=new Float32Array(count*6)
  const ends=new Float32Array(count*2)
  for(let i=0;i<count;i++){
    const angle=i*2.399963, radius=.54+5.5*Math.sqrt(Math.random())
    const xyz=[radius*Math.cos(angle),radius*Math.sin(angle),Math.random()*40]
    data.set(xyz,i*6)
    data.set(xyz,i*6+3)
    ends[i*2+1]=1
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',new BufferAttribute(data,3))
  geo.setAttribute('tail',new BufferAttribute(ends,1))
  const uniforms={time:{value:0},d:{value:0},power:{value:0},velocity:{value:0}}
  const shader=new ShaderMaterial({
    uniforms,transparent:true,blending:AdditiveBlending,depthWrite:false,
    vertexShader:`
      uniform float time,d,power,velocity;
      attribute float tail;
      varying vec4 tint;
      void main(){
        float seed=fract(position.z*17.);
        float z=mod(position.z-d-time*.84,40.);
        float pulse=smoothstep(.5,3.,z)*(1.-smoothstep(12.,40.,z));
        vec3 v=vec3(position.xy,-z-tail*(.05+velocity*(.42+3.6*seed)));
        v.xy+=.24*sin(v.yx*.8+time*.5+z*.2);
        gl_Position=projectionMatrix*vec4(v,1.);
        tint=vec4(mix(vec3(.42,.71,1.),vec3(1.,.27,.048),step(.64,seed)),pulse*power*(1.-.96*tail)*(.28+.72*seed));
      }`,
    fragmentShader:`varying vec4 tint;void main(){gl_FragColor=tint;}`
  })
  const trails=new LineSegments(geo,shader)
  trails.frustumCulled=false
  trails.renderOrder=2
  return {trails,update(t,position,power,velocity){
    trails.visible=power>.01
    uniforms.time.value=t
    uniforms.d.value=position
    uniforms.power.value=power
    uniforms.velocity.value=velocity
  }}
}
