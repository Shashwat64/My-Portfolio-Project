import Link from "next/link";
import Image from "next/image";

import NavBar from "@/components/NavBar";
import HeroSection from "@/components/home/HeroSection";
import AboutMe from "@/components/home/AboutMe";
import Skills from "@/components/home/Skills";
import Projects from "@/components/home/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NavBar/>
      <main className="w-full mb-100">
        <HeroSection/>
        <AboutMe/>
        <Skills/>
        <Projects/>
      </main>
      <Footer/>
    </>
  );
}
