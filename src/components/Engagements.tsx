"use client";

import Image from "next/image";
import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { engagements } from "@/data/site-data";

export default function Engagements() {
  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Nos engagements"
          title="Nos valeurs, notre force"
          description="Des principes fondamentaux qui guident chacune de nos actions."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {engagements.map((eng, index) => (
            <ScrollReveal key={eng.title} delay={index * 0.1}>
              <div className="group relative rounded-xl overflow-hidden h-64">
                <Image
                  src={eng.image}
                  alt={eng.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading font-bold text-lg text-white mb-1">
                    {eng.title}
                  </h3>
                  <p className="text-white/70 text-xs leading-relaxed">
                    {eng.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
