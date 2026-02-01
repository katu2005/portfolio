import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contacts"
      className="relative py-28 px-6 max-w-4xl mx-auto text-center scroll-mt-28"
    >
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 
          w-[500px] h-[500px] 
          bg-pink-500/20 
          rounded-full blur-[140px]"
        />
      </div>

      <Reveal>
        <h2 className="text-4xl font-bold text-white mb-6">
          Let’s <span className="text-pink-400">Connect</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="text-white/70 mb-10">
          Open to internships, co-ops, and exciting frontend or QA opportunities.
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="mailto:trivkaty@sheridancollege.ca"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium shadow-lg hover:scale-105 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/katu2005"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-white/20 text-white backdrop-blur hover:bg-white/10 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/katyayani-trivedi/"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-white/20 text-white backdrop-blur hover:bg-white/10 transition"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
