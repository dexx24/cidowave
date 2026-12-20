import Link from"next/link";
export default function Cube({href,className="",onClick,children}:{href:string;className?:string;onClick?:()=>void;children:React.ReactNode}){
return<Link href={href} onClick={onClick} className={`cube ${className}`}><span className="cube-in"><span className="f f1">{children}</span><span className="f f2" aria-hidden>{children}</span></span></Link>}
