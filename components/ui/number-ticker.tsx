"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type NumberTickerProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
};

export function NumberTicker({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  duration = 1400,
}: NumberTickerProps) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const fromRef = useRef(0);
  const displayRef = useRef(0);
  const firstRun = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const from = firstRun.current ? 0 : displayRef.current;
    firstRun.current = false;
    fromRef.current = from;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      displayRef.current = value;
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const delta = value - from;
    // Toggle / follow-up changes: snappier than first scroll-in
    const runDuration =
      from === 0 && value !== 0 ? duration : Math.min(duration, 550);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / runDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + delta * eased;
      displayRef.current = next;
      setDisplay(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      fromRef.current = displayRef.current;
    };
  }, [started, value, duration]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
