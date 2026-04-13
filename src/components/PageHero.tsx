import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumb?: { label: string; href?: string }[];
}

export default function PageHero({ title, subtitle, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative h-72 md:h-96 flex items-end">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-dark/30" />
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 w-full pb-10">
        {breadcrumb && (
          <nav className="flex items-center gap-2 text-sm text-gray-300 mb-4">
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {item.href ? (
                  <a href={item.href} className="hover:text-accent transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-heading font-bold text-3xl md:text-5xl text-white leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-300 text-lg mt-3 max-w-2xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
