import Link from "next/link";
import Image from "next/image";

export default function HeroSection(){
  return(
    <section id="home" className="flex flex-col items-center h-screen justify-center">
          <p className="text-violet-300">Hi, My Name is</p>
          <h1 className="text-5xl my-2">Shashwat Rawat</h1>
          <h2 className="text-2xl">Fullstack Developer</h2>
          <p className="my-5">I build Fast, Scalable and beautiful web applications that solve real-world problems.</p>
          
          <div className="flex gap-4 mb-5">
            <Link href="" className="inline-block hover:scale-110 transition-all bg-violet-400 px-4 py-2 rounded-sm">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mb-0.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="" className="inline-block hover:scale-110 transition-all bg-violet-400 px-4 py-2 rounded-sm">Contact Me</Link>
          </div>
          
          <div className="flex gap-8 mt-5 items-center">
          <Link href="https://github.com/Shashwat64" className="hover:scale-110 transition-all" target="_blank">
            <Image
              className="invert"
              src="/logos/githubIcon.svg"
              alt="Link to my Github"
              width={24}
              height={24}
              />
          </Link>

          <Link href="https://www.linkedin.com/in/shashwat-rawat-686408254/" className="hover:scale-110 transition-all" target="_blank">
            <Image
              className="invert"
              src="/logos/linkedinIcon.svg"
              alt="Link to my LinkedIn"
              width={24}
              height={24}
              />
          </Link>

          <Link href="https://x.com/Shashwat3264" className="hover:scale-110 transition-all" target="_blank">
            <Image
              className="invert"
              src="/logos/xLogo.svg"
              alt="Link to my X"
              width={24}
              height={24}
            />
          </Link>

          <Link href="mailto:shashwatrrawat.work@gmail.com?subject=Portfolio Inquiry" className="hover:scale-110 transition-all" target="_blank">
            <Image
              className="invert"
              src="/logos/emailLogo.svg"
              alt="for mailing me"
              width={24}
              height={24}
            />
          </Link>
        </div>
        </section>
  )
}