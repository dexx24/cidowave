import Link from"next/link";import{site}from"@/data/site";import{em}from"@/lib/em";
export default function Footer(){
return<footer className="relative z-10 bg-[#f6f6f9] px-6 pb-8 pt-28 text-navy md:px-12">
<h2 className="max-w-4xl font-serif text-[clamp(3rem,6.5vw,6.5rem)] leading-[1.05]">{em("Looking to *grow* your *business* ?")}</h2>
<div className="mt-24 md:ml-[50%]"><p className="text-sm text-neutral-400">Get in touch</p>
<a href={`mailto:${site.email}`} className="font-serif text-[clamp(3rem,6vw,6rem)] leading-none">Email</a>
<p className="mt-3 text-sm text-neutral-500">{site.email}</p>
<Link href="/book" className="mt-8 inline-block rounded-full bg-navy px-8 py-4 text-white">Book a meeting</Link></div>
<div className="mt-24 flex justify-between text-sm text-neutral-500"><span>© {new Date().getFullYear()} {site.name}</span><span>EN</span></div></footer>}
