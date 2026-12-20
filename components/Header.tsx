"use client";
import Link from"next/link";import{useEffect,useState}from"react";
import{site,services}from"@/data/site";import{em}from"@/lib/em";import Cube from"./Cube";import Logo from"./Logo";import{usePathname}from"next/navigation";
const btn="rounded-full bg-white text-navy shadow-[0_2px_14px_rgba(10,16,51,.22)]";
export default function Header(){
const[o,setO]=useState(false);const close=()=>setO(false);const pn=usePathname();useEffect(()=>setO(false),[pn]);
useEffect(()=>{const k=(e:KeyboardEvent)=>e.key==="Escape"&&setO(false);addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
return<>
{[0,1,2,3,4,5].map(i=><div key={i} aria-hidden className={`pointer-events-none fixed left-0 z-40 w-full bg-navy transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${o?"translate-x-0":"translate-x-full"}`} style={{top:`${i*100/6}%`,height:"calc(100% / 6 + 1px)",transitionDelay:`${o?i*80:(5-i)*50}ms`}}/>)}
<nav aria-label="Main" className={`fixed inset-0 z-40 overflow-y-auto px-6 pb-10 pt-24 transition-[opacity,visibility] md:px-12 ${o?"visible opacity-100 delay-500 duration-300":"invisible opacity-0 duration-200"}`}>
<ul className="max-w-xl md:ml-auto">{services.map(s=><li key={s.slug}><Cube href={`/services/${s.slug}`} onClick={close} className="cube-menu"><span className="text-xl md:text-2xl">{em(s.title)}</span></Cube></li>)}
<li className="mt-4"><Cube href="/book" onClick={close} className="cube-menu"><span className="text-xl md:text-2xl">Book a <em>meeting</em></span></Cube></li></ul></nav>
<Link href="/" className="fixed left-6 top-6 z-50 text-white mix-blend-difference md:left-12"><Logo/></Link>
<div className="fixed right-6 top-4 z-50 flex items-center gap-3 md:right-12">
<Link href="/book" onClick={close} className={`${btn} px-5 py-2.5 text-sm`}>Book a meeting</Link>
<button aria-label={o?"Close menu":"Open menu"} aria-expanded={o} onClick={()=>setO(!o)} className={`${btn} grid size-10 place-items-center text-lg`}>{o?"×":"≡"}</button></div></>}
