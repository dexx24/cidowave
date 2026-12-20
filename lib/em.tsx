import{Fragment}from"react";
export const em=(s:string)=>s.split("*").map((t,i)=>i%2?<em key={i}>{t}</em>:<Fragment key={i}>{t}</Fragment>);
