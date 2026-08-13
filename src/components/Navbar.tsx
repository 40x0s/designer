"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { navLinks, site, socials } from "@/lib/site";
import { scrollToId } from "@/lib/utils";
import Magnetic from "@/components/Magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu with the Escape key.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll when the menu is open.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setOpen(false);
      // Allow the overlay to begin closing before scrolling.
      setTimeout(() => scrollToId(href.slice(1)), open ? 350 : 0);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 2.2, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[90]"
      >
        <div
          className={`transition-all duration-500 ${
            scrolled && !open
              ? "border-b border-line bg-bg/70 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <nav className="container-px flex h-[76px] items-center justify-between">
            {/* Brand */}
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollToId("top");
              }}
              aria-label="Aurea — back to top"
              className="group flex items-baseline gap-1 text-lg font-medium tracking-tightest"
            >
              <span className="font-display text-xl">AUREA</span>
              <span className="text-[11px] text-accent transition-colors group-hover:text-ink">®</span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-center gap-9 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className="link-underline font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right */}
            <div className="flex items-center gap-4">
              <Magnetic strength={0.3} className="hidden md:block">
                <a
                  href="#contact"
                  onClick={(e) => goTo(e, "#contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-bg"
                >
                  Start a Project
                </a>
              </Magnetic>

              {/* Hamburger */}
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-[95] flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full border border-line-strong transition-colors hover:border-accent lg:hidden"
              >
                <span
                  className={`h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "translate-y-[4px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </nav>

          {/* Scroll progress */}
          <motion.div
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent/70"
            style={{ scaleX: progress }}
          />
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-[80] flex flex-col bg-bg/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-1 flex-col justify-between px-6 pb-10 pt-28">
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <li key={link.href} className="overflow-hidden">
                    <motion.a
                      href={link.href}
                      onClick={(e) => goTo(e, link.href)}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: EASE }}
                      className="group flex items-baseline gap-4 py-2"
                    >
                      <span className="font-mono text-[11px] text-accent">
                        0{i + 1}
                      </span>
                      <span className="font-display text-5xl tracking-tightest text-ink transition-colors group-hover:text-accent">
                        {link.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line-strong px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      {s.short}
                    </a>
                  ))}
                </div>
                <a href={`mailto:${site.email}`} className="block font-display text-xl text-ink">
                  {site.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
