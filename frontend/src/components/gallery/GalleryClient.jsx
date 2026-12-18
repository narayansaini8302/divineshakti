"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import useReducedMotion from "@/hooks/useReducedMotion";

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <div>
      {/* Filter Pills */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Gallery categories">
        {galleryCategories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(category)}
              className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                active
                  ? "bg-[var(--primary)] text-white shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--heading)] hover:border-[var(--primary)]/50 hover:text-[var(--primary)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredItems.map((item, idx) => (
          <motion.article
            key={item.id}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: prefersReducedMotion ? 0 : idx * 0.06 }}
            className="gloss-panel group overflow-hidden rounded-xl border border-[#E8DCC4] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A875]"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative block aspect-[3/2] w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label={`View ${item.title}`}
            >
              <Image
                src={item.src}
                alt={`${item.title} — ${item.location}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <MapPin size={11} className="text-[var(--accent)]" />
                {item.location}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--light-teal)]">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
              </div>
            </button>
            <div className="p-4">
              <p className="text-sm leading-6 text-[var(--text)]">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-900 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-slate-950/75 text-white transition hover:bg-slate-800"
              >
                <X size={18} />
              </button>

              <div className="relative h-[55vh] min-h-[300px] w-full bg-slate-950">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-slate-950/75 text-white transition hover:bg-[var(--primary)]"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-slate-950/75 text-white transition hover:bg-[var(--primary)]"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {selectedItem.category} • {selectedItem.location}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{selectedItem.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{selectedItem.description}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-slate-400">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
