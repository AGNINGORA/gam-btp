"use client";

import { siteConfig } from "@/data/site-data";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-[9999] w-14 h-14 bg-whatsapp rounded-full items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
      style={{ animation: "pulse-whatsapp 8s infinite" }}
      aria-label="Contacter par WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
