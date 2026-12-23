import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Float32BufferAttribute,
  Group, InstancedMesh, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, Points, PointsMaterial, SphereGeometry, TorusGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const tau = Math.PI * 2
const { sin, cos, exp, abs } = Math
const clamp = n => Math.min(1, Math.max(0, n))
function ease(a, b, t) {
  const u = clamp((t - a) / (b - a))
  return u * u * (3 - 2 * u)
}
const arch = t => sin(Math.PI * clamp(t))
const metal = (color, roughness = .33) => new MeshStandardMaterial({
  color, roughness, metalness: .47, emissive: color, emissiveIntensity: .085,
})
const light = (color, power = 1) => new MeshBasicMaterial({
  color: new Color(color).multiplyScalar(power),
})
const add = (parent, object, x = 0, y = 0, z = 0) => {
  object.position.set(x, y, z)
  parent.add(object)
  return object
}
const mesh = (parent, geo, material, ...xyz) => add(parent, new Mesh(geo, material), ...xyz)
const object = new Object3D()
function stamp(batch, i, x, y, z, sx = 1, sy = 1, sz = 1, angle = 0) {
  object.position.set(x, y, z)
  object.rotation.set(0, 0, angle)
  object.scale.set(sx, sy, sz)
  object.updateMatrix()
  batch.setMatrixAt(i, object.matrix)
}
function boxes(parent, material, count, geo = new BoxGeometry()) {
  return add(parent, new InstancedMesh(geo, material, count))
}
function lines(parent, positions, color, opacity = 1) {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3))
  return add(parent, new LineSegments(geo, new LineBasicMaterial({
    color, transparent: opacity < 1, opacity, depthWrite: opacity === 1,
  })))
}

// Fixed-size paths keep the same GPU buffer as joints turn or separate.
function wires(parent, segments, color, opacity) {
  const path = lines(parent, new Float32Array(segments * 6), color, opacity)
  path.frustumCulled = false
  return path.geometry.attributes.position.setUsage(DynamicDrawUsage)
}

function dynamic(batch) {
  batch.frustumCulled = false
  batch.instanceMatrix.setUsage(DynamicDrawUsage)
  return batch
}

// Independent, moving lens cells on a common optical axis.
function optics(group, low, { steel, dark, copper, amber, pearl }) {
  const axle = add(group, new Group())
  const cells = []
  const segments = low ? 48 : 96
  const glass = new MeshStandardMaterial({
    color: 0x4385ae, emissive: 0x0a2339, metalness: .3, roughness: .13,
    transparent: true, opacity: .34, depthWrite: false,
  })
  const rayCount = low ? 12 : 24
  const rays = wires(axle, rayCount * 5, 0xff7123, .65)
  const spark = dynamic(boxes(axle, pearl, rayCount, new SphereGeometry(.019, 6, 4)))
  for (let i = 0; i < 4; i++) {
    const radius = [.72, 1.06, .93, .68][i]
    const cell = add(axle, new Group())
    cells.push(cell)
    const barrel = mesh(cell, new CylinderGeometry(radius, radius, .18, segments, 1, true), dark)
    barrel.rotation.x = Math.PI / 2
    const rim = (r, width, mat, z) =>
      mesh(cell, new TorusGeometry(r, width, low ? 6 : 10, segments), mat, 0, 0, z)
    rim(radius - .074, .093, i === 2 ? copper : steel, .025)
    rim(radius - .16, .027, amber, .07)
    rim(radius - .035, .05, copper, -.09)
    rim(radius + .004, .012, pearl, .077)
    const lens = mesh(cell, new SphereGeometry(radius - .15, segments, low ? 12 : 20), glass)
    lens.scale.z = .19
    const count = low ? 72 : 144
    const ticks = boxes(cell, steel, count)
    for (let j = 0; j < count; j++) {
      const a = tau * j / count
      stamp(ticks, j, radius * cos(a), radius * sin(a), -.006, .024, .013, j % 6 ? .081 : .165, a)
    }
  }
  const beam = mesh(axle, new BoxGeometry(.018, .018, 3.85), amber)
  for (const z of [-1.94, 1.94]) mesh(axle, new SphereGeometry(.057, 12, 8), amber, 0, 0, z)
  return (time, focus, hover, beat = 0, energy = 0) => {
    const spread = arch(ease(.04, .96, beat))
    axle.rotation.set(-.44 + .15 * sin(time * .72) + spread * .5,
      -.96 + .16 * cos(time * .51) + spread * .62, -.16 + beat * 1.08)
    beam.scale.x = beam.scale.y = (1 - spread) * (1 + energy * 3)
    cells.forEach((cell, i) => {
      const t = ease(i * .058, .8 + i * .058, beat)
      const direction = i % 2 ? -1 : 1
      const angle = t * tau + i * 2.04
      const radius = spread * .8
      cell.position.set(cos(angle) * radius, sin(angle) * radius,
        (i - 1.5) * (.36 + focus * .41 + hover * .08 + .09 * sin(1.2 * time + i) + .17 * beat))
      cell.rotation.set(sin(t * tau) * .66, t * tau * direction, (time * .23 + t * 2.4) * direction)
    })
    // Refract each ray through the live optical centres and pulse toward the far focus.
    for (let i = 0; i < rayCount; i++) {
      const phase = (time * 1.25 + 8 * beat + i * .07) % 5
      let x = 0, y = 0, z = -1.94
      for (let j = 0; j < 5; j++) {
        const anchor = cells[j]?.position
        const a = i * tau / rayCount + spread * j * 1.04 + time * .44
        const radius = j === 0 || j === 3 ? .28 : .57
        const u = anchor ? anchor.x + radius * cos(a) : 0
        const v = anchor ? anchor.y + radius * sin(a) : 0
        const w = anchor ? anchor.z : 1.94
        const k = (i * 5 + j) * 2
        rays.setXYZ(k, x, y, z)
        rays.setXYZ(k + 1, u, v, w)
        const f = phase - j
        if (f >= 0 && f < 1) stamp(spark, i, x + (u - x) * f, y + (v - y) * f, z + (w - z) * f)
        x = u; y = v; z = w
      }
    }
    rays.needsUpdate = spark.instanceMatrix.needsUpdate = true
  }
}

// Seven-segment displays built from individual strips, no rasterized labels.
const digits = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg']
const strips = [[0, 1], [1, .5], [1, -.5], [0, -1], [-1, -.5], [-1, .5], [0, 0]]
function register(group, low, { steel, dark, copper, amber, pearl }) {
  const bank = add(group, new Group())
  const arrays = []
  const rows = 6
  const cols = 4
  const card = new RoundedBoxGeometry(.302, .34, .08, low ? 1 : 2, .017)
  for (let panel = 0; panel < 2; panel++) {
    const screen = add(bank, new Group(), (panel - .5) * 1.53)
    const ink = panel ? amber : pearl
    mesh(screen, new RoundedBoxGeometry(1.44, 2.52, .19, 2, .08), steel, 0, 0, -.13)
    mesh(screen, new RoundedBoxGeometry(1.39, 2.45, .18, 2, .05), dark, 0, 0, -.08)
    const cards = dynamic(boxes(screen, metal(0x26313d), rows * cols, card))
    const bars = dynamic(boxes(screen, ink, rows * cols * 7))
    arrays.push({screen, cards, bars})
    const pins = boxes(screen, copper, rows * 2)
    for (let i = 0; i < rows; i++) {
      const y = (2.5 - i) * .37
      stamp(pins, i, -.706, y, 0, .024, .28, .06)
      stamp(pins, i + rows, .706, y, 0, .024, .28, .06)
    }
    mesh(screen, new BoxGeometry(1.24, .018, .022), ink, 0, 1.16, .022)
    mesh(screen, new BoxGeometry(.47, .022, .022), ink, -.38, -1.16, .022)
    const ribs = boxes(screen, steel, 16)
    for (let i = 0; i < 16; i++) stamp(ribs, i, .16 + i * .03, -1.16, .023, .012, .047, .022)
  }
  const bus = dynamic(boxes(bank, amber, rows))
  const packets = dynamic(boxes(bank, pearl, rows * 3))
  const scan = mesh(bank, new BoxGeometry(2.92, .009, .009), amber)
  return (time, focus, hover, beat = 0, energy = 0) => {
    const split = arch(ease(.02, .95, beat))
    bank.rotation.set(-.18 + .07 * sin(time) - split * .28, -.28 + .12 * sin(time * .45) + .75 * split,
      -.12 + .12 * hover + .32 * sin(beat * tau))
    const scanY = 1.15 * sin(time * 1.22 + beat * tau)
    scan.position.set(0, scanY, .28 + split * .57)
    scan.scale.x = 1 + .27 * split
    for (let i = 0; i < rows; i++) {
      const y = (2.5 - i) * .37
      stamp(bus, i, 0, y, -.13, .64 + .68 * split, .015, .024)
      for (let p = 0; p < 3; p++) {
        const u = (time * .9 + beat * 4 + p / 3 + i * .2) % 1
        stamp(packets, i * 3 + p, (u - .5) * (.63 + .66 * split), y, -.08, .08, .04, .04)
      }
    }
    bus.instanceMatrix.needsUpdate = packets.instanceMatrix.needsUpdate = true
    arrays.forEach(({screen, cards, bars}, i) => {
      const s = i ? -1 : 1
      screen.position.x = -s * (.765 + .32 * split)
      screen.position.y = s * ((1 - focus) * .28 + .1 * cos(time * 1.22)) * (1 - hover)
      screen.rotation.y = s * (.14 + .24 * (1 - focus) + .32 * split) * (1 - hover)
      let k = 0
      // Keep the seven lit segments attached to their tile through the flip.
      for (let n = 0; n < rows * cols; n++) {
        const row = Math.floor(n / cols), col = n % cols
        const delay = row * .058 + col * .024 + i * .17
        const flip = ease(delay, delay + .465, beat)
        const wave = arch(flip)
        const angle = s * flip * tau
        const sine = sin(angle), cosine = cos(angle)
        const x = (col - 1.5) * (.33 + .052 * wave)
        const y = (2.5 - row) * (.37 + .052 * wave)
        const z = .04 + wave * (.64 + .22 * cos(n)) + .1 * exp(-30 * (y - scanY) ** 2)
        object.rotation.set(angle, 0, 0)
        object.position.set(x, y, z)
        object.scale.setScalar(1 - .14 * wave)
        object.updateMatrix()
        cards.setMatrixAt(n, object.matrix)
        const value = (row * 73 + col * 17 + i * (row + 3) + 6 + Math.floor(flip * 8)) % 10
        for (const segment of digits[value]) {
          const [dx, dy] = strips[segment.charCodeAt(0) - 97]
          object.position.set(x + dx * .065, y + dy * .105 * cosine - .045 * sine, z + dy * .105 * sine + .045 * cosine)
          object.scale.set(dx ? .017 : .108, dx ? .085 : .017, .008 + .008 * energy)
          object.updateMatrix()
          bars.setMatrixAt(k++, object.matrix)
        }
      }
      bars.count = k
      cards.instanceMatrix.needsUpdate = bars.instanceMatrix.needsUpdate = true
    })
  }
}

// A single mobile-friendly vertex pass remaps a flat scan into a height field.
function depth(group, low, { amber }) {
  const field = add(group, new Group())
  const points = [], colors = [], corners = []
  const count = low ? 90 : 148
  const frost = new Color(0xd0e9ff)
  for (let i = 0; i <= count; i++) {
    for (let j = 0; j <= count; j++) {
      const x = 2.92 * (i / count - .5), z = 2.32 * (j / count - .5)
      const u = x + sin(z * 6) * .17
      const peak = exp(-2 * u * u - 3 * z * z)
      const ridge = abs(sin(4 * u + z * 2 + sin(x * 8 + z * 6)) * cos(3 * z))
      const h = (1.38 - ridge * .44) * peak + .18 * ridge + .1 * sin(7 * z + 4 * x)
      points.push(x, h, z)
      const v = .17 + h * .62 + (i % 8 ? 0 : .27)
      colors.push(frost.r * v, frost.g * v, frost.b * v)
    }
  }
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const a = 1.48 * x, b = 1.18 * z
    corners.push(a, 0, b, a - x * .26, 0, b, a, 0, b, a, .31, b, a, 0, b, a, 0, b - z * .26)
  }
  const bracket = lines(field, corners, 0xff6a30)
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(points, 3))
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3))
  const mat = new PointsMaterial({ size: low ? .024 : .0165, vertexColors: true })
  const beam = { value: 0 }, relief = { value: 1 }
  const clock = { value: 0 }, sphere = { value: 0 }, drive = { value: 0 }
  mat.onBeforeCompile = shader => {
    shader.uniforms.uBeam = beam
    shader.uniforms.uRelief = relief
    shader.uniforms.uClock = clock
    shader.uniforms.uSphere = sphere
    shader.uniforms.uDrive = drive
    shader.vertexShader = 'uniform float uBeam,uRelief,uClock,uSphere,uDrive;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `
        float distanceToCentre = length(position.xz);
        float ripples = sin(16.*distanceToCentre - uClock*3.) * (.026 + .073*uDrive);
        vec3 plane = vec3(position.x, position.y * uRelief + ripples, position.z);
        float longitude = position.x*2.1518 + uClock*.56;
        float latitude = position.z*1.354;
        vec3 normalSphere = vec3(cos(latitude)*cos(longitude), sin(latitude), cos(latitude)*sin(longitude));
        vec3 globe = normalSphere*(1.19 + .37*position.y + ripples);
        float curl = smoothstep(0.,1.,uSphere + .16*position.x*uSphere*(1.-uSphere));
        vec3 transformed = mix(plane,globe,curl);
        transformed.y += .46*curl;
        transformed.z += sin(uSphere*3.14159)*sin(position.x*3.+uClock)*.48;
        float highlight = 1.0 - smoothstep(.015, .18, abs(position.x - uBeam));
        float contour = pow(.5+.5*cos(38.*position.y-uClock*1.8),8.);
        vec3 tint = mix(vec3(.026,.45,1.3),vec3(1.85,.22,.024),smoothstep(.06,1.,position.y));
        vColor.rgb = mix(vColor.rgb,tint*(.46 + .9*contour),min(1.,uSphere+uDrive));
        vColor.rgb += vec3(.16,.51,.64)*contour*.46;
        vColor.rgb = mix(vColor.rgb, vec3(2.2,.32,.035), highlight);
      `)
  }
  add(field, new Points(geo, mat))
  const marker = mesh(field, new BoxGeometry(.014, .014, 2.38), amber)
  const equator = mesh(field,new TorusGeometry(1.66,.008,5,low ? 64 : 128),amber,0,.46)
  return (time, focus, hover, beat = 0, energy = 0) => {
    const bend = ease(.22,.49,beat) * (1-ease(.65,.91,beat))
    const flat = arch(ease(0,.4,beat))
    sphere.value = bend
    drive.value = .48 * energy + beat * .46
    clock.value = time * .91 + 14 * beat
    beam.value = marker.position.x = 1.45 * sin(time * .82 + beat * 8.5)
    relief.value = (.84 + .12 * sin(time * .7) + .27 * hover + beat * .37) * (.08 + .92 * focus) * (1 - flat)
    marker.scale.setScalar(1 - bend)
    bracket.scale.setScalar(1 - bend)
    equator.scale.setScalar(bend)
    equator.rotation.x = 1.18 + .16 * sin(time)
    equator.rotation.y = beat * tau
    field.position.y = -.38 - .08 * bend + flat * .3
    field.rotation.set(.46 - .18 * hover + flat * .78, .25 + .33 * sin(time * .3) + beat * 3.36, -.04 + .35*bend)
  }
}

// A modular housing separates along its three axes to expose a luminous core.
function repair(group, low, { steel, dark, copper, amber, pearl }) {
  const housing = add(group, new Group())
  const modules = []
  const shell = new RoundedBoxGeometry(.92, .92, .92, low ? 1 : 3, .075)
  const kernel = mesh(housing, new RoundedBoxGeometry(.96, .96, .96, 2, .09), amber)
  const sparks = dynamic(boxes(housing, pearl, low ? 48 : 96))
  const cables = wires(housing,8,0xfa713c,.82)
  const cage = add(housing, new Group())
  for(let i = 0; i < 3; i++) {
    const orbit = mesh(cage,new TorusGeometry(.82 + .09*i,.014,6,64), i === 1 ? pearl : amber)
    orbit.rotation.set(.33 * i, tau * i / 3, .4)
  }
  const leads = boxes(housing, copper, 8)
  const side = new BoxGeometry(.78, .78, .038)
  const trace = new BoxGeometry(.54, .031, .025)
  for (let i = 0; i < 8; i++) {
    const x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1, z = i & 4 ? 1 : -1
    const unit = mesh(housing, shell, (i === 6 || i === 1) ? copper : steel)
    modules.push({ unit, x, y, z })
    stamp(leads, i, .43 * x, .43 * y, .43 * z, .45, .45, .45)
    const panel = mesh(unit, side, dark, 0, 0, z * .46)
    mesh(panel, trace, i % 3 ? amber : pearl, 0, -.2, z * .021)
    const vents = boxes(unit, dark, 15)
    for (let n = 0; n < 15; n++) {
      const p = ((n % 5) - 2) * .076
      const sx = n < 5, sy = n >= 5 && n < 10
      stamp(vents, n, sx ? x * .46 : p, sy ? y * .46 : (sx ? p : .135),
        sx || sy ? 0 : z * .48, sx ? .025 : .035, sy ? .025 : sx ? .035 : .21, sx || sy ? .47 : .02)
      vents.setColorAt(n, new Color(n >= 10 ? 0x8e9ba8 : 0x666666))
    }
  }
  housing.scale.setScalar(.94)
  return (time, focus, hover, beat = 0, energy = 0) => {
    const split = ease(.04,.41,beat)*(1-ease(.66,.98,beat))
    const open = (1 - hover) * (.6 + .4 * sin(time * 1.25))
    housing.rotation.set(.44 + .1 * cos(time * .41) + split * .56, -.62 + time * .24 + beat * tau, .12 + split * .62)
    kernel.rotation.set(split * .84, time * .4 + beat * 9, split * .6)
    kernel.scale.setScalar(.76 + split * .14 + energy * .09)
    cage.scale.setScalar(split)
    cage.rotation.set(time * .52 + beat * tau, time * .43, -beat * tau)
    for(let i = 0; i < sparks.count; i++){
      const a = i * 2.39996 + time * .57 + beat * 3.25
      const v = (i+.5) * 2 / sparks.count - 1
      const radius = split * (1.58 + .56 * sin(7 * i + beat * tau + time))
      const r = radius * Math.sqrt(1 - v * v)
      stamp(sparks,i,r*cos(a),radius*v,r*sin(a),.024,.024,.088,a)
    }
    sparks.instanceMatrix.needsUpdate = true
    modules.forEach(({unit, x, y, z}, i) => {
      const shift = .48 + (.19 * open + .07 * open * sin(time + i) + .03 * (1 - focus)) * (1-beat)
      const radius = shift*(1-split) + split*(1.02 + .074*sin(i+time))
      const turn = split * y * (.4 + .62 * sin(beat * tau))
      unit.position.set((x*cos(turn)-z*sin(turn))*radius,y*radius,(z*cos(turn)+x*sin(turn))*radius)
      unit.rotation.set(z*split*.56,-turn+x*split*.52,y*split*.68)
      cables.setXYZ(i*2,0,0,0)
      cables.setXYZ(i*2+1,unit.position.x,unit.position.y,unit.position.z)
    })
    cables.needsUpdate = true
  }
}

// Oscilloscope traces form a continuous three-dimensional voice envelope.
function research(group, low, { steel, amber, copper }) {
  const panel = add(group, new Group())
  const strands = low ? 32 : 66
  const samples = low ? 88 : 144
  const wave = [], colors = []
  const tint = new Color()
  for (let i = 0; i < strands; i++) {
    tint.set(i % 5 === 0 ? 0xff6327 : (i % 3 === 0 ? 0x829cb3 : 0xe7f5ff))
    for (let j = 0; j < samples; j++) {
      for (let k = 0; k < 2; k++) {
        const a = i * tau / strands
        wave.push(((j + k) / samples - .5) * 3.64, sin(a), cos(a))
        colors.push(tint.r, tint.g, tint.b)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(wave, 3))
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3))
  const mat = new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .73, depthWrite: false })
  const phase = { value: 0 }, amplitude = { value: 1 }, helix = { value: 0 }
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = phase
    shader.uniforms.uLevel = amplitude
    shader.uniforms.uHelix = helix
    shader.vertexShader = 'uniform float uTime,uLevel,uHelix;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `
        float x = position.x;
        float rot = 2.8*x + 1.4*sin(2.0*x + uTime) + uTime;
        vec2 ring = mat2(cos(rot), sin(rot), -sin(rot), cos(rot))*position.yz;
        float envelope = max(0., 1.0 - x*x*.30) * uLevel;
        float pulse = .38 + .29*cos(6.2*x + uTime) + .13*cos(12.*x - uTime);
        float centre = .49*sin(4.3*x - uTime) + .08*sin(9.4*x + uTime);
        vec2 trace = vec2(centre, 0.)*envelope + ring*(.06 + pulse*envelope);
        float polarity = position.z > 0. ? 1. : -1.;
        float spin = x * 4.35 - uTime * .68;
        vec2 radial = vec2(cos(spin),sin(spin));
        vec2 coil = envelope * (radial * polarity * .61 + .215*ring);
        coil += vec2(.11*sin(uTime + x*4.),.08*cos(uTime+x*6.));
        float weave = smoothstep(0.,1.,uHelix*(1.3+.3*sin(4.3*x-uTime)));
        vec3 transformed = vec3(x, mix(trace,coil,weave));
        vec3 tint = polarity > 0. ? vec3(1.9,.21,.023) : vec3(.13,.63,1.37);
        float crest = pow(.5+.5*cos(5.*x - uTime*1.5),12.);
        vColor.rgb = mix(vColor.rgb,tint+vec3(crest*.8),weave);
      `)
  }
  add(panel, new LineSegments(geo, mat))
  mesh(panel, new BoxGeometry(3.83, .009, .009), amber)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const ring = mesh(panel, new TorusGeometry(.22 + i * .063, i === 1 ? .014 : .025, 8, 48),
        [steel, amber, copper, steel][i], sign * (1.84 - i * .083))
      ring.rotation.y = Math.PI / 2
    }
  }
  const ruler = boxes(panel, steel, 83)
  for (let i = 0; i < 83; i++) stamp(ruler, i, (i - 41) * .039, -.99, 0, .009, i % 5 ? .046 : .116, .012)
  const rungs = wires(panel,39,0xf6c5a7,.55)
  return (time, focus, hover, beat = 0, energy = 0) => {
    const braid = ease(.18,.7,beat)
    const swell = arch(beat)
    panel.rotation.set(.16 * sin(time * .57) + swell*.45, -.32 + .23 * cos(time * .46) + swell * 1.27,
      .24 + .7*beat + .77*swell)
    phase.value = time * 1.15 + beat * 13
    amplitude.value = .4 + .52 * focus + .18 * hover + .28*swell + .15*energy
    helix.value = braid
    // A flat instanced normal matrix would contaminate the HDR glow mipmaps.
    ruler.visible = braid < .999
    ruler.scale.y = Math.max(.001, 1 - braid)
    for(let i=0;i<39;i++) {
      const x = (i - 19) * .088
      const a = x * 4.35 - phase.value * .68
      const r = .61 * (1 - x*x*.3) * amplitude.value * braid
      const y = .11 * sin(phase.value + x * 4)
      const z = .08 * cos(phase.value + x * 6)
      rungs.setXYZ(i * 2, x, y-r*cos(a), z-r*sin(a))
      rungs.setXYZ(i * 2+1, x, y+r*cos(a), z+r*sin(a))
    }
    rungs.needsUpdate = true
  }
}

// Five die layers with independent contact arrays and printed circuit traces.
function skills(group, low, { amber, steel, dark, copper, pearl }) {
  const package3d = add(group, new Group())
  const layers = []
  const board = new RoundedBoxGeometry(1.99, .116, 1.99, low ? 1 : 2, .049)
  const circuit = []
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4
    for (let j = -5; j <= 5; j++) {
      const h = Math.abs(j) * .033 + .42
      const path = [[.39, j * .048], [h, j * .048], [h + .16, j * .095], [.96, j * .095]]
      for (let p = 0; p < 3; p++) {
        for (const [x, z] of path.slice(p, p + 2)) {
          circuit.push(x * cos(a) - z * sin(a), .063, z * cos(a) + x * sin(a))
        }
      }
    }
  }
  const leads = wires(package3d,16,0xff7c39,.9)
  const packets = dynamic(boxes(package3d,amber,16))
  for (let i = 0; i < 5; i++) {
    const layer = mesh(package3d, board, i % 2 ? steel : dark)
    layers.push(layer)
    lines(layer, circuit, i % 2 ? 0x14191f : 0xff8437)
    mesh(layer, new BoxGeometry(.8, .068, .8), i === 4 ? copper : dark, 0, .092)
    mesh(layer, new BoxGeometry(.66, .05, .66), i === 4 ? amber : steel, 0, .144)
    const pads = boxes(layer, i % 2 ? copper : pearl, 72)
    for (let j = 0; j < 18; j++) {
      const d = (j - 8.5) * .097
      for (let n = 0; n < 4; n++) {
        const side = n < 2, edge = n % 2 ? 1 : -1
        stamp(pads, j * 4 + n, side ? d : edge * .931, .024, side ? edge * .931 : d,
          side ? .056 : .145, .092, side ? .145 : .056)
      }
    }
  }
  return (time, focus, hover, beat = 0, energy = 0) => {
    const split = ease(.21,.62,beat) * (1 - .64 * ease(.77,1,beat))
    const compress = arch(ease(.01,.37,beat))
    package3d.rotation.set(.41 + compress*.71 - .42 * split, time * .27 + .67 + beat * 5.4,
      -.12 + .61 * sin(beat * Math.PI))
    const height = .6 + .4*focus + .16*hover + .08*cos(time*1.6) - compress*.38 + split*.56
    layers.forEach((layer, i) => {
      const h = i - 2
      const a = h*.95 + beat*tau
      layer.position.set(.39*split*cos(a), h*height/2, .39*split*sin(a))
      layer.rotation.y = .1*sin(time + i*.88) + h*split*.83
    })
    // Connect corresponding contact pads as the stack telescopes and twists.
    for(let n=0;n<4;n++) {
      let x,y,z
      for(let i=0;i<5;i++){
        const layer = layers[i]
        const a = n*tau/4 + tau/8 - layer.rotation.y
        const u = layer.position.x + 1.16*cos(a)
        const v = layer.position.y
        const w = layer.position.z + 1.16*sin(a)
        if(i>0) {
          const k = n*4 + i-1
          leads.setXYZ(k*2,x,y,z)
          leads.setXYZ(k*2+1,u,v,w)
          const f = (time * 1.24 + k * .137 + beat*8) % 1
          stamp(packets,k,x+(u-x)*f,y+(v-y)*f,z+(w-z)*f,.055,.052+energy*.044,.055)
        }
        x = u; y = v; z = w
      }
    }
    leads.needsUpdate = packets.instanceMatrix.needsUpdate = true
  }
}

const makers = [null, optics, register, depth, repair, research, skills]
export function createInstrument(index, low = false) {
  const group = new Group()
  const update = makers[index](group, low, {
    steel: metal(0xb9c4cf),
    dark: metal(0x262d38, .39),
    copper: metal(0xcd6032, .27),
    amber: light(0xff5523, 2.65),
    pearl: light(0xedf5ff, 1.25),
  })
  update(0, 1, 0)
  return { group, update }
}
