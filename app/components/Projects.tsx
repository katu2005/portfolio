import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="project"
      className="relative py-24 px-6 max-w-6xl mx-auto scroll-mt-28"
    >
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 
          w-[600px] h-[600px] 
          bg-purple-500/20 
          rounded-full blur-[140px]"
        />
      </div>

      <Reveal>
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Selected <span className="text-purple-400">Projects</span>
        </h2>
      </Reveal>

      {/* Project Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        <ProjectCard
          title="Portfolio Website"
          description="Modern portfolio with animations and smooth UX."
          tech={["Next.js", "Tailwind", "Framer Motion"]}
          image="/projects/portfolio.png"
        />

        <ProjectCard
          title="QA Automation Tool"
          description="Automated testing dashboard built with Playwright."
          tech={["React", "Playwright", "QA"]}
          image="/projects/qa.png"
        />
      </div>
    </section>
  );
}
