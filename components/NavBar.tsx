import Link from "next/link";
import Image from "next/image";

export default function NavBar(){
  return(
    <nav className="flex justify-between bg-black/10 backdrop-blur-md fixed top-0 left-0 w-full py-4 border-b border-slate-700 z-10">
      <div className="ml-5">Icon</div>
      <div className="flex justify-between max-w-100 flex-1">
        <Link href="/" className="">Home</Link>
        <Link href="/">About</Link>
        <Link href="/">Skills</Link>
        <Link href="/">Projects</Link>
        <Link href="/">Contract</Link>
      </div>
      <div className="mr-5">Dark</div>
    </nav>
  )
}