"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  backgroundImage = "/images/warehouse-exterior.jpg",
}: PageHeaderProps) {
  return (
    <section className="relative bg-[#0A1D35] text-white overflow-hidden border-b border-[#1B4778]/40">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D35]/95 via-[#0A1D35]/88 to-[#102B50]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl space-y-4"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#8794A5]"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{breadcrumb}</span>
          </nav>

          <div className="flex items-center gap-2.5 pt-2">
            <span className="h-[2px] w-7 bg-[#C88A1E]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#CBD5E1]">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.1]">
            {title}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#CBD5E1] leading-relaxed max-w-3xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
