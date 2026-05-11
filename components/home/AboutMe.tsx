import Link from "next/link";
import Image from "next/image";

type AboutMeCardProps = {
  title: string;
  details: string;
  emote: string;
};

const AboutMeCard = ({title, details, emote}:AboutMeCardProps) =>(
  <div className="p-6 bg-gray-800 rounded-lg w-1/4 flex flex-col justify-between">
    {/* <p className="text-xl">{emote}</p> */}
    <div>
      <h3 className="font-bold flex gap-2 items-center mb-2 h-12">
        <p className="text-xl">{emote}</p>
        {title}
      </h3>
      <p className="text-sm ">{details}</p>
    </div>
  </div>
)

const aboutMeCardDetails = [
  {
    title:"Currently learning",
    details:"Next.js & System Design",
    emote: "📚" //Currently learning → 🧠 🚀 💡📚
  },
  {
    title:"Focused on",
    details:"Clean Code & Performance",
    emote: "🎯", //Focused on → 🎯 ⚙️ 🔥⚡
  },
  {
    title:"Open to",
    details:"Freelance & Full Time ",
    emote: "💼", //Open to → 🤝 🌐 💻💼
  },
  {
    title:"Based in",
    details:"India",
    emote: "📍" //Based in → 🌍 🇮🇳 🏠📍
  }
]

export default function AboutMe(){
  return(
    <section id="aboutMe" className="w-full flex flex-col items-center mt-10 mx-auto bg-bg-primary py-30">
      <h2 className="w-2/3  text-4xl mb-8 font-bold">About me</h2>
      <div className="flex w-2/3 justify-center gap-10">
        <p className="w-1/2 text-3xl">I am developer who loves building useful things.</p>
        <p className="w-1/2">I'm a full-stack developer with a strong focus on building web applications using modern technologies.
          I enjoy turning ideas into real products and constantly learning new things.</p>
      </div>

      <div className="flex gap-4 mt-10 w-2/3">
        {aboutMeCardDetails.map((info, i)=>(
          <AboutMeCard key={i} title={info.title} details={info.details} emote={info.emote}/>
        ))}
      </div>
    </section>
  )
}