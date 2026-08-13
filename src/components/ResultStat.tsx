"use client";

import CountUp from "@/components/CountUp";

type ResultStatProps = {
  value: string;
  label: string;
};

/**
 * Renders a case-study result metric. Numeric values (optionally prefixed with
 * +/− and suffixed with a unit) animate with a count-up; non-numeric values
 * (e.g. "2.6s→0.9s") render as plain text.
 */
export default function ResultStat({ value, label }: ResultStatProps) {
  const match = value.match(/^([+\u2212-]?)(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return (
      <div>
        <p className="font-display text-5xl text-ink md:text-6xl">{value}</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {label}
        </p>
      </div>
    );
  }

  const [, prefix, num, suffix] = match;

  return (
    <div>
      <CountUp
        to={parseFloat(num)}
        prefix={prefix}
        suffix={suffix}
        decimals={num.includes(".") ? num.split(".")[1].length : 0}
        className="font-display text-5xl text-ink md:text-6xl"
      />
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {label}
      </p>
    </div>
  );
}
