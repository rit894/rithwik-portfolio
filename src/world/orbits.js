import {
  AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide,
  Group, Mesh, Points, RingGeometry, ShaderMaterial
} from 'three'

// Engraved scales are actual annuli in space. A light travels along the edge
// and releases a brief stream of particles as the instrument opens.
export function orbits(low){
  const group=new Group()
  const uniforms={time:{value:0},beat:{value:0},energy:{value:0},alpha:{value:1},pixel:{value:1}}
  function arc(inner,outer,offset){
    const mesh = new Mesh(new RingGeometry(inner,outer,low?112:240),new ShaderMaterial({
      uniforms:{...uniforms,offset:{value:offset}},
      transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,
      blending:AdditiveBlending,premultipliedAlpha:true,
      vertexShader:`
        varying vec2 p;
        void main(){
          p=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 p;
        uniform float time,beat,alpha,energy,offset;
        void main(){
          float a=atan(p.y,p.x)/6.2831853+.5;
          float r=length(p);
          float v=(r-${inner.toFixed(4)})/${(outer-inner).toFixed(4)};
          float n=a-offset-time*.039-beat*.42;
          float b=1.-smoothstep(.012,.032,abs(fract(n*4.)-.5));
          float tail=pow(fract(n*2.),26.);
          float axis=1.-smoothstep(.0,.16,abs(v-.25));
          float mark=1.-smoothstep(.07,.18,abs(fract(a*144.)-.5));
          float big=1.-smoothstep(.007,.014,abs(fract(a*16.)-.5));
          float tick=mark*(1.-smoothstep(.57,.66,v))+big*.6;
          float trim=step(.16,fract(n*3.));
          float k=(.06+tick*.12)*axis*trim+tick*.038*trim;
          vec3 rgb=k*vec3(.74,.84,1.)+vec3(1.,.205,.046)*(axis*tail*(1.+energy*1.25)+b*axis*.19);
          // Emit light without occluding the sky behind the instrument.
          gl_FragColor=vec4(rgb*alpha,0.);
        }`
    }))
    mesh.renderOrder=1
    group.add(mesh)
    return mesh
  }
  const scale=arc(2.37,2.51,.24)
  const orbit=arc(3.31,3.385,.67)
  const particles=low?1250:3200
  const seeds=new Float32Array(particles*3)
  for(let i=0;i<seeds.length;i++)seeds[i]=Math.random()
  const cloud=new BufferGeometry()
  cloud.setAttribute('position',new BufferAttribute(seeds,3))
  const spark=new Points(cloud,new ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:AdditiveBlending,premultipliedAlpha:true,
    vertexShader:`
      uniform float time,beat,alpha,energy,pixel;
      varying vec4 c;
      void main(){
        float fall=fract(position.x+.032*time+beat*.72);
        float seed=position.y;
        float a=seed*6.2831853+fall*1.78+beat*2.7+time*(position.z+.35)*.16;
        float r=2.12+fall*fall*(1.75+beat*2.)+position.z*.28;
        float f=sin(seed*31.41+fall*2.+position.z*.9);
        vec3 p=vec3(cos(a)*r,sin(a)*r*.84,(f+position.z-.8)*r*.52-.42);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(pixel*(9.+position.z*25.+energy*8.)/max(.2,-mv.z),1.,9.);
        vec3 cold=vec3(.42,.67,1.);
        vec3 ink=position.z>.59?vec3(1.4,.295,.054):cold;
        float flicker=.57+.43*sin(seed*52.+time*2.);
        c=vec4(ink,alpha*(.18+beat*.8+energy*.35)*flicker*sin(fall*3.14159));
      }`,
    fragmentShader:`
      varying vec4 c;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(c.rgb*c.a*exp(-dot(p,p)*23.),0.);
      }`
  }))
  spark.frustumCulled=false
  spark.renderOrder=1
  group.add(spark)
  return {
    group,
    quality(q,pixel){
      cloud.setDrawRange(0,Math.floor(q*particles))
      uniforms.pixel.value=pixel
    },
    update(t,i,beat,energy,alpha){
      uniforms.time.value=t
      uniforms.beat.value=beat
      uniforms.energy.value=energy
      uniforms.alpha.value=alpha
      const turn=Math.sin(beat*Math.PI)
      scale.rotation.set(-.27+.13*Math.cos(t*.35)+turn*1.27,-.36+.14*Math.sin(t*.29)-turn*.7,t*.046)
      scale.position.z=-.42+beat*.8
      orbit.rotation.set(.39+.15*Math.sin(t*.32)-turn*1.65,.48+.08*Math.cos(t*.3)+turn*.7,-t*.06+i)
      orbit.position.z=-1.3
      spark.rotation.set(-.14+turn*.21,.23,Math.sin(t*.15)*.2+beat*.43+i)
    }
  }
}
