"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/data/site-data";
import SectionTitle from "./SectionTitle";

export default function BentoServices() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Ce que nous faisons"
          title="Nos Services"
          description="Des solutions complètes pour tous vos projets d'infrastructure et de construction."
        />

        {/* Row 1: Construction (2col) + Balisage (1col) — same height */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          {services.slice(0, 2).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={index === 0 ? "lg:col-span-2" : ""}
            >
              <Link
                href={`/activites/${service.slug}`}
                className="group relative block rounded-xl overflow-hidden h-full"
              >
                <div className="relative h-64 md:h-72">
                  <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"} />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block text-accent text-xs font-bold uppercase tracking-widest mb-2">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-white leading-snug mb-1">{service.title}</h3>
                    <p className="text-white/70 text-sm line-clamp-2 max-w-md">{service.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Row 2: Parking + Marquage + Signalisation — 3 equal cols */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {services.slice(2, 5).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index + 2) * 0.1 }}
            >
              <Link
                href={`/activites/${service.slug}`}
                className="group relative block rounded-xl overflow-hidden h-full"
              >
                <div className="relative h-56 md:h-64">
                  <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block text-accent text-xs font-bold uppercase tracking-widest mb-2">{String(index + 3).padStart(2, "0")}</span>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-white leading-snug mb-1">{service.title}</h3>
                    <p className="text-white/70 text-sm line-clamp-2 max-w-md">{service.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Row 3: Aménagement Urbain — full width */}
        <div className="grid grid-cols-1 gap-4">
          {services.slice(5, 6).map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Link
                href={`/activites/${service.slug}`}
                className="group relative block rounded-xl overflow-hidden h-full"
              >
                <div className="relative h-64 md:h-72">
                  <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block text-accent text-xs font-bold uppercase tracking-widest mb-2">06</span>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-white leading-snug mb-1">{service.title}</h3>
                    <p className="text-white/70 text-sm line-clamp-2 max-w-md">{service.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
