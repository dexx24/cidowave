import{site}from"@/data/site";
export const metadata={title:"Book a meeting"};
export default function Book(){return<main className="px-6 pb-16 pt-32 md:px-12"><h1 className="mb-8 text-4xl font-light md:text-6xl">Book a <em>meeting</em></h1>
<iframe title="Book a meeting" src={site.cal} className="h-[80vh] w-full rounded-lg border border-neutral-200"/>
<p className="mt-6 text-sm text-neutral-600">Prefer email? <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p></main>}
