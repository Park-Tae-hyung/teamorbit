import * as T from '../assets/three.js';

export function scenery({wrap,map,id,stars,ghosts,color,signal}){
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{antialias:true,alpha:true});
  if(!context)return;
  const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true});
  renderer.setSize(768,660,false);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.3;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  wrap.append(canvas);
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-2.65,2.65,2.277,-2.277,0.1,54);
  camera.position.set(0,8.59,5.123);
  camera.lookAt(0,0,0);
  const sea=id===62;
  const sun=new T.DirectionalLight(id===70?0xffcc94:sea?0xcceeff:0xfff4df,2.35);
  // A small generated sky panorama gives the vessel, roofs, and glass real varying highlights.
  const skyPixels=new Uint8Array(256*128*4);
  const palette=new T.Color(color);
  for(let j=0;j<128;j++){
    for(let i=0;i<256;i++){
      const row=j/127,az=i/255,offset=(256*j+i)*4;
      const horizon=Math.exp(-Math.pow((row-.52)*7,2));
      const softbox=Math.exp(-Math.pow((row-.76)*14,2)-Math.pow((az-.27)*12,2));
      const light=.055+row*.23+.24*horizon;
      const stripe=row>.43&&row<.61&&Math.sin(az*92)>.35?.26:0;
      const channels=[palette.r,palette.g,palette.b];
      for(let c=0;c<3;c++)skyPixels[offset+c]=Math.min(255,255*(light*(.5+.5*channels[c])+stripe+softbox));
      skyPixels[offset+3]=255;
    }
  }
  const sky=new T.DataTexture(skyPixels,256,128,T.RGBAFormat);
  sky.mapping=T.EquirectangularReflectionMapping;
  sky.needsUpdate=true;
  scene.environment=sky;scene.environmentIntensity=.55;
  sun.position.set(-3,8,4);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4});
  sun.shadow.bias=-.0004;
  sun.shadow.normalBias=.009;
  scene.add(sun,new T.HemisphereLight(0xcfeaff,0x222438,1.8));
  const rim=new T.DirectionalLight(color,3.8);
  rim.position.set(3,1,-4);
  scene.add(rim);
  const mats=new Map();
  function make(parent,geo,c,x,y,z,glow=0,metal=.23){
    const k=c+'_'+glow+'_'+metal;
    let mat=mats.get(k);
    if(!mat){
      mat=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:glow,metalness:metal,roughness:.38});
      mats.set(k,mat);
    }
    const o=new T.Mesh(geo,mat);
    o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);
    return o;
  }
  const box=(g,w,h,d,c,x,y,z,glow)=>make(g,new T.BoxGeometry(w,h,d),c,x,y,z,glow);
  const ball=(g,r,c,x,y,z,glow)=>make(g,new T.SphereGeometry(r,24,16),c,x,y,z,glow);
  const cyl=(g,r,h,c,x,y,z)=>make(g,new T.CylinderGeometry(r,r,h,24),c,x,y,z);
  const ring=(g,r,c,y)=>{const o=make(g,new T.TorusGeometry(r,.025,9,36),c,0,y,0,.8);o.rotation.x=Math.PI/2;return o};
  function group(i){const g=new T.Group();g.position.set(i%5-2,0,Math.floor(i/5)-2);scene.add(g);return g}
  const shine=[],signals=[],currents=[];
  const floors=id===70?[0x314137,0x203329]:id===97?[0x291d4a,0x22183f]:sea?[0x087496,0x065782]:[0x1b3450,0x142a42];
  function pulse(g,r,c,delay){
    const o=new T.Mesh(new T.RingGeometry(r-.009,r,48),new T.MeshBasicMaterial({
      color:c,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending
    }));
    o.rotation.x=-Math.PI/2;o.position.y=.093;
    o.userData.delay=delay;g.add(o);signals.push(o);
  }
  // The water surface stays below the playable pieces and the DOM target layer.
  let water;
  if(sea){
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{clock:{value:0}},
      vertexShader:`
        varying vec2 basin;
        uniform float clock;
        void main(){
          basin=uv;
          vec3 p=position;
          p.z+=.011*sin(12.*p.x+clock)*cos(8.*p.y-.7*clock);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,
      fragmentShader:`
        varying vec2 basin;
        uniform float clock;
        void main(){
          vec2 p=basin*16.;
          float t=.5*clock;
          vec2 q=p+vec2(sin(p.y*1.3+t),cos(p.x+t*.7))*.45;
          float v=sin(q.x*1.8+.5*t)+cos(q.y*2.4-t)+sin(q.x+q.y*.93+t);
          float ridge=pow(max(0.,1.-abs(v)*.7),6.);
          float shine=.45+.42*sin(q.x*.9-t)*cos(q.y-.8*t);
          vec3 base=mix(vec3(.01,.08,.18),vec3(.03,.62,.7),shine);
          float rays=sin(q.x*2.7+q.y*.7+t*.5)*.5+.5;
          float mist=pow(rays,4.)*.17*(.5+basin.y*.5);
          float v2=sin(q.x*3.85-.25*t)+cos(q.y*1.8+t)+sin(q.x+q.y*3.7+t*.3);
          float sparkle=pow(max(0.,1.-abs(v2)*.56),11.)*ridge;
          vec3 foam=vec3(.38,.73,.88)*(ridge+sparkle*.56);
          gl_FragColor=vec4(base+foam+vec3(.5,.8,1.)*mist,.42+.38*ridge);
        }`
    });
    water=new T.Mesh(new T.PlaneGeometry(5,5,66,66),material);
    water.rotation.x=-Math.PI/2;
    water.position.y=.011;
    scene.add(water);
  }
  // Stars, snow-like particles or drifting bubbles.
  const motes=new Float32Array(150*3);
  for(let n=0;n<motes.length;n+=3){
    motes[n]=Math.random()*5-2.5;
    motes[n+1]=Math.random()*.7+.03;
    motes[n+2]=Math.random()*5-2.5;
  }
  const dustShape=new T.BufferGeometry();
  dustShape.setAttribute('position',new T.BufferAttribute(motes,3));
  const dust=new T.Points(dustShape,new T.PointsMaterial({
    color:sea?0x98fffe:color,size:sea?.019:.012,transparent:true,opacity:.71,depthWrite:false,blending:T.AdditiveBlending
  }));
  scene.add(dust);
  for(let i=0;i<25;i++){
    const g=group(i), t=map[i];
    box(g,.975,.165,.975,floors[i%2],0,-.092,0);
    box(g,.98,.04,.98,id===97?0x942bff:id===70?0x34825a:0x057692,0,-.14,0,.32);
    if(t==='~'){
      for(let j=0;j<3;j++){
        const a=make(g,new T.TorusGeometry(.15+j*.095,.013,6,36,4.75),0x9bffff,0,.044,0,.5);
        a.rotation.x=-Math.PI/2;currents.push(a);
      }
    }
    if(t==='#'){
      if(sea){
        for(let j=0;j<3;j++){
          const rock=make(g,new T.DodecahedronGeometry(.32-j*.04),0x59636c,Math.sin(j*3.2)*2,.12,j*.21-.2);
          rock.rotation.set(j,.3*j,.18*j);
        }
      }else{
        for(let j=0;j<3;j++){
          let h=.26+((i+2*j)%4)*.087,x=j*.246-.246,z=(j%2)*.24-.12;
          box(g,.23,h,.44,0x405169,x,h/2,z);
          box(g,.18,.03,.36,id===97?0xa662ed:0x7f96aa,x,h+.01,z);
          if(j===1){
            box(g,.11,.05,.12,0x25314c,x,h+.042,z+.066);
            cyl(g,.012,.13,0x95b8ce,x,h+.1,z-.108);
            ball(g,.024,id===70?0xff6922:0x77faff,x,h+.175,z-.108,1.45);
          }
          for(let l=.08;l<h;l+=.11)box(g,.135,.035,.01,id===97?0x59ceff:0xffbd68,x,l,z+.224,.5);
        }
      }
    }
    if(t==='@'){
      pulse(g,.45,0xd3aaff,i*.2);
      cyl(g,.37,.055,0x30225d,0,.028,0);
      ring(g,.32,0xc78eff,.085);ring(g,.24,0xab52ff,.07);ring(g,.15,0xfbdeff,.06);
    }
    if(t==='f'){cyl(g,.28,.08,0x00b581,0,.045,0);ring(g,.32,0x43ffc4,.08)}
    if(t==='*'){
      pulse(g,.46,0xffcf63,i*.47);
      cyl(g,.27,.05,0x604212,0,.03,0);ring(g,.27,0xffba44,.06);
      let gem;
      if(sea){
        gem=new T.Group();g.add(gem);
        cyl(gem,.145,.2,0xee5221,0,.04,0);
        cyl(gem,.153,.076,0xffffff,0,.056,0);
        cyl(gem,.032,.25,0xf2cb8a,0,.19,0);
        ball(gem,.075,0xff9236,0,.33,0,1.4);
      }else if(id===53){
        gem=new T.Group();g.add(gem);
        cyl(gem,.043,.41,0xfdd998,0,.065,0);
        ring(gem,.103,0xffb82f,.176);ring(gem,.133,0xffb82f,.09);
        ball(gem,.093,0xffcf45,0,.25,0,.7);
      }else gem=make(g,new T.OctahedronGeometry(.219),0xffb01f,0,.27,0,.32,.54);
      shine.push(gem);
    }
  }
  const player=group(0);
  ring(player,.36,0x8dfbff,.038);
  if(sea){
    pulse(player,.46,0x8ef8ff,0);
    const hull=ball(player,.235,0xfaa72c,0,.235,0);
    hull.scale.set(1,1,1.55);
    cyl(player,.133,.17,0x1c3451,0,.39,0);
    cyl(player,.14,.055,0xfbd147,0,.49,0);
    ball(player,.149,0x95ecff,0,.26,.235,.4);
    const windshield=make(player,new T.TorusGeometry(.151,.018,10,40),0x243651,0,.26,.243,.04,.66);
    windshield.rotation.x=-.11;
    const belt=make(player,new T.TorusGeometry(.23,.013,8,40),0x152841,0,.235,-.08,0,.67);
    const thruster=make(player,new T.CylinderGeometry(.07,.106,.145,24),0x445566,0,.235,-.34,0,.56);
    thruster.rotation.x=Math.PI/2;
    box(player,.7,.054,.136,0xf9a038,0,.21,-.1);
    cyl(player,.029,.174,0xf7b547,.08,.56,-.06);
    ball(player,.046,0xff5633,.08,.65,-.06,.7);
    for(let k of [-1,1]){
      ball(player,.064,0x154675,k*.2,.255,-.024,.3);
      ball(player,.043,0xe1fbff,k*.139,.254,.249,.95);
    }
  }else{
    cyl(player,.158,.31,0x3189ca,0,.182,0);
    const head=ball(player,.234,0xe2fafb,0,.389,0);
    head.scale.y=.83;
    const visor=ball(player,.162,0x122c4f,0,.43,.119);
    visor.scale.set(1.16,.66,.72);
    for(const x of [-.085,.085])ball(player,.026,0x20faff,x,.451,.204,1.4);
    for(const x of [-.21,.21])ball(player,.07,0x3895dd,x,.24,.026);
    for(const x of [-.1,.1])ball(player,.079,0xf6f8fc,x,.06,.06);
  }
  const shades=ghosts.map(i=>{
    const g=group(i);
    ball(g,.234,0xfb5641,0,.282,0,.25);
    for(const x of [-.083,.083])ball(g,.051,0x222233,x,.343,.188);
    return g;
  });
  let disposed=false,frame=0,lastFrame=-1000,changeTime=-1000;
  const from=player.position.clone(),to=player.position.clone();
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let prevPos=0,rotationTarget=0,rotationStart=0;
  function render(now){
    if(disposed)return;
    const t=now*.001;
    const progress=reduced?1:T.MathUtils.clamp((now-changeTime)/260,0,1);
    const eased=progress*progress*(3-2*progress);
    player.position.lerpVectors(from,to,eased);
    player.position.y=(sea?.024:.085)*Math.sin(progress*Math.PI)+(reduced?0:.014*Math.sin(t*2.8));
    player.rotation.y=T.MathUtils.lerp(rotationStart,rotationTarget,eased);
    player.rotation.z=sea&&!reduced?.053*Math.sin(t*2.3):0;
    for(const shade of shades)shade.position.y=.04*Math.sin(t*3.2+shade.position.x);
    shine.forEach((o,i)=>{
      o.rotation.y=t*1.27+i;
      o.position.y=.225+.036*Math.sin(3.2*t+i*1.5);
    });
    if(water)water.material.uniforms.clock.value=t;
    for(const o of signals){
      const phase=(t*.59+o.userData.delay)%1;
      o.scale.setScalar(.55+.47*phase);o.material.opacity=.82*(1-phase);
    }
    currents.forEach((o,i)=>{o.rotation.z=-t*2.4+i*.7});
    dust.position.y=.05*Math.cos(t);
    dust.rotation.y=.027*Math.sin(t*.3);
    renderer.render(scene,camera);
  }
  function loop(now){
    if(disposed)return;
    if(!document.hidden&&(now-lastFrame>56||now-changeTime<300)){
      render(now);
      lastFrame=now;
    }
    frame=requestAnimationFrame(loop);
  }
  if(!reduced)frame=requestAnimationFrame(loop);
  function update(pos,got,count){
    if(disposed)return;
    if(pos!==prevPos){
      from.copy(player.position);to.set(pos%5-2,0,Math.floor(pos/5)-2);
      // Teleports and resets change position instantly.
      if(from.distanceTo(to)>2.1)from.copy(to);
      rotationStart=player.rotation.y;
      if(sea){
        const dx=(pos%5)-(prevPos%5),dz=Math.floor(pos/5)-Math.floor(prevPos/5);
        let delta=Math.atan2(dx,dz)-rotationStart;
        rotationTarget=rotationStart+Math.atan2(Math.sin(delta),Math.cos(delta));
      }else rotationTarget=.35*Math.sign((pos%5)-(prevPos%5));
      prevPos=pos;changeTime=performance.now();
    }
    for(const [idx,g] of shades.entries()){
      g.position.x=(ghosts[idx]+count%2)%5-2;
    }
    shine.forEach((o,i)=>{o.parent.visible=!(got&(1<<i))});
    render(performance.now());
  }
  function dispose(){
    if(disposed)return;
    disposed=true;
    cancelAnimationFrame(frame);
    sky.dispose();
    for(const o of signals)o.material.dispose();
    dust.material.dispose();
    water?.material.dispose();
    scene.traverse(m=>{m.geometry?.dispose()});
    for(const mat of mats.values())mat.dispose();
    renderer.dispose();renderer.forceContextLoss();canvas.remove();
  }
  signal.addEventListener('abort',dispose,{once:true});
  return {update,dispose};
}
