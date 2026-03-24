"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Terminal, Code2Icon } from "lucide-react";
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from "@/components/ui/BrandIcons";
import dynamic from "next/dynamic";

// Lazy load 3D scene so the page loads fast
const StarField = dynamic(() => import("@/components/three/StarField"), {
  ssr: false,
  loading: () => null,
});

const TYPING_WORDS = [
  "C++ Developer",
  "Web Developer",
  "DSA Enthusiast",
  "Problem Solver",
];

function TypingAnimation() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const current = TYPING_WORDS[wordIndex];
    const speed = deleting ? 40 : 90;

    const timeout = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
      } else if (deleting && charIndex > 0) {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((i) => i - 1);
      } else if (!deleting && charIndex === current.length) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && charIndex === 0) {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % TYPING_WORDS.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex]);

  return (
    <span className="grad-text">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  const scrollToAbout = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 3D Star field background */}
      <div className="absolute inset-0 z-0">
        <StarField />
      </div>

      {/* Gradient overlay layers */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-[#05070f]/20 to-[#05070f]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[var(--accent-1)]/10 blur-[120px] z-[1]" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--accent-3)]/5 blur-[100px] z-[1]" />

      {/* Content */}
      <div className="relative z-[2] text-center px-4 max-w-5xl mx-auto">
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 glow-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--text-2)]">
            Available for opportunities
          </span>
        </motion.div>

        {/* Main name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6"
          style={{ color: "var(--text-1)" }}
        >
          Dixit
          <br />
          <span className="grad-text">Kumar</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl text-[var(--text-2)] max-w-2xl mx-auto mb-4 font-light"
        >
          Crafting Digital Experiences That Feel Alive
        </motion.p>

        {/* Typing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          className="text-lg md:text-xl mb-12 font-medium h-8"
        >
          <TypingAnimation />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(99,102,241,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-glow btn-primary flex items-center gap-2 text-sm px-8 py-3"
          >
            <Code2Icon size={16} />
            Explore My Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-glow btn-outline flex items-center gap-2 text-sm px-8 py-3"
          >
            <Terminal size={16} />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { label: "GitHub",   icon: Github,   href: "https://github.com/dixitkumar282" },
            { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
          ].map(({ label, icon: Icon, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              whileHover={{ scale: 1.15, color: "var(--accent-2)" }}
              className="flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--accent-2)] transition-colors cursor-none"
            >
              <Icon size={18} />
              {label}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Floating info cards */}
      <motion.div
        className="absolute left-8 top-1/3 hidden xl:block glass rounded-2xl px-4 py-3 float"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <p className="text-xs text-[var(--text-3)] mb-1">Current Focus</p>
        <p className="text-sm font-semibold text-[var(--text-1)]">DSA + Full Stack</p>
      </motion.div>

      <motion.div
        className="absolute right-8 top-2/5 hidden xl:block glass rounded-2xl px-4 py-3 float float-delay-2"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.7, duration: 0.8 }}
      >
        <p className="text-xs text-[var(--text-3)] mb-1">Education</p>
        <p className="text-sm font-semibold text-[var(--text-1)]">B.Tech CSE '25</p>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-3)] hover:text-[var(--text-1)] transition-colors cursor-none"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
