"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { services } from "@/data/site-data";
import SectionTitle from "./SectionTitle";

import "swiper/css";
import "swiper/css/navigation";

export default function ServicesCarousel() {
  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionTitle
          label="Ce que nous faisons"
          title="Nos Activités"
          description="Des solutions complètes pour tous vos projets d'infrastructure et de construction."
        />

        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              prevEl: ".services-prev",
              nextEl: ".services-next",
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-4"
          >
            {services.map((service) => (
              <SwiperSlide key={service.id}>
                <Link
                  href={`/activites/${service.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-dark group-hover:text-primary transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                      En savoir plus
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation arrows */}
          <button className="services-prev absolute top-1/2 -left-4 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors hidden lg:flex">
            <ChevronLeft size={24} />
          </button>
          <button className="services-next absolute top-1/2 -right-4 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors hidden lg:flex">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
