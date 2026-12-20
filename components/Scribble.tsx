"use client";
import{useEffect,useRef,useState}from"react";import{usePathname,useRouter}from"next/navigation";import Logo from"./Logo";
type W=Window&{__rv?:boolean};
const N=800;
const geo=(w:number,h:number,t:number)=>{const A=t*13*2*Math.PI,r=h*.04+Math.hypot(w*.72,h*.55)*1.02*Math.pow(t,1.3);return[w*(1.02-.5*t)+r*Math.cos(A),h/2+r*Math.sin(A),h*(.06+.3*t)]};
export default function Scribble(){
const router=useRouter();const pn=usePathname();
const[pre,setPre]=useState(true);
const cv=useRef<HTMLCanvasElement>(null);const a=useRef(0);const raf=useRef(0);
const busy=useRef(true);const wait=useRef<""|"c"|"f">("");
const paint=()=>{const c=cv.current;const x=c?.getContext("2d");if(!c||!x)return;x.clearRect(0,0,c.width,c.height);x.fillStyle="#0a1033";
if(a.current<=0)return;const n=Math.round(a.current*N);for(let k=0;k<=n;k++){const[px,py,pr]=geo(c.width,c.height,k/N);x.beginPath();x.arc(px,py,pr,0,7);x.fill()}};
const tween=(to:number,ms:number,done?:()=>void)=>{cancelAnimationFrame(raf.current);const from=a.current,t0=performance.now();
const f=(now:number)=>{const k=Math.min(1,(now-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;a.current=from+(to-from)*e;paint();if(k<1)raf.current=requestAnimationFrame(f);else done?.()};raf.current=requestAnimationFrame(f)};
const size=()=>{const c=cv.current;if(c){c.width=Math.ceil(innerWidth/5);c.height=Math.ceil(innerHeight/5)}};
const cover=()=>{size();tween(1,1100)};
const reveal=()=>{setTimeout(()=>{(window as W).__rv=true;dispatchEvent(new Event("rv"))},450);tween(0,1100,()=>{busy.current=false})};
useEffect(()=>{size();const t=[setTimeout(cover,900),setTimeout(()=>setPre(false),2150),setTimeout(reveal,2250)];return()=>{t.forEach(clearTimeout);cancelAnimationFrame(raf.current)}},[]);
useEffect(()=>{const c=(e:MouseEvent)=>{
const l=(e.target as Element).closest("a");if(!l||e.button||e.metaKey||e.ctrlKey||e.shiftKey||l.target)return;
const u=new URL(l.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname)return;
e.preventDefault();e.stopPropagation();if(busy.current)return;busy.current=true;const url=u.pathname+u.search;
if(u.pathname==="/"){wait.current="c";(window as W).__rv=false;cover();setTimeout(()=>router.push(url),1300)}
else{wait.current="f";document.documentElement.classList.add("fx");setTimeout(()=>router.push(url),500)}};
addEventListener("click",c,true);return()=>removeEventListener("click",c,true)},[router]);
useEffect(()=>{const k=wait.current;if(!k)return;wait.current="";scrollTo(0,0);
const t=setTimeout(()=>{if(k==="c")reveal();else{document.documentElement.classList.remove("fx");busy.current=false}},k==="c"?200:80);return()=>clearTimeout(t)},[pn]);
return<div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
{pre&&<div className="absolute inset-0 grid place-items-center bg-white text-navy"><Logo/></div>}
<canvas ref={cv} className="absolute inset-0 h-full w-full"/></div>}
