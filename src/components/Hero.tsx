"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[640px] lg:min-h-[760px] flex items-center bg-[#0A1D35] overflow-hidden">
      {/* Full-width background industrial warehouse photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/warehouse-exterior.jpg"
          alt="Zhonglian Supply Chain Co., Ltd. international warehouse facility and loading docks"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle dark navy corporate gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D35]/92 via-[#0A1D35]/78 to-[#102B50]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D35]/80 via-transparent to-[#0A1D35]/35" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1480px] w-full px-6 sm:px-10 lg:px-14 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#102B50]/85 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-[0.16em] mb-6">
            <Building2 className="w-3.5 h-3.5 text-[#C88A1E]" />
            <span>Zhonglian Supply Chain Co., Ltd.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-white leading-[1.06] uppercase">
            RELIABLE WAREHOUSING.
            <br />
            STRONGER SUPPLY CHAINS.
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-[22px] text-[#E2E8F0] leading-relaxed max-w-3xl">
            ZHONGLIAN SUPPLY CHAIN provides dependable warehousing solutions,
            cold storage facilities, and integrated storage services to support
            businesses across industries.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F3F5F8] text-[#0A1D35] font-bold text-sm sm:text-base px-7 py-4 rounded-[2px] transition-colors shadow-sm"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partnerships"
              className="inline-flex items-center justify-center gap-2.5 bg-[#102B50]/90 hover:bg-[#1B4778] text-white border border-white/35 font-semibold text-sm sm:text-base px-7 py-4 rounded-[2px] transition-colors"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </motion.div>

        {/* Bottom corporate key pillar strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
          className="mt-16 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl"
        >
          <div className="border-l-2 border-[#C88A1E] pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              Cold Chain Infrastructure
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Ice &amp; Cold Storage Warehousing
            </p>
          </div>
          <div className="border-l-2 border-white/40 pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              Industrial Capacity
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Dry Warehousing &amp; Pallet Racking
            </p>
          </div>
          <div className="border-l-2 border-white/40 pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8794A5]">
              B2B Cooperation
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Dedicated &amp; Long-Term Partnerships
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
