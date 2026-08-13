import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  separator?: string;
  speed?: string;
};

export default function Marquee({
  items,
  className,
  separator = "✦",
  speed = "animate-marquee",
}: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-line py-5 select-none",
        className
      )}
      aria-hidden="true"
    >
      <div className={cn("flex w-max shrink-0 items-center whitespace-nowrap", speed)}>
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="px-6 font-display text-2xl tracking-tightest text-ink/80 md:px-10 md:text-4xl">
                  {item}
                </span>
                <span className="text-sm text-accent">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
