import Image from "next/image";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Reveal from "./components/Reveal";
import Experience from "./components/Experience";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b12]">
       <Navbar /> 
      <Hero />
       <About />
      <Experience />
        <Projects />
     
      <Contact />
    </main>
  );
}

