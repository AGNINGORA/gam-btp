"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUp } from "lucide-react";
import { siteConfig, services } from "@/data/site-data";

export default function Footer() {
  return (
    <footer className="text-white" style={{ background: "linear-gradient(180deg, #1B3A6B 0%, #0F2545 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1 — Logo + slogan + socials */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <span className="text-accent font-heading font-bold text-lg">G</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg leading-none block">
                  GAM SARL
                </span>
                <span className="text-xs text-gray-400 leading-none">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: siteConfig.socials.facebook, label: "Fb" },
                { href: siteConfig.socials.linkedin, label: "In" },
                { href: siteConfig.socials.instagram, label: "Ig" },
                { href: siteConfig.socials.youtube, label: "Yt" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white hover:text-accent hover:bg-white/20 transition-colors text-xs font-bold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Nos Activités */}
          <div>
            <h3 className="font-heading font-bold text-base mb-6 text-accent uppercase tracking-wider">
              Nos Activités
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/activites/${s.slug}`}
                    className="text-gray-400 text-sm hover:text-accent transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Liens utiles */}
          <div>
            <h3 className="font-heading font-bold text-base mb-6 text-accent uppercase tracking-wider">
              Liens utiles
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Qui sommes-nous", href: "/qui-sommes-nous" },
                { label: "Nos réalisations", href: "/realisations" },
                { label: "Actualités", href: "/actualites" },
                { label: "Carrières", href: "/carrieres" },
                { label: "Contact", href: "/contact" },
                { label: "Mentions légales", href: "/mentions-legales" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="font-heading font-bold text-base mb-6 text-accent uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">{siteConfig.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-start gap-3 text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  <Phone size={16} className="text-accent mt-0.5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  <Mail size={16} className="text-accent mt-0.5 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-accent mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">Lun – Ven : 8h – 17h</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Yellow separator + copyright */}
      <div className="h-px bg-accent" />
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-gray-500 text-xs text-center sm:text-left">
          © {new Date().getFullYear()} GAM SARL — Tous droits réservés
        </p>
        <div className="flex items-center gap-5">
          <Link href="/mentions-legales" className="text-gray-500 text-xs hover:text-accent transition-colors">
            Mentions légales
          </Link>
          <Link href="/politique-cookies" className="text-gray-500 text-xs hover:text-accent transition-colors">
            Cookies
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent-dark transition-colors"
            aria-label="Retour en haut"
          >
            <ArrowUp size={14} className="text-primary-dark" />
          </button>
        </div>
      </div>
    </footer>
  );
}
