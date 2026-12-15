import * as T from './assets/three.js'

// A virtual strip-light studio, evaluated in view space. No HDR downloads.
const vertexShader=`
 varying vec3 N;
 varying float height;
 void main(){
  N=normalMatrix*normal;
  height=(modelMatrix*vec4(position,1.)).y;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const fragmentShader=`
 varying vec3 N;
 varying float height;
 uniform vec3 metal;
 uniform float enamel;
 uniform float phase;
 float strip(float x,float h,float w){return 1.-smoothstep(h,h+w,abs(x));}
 void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float u=atan(r.x,r.z)+.08*sin(phase);
  float v=r.y;
  float light=.11+.62*smoothstep(-.02,.58,v)+.30*strip(v+.34,.04,.30);
  light+=.67*strip(u-.12,.18,.73)+.45*strip(u+2.3,.02,.35);
  light*=1.-.76*strip(v+.11,.025,.07);
  light+=1.8*strip(u+.87,.115,.32)+3.3*strip(u+.95,.025,.09);
  light+=2.45*strip(u-1.62,.085,.14)+1.75*strip(u-1.93,.02,.045);
  light+=1.22*strip(u+.35,.015,.065)+2.35*strip(v-.82,.03,.15);
  light+=1.95*strip(v+.71,.028,.075);
  float rim=pow(max(0.,1.-n.z),3.);
  vec3 color=metal*light;
  color+=mix(vec3(.99,.65,.27),vec3(.52,.71,1.),enamel)*rim*.62;
  color+=vec3(.83,.93,1.)*max(0.,light-1.64)*mix(.41,.06,enamel);
  float glint=strip(height-.44*n.x-2.7*sin(phase*.73),.006,.08);
  color+=glint*max(.0,n.z)*light*vec3(.8,.76,.61)*(.8-.68*enamel);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`

function model(){
 const group=new T.Group(), phase={value:0}
 const finish=(hex,dark=0)=>new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,
   uniforms:{metal:{value:new T.Color(hex)},enamel:{value:dark},phase}})
 const gold=finish(0xfcb031),light=finish(0xffdb77),bronze=finish(0xb4530f),black=finish(0x182142,1)
 function put(geom,mat=gold,x=0,y=0,z=0){
  const mesh=new T.Mesh(geom,mat)
  mesh.position.set(x,y,z)
  group.add(mesh)
  return mesh
 }
 function turn(points,mat=gold){
  return put(new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),80),mat)
 }
 function ring(y,r,t,mat=gold){
  put(new T.TorusGeometry(r,t,10,80),mat,0,y).rotation.x=Math.PI/2
 }
 function curve(points,thickness,mat=gold){
  const spline=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  return put(new T.TubeGeometry(spline,42,thickness,10,false),mat)
 }
 // Black lacquer plinth with machined gold bands.
 turn([[0,-1.68],[.88,-1.68],[.94,-1.64],[.94,-1.57],[.89,-1.53],[.78,-1.51],[.74,-1.23],[.69,-1.17],[0,-1.17]],black)
 ring(-1.645,.916,.026)
 ring(-1.523,.85,.037,light)
 ring(-1.22,.735,.026)
 ring(-1.178,.68,.025,light)
 // Baluster stem, bowl and recessed inner surface.
 turn([[0,-1.17],[.58,-1.17],[.58,-1.09],[.47,-1.04],[.32,-.99],[.24,-.88],[.19,-.77],[.18,-.59],[.25,-.44],[.32,-.38],[.31,-.28]])
 ring(-1.09,.558,.03)
 ring(-.97,.32,.035,light)
 ring(-.59,.22,.055,bronze)
 ring(-.54,.236,.046,light)
 turn([[.26,-.38],[.38,-.32],[.53,-.22],[.69,-.08],[.85,.13],[.98,.38],[1.056,.69],[1.10,1.03],[1.14,1.36],[1.18,1.5],[1.09,1.5],[1.024,1.18],[.95,.84],[.87,.54],[.71,.25],[.45,.1],[0,.05]])
 ring(-.34,.36,.048,light)
 ring(1.5,1.15,.068,light)
 ring(1.365,1.134,.023,bronze)
 ring(1.32,1.132,.018,light)
 ring(.033,.778,.026,light)
 // Swept handles with a curled volute and bright bevel.
 for(const side of [1,-1]){
  const path=[[1.09,1.14],[1.36,1.31],[1.61,1.3],[1.71,1.1],[1.62,.79],[1.45,.52],[1.12,.30],[.84,.15],[.69,.12]].map(([x,y])=>[side*x,y,0])
  curve(path,.099)
  curve(path.map(([x,y])=>[x,y,.091]),.021,light)
  curve([[1.47,.54],[1.35,.76],[1.46,.87],[1.53,.78]].map(([x,y])=>[side*x,y,.01]),.042)
  put(new T.SphereGeometry(.11,16,10),light,side*1.12,1.15,0)
  put(new T.SphereGeometry(.115,16,10),gold,side*.86,.158,0)
 }
 const badgeY=.75,badgeZ=1.064
 // Face the inset medallion slightly upward to match the slope of the cup.
 const badge=new T.Group()
 group.add(badge)
 badge.position.set(0,badgeY,badgeZ)
 badge.rotation.x=.164
 function front(geo,mat,z){
  const item=put(geo,mat,0,0,z)
  badge.add(item)
  return item
 }
 front(new T.CylinderGeometry(.5,.49,.145,64),bronze,-.035).rotation.x=Math.PI/2
 front(new T.CircleGeometry(.46,64),black,.045)
 front(new T.TorusGeometry(.47,.042,10,64),light,.055)
 front(new T.TorusGeometry(.409,.008,6,64),gold,.057)
 const vertices=[]
 const edge=i=>[Math.sin(i*Math.PI/5)*(i%2?.177:.382),Math.cos(i*Math.PI/5)*(i%2?.177:.382),i%2?.046:0]
 for(let i=0;i<10;i++)vertices.push(0,0,.17,...edge(i+1),...edge(i))
 const star=new T.BufferGeometry()
 star.setAttribute('position',new T.Float32BufferAttribute(vertices,3));star.computeVertexNormals()
 front(star,light,.064)
 for(let i=-2;i<=2;i++){
  const a=i*.198
  const rivet=put(new T.OctahedronGeometry(i===0?.079:.045),light,.775*Math.sin(a),-1.37,.775*Math.cos(a))
  rivet.rotation.y=a
 }
 return {group,phase}
}

let serial=0
function emblem(container){
 const id='orbitGold'+(++serial),g='url(#'+id+')'
 const node=document.createElement('div')
 node.style.cssText='width:100%;height:100%;pointer-events:none'
 node.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
 <defs><linearGradient id="${id}">
 <stop stop-color="#a44706"/><stop offset=".15" stop-color="#ffbf30"/><stop offset=".29" stop-color="#ffffba"/>
 <stop offset=".46" stop-color="#ffbb24"/><stop offset=".74" stop-color="#c35b10"/><stop offset=".89" stop-color="#ffdd73"/><stop offset="1" stop-color="#e87e12"/>
 </linearGradient></defs>
 <g stroke="${g}" fill="none" stroke-width="10"><path d="M48 37C7 8 -4 63 60 97M152 37C193 8 204 63 140 97"/></g>
 <g fill="${g}" stroke="#ffe38b" stroke-width="1.4">
 <path d="M40 22Q42 100 79 112Q105 144 71 155L70 163H130L129 155Q95 144 121 112Q158 100 160 22Z"/>
 <rect x="36" y="15" width="128" height="10" rx="5"/><rect x="80" y="111" width="40" height="5" rx="2"/>
 <circle cx="100" cy="65" r="27" fill="#112044" stroke="${g}" stroke-width="5"/>
 <path d="M100 44L106 58L122 60L110 71L113 86L100 78L87 86L90 71L78 60L94 58Z"/>
 <path d="M62 161H138L145 185H55Z" fill="#0e1936" stroke="${g}" stroke-width="3"/>
 <rect x="51" y="181" width="98" height="6" rx="3"/>
 <path d="M96 171L100 167L104 171L100 175Z"/>
 </g></svg>`
 container.append(node)
 return ()=>node.remove()
}

export function cup(container,reduced=false){
 const canvas=document.createElement('canvas')
 canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none'
 canvas.setAttribute('aria-hidden','true')
 let renderer,object,observer,frame,last=0,t=0,visible=true,disposed=false
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30)
 camera.position.set(0,1.34,8)
 camera.lookAt(0,0,0)
 function dispose(){
  disposed=true
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange',resume)
  observer?.disconnect()
  visibility?.disconnect()
  const materials=new Set()
  scene.traverse(mesh=>{mesh.geometry?.dispose();if(mesh.material)materials.add(mesh.material)})
  materials.forEach(m=>m.dispose())
  renderer?.dispose()
  renderer?.forceContextLoss()
  canvas.remove()
 }
 function draw(){
  object.phase.value=t
  object.group.rotation.y=Math.sin(.89*t)*.63
  object.group.rotation.z=Math.sin(1.1*t)*.023
  object.group.position.y=.06*Math.sin(1.9*t)
  renderer.render(scene,camera)
 }
 function tick(now){
  if(disposed||document.hidden||!visible)return
  if(now-last>=40){
   if(now-last>145&&renderer.getPixelRatio()>0.85)renderer.setPixelRatio(.85)
   t+=Math.min(.1,(now-last)/1000);last=now;draw()
  }
  frame=requestAnimationFrame(tick)
 }
 function resume(){
  cancelAnimationFrame(frame)
  if(document.hidden||!visible||disposed)return
  last=performance.now()
  draw()
  if(!reduced)frame=requestAnimationFrame(tick)
 }
 function resize(){
  const w=container.clientWidth||240,h=container.clientHeight||240
  const rw=1.95*Math.max(1,w/h),rh=1.95*Math.max(1,h/w)
  Object.assign(camera,{left:-rw,right:rw,top:rh,bottom:-rh})
  camera.updateProjectionMatrix()
  renderer.setSize(w,h,false)
  resume()
 }
 let visibility
 try{
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return emblem(container)
  renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1))
  object=model()
  scene.add(object.group)
  container.append(canvas)
  resize()
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(container)}
  if(typeof IntersectionObserver!=='undefined'){
   visibility=new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()})
   visibility.observe(container)
  }
  document.addEventListener('visibilitychange',resume)
  return dispose
 }catch{
  dispose()
  return emblem(container)
 }
}
