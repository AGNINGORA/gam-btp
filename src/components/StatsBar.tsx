"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { stats } from "@/data/site-data";

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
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
    <div ref={ref} className="text-center px-4 py-2">
      <div className="font-heading font-bold text-4xl md:text-5xl text-white leading-none">
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-white/60 text-xs md:text-sm mt-2 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10">
          {stats.map((stat, i) => (
            <Counter key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
