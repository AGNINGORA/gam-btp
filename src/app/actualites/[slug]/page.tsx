import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft, ArrowRight, Tag } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { news } from "@/data/site-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return news.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = news.find((a) => a.slug === slug);
  return { title: article?.title || "Article" };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = news.find((a) => a.slug === slug);

  if (!article) notFound();

  const otherArticles = news.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 md:h-96">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-dark/30" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-4xl mx-auto px-4 lg:px-6 pb-10">
            <nav className="flex items-center gap-2 text-sm text-gray-300 mb-4">
              <Link href="/" className="hover:text-accent transition-colors">
                Accueil
              </Link>
              <span>/</span>
              <Link href="/actualites" className="hover:text-accent transition-colors">
                Actualités
              </Link>
              <span>/</span>
              <span className="text-white truncate">{article.title}</span>
            </nav>
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-gray-300 text-sm">
                <Calendar size={14} />
                {new Date(article.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde
                omnis iste natus error sit voluptatem accusantium doloremque laudantium.
              </p>
              <div className="relative h-80 rounded-xl overflow-hidden my-8">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </div>
              <p className="text-gray-500 leading-relaxed mb-6">
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed
                quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur,
                adipisci velit.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit
                laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure
                reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.
              </p>
            </div>
          </ScrollReveal>

          {/* Tags */}
          <div className="flex items-center gap-3 mt-10 pt-8 border-t border-gray-200">
            <Tag size={16} className="text-gray-400" />
            <span className="text-sm text-gray-400">Tags :</span>
            {["BTP", "Congo", article.category].map((tag) => (
              <span
                key={tag}
                className="text-xs bg-light text-gray-600 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-8 border-t border-gray-200">
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium text-sm transition-colors"
            >
              <ArrowLeft size={18} />
              Retour aux actualités
            </Link>
          </div>

          {/* Related articles */}
          {otherArticles.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading font-bold text-2xl text-dark mb-8">
                Articles similaires
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {otherArticles.map((a) => (
                  <Link
                    key={a.id}
                    href={`/actualites/${a.slug}`}
                    className="group block bg-light rounded-xl overflow-hidden hover:shadow-lg transition-all"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={a.image}
                        alt={a.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-gray-400 text-xs">
                        {new Date(a.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <h3 className="font-heading font-bold text-sm text-dark group-hover:text-primary transition-colors mt-1 leading-snug">
                        {a.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
