"use client";
import{useEffect,useRef,useState}from"react";
export function useScene(n:number){
const ref=useRef<HTMLElement>(null);const p=useRef(0);const[i,setI]=useState(0);
useEffect(()=>{const f=()=>{const e=ref.current;if(!e)return;const r=e.getBoundingClientRect();
p.current=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));setI(Math.min(n-1,Math.floor(p.current*n)))};
f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[n]);
return{ref,p,i}}
