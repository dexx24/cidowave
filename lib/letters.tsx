"use client";
import{useEffect,useState}from"react";
export function Letters({text,on=true,delay=0,step=35}:{text:string;on?:boolean;delay?:number;step?:number}){
const[m,setM]=useState(false);useEffect(()=>{const t=setTimeout(()=>setM(true),30);return()=>clearTimeout(t)},[]);
const o=on&&m;let n=0;
return<>{text.split("*").map((seg,k)=>{const T=k%2?"em":"span";return<T key={k}>{seg.split(" ").map((w,j)=><span key={j}>{j>0&&" "}<span className="inline-block whitespace-nowrap">{[...w].map((c,i)=><span key={i} className="inline-block" style={{opacity:o?1:0,transform:o?"none":"translateY(.45em)",filter:o?"none":"blur(6px)",transition:`all .8s cubic-bezier(.2,.7,.2,1) ${o?delay+n++*step:0}ms`}}>{c}</span>)}</span></span>)}</T>})}</>}
