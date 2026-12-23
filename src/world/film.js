import {
  WebGLRenderTarget, Mesh, PlaneGeometry, ShaderMaterial, LinearMipmapLinearFilter,
  OrthographicCamera, Vector2, HalfFloatType, UnsignedByteType
} from 'three'

// One mip chain supplies three glow radii, sharing a composite pass with lens effects.
export function film(renderer,low){
  const target=new WebGLRenderTarget(1,1,{
    type: !low && renderer.extensions.has('EXT_color_buffer_float') ? HalfFloatType : UnsignedByteType,
    minFilter:LinearMipmapLinearFilter,generateMipmaps:true
  })
  const uniforms={
    photo:{value:target.texture},size:{value:new Vector2()},time:{value:0},
    pilot:{value:0},mouse:{value:new Vector2()},stop:{value:0},
    center:{value:new Vector2()},end:{value:0},rush:{value:0},energy:{value:0},leg:{value:0},passage:{value:0}
  }
  const screen=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms,
    depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    varying vec2 v;
    uniform sampler2D photo;
    uniform vec2 size,center;
    uniform float time,end,rush,energy,leg,passage;
    uniform float pilot,stop;
    uniform vec2 mouse;
    float hash(vec2 p){
      vec3 a=fract(vec3(p.xyx)*.1031);
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),u=fract(p);
      u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
    }
    float mist(vec2 p){
      return noise(p)*.52+noise(p*2.15)*.27+noise(p*4.44)*.14+noise(p*9.3)*.07;
    }
    vec3 orbitSky(vec2 p){
      vec2 uv=p+.021*mouse;
      float dust=mist(uv*5.+vec2(.034*time,0.));
      float band=uv.y-.25*uv.x+.27*dust;
      vec3 nebula=mix(vec3(.022,.095,.33),vec3(.17,.39,.62),dust);
      vec3 c=vec3(.004,.009,.029)+nebula*exp(-abs(band)*4.)*dust*1.65;
      vec2 star=uv*145.;
      vec2 cell=floor(star);
      float seed=hash(cell);
      c+=vec3(.48,.68,1.)*step(.954,seed)*exp(-length(fract(star)-.5)*12.)*(.6+.4*sin(3.*time+seed*970.));
      // The planet's atmospheric rim and sun track the distant sky.
      vec2 q=uv-vec2(.14,-.095);
      float r=length(q)-.392;
      vec2 sun=uv-vec2(-.184,.127);
      float light=exp(-length(sun)*6.);
      c+=vec3(.07,.38,1.)*exp(-abs(r)*10.);
      c+=vec3(1.,.32,.08)*light*1.25;
      if(r<0.){
        float z=sqrt(max(0.,.392*.392-dot(q,q)));
        float cloud=mist(vec2(q.x*14.+z*6.,q.y*25.+z*11.)+time*.034);
        c=mix(vec3(.002,.006,.02),vec3(.042,.23,.55),exp(13.*r)*(.26+cloud));
        c+=vec3(.9,.19,.035)*light*exp(28.*r);
      }
      c+=vec3(.18,.65,1.)*(exp(-abs(r)*155.)*.86+exp(-abs(r)*43.)*.34);
      c+=vec3(1.,.52,.18)*light*(exp(-abs(r)*95.)*2.+exp(-abs(sun.y)*310.)*.38);
      return c;
    }
    void main(){
      vec2 p=(v-center)*size/size.y;
      float speed=rush*(.15+.85*energy);
      vec2 ca=(v-.5)*(1.12+speed*8.)/size;
      vec4 raw=texture2D(photo,v);
      vec3 c=vec3(texture2D(photo,v+ca).r,raw.g,texture2D(photo,v-ca).b);
      vec3 haze=texture2D(photo,v,2.7).rgb*.046+texture2D(photo,v,4.7).rgb*.054+texture2D(photo,v,6.7).rgb*.043;
      // Stretch bright sources in the direction of the vanishing point.
      if(speed>.001){
        vec2 ray=(v-.5)*speed*.14;
        c=mix(c,(texture2D(photo,v-ray).rgb+
          texture2D(photo,v-ray*.68).rgb+
          texture2D(photo,v-ray*.32).rgb)/3.,speed*.36);
      }
      float cloud=noise(p*3.+vec2(.035*time,0.))*.65+noise(p*6.-.012*time)*.35;
      float light=exp(-3.85*length(p-vec2(.08,.15)));
      vec3 sky=vec3(.0026,.0032,.0048)+vec3(.052,.067,.088)*light*(cloud+.34);
      sky+=vec3(.032,.009,.002)*exp(-6.*length(p-vec2(.17,-.16)))*cloud;
      float chapter=floor(stop+.5);
      vec3 color=vec3(1.,.22,.047);
      if(chapter==1.) color=vec3(.18,.44,1.);
      if(chapter==2.) color=vec3(.96,.41,.054);
      if(chapter==3.) color=vec3(.03,.85,1.);
      if(chapter==4.) color=vec3(1.,.095,.23);
      if(chapter==5.) color=vec3(.54,.18,1.);
      if(chapter==6.) color=vec3(.06,1.,.53);
      float radius=length(p);
      sky+=color*(.028+.036*energy)*exp(-7.4*abs(radius-.32))*cloud;
      if(chapter>0. && chapter<7.){
        vec2 st=p+.04*mouse;
        float fold=st.y+.24*sin(st.x*3.+time*.26+chapter);
        float curtain=mist(st*vec2(8.,3.)+time*.063);
        float ribbon=exp(-abs(fold+.45*(curtain-.5))*6.);
        sky+=color*(.19*ribbon*curtain+.15*exp(-radius*3.))*(1.-passage);
      }
      if(pilot>.001) sky=mix(sky,orbitSky(p),pilot);
      // A distant luminous horizon follows the last turn of the track.
      if(end>.0){
        float limb=length((p+vec2(.0,1.54))*vec2(.75,1.))-1.233;
        float sun=length(p+vec2(.0,.303));
        float wisps=noise(p*vec2(8.,3.)+time*.09);
        vec3 dawn=vec3(1.,.195,.028)*(exp(-abs(limb)*32.)*.39+exp(-abs(limb)*275.)*2.2);
        dawn+=vec3(.95,.29,.08)*exp(-sun*7.2)*(.7+wisps*.6);
        dawn+=vec3(.46,.63,1.)*exp(-abs(limb)*7.)*.19*wisps;
        dawn*=smoothstep(-.04,.003,limb);
        sky=mix(sky,vec3(.003,.004,.01)+dawn,end);
      }
      c+=sky*(1.-clamp(raw.a,0.,1.))+haze;
      float shade=1.-smoothstep(.39,.625,v.x);
      if(size.x/size.y<1.) shade=1.-smoothstep(.44,.67,v.y);
      c*=1.-.85*shade*(1.-max(passage,end));
      c+=color*passage*(.18+.28*speed)*exp(-12.*radius);
      c+=color*passage*exp(-abs(p.y)*320.-abs(p.x)*6.)*.38;
      c*=1.-.75*dot(v-.5,v-.5);
      c=clamp(c,0.,32.);
      c=c/(1.+.68*c);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(hash(gl_FragCoord.xy+floor(time*12.))-.5)*.026;
    }`
  }))
  const camera=new OrthographicCamera(-1,1,1,-1,0,1)
  screen.frustumCulled=false
  return {
    prepare(scene,eye){
      renderer.setRenderTarget(target)
      const geometry=renderer.compileAsync(scene,eye)
      renderer.setRenderTarget(null)
      return Promise.all([geometry,renderer.compileAsync(screen,camera)])
    },
    resize(w,h){
      target.setSize(w,h)
      uniforms.size.value.set(w,h)
    },
    render(scene,eye,t,x,y,end,rush,energy,leg,passage,pilot,px,py,stop){
      uniforms.pilot.value=pilot
      uniforms.mouse.value.set(px,py)
      uniforms.stop.value=stop
      uniforms.center.value.set(x,1-y)
      uniforms.time.value=t
      uniforms.end.value=end
      uniforms.rush.value=rush
      uniforms.energy.value=energy
      uniforms.leg.value=leg
      uniforms.passage.value=passage
      renderer.setRenderTarget(target)
      renderer.render(scene,eye)
      renderer.setRenderTarget(null)
      renderer.render(screen,camera)
    },
    dispose(){
      target.dispose()
      screen.material.dispose()
      screen.geometry.dispose()
    }
  }
}
