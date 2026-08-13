import Link from "next/link";
import Magnetic from "@/components/Magnetic";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-bg px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6 text-accent">Error 404</p>
        <h1 className="font-display text-7xl leading-none tracking-tightest md:text-[9rem]">
          Lost in the <span className="italic text-gold">negative</span> space.
        </h1>
        <p className="mx-auto mt-8 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist — but plenty of beautiful work does.
        </p>
        <div className="mt-10 flex justify-center">
          <Magnetic strength={0.25}>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              Back to home
              <span aria-hidden>→</span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
