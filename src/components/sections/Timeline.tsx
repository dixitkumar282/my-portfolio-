"use client";
import { motion } from "framer-motion";
import { GraduationCap, School, Star, Mic } from "lucide-react";

const TIMELINE = [
  {
    icon: GraduationCap,
    color: "from-indigo-500 to-violet-500",
    year: "2021 – 2025",
    title: "B.Tech – Computer Science & Engineering",
    org: "G.L. Bajaj Institute of Technology and Management",
    detail: "Pursuing undergraduate degree with focus on DSA, OOPs, OS, DBMS, and Web Development.",
    tag: "Education",
  },
  {
    icon: Mic,
    color: "from-violet-500 to-purple-500",
    year: "2023",
    title: "Hosted College Fresher Orientation Event",
    org: "G.L. Bajaj Institute of Technology and Management",
    detail: "Led and hosted the annual fresher orientation ceremony, demonstrating leadership, public speaking, and event management skills.",
    tag: "Achievement",
  },
  {
    icon: School,
    color: "from-purple-500 to-pink-500",
    year: "2021",
    title: "12th Standard (74.8%)",
    org: "Gyan Bharti Global School",
    detail: "Completed Higher Secondary Education with 74.8%, building a strong foundation in Science and Mathematics.",
    tag: "Education",
  },
  {
    icon: Star,
    color: "from-pink-500 to-rose-500",
    year: "2019",
    title: "10th Standard (73%)",
    org: "Hansraj Public School",
    detail: "Completed Secondary Education with 73%, demonstrating consistent academic performance.",
    tag: "Education",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-tag"
        >
          ✦ Journey
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4"
        >
          My <span className="grad-text">Timeline</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-2)] max-w-xl mb-20"
        >
          Education, achievements, and milestones that shaped who I am.
        </motion.p>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--accent-1)] to-transparent" />

          <div className="flex flex-col gap-12">
            {TIMELINE.map(({ icon: Icon, color, year, title, org, detail, tag }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } pl-16 md:pl-0`}
              >
                {/* Center dot */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 mt-1">
                  <motion.div
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                    className={`w-5 h-5 rounded-full bg-gradient-to-br ${color} border-2 border-[var(--bg)]`}
                  />
                </div>

                {/* Card */}
                <div className={`glass rounded-2xl p-6 border border-[var(--border)] hover:border-[var(--accent-1)] transition-all duration-300 md:w-[calc(50%-2.5rem)] group`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${color} text-white font-semibold`}>
                      {tag}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--accent-2)] font-semibold mb-1 tracking-widest uppercase">
                    {year}
                  </p>
                  <h3 className="font-bold text-[var(--text-1)] mb-1 leading-snug">{title}</h3>
                  <p className="text-xs text-[var(--accent-2)] mb-3">{org}</p>
                  <p className="text-sm text-[var(--text-2)] leading-relaxed">{detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
