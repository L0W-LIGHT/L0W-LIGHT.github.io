import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export interface RevealProps {
  children: ReactNode;
  /** extra class added alongside fade-up */
  className?: string;
  delay?: number;
}

/**
 * Wraps content and reveals it (fade + small slide) the first time it
 * scrolls into view. Falls back to fully visible when prefers-reduced-motion
 * is set (handled in CSS).
 */
export function Reveal({ children, className = "fade-up", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add("is-visible");
              observer?.disconnect();
            }
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(el);
    } else {
      el.classList.add("is-visible");
    }
    return () => observer?.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}