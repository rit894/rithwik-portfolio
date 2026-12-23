import {
  Group, PlaneGeometry, Mesh, InstancedMesh, IcosahedronGeometry, Object3D,
  MeshStandardMaterial, ShaderMaterial, Color, MathUtils
} from 'three'

// A seeded height field keeps the ridge still when motion is toggled or a tab restores.
export function landscape(low){
  let seed=812
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const group=new Group()
  const geo=new PlaneGeometry(64,27,low?100:210,low?54:112)
  geo.rotateX(-Math.PI/2)
  const vertices=geo.attributes.position
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),z=vertices.getZ(i)
    let ridge=0
    for(let k=1;k<24;k*=2){
      ridge+=Math.abs(Math.cos((x*.55+z*.29)*k)*Math.sin((z*.52-x*.18)*k))/k
    }
    const relief=.73+Math.min(1,Math.abs(x)/9)*1.45
    const h=relief*(ridge+.16*rand())+.25*Math.cos(x*1.6)
    vertices.setY(i,h-(13.5-z)*.124-5*MathUtils.smoothstep(z,11,13.5))
  }
  geo.computeVertexNormals()
  const ground=new Mesh(geo,new ShaderMaterial({
    vertexShader:`
      varying vec3 p;
      varying vec3 n;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      varying vec3 n;
      void main(){
        vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
        float light=max(0.,dot(normal,normalize(vec3(-.72,.38,-.6))));
        float grit=fract(sin(dot(floor(p.xz*82.),vec2(12.1,37.4)))*1452.89);
        vec3 c=vec3(.004,.009,.021)+vec3(.064,.145,.27)*pow(light,1.8)*(.45+.6*grit);
        c+=vec3(.46,.13,.04)*pow(light,5.)*smoothstep(.42,.93,n.y);
        float fog=1.-smoothstep(-13.,10.,p.z);
        gl_FragColor=vec4(mix(c,vec3(.068,.135,.26),fog*.83),1.);
      }`
  }))
  group.add(ground)
  ground.position.set(0,-3.85,-19)
  const rock=new IcosahedronGeometry(1,1)
  const a=rock.attributes.position
  for(let i=0;i<a.count;i++){
    const s=.9+.21*Math.sin(a.getX(i)*8+a.getY(i)*5+a.getZ(i)*9)
    a.setXYZ(i,a.getX(i)*s,a.getY(i)*s,a.getZ(i)*s)
  }
  rock.computeVertexNormals()
  const debris=new InstancedMesh(rock,new MeshStandardMaterial({
    color:0x435574,flatShading:true,metalness:.43,roughness:.72
  }),low?48:105)
  debris.frustumCulled=false
  group.add(debris)
  const tmp=new Object3D()
  const bodies=Array.from({length:debris.count},(_,i)=>({
    angle:i*2.39996, radius:3.26+rand()*3.8, z:rand()*8-5,
    size:.02+.28*rand()**3, speed:.055+.07*rand()
  }))
  return {group,update(t,reveal,mobile){
    group.visible=reveal<1
    if(!group.visible)return
    ground.position.y=(mobile?-3.15:-3.85)-reveal*15
    for(let i=0;i<bodies.length;i++){
      const b=bodies[i],phase=b.angle+t*b.speed+reveal*.52
      const x=Math.cos(phase)*b.radius, y=Math.sin(phase)*b.radius*.73
      const size=b.size*(1-reveal)*MathUtils.smoothstep(x,-5,-2)
      tmp.position.set(x+reveal*x,y+.26*x,-10+b.z+reveal*4)
      tmp.rotation.set(t*b.speed*4+b.angle,t*.17+i,phase)
      tmp.scale.set(size,size*.73,size*1.28)
      tmp.updateMatrix()
      debris.setMatrixAt(i,tmp.matrix)
    }
    debris.instanceMatrix.needsUpdate=true
  }}
}

// Curves of data flow behind each instrument, matching the subject of that stop.
const tones=[0,0x528aff,0xff832e,0x1addee,0xff305b,0x9970ff,0x15efad]
export function dataField(low){
  const count=low?440:1040
  const mat=new ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{time:{value:0},chapter:{value:0},ink:{value:new Color()},power:{value:0}},
    vertexShader:`
      uniform float time,chapter,power;
      varying float glow;
      void main(){
        float id=float(gl_InstanceID);
        float strand=mod(id,4.);
        float u=floor(id/4.)/${(count/4).toFixed(1)};
        float phase=u*6.283185+time*.28+strand*1.571;
        float x=u*14.-7.;
        float wave=sin(x*1.25+time+strand*.5);
        vec3 p=vec3(x,wave*1.5,-1.);
        vec3 s=vec3(.015,.05,.015);
        if(chapter<1.5){
          p=vec3(3.6*cos(phase),2.9*sin(phase),sin(phase*3.+time)*1.6);
          p.y+=strand*.23;
        }else if(chapter<2.5){
          p.y=sin(x*.6+time*.6)+strand*.58-1.6;
          p.z=sin(x+time*.7);
          s.y=.04+.32*pow(.5+.5*wave,5.);
        }else if(chapter<3.5){
          p=vec3(x,1.26*wave+strand*.44-.8,cos(x*.72-time)*2.);
          s.y=.12+.26*abs(wave);
        }else if(chapter<4.5){
          vec2 dir=vec2(cos(phase),sin(phase));
          p=vec3(dir*3.1/max(abs(dir.x),abs(dir.y)),strand*.83);
          p.xy*=mat2(cos(time*.2),sin(time*.2),-sin(time*.2),cos(time*.2));
        }else if(chapter<5.5){
          float a=x*1.45+time+strand*1.57;
          p=vec3(x,sin(a)*1.9,cos(a)*1.9);
          s.y=.07+.4*pow(sin(x*5.+time),4.);
        }else{
          p=vec3(3.35*cos(phase),strand*.91-1.5+.47*sin(phase*3.+time),3.35*sin(phase));
          s.y=.04+.16*abs(wave);
        }
        glow=power*(.22+.78*pow(.5+.5*sin(u*25.-time*2.3+strand),6.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p+position*s,1.);
      }`,
    fragmentShader:`
      uniform vec3 ink;
      varying float glow;
      void main(){gl_FragColor=vec4(ink*1.5,glow);}
    `
  })
  const mesh=new InstancedMesh(new IcosahedronGeometry(1),mat,count)
  mesh.frustumCulled=false
  return {mesh,update(t,index,strength,scale){
    mesh.visible=index>0 && index<7 && strength>.001
    if(!mesh.visible)return
    const u=mat.uniforms
    u.time.value=t
    u.chapter.value=index
    u.ink.value.setHex(tones[index])
    u.power.value=strength
    mesh.rotation.z=.24*Math.sin(index*2.)+.07*Math.sin(t*.5)
    mesh.scale.setScalar(scale)
  }}
}
