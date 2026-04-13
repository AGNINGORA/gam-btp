"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/site-data";
import SectionTitle from "./SectionTitle";

const detailedActivities = services.map((s) => ({
  ...s,
  details: [
    "Études techniques et de faisabilité",
    "Fourniture et mise en œuvre des matériaux",
    "Suivi et contrôle qualité",
    "Respect des normes et délais",
  ],
}));

export default function ActivitiesTabs() {
  const [active, setActive] = useState(0);
  const current = detailedActivities[active];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Expertise"
          title="Nos domaines d'intervention"
          description="Une expertise pluridisciplinaire au service de vos projets."
        />

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {detailedActivities.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                active === index
                  ? "bg-primary text-white shadow-lg"
                  : "bg-light text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden">
              <Image
                src={current.image}
                alt={current.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-3xl text-dark mb-4">
                {current.title}
              </h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                {current.description}
              </p>
              <ul className="space-y-3 mb-8">
                {current.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-600 text-sm">{d}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/activites/${current.slug}`}
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-md font-semibold text-sm transition-colors group"
              >
                Découvrir cette activité
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
