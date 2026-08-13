"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    index: "01",
    title: "Discover",
    duration: "Weeks 1–2",
    body: "We listen before we draw. Stakeholder interviews, market research, and audience mapping reveal the real problem hiding behind the brief.",
  },
  {
    index: "02",
    title: "Define",
    duration: "Weeks 3–4",
    body: "We sharpen the ambition into strategy — positioning, creative territories, and a clear direction everyone can rally behind.",
  },
  {
    index: "03",
    title: "Design",
    duration: "Weeks 5–10",
    body: "We make it real in fast, visible iterations. Concepts, prototypes, and testing until the work feels inevitable, not just good.",
  },
  {
    index: "04",
    title: "Deliver",
    duration: "Week 11+",
    body: "We ship with obsessive precision — final files, guidelines, and launch support — then stick around as a long-term partner.",
  },
];

export default function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="process" className="relative border-t border-line py-28 md:py-40">
      <div className="container-px mx-auto max-w-[100rem]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Sticky heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow mb-5 flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  How We Work
                </p>
                <h2 className="font-display text-5xl leading-[0.98] tracking-tightest md:text-6xl">
                  A process built on <span className="italic text-gold">clarity.</span>
                </h2>
                <p className="mt-7 max-w-sm text-muted">
                  No mystery, no hand-waving. A transparent path from first call
                  to final delivery — so you always know what&apos;s next.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Steps */}
          <div ref={trackRef} className="relative lg:col-span-7">
            {/* Progress line */}
            <div className="absolute bottom-0 left-[27px] top-0 hidden w-px bg-line-strong sm:block">
              <motion.div
                style={{ scaleY }}
                className="absolute inset-0 origin-top bg-accent"
              />
            </div>

            <ol className="space-y-4">
              {STEPS.map((step, i) => (
                <li key={step.index}>
                  <Reveal delay={i * 0.06}>
                    <div className="group relative rounded-2xl border border-transparent p-6 transition-colors duration-500 hover:border-line hover:bg-surface sm:p-8">
                      <div className="flex gap-6">
                        <div className="relative z-10 hidden h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-line-strong bg-bg font-mono text-sm text-accent sm:flex">
                          {step.index}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h3 className="font-display text-3xl tracking-tightest transition-colors duration-300 group-hover:text-accent md:text-4xl">
                              {step.title}
                            </h3>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                              {step.duration}
                            </span>
                          </div>
                          <p className="mt-3 max-w-lg leading-relaxed text-muted">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
