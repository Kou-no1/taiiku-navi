import * as THREE from "./vendor/three-r180/three.module.min.js";
// View-only adapter: no scoring, no storage, no physics, no external textures.
// Geometry in arbitrary grid units. The round footprint is the model predicate;
// the square body is merely a role marker, not a person or an anatomical model.
export function create(canvas,{onLost=()=>{}}={}){
  if(THREE.REVISION!=="180")throw Error("Three.jsの版が一致しません");
  const context=canvas.getContext("webgl2",{alpha:false,antialias:false,powerPreference:"low-power"});
  if(!context)throw Error("WebGL2に対応していません");
  let renderer=null,disposed=false;
  const scene=new THREE.Scene(),geometries=[],materials=[];
  function geometry(g){geometries.push(g);return g}
  function material(m){materials.push(m);return m}
  function mesh(g,m,x=0,y=0,z=0){const v=new THREE.Mesh(geometry(g),material(m));v.position.set(x,y,z);scene.add(v);return v}
  function line(points,color){const g=geometry(new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p)))),m=material(new THREE.LineBasicMaterial({color})),o=new THREE.Line(g,m);scene.add(o);return o}
  const cleanup=()=>{if(disposed)return;disposed=true;canvas.removeEventListener("webglcontextlost",lost);for(const g of geometries)g.dispose();for(const m of materials)m.dispose();renderer?.dispose();try{if(renderer)renderer.forceContextLoss();else context.getExtension("WEBGL_lose_context")?.loseContext()}catch(e){};scene.clear();};
  const lost=e=>{e.preventDefault();onLost("3D描画が中断されました。2Dで学習できます。");};
  try{
    renderer=new THREE.WebGLRenderer({canvas,context,antialias:false,alpha:false});renderer.setClearColor(0xe9f3f6,1);
    scene.add(new THREE.HemisphereLight(0xffffff,0xa6b4ba,2.2));const sun=new THREE.DirectionalLight(0xffffff,1.8);sun.position.set(-4,9,6);scene.add(sun);
    mesh(new THREE.BoxGeometry(12,0.12,8),new THREE.MeshStandardMaterial({color:0x4b806f,roughness:0.95}),0,-0.07,0);
    for(let i=-6;i<=6;i++)line([[i,0.006,-4],[i,0.006,4]],0x91b9ad);
    for(let i=-4;i<=4;i++)line([[-6,0.007,i],[6,0.007,i]],0x91b9ad);
    line([[-6,0.03,-4],[6,0.03,-4],[6,0.03,4],[-6,0.03,4],[-6,0.03,-4]],0xffffff);
    const sender=mesh(new THREE.CylinderGeometry(0.42,0.55,1.15,16),new THREE.MeshStandardMaterial({color:0x15569f}),0,0.575,0);
    const ball=mesh(new THREE.SphereGeometry(0.21,12,8),new THREE.MeshStandardMaterial({color:0xffcf55}),0,1.34,0);
    const receiver=mesh(new THREE.CylinderGeometry(0.42,0.55,1.15,16),new THREE.MeshStandardMaterial({color:0x15569f}),0,0.575,0);
    const defender=mesh(new THREE.BoxGeometry(0.75,1.8,0.75),new THREE.MeshStandardMaterial({color:0x9a4134}),0,0.9,0);
    const footprint=mesh(new THREE.RingGeometry(0.59,0.65,32),new THREE.MeshBasicMaterial({color:0xffe5a1,side:THREE.DoubleSide}),0,0.045,0);footprint.rotation.x=-Math.PI/2;
    const pass=mesh(new THREE.CylinderGeometry(0.045,0.045,1,8),new THREE.MeshBasicMaterial({color:0xffd567}));
    const evidence=line([[0,.12,0],[0,.12,0]],0xffffff);evidence.frustumCulled=false;evidence.visible=false;
    const closest=mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),0,.12,0);closest.visible=false;
    const from=new THREE.Vector3(),to=new THREE.Vector3(),delta=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
    const perspective=new THREE.PerspectiveCamera(46,1,0.1,80),top=new THREE.OrthographicCamera(-7,7,5,-5,0.1,80);
    function place(v,p,y){v.position.set(p.x,y,p.z)}
    let lastWidth=0,lastHeight=0,lastDpr=0;
    function draw(model){
      if(disposed||!model||context.isContextLost())throw Error("3D描画を利用できません");
      const cw=Math.max(1,canvas.clientWidth),ch=Math.max(1,canvas.clientHeight),scale=Math.min(1,1000/cw,720/ch),width=Math.max(1,Math.floor(cw*scale)),height=Math.max(1,Math.floor(ch*scale));
      const dpr=Math.min(globalThis.devicePixelRatio||1,model.camera.quality==="low"?1:1.5);
      if(width!==lastWidth||height!==lastHeight||dpr!==lastDpr){renderer.setPixelRatio(dpr);renderer.setSize(width,height,false);lastWidth=width;lastHeight=height;lastDpr=dpr;}
      place(sender,model.sender,.575);place(ball,model.sender,1.34);place(receiver,model.receiver,.575);place(defender,model.defender,.9);place(footprint,model.defender,.045);
      from.set(model.sender.x,.08,model.sender.z);to.set(model.receiver.x,.08,model.receiver.z);delta.subVectors(to,from);pass.position.copy(from).addScaledVector(delta,.5);pass.scale.set(1,delta.length(),1);pass.quaternion.setFromUnitVectors(up,delta.clone().normalize());
      evidence.visible=closest.visible=!!model.result;if(model.result){const n=model.result.nearest,positions=evidence.geometry.getAttribute("position");positions.setXYZ(0,model.defender.x,.12,model.defender.z);positions.setXYZ(1,n.x,.12,n.z);positions.needsUpdate=true;closest.position.set(n.x,.12,n.z);}
      const a=width/height,z=model.camera.zoom;let camera;
      if(model.camera.view==="top"){const half=Math.max(4.7,6.8/a)/z;top.left=-half*a;top.right=half*a;top.top=half;top.bottom=-half;top.up.set(0,0,-1);top.position.set(0,20,0);top.lookAt(0,0,0);top.updateProjectionMatrix();camera=top;}
      else {perspective.aspect=a;perspective.zoom=z;perspective.up.set(0,1,0);
        if(model.camera.view==="sender"){perspective.position.set(model.sender.x+.55,1.55,model.sender.z);perspective.lookAt(model.receiver.x,.8,model.receiver.z);}
        else {const rad=(40+model.camera.yaw)*Math.PI/180;perspective.position.set(12*Math.cos(rad),10,12*Math.sin(rad));perspective.lookAt(0,.3,0);}
        perspective.updateProjectionMatrix();camera=perspective;}
      renderer.render(scene,camera);
      return {triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,pixelRatio:dpr,width,height};
    }
    canvas.addEventListener("webglcontextlost",lost);
    return {draw,dispose:cleanup,revision:THREE.REVISION};
  }catch(e){cleanup();throw e;}
}
