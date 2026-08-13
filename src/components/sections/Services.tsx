"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "@/lib/services";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.4 });
  const y = useSpring(my, { stiffness: 120, damping: 20, mass: 0.4 });

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="container-px mx-auto max-w-[100rem]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow mb-5 flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  What We Do
                </p>
                <h2 className="font-display text-5xl leading-[0.98] tracking-tightest md:text-6xl">
                  Four disciplines,
                  <br />
                  one <span className="italic text-gold">standard.</span>
                </h2>
                <p className="mt-7 max-w-sm text-muted">
                  We shape how brands look, feel, and behave — across every
                  surface where people meet them.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Service list */}
          <div
            ref={listRef}
            onMouseMove={onMouseMove}
            onMouseLeave={() => setActive(null)}
            className="relative lg:col-span-7"
          >
            {/* Cursor-following preview (desktop) */}
            <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
              <AnimatePresence>
                {active !== null && services[active]?.image && (
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    style={{ x, y }}
                    className="absolute h-56 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-line shadow-2xl"
                  >
                    <Image
                      src={services[active].image as string}
                      alt={services[active].title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {services.map((service, i) => (
                <Reveal key={service.index} delay={i * 0.06}>
                  <div
                    onMouseEnter={() => setActive(i)}
                    className="group relative flex flex-col gap-6 py-9 transition-colors duration-300 md:flex-row md:items-center md:justify-between md:py-11"
                  >
                    <div className="flex items-start gap-6 md:items-center">
                      <span className="font-mono text-sm text-faint transition-colors duration-300 group-hover:text-accent">
                        {service.index}
                      </span>
                      <div>
                        <h3 className="font-display text-3xl tracking-tightest transition-transform duration-500 ease-out-expo group-hover:translate-x-2 md:text-5xl">
                          {service.title}
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                          {service.description}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:border-line-strong group-hover:text-ink"
                            >
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <span
                      aria-hidden
                      className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg md:flex"
                    >
                      →
                    </span>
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
