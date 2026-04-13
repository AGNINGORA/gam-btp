import ScrollReveal from "./ScrollReveal";

interface SectionTitleProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  label,
  title,
  description,
  centered = true,
  light = false,
}: SectionTitleProps) {
  return (
    <ScrollReveal className={`mb-12 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="inline-block text-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">
          {label}
        </span>
      )}
      <h2
        className={`font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight ${
          light ? "text-white" : "text-dark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-gray-300" : "text-gray-500"}`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
