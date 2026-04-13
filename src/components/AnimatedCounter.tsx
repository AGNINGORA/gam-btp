"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { stats } from "@/data/site-data";
import SectionTitle from "./SectionTitle";

function Counter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / end), 16);

    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime));
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(start);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading font-bold text-5xl md:text-6xl text-white mb-2">
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-gray-300 text-sm uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default function AnimatedCounters() {
  return (
    <section
      className="relative py-20 bg-fixed bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-primary/90" />
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="GAM en chiffres"
          title="Des résultats qui parlent"
          light
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <Counter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
