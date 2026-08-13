"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { site } from "@/lib/site";
import { scrollToId } from "@/lib/utils";
import Magnetic from "@/components/Magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;
const WORDS = ["brands", "experiences", "products", "stories", "movements"];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="inline-block font-display italic text-gold"
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse parallax for the ambient glows.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [-60, 60]), { stiffness: 40, damping: 20 });
  const glowY = useSpring(useTransform(my, [-0.5, 0.5], [-40, 40]), { stiffness: 40, damping: 20 });

  const onMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mx.set(e.clientX / innerWidth - 0.5);
    my.set(e.clientY / innerHeight - 0.5);
  };

  const container = {
    hidden: {},
    visible: (i = 0) => ({
      transition: { staggerChildren: 0.09, delayChildren: 2.3 + i * 0.09 },
    }),
  };

  const line = {
    hidden: { y: "110%" },
    visible: {
      y: 0,
      transition: { duration: 1.1, ease: EASE },
    },
  };

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen flex-col justify-end overflow-hidden"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute inset-0"
        >
          <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,184,120,0.16),transparent_60%)] blur-3xl" />
          <div className="absolute bottom-[-20%] left-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(143,156,255,0.10),transparent_60%)] blur-3xl" />
        </motion.div>

        {/* Faint grid */}
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,239,232,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(242,239,232,0.025) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(circle at 50% 40%, black, transparent 75%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 40%, black, transparent 75%)",
          }}
        />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-px mx-auto w-full max-w-[100rem] pb-20 pt-40 md:pb-24"
      >
        {/* Eyebrow */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <span className="eyebrow flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {site.name}® — Independent Creative Studio
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-faint md:inline">
            {site.location}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-6xl font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-tightest"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span variants={line} className="block">
              We craft
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span variants={line} className="block">
              <RotatingWord />
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span variants={line} className="block">
              that people <span className="italic text-outline-gold">remember</span>
            </motion.span>
          </span>
        </motion.h1>

        {/* Sub + CTAs */}
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.75, ease: EASE }}
            className="max-w-md text-base leading-relaxed text-muted md:text-lg"
          >
            {site.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.9, ease: EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.35}>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("work");
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-medium text-bg transition-colors duration-300 hover:bg-ink"
              >
                View Work
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("contact");
                }}
                className="inline-flex items-center gap-3 rounded-full border border-line-strong px-8 py-4 text-sm font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Start a Project
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Bottom meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.1 }}
          className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t border-line pt-8"
        >
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            {[
              { value: "9+", label: "Years of craft" },
              { value: "120", label: "Projects shipped" },
              { value: "28", label: "Design awards" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="font-display text-3xl text-ink">{stat.value}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Rotating badge */}
          <div className="relative flex h-24 w-24 items-center justify-center md:h-28 md:w-28">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
              <defs>
                <path id="circlePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-muted font-mono text-[8.5px] uppercase tracking-[0.24em]">
                <textPath href="#circlePath">Scroll to explore • Scroll to explore •</textPath>
              </text>
            </svg>
            <span className="text-accent">↓</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
