"use client";
import dynamic from"next/dynamic";import{useEffect,useMemo,useState}from"react";
import{useScene}from"@/lib/scroll";import{Letters}from"@/lib/letters";
const Blob=dynamic(()=>import("./Blob"),{ssr:false});
type P={t:string;x:number;y:number;s:number;c:string;b?:boolean};
const L="#cfd0d6",M="#8e909a",K="#14172b";
const hero:P[][]=[
[{t:"Stand *out*",x:50,y:18,s:6.6,c:L,b:true},{t:"from",x:50,y:45,s:2.2,c:K},{t:"the *crowd*",x:50,y:59,s:6.6,c:M}],
[{t:"Great",x:24,y:44,s:4,c:L},{t:"*brands*",x:50,y:53,s:9,c:M},{t:"are *built*",x:76,y:68,s:3.6,c:L}],
[{t:"Websites,",x:24,y:42,s:4,c:L},{t:"*photos*",x:50,y:53,s:9,c:M},{t:"ads & *identity*",x:74,y:68,s:3.6,c:L}],
[{t:"Designed by",x:25,y:42,s:3.8,c:L},{t:"*artists*",x:50,y:53,s:10,c:M},{t:"driven by *strategists*",x:70,y:68,s:3.2,c:L}]];
const steps=["Discover","Design","Create","Launch","Scale"];
const px=(s:number)=>`max(${s}vw,${(s*.3+.8).toFixed(1)}rem)`;
function Layer({back,i,ready}:{back:boolean;i:number;ready:boolean}){
return<div aria-hidden className={`pointer-events-none absolute inset-0 ${back?"z-0":"z-20"}`}>
{hero.map((g,k)=>g.map((p,j)=>!!p.b===back&&<span key={`${k}-${j}`} className="absolute whitespace-nowrap font-light leading-none tracking-tight" style={{left:`${p.x}%`,top:`${p.y}%`,fontSize:px(p.s),color:p.c,transform:"translate(-50%,-50%)"}}><Letters text={p.t} on={ready&&k===i} delay={j*350} step={45}/></span>))}</div>}
function Rings({k}:{k:number}){return<svg viewBox="-100 -100 200 200" aria-hidden fill="none" stroke="#4a5cff" strokeWidth=".2" className="absolute inset-0 h-full w-full">{Array.from({length:9},(_,j)=><ellipse key={j} rx={95} ry={Math.max(6,95-j*(k+1)*2.2)} transform={`rotate(${j*(k+1)*9})`}/>)}</svg>}
function Scene({i,show=true}:{i:number;show?:boolean}){
return<><div aria-hidden className="absolute h-[140vmin] w-[140vmin]" style={{opacity:show?1:0,transform:`scale(${show?1:.7}) rotate(${i*12}deg)`,transition:"opacity 1s ease,transform 1.4s cubic-bezier(.2,.7,.2,1)",willChange:"transform,opacity"}}>
{[0,1,2,3,4,5].map(k=><div key={k} className="absolute inset-0" style={{opacity:k===Math.min(i,5)?1:0,transition:"opacity 1s ease"}}><Rings k={k}/></div>)}</div>
{steps.map((s,k)=><p key={s} aria-hidden={k!==i} className="absolute text-[clamp(3rem,10vw,8rem)] text-white"><Letters text={k%2?`*${s}*`:s} on={show&&k===i} step={60}/></p>)}</>}
export function Hero(){
const T=hero.length;const{ref,p,i}=useScene(T+steps.length+2);
const[ready,setReady]=useState(false);
useEffect(()=>{if((window as Window&{__rv?:boolean}).__rv)setReady(true);const f=()=>setReady(true);addEventListener("rv",f);return()=>removeEventListener("rv",f)},[]);
const nv=i>=T;const blob=useMemo(()=><Blob p={p} on={!nv}/>,[p,nv]);
return<section ref={ref} className="relative h-[800vh]"><div className="sticky top-0 h-screen overflow-hidden">
<Layer back i={i} ready={ready}/><div className="absolute inset-0 z-10" aria-hidden>{blob}</div><Layer back={false} i={i} ready={ready}/>
<h1 className="sr-only">Websites, product photography, advertising, visual identity and growth for ambitious businesses</h1>
<p className={`absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-1 text-base font-medium text-navy transition-opacity duration-500 md:text-lg ${i===0?"opacity-100":"opacity-0"}`}>Scroll to explore<span className="animate-bounce text-xl">↓</span></p>
<div aria-hidden className={`absolute inset-0 z-30 grid place-items-center bg-navy transition-opacity duration-700 ${nv?"opacity-100":"opacity-0"}`}><Scene i={Math.max(0,i-T)} show={nv}/></div></div></section>}
