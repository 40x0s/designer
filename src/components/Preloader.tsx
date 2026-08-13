"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1700;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Ease out for a luxurious decelerating count.
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLoading(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl tracking-tightest md:text-7xl"
          >
            AUREA<span className="align-super text-xl text-accent md:text-2xl">®</span>
          </motion.p>

          <div className="mt-8 h-px w-56 overflow-hidden bg-line-strong md:w-72">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <div className="mt-4 flex w-56 items-center justify-between font-mono text-[10px] uppercase tracking-mega text-muted md:w-72">
            <span>Creative Studio</span>
            <span className="tabular-nums text-ink">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
