import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";

const LAYOUT = [
  { image: "aspect-[4/5] lg:aspect-[16/12]", span: "lg:col-span-7", offset: "" },
  { image: "aspect-[4/5] lg:aspect-[4/4.6]", span: "lg:col-span-5", offset: "lg:mt-24" },
  { image: "aspect-[4/5] lg:aspect-[4/4.6]", span: "lg:col-span-5", offset: "lg:-mt-10" },
  { image: "aspect-[4/5] lg:aspect-[16/12]", span: "lg:col-span-7", offset: "lg:mt-16" },
  { image: "aspect-[4/3] lg:aspect-[16/10]", span: "lg:col-span-6", offset: "" },
  { image: "aspect-[4/3] lg:aspect-[16/10]", span: "lg:col-span-6", offset: "lg:mt-20" },
];

export default function FeaturedProjects() {
  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="container-px mx-auto max-w-[100rem]">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              Selected Work
            </p>
            <h2 className="max-w-2xl font-display text-5xl leading-[0.98] tracking-tightest md:text-7xl">
              Work that <span className="italic text-gold">speaks</span> for itself.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic strength={0.3}>
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 rounded-full border border-line-strong px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-bg"
              >
                All Projects
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-0">
          {projects.map((project, i) => {
            const layout = LAYOUT[i % LAYOUT.length];
            return (
              <div
                key={project.slug}
                className={`${layout.span} ${layout.offset} lg:pb-24`}
              >
                <Reveal delay={(i % 2) * 0.08}>
                  <ProjectCard
                    project={project}
                    index={i}
                    priority={i === 0}
                    imageClassName={layout.image}
                  />
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
