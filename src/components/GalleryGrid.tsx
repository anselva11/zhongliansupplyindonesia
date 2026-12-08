"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from "@/data/gallery";
import ImageLightbox from "./ImageLightbox";

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All Facilities");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "All Facilities") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-[#DDE3EC] pb-5"
        role="tablist"
        aria-label="Facility gallery categories"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-[2px] border transition-colors ${
                isActive
                  ? "bg-[#102B50] text-white border-[#102B50]"
                  : "bg-white text-[#4A5A6E] border-[#DDE3EC] hover:border-[#102B50] hover:text-[#102B50]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Industrial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, idx) => {
          const spanWide =
            selectedCategory === "All Facilities" && photo.aspect === "wide";
          return (
            <motion.button
              key={photo.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onClick={() => setActiveIndex(idx)}
              className={`group text-left bg-white border border-[#DDE3EC] rounded-[2px] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#102B50] ${
                spanWide ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#F3F5F8] ${
                  spanWide ? "aspect-[16/9]" : "aspect-[16/11]"
                }`}
              >
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes={
                    spanWide
                      ? "(max-width: 768px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0A1D35]/0 group-hover:bg-[#0A1D35]/35 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-2 bg-white text-[#0A1D35] text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-[2px] shadow">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Photo</span>
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B4778]">
                    {photo.category}
                  </span>
                  {photo.isSamplePlaceholder && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-[#F3F5F8] text-[#8794A5] border border-[#DDE3EC]">
                      Sample Facility Image
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0A1D35]">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5A6E] leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        photos={filteredPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
