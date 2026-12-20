import"./globals.css";
import type{Metadata}from"next";
import{Inter_Tight,Instrument_Serif}from"next/font/google";
import Header from"@/components/Header";
import Footer from"@/components/Footer";import Scribble from"@/components/Scribble";import{site}from"@/data/site";
const sans=Inter_Tight({subsets:["latin"],variable:"--f-sans"});
const serif=Instrument_Serif({subsets:["latin"],weight:"400",style:["normal","italic"],variable:"--f-serif"});
export const metadata:Metadata={title:`${site.name} | Websites, Photography & Growth`,description:"We build websites, shoot product photography, run ad campaigns, design brands and help businesses scale."};
export default function RootLayout({children}:{children:React.ReactNode}){
return<html lang="en" className={`${sans.variable} ${serif.variable}`}><body><Scribble/><Header/>{children}<Footer/></body></html>}
