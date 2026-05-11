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
    imagePath: "/images/jobTrackerPreview.png",
    title:"Job Tracker",
    description:"Full-stack job application tracker built with React, TypeScript, Node.js, and PostgreSQL. Track applications, upload resumes, and monitor your job search in one place",
    tags:["React","Typescript", "Express.js", "PostgresSQL"],
    liveLink:"https://job-tracker-ten-plum.vercel.app",
    githubLink:"https://github.com/Shashwat64/Job-Tracker"
  },
  {
    imagePath: "/images/portfolioPreview.png",
    title:"My Portfolio",
    description:"A performant portfolio website built with Next.js, featuring responsive design, reusable components, and modern UI practices.",
    tags:["Next.js", "React", "Tailwind", "Typescipt"],
    liveLink:"https://my-portfolio-project-six-mu.vercel.app",
    githubLink:"https://github.com/Shashwat64/My-Portfolio-Project"
  },
  {
    imagePath: "/images/cssGeneratorPreview.png",
    title:"CSS Generator",
    description:"CSS Generator is a developer tool that allows users to visually generate CSS properties such as border-radius, box-shadow, and flexbox layouts, with instant preview and one-click copy functionality. Built using React for a smooth and interactive experience.",
    tags:["React", "Javascript", "CSS", "HTML"],
    liveLink:"https://css-generator-tawny.vercel.app/",
    githubLink:"https://github.com/Shashwat64/CSS-Generator"
  },
]

type ProjectCardProps = {
  projectObj: ProjectInfo;
};

const ProjectCard = ({ projectObj }: ProjectCardProps)  => (
  <div className="w-1/3 bg-surface flex flex-col p-4 rounded-lg">
    <Image
      src={projectObj.imagePath}
      alt="Project preview"
      width={1200}
      height={800}
      className="w-full rounded-lg h-auto object-cover "
    />

    <h2 className="self-start text-xl my-4">{projectObj.title}</h2>
    <p className="text-sm h-35">{projectObj.description}</p>
    <div className="flex flex-wrap mt-5 gap-2 min-h-16 items-baseline justify-start">
      {projectObj.tags.map((tag,i)=><p key={i} className="whitespace-nowrap text-sm px-2 py-1 bg-bg-primary">{tag}</p>)}
    </div>
    <div className="flex self-start mt-5 gap-2">
      <a href={projectObj.liveLink} className="inline-flex items-center gap-1 cursor-pointer whitespace-nowrap">Live Demo
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
        </svg>
      </a>
      <a href={projectObj.githubLink} className="inline-flex items-center gap-1 cursor-pointer whitespace-nowrap">
        Github
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
        </svg>  
      </a>
    </div>

  </div>
)



export default function Projects(){
  return(
    <section id="projects" className="w-full flex flex-col items-center mx-auto bg-bg-primary py-30">
      <div className="flex justify-between mb-8 items-center w-2/3">
        <h2 className="inline-block w-2/3 text-4xl  font-bold">Projects</h2>
        <Link href="" className="inline-block whitespace-nowrap cursor-pointer">
          View All Projects
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mb-0.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>

      <div className="w-2/3 flex gap-10">
        {projectInfos.map((project, i)=><ProjectCard key={i} projectObj={project} />)}
        
      </div>
      
    </section>
  )
}