'use strict';
const el=id=>document.getElementById(id),stage=el('stage'),cut=el('cut'),alpha=el('alpha'),only=el('only'),links=el('links'),btns=[...document.querySelectorAll('nav button')];
const copy=[
 ['Artistic cutaway',el('note').textContent],
 ['Survey-derived plan','Eight outlines traced from Hendy et al., figure 1C. Teal marks the stream group. Ivory combines other passages, including shared and uncertain levels. The plan does not locate the poster chambers.'],
 ['Measured terrain','Bare ground sampled from the Waikato 2021 LiDAR elevation model at one-metre spacing. This survey study area differs from the hillside in the artwork. The colours show shading, not vegetation.'],
 ['Reconstructed caves','The survey traces guide passage boundaries. Floors, ceilings and links are inferred. Placement beneath the measured ground is provisional. Some roofs intersect the surface. Colours indicate route interpretation, not elevation.']];
let view=0,scene,camera,renderer,plane,loading,az,tilt,radius;
function load(src){return new Promise((ok,fail)=>{let tag=document.createElement('script');tag.src=src;tag.onload=ok;tag.onerror=fail;document.body.appendChild(tag)})}
function unpack(s,ctor){let t=atob(s),b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return new ctor(b.buffer)}
async function init(){
 await Promise.all([load('three.js'),load('model.js')]);
 const T=THREE;
 renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.localClippingEnabled=true;
 camera=new T.OrthographicCamera(-1,1,1,-1,.1,950);camera.up.set(0,0,1);scene=new T.Scene();plane=new T.Plane(new T.Vector3(0,-1,0),71);
 for(const [name,group,color,v,f] of window.volumes){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(unpack(v,Float32Array),3));g.setIndex(new T.BufferAttribute(unpack(f,Uint32Array),1));g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,clippingPlanes:[plane]}));mesh.name=name;mesh.userData.group=group;scene.add(mesh)}
 window.volumes=null;
 const sun=new T.DirectionalLight(0xffecd4,2.4);sun.position.set(2,1,2);scene.add(sun,new T.HemisphereLight(0xfaf9ed,0x719397,1.4));
 const canvas=renderer.domElement;stage.append(canvas);canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId);
 canvas.onpointermove=e=>{if(e.buttons){az+=e.movementX*.01;tilt=Math.max(-1.48,Math.min(1.48,tilt+e.movementY*.01));draw()}};
 canvas.addEventListener('wheel',e=>{e.preventDefault();radius=Math.max(15,Math.min(270,radius*Math.exp(.001*e.deltaY)));draw()},{passive:false});
 new ResizeObserver(resize).observe(stage)
}
function draw(){
 if(!renderer||view<2)return;
 const w=stage.clientWidth/stage.clientHeight,H=radius*Math.max(1,1/w),z=view===2?70:60;
 Object.assign(camera,{left:-H*w,right:H*w,top:H,bottom:-H});camera.updateProjectionMatrix();
 camera.position.set(300*Math.sin(az)*Math.cos(tilt),300*Math.cos(az)*Math.cos(tilt),z+300*Math.sin(tilt));camera.lookAt(0,0,z);plane.constant=Number(cut.value);
 alpha.disabled=view===3&&only.checked;
 for(const o of scene.children.filter(o=>o.isMesh)){
 const k=o.userData.group,ground=k==='Terrain';
 o.visible=ground?(view===2||!only.checked)&&alpha.value>0:view===3&&(k!=='Link'||links.checked);
 o.material.opacity=ground?alpha.value/100:1;o.material.transparent=o.material.opacity<1;o.material.depthWrite=!o.material.transparent}
 renderer.render(scene,camera)
}
function resize(){if(renderer){renderer.setSize(stage.clientWidth,stage.clientHeight);draw()}}
function reset(){az=3.5;tilt=.82;radius=view===2?110:84;cut.value=71;alpha.value=view===2?100:34;only.checked=view===3;links.checked=false;resize()}
async function show(i){
 view=i;btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));el('title').textContent=copy[i][0];el('note').textContent=copy[i][1];
 el('art').hidden=el('large').hidden=i!==0;el('plan').hidden=i!==1;document.querySelector('.tools').hidden=i<2;
 only.parentElement.hidden=links.parentElement.hidden=el('key').hidden=i!==3;
 if(renderer)renderer.domElement.hidden=i<2;el('status').textContent='';
 if(i<2)return;
 try{if(!loading){el('status').textContent='Loading local geometry…';loading=init()}await loading;el('status').textContent='';renderer.domElement.hidden=view<2;if(view===i)reset()}
 catch{el('status').textContent='3D requires WebGL and the local model files.'}
}
btns.forEach((b,i)=>b.onclick=()=>show(i));el('reset').onclick=reset;document.querySelector('.tools').oninput=draw;show(0);
