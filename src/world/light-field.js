import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial
} from 'three'

// Each stream has a bright leading edge and a looser, slower fan of embers.
// The depth buffer cuts the far half of an orbit behind the solid instrument.
const paths = `
  float lane = mod(floor(position.x), 3.);
  float tail = fract(position.x);
  float phase = time * (.75 + lane * .23) + lane * 2.094;
  float angle = phase - tail * 1.63;
  float radius = 2.52 + .23 * lane + .09 * cos(phase + lane);
  float width = .007 + tail * tail * .19;
  vec3 p = vec3(cos(angle),sin(angle),0.) * radius;
  p += width * vec3(position.y,position.z,sin(position.y * 37.));
  p.yz = turn(.74 + lane * .56 + .15 * sin(.47*time)) * p.yz;
  p.xy = turn(lane * 2.094 + .13 * time) * p.xy;
  float core = exp(-tail * 83.);
  float size = (1.7 + 7. * core + position.z * .7);
  vec3 tint = lane > 1.5 ? vec3(.24,.62,1.) : vec3(1.,.19,.028);
  glow = mix(tint,vec3(1.,.86,.68),core) * (1.-tail) * (.44 + 1.6*core + .4*energy);
  glow *= strength;
`

// A travelling interference pattern on a perspective grid. The near rows
// move faster across the frame than the distant crest at the horizon.
const sea = `
  float u = position.x;
  float z = 2. + mod(position.y * 24. - time * .52, 24.);
  float x = u * 11.;
  float wave = .18*sin(2.4*x + .85*z - time) + .11*cos(3.1*z - x + time*.8);
  float crest = sin(1.3*x - z*.8 + time*.7) + cos(x*.8 + .7*z + time*.35);
  float y = -.83 - z*.17 + wave + crest*.19 + .17*sin(x*5.2 + z + time*.45);
  vec3 p = vec3(x,y,-z);
  float fade = smoothstep(2.,4.,z) * (1.-smoothstep(20.,26.,z));
  float heat = smoothstep(-.8,1.65,crest);
  float size = 1.45 + heat * 1.85;
  glow = mix(vec3(.09,.27,.54),vec3(1.2,.19,.025),heat);
  glow *= strength * fade * (.2 + heat*.8);
`

export function lightField(low) {
  const group = new Group()
  const pixel = {value:1}, time = {value:0}, energy = {value:0}
  function emitter(data, motion) {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position',new BufferAttribute(data,3))
    const material = new ShaderMaterial({
      uniforms:{time,energy,pixel,strength:{value:0}},
      transparent:true, depthWrite:false, blending:AdditiveBlending, premultipliedAlpha:true,
      vertexShader:`
        varying vec3 glow;
        uniform float time, energy, pixel, strength;
        mat2 turn(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
        void main(){
          ${motion}
          vec4 mv = modelViewMatrix * vec4(p,1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(size * pixel * 8. / max(.1,-mv.z),1.,15.);
        }`,
      fragmentShader:`
        varying vec3 glow;
        void main(){
          vec2 offset = gl_PointCoord-.5;
          gl_FragColor=vec4(glow*exp(-dot(offset,offset)*18.),0.);
        }`
    })
    const points = new Points(geometry,material)
    points.frustumCulled = false
    points.renderOrder = 2
    group.add(points)
    return points
  }
  const count = low ? 900 : 2400
  const streams = new Float32Array(count*3)
  for (let n=0; n<count; n++) {
    streams[n*3] = n%3 + (n/count)**1.35
    streams[n*3+1] = Math.sin(n*17.91)
    streams[n*3+2] = Math.cos(n*13.92)
  }
  const orbit = emitter(streams,paths)
  const rows = low ? 90 : 160, cols = low ? 140 : 288
  const surface = new Float32Array(rows*cols*3)
  for (let n=0; n<rows*cols; n++) {
    // Interleaving rows keeps the horizon filled at lower render budgets.
    surface[n*3] = (n%cols)/(cols-1)*2-1
    surface[n*3+1] = (Math.floor(n/cols)*37%rows)/rows
  }
  const horizon = emitter(surface,sea)
  function show(points,value) {
    points.visible = value>.001
    points.material.uniforms.strength.value = value
  }
  return {
    group,orbit,
    quality(q,ratio) {
      pixel.value = ratio
      horizon.geometry.setDrawRange(0,cols*Math.round(rows*q))
    },
    update(t,alpha,end,speed,px,py,depth,aspect) {
      time.value = t
      energy.value = speed
      show(orbit,alpha)
      show(horizon,end)
      horizon.position.set(0,0,-depth)
      horizon.rotation.z = .025*px
      horizon.rotation.x = .015*py
      horizon.scale.x = Math.min(1,aspect*.8)
    }
  }
}
