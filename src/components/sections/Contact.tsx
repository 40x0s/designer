"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site, socials } from "@/lib/site";
import { Reveal, WordsReveal } from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

const inputClass =
  "w-full rounded-xl border border-line bg-surface/60 px-5 py-4 text-sm text-ink placeholder:text-faint transition-colors duration-300 focus:border-accent focus:outline-none";

const labelClass = "mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("submitting");
    setTimeout(() => setStatus("sent"), 1200);
    setTimeout(() => {
      setStatus("idle");
      (e.target as HTMLFormElement).reset();
    }, 5200);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      {/* Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(230,184,120,0.09),transparent_60%)] blur-3xl" />

      <div className="container-px mx-auto max-w-[100rem]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Contact
              </p>
              <h2 className="font-display text-5xl leading-[0.98] tracking-tightest md:text-7xl">
                Let&apos;s create something{" "}
                <span className="italic text-gold">extraordinary.</span>
              </h2>
            </Reveal>

            <div className="mt-12 space-y-10">
              <Reveal delay={0.05}>
                <div>
                  <p className="eyebrow mb-3">New business</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline font-display text-2xl text-ink md:text-3xl"
                  >
                    {site.email}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="eyebrow mb-3">Phone</p>
                    <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-ink transition-colors hover:text-accent">
                      {site.phone}
                    </a>
                  </div>
                  <div>
                    <p className="eyebrow mb-3">Location</p>
                    <p className="text-muted">{site.location}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div>
                  <p className="eyebrow mb-4">Follow along</p>
                  <div className="flex flex-wrap gap-3">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="group flex h-12 w-12 items-center justify-center rounded-full border border-line-strong font-mono text-[11px] uppercase text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-ink"
                      >
                        {s.short}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative rounded-3xl border border-line bg-surface/50 p-8 backdrop-blur-sm md:p-10">
                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-3xl text-bg"
                      >
                        ✓
                      </motion.span>
                      <h3 className="mt-8 font-display text-4xl tracking-tightest">
                        Thank you.
                      </h3>
                      <p className="mt-4 max-w-sm text-muted">
                        Your message is with us. We reply to every serious inquiry
                        within 48 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="space-y-6"
                      noValidate
                    >
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className={labelClass}>
                            Name *
                          </label>
                          <input id="name" name="name" type="text" required placeholder="Jane Doe" className={inputClass} />
                        </div>
                        <div>
                          <label htmlFor="email" className={labelClass}>
                            Email *
                          </label>
                          <input id="email" name="email" type="email" required placeholder="jane@company.com" className={inputClass} />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="company" className={labelClass}>
                          Company
                        </label>
                        <input id="company" name="company" type="text" placeholder="Company name" className={inputClass} />
                      </div>

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <label htmlFor="type" className={labelClass}>
                            Project type
                          </label>
                          <select id="type" name="type" className={inputClass} defaultValue="Branding">
                            <option>Branding</option>
                            <option>UI/UX Design</option>
                            <option>Social Media Design</option>
                            <option>Creative Direction</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="budget" className={labelClass}>
                            Budget
                          </label>
                          <select id="budget" name="budget" className={inputClass} defaultValue="$25k–$50k">
                            <option>$10k–$25k</option>
                            <option>$25k–$50k</option>
                            <option>$50k–$100k</option>
                            <option>$100k+</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className={labelClass}>
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          required
                          placeholder="Tell us about your project, timeline, and goals…"
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      <Magnetic strength={0.2} className="pt-2">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="group flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-5 text-sm font-medium text-bg transition-colors duration-300 hover:bg-ink disabled:opacity-70"
                        >
                          {status === "submitting" ? (
                            <>
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg" />
                              Sending…
                            </>
                          ) : (
                            <>
                              Send Message
                              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
