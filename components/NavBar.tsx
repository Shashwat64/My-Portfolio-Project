import Link from "next/link";
import Image from "next/image";

const navClassName = `relative
          text-gray-400
          hover:text-white
          transition-all duration-200
          after:absolute
          after:left-0
          after:-bottom-1
          after:h-0.5
          after:w-0
          after:bg-white
          after:transition-all
          after:duration-200
          hover:after:w-full`

export default function NavBar(){
  return(
    <nav className="flex justify-between bg-black/10 backdrop-blur-md fixed top-0 left-0 w-full py-4 border-b border-slate-700 z-10">
      <div className="ml-5">Icon</div>
      <div className="flex justify-between max-w-100 flex-1">
        <Link href="#home" className={navClassName}>Home</Link>
        <Link href="#aboutMe" className={navClassName}>About Me</Link>
        <Link href="#skills" className={navClassName}>Skills</Link>
        <Link href="#projects" className={navClassName}>Projects</Link>
        <Link href="#contact" className={navClassName}>Contact</Link>
      </div>
      <div className="mr-5">Dark</div>
    </nav>
  )
}