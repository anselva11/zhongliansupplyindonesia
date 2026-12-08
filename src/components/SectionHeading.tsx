"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`${isCenter ? "text-center mx-auto max-w-4xl" : "max-w-4xl"}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 mb-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span
            className={`h-[2px] w-7 ${
              isDark ? "bg-[#C88A1E]" : "bg-[#102B50]"
            }`}
          />
          <span
            className={`text-xs font-bold uppercase tracking-[0.16em] ${
              isDark ? "text-[#CBD5E1]" : "text-[#1B4778]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.14] ${
          isDark ? "text-white" : "text-[#0A1D35]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-[#CBD5E1]" : "text-[#4A5A6E]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
