import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function RecruitmentCTA() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden">
            {/* Left — number highlight */}
            <div className="relative h-64 md:h-auto">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=500&fit=crop"
                alt="Équipe GAM SARL"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-primary/80 flex items-center justify-center">
                <div className="text-center">
                  <span className="font-heading font-bold text-6xl md:text-7xl text-accent">50+</span>
                  <p className="text-white/80 text-sm mt-2 uppercase tracking-widest">Collaborateurs</p>
                </div>
              </div>
            </div>
            {/* Right — text + CTA */}
            <div className="bg-primary-dark p-8 md:p-12 flex flex-col justify-center">
              <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs mb-3">
                Rejoignez-nous
              </span>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4 leading-tight">
                Rejoignez GAM SARL
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Nous recherchons des talents passionnés par le BTP pour construire
                ensemble les infrastructures du Congo de demain.
              </p>
              <Link
                href="/carrieres"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary-dark px-6 py-3 rounded-md font-bold text-sm transition-colors self-start group"
              >
                Voir les offres d&apos;emploi
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
