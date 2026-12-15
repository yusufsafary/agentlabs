
(function(){
const stage=document.getElementById('stage');if(!stage||!window.THREE)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(42,1,0.1,100);cam.position.set(0,0.4,9.2);
scene.add(new THREE.AmbientLight(0xffffff,0.75));
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(4,6,6);scene.add(key);
const purple=new THREE.PointLight(0x9945ff,26,30);purple.position.set(-5,3,4);scene.add(purple);
const green=new THREE.PointLight(0x14f195,30,30);green.position.set(5,-2,4);scene.add(green);
const group=new THREE.Group();scene.add(group);
// glass jar
const glass=new THREE.Mesh(new THREE.CylinderGeometry(2.15,2.3,4.9,64,1,true),
new THREE.MeshPhysicalMaterial({color:0xcfeee2,transparent:true,opacity:0.16,roughness:0.08,metalness:0,side:THREE.DoubleSide}));
glass.position.y=-0.15;group.add(glass);
const rim=new THREE.Mesh(new THREE.TorusGeometry(2.15,0.07,16,72),
new THREE.MeshStandardMaterial({color:0x2a2f38,roughness:0.35,metalness:0.8}));
rim.rotation.x=Math.PI/2;rim.position.y=2.3;group.add(rim);
const lid=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.65,0.34,48),
new THREE.MeshStandardMaterial({color:0x232833,roughness:0.3,metalness:0.85}));
lid.position.set(0.55,2.62,0);lid.rotation.z=0.16;group.add(lid);
const base=new THREE.Mesh(new THREE.CylinderGeometry(2.34,2.42,0.22,64),
new THREE.MeshStandardMaterial({color:0x1c212b,roughness:0.4,metalness:0.7}));
base.position.y=-2.68;group.add(base);
// liquid with gradient vertex colours
const liqGeo=new THREE.CylinderGeometry(2.02,2.16,3.5,64,8,true);
const pos=liqGeo.attributes.position,cols=[];
const cP=new THREE.Color(0x9945ff),cG=new THREE.Color(0x14f195),tmp=new THREE.Color();
for(let i=0;i<pos.count;i++){const t=(pos.getY(i)+1.75)/3.5;tmp.copy(cG).lerp(cP,t*0.75);cols.push(tmp.r,tmp.g,tmp.b);}
liqGeo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
const liquid=new THREE.Mesh(liqGeo,new THREE.MeshPhysicalMaterial({vertexColors:true,transparent:true,opacity:0.5,roughness:0.15,side:THREE.DoubleSide}));
liquid.position.y=-0.85;group.add(liquid);
const surface=new THREE.Mesh(new THREE.CircleGeometry(2.02,64),
new THREE.MeshPhysicalMaterial({color:0x37e8b0,transparent:true,opacity:0.4,roughness:0.1}));
surface.rotation.x=-Math.PI/2;surface.position.y=0.9;group.add(surface);
// specimen blob, displaced icosahedron
const blobGeo=new THREE.IcosahedronGeometry(1.28,5);
const bp=blobGeo.attributes.position,v=new THREE.Vector3();
for(let i=0;i<bp.count;i++){v.fromBufferAttribute(bp,i);
const n=1+0.16*Math.sin(v.x*4.1)*Math.cos(v.y*3.3)+0.11*Math.sin(v.z*5.2+v.y*2.0);
v.multiplyScalar(n);bp.setXYZ(i,v.x,v.y*0.92,v.z);}
blobGeo.computeVertexNormals();
const blob=new THREE.Mesh(blobGeo,new THREE.MeshPhysicalMaterial({color:0x0d7a52,roughness:0.28,clearcoat:0.7,emissive:0x063d2a}));
blob.position.y=-0.72;group.add(blob);
const core=new THREE.Mesh(new THREE.SphereGeometry(0.20,32,32),
new THREE.MeshBasicMaterial({color:0xbfffe2}));core.position.set(0,-0.62,1.08);group.add(core);
// eyes
[-0.42,0.42].forEach(x=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(0.13,24,24),
new THREE.MeshBasicMaterial({color:0xf2fff8}));eye.position.set(x,-0.42,1.30);group.add(eye);
const pup=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,16),
new THREE.MeshBasicMaterial({color:0x081410}));pup.position.set(x,-0.42,1.42);group.add(pup);});
// tendrils
for(let i=0;i<16;i++){const a=i/16*Math.PI*2,pts=[];
for(let s=0;s<=20;s++){const t=s/20;
pts.push(new THREE.Vector3(Math.cos(a)*(0.9+t*0.95)+Math.sin(t*9+i)*0.09,
-1.2+t*1.9,Math.sin(a)*(0.9+t*0.95)));}
const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,0.035,6),
new THREE.MeshStandardMaterial({color:i%3?0x14c985:0x8a5cff,roughness:0.4,emissive:i%3?0x043d28:0x2a1060}));
group.add(tube);}
// bubbles
const N=260,bGeo=new THREE.BufferGeometry(),bPos=new Float32Array(N*3),bSp=new Float32Array(N);
for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*1.85;
bPos[i*3]=Math.cos(a)*r;bPos[i*3+1]=-2.5+Math.random()*3.4;bPos[i*3+2]=Math.sin(a)*r;
bSp[i]=0.15+Math.random()*0.5;}
bGeo.setAttribute('position',new THREE.BufferAttribute(bPos,3));
const bubbles=new THREE.Points(bGeo,new THREE.PointsMaterial({color:0xd8fff0,size:0.055,transparent:true,opacity:0.75}));
group.add(bubbles);
// gradient orbit ring
const ringGeo=new THREE.TorusGeometry(3.05,0.028,10,140);
const rp=ringGeo.attributes.position,rcols=[];
for(let i=0;i<rp.count;i++){const t=(Math.atan2(rp.getY(i),rp.getX(i))+Math.PI)/(2*Math.PI);
tmp.copy(cP).lerp(cG,t);rcols.push(tmp.r,tmp.g,tmp.b);}
ringGeo.setAttribute('color',new THREE.Float32BufferAttribute(rcols,3));
const ring=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({vertexColors:true}));
ring.rotation.x=Math.PI/2.35;ring.position.y=-0.5;group.add(ring);
// pulse ring on touch
const pulse=new THREE.Mesh(new THREE.TorusGeometry(1,0.03,10,90),
new THREE.MeshBasicMaterial({color:0x14f195,transparent:true,opacity:0}));
pulse.rotation.x=Math.PI/2;pulse.position.y=-1.0;group.add(pulse);
let pulseT=1;
stage.addEventListener('pointerdown',()=>{pulseT=0;});
let mx=0,my=0;
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();
mx=(e.clientX-r.left)/r.width-0.5;my=(e.clientY-r.top)/r.height-0.5;});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;
renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const fb=stage.querySelector('img.fallback');if(fb)fb.style.display='none';
let visible=true;new IntersectionObserver(en=>visible=en[0].isIntersecting).observe(stage);
const clock=new THREE.Clock();
function frame(){requestAnimationFrame(frame);if(!visible)return;
const t=clock.getElapsedTime(),dt=Math.min(clock.getDelta(),0.05);
if(!reduced){
group.rotation.y+= ((Math.sin(t*0.3)*0.32+mx*0.55)-group.rotation.y)*0.045;
group.rotation.x+= (my*0.22-group.rotation.x)*0.045;
blob.scale.setScalar(1+Math.sin(t*1.7)*0.035);
core.scale.setScalar(1+Math.sin(t*2.6)*0.16);
ring.rotation.z=t*0.16;liquid.rotation.y=t*0.05;
const p=bGeo.attributes.position;
for(let i=0;i<N;i++){let y=p.getY(i)+bSp[i]*0.016;if(y>0.85)y=-2.5;p.setY(i,y);}
p.needsUpdate=true;
if(pulseT<1){pulseT=Math.min(1,pulseT+0.022);const s=0.6+pulseT*2.6;
pulse.scale.set(s,s,s);pulse.material.opacity=0.85*(1-pulseT);}
}
renderer.render(scene,cam);}
frame();
})();
