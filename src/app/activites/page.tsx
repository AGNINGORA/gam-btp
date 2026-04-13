import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ScrollReveal from "@/components/ScrollReveal";
import { services } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Nos Activités",
};

export default function Activites() {
  return (
    <>
      <PageHero
        title="Nos Activités"
        subtitle="Des solutions complètes pour tous vos projets d'infrastructure, de construction et de signalisation."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Nos Activités" },
        ]}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Expertise"
            title="Nos domaines d'intervention"
            description="GAM SARL intervient dans six domaines clés du BTP et de l'aménagement."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.08}>
                <Link
                  href={`/activites/${service.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-dark group-hover:text-primary transition-colors mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                      Découvrir
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
