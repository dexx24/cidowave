import Link from"next/link";import{notFound}from"next/navigation";
import{services}from"@/data/site";import{Letters}from"@/lib/letters";
export const generateStaticParams=()=>services.map(s=>({slug:s.slug}));
export default async function Service({params}:{params:Promise<{slug:string}>}){
const{slug}=await params;const s=services.find(x=>x.slug===slug);if(!s)notFound();
const dl=(n:number)=>({animationDelay:`${n}s`});
return<main className="min-h-screen bg-navy px-6 pb-24 pt-36 text-white md:px-12">
<h1 aria-label={s.h.join(" ").replace(/\*/g,"")} className="font-serif text-[clamp(3rem,6.5vw,6.5rem)] leading-[1.05]"><span aria-hidden><Letters text={s.h[0]} delay={500}/><br/><Letters text={s.h[1]} delay={900}/></span></h1>
<div className="line mt-14 h-px bg-white/90 md:mt-24"/>
<div className="mt-14 grid gap-12 md:grid-cols-2 md:items-center">
<svg aria-hidden viewBox="0 0 160 160" className="float size-36 md:size-40" fill="none" stroke="#fff" strokeWidth="1">
<rect className="dr" style={dl(1.2)} pathLength={1} x="1" y="1" width="158" height="158"/>
<path className="dr" style={dl(1.5)} pathLength={1} d="M80 1V80M1 80H159M120 1V80M80 80L159 159M159 80L80 159"/>
<circle className="dr" style={dl(1.8)} pathLength={1} cx="40" cy="120" r="39"/>
<path className="dr" style={dl(2.1)} pathLength={1} d="M80 40a40 40 0 0 0 40 40"/></svg>
<p className="rise text-xl leading-relaxed md:ml-auto md:max-w-xl md:text-2xl" style={{...dl(1.4),textIndent:"4rem"}}>{s.desc}</p></div>
<Link href="/book" className="rise mt-16 inline-block rounded-full bg-white px-8 py-4 text-navy" style={dl(1.8)}>Book a meeting</Link></main>}
