"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, useTransform, motion } from "framer-motion";

type CountUpProps = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export default function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useMotionValue(0);
  const spring = useSpring(value, { stiffness: 55, damping: 22, mass: 0.8 });

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  const text = useTransform(spring, (v) => {
    const n = v.toFixed(decimals);
    return `${prefix}${n}${suffix}`;
  });

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
