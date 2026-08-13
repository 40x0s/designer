"use client";

import Image from "next/image";
import Link from "next/link";
import { type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
  imageClassName?: string;
  index?: number;
  priority?: boolean;
};

export default function ProjectCard({
  project,
  className,
  imageClassName,
  index,
  priority = false,
}: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view"
      className={cn("group block", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-line bg-surface",
          imageClassName
        )}
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.07]"
        />
        {/* Tint + gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-0 bg-accent/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-accent/20" />

        {/* Top chips */}
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span className="rounded-full bg-bg/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur-md">
            {project.category}
          </span>
          <span className="rounded-full bg-bg/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur-md">
            {project.year}
          </span>
        </div>

        {/* Hover CTA */}
        <div className="absolute bottom-5 right-5 flex translate-y-4 items-center gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bg">
            View Case
          </span>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-2xl tracking-tightest transition-colors duration-300 group-hover:text-accent md:text-3xl">
              {project.title}
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              {project.client}
            </span>
          </div>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {project.excerpt}
          </p>
        </div>
        {typeof index === "number" && (
          <span className="font-mono text-sm text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
    </Link>
  );
}
