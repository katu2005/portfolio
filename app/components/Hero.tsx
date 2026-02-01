export default function Hero() {
  return (
    <section id ="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden">
      
      {/* 🔮 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="max-w-4xl text-center">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-4">
          Software Developer
        </p>

        <h1 className="heading-font text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Building{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
            modern
          </span>{" "}
          web experiences
        </h1>

        <p className="mt-6 text-neutral-400 text-lg">
          I design and develop clean, scalable, and user-focused applications using
          modern web technologies.
        </p>

        <div className="mt-10 flex justify-center gap-6">
        
  <a
    href="#project"
    className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium shadow-lg transition hover:scale-105 hover:shadow-pink-500/40"
  >
    View Projects
  </a>
  

  <a
    href="#contacts"
    className="px-6 py-3 rounded-xl border border-white/20 text-white backdrop-blur transition hover:bg-white/10 hover:scale-105"
  >
    Contact Me
  </a>
  
</div>
</div>
    </section>
  );
}
