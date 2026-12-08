"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 border-b border-[#DDE3EC] ${
        scrolled ? "shadow-[0_4px_20px_rgba(10,29,53,0.08)]" : ""
      }`}
    >
      {/* Top corporate utility bar */}
      <div className="hidden lg:block bg-[#0A1D35] text-white/80 text-xs border-b border-white/10">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 py-1.5 flex items-center justify-between">
          <span className="tracking-wide uppercase font-medium text-[11px] text-[#8794A5]">
            {SITE_CONFIG.legalName} — International Warehousing &amp; Supply Chain Operations
          </span>
          <div className="flex items-center gap-5 text-[11px]">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.contact.email}
            </a>
            <span className="text-white/30">|</span>
            <a
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.contact.phone}
            </a>
            <span className="text-white/30">|</span>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#CBD5E1] font-semibold transition-colors"
            >
              <MessageCircle className="w-3 h-3 text-[#4ADE80]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Zhonglian Supply Chain Home"
          >
            <Image
              src="/logos/zhonglian-logo.png"
              alt="Zhonglian Supply Chain Co., Ltd."
              width={256}
              height={54}
              priority
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {SITE_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-[14px] font-semibold tracking-tight transition-colors ${
                    isActive
                      ? "text-[#102B50]"
                      : "text-[#4A5A6E] hover:text-[#102B50]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-[#102B50]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/partnerships#inquiry"
              className="hidden sm:inline-flex items-center gap-2 bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-semibold px-5 py-2.5 rounded-[2px] transition-colors"
            >
              <span>Business Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center p-2.5 text-[#102B50] border border-[#DDE3EC] rounded-[2px] hover:bg-[#F3F5F8] transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="xl:hidden overflow-hidden border-t border-[#DDE3EC] bg-white"
          >
            <nav className="mx-auto max-w-[1480px] px-6 sm:px-10 py-4 flex flex-col gap-1">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-3 text-sm font-semibold border-l-2 transition-colors ${
                      isActive
                        ? "border-[#102B50] bg-[#F3F5F8] text-[#102B50]"
                        : "border-transparent text-[#4A5A6E] hover:bg-[#F3F5F8] hover:text-[#102B50]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#DDE3EC]">
                <Link
                  href="/partnerships#inquiry"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-semibold px-5 py-3 rounded-[2px] transition-colors"
                >
                  <span>Business Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
