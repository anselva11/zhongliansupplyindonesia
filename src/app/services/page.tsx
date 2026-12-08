import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceSection from "@/components/ServiceSection";
import CTASection from "@/components/CTASection";
import { ALL_SERVICES } from "@/data/services";
import { Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ZHONGLIAN SUPPLY CHAIN warehousing services: Ice & Cold Storage Warehouse, Dry Warehouse, General Goods Storage, Dedicated & Shared Solutions, and Handling Support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Warehousing Divisions"
        title="Professional Warehousing & Storage Services"
        description="Configurable cold storage, dry warehousing, dedicated space programs, and cargo handling operations tailored to commercial and industrial supply chains."
        breadcrumb="Services"
        backgroundImage="/images/forklift-operations.jpg"
      />

      <section className="bg-[#F3F5F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-12">
          {/* Configurable Offerings Notice */}
          <div className="bg-white border border-[#DDE3EC] border-l-4 border-l-[#102B50] p-5 flex items-start gap-3.5 rounded-[2px]">
            <Info className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" />
            <p className="text-sm text-[#4A5A6E] leading-relaxed">
              <strong className="text-[#0A1D35]">Configurable Business Offerings:</strong>{" "}
              The service divisions outlined below represent structured warehousing capabilities that can be scoped, combined, and confirmed according to each partner&apos;s cargo specifications, space volume, and operational agreement.
            </p>
          </div>

          {/* 6 Detailed Service Sections */}
          <div className="space-y-8">
            {ALL_SERVICES.map((service, index) => (
              <ServiceSection
                key={service.id}
                service={service}
                reversed={index % 2 === 1}
                showIndustries
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Need a Tailored Warehousing Scope?"
        description="Share your storage volumes, temperature requirements, and operational schedule with our team to structure a suitable warehousing arrangement."
        buttonLabel="Request a Service Proposal"
        buttonHref="/partnerships#inquiry"
      />
    </>
  );
}
