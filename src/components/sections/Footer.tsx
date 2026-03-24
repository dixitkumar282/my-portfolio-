"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from "@/components/ui/BrandIcons";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-[var(--border)]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-black grad-text"
          >
            DK
          </motion.div>

          {/* Text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm text-[var(--text-3)] flex items-center gap-1.5"
          >
            Built with <Heart size={12} className="text-[var(--accent-2)]" /> by Dixit Kumar · © {new Date().getFullYear()}
          </motion.p>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-4"
          >
            {[
              { icon: Github,   href: "https://github.com/dixitkumar282",  label: "GitHub"   },
              { icon: Linkedin, href: "https://linkedin.com",               label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                whileHover={{ scale: 1.15, color: "var(--accent-2)" }}
                className="text-[var(--text-3)] hover:text-[var(--accent-2)] transition-colors cursor-none"
                aria-label={label}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
