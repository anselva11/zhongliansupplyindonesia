import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Factory,
  Ship,
  Globe2,
  Utensils,
  Truck,
  Store,
  Wrench,
  Briefcase,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import PartnerMarquee from "@/components/PartnerMarquee";
import PartnershipForm from "@/components/PartnershipForm";
import Reveal from "@/components/Reveal";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Business Partnerships",
  description:
    "Partner with ZHONGLIAN SUPPLY CHAIN for warehouse space leasing, long-term storage agreements, cold storage cooperation, and B2B supply chain support.",
};

const PARTNER_SECTORS = [
  { icon: Factory, label: "Manufacturers" },
  { icon: Ship, label: "Importers" },
  { icon: Globe2, label: "Exporters" },
  { icon: Utensils, label: "Food & Beverage Companies" },
  { icon: Truck, label: "Distributors" },
  { icon: Store, label: "Retail Companies" },
  { icon: Wrench, label: "Industrial Suppliers" },
  { icon: Briefcase, label: "International Trading Companies" },
];

const PARTNERSHIP_MODELS = [
  {
    code: "01",
    title: "Warehouse Space Leasing",
    description:
      "Structured leasing of dry or temperature-controlled floor space and racking bays tailored to operational volume.",
  },
  {
    code: "02",
    title: "Long-Term Storage Agreements",
    description:
      "Multi-year warehousing contracts offering predictable space availability and stable commercial terms.",
  },
  {
    code: "03",
    title: "Cold Storage Cooperation",
    description:
      "Dedicated or shared refrigerated and frozen chamber allocations for temperature-sensitive supply chains.",
  },
  {
    code: "04",
    title: "Dry Warehouse Cooperation",
    description:
      "Organized ambient pallet and bulk storage paired with dependable inbound receiving and dispatch support.",
  },
  {
    code: "05",
    title: "Dedicated Warehouse Partnerships",
    description:
      "Exclusive facility wing or custom zone operation reserved for high-volume corporate supply networks.",
  },
  {
    code: "06",
    title: "Business-to-Business Cooperation",
    description:
      "Collaborative warehousing arrangements with logistics providers, trading houses, and regional distributors.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Strategic Cooperation"
        title="Building Long-Term Business Relationships"
        description="ZHONGLIAN SUPPLY CHAIN welcomes structured warehousing cooperation with commercial, industrial, and international trading partners."
        breadcrumb="Business Partnerships"
        backgroundImage="/images/container-yard.jpg"
      />

      {/* Who We Cooperate With */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Industries & Business Partners We Welcome"
            description="Our warehousing facilities and operations teams are structured to support businesses across manufacturing, trade, food distribution, and retail supply chains."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_SECTORS.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <Reveal key={sector.label} delay={idx * 0.04}>
                  <div className="bg-[#F3F5F8] border border-[#DDE3EC] p-5 rounded-[2px] flex items-center gap-4">
                    <div className="w-10 h-10 bg-white border border-[#DDE3EC] flex items-center justify-center text-[#102B50] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-[#0A1D35]">
                      {sector.label}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Logo Showcase */}
      <section className="bg-[#F3F5F8] py-20 lg:py-24 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-12">
          <SectionHeading
            eyebrow="Business Ecosystem"
            title="Growing Together Through Strong Partnerships"
            description="ZHONGLIAN SUPPLY CHAIN collaborates across manufacturing, cold-chain, distribution, and international trading sectors to build dependable long-term supply networks."
            align="center"
          />
          <PartnerMarquee />

          {/* Connected International Trade Partner: Global Expor Indonesia */}
          <div className="bg-white border border-[#DDE3EC] p-7 sm:p-10 rounded-[2px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="shrink-0 bg-[#F3F5F8] border border-[#DDE3EC] px-6 py-4 rounded-[2px] inline-flex items-center justify-center">
                <Image
                  src={SITE_CONFIG.affiliatedPartner.logo}
                  alt={SITE_CONFIG.affiliatedPartner.name}
                  width={240}
                  height={88}
                  className="h-16 w-auto object-contain"
                />
              </div>
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
                  Connected Export-Import &amp; Freight Partner
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A1D35]">
                  {SITE_CONFIG.affiliatedPartner.name}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5A6E] leading-relaxed">
                  Integrated export-import facilitation, customs clearance (PEB/NPE &amp; COO), and FCL/LCL/Reefer ocean freight services connecting seamlessly with Zhonglian Supply Chain warehousing operations.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={SITE_CONFIG.affiliatedPartner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-bold px-6 py-3.5 rounded-[2px] transition-colors"
              >
                <span>Visit globalexporindonesia.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <SectionHeading
            eyebrow="Cooperation Structures"
            title="Flexible Partnership Models"
            description="Every warehousing partnership is aligned with your storage requirements, inventory characteristics, and business horizon."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERSHIP_MODELS.map((model, idx) => (
              <Reveal key={model.title} delay={idx * 0.05}>
                <div className="h-full bg-[#F3F5F8] border border-[#DDE3EC] p-7 rounded-[2px] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#102B50] text-white">
                      {model.code}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#1B4778]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1D35] pt-1">
                    {model.title}
                  </h3>
                  <p className="text-sm text-[#4A5A6E] leading-relaxed">
                    {model.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <section id="inquiry" className="bg-[#F3F5F8] py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-14 space-y-10">
          <SectionHeading
            eyebrow="Partnership Inquiry"
            title="Submit a Business Partnership Inquiry"
            description="Provide your company profile and warehousing needs below. Our team reviews partnership inquiries to structure appropriate cold storage, dry warehouse, or dedicated space solutions."
          />

          <Suspense
            fallback={
              <div className="h-96 bg-[#F3F5F8] border border-[#DDE3EC] animate-pulse" />
            }
          >
            <PartnershipForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
