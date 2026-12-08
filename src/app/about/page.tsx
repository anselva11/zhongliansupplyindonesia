import type { Metadata } from "next";
import Image from "next/image";
import {
  CheckCircle2,
  Compass,
  Target,
  Shield,
  Handshake,
  Clock,
  Award,
  ArrowUpRight,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ZHONGLIAN SUPPLY CHAIN — our corporate background, vision, mission, industrial values, and commitment to long-term B2B warehousing partnerships.",
};

const MISSION_ITEMS = [
  "Provide dependable warehousing services.",
  "Support business storage requirements.",
  "Maintain professional warehouse operations.",
  "Develop long-term strategic partnerships.",
  "Support efficient goods handling and distribution.",
];

const CORPORATE_VALUES = [
  {
    icon: Shield,
    title: "Operational Reliability",
    description:
      "Every facility workflow—from inbound container receiving to pallet dispatch—is executed with disciplined consistency.",
  },
  {
    icon: Handshake,
    title: "Partnership Integrity",
    description:
      "We build transparent, accountable B2B relationships grounded in mutual trust and clear commercial agreements.",
  },
  {
    icon: Clock,
    title: "Responsiveness & Discipline",
    description:
      "On-time dock scheduling, organized storage bays, and responsive operational coordination that respect client timelines.",
  },
  {
    icon: Award,
    title: "Care for Stored Goods",
    description:
      "Whether frozen inventory or dry industrial cargo, every product entrusted to our facilities is stored with strict stewardship.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Our Corporation"
        title="Built for Reliable Warehousing & Lasting Partnerships"
        description="ZHONGLIAN SUPPLY CHAIN is an international warehousing and supply chain service provider supporting businesses through dependable physical infrastructure and disciplined operations."
        breadcrumb="About Us"
        backgroundImage="/images/warehouse-exterior.jpg"
      />

      {/* Company Introduction & Background */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Company Introduction"
                title="Physical Infrastructure Dedicated to Commercial Supply Chains"
                description="ZHONGLIAN SUPPLY CHAIN helps manufacturers, importers, exporters, and distributors store, manage, and distribute their inventory through well-structured dry and cold-storage warehouse facilities."
              />

              <Reveal delay={0.08}>
                <div className="space-y-4 text-base text-[#4A5A6E] leading-relaxed">
                  <p>
                    <strong className="text-[#0A1D35]">Company Background:</strong>{" "}
                    Established with a clear focus on physical warehousing excellence, Zhonglian Supply Chain Co., Ltd. bridges storage reliability and industrial freight coordination. Our facilities combine temperature-controlled cold storage zones, high-bay dry pallet racking, and active container loading yards.
                  </p>
                  <p>
                    Rather than treating storage as a passive commodity, our operations teams integrate closely with client supply schedules—providing clean staging, accurate lot handling, and dependable multi-year warehouse space cooperation.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDE3EC] bg-[#F3F5F8]">
                <Image
                  src="/images/loading-bay-operations.jpg"
                  alt="Zhonglian Supply Chain container loading and warehouse operations bay"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="bg-[#F3F5F8] py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Vision */}
          <Reveal className="lg:col-span-5">
            <div className="h-full bg-[#102B50] text-white p-8 sm:p-10 rounded-[2px] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-11 h-11 bg-[#1B4778] border border-white/15 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C88A1E]">
                  Our Vision
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
                  &ldquo;To become a trusted warehousing and supply chain partner, supporting businesses through reliable facilities, professional operations, and sustainable business relationships.&rdquo;
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#8794A5] border-t border-white/15 pt-4">
                Zhonglian Supply Chain Co., Ltd.
              </p>
            </div>
          </Reveal>

          {/* Mission */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full bg-white border border-[#DDE3EC] p-8 sm:p-10 rounded-[2px] space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#F3F5F8] border border-[#DDE3EC] flex items-center justify-center text-[#102B50]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1B4778]">
                    Our Mission
                  </p>
                  <h2 className="text-2xl font-bold text-[#0A1D35]">
                    Practical Commitments Every Day
                  </h2>
                </div>
              </div>

              <ul className="space-y-4 pt-2">
                {MISSION_ITEMS.map((mission, idx) => (
                  <li
                    key={mission}
                    className="flex items-start gap-4 p-4 bg-[#F3F5F8] border border-[#DDE3EC] rounded-[2px]"
                  >
                    <span className="font-mono text-xs font-bold text-[#102B50] bg-white border border-[#DDE3EC] px-2.5 py-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-base font-medium text-[#0A1D35]">
                      {mission}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#DDE3EC] flex flex-wrap items-center gap-3 text-sm">
                <span className="text-[#4A5A6E] font-medium">
                  Connected Export-Import &amp; Freight Partner:
                </span>
                <a
                  href={SITE_CONFIG.affiliatedPartner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#102B50] hover:text-[#1B4778] transition-colors"
                >
                  <span>{SITE_CONFIG.affiliatedPartner.name} (globalexporindonesia.com)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Corporate Values */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#DDE3EC]">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 space-y-14">
          <SectionHeading
            eyebrow="Our Corporate Values"
            title="Industrial Discipline & Commercial Trust"
            description="Our corporate culture prioritizes physical safety, operational accountability, and dependable partnership execution."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full bg-[#F3F5F8] border border-[#DDE3EC] p-6 rounded-[2px] space-y-3">
                    <div className="w-10 h-10 bg-white border border-[#DDE3EC] flex items-center justify-center text-[#102B50]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1D35]">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#4A5A6E] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment to Business Partners */}
      <section className="bg-[#F3F5F8] py-24 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="bg-white border border-[#DDE3EC] p-8 sm:p-12 rounded-[2px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="Our Commitment to Business Partners"
                title="Aligned With Your Long-Term Supply Chain Goals"
                description="We approach every client engagement as a long-term operational partnership. From initial storage scoping to daily container handling, Zhonglian Supply Chain works alongside your team to maintain steady, reliable warehousing support."
              />
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Clear Service & Space Agreements",
                  "Dedicated Account Coordination",
                  "Scalable Cold & Dry Allocations",
                  "Consistent Dock & Yard Access",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#0A1D35]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1B4778] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#DDE3EC] flex flex-wrap items-center gap-3 text-sm">
                <span className="text-[#4A5A6E] font-medium">
                  Connected Export-Import &amp; Freight Partner:
                </span>
                <a
                  href={SITE_CONFIG.affiliatedPartner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#102B50] hover:text-[#1B4778] transition-colors"
                >
                  <span>{SITE_CONFIG.affiliatedPartner.name} (globalexporindonesia.com)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#DDE3EC]">
                <Image
                  src="/images/container-yard.jpg"
                  alt="Zhonglian Supply Chain container staging yard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
