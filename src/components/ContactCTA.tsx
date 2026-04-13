import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function ContactCTA() {
  return (
    <section className="bg-primary">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 uppercase">
            Un projet ? Parlons-en.
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé gratuit.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-primary-dark px-8 py-4 rounded-md font-bold text-base transition-colors group"
          >
            Demander un devis gratuit
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
