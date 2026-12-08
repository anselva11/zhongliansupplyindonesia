"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export default function CTASection({
  heading = "Let's Build a Stronger Supply Chain Together.",
  description = "Whether you require cold storage, dry warehousing, or long-term warehouse cooperation, our team is ready to discuss your business requirements.",
  buttonLabel = "Discuss a Partnership",
  buttonHref = "/partnerships#inquiry",
}: CTASectionProps) {
  return (
    <section className="bg-[#0A1D35] text-white border-t border-[#1B4778]/40">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 border-l-4 border-[#C88A1E] pl-6 sm:pl-8"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8794A5]">
              B2B Warehousing Cooperation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href={buttonHref}
              className="inline-flex items-center gap-3 bg-white hover:bg-[#F3F5F8] text-[#0A1D35] font-bold text-sm sm:text-base px-7 py-4 rounded-[2px] transition-colors shadow-sm"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
