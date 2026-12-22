"use client";
import{useEffect,useState}from"react";
export function Letters({text,on=true,delay=0,step=35,by="char"}:{text:string;on?:boolean;delay?:number;step?:number;by?:"char"|"word"}){
const[m,setM]=useState(false);useEffect(()=>{const t=setTimeout(()=>setM(true),30);return()=>clearTimeout(t)},[]);
const o=on&&m;let n=0;
const st=(d:number)=>({opacity:o?1:0,transform:o?"none":"translateY(.45em)",transition:`opacity .8s ease ${o?d:0}ms,transform .8s cubic-bezier(.2,.7,.2,1) ${o?d:0}ms`});
return<>{text.split("*").map((seg,k)=>{const T=k%2?"em":"span";return<T key={k}>{seg.split(" ").map((w,j)=><span key={j}>{j>0&&" "}{by==="word"?<span className="inline-block" style={st(delay+n++*step)}>{w}</span>:<span className="inline-block whitespace-nowrap">{[...w].map((c,i)=><span key={i} className="inline-block" style={st(delay+n++*step)}>{c}</span>)}</span>}</span>)}</T>})}</>}
