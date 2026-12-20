import{services}from"@/data/site";import{em}from"@/lib/em";import Cube from"./Cube";import RevealText from"./RevealText";
export default function Services(){
return<section className="relative z-10 -mt-[100vh] min-h-screen rounded-t-[2.5rem] bg-white px-6 py-24 shadow-[0_-24px_60px_rgba(0,0,0,.35)] md:px-12">
<RevealText className="font-serif text-[clamp(2rem,4.6vw,5.2rem)] leading-[1.15] md:max-w-[64%]" text="We design, photograph and build the digital presence that helps ambitious companies *stand out*, *attract more customers* and *scale with confidence*."/>
<RevealText className="mb-28 mt-16 font-serif text-[clamp(1.4rem,2.6vw,3rem)] leading-[1.35] md:ml-auto md:mt-28 md:max-w-[46%]" delay={300} text="Further, we *actively help* our clients *grow their market share* and *create new business opportunities*. Our team is always at the front!"/>
<ul className="border-b border-neutral-300">{services.map(s=><li key={s.slug} className="border-t border-neutral-300"><Cube href={`/services/${s.slug}`}>
<span className="font-serif text-3xl md:text-[2.8vw]">{em(s.title)}</span><span className="hidden max-w-xs text-sm opacity-70 md:block">{s.desc.split(".")[0]}.</span></Cube></li>)}</ul></section>}
