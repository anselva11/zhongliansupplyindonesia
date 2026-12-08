import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import CTASection from "@/components/CTASection";
import { Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photographs of ZHONGLIAN SUPPLY CHAIN warehouse exteriors, cold storage interiors, dry warehouse racking, loading bays, and container yard operations.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industrial Photography"
        title="Facility & Operations Gallery"
        description="A visual overview of our warehouse infrastructure, cold storage chambers, pallet racking systems, loading docks, and container yard operations."
        breadcrumb="Gallery"
        backgroundImage="/images/distribution-hub-aerial.jpg"
      />

      <section className="bg-[#F3F5F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-10">
          <div className="bg-white border border-[#DDE3EC] border-l-4 border-l-[#102B50] p-5 flex items-start gap-3.5 rounded-[2px]">
            <Info className="w-5 h-5 text-[#102B50] shrink-0 mt-0.5" />
            <p className="text-sm text-[#4A5A6E] leading-relaxed">
              <strong className="text-[#0A1D35]">Gallery Note:</strong>{" "}
              Photos marked &ldquo;Sample Facility Image&rdquo; serve as replaceable industrial photography until additional site-specific interior facility photos are provided. Click any photograph to open full-screen lightbox view.
            </p>
          </div>

          <GalleryGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
