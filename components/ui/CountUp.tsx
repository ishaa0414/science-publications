"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** A figure like "40,000+" or "5,000". Any trailing "+" is kept lighter. */
  value: string;
  durationMs?: number;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function CountUp({ value, durationMs = 1400 }: CountUpProps) {
  const hasPlus = value.endsWith("+");
  const target = Number(value.replace(/[^0-9]/g, ""));
  const finalText = target.toLocaleString("en-US");

  // Server render and no-JS show the final figure; the count only runs once
  // the element scrolls into view.
  const [display, setDisplay] = useState(finalText);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    setDisplay("0");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          setDisplay(
            Math.round(target * easeOutCubic(progress)).toLocaleString("en-US"),
          );
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, durationMs]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {display}
        {hasPlus && <span className="font-normal">+</span>}
      </span>
    </span>
  );
}
