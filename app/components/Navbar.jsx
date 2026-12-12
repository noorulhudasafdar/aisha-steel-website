
"use client";

import { useState } from "react";

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Products", "#products"],
  ["Manufacturing", "#manufacturing"],
  ["Sustainability", "#sustainability"],
  ["News", "#news"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#101315]/95 px-6 py-5 backdrop-blur-xl md:px-12">

      <nav className="mx-auto flex max-w-[1600px] items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-3xl font-black tracking-tight text-white"
        >
          AISHA<span className="text-[#e87532]">.</span>
          <span className="ml-2 text-xs tracking-[0.3em] text-gray-400">
            STEEL
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex">
          {navLinks.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm text-gray-300 transition hover:text-[#e87532]"
            >
              {name}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden bg-[#e87532] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black xl:block"
        >
          Contact Us ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white xl:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#101315] px-4 py-6 xl:hidden">

          {navLinks.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-300 transition hover:text-[#e87532]"
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 w-fit bg-[#e87532] px-5 py-3 text-xs font-bold uppercase text-white"
          >
            Contact Us ↗
          </a>

        </div>
      )}

    </header>
  );
}
