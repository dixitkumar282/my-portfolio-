"use client"
import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Code2, Brain, Users, Zap } from "lucide-react";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, target, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, target, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const STATS = [
  { value: 3, suffix: "+", label: "Projects Built" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 4, suffix: " yr", label: "Of Learning" },
  { value: 100, suffix: "%", label: "Passion" },
];

const TRAITS = [
  { icon: Brain, label: "Problem Solving", desc: "Analytical approach to complex challenges" },
  { icon: Users, label: "Teamwork", desc: "Collaborative mindset in all projects" },
  { icon: Zap, label: "Fast Learner", desc: "Adapts quickly to new technologies" },
  { icon: Code2, label: "Clean Code", desc: "Readable, maintainable, efficient code" },
];

const fadeUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div {...fadeUp} className="section-tag">
          ✦ About Me
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <motion.h2
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
              className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6"
            >
              Building the{" "}
              <span className="grad-text">future</span>
              <br />
              one line at a time.
            </motion.h2>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
              className="text-lg text-[var(--text-2)] leading-relaxed mb-6"
            >
              I&apos;m a passionate Computer Science Engineering student at{" "}
              <em className="text-[var(--text-1)] not-italic font-semibold">
                G.L. Bajaj Institute of Technology and Management
              </em>
              , deeply invested in building real-world systems and mastering core CS concepts.
            </motion.p>

            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
              className="text-[var(--text-2)] leading-relaxed mb-10"
            >
              Skilled in C, C++, HTML, CSS, and JavaScript, with strong foundations in DSA,
              OOPs, OS, and DBMS. I believe clean code is an art form and the best products
              live at the intersection of technology and human experience.
            </motion.p>

            {/* Trait cards */}
            <div className="grid grid-cols-2 gap-4">
              {TRAITS.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.1 * (i + 4) }}
                  className="skill-card"
                >
                  <Icon size={20} className="text-[var(--accent-2)] mb-2" />
                  <p className="font-semibold text-sm text-[var(--text-1)] mb-1">{label}</p>
                  <p className="text-xs text-[var(--text-3)]">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Stats + Profile Card */}
          <div className="flex flex-col gap-6">
            {/* Profile card */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="glass grad-border rounded-2xl p-8 text-center relative overflow-hidden"
            >
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-1)]/10 to-transparent" />
              {/* Avatar placeholder */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-3)] mx-auto mb-4 flex items-center justify-center text-4xl font-black text-white">
                DK
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-1)] mb-1">Dixit Kumar</h3>
              <p className="text-sm text-[var(--accent-2)] mb-4">CSE Student · Aspiring Developer</p>
              <div className="flex flex-wrap justify-center gap-2">
                {["C++", "JavaScript", "DSA", "Web Dev"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full glass text-[var(--text-2)] border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map(({ value, suffix, label }, i) => (
                <motion.div
                  key={label}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.1 * (i + 2) }}
                  className="glass rounded-2xl p-6 text-center border border-[var(--border)] hover:border-[var(--accent-1)] transition-colors"
                >
                  <div className="text-4xl font-black grad-text mb-1">
                    <Counter target={value} suffix={suffix} />
                  </div>
                  <p className="text-xs text-[var(--text-3)] uppercase tracking-wider">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
