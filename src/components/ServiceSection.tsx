"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import type { WarehousingService } from "@/data/services";

interface ServiceSectionProps {
  service: WarehousingService;
  reversed?: boolean;
  showIndustries?: boolean;
}

export default function ServiceSection({
  service,
  reversed = false,
  showIndustries = false,
}: ServiceSectionProps) {
  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#DDE3EC] p-6 sm:p-8 lg:p-10 rounded-[2px]"
    >
      {/* Large Industrial Photograph */}
      <div
        className={`lg:col-span-6 ${
          reversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F5F8] border border-[#DDE3EC]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={`lg:col-span-6 space-y-5 ${
          reversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#102B50] text-white">
            {service.code}
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
            Warehousing Division
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1D35]">
          {service.title}
        </h3>

        <p className="text-base text-[#4A5A6E] leading-relaxed">
          {showIndustries ? service.description : service.summary}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm font-medium text-[#0F1E33]"
            >
              <Check className="w-4 h-4 text-[#1B4778] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {showIndustries && (
          <div className="pt-3 border-t border-[#DDE3EC] space-y-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8794A5] mb-2">
                Suitable Industries
              </p>
              <div className="flex flex-wrap gap-2">
                {service.suitableIndustries.map((industry) => (
                  <span
                    key={industry}
                    className="text-xs font-medium bg-[#F3F5F8] border border-[#DDE3EC] text-[#102B50] px-3 py-1.5 rounded-[2px]"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#4A5A6E] italic">
              Configurable Scope: {service.configurableNote}
            </p>

            <div className="pt-2">
              <Link
                href={`/partnerships?service=${encodeURIComponent(service.shortTitle)}#inquiry`}
                className="inline-flex items-center gap-2 bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-semibold px-5 py-3 rounded-[2px] transition-colors"
              >
                <span>Inquire About {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}
