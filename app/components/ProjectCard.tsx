"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  image: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  image,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover="hover"
      className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur"
    >
      {/* Image reveal */}
      <motion.div
        variants={{
          hover: { opacity: 1, y: 0 },
        }}
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0"
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative p-6 min-h-[240px] flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {title}
          </h3>
          <p className="text-white/70 text-sm">
            {description}
          </p>
        </div>

        {/* Tech + CTA */}
        <div className="mt-6 opacity-0 group-hover:opacity-100 transition">
          <div className="flex flex-wrap gap-2 mb-4">
            {tech.map((item) => (
              <span
                key={item}
                className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/80"
              >
                {item}
              </span>
            ))}
          </div>

          <button className="text-sm font-medium text-purple-400 hover:text-pink-400 transition">
            View Project →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
