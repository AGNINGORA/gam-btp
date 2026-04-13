"use client";

import { useState } from "react";
import { MapPin, Briefcase, Clock, ChevronDown, Send, Users, Heart, TrendingUp, GraduationCap } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ScrollReveal from "@/components/ScrollReveal";
import { jobOffers } from "@/data/site-data";

const hrValues = [
  {
    icon: Users,
    title: "Esprit d'équipe",
    description: "Une culture collaborative où chaque talent compte et contribue au succès collectif.",
  },
  {
    icon: TrendingUp,
    title: "Évolution de carrière",
    description: "Des parcours de progression clairs et des opportunités de mobilité interne.",
  },
  {
    icon: GraduationCap,
    title: "Formation continue",
    description: "Des programmes de formation pour développer vos compétences techniques et managériales.",
  },
  {
    icon: Heart,
    title: "Bien-être au travail",
    description: "Un environnement de travail sain, sécurisé et respectueux de chacun.",
  },
];

export default function Carrieres() {
  const [openJob, setOpenJob] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 4000);
    setFormData({ name: "", email: "", phone: "", position: "", message: "" });
  };

  return (
    <>
      <PageHero
        title="Carrières"
        subtitle="Rejoignez une entreprise dynamique et contribuez au développement des infrastructures du Congo."
        image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Carrières" },
        ]}
      />

      {/* HR Policy */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Politique RH"
            title="Pourquoi rejoindre GAM SARL ?"
            description="Nous investissons dans nos collaborateurs car ils sont notre plus grande richesse."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {hrValues.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="text-center group p-6 rounded-xl bg-light hover:bg-primary hover:text-white transition-all duration-300">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-white/20 group-hover:text-white transition-colors">
                    <item.icon size={28} />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job Offers */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Opportunités"
            title="Offres d'emploi"
            description="Découvrez nos postes ouverts et trouvez celui qui correspond à votre profil."
          />

          <div className="max-w-3xl mx-auto space-y-4">
            {jobOffers.map((job) => (
              <ScrollReveal key={job.id}>
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                  <button
                    onClick={() => setOpenJob(openJob === job.id ? null : job.id)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div>
                      <h3 className="font-heading font-bold text-lg text-dark">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <MapPin size={14} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <Briefcase size={14} /> {job.department}
                        </span>
                        <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                          <Clock size={14} /> {job.type}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform shrink-0 ${
                        openJob === job.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openJob === job.id && (
                    <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {job.description}
                      </p>
                      <button
                        onClick={() => {
                          setShowForm(true);
                          setFormData({ ...formData, position: job.title });
                        }}
                        className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-colors"
                      >
                        Postuler
                        <Send size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Candidature spontanée */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          <SectionTitle
            label="Candidature"
            title={showForm ? "Postuler" : "Candidature spontanée"}
            description={
              showForm
                ? undefined
                : "Aucune offre ne correspond à votre profil ? Envoyez-nous votre candidature spontanée."
            }
          />

          {!showForm ? (
            <div className="text-center">
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-colors"
              >
                <Send size={18} />
                Envoyer ma candidature
              </button>
            </div>
          ) : (
            <ScrollReveal>
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                  Votre candidature a été envoyée avec succès ! Nous l&apos;étudierons avec attention.
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5 bg-light p-8 rounded-2xl">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                      placeholder="+242 XX XXX XX XX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1.5">
                      Poste souhaité
                    </label>
                    <input
                      type="text"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                      placeholder="Ex: Ingénieur Génie Civil"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">
                    Lettre de motivation
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none bg-white"
                    placeholder="Présentez-vous brièvement et décrivez vos motivations..."
                  />
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-colors"
                  >
                    <Send size={18} />
                    Envoyer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-gray-500 hover:text-dark text-sm font-medium transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </ScrollReveal>
          )}
        </div>
      </section>
    </>
  );
}
