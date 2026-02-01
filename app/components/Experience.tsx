import Reveal from "./Reveal";

export default function Experience() {
  return (
  <section
  id="experience"
  className="relative py-24 px-6 max-w-5xl mx-auto scroll-mt-28"
>
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 
          w-[500px] h-[500px] 
          bg-pink-500/20 
          rounded-full blur-[140px]" />
      </div>

      <Reveal>
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Professional <span className="text-pink-400">Experience</span>
        </h2>
      </Reveal>

      <div className="space-y-12">
        {/* Experience Item */}
        <Reveal>
          <div className="relative pl-8 border-l border-white/20">
            <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-pink-400" />

            <h3 className="text-xl font-semibold text-white">
              Automation QA Intern & Developer
            </h3>
            <p className="text-white/70">
              GovTechON — Ontario Public Service
            </p>
            <p className="text-sm text-white/50 mb-4">
              Sept 2025 – Jan 2026
            </p>

            <ul className="list-disc list-inside text-white/70 space-y-2">
              <li>Executed manual, regression, functional, and UI testing for public-facing government applications</li>
              <li>Developed and maintained Selenium C#/.NET automation scripts to improve test coverage</li>
              <li>Analyzed testing data to identify defects, trends, and process improvements</li>
              <li>Prepared QA documentation including test cases, defect reports, and SOP-aligned status updates</li>
              <li>Collaborated with cross-functional teams using Jira and Azure DevOps</li>
            </ul>
          </div>
        </Reveal>

        {/* Experience Item */}
        <Reveal delay={0.2}>
          <div className="relative pl-8 border-l border-white/20">
            <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-purple-400" />

            <h3 className="text-xl font-semibold text-white">
              Junior Developer & QA Tester
            </h3>
            <p className="text-white/70">
              Skill Squirrel — Toronto, ON
            </p>
            <p className="text-sm text-white/50 mb-4">
              Jan 2025 – Apr 2025
            </p>

            <ul className="list-disc list-inside text-white/70 space-y-2">
              <li>Performed manual and automated QA testing to ensure product reliability and usability</li>
              <li>Analyzed application data and user feedback to identify defects and improvement opportunities</li>
              <li>Prepared test documentation and reports to support release decisions</li>
              <li>Collaborated in an Agile environment with developers and designers</li>
              <li>Supported front-end and API development using the MERN stack</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
