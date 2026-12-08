import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Layers,
  ClipboardCheck,
  Handshake,
  Warehouse,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceSection from "@/components/ServiceSection";
import FacilityGallery from "@/components/FacilityGallery";
import PartnerMarquee from "@/components/PartnerMarquee";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { HOME_SERVICE_PILLARS } from "@/data/services";
import { HOME_FACILITY_HIGHLIGHTS } from "@/data/facilities";

const CORPORATE_ADVANTAGES = [
  {
    icon: Building2,
    title: "Reliable Warehouse Facilities",
    description:
      "Purpose-built industrial structures engineered for secure storage, structural durability, and uninterrupted daily cargo operations.",
  },
  {
    icon: Layers,
    title: "Flexible Storage Arrangements",
    description:
      "Configurable dry and cold-storage allocations structured around pallet volume, seasonal demand, and operational schedules.",
  },
  {
    icon: ClipboardCheck,
    title: "Professional Operational Support",
    description:
      "Disciplined receiving, palletizing, bay scheduling, and dispatch coordination led by dedicated warehouse personnel.",
  },
  {
    icon: Handshake,
    title: "Long-Term Business Commitment",
    description:
      "Consistent service standards built to sustain multi-year B2B cooperation rather than short-term transactional occupancy.",
  },
  {
    icon: Warehouse,
    title: "Multiple Warehousing Solutions",
    description:
      "Integrated cold storage, ambient dry warehousing, dedicated wings, and shared facilities under one corporate umbrella.",
  },
  {
    icon: ShieldCheck,
    title: "Partnership-Oriented Services",
    description:
      "Direct communication and practical operational alignment tailored to manufacturers, importers, and distributors.",
  },
];

const GALLERY_PREVIEW_ITEMS = [
  {
    title: "Exterior Warehouse Facilities",
    category: "Industrial Infrastructure",
    image: "/images/warehouse-exterior.jpg",
  },
  {
    title: "Cold Storage Warehouse",
    category: "Cold Storage",
    image: "/images/cold-storage-interior.jpg",
  },
  {
    title: "Dry Warehouse Interior",
    category: "Dry Warehouse",
    image: "/images/dry-warehouse-racks.jpg",
  },
  {
    title: "Industrial Storage Racks",
    category: "Storage Systems",
    image: "/images/frozen-goods-storage.jpg",
  },
  {
    title: "Loading & Unloading Operations",
    category: "Loading & Unloading",
    image: "/images/loading-bay-operations.jpg",
  },
  {
    title: "Warehouse Activities",
    category: "Warehouse Operations",
    image: "/images/forklift-operations.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <Hero />

      {/* SECTION 2 — COMPANY INTRODUCTION */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Corporate Profile"
                title="Your Trusted Warehousing & Supply Chain Partner"
                description="ZHONGLIAN SUPPLY CHAIN is committed to providing professional warehousing solutions for businesses requiring dependable storage facilities, operational efficiency, and long-term supply chain partnerships."
              />

              <Reveal delay={0.1}>
                <div className="space-y-4 pt-2">
                  {[
                    {
                      title: "Reliable Storage Facilities",
                      detail:
                        "Industrial-grade cold storage and dry warehouse halls designed to safeguard commercial and industrial inventory.",
                    },
                    {
                      title: "Professional Warehouse Operations",
                      detail:
                        "Organized pallet management, container bay turnaround, and disciplined handling workflows.",
                    },
                    {
                      title: "Long-Term Business Partnerships",
                      detail:
                        "Dedicated B2B cooperation supporting manufacturers, importers, exporters, and regional distributors.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 p-4 bg-[#F3F5F8] border-l-2 border-[#102B50]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0A1D35]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#4A5A6E] mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#102B50] hover:text-[#1B4778] transition-colors"
                  >
                    <span>Learn More About Zhonglian Supply Chain</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#DDE3EC] bg-[#F3F5F8]">
                <Image
                  src="/images/distribution-hub-aerial.jpg"
                  alt="Large international warehousing and distribution complex"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#8794A5]">
                Physical warehousing infrastructure structured for multi-industry storage and freight distribution.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR WAREHOUSING SERVICES */}
      <section className="bg-[#F3F5F8] py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Our Warehousing Services"
              description="Physical cold storage, dry warehousing, and adaptable corporate storage programs built for dependable inventory care."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#102B50] hover:text-[#1B4778] shrink-0"
            >
              <span>View All 6 Service Divisions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            {HOME_SERVICE_PILLARS.map((service, index) => (
              <ServiceSection
                key={service.id}
                service={service}
                reversed={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR FACILITIES */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading
              eyebrow="Industrial Infrastructure"
              title="Facilities Built to Support Your Business"
              description="Physical warehouse zones organized for cold-chain preservation, high-bay dry storage, container staging, and steady loading dock throughput."
            />
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#102B50] hover:text-[#1B4778] shrink-0"
            >
              <span>Explore Facility Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FacilityGallery
            facilities={HOME_FACILITY_HIGHLIGHTS}
            variant="editorial"
          />

          <p className="text-xs text-[#8794A5] border-t border-[#DDE3EC] pt-4">
            Note: Specification fields marked in brackets are editable placeholders pending verified facility capacity, temperature, certification, and location data.
          </p>
        </div>
      </section>

      {/* SECTION 5 — WHY CHOOSE ZHONGLIAN */}
      <section className="bg-[#102B50] text-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <SectionHeading
            eyebrow="Corporate Standards"
            title="Built on Reliability. Driven by Partnership."
            description="Six foundational principles guiding how we manage warehouse infrastructure and serve our B2B partners every day."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full bg-[#0A1D35]/70 border border-white/12 p-7 rounded-[2px] space-y-4 hover:border-[#C88A1E]/70 transition-colors">
                    <div className="w-11 h-11 bg-[#1B4778]/50 border border-white/15 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — OUR BUSINESS PARTNERS */}
      <section className="bg-[#F3F5F8] py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-12">
          <SectionHeading
            eyebrow="Business Ecosystem"
            title="Growing Together Through Strong Partnerships"
            description="We believe that successful supply chains are built through trusted relationships. ZHONGLIAN SUPPLY CHAIN welcomes collaboration with manufacturers, distributors, importers, exporters, retailers, and international trading companies."
            align="center"
          />

          <PartnerMarquee />
        </div>
      </section>

      {/* SECTION 7 — GALLERY PREVIEW */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading
              eyebrow="Facility Visuals"
              title="A Closer Look at Our Facilities"
              description="View our warehouse exteriors, cold storage zones, dry racking halls, loading bays, and daily freight handling activities."
            />
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-bold px-6 py-3.5 rounded-[2px] transition-colors shrink-0"
            >
              <span>Explore Our Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_PREVIEW_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <Link
                  href="/gallery"
                  className="group block bg-white border border-[#DDE3EC] rounded-[2px] overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F5F8]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 border-t border-[#DDE3EC] flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1B4778]">
                        {item.category}
                      </p>
                      <h3 className="text-base font-bold text-[#0A1D35] mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8794A5] group-hover:text-[#102B50] transition-colors shrink-0" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — BUSINESS PARTNERSHIP CTA */}
      <CTASection />
    </>
  );
}
