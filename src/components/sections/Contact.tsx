"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from "@/components/ui/BrandIcons";

type FormState = { name: string; email: string; message: string };
type Errors    = Partial<FormState>;

export default function Contact() {
  const [form, setForm]       = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors]   = useState<Errors>({});
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim())                        e.name    = "Name is required";
    if (!form.email.trim())                       e.email   = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email   = "Enter a valid email";
    if (!form.message.trim())                     e.message = "Message can't be empty";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  const fieldVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section id="contact" className="section">
      {/* Ambient glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[var(--accent-1)]/10 blur-[120px]" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-tag"
        >
          ✦ Contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4"
        >
          Let&apos;s <span className="grad-text">Connect</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-2)] max-w-xl mb-16"
        >
          Have an opportunity, a project idea, or just want to say hi? I&apos;d love to hear from you.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[var(--text-2)] leading-relaxed mb-10 text-lg"
            >
              I&apos;m currently open to internships, freelance projects, and full-time opportunities.
              Don&apos;t hesitate to reach out — I respond within 24 hours.
            </motion.p>

            <div className="flex flex-col gap-5 mb-10">
              {[
                { icon: Mail,  label: "Email",  value: "dixitkumar339@gmail.com", href: "mailto:dixitkumar339@gmail.com" },
                { icon: Phone, label: "Phone",  value: "+91-9934379558",           href: "tel:+919934379558" },
              ].map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  data-hover
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 glass rounded-2xl px-6 py-4 border border-[var(--border)] hover:border-[var(--accent-1)] transition-colors group cursor-none"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-3)] flex items-center justify-center">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-3)] mb-0.5 uppercase tracking-wider">{label}</p>
                    <p className="text-sm text-[var(--text-1)] font-medium">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { icon: Github,   label: "GitHub",   href: "https://github.com/dixitkumar282" },
                { icon: Linkedin, label: "LinkedIn",  href: "https://linkedin.com" },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-12 h-12 glass rounded-2xl border border-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--accent-2)] hover:border-[var(--accent-1)] transition-all cursor-none"
                  aria-label={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="glass grad-border rounded-3xl p-8 border border-[var(--border)]"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 gap-4 text-center"
              >
                <CheckCircle size={48} className="text-green-400" />
                <h3 className="text-2xl font-bold text-[var(--text-1)]">Message Sent!</h3>
                <p className="text-[var(--text-2)]">I&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Name */}
                <motion.div variants={fieldVariants} initial="initial" whileInView="animate" viewport={{ once: true }}>
                  <label className="text-xs text-[var(--text-3)] uppercase tracking-wider mb-2 block">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Dixit Kumar"
                    className={`w-full glass border ${errors.name ? "border-red-500" : "border-[var(--border)]"} rounded-xl px-4 py-3 text-sm text-[var(--text-1)] bg-transparent outline-none focus:border-[var(--accent-1)] transition-colors placeholder:text-[var(--text-3)]`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </motion.div>

                {/* Email */}
                <motion.div variants={fieldVariants} initial="initial" whileInView="animate" viewport={{ once: true }} transition={{ delay: 0.05 }}>
                  <label className="text-xs text-[var(--text-3)] uppercase tracking-wider mb-2 block">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={`w-full glass border ${errors.email ? "border-red-500" : "border-[var(--border)]"} rounded-xl px-4 py-3 text-sm text-[var(--text-1)] bg-transparent outline-none focus:border-[var(--accent-1)] transition-colors placeholder:text-[var(--text-3)]`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </motion.div>

                {/* Message */}
                <motion.div variants={fieldVariants} initial="initial" whileInView="animate" viewport={{ once: true }} transition={{ delay: 0.1 }}>
                  <label className="text-xs text-[var(--text-3)] uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="I'd love to talk about..."
                    rows={5}
                    className={`w-full glass border ${errors.message ? "border-red-500" : "border-[var(--border)]"} rounded-xl px-4 py-3 text-sm text-[var(--text-1)] bg-transparent outline-none focus:border-[var(--accent-1)] transition-colors placeholder:text-[var(--text-3)] resize-none`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(99,102,241,0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-glow btn-primary flex items-center justify-center gap-2 py-3 text-sm disabled:opacity-60"
                >
                  {loading ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
