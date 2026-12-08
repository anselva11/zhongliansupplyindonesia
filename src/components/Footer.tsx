import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#0A1D35] text-white border-t border-[#1B4778]/40">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block bg-white px-3.5 py-2 rounded-[2px]">
              <Image
                src="/logos/zhonglian-logo.png"
                alt="Zhonglian Supply Chain Co., Ltd."
                width={220}
                height={46}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8794A5]">
              {SITE_CONFIG.tagline}
            </p>
            <div className="pt-2 border-t border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8794A5] mb-1.5">
                Affiliated Export-Import Network
              </p>
              <a
                href={SITE_CONFIG.affiliatedPartner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#CBD5E1] transition-colors"
              >
                <span>{SITE_CONFIG.affiliatedPartner.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#CBD5E1] hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Warehousing Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              Warehousing Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link href="/services#cold-storage" className="hover:text-white transition-colors">
                  Ice &amp; Cold Storage Warehouse
                </Link>
              </li>
              <li>
                <Link href="/services#dry-warehouse" className="hover:text-white transition-colors">
                  Dry Warehouse Storage
                </Link>
              </li>
              <li>
                <Link href="/services#general-goods-storage" className="hover:text-white transition-colors">
                  General Goods Storage
                </Link>
              </li>
              <li>
                <Link href="/services#dedicated-warehouse" className="hover:text-white transition-colors">
                  Dedicated Warehouse Solutions
                </Link>
              </li>
              <li>
                <Link href="/services#shared-warehouse" className="hover:text-white transition-colors">
                  Shared Warehouse Solutions
                </Link>
              </li>
              <li>
                <Link href="/services#handling-distribution-support" className="hover:text-white transition-colors">
                  Handling &amp; Distribution Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Inquiry Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              Business Inquiry Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#8794A5] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#8794A5] shrink-0 mt-0.5" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#8794A5] shrink-0 mt-0.5" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8794A5] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}
                  {SITE_CONFIG.contact.addressLine2 ? (
                    <>
                      <br />
                      {SITE_CONFIG.contact.addressLine2}
                    </>
                  ) : null}
                </span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href="/partnerships#inquiry"
                className="inline-flex items-center gap-2 bg-[#1B4778] hover:bg-white hover:text-[#102B50] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-[2px] transition-colors"
              >
                <span>Submit Business Inquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-[2px] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8794A5]">
          <p>
            &copy; 2026 {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {SITE_CONFIG.socialLinks.map((social) => {
              const isExternal = social.href.startsWith("http");
              return isExternal ? (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ) : (
                <Link
                  key={social.label}
                  href={social.href}
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
