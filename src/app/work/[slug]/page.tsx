import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getAdjacentProjects, projects } from "@/lib/projects";
import { Reveal, MaskReveal } from "@/components/Reveal";
import ResultStat from "@/components/ResultStat";
import Magnetic from "@/components/Magnetic";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${project.category}`,
    description: project.excerpt,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.excerpt,
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow mb-6 flex items-center gap-2">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="relative">
      {/* ============ HERO ============ */}
      <header className="container-px mx-auto max-w-[100rem] pb-16 pt-40 md:pt-48">
        <Reveal>
          <Link
            href="/work"
            className="link-underline mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            ← All projects
          </Link>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {project.category}
            </span>
            <span className="rounded-full border border-line px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {project.year}
            </span>
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-8 font-display text-6xl leading-[0.92] tracking-tightest md:text-8xl lg:text-[9rem]">
            {project.title}
          </h1>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <Reveal delay={0.1} className="md:col-span-7">
            <p className="max-w-2xl font-display text-2xl leading-snug tracking-tight text-muted md:text-3xl">
              {project.summary}
            </p>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-5">
            <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6">
              {[
                { label: "Client", value: project.client },
                { label: "Service", value: project.service },
                { label: "Year", value: project.year },
                { label: "Location", value: project.location },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="eyebrow mb-2">{item.label}</dt>
                  <dd className="text-sm text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {/* Cover image */}
      <div className="container-px mx-auto max-w-[100rem]">
        <MaskReveal>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line md:aspect-[21/9]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </MaskReveal>
      </div>

      {/* ============ OVERVIEW ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-20 md:py-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <Eyebrow>Overview</Eyebrow>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-9">
            <p className="max-w-3xl text-xl leading-relaxed text-ink/90 md:text-2xl">
              {project.overview}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ PROBLEM / SOLUTION ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-8 md:py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-8 md:p-10">
              <span className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong font-mono text-sm text-muted">
                ×
              </span>
              <h2 className="font-display text-3xl tracking-tightest md:text-4xl">The problem</h2>
              <p className="mt-5 leading-relaxed text-muted">{project.problem}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-accent/25 bg-surface p-8 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
              <span className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-mono text-sm text-bg">
                ✓
              </span>
              <h2 className="font-display text-3xl tracking-tightest md:text-4xl">The solution</h2>
              <p className="mt-5 leading-relaxed text-muted">{project.solution}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-20 md:py-32">
        <Reveal>
          <Eyebrow>Process</Eyebrow>
          <h2 className="font-display text-4xl tracking-tightest md:text-5xl">
            How we got there.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {project.process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-line-strong">
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-tightest transition-colors duration-300 group-hover:text-accent">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ TOOLS ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-4 md:py-8">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="eyebrow mb-2">Toolkit</p>
              <p className="text-sm text-muted">The tools behind the work</p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-line-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ============ FINAL DESIGN ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-20 md:py-32">
        <Reveal>
          <Eyebrow>Final design</Eyebrow>
          <h2 className="font-display text-4xl tracking-tightest md:text-5xl">
            The result, in <span className="italic text-gold">full.</span>
          </h2>
        </Reveal>

        {project.gallery.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            {project.gallery.map((img, i) => (
              <Reveal key={img.src} delay={i * 0.1} className="md:col-span-7">
                <figure>
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            ))}

            <Reveal delay={0.15} className="md:col-span-5">
              <figure>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line md:aspect-[4/5]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Key visual — {project.title}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <figure>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Key visual — {project.title}
                </figcaption>
              </figure>
            </Reveal>

            {/* Brand specimen board */}
            <Reveal delay={0.1} className="md:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-8">
                <div>
                  <p className="eyebrow mb-2">Design system</p>
                  <p className="text-sm text-muted">Type & color specimen</p>
                </div>

                <div className="my-10">
                  <p className="font-display text-[7rem] leading-none tracking-tightest">
                    A<span className="italic text-gold">a</span>
                  </p>
                  <p className="mt-4 font-display text-3xl tracking-tightest">
                    {project.title}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-full border border-line" style={{ backgroundColor: "#070709" }} />
                    <span className="h-9 w-9 rounded-full" style={{ backgroundColor: project.accent }} />
                    <span className="h-9 w-9 rounded-full" style={{ backgroundColor: "#f2efe8" }} />
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {project.accent.toUpperCase()} · Ink · Onyx
                    </span>
                  </div>
                  <div className="border-t border-line pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                      Fraunces · Space Grotesk · JetBrains Mono
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </section>

      {/* ============ RESULTS ============ */}
      <section className="container-px mx-auto max-w-[100rem] py-12 md:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface p-8 md:p-14">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#8f9cff]/10 blur-3xl" />

            <Eyebrow>Results</Eyebrow>
            <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
              {project.results.map((r, i) => (
                <Reveal key={r.label} delay={i * 0.08}>
                  <ResultStat value={r.value} label={r.label} />
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ NEXT PROJECT ============ */}
      <nav className="container-px mx-auto max-w-[100rem] border-t border-line py-16 md:py-24">
        <Reveal>
          <p className="eyebrow mb-10 text-center">Keep exploring</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {prev && (
            <Reveal>
              <Link href={`/work/${prev.slug}`} data-cursor="view" className="group block">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={prev.cover.src}
                    alt={prev.cover.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-bg/40 transition-colors duration-500 group-hover:bg-bg/20" />
                  <div className="absolute left-6 top-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80">
                    ← Previous
                  </div>
                </div>
                <h3 className="mt-4 font-display text-3xl tracking-tightest transition-colors duration-300 group-hover:text-accent">
                  {prev.title}
                </h3>
              </Link>
            </Reveal>
          )}
          {next && (
            <Reveal delay={0.08}>
              <Link href={`/work/${next.slug}`} data-cursor="view" className="group block text-right">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={next.cover.src}
                    alt={next.cover.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-bg/40 transition-colors duration-500 group-hover:bg-bg/20" />
                  <div className="absolute right-6 top-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80">
                    Next →
                  </div>
                </div>
                <h3 className="mt-4 font-display text-3xl tracking-tightest transition-colors duration-300 group-hover:text-accent">
                  {next.title}
                </h3>
              </Link>
            </Reveal>
          )}
        </div>

        <div className="mt-16 flex justify-center">
          <Magnetic strength={0.3}>
            <Link
              href="/work"
              className="inline-flex items-center gap-3 rounded-full border border-line-strong px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-bg"
            >
              View all work
            </Link>
          </Magnetic>
        </div>
      </nav>
    </article>
  );
}
