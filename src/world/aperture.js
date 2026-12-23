import {
  Group, Mesh, LatheGeometry, Vector2, ShaderMaterial, DoubleSide, InstancedMesh,
  MeshBasicMaterial, RingGeometry, Object3D, CanvasTexture, SRGBColorSpace, BoxGeometry,
  CircleGeometry, AdditiveBlending, PlaneGeometry, Color, BufferGeometry,
  Float32BufferAttribute, MathUtils, TorusGeometry, IcosahedronGeometry
} from 'three'

// Lathe a machined cross-section. Local Z is the common optical axis.
const vertexShader = `
varying vec3 N, P, V;
varying vec2 st;
void main(){
  st=uv;
  vec4 p = vec4(position,1.);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    n=mat3(instanceMatrix)*n;
  #endif
  P=p.xyz;
  N=normalize(normalMatrix*n);
  vec4 view=modelViewMatrix*p;
  V=-view.xyz;
  gl_Position=projectionMatrix*view;
}`
const metal = `
varying vec3 N,P,V;
uniform float gain,copper;
float boxLight(vec3 r, vec3 d, float k) {
  return pow(max(0.,dot(r,normalize(d))),k);
}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(V);
  float a=atan(P.y,P.x);
  float r=length(P.xy);
  vec3 h=reflect(-v,n);
  float f=pow(1.-abs(dot(v,n)),3.);
  vec3 c=vec3(.018,.021,.028);
  vec3 cold=vec3(.86,.91,1.);
  vec3 warm=vec3(1.,.165,.028);
  float sun=boxLight(h,vec3(-.7,1.,.4),7.)+boxLight(h,vec3(-1.,.2,-.6),22.)*2.;
  float strip=exp(-abs(h.x+.32*h.y+.05)*13.)*smoothstep(-.2,.7,h.y);
  float curve=cos(a*2.-.95)+.3*cos(5.*a+.65)+.2*sin(9.*a);
  float grazing=pow(max(0.,sin(a-.48)),6.)+.55*pow(max(0.,sin(a+2.6)),9.);
  c+=cold*(.65*sun+strip*1.6+.13*max(0.,n.y)+.27*grazing+.12*abs(curve));
  c+=cold*(.55*boxLight(h,vec3(1.,-.64,.3),17.)+.38*f);
  c+=warm*(boxLight(h,vec3(.7,-.45,-.5),12.)*.95+.18*pow(max(0.,cos(a+.73)),7.));
  float brush=fract(sin(floor(r*680.+P.z*538.))*357.474);
  float noise=fract(sin(dot(gl_FragCoord.xy,vec2(13.594,7.548)))*8754.346);
  c*=mix(vec3(1.),vec3(1.38,.35,.095),copper)*gain*(.83+.18*brush+.16*noise);
  gl_FragColor=vec4(c,1.);
}`
// Each blade rides slightly over its neighbour. The UVs follow its cutting edge
// so its polished bevel and engraved index marks travel with the metal.
const bladeSurface = `
varying vec3 P,V;
varying vec2 st;
uniform float charge;
void main(){
  float a=atan(P.y,P.x);
  float r=length(P.xy);
  float rim=pow(max(0.,cos(a-1.83)),5.);
  float copper=pow(max(0.,cos(a+.73)),4.);
  float leading=min(st.y*mix(.22,1.,st.x),st.x);
  float edge=1.-smoothstep(0.,.011,leading);
  float stripe=1.-smoothstep(.001,.003,abs(leading-.024));
  float dust=fract(sin(dot(gl_FragCoord.xy,vec2(25.13,9.64)))*3983.);
  float grain=fract(sin(floor(st.y*520.))*3289.);
  vec3 steel=vec3(.52,.66,.88), fire=vec3(1.,.115,.009);
  vec3 c=steel*(.018+.084*rim+.138*exp(-leading*8.));
  c*=.79+.14*grain+.12*dust;
  c+=steel*(.04+.28*rim)*(edge+.26*stripe);
  c+=fire*copper*(.023+.24*exp(-leading*12.));
  c+=fire*charge*(edge*.48+stripe*.13+.44*exp(-st.x*8.));
  float etch=step(.923,fract(st.x*52.))*smoothstep(.46,.49,st.x)*(1.-smoothstep(.12,.14,st.y));
  c+=steel*etch*(.06+charge*.1);
  gl_FragColor=vec4(c,1.);
}`

function diaphragm(low,charge) {
  const geo=new BufferGeometry()
  const vertices=[],uv=[],faces=[]
  const n=low?12:24,m=low?6:12,pivot=1.24,leaves=12
  for(let i=0;i<=n;i++){
    const u=i/n,r=.25+1.08*u
    for(let j=0;j<=m;j++){
      const v=j/m, angle=(1.28-r)*.65+.86*v
      vertices.push(r*Math.cos(angle)-pivot,r*Math.sin(angle),.25-.032*v)
      uv.push(u,v)
      if(i<n && j<m){
        const a=i*(m+1)+j,b=a+m+1
        faces.push(a,b,a+1,a+1,b,b+1)
      }
    }
  }
  geo.setAttribute('position',new Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  const leaf=new InstancedMesh(geo,new ShaderMaterial({
    vertexShader,fragmentShader:bladeSurface,side:DoubleSide,uniforms:{charge}
  }),leaves)
  const joint=new Object3D()
  let previous=-1
  function setOpening(open){
    if(previous===open)return
    previous=open
    for(let i=0;i<leaves;i++){
      const a=i*Math.PI*2/leaves
      joint.position.set(pivot*Math.cos(a),pivot*Math.sin(a),0)
      joint.rotation.z=a-.82*open
      joint.updateMatrix()
      leaf.setMatrixAt(i,joint.matrix)
    }
    leaf.instanceMatrix.needsUpdate=true
  }
  setOpening(0)
  return {leaf,setOpening}
}

const glass = `
varying vec3 N,P,V;
uniform float time,charge,opening;
float line(float r,float at,float s){return exp(-abs(r-at)/s);}
void main(){
  vec2 p=P.xy;
  float r=length(p);
  float a=atan(p.y,p.x);
  float q=sin(a-.7+.09*sin(time*.45)+opening*.38);
  vec3 ember=vec3(1.,.13,.013),ice=vec3(.57,.72,1.);
  vec3 c=vec3(.003,.006,.014)+ice*.025*pow(.5+.5*q,3.);
  c+=ice*(line(r,.68,.007)+line(r,.46,.014)+line(r,.98,.014))*(.2+.22*q);
  c+=ember*(.14*line(r,.53,.065)+.75*line(r,.56,.008)+2.5*line(r,1.025,.012))*(.7-.5*q);
  vec2 g=p+vec2(.014,-.014)*sin(time*.6);
  float d=length(g);
  c+=ember*(.57*exp(-d*5.)+.72*line(d,.242,.029)+1.4*line(d,.26,.008));
  c+=ice*(.44+.43*q)*line(d,.36,.009);
  c+=vec3(1.,.49,.22)*line(d,.235,.005);
  c+=vec3(1.,.24,.06)*pow(max(0.,1.-d*4.),4.)*.24;
  for(int i=0;i<3;i++){
    vec2 l=vec2(-.4,.51)*(1.+float(i)*.27)+normalize(V).xy*.14+vec2(.09*sin(time*.6),.04*cos(time*.46));
    vec2 b=p-l;
    float u=length(vec2(b.x*.8-b.y*.6,(b.x*.6+b.y*.8)*.35));
    c+=ice*(.35+.3*float(i))*exp(-u*u*200.);
  }
  c+=ember*pow(max(0.,-q),12.)*.38*line(r,.87,.11);
  c+=vec3(1.,.42,.12)*charge*(2.4*line(r,.24+.81*opening,.024)+.62*exp(-abs(p.y)*92.-abs(p.x)*2.));
  float clear=1.-smoothstep(.03,.57,opening);
  float alpha=mix(.93,.47,smoothstep(.205,.37,r));
  gl_FragColor=vec4(c,alpha*clear);
}`

// Radial typography and scale are generated once, then mapped to the rotating rim.
function dial(low) {
  const size=low?1024:2048
  const image=document.createElement('canvas')
  image.width=image.height=size
  const ctx=image.getContext('2d')
  ctx.scale(size/1000,size/1000)
  ctx.translate(500,500)
  for(let i=0;i<240;i++){
    ctx.fillStyle=i%30===0?'#ff602d':i%5===0?'#e7e5df':'#8d939f'
    ctx.fillRect(-.85,-454,i%30===0?4:1.7,i%5===0?16:7)
    ctx.rotate(Math.PI/120)
  }
  ctx.textAlign='center'
  ctx.font='bold 17px monospace'
  for(const s of ['P A R A L L A X','F / 1 . 8','R V N   O P T I C S','5 0   M M']){
    ctx.save()
    ctx.rotate(-s.length*.019)
    for(const char of s){
      ctx.fillStyle='#dededb'
      ctx.fillText(char,0,-398)
      ctx.rotate(.038)
    }
    ctx.restore()
    ctx.rotate(Math.PI/2)
  }
  const map=new CanvasTexture(image)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  return map
}

export function aperture(low){
  const group=new Group()
  const drum=new Group()
  const rear=new Group(), collar=new Group(), crown=new Group(), dialFace=new Group()
  const carrier=new Group(), hub=new Group(),bridges=new Group()
  group.add(drum,rear,collar,crown,dialFace,carrier,hub,bridges)
  const charge={value:0}
  const opening={value:0}
  const iris=diaphragm(low,charge)
  hub.add(iris.leaf)
  const count=low?96:192
  const finish=(gain,copper=0)=>new ShaderMaterial({
    vertexShader,fragmentShader:metal,side:DoubleSide,
    uniforms:{gain:{value:gain},copper:{value:copper}}
  })
  const steel=finish(.63),dark=finish(.093),black=finish(.028),bright=finish(1.45),bronze=finish(1.32,1)
  const hot=new MeshBasicMaterial({color:new Color(3.2,.25,.021)})
  // Nested gimbals share a centre but each rotates on its own local axis.
  const gyro=new Group()
  group.add(gyro)
  const outer=mount(new TorusGeometry(.77,.038,8,count),bright,gyro)
  const middle=mount(new TorusGeometry(.62,.026,8,count),bronze,outer)
  const inner=mount(new TorusGeometry(.48,.017,8,count),hot,middle)
  const cage=mount(new IcosahedronGeometry(.35),bright,inner)
  const core=mount(new IcosahedronGeometry(.28,1),hot,inner)
  const pin=new IcosahedronGeometry(.055,1)
  for(const sign of [-1,1]){
    mount(pin,hot,outer).position.x=.77*sign
    mount(pin,hot,middle).position.y=.62*sign
  }
  let stage=rear
  function mount(geo,mat,parent=stage){
    const obj=new Mesh(geo,mat)
    parent.add(obj)
    return obj
  }
  function shell(points,mat){
    const geo=new LatheGeometry(points.map(([r,z])=>new Vector2(r,z)),count)
    geo.rotateX(Math.PI/2)
    return mount(geo,mat)
  }
  function ring(radius,width,z,depth,mat,b=.014){
    const r=radius,w=width
    b=Math.min(b,w*.38,depth*.4)
    shell([[r-w,z-depth],[r-w,z-b],[r-w+b,z],[r-b,z],[r,z-b],[r,z-depth],[r-w,z-depth]],mat)
  }
  function teeth(radius,z,num,w,d,h,mat,parent=stage){
    const obj=new InstancedMesh(new BoxGeometry(w,d,h),mat,num)
    const temp=new Object3D()
    for(let i=0;i<num;i++){
      const a=i/num*Math.PI*2
      temp.position.set(radius*Math.cos(a),radius*Math.sin(a),z)
      temp.rotation.z=a
      temp.updateMatrix()
      obj.setMatrixAt(i,temp.matrix)
    }
    parent.add(obj)
    return obj
  }
  ring(1.74,.65,-.54,.48,dark,.08)
  ring(1.8,.22,-.62,.21,steel,.045)
  ring(1.82,.15,-.59,.04,hot)
  ring(1.18,.046,-.50,.16,bronze)
  teeth(1.75,-.825,48,.06,.042,.205,steel)
  stage=drum
  ring(1.98,.86,.37,.93,black,.05)
  stage=collar
  ring(2.01,.15,-.32,.19,steel,.04)
  teeth(2.012,-.412,low?90:180,.05,.024,.144,dark)
  ring(2.01,.14,-.207,.085,bronze)
  ring(2.023,.085,-.14,.043,hot)
  stage=drum
  ring(2.04,.16,.28,.39,dark,.022)
  teeth(2.04,.093,low?128:256,.048,.03,.32,steel)
  stage=crown
  ring(2.026,.22,.41,.13,steel,.024)
  ring(2.018,.07,.45,.06,bright)
  ring(1.937,.07,.502,.15,black)
  ring(1.875,.04,.5,.148,bronze)
  ring(1.85,.02,.507,.04,hot)
  teeth(1.995,.444,24,.045,.085,.023,dark)
  teeth(1.995,.458,24,.012,.046,.01,hot)
  stage=dialFace
  ring(1.812,.332,.505,.16,dark,.028)
  ring(1.49,.045,.512,.15,bright)
  stage=carrier
  ring(1.433,.1,.51,.22,black)
  ring(1.33,.038,.482,.19,bronze)
  ring(1.29,.17,.442,.34,dark,.042)
  for(let i=0;i<6;i++)ring(1.29-i*.028,.022,.458-i*.016,.04,steel,.008)
  ring(1.124,.045,.343,.2,hot)
  ring(1.082,.04,.324,.22,black)
  stage=dialFace
  teeth(1.62,.504,12,.052,.052,.024,bright)
  const markings=mount(new RingGeometry(1.495,1.805,count),new MeshBasicMaterial({
    map:dial(low),transparent:true,depthWrite:false
  }))
  // RingGeometry normalizes UVs to the outer radius.
  const uv=markings.geometry.attributes.uv
  for(let i=0;i<uv.count;i++){
    uv.setXY(i,.5+(uv.getX(i)-.5)*.931,.5+(uv.getY(i)-.5)*.931)
  }
  markings.position.z=.515
  // Telescoping supports bridge the floating front bezel and the fixed body.
  teeth(1.939,.5,12,.071,.132,1,steel,bridges)
  teeth(1.98,.5,12,.014,.039,.88,hot,bridges)
  teeth(1.612,.25,24,.107,.075,.5,bronze,bridges)
  bridges.position.z=.301
  const lens=mount(new CircleGeometry(1.062,count),new ShaderMaterial({
    vertexShader,fragmentShader:glass,transparent:true,depthWrite:false,
    uniforms:{time:{value:0},charge,opening}
  }),group)
  lens.position.z=.29
  const halo=mount(new PlaneGeometry(5.5,5.5),new ShaderMaterial({
    vertexShader,transparent:true,blending:AdditiveBlending,depthWrite:false,
    uniforms:{charge},fragmentShader:`varying vec3 P;uniform float charge;
    void main(){
      float r=length(P.xy);
      if(r<1.)discard;
      float a=exp(-abs(r-1.837)*18.)*(.25+.21*charge);
      a+=exp(-abs(r-1.1)*12.)*(.22+charge*.3);
      gl_FragColor=vec4(1.,.09,.008,a);
    }`
  }),crown)
  halo.position.z=.53
  const ramp=MathUtils.smoothstep
  return {group,update(t,focus,hover,beat=0,energy=0){
    const split=ramp(beat,.02,.67)
    const swing=ramp(beat,.2,.93)
    const align=ramp(beat,.14,.89)
    const flare=ramp(beat,.04,.33)*(1-ramp(beat,.47,.94))
    const glow=.08+.92*flare+energy*.27+hover*.12
    charge.value=glow
    opening.value=swing
    const reveal=ramp(beat,.37,.69)*(1-ramp(beat,.78,.97))
    gyro.visible=reveal>.001
    gyro.position.z=.06+reveal*.52
    gyro.scale.setScalar(reveal)
    outer.rotation.set(.78*Math.sin(t*1.25),.68,t*.58+beat*4)
    middle.rotation.x=t*1.3+beat*5
    inner.rotation.y=t*1.74
    cage.rotation.set(t*.4,t,-t*.54)
    core.scale.setScalar(1.13+.09*Math.sin(t*3.4))
    hot.color.setRGB(3.2+glow*3,.25+glow*.36,.021+glow*.07)
    iris.setOpening(swing)
    iris.leaf.visible=swing<.99
    hub.rotation.z=t*.033+split*.75+swing*.84
    lens.visible=swing<.57
    lens.material.uniforms.time.value=t
    // Counter-rotation and axial separation share the scroll position. Scrubbing
    // backwards physically closes the iris without starting a second timeline.
    drum.rotation.z=-.24+t*.025+split*.62
    rear.rotation.z=t*.09-2.2*split
    rear.position.z=-1.04*split
    collar.rotation.z=-t*.073+2.7*split
    collar.position.z=-.51*split
    carrier.rotation.z=.17*t-2.8*swing
    dialFace.rotation.z=-.24+t*.025-1.43*split+hover*.18
    dialFace.position.z=.355*split
    crown.rotation.z=.061*t+split*1.45+swing*.65
    crown.position.z=.74*split
    bridges.rotation.z=crown.rotation.z
    bridges.scale.z=Math.max(.001,.74*split)
    bridges.visible=split>.015
    const lean=focus*(1-align)
    group.rotation.y=(-.59+.06*Math.sin(t*.38)+hover*.09-.22*Math.sin(split*Math.PI))*lean
    group.rotation.x=(-.31+.048*Math.cos(t*.32)+split*.38)*lean
    group.rotation.z=.14*(1-align)
  }}
}
