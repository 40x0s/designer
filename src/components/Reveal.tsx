"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  duration?: number;
  blur?: boolean;
};

/** Fade + rise reveal on scroll, with optional blur-in. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 36,
  once = true,
  duration = 0.85,
  blur = false,
}: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y, filter: blur ? "blur(10px)" : "none" }}
      whileInView={
        reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type WordsProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

/** Splits text into words and staggers them in on scroll. */
export function WordsReveal({ text, className, delay = 0, stagger = 0.06 }: WordsProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: (i: number = 0) => ({
      transition: { staggerChildren: stagger, delayChildren: delay + i * stagger },
    }),
  };

  const child: Variants = {
    hidden: { opacity: 0, y: "0.6em", rotateX: -25 },
    visible: {
      opacity: 1,
      y: "0em",
      rotateX: 0,
      transition: { duration: 0.7, ease: EASE },
    },
  };

  if (reduced) return <span className={className}>{text}</span>;

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      style={{ perspective: 600 }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block will-change-transform" variants={child}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

type MaskProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Clip-path reveal for images and panels. */
export function MaskReveal({ children, className, delay = 0 }: MaskProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1 } : { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
