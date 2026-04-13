"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";

const activities = [
  {
    num: "01",
    title: "Construction & Génie Civil",
    slug: "construction",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=500&fit=crop",
    text: "GAM SARL réalise vos projets de construction de A à Z : bâtiments résidentiels et commerciaux, ouvrages d\u2019art (ponts, dalots), fondations et gros œuvre, ainsi que les travaux de Voirie et Réseaux Divers (VRD). Notre expertise couvre l\u2019ensemble du génie civil pour des ouvrages durables et conformes aux normes.",
  },
  {
    num: "02",
    title: "Balisage de Chantier",
    slug: "balisage-chantier",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&fit=crop",
    text: "Nous assurons la sécurité de vos chantiers grâce à un balisage professionnel et conforme : signalisation temporaire, cônes et barrières de sécurité, panneaux de déviation, et plans de balisage réglementaires. La protection des intervenants et des usagers est notre priorité.",
  },
  {
    num: "03",
    title: "Gestion de Parking",
    slug: "gestion-parking",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&h=500&fit=crop",
    text: "De la conception à l\u2019aménagement complet, GAM SARL transforme vos espaces de stationnement : marquage au sol (places, flèches, zones), installation de barrières et bornes, signalétique directionnelle et gestion optimisée des flux de véhicules.",
  },
  {
    num: "04",
    title: "Marquage Routier",
    slug: "marquage-routier",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&h=500&fit=crop",
    text: "Spécialistes du marquage routier, nous réalisons la peinture de lignes continues et discontinues, passages piétons, marquage de carrefours et ronds-points, ainsi que le marquage thermoplastique longue durée. Des routes lisibles et sécurisées pour tous les usagers.",
  },
  {
    num: "05",
    title: "Signalisation Routière",
    slug: "signalisation",
    image: "/images/signalisation.jpg",
    text: "GAM SARL installe et entretient l\u2019ensemble de la signalisation routière : panneaux de direction, de danger et d\u2019obligation, feux de signalisation, signalisation lumineuse et mobilier urbain de signalisation pour des routes conformes et sûres.",
  },
  {
    num: "06",
    title: "Aménagement Urbain",
    slug: "amenagement-urbain",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=500&fit=crop",
    text: "GAM SARL aménage vos espaces urbains : trottoirs et voies piétonnes, éclairage public, mobilier urbain, espaces verts et paysagement. Nous créons des environnements fonctionnels et esthétiques pour améliorer le cadre de vie des citadins.",
  },
];

export default function AccordionActivities() {
  const [active, setActive] = useState(0);

  function handleClick(index: number) {
    setActive(index);
  }

  return (
    <section className="py-20" style={{ background: "#F7F8FA" }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Expertise"
          title="Nos domaines d'intervention"
          description="Une expertise pluridisciplinaire au service de vos projets."
        />

        <div style={{ display: "flex", flexDirection: "row", gap: 32, alignItems: "flex-start" }}>
          {/* LEFT — List 40% */}
          <div style={{ width: "40%", flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, position: "relative", zIndex: 10 }}>
            {activities.map((item, index) => (
              <button
                type="button"
                key={item.slug}
                onClick={() => handleClick(index)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px",
                  borderRadius: 12,
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left" as const,
                  width: "100%",
                  background: active === index ? "#FFFFFF" : "transparent",
                  boxShadow: active === index ? "0 4px 20px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.2s ease",
                }}
              >
                <div
                  style={{
                    width: 4,
                    minHeight: 40,
                    borderRadius: 4,
                    flexShrink: 0,
                    background: active === index ? "#E8B800" : "#E5E7EB",
                    transition: "background 0.2s",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-barlow-condensed), sans-serif",
                    fontWeight: 700,
                    fontSize: 24,
                    flexShrink: 0,
                    color: active === index ? "#E8B800" : "#D1D5DB",
                    transition: "color 0.2s",
                  }}
                >
                  {item.num}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-barlow-condensed), sans-serif",
                    fontWeight: 700,
                    fontSize: 17,
                    color: active === index ? "#1B3A6B" : "#6B7280",
                    transition: "color 0.2s",
                  }}
                >
                  {item.title}
                </span>
              </button>
            ))}
          </div>

          {/* RIGHT — Content 60% */}
          <div style={{ width: "60%", position: "relative", zIndex: 1 }}>
            <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
              <div style={{ position: "relative", height: 320, width: "100%" }}>
                <Image
                  key={activities[active].slug}
                  src={activities[active].image}
                  alt={activities[active].title}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="60vw"
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,37,69,0.7), transparent)" }} />
                <div style={{ position: "absolute", bottom: 20, left: 24 }}>
                  <span style={{ color: "#E8B800", fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {activities[active].num} / {String(activities.length).padStart(2, "0")}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-barlow-condensed), sans-serif", fontWeight: 700, fontSize: 24, color: "#fff", marginTop: 4 }}>
                    {activities[active].title}
                  </h3>
                </div>
              </div>

              <div style={{ padding: "24px 32px 32px" }}>
                <p style={{ color: "#6B7280", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                  {activities[active].text}
                </p>
                <Link
                  href={`/activites/${activities[active].slug}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "#E8B800",
                    color: "#0F2545",
                    padding: "12px 24px",
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: "none",
                  }}
                >
                  Découvrir cette activité
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
