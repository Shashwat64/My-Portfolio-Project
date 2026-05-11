import Link from "next/link";
import Image from "next/image";

type SkillsInfo = {
  frontend: string[],
  backend: string[],
  tools: string[]
}

const skillsInfo:SkillsInfo = {
  frontend:["Next.js", "React", "Tailwind CSS", "TypeScript", "JavaScript"],
  backend:["Express.js", "Node.js", "PostGresSQL", "REST APIs"],
  tools:["Vercel", "Git", "GitHub", "Postman"],
}

type SkillCardsProps = {
  skillArr: string[]
}

const SkillCards = ({ skillArr }: SkillCardsProps)=>(
  skillArr.map((skill, i)=><p key={i} className="inline bg-surface whitespace-nowrap px-2 py-1 rounded-md">{skill}</p>) 
)

export default function Skills(){
  return(
    <section id="skills" className="w-full flex flex-col items-center mx-auto bg-bg-secondary py-30">
      <h2 className="w-2/3 text-4xl mb-8 font-bold">Skills</h2>
      <div className="flex w-2/3 justify-center gap-10">
        <div className="w-1/3 py-10 px-6 bg-bg-primary rounded-lg border border-border">
          <h3 className="text-lg mb-5">Frontend</h3>

          <div className="flex gap-2 flex-wrap">
            <SkillCards skillArr={skillsInfo.frontend} />
          </div>
        </div>

        <div className="w-1/3 py-10 px-6 bg-bg-primary rounded-lg border border-border">
          <h3 className="text-lg mb-5">Backend</h3>

          <div className="flex gap-2 flex-wrap">
            <SkillCards skillArr={skillsInfo.backend} />
          </div>
        </div>

        <div className="w-1/3 py-10 px-6 bg-bg-primary rounded-lg border border-border">
          <h3 className="text-lg mb-5">Tools & Others</h3>

          <div className="flex gap-2 flex-wrap">
            <SkillCards skillArr={skillsInfo.tools} />
          </div>
        </div>
      </div>
    </section>
  )
}