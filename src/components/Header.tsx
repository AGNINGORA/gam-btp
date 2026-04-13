"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { navigationItems, siteConfig } from "@/data/site-data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Mobile sticky banner — yellow with 3 action buttons */}
      <div className="md:hidden sticky top-0 z-[60] bg-accent">
        <div className="flex items-center justify-around py-2 px-2">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-1.5 text-primary-dark font-semibold text-xs"
          >
            📞 Appeler
          </a>
          <div className="w-px h-5 bg-primary-dark/20" />
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-primary-dark font-semibold text-xs"
          >
            💬 WhatsApp
          </a>
          <div className="w-px h-5 bg-primary-dark/20" />
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-1.5 text-primary-dark font-semibold text-xs"
          >
            ✉️ Email
          </a>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 md:top-0 z-50 bg-white transition-shadow duration-300 border-b border-gray-100 ${
          isScrolled ? "shadow-lg" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo — LEFT */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-accent font-heading font-bold text-lg">G</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-lg text-primary leading-none block tracking-wide">
                  GAM SARL
                </span>
                <span className="text-[10px] text-gray-400 leading-none uppercase tracking-widest">
                  BTP & Infrastructures
                </span>
              </div>
            </Link>

            {/* Desktop Nav — CENTER */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navigationItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.children && setActiveDropdown(item.label)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href))
                        ? "text-accent"
                        : "text-dark hover:text-primary"
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown size={13} className="opacity-50" />
                    )}
                  </Link>

                  {/* Simple dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 bg-white shadow-xl rounded-lg border border-gray-100 py-2 min-w-[240px]"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-5 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-light transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTA + Phone — RIGHT */}
            <div className="flex items-center gap-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="hidden xl:flex items-center gap-2 text-primary text-sm font-medium"
              >
                <Phone size={16} className="text-accent" />
                {siteConfig.phone}
              </a>
              <Link
                href="/contact"
                className="hidden lg:inline-flex bg-accent hover:bg-accent-dark text-primary-dark px-5 py-2.5 rounded-md text-sm font-bold transition-colors"
              >
                Demander un devis
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-dark"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[72px] md:top-[72px] left-0 right-0 z-40 bg-white shadow-xl overflow-hidden"
          >
            <nav className="max-h-[calc(100vh-72px)] overflow-y-auto py-4 px-4">
              {navigationItems.map((item) => (
                <div key={item.label} className="border-b border-gray-100 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 py-3 text-base font-medium ${
                        pathname === item.href ? "text-accent" : "text-dark"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.label ? null : item.label
                          )
                        }
                        className="p-2"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            activeDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block pl-4 py-2 text-sm text-gray-500 hover:text-accent"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link
                href="/contact"
                className="block mt-4 text-center bg-accent text-primary-dark py-3 rounded-md font-bold"
              >
                Demander un devis
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
