// Night Orbit. F-sharp minor, 120 BPM. One step is a sixteenth note.
const beat = 60 / 120
export const bar = 4 * beat
export const bars = 32
const step = beat / 4
const hz = midi => 440 * 2 ** ((midi - 69) / 12)

// Bass plus open voicings. Keep the ninth floating over the changes.
const harmony = [
  [30, 49, 56, 57, 64], [30, 52, 56, 61, 64],
  [26, 50, 57, 61, 64], [26, 52, 57, 61, 66],
  [33, 49, 56, 59, 64], [33, 52, 56, 61, 64],
  [28, 52, 56, 59, 66], [28, 47, 54, 59, 64]
]
// A short syncopated call, then a lower answer. [step, pitch, gate in steps]
const riff = [
  [[0,66,2],[3,73,1],[6,76,3],[11,73,1],[14,68,2]],
  [[2,69,2],[6,66,3],[12,61,1]],
  [[0,66,2],[3,73,1],[6,76,3],[10,73,1],[13,69,2]],
  [[2,64,2],[5,66,4],[12,69,1],[14,73,1]],
  [[0,76,3],[6,73,2],[9,68,1],[11,69,2]],
  [[2,64,2],[6,61,4],[14,64,1]],
  [[0,66,2],[3,71,1],[6,76,3],[11,71,1],[14,68,2]],
  [[2,66,2],[6,64,3],[12,61,1],[15,64,1]]
]

export function score(ctx, output) {
  const sub = ctx.createPeriodicWave(new Float32Array(6),new Float32Array([0,1,.48,.29,.12,.08]))
  const synth = ctx.createGain()
  const space = ctx.createGain()
  synth.connect(output)
  space.connect(synth)
  // Only the melodic voices feed the stereo delay. Keep the low end centred.
  for (const [pan, length] of [[-.76,.75],[.76,1.5]]) {
    const echo=ctx.createDelay(1)
    const filter=ctx.createBiquadFilter()
    const level=ctx.createGain()
    const side=ctx.createStereoPanner()
    echo.delayTime.value=beat*length
    filter.frequency.value=2050
    level.gain.value=.23
    side.pan.value=pan
    space.connect(echo).connect(filter).connect(level).connect(side).connect(synth)
    level.connect(echo)
  }

  function voice(source, bus, t, level, attack, hold, release, pan=0, filter=null) {
    const env=ctx.createGain()
    const end=t+attack+hold
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(level,t+attack)
    env.gain.setValueAtTime(level,end)
    env.gain.exponentialRampToValueAtTime(.00001,end+release)
    env.gain.linearRampToValueAtTime(0,end+release+.005)
    if(filter) source.connect(filter).connect(env)
    else source.connect(env)
    if(pan){
      const stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      env.connect(stereo).connect(bus)
    }else env.connect(bus)
    source.start(t)
    source.stop(end+release+.01)
  }

  function tone(type,frequency){
    const osc=ctx.createOscillator()
    if(typeof type==='string') osc.type=type
    else osc.setPeriodicWave(type)
    osc.frequency.value=frequency
    return osc
  }

  function cutoff(type,frequency,q=.65){
    const filter=ctx.createBiquadFilter()
    filter.type=type
    filter.frequency.value=frequency
    filter.Q.value=q
    return filter
  }

  // Short, filtered transients for the hats and clap. No continuous noise bed.
  const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.4),ctx.sampleRate)
  const data=buffer.getChannelData(0)
  let seed=127
  for(let n=0;n<data.length;n++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    data[n]=seed/2147483648-1
  }
  function hit(t,level,length,frequency,pan,hat=false){
    const sample=ctx.createBufferSource()
    sample.buffer=buffer
    voice(sample,output,t,level,.001,0,length,pan,cutoff(hat?'highpass':'bandpass',frequency,hat?.65:1.1))
  }

  function kick(t){
    const drum=tone('sine',158)
    drum.frequency.setValueAtTime(158,t)
    drum.frequency.exponentialRampToValueAtTime(55,t+.049)
    drum.frequency.exponentialRampToValueAtTime(46,t+.29)
    voice(drum,output,t,.32,.003,.026,.41)
    voice(tone('triangle',109),output,t,.074,.002,0,.12)
    synth.gain.setValueAtTime(1,t)
    synth.gain.linearRampToValueAtTime(.41,t+.008)
    synth.gain.exponentialRampToValueAtTime(1,t+.21)
  }

  function lead(t,pitch,gate,level,pan){
    const f=hz(pitch)
    const filter=cutoff('lowpass',f*4,2.1)
    filter.frequency.setValueAtTime(f*4,t)
    filter.frequency.exponentialRampToValueAtTime(f*1.12,t+.09+gate*.035)
    const osc=tone('sawtooth',f)
    osc.detune.setValueAtTime(-37,t)
    osc.detune.linearRampToValueAtTime(0,t+.033)
    voice(osc,space,t,level,.009,gate*.033,.61,pan,filter)
    voice(tone('sine',f*.5),space,t,level*.55,.018,gate*.04,.49,-pan)
  }

  return function scheduleBar(number,t){
    const i=number%bars
    const section=i%8
    const [root,...chord]=harmony[section]
    const drift=i>=16 && i<20
    const full=(i>=8 && i<16) || (i>=20 && i<30)
    const turn=i%8===7
    const at=n=>t+n*step+(n%2?.012:0)

    // Slowly opening, detuned stereo chords carry through the drum break.
    chord.forEach((pitch,j)=>{
      const pan=j%2?.58:-.58
      const filter=cutoff('lowpass',380)
      filter.frequency.setValueAtTime(380,t)
      filter.frequency.linearRampToValueAtTime(drift?1400:860,t+1.36)
      filter.frequency.exponentialRampToValueAtTime(310,t+2.55)
      voice(tone('sawtooth',hz(pitch+(j%2?.065:-.065))),synth,t,drift?.044:.029,.51,1.04,1.76,pan,filter)
    })

    const kicks=drift?[]:turn?[0,6,10]:full?[0,4,8,12]:[0,6,10]
    for(const n of kicks) kick(at(n))
    if(!drift){
      for(const n of [4,12]){
        const time=at(n)+.009
        voice(tone('triangle',184),output,time,.06,.002,0,.18)
        hit(time,.093,.092,1350,-.17)
        hit(time+.014,.088,.25,2100,.2)
      }
      for(const n of [2,6,10,14]){
        hit(at(n),full?.055:.035,n===14?.27:.14,6600,n%8===2?.32:-.32,true)
        if(full) hit(at(n+1),.019,.063,7900,-.2,true)
      }
    }

    const groove=drift?[0]:full?[0,3,6,7,10,11,14]:[0,3,6,10,14]
    for(const n of groove){
      const pitch=root+((n===7 || n===14)?12:0)
      const length=drift?1.38:n===0?.19:n%2?.046:.097
      voice(tone(sub,hz(pitch)),synth,at(n),n%2?.092:.17,.015,length,.31)
    }
    for(const [n,pitch,gate] of riff[section]){
      if(drift && n>3)continue
      if(i===31 && n>6)continue
      lead(at(n),pitch,gate,drift?.056:.092,n%2?.14:-.12)
    }
    if(full){
      for(const n of [1,5,9,13]){
        const pitch=chord[(n-1)/4]
        lead(at(n),pitch,1,.041,n<8?-.5:.5)
      }
    }
  }
}

export function music(ctx) {
  const master=ctx.createGain()
  master.gain.value=0
  master.connect(ctx.destination)
  const schedule=score(ctx,master)
  let number=0, next=ctx.currentTime+.04, timer
  function fill(){
    // AudioContext time freezes on suspend. Schedule ahead of heavy WebGL frames.
    while(next<ctx.currentTime+1.5){
      if(next>=ctx.currentTime) schedule(number,next)
      next+=bar
      number++
    }
  }
  return {
    gain:master.gain,
    start(){
      fill()
      timer ??= setInterval(fill,300)
    },
    stop(){
      clearInterval(timer)
      timer=undefined
    }
  }
}

