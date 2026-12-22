"use client";
import{useEffect,useRef,useState}from"react";import{Letters}from"@/lib/letters";
export default function RevealText({text,className,delay=0,step=14}:{text:string;className?:string;delay?:number;step?:number}){
const r=useRef<HTMLParagraphElement>(null);const[on,setOn]=useState(false);
useEffect(()=>{const e=r.current;if(!e)return;const io=new IntersectionObserver(([x])=>{if(x.isIntersecting){setOn(true);io.disconnect()}},{threshold:.3});io.observe(e);return()=>io.disconnect()},[]);
return<p ref={r} className={className} aria-label={text.replace(/\*/g,"")}><span aria-hidden><Letters text={text} on={on} delay={delay} step={step*3} by="word"/></span></p>}
