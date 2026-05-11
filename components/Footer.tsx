import Link from "next/link";
import Image from "next/image";

export default function Footer(){
  return(
    <footer id="contact" className="m-5  bg-bg-primary ">
      <div className="flex border border-border p-10 rounded-lg">
        <div className="w-1/2">
          <h2>Get In Touch</h2>
          <p>I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
        </div>
        <div className=" w-1/4 flex flex-col gap-2">
          <h2 className="mb-3 text-xl">Explore</h2>
          <Link href="#aboutMe">About Me</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#projects">Projects</Link>
        </div>
        <div className="w-1/4 flex flex-col gap-2">
          <h2 className="mb-3 text-xl">Contact Me</h2>
          <Link href="https://x.com/Shashwat3264">X</Link>
          <Link href="https://github.com/Shashwat64">Github</Link>
          <Link href="https://www.linkedin.com/in/shashwat-rawat-686408254/">LinkedIn</Link>
        </div>
      </div>
      <div className="flex justify-between p-3">
        <p>© {new Date().getFullYear()} Shashwat Rawat. All rights reserved.</p>
        <p>Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  )
}