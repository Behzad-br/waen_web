import * as THREE from './assets/three.module.min.js';
import { getEducationState } from './education-story.mjs';
import { getCinematicState, OBJECT_POSITIONS } from './cinematic-state.mjs';
import { createCinematicObjects } from './cinematic-objects.js';

const host=document.querySelector('.education-scene');
const canvas=document.querySelector('#education-canvas');
const motionButton=document.querySelector('#motion-toggle');
const black=0xfaf8ff;
function studioEnvironment(renderer){
 const room=new THREE.Scene();room.background=new THREE.Color(.82,.78,.90);
 const walls=new THREE.Mesh(new THREE.BoxGeometry(20,16,20),new THREE.MeshBasicMaterial({color:0xc6b4dc,side:THREE.BackSide}));room.add(walls);
 const panel=(position,width,height,color)=>{const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({color:new THREE.Color(...color),side:THREE.DoubleSide,toneMapped:false}));mesh.position.set(...position);mesh.lookAt(0,0,0);room.add(mesh)};
 panel([-5,7,4],6,7,[5.8,5.0,6.5]);panel([7,2,-3],4,8,[4.2,3.2,5.8]);panel([0,7.5,-4],8,3,[3,3,3]);
 const generator=new THREE.PMREMGenerator(renderer);generator.compileCubemapShader();
 const result=generator.fromScene(room,.06,.1,100);generator.dispose();
 room.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});return result;
}
try{
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setClearColor(black);renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene();scene.background=new THREE.Color(black);scene.fog=new THREE.Fog(black,50,120);
 const environment=studioEnvironment(renderer);scene.environment=environment.texture;
 const camera=new THREE.PerspectiveCamera(43,1,.1,200);
 scene.add(new THREE.HemisphereLight(0xe8dbf8,0x635179,.9));
 const key=new THREE.SpotLight(0xf2e5ff,145,50,Math.PI/3.5,.65,1.5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0003;key.shadow.normalBias=.035;scene.add(key,key.target);
 const rim=new THREE.DirectionalLight(0xb89be7,2.3);rim.position.set(-5,6,-8);scene.add(rim);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(110,110),new THREE.MeshStandardMaterial({color:0xf1e9fa,metalness:.15,roughness:.5,envMapIntensity:.23}));floor.rotation.x=-Math.PI/2;floor.position.y=-.18;floor.receiveShadow=true;floor.visible=false;scene.add(floor);
 const world=createCinematicObjects(scene);world.groups.forEach((group,index)=>group.position.set(...OBJECT_POSITIONS[index]));
 scene.traverse(object=>{if(object.isMesh&&object!==floor){object.castShadow=true;object.receiveShadow=true}});
 const target=new THREE.Vector3();let frame=0,inView=true,lost=false,mobile=false,aspect=1;
 let latest=window.scsaEducation?.state??getEducationState(0);
 function apply(state){
  if(!host.clientWidth||!host.clientHeight)return false;
  const pose=getCinematicState(state.progress);const fit=mobile?Math.max(host.clientHeight<600?1.8:1.25,.84/aspect):aspect<1.2?1.12:1;
  target.set(...pose.target);camera.position.set(target.x+(pose.camera[0]-target.x)*fit,target.y+(pose.camera[1]-target.y)*fit,target.z+(pose.camera[2]-target.z)*fit);camera.lookAt(target);
  const shift=mobile?0:-host.clientWidth*.145*(1-pose.overview);camera.setViewOffset(host.clientWidth,host.clientHeight,shift,mobile&&host.clientHeight<600?host.clientHeight*.08:0,host.clientWidth,host.clientHeight);camera.updateProjectionMatrix();
  key.position.set(target.x-4,target.y+8,target.z+6);key.target.position.copy(target);key.intensity=75+pose.overview*70;
  world.update(state.progress);
  world.groups.forEach((group,index)=>{group.visible=pose.overview>.02||Math.abs(state.progress*6-(index+1))<.86});
  host.dataset.camera=pose.overview>.5?'overview':`chapter-${pose.chapterIndex+1}`;
 }
 function draw(){frame=0;if(lost||!inView||document.hidden)return;const state=window.scsaMotion?.paused&&window.scsaEducation?.active?getEducationState((latest.chapterIndex+1)/6):latest;apply(state);renderer.render(scene,camera);window.scsaRenderedState={progress:state.progress,camera:camera.position.toArray(),target:target.toArray()}}
 function requestDraw(){if(!frame&&!lost&&inView&&!document.hidden)frame=requestAnimationFrame(draw)}
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;aspect=w/h;mobile=w<=650;renderer.setSize(w,h,false);camera.aspect=aspect;camera.updateProjectionMatrix();requestDraw()}
 new ResizeObserver(resize).observe(host);new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)requestDraw()},{rootMargin:'100px'}).observe(host);
 window.addEventListener('education:change',event=>{latest=event.detail.state;requestDraw()});window.addEventListener('scsa-motion-change',requestDraw);document.addEventListener('visibilitychange',requestDraw);
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;cancelAnimationFrame(frame);host.classList.remove('ready');motionButton.hidden=true});
 resize();apply(latest);renderer.render(scene,camera);host.classList.add('ready');motionButton.hidden=!window.scsaEducation?.active;window.scsaRenderReady=true;
}catch(error){console.error('Education scene failed to initialize:',error);host.classList.remove('ready');motionButton.hidden=true}
