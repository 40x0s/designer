import { featuredTestimonial, testimonials, type Testimonial } from "@/lib/testimonials";
import { Reveal, WordsReveal } from "@/components/Reveal";
import Marquee from "@/components/Marquee";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-line-strong">
      <span aria-hidden className="font-display text-5xl leading-none text-accent">
        “
      </span>
      <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/90">
        {t.quote}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <span
          aria-hidden
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface-2 font-display text-sm text-accent"
        >
          {initials(t.name)}
        </span>
        <div>
          <p className="text-sm font-medium text-ink">{t.name}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {t.role} · {t.company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute left-[-12%] top-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(143,156,255,0.08),transparent_60%)] blur-3xl" />

      <div className="container-px mx-auto max-w-[100rem]">
        <div className="mb-16 md:mb-24">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              Testimonials
            </p>
            <h2 className="max-w-3xl font-display text-5xl leading-[0.98] tracking-tightest md:text-7xl">
              Trusted by people who <span className="italic text-gold">care.</span>
            </h2>
          </Reveal>
        </div>

        {/* Featured quote */}
        <Reveal>
          <figure className="mx-auto max-w-5xl text-center">
            <span aria-hidden className="font-display text-7xl leading-none text-accent/70 md:text-8xl">
              “
            </span>
            <WordsReveal
              text={featuredTestimonial.quote}
              className="mt-2 block font-display text-3xl leading-[1.2] tracking-tight text-ink md:text-5xl"
              stagger={0.015}
            />
            <figcaption className="mt-10 flex flex-col items-center gap-2">
              <span
                aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-surface-2 font-display text-lg text-accent"
              >
                {initials(featuredTestimonial.name)}
              </span>
              <p className="mt-2 text-sm font-medium text-ink">{featuredTestimonial.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {featuredTestimonial.role} · {featuredTestimonial.company}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        {/* Card grid */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Client marquee */}
      <div className="mt-24">
        <Marquee
          items={[
            "Lumen Skin",
            "Obsidian Pay",
            "Vela Atelier",
            "Forma Gallery",
            "Nova Sounds",
            "Maison Arcane",
          ]}
          className="text-muted/70"
        />
      </div>
    </section>
  );
}
