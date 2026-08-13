"use client";

import Link from "next/link";
import { navLinks, site, socials } from "@/lib/site";
import { scrollToId } from "@/lib/utils";
import Magnetic from "@/components/Magnetic";

export default function Footer() {
  const goTo = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToId(href.slice(1));
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      {/* Giant wordmark */}
      <div className="pointer-events-none select-none overflow-hidden">
        <div
          aria-hidden
          className="mx-auto -mb-[0.24em] whitespace-nowrap text-center font-display text-[21vw] leading-[0.8] tracking-tightest text-ink/[0.04]"
        >
          AUREA
        </div>
      </div>

      <div className="container-px relative border-t border-line pb-10 pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand + blurb */}
          <div className="md:col-span-5">
            <p className="flex items-baseline gap-1 text-2xl font-medium tracking-tightest">
              <span className="font-display">AUREA</span>
              <span className="text-sm text-accent">®</span>
            </p>
            <p className="mt-5 max-w-sm text-muted">
              An independent creative studio crafting brands, products, and
              campaigns for ambitious companies worldwide.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
              {site.location} · EST. {site.established}
            </p>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Menu</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className="link-underline text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/work"
                  className="link-underline text-sm text-muted transition-colors hover:text-ink"
                >
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Social</p>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {s.label}
                    <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-muted transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-muted transition-colors hover:text-ink">
                  {site.phone}
                </a>
              </li>
              <li className="text-faint">{site.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Designed & built with obsession.
          </p>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => scrollToId("top")}
              aria-label="Back to top"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 hover:border-accent hover:bg-accent"
            >
              <span className="text-sm text-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-bg">
                ↑
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
