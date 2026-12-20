import{site}from"@/data/site";
export default function Logo({className=""}:{className?:string}){
return<span className={`inline-flex items-center gap-4 ${className}`}><svg width="22" height="26" viewBox="0 0 22 26" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 3l14 5-12 6 12 5-14 5"/></svg>
<span className="text-sm font-medium uppercase tracking-[0.35em]">{site.name}</span></span>}
