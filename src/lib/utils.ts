export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Smooth-scrolls to an element by id, preferring Lenis when it is active.
 */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = (
    window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }
  ).__lenis;

  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
