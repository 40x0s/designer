import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Explore the full portfolio of Aurea — brand identities, digital products, and campaigns for ambitious companies worldwide.",
};

export default function WorkPage() {
  return (
    <section className="relative min-h-screen pb-28 pt-40 md:pb-40 md:pt-52">
      <div className="container-px mx-auto max-w-[100rem]">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              Portfolio {String(projects.length).padStart(2, "0")}
            </p>
            <h1 className="font-display text-6xl leading-[0.95] tracking-tightest md:text-8xl">
              All <span className="italic text-gold">work.</span>
            </h1>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard
                project={project}
                index={i}
                priority={i < 2}
                imageClassName="aspect-[4/3]"
              />
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-28 text-center">
          <Reveal>
            <p className="mx-auto max-w-xl font-display text-3xl leading-snug tracking-tight md:text-4xl">
              Have a project in mind?{" "}
              <span className="italic text-gold">Let&apos;s make it unforgettable.</span>
            </p>
            <div className="mt-8 flex justify-center">
              <Magnetic strength={0.3}>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-medium text-bg transition-colors hover:bg-ink"
                >
                  Start a Project →
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
