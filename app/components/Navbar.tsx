"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },
  { name: "Experience", href: "experience" },
  { name: "Projects", href: "project" },
  { name: "Contact", href: "contacts" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const navbarHeight = 112;
    const y = el.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    setOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-[9999]
                 bg-black/50 backdrop-blur
                 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <span className="text-white font-semibold text-lg">
          Katyayani
        </span>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-white/80">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScroll(link.href)}
              className="hover:text-white transition cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
   <AnimatePresence>
  {open && (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="md:hidden
                 fixed top-[72px] left-0 w-full
                 bg-black/90 backdrop-blur
                 border-b border-white/10
                 z-[99999]
                 pointer-events-auto"
    >
      <div className="flex flex-col px-6 py-6 gap-5">
        {links.map((link) => (
          <button
            key={link.name}
            onClick={() => handleScroll(link.href)}
            className="text-white text-left
                       cursor-pointer
                       hover:text-pink-400
                       transition
                       pointer-events-auto"
          >
            {link.name}
          </button>
        ))}
      </div>
    </motion.nav>
  )}
</AnimatePresence>

    </header>
  );
}
