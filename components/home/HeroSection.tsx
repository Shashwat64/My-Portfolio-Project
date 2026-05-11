import Link from "next/link";
import Image from "next/image";

export default function HeroSection(){
  return(
    <section className="flex flex-col items-center h-screen justify-center">
          <p className="text-violet-300">Hi, My Name is</p>
          <h1 className="text-5xl my-2">Shashwat Rawat</h1>
          <h2 className="text-2xl">Fullstack Developer</h2>
          <p className="my-5">I build Fast, Scalable and beautiful web applications that solve real-world problems.</p>
          
          <div className="flex gap-2 mb-5">
            <Link href="" className="inline-block bg-violet-400 px-4 py-2 rounded-sm">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mb-0.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="" className="inline-block bg-violet-400 px-4 py-2 rounded-sm">Contact Me</Link>
          </div>
          
          <div className="flex gap-8 mt-5 items-center">
          <Link href="https://github.com/yourname" target="_blank">
            <Image
              className="invert"
              src="/logos/githubIcon.svg"
              alt="GitHub"
              width={24}
              height={24}
              />
          </Link>

          <Link href="https://linkedin.com/in/yourname" target="_blank">
            <Image
              className="invert"
              src="/logos/linkedinIcon.svg"
              alt="GitHub"
              width={24}
              height={24}
              />
          </Link>

          <Link href="https://linkedin.com/in/yourname" target="_blank">
            <Image
              className="invert"
              src="/logos/xLogo.svg"
              alt="X"
              width={24}
              height={24}
            />
          </Link>

          <Link href="https://linkedin.com/in/yourname" target="_blank">
            <Image
              className="invert"
              src="/logos/emailLogo.svg"
              alt="Email"
              width={24}
              height={24}
            />
          </Link>
        </div>
        </section>
  )
}