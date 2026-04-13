"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { beforeAfter, featuredProjects } from "@/data/site-data";
import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Résultats concrets"
          title="Nos Réalisations"
          description="Découvrez la transformation de nos projets, de la conception à la livraison."
        />

        {/* Before / After slider */}
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto mb-16 rounded-2xl overflow-hidden select-none">
            <div className="relative h-72 md:h-96 lg:h-[450px]">
              {/* After image (full) */}
              <Image
                src={beforeAfter.after}
                alt="Après travaux"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 900px"
              />
              {/* Before image (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={beforeAfter.before}
                  alt="Avant travaux"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 900px"
                />
              </div>

              {/* Slider handle */}
              <div
                className="absolute top-0 bottom-0 z-10"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="relative h-full w-1 bg-accent -translate-x-1/2">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 8H12M4 8L6 6M4 8L6 10M12 8L10 6M12 8L10 10" stroke="#1B3A6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-primary-dark/80 text-white text-xs font-bold px-3 py-1 rounded-full">
                AVANT
              </div>
              <div className="absolute top-4 right-4 bg-accent/90 text-primary-dark text-xs font-bold px-3 py-1 rounded-full">
                APRÈS
              </div>

              {/* Range input overlay */}
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-grab active:cursor-grabbing z-20"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Featured project cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <div className="group relative rounded-xl overflow-hidden cursor-pointer">
                <div className="relative h-56">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="text-accent text-xs font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-white mt-1 leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/realisations"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-md font-semibold text-sm transition-colors group"
          >
            Voir toutes nos réalisations
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
