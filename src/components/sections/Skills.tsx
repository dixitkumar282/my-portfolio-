"use client";
import { motion } from "framer-motion";

const SKILLS = [
  {
    category: "Languages",
    icon: "⚡",
    color: "from-indigo-500 to-violet-500",
    glow: "rgba(99,102,241,0.2)",
    skills: [
      { name: "C",          level: 80 },
      { name: "C++",        level: 85 },
      { name: "JavaScript", level: 75 },
    ],
  },
  {
    category: "Web",
    icon: "🌐",
    color: "from-violet-500 to-purple-500",
    glow: "rgba(139,92,246,0.2)",
    skills: [
      { name: "HTML5",  level: 90 },
      { name: "CSS3",   level: 85 },
    ],
  },
  {
    category: "Core CS",
    icon: "🧠",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.2)",
    skills: [
      { name: "DSA",  level: 80 },
      { name: "OOPs", level: 85 },
      { name: "OS",   level: 70 },
      { name: "DBMS", level: 70 },
    ],
  },
  {
    category: "Tools",
    icon: "🔧",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236,72,153,0.2)",
    skills: [
      { name: "Git & GitHub",  level: 80 },
      { name: "VS Code",       level: 90 },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      {/* Ambient glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[var(--accent-1)]/8 blur-[120px]" />

      <div className="container">
        <motion.div {...fadeUp} className="section-tag">
          ✦ Skills
        </motion.div>
        <motion.h2
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4"
        >
          My <span className="grad-text">Skillset</span>
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
          className="text-[var(--text-2)] max-w-xl mb-16"
        >
          A curated set of technologies I&apos;ve mastered to build great products.
        </motion.p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SKILLS.map(({ category, icon, color, glow, skills }, ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: ci * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, boxShadow: `0 20px 60px ${glow}` }}
              className="glass rounded-2xl p-6 border border-[var(--border)] transition-shadow"
            >
              {/* Category header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl`}>
                  {icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-1)]">{category}</h3>
              </div>

              {/* Skill bars */}
              <div className="flex flex-col gap-7">
                {skills.map(({ name, level }, si) => (
                  <div key={name}>
                    <div className="flex justify-between items-center text-sm mb-2.5">
                      <span className="text-[var(--text-1)] font-semibold tracking-wide">{name}</span>
                      <span className="text-[var(--text-3)] font-medium">{level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: ci * 0.1 + si * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating tech bubbles */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {["Next.js", "React", "Node.js", "MySQL", "Linux", "Data Structures", "OOP Design", "REST APIs"].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(99,102,241,0.15)" }}
              className="glass px-4 py-2 rounded-full text-sm text-[var(--text-2)] border border-[var(--border)] cursor-none"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
