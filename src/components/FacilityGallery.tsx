"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { FacilityItem } from "@/data/facilities";

interface FacilityGalleryProps {
  facilities: FacilityItem[];
  variant?: "editorial" | "showcase";
}

export default function FacilityGallery({
  facilities,
  variant = "editorial",
}: FacilityGalleryProps) {
  if (variant === "showcase") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {facilities.map((facility, idx) => (
          <motion.article
            key={facility.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: (idx % 2) * 0.08 }}
            className="bg-white border border-[#DDE3EC] rounded-[2px] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F5F8]">
              <Image
                src={facility.image}
                alt={facility.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
                  {facility.subtitle}
                </p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#0A1D35]">
                  {facility.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#4A5A6E] leading-relaxed">
                  {facility.description}
                </p>
              </div>

              <dl className="pt-4 border-t border-[#DDE3EC] grid grid-cols-1 gap-2.5">
                {facility.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                  >
                    <dt className="font-semibold text-[#4A5A6E] shrink-0">
                      {spec.label}
                    </dt>
                    <dd className="text-[#0A1D35] font-mono text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.article>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top 2 wide feature facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {facilities.slice(0, 2).map((facility, idx) => (
          <motion.article
            key={facility.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group bg-white border border-[#DDE3EC] rounded-[2px] overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F5F8]">
              <Image
                src={facility.image}
                alt={facility.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
                {facility.subtitle}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A1D35]">
                {facility.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4A5A6E] leading-relaxed">
                {facility.description}
              </p>
              <div className="pt-3 border-t border-[#DDE3EC] grid grid-cols-1 sm:grid-cols-2 gap-2">
                {facility.specs.map((spec) => (
                  <div key={spec.label} className="text-xs">
                    <span className="block text-[#8794A5] font-semibold">
                      {spec.label}
                    </span>
                    <span className="font-mono text-[#0A1D35]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom 3 operational facility areas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {facilities.slice(2).map((facility, idx) => (
          <motion.article
            key={facility.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group bg-white border border-[#DDE3EC] rounded-[2px] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F5F8]">
              <Image
                src={facility.image}
                alt={facility.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B4778]">
                  {facility.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#0A1D35]">
                  {facility.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A5A6E] leading-relaxed">
                  {facility.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#DDE3EC] space-y-1.5">
                {facility.specs.map((spec) => (
                  <div key={spec.label} className="text-xs">
                    <span className="text-[#8794A5] font-semibold">
                      {spec.label}:{" "}
                    </span>
                    <span className="font-mono text-[#0A1D35]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
