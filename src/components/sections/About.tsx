"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import CountUp from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";

const STATEMENT =
  "We are an independent studio where strategy meets obsession. Every identity, interface, and campaign we ship is the result of research, restraint, and a refusal to settle for the almost-right.";

function HighlightedStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className="font-display text-3xl leading-[1.35] tracking-tight md:text-4xl lg:text-[2.6rem]">
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, Math.min((i + 1.5) / words.length, 1)]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const color = useTransform(progress, range, ["#5c5a64", "#f2efe8"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export default function About() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="about" className="relative overflow-hidden py-28 md:py-40">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute right-[-15%] top-1/4 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,184,120,0.08),transparent_60%)] blur-3xl" />

      <div className="container-px mx-auto max-w-[100rem]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left column — sticky intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow mb-5 flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  The Studio
                </p>
                <h2 className="font-display text-5xl leading-[0.98] tracking-tightest md:text-6xl">
                  Obsessed with the <span className="italic text-gold">details</span> everyone else misses.
                </h2>
                <p className="mt-7 max-w-md text-muted">
                  Founded in {`2016`}, Aurea is a tight collective of strategists,
                  designers, and directors working across branding, product, and
                  culture. We keep the team small and the standards unreasonably high.
                </p>
              </Reveal>

              {/* Count-up stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {[
                  { to: 120, suffix: "", label: "Projects" },
                  { to: 28, suffix: "", label: "Awards" },
                  { to: 96, suffix: "%", label: "Return clients" },
                ].map((s) => (
                  <Reveal key={s.label} delay={0.1}>
                    <div>
                      <CountUp
                        to={s.to}
                        suffix={s.suffix}
                        className="font-display text-4xl text-ink md:text-5xl"
                      />
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {s.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — statement + image */}
          <div className="lg:col-span-7">
            <HighlightedStatement text={STATEMENT} />

            <Reveal delay={0.1} className="mt-16">
              <div
                ref={imageRef}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line md:aspect-[16/10]"
              >
                <motion.div style={{ y: imgY }} className="absolute -inset-y-[8%] inset-x-0">
                  <Image
                    src="/images/about-studio.jpg"
                    alt="Inside the Aurea studio — designers reviewing work under warm light"
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/90">
                    The studio, 08:42 PM — New York
                  </p>
                  <span className="rounded-full bg-bg/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur-md">
                    EST. 2016
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Values */}
            <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {[
                { title: "Radical taste", body: "We only ship work we'd sign our own name to." },
                { title: "Quiet confidence", body: "No noise, no trends. Just clarity and intent." },
                { title: "Rigorous craft", body: "Every pixel and letterform, considered twice." },
              ].map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="h-full bg-surface p-8">
                    <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                    <h3 className="mt-4 font-display text-2xl tracking-tightest">{v.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
