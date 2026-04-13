"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { realisations } from "@/data/site-data";

const categories = [
  "Toutes",
  ...Array.from(new Set(realisations.map((r) => r.category))),
];

export default function Realisations() {
  const [activeCategory, setActiveCategory] = useState("Toutes");

  const filtered =
    activeCategory === "Toutes"
      ? realisations
      : realisations.filter((r) => r.category === activeCategory);

  return (
    <>
      <PageHero
        title="Nos Réalisations"
        subtitle="Découvrez une sélection de projets réalisés par GAM SARL à travers le Congo."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Réalisations" },
        ]}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Portfolio"
            title="Nos projets emblématiques"
          />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg"
                    : "bg-light text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-xl overflow-hidden cursor-pointer"
                >
                  <div className="relative h-72">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-accent text-xs font-bold uppercase tracking-wider">
                        {project.category} — {project.year}
                      </span>
                      <h3 className="font-heading font-bold text-xl text-white mt-2 leading-snug">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
