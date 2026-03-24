"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Car, Train, Tv } from "lucide-react";
import { GitHubIcon as Github } from "@/components/ui/BrandIcons";

const PROJECTS = [
  {
    title:       "Car Rental Management System",
    description: "A full-featured web-based platform for booking and managing vehicle rentals. Includes real-time availability tracking, user authentication, and booking management.",
    icon:        Car,
    github:      "https://github.com/dixitkumar282",
    stack:       ["HTML", "CSS", "JavaScript", "C++"],
    color:       "from-indigo-500 to-violet-600",
    glow:        "rgba(99,102,241,0.25)",
    year:        "2024",
  },
  {
    title:       "Railway Reservation System",
    description: "End-to-end train ticket reservation system featuring seat scheduling, PNR status tracking, and cancellation workflows. Built with core OOP principles.",
    icon:        Train,
    github:      "https://github.com/dixitkumar282",
    stack:       ["C++", "OOPs", "DSA"],
    color:       "from-violet-500 to-purple-600",
    glow:        "rgba(139,92,246,0.25)",
    year:        "2023",
  },
  {
    title:       "Netflix Clone",
    description: "A pixel-perfect, fully responsive clone of Netflix's landing and browsing UI. Showcases mastery of modern responsive CSS layout techniques.",
    icon:        Tv,
    github:      "https://github.com/dixitkumar282/Netfilx-clone-",
    live:        "https://github.com/dixitkumar282/Netfilx-clone-",
    stack:       ["HTML5", "CSS3", "Responsive Design"],
    color:       "from-purple-500 to-pink-600",
    glow:        "rgba(168,85,247,0.25)",
    year:        "2023",
  },
];

/* ── 3D Tilt card ──────────────────────────────────────────────────── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: "800px" }}
      className="group"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02, boxShadow: `0 30px 80px ${project.glow}` }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="glass rounded-3xl p-8 border border-[var(--border)] relative overflow-hidden flex flex-col h-full cursor-none"
      >
        {/* Gradient glow overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />

        {/* Top row */}
        <div className="flex items-start justify-between mb-6">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
            <Icon size={26} className="text-white" />
          </div>
          <span className="text-xs text-[var(--text-3)] glass px-3 py-1.5 rounded-full border border-[var(--border)]">
            {project.year}
          </span>
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-[var(--text-1)] mb-3 leading-snug">{project.title}</h3>
        <p className="text-sm text-[var(--text-2)] leading-relaxed mb-6">{project.description}</p>

        <div className="mt-auto flex flex-col gap-6">
          {/* Stack tags */}
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-3 py-1 rounded-full glass border border-[var(--border)] text-[var(--text-1)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 btn-glow btn-outline text-xs px-4 py-2"
          >
            <Github size={14} /> GitHub
          </motion.a>
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 btn-glow btn-primary text-xs px-4 py-2"
            >
              <ExternalLink size={14} /> Live Preview
            </motion.a>
          )}
        </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      {/* Ambient glow */}
      <div className="absolute right-0 top-1/2 w-[500px] h-[500px] rounded-full bg-[var(--accent-3)]/8 blur-[150px]" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-tag"
        >
          ✦ Projects
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4"
        >
          Featured <span className="grad-text">Work</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-2)] max-w-xl mb-16"
        >
          Real-world projects that demonstrate my problem-solving ability and technical range.
        </motion.p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
