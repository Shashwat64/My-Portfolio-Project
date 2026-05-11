import Link from "next/link";
import Image from "next/image";

type ProjectInfo = {
  imagePath: string
  title:string
  description:string
  tags:string[]
  liveLink:string
  githubLink:string
}

const projectInfos: ProjectInfo[] = [
  {
    imagePath: "/tempProjectFile.jpg",
    title:"Job Tracker",
    description:"Full-stack job application tracker built with React, TypeScript, Node.js, and PostgreSQL. Track applications, upload resumes, and monitor your job search in one place",
    tags:["React","Typescript", "Express.js", "PostgresSQL"],
    liveLink:"https://job-tracker-ten-plum.vercel.app",
    githubLink:"https://github.com/Shashwat64/Job-Tracker"
  },
  {
    imagePath: "/tempProjectFile.jpg",
    title:"",
    description:"",
    tags:["Next.js",""],
    liveLink:"",
    githubLink:""
  }
]



export default function Projects(){
  return(
    <section className="w-full flex flex-col items-center mx-auto bg-bg-primary py-30">
      <div className="flex justify-between mb-8 items-center w-2/3">
        <h2 className="inline-block w-2/3 text-4xl  font-bold">Projects</h2>
        <Link href="" className="inline-block whitespace-nowrap">
          View All Projects
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mb-0.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>
      
    </section>
  )
}