"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { DEMO_PARTNERS } from "@/data/partners";

function PartnerLogoCard({
  name,
  logo,
  url,
}: {
  name: string;
  logo: string;
  url?: string;
}) {
  const cardClasses =
    "shrink-0 w-[300px] sm:w-[340px] h-[112px] bg-white border border-[#DDE3EC] px-7 py-5 flex items-center justify-center select-none rounded-[2px] grayscale hover:grayscale-0 opacity-90 hover:opacity-100 transition-all duration-200 hover:border-[#102B50]";

  const content = (
    <Image
      src={logo}
      alt={`${name} Logo`}
      width={260}
      height={70}
      className="max-h-16 w-auto object-contain"
    />
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Visit ${name}`}
        className={cardClasses}
      >
        {content}
      </a>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}

export default function PartnerMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (isPaused || !trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;

    // Smooth right-to-left continuous movement (~52px/sec)
    const step = (delta / 1000) * 52;
    let nextX = x.get() - step;
    if (Math.abs(nextX) >= halfWidth) {
      nextX = nextX + halfWidth;
    }
    x.set(nextX);
  });

  const repeatedPartners = [...DEMO_PARTNERS, ...DEMO_PARTNERS];

  return (
    <div
      className="relative w-full overflow-hidden py-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-label="Business partner logos"
    >
      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#F3F5F8] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#F3F5F8] to-transparent z-10" />

      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex items-center gap-6 w-max will-change-transform"
      >
        {repeatedPartners.map((partner, idx) => (
          <PartnerLogoCard
            key={`${partner.id}-${idx}`}
            name={partner.name}
            logo={partner.logo}
            url={partner.url}
          />
        ))}
      </motion.div>
    </div>
  );
}
