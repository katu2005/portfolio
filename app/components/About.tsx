import Reveal from "./Reveal";
import SkillCard from "./SkillCard";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 max-w-5xl mx-auto scroll-mt-28"
    >
      <Reveal>
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          About <span className="text-pink-400">Me</span>
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <Reveal delay={0.1}>
          <p className="text-white/80 leading-relaxed">
            I’m a{" "}
            <span className="text-purple-400 font-medium">
              Full-Stack Developer & QA Tester
            </span>{" "}
            with nearly one year of experience delivering solutions across{" "}
            <span className="text-pink-400">
              public-sector and startup environments
            </span>
            .
            <br />
            <br />
            I specialize in quality assurance, test automation, database
            validation, and AI-driven workflows, with hands-on experience using{" "}
            <span className="text-purple-400">
              the MERN stack, Microsoft technologies (.NET, C#), SQL, RESTful
              APIs, and cloud platforms
            </span>
            .
            <br />
            <br />
            I work comfortably in Agile teams — designing and documenting test
            cases, collaborating across disciplines, and experimenting with AI
            tools to improve productivity and software quality.
            <br />
            <br />
            Known for{" "}
            <span className="text-pink-400">
              analytical thinking, clear communication, and attention to detail
            </span>
            , I enjoy translating business requirements into reliable,
            scalable, and client-focused solutions.
          </p>
        </Reveal>

        {/* Skills */}
        <Reveal delay={0.2}>
          <div className="grid grid-cols-2 gap-6 [perspective:1000px]">
            <SkillCard name="QA Testing & Automation" level={85} />
            <SkillCard name="MERN Stack Development" level={75} />
            <SkillCard name=".NET / C# & SQL" level={80} />
            <SkillCard name="Agile & Documentation" level={85} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
