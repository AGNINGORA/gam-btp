import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import { services } from "@/data/site-data";

const activityDetails: Record<string, { intro: string; features: string[]; process: string[] }> = {
  "marquage-routier": {
    intro: "GAM SARL est spécialisée dans l'application de marquages au sol durables et visibles, essentiels pour la sécurité routière et la fluidité du trafic. Nous intervenons pour les clients privés et publics sur tout le territoire de la RDC.",
    features: [
      "Marquage thermoplastique longue durée",
      "Peinture routière haute performance",
      "Marquage de passages piétons",
      "Lignes de rive et axes médians",
      "Marquage de parkings et zones de stationnement",
      "Produits rétroréfléchissants",
    ],
    process: ["Diagnostic de l'existant", "Préparation des surfaces", "Application du marquage", "Contrôle de conformité", "Garantie et maintenance"],
  },
  "signalisation": {
    intro: "Nous assurons la fourniture, l'installation et la maintenance de l'ensemble des équipements de signalisation routière verticale et horizontale pour sécuriser les routes de la RDC.",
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
  "gestion-parkings": {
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
  "voiries": {
    intro: "GAM SARL prend en charge la construction et la réhabilitation de routes, l'aménagement de carrefours et les ouvrages de voirie. Des infrastructures routières durables pour le développement de la RDC.",
    features: [
      "Construction de routes neuves",
      "Réhabilitation de chaussées",
      "Aménagement de carrefours et ronds-points",
      "Terrassement et VRD",
      "Ouvrages d'art : ponts, dalots",
      "Assainissement et drainage routier",
    ],
    process: ["Études techniques", "Terrassement et préparation", "Réalisation des travaux", "Contrôle qualité", "Livraison et réception"],
  },
  "energie": {
    intro: "GAM SARL intervient dans l'éclairage public, les installations électriques et le déploiement de fibre optique. Nous accompagnons les collectivités et entreprises dans la modernisation de leurs infrastructures énergétiques.",
    features: [
      "Éclairage public LED et solaire",
      "Installations électriques BT/MT",
      "Déploiement de fibre optique",
      "Réseaux d'énergie renouvelable",
      "Maintenance des équipements électriques",
      "Études et dimensionnement énergétique",
    ],
    process: ["Étude de faisabilité", "Conception et dimensionnement", "Installation", "Mise en service", "Maintenance et suivi"],
  },
  "numerique": {
    intro: "GAM SARL développe des solutions digitales pour les infrastructures : systèmes intelligents de gestion du trafic, supervision connectée et outils numériques de planification.",
    features: [
      "Systèmes intelligents de gestion du trafic",
      "Supervision et monitoring connecté",
      "Outils numériques de planification de projets",
      "Solutions de suivi de chantier en temps réel",
      "Intégration IoT pour infrastructures",
      "Applications métier sur mesure",
    ],
    process: ["Analyse des besoins", "Conception de la solution", "Développement et intégration", "Tests et validation", "Déploiement et formation"],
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
