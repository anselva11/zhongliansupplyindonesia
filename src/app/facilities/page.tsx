import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import FacilityGallery from "@/components/FacilityGallery";
import CTASection from "@/components/CTASection";
import { FACILITIES_PAGE_SHOWCASE } from "@/data/facilities";
import { Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Inspect ZHONGLIAN SUPPLY CHAIN physical warehouse infrastructure: exterior complex, cold storage chambers, dry storage halls, loading docks, racking systems, and handling yards.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Physical Infrastructure"
        title="Warehouse Facilities Showcase"
        description="Purpose-built industrial warehouse environments engineered for temperature-controlled preservation, organized dry pallet storage, and efficient container turnaround."
        breadcrumb="Facilities"
        backgroundImage="/images/loading-dock-interior.jpg"
      />

      <section className="bg-[#F3F5F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeading
              eyebrow="Operational Zones"
              title="Structured Physical Areas Across Our Complex"
              description="Each operational zone is laid out for clean separation between cold storage, dry warehousing, loading bays, and heavy container traffic."
            />
          </div>

          <div className="bg-white border border-[#DDE3EC] border-l-4 border-l-[#C88A1E] p-5 flex items-start gap-3.5 rounded-[2px]">
            <Info className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" />
            <p className="text-sm text-[#4A5A6E] leading-relaxed">
              <strong className="text-[#0A1D35]">Specification Placeholders:</strong>{" "}
              Exact capacities, temperature ranges, bay counts, certifications, and site addresses shown in brackets are editable placeholders until verified company facility data is supplied.
            </p>
          </div>

          <FacilityGallery
            facilities={FACILITIES_PAGE_SHOWCASE}
            variant="showcase"
          />
        </div>
      </section>

      <CTASection
        heading="Schedule a Facility Walkthrough"
        description="Inspect our warehouse bays, storage zones, and loading infrastructure in person with our operations team."
        buttonLabel="Arrange a Facility Visit"
        buttonHref="/contact"
      />
    </>
  );
}
