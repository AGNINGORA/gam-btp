import { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounters from "@/components/AnimatedCounter";
import { teamMembers, timeline, engagements } from "@/data/site-data";
import { Award, ShieldCheck, Leaf, Lightbulb, Target, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "Qui sommes-nous",
};

const iconMap: Record<string, React.ElementType> = {
  Award,
  ShieldCheck,
  Leaf,
  Lightbulb,
};

export default function QuiSommesNous() {
  return (
    <>
      <PageHero
        title="Qui sommes-nous"
        subtitle="Découvrez l'histoire, la mission et les valeurs qui font de GAM SARL un acteur majeur du BTP au Congo."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Qui sommes-nous" },
        ]}
      />

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                  alt="GAM SARL mission"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-8">
                  <span className="text-accent font-heading font-bold text-5xl">15+</span>
                  <p className="text-white text-sm mt-1">Années d&apos;expérience</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div>
                <span className="text-accent font-heading font-semibold text-sm uppercase tracking-widest">
                  Notre entreprise
                </span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-dark mt-3 mb-6 leading-tight">
                  Bâtir l&apos;avenir avec excellence et engagement
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  Fondée en 2009, GAM SARL s&apos;est imposée comme un acteur incontournable du
                  secteur BTP en République Démocratique du Congo. Notre expertise couvre la construction,
                  la signalisation routière, le marquage, l&apos;aménagement urbain et la gestion
                  de parking.
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 bg-light rounded-xl">
                    <Target className="text-accent shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-heading font-bold text-dark mb-1">Notre Mission</h3>
                      <p className="text-gray-500 text-sm">
                        Construire des infrastructures durables qui contribuent au développement du Congo.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-light rounded-xl">
                    <Eye className="text-accent shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-heading font-bold text-dark mb-1">Notre Vision</h3>
                      <p className="text-gray-500 text-sm">
                        Devenir le leader du BTP en Afrique Centrale grâce à l&apos;innovation et la qualité.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="histoire" className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Notre parcours"
            title="Notre Histoire"
            description="Retour sur les grandes étapes qui ont façonné GAM SARL."
          />
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <ScrollReveal
                  key={item.year}
                  delay={index * 0.1}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`md:flex items-center gap-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`md:w-1/2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      <div className="bg-white p-6 rounded-xl shadow-sm">
                        <span className="text-accent font-heading font-bold text-2xl">
                          {item.year}
                        </span>
                        <h3 className="font-heading font-bold text-xl text-dark mt-2 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-500 text-sm">{item.description}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center">
                      <div className="w-4 h-4 bg-accent rounded-full border-4 border-white shadow" />
                    </div>
                    <div className="md:w-1/2" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <AnimatedCounters />

      {/* Team */}
      <section id="equipe" className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="L'équipe"
            title="Notre Équipe Dirigeante"
            description="Des professionnels expérimentés au service de vos projets."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <ScrollReveal key={member.name} delay={index * 0.1}>
                <div className="group text-center">
                  <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden mb-5 ring-4 ring-transparent group-hover:ring-accent transition-all">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-dark">
                    {member.name}
                  </h3>
                  <p className="text-accent text-sm font-medium">{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="valeurs" className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Ce qui nous définit"
            title="Nos Valeurs"
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {engagements.map((eng, index) => {
              const Icon = iconMap[eng.icon] || Award;
              return (
                <ScrollReveal key={eng.title} delay={index * 0.1}>
                  <div className="text-center p-6 rounded-xl bg-white/5 backdrop-blur hover:bg-white/10 transition-colors">
                    <div className="w-16 h-16 bg-accent/20 text-accent rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <Icon size={28} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white mb-3">
                      {eng.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {eng.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
