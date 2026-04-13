import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import { services } from "@/data/site-data";

const activityDetails: Record<string, { intro: string; features: string[]; process: string[] }> = {
  "construction": {
    intro: "GAM SARL réalise des projets de construction et de génie civil d'envergure : bâtiments, ponts, routes, ouvrages d'art et infrastructures publiques. Notre expertise technique et notre rigueur nous permettent de livrer des ouvrages durables et conformes aux normes internationales.",
    features: [
      "Construction de bâtiments résidentiels et commerciaux",
      "Ouvrages d'art : ponts, viaducs, dalots",
      "Terrassement et VRD",
      "Fondations profondes et spéciales",
      "Réhabilitation et rénovation de bâtiments",
      "Génie civil industriel",
    ],
    process: ["Études et conception", "Préparation du chantier", "Réalisation des travaux", "Contrôle qualité", "Livraison et réception"],
  },
  "balisage-chantier": {
    intro: "La sécurité sur chantier est une priorité. GAM SARL met en place des dispositifs de balisage complets pour protéger les travailleurs et les usagers de la route pendant les travaux.",
    features: [
      "Signalisation temporaire de chantier",
      "Installation de barrières et cônes",
      "Balisage lumineux et réfléchissant",
      "Plans de déviation et de circulation",
      "Sécurisation des zones de travaux",
      "Maintenance du balisage pendant toute la durée du chantier",
    ],
    process: ["Analyse des risques", "Conception du plan de balisage", "Installation", "Surveillance continue", "Démontage et remise en état"],
  },
  "gestion-parking": {
    intro: "De la conception à la gestion quotidienne, GAM SARL propose des solutions complètes pour les parkings publics et privés, alliant fonctionnalité, sécurité et esthétique.",
    features: [
      "Conception et construction de parkings",
      "Marquage au sol et signalisation",
      "Systèmes de contrôle d'accès",
      "Éclairage et sécurité",
      "Gestion et exploitation",
      "Maintenance préventive et curative",
    ],
    process: ["Étude de faisabilité", "Conception architecturale", "Construction", "Installation des équipements", "Mise en exploitation"],
  },
  "marquage-routier": {
    intro: "GAM SARL est spécialisée dans l'application de marquages au sol durables et visibles, essentiels pour la sécurité routière et la fluidité du trafic.",
    features: [
      "Marquage thermoplastique",
      "Peinture routière haute performance",
      "Marquage de passages piétons",
      "Lignes de rive et axes médians",
      "Marquage de parkings et zones de stationnement",
      "Produits rétroréfléchissants",
    ],
    process: ["Diagnostic de l'existant", "Préparation des surfaces", "Application du marquage", "Contrôle de conformité", "Garantie et maintenance"],
  },
  "signalisation": {
    intro: "Nous assurons la fourniture, l'installation et la maintenance de l'ensemble des équipements de signalisation routière verticale et horizontale.",
    features: [
      "Panneaux de signalisation verticale",
      "Feux tricolores et de signalisation",
      "Mobilier urbain de signalisation",
      "Glissières de sécurité",
      "Portiques et potences",
      "Signalisation directionnelle",
    ],
    process: ["Audit de signalisation", "Études et plans", "Fabrication/Fourniture", "Installation", "Maintenance périodique"],
  },
  "amenagement-urbain": {
    intro: "GAM SARL conçoit et réalise des espaces publics fonctionnels et esthétiques, contribuant à l'amélioration du cadre de vie urbain au Congo.",
    features: [
      "Aménagement de places publiques",
      "Création d'espaces verts",
      "Mobilier urbain",
      "Éclairage public",
      "Trottoirs et voies piétonnes",
      "Aires de jeux et espaces de loisirs",
    ],
    process: ["Diagnostic urbain", "Conception paysagère", "Travaux d'aménagement", "Plantation et finitions", "Entretien initial"],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return { title: service?.title || "Activité" };
}

export default async function ActivityPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  const details = activityDetails[slug];
  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.description}
        image={(service as typeof service & { heroImage?: string }).heroImage || service.image}
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Nos Activités", href: "/activites" },
          { label: service.title },
        ]}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <p className="text-gray-600 leading-relaxed text-lg mb-10">
                  {details?.intro}
                </p>
              </ScrollReveal>

              {details?.features && (
                <ScrollReveal delay={0.1}>
                  <h2 className="font-heading font-bold text-2xl text-dark mb-6">
                    Nos prestations
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4 mb-12">
                    {details.features.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-4 bg-light rounded-lg"
                      >
                        <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              )}

              {details?.process && (
                <ScrollReveal delay={0.2}>
                  <h2 className="font-heading font-bold text-2xl text-dark mb-6">
                    Notre processus
                  </h2>
                  <div className="flex flex-col gap-4">
                    {details.process.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg hover:border-accent transition-colors"
                      >
                        <span className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-heading font-bold text-sm shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-dark font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal delay={0.3}>
                <div className="mt-12 p-8 bg-primary rounded-2xl text-center">
                  <h3 className="font-heading font-bold text-2xl text-white mb-4">
                    Un projet en {service.title.toLowerCase()} ?
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Contactez-nous pour un devis gratuit et personnalisé.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-md font-semibold transition-colors"
                  >
                    Demander un devis
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <aside>
              <div className="sticky top-24">
                <div className="bg-light rounded-xl p-6 mb-8">
                  <h3 className="font-heading font-bold text-lg text-dark mb-4">
                    Autres activités
                  </h3>
                  <ul className="space-y-3">
                    {otherServices.map((s) => (
                      <li key={s.id}>
                        <Link
                          href={`/activites/${s.slug}`}
                          className="flex items-center gap-3 text-gray-600 hover:text-accent transition-colors text-sm group"
                        >
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <Image
                              src={s.image}
                              alt={s.title}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <span className="group-hover:translate-x-1 transition-transform">
                            {s.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-accent rounded-xl p-6 text-white text-center">
                  <h3 className="font-heading font-bold text-lg mb-2">
                    Besoin d&apos;un expert ?
                  </h3>
                  <p className="text-sm text-white/80 mb-4">
                    Notre équipe est à votre disposition.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block bg-white text-accent font-semibold px-6 py-2.5 rounded-md hover:bg-gray-100 transition-colors text-sm"
                  >
                    Contactez-nous
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
