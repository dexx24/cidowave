"use client";
import{Canvas,useFrame}from"@react-three/fiber";
import{useEffect,useMemo,useRef,type RefObject}from"react";
import{Raycaster,ShaderMaterial,Sphere,Vector2,Vector3,type Mesh}from"three";
const vs=`uniform float uT;uniform float uA;uniform float uHS;uniform float uVs;uniform vec3 uH;varying vec3 vN;
vec3 F(vec3 r){
vec3 w=r+.45*vec3(sin(r.y*1.4+uT*.7),sin(r.z*1.2+uT*.6+1.),sin(r.x*1.3+uT*.8+2.));
float d=1.6*sin(w.x*1.5+uT*.5)*sin(w.y*1.6+uT*.4)*sin(w.z*1.4+uT*.45)+.6*sin(w.x*2.4+w.y*1.8-uT*.6)*cos(w.z*2.1+uT*.5);
vec3 hn=normalize(uH);float g=distance(r,hn);float h=exp(-g*g*2.4)*uHS;
vec3 q=r;q.y*=1.+uVs*.1*(1.+.5*d);q.xz*=1.-uVs*.07;
return q+r*d*uA+mix(r,hn,.6)*h*.6;}
void main(){vec3 p=normalize(position);vec3 P=F(p);
vec3 t1=normalize(cross(p,vec3(0.,1.,.001)));vec3 t2=cross(p,t1);
vec3 a=F(normalize(p+t1*.02))-P,b=F(normalize(p+t2*.02))-P;
vN=normalize(normalMatrix*normalize(cross(a,b)));
gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`;
const fs=`varying vec3 vN;
void main(){vec3 n=normalize(vN);float d=dot(n,normalize(vec3(-.45,.55,.7)));
vec3 c=mix(vec3(.6,.62,.72),vec3(.97,.97,.99),smoothstep(-.55,.75,d));c+=pow(1.-abs(n.z),3.)*.04;gl_FragColor=vec4(c,1.);}`;
function Shape({p}:{p:RefObject<number>}){
const m=useRef<Mesh>(null);
const mat=useMemo(()=>new ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{uT:{value:0},uA:{value:0},uHS:{value:0},uVs:{value:0},uH:{value:new Vector3(0,0,1)}}}),[]);const u=mat.uniforms;
const st=useRef({x:0,y:0,on:false,vel:0,sm:0,spd:.35,ph:0,y0:0,dy:0,hv:0,rc:new Raycaster(),hp:new Vector3(),sp:new Sphere(),v2:new Vector2()});
useEffect(()=>{const s=st.current;
const mv=(e:PointerEvent)=>{s.x=e.clientX/innerWidth*2-1;s.y=-(e.clientY/innerHeight*2-1);s.on=true};
const sc=()=>{const d=scrollY-s.y0;s.dy+=d;s.vel=Math.min(1,s.vel+Math.abs(d)/60);s.y0=scrollY};
const lv=()=>{s.on=false};
addEventListener("pointermove",mv);addEventListener("scroll",sc,{passive:true});document.addEventListener("pointerleave",lv);
return()=>{removeEventListener("pointermove",mv);removeEventListener("scroll",sc);document.removeEventListener("pointerleave",lv)}},[]);
useFrame((state,dt)=>{const s=st.current;const o=m.current;if(!o)return;
const dd=Math.min(dt,.05),pr=p.current??0,b=.95-pr*.08;s.vel*=.97;s.sm+=(s.vel-s.sm)*Math.min(1,dd*3);
o.scale.setScalar(b);
let hit=false;
if(s.on){s.v2.set(s.x,s.y);s.rc.setFromCamera(s.v2,state.camera);s.sp.set(o.position,b*1.1);
if(s.rc.ray.intersectSphere(s.sp,s.hp)){o.updateMatrixWorld();o.worldToLocal(s.hp);u.uH.value.lerp(s.hp,Math.min(1,dd*8));hit=true}}
const act=scrollY>4||hit;
u.uA.value+=((act?.3+s.sm*.18:0)-u.uA.value)*Math.min(1,dd*1.8);
u.uVs.value+=((act?s.sm:0)-u.uVs.value)*Math.min(1,dd*3);
if(u.uA.value>.02){s.spd+=(.35+s.sm*2.2-s.spd)*Math.min(1,dd*2);s.ph+=s.dy*.012;const k=s.ph*Math.min(1,dd*6);s.ph-=k;u.uT.value+=dd*s.spd+k}
s.dy=0;
s.hv+=((hit?1:0)-u.uHS.value)*70*dd-s.hv*10*dd;u.uHS.value+=s.hv*dd});
return<mesh ref={m} material={mat}><icosahedronGeometry args={[1,64]}/></mesh>}
export default function Blob({p,on=true}:{p:RefObject<number>;on?:boolean}){
return<Canvas frameloop={on?"always":"never"} dpr={[1,1.5]} camera={{position:[0,0,4.5],fov:40}}><Shape p={p}/></Canvas>}
