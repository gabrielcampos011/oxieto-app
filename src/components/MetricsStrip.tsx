"use client";

import { useState, useEffect, useRef } from "react";

interface MetricDef {
  numericValue: number | null;
  suffix: string;
  display: string;
  label: string;
}

const metrics: MetricDef[] = [
  { numericValue: 336, suffix: "m³", display: "336m³", label: "Capacidade Diária" },
  { numericValue: null, suffix: "", display: "24/7", label: "Atendimento" },
  { numericValue: 3, suffix: "", display: "3", label: "Estados Atendidos" },
  { numericValue: 100, suffix: "%", display: "100%", label: "Rastreável" },
];

function useCounter(target: number, duration: number, started: boolean): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started || target === 0) return;
    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, started]);

  return count;
}

interface CounterItemProps {
  metric: MetricDef;
  started: boolean;
  dividerRight: boolean;
  dividerBottom: boolean;
}

function CounterItem({ metric, started, dividerRight, dividerBottom }: CounterItemProps) {
  const count = useCounter(
    metric.numericValue ?? 0,
    1500,
    started && metric.numericValue !== null
  );

  const display =
    metric.numericValue !== null
      ? `${count}${metric.suffix}`
      : metric.display;

  return (
    <div
      className={`group cursor-default flex flex-col items-center justify-center text-center py-7 px-6 ${
        dividerBottom ? "border-b border-brand-700/60 md:border-b-0" : ""
      } ${dividerRight ? "border-r border-brand-700/60" : ""} md:border-r-0 ${
        dividerRight ? "md:border-r md:border-brand-700/60" : ""
      }`}
    >
      <span className="text-brand-400 group-hover:text-brand-300 font-bold text-4xl md:text-5xl tracking-tight leading-none transition-colors duration-300 tabular-nums">
        {display}
      </span>
      <span className="text-white/50 text-[0.6rem] font-semibold uppercase tracking-[0.18em] mt-2.5 group-hover:text-white/70 transition-colors duration-300">
        {metric.label}
      </span>
    </div>
  );
}

export default function MetricsStrip() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="bg-brand-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {metrics.map((m, i) => (
            <CounterItem
              key={m.label}
              metric={m}
              started={hasAnimated}
              dividerRight={i < metrics.length - 1}
              dividerBottom={i < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
