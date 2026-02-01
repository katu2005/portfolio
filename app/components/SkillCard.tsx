"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";

type SkillCardProps = {
  name: string;
  level: number;
};

export default function SkillCard({ name, level }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      className="relative rounded-2xl p-[1px] bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
    >
      <div className="relative rounded-2xl bg-black/80 p-5 backdrop-blur overflow-hidden min-h-[160px] flex flex-col justify-between">
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 blur-xl -z-10" />

        {/* Content */}
        <h3 className="text-white font-semibold text-lg mb-3 line-clamp-2">
          {name}
        </h3>

        {/* Progress */}
        <div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
            />
          </div>

          <p className="mt-2 text-sm text-white/70">
            {level}% proficiency
          </p>
        </div>
      </div>
    </motion.div>
  );
}
