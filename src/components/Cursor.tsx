"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "hover" | "view";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 45, mass: 0.35 });
  const dotY = useSpring(y, { stiffness: 900, damping: 45, mass: 0.35 });
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.7 });
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.7 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);

      const target = e.target as Element | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      const interactive = target.closest(
        "a, button, [role='button'], label, [data-cursor]"
      );

      if (viewEl) setVariant("view");
      else if (interactive) setVariant("hover");
      else setVariant("default");
    };

    const leave = () => setHidden(true);
    const enter = () => setHidden(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: variant === "view" ? 88 : variant === "hover" ? 52 : 34,
          height: variant === "view" ? 88 : variant === "hover" ? 52 : 34,
          backgroundColor:
            variant === "view"
              ? "rgba(230,184,120,0.95)"
              : variant === "hover"
                ? "rgba(230,184,120,0.12)"
                : "rgba(230,184,120,0)",
          borderColor:
            variant === "view"
              ? "rgba(230,184,120,0)"
              : "rgba(230,184,120,0.55)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <motion.span
          className="select-none font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bg"
          animate={{ opacity: variant === "view" ? 1 : 0, scale: variant === "view" ? 1 : 0.6 }}
          transition={{ duration: 0.25 }}
        >
          View
        </motion.span>
      </motion.div>

      {/* Dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden ? 0 : 1, scale: variant === "hover" ? 0.4 : 1 }}
      />
    </>
  );
}
