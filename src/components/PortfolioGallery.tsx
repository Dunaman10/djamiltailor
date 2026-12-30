"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type Category = "Semua" | "Kebaya" | "Seragam" | "Jas & Kemeja" | "Permak";

interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<Category, "Semua">;
  src: string;
  alt: string;
  caption: string;
  imageClassName?: string;
}

const CATEGORIES: Category[] = [
  "Semua",
  "Kebaya",
  "Seragam",
  "Jas & Kemeja",
  "Permak",
];

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "kebaya-wisuda",
    title: "Kebaya Modern Wisuda",
    category: "Kebaya",
    src: "/images/kebaya.webp",
    alt: "Hasil jahitan kebaya modern dengan potongan presisi di Djamil Busana Tailor",
    caption:
      "Potongan kebaya modern dengan garis leher rapi, nyaman dikenakan seharian untuk acara wisuda maupun lamaran.",
  },
  {
    id: "seragam-mengajar",
    title: "Baju Mengajar & Seragam Guru",
    category: "Seragam",
    src: "/images/seragam.webp",
    alt: "Hasil jahitan baju mengajar dan seragam guru",
    caption:
      "Seragam kerja dan baju mengajar dengan ukuran konsisten, jahitan kuat, dan sirkulasi udara yang nyaman.",
  },
  {
    id: "jas-formal",
    title: "Jas Formal & Kemeja Kerja",
    category: "Jas & Kemeja",
    src: "/images/jas-kemeja.webp",
    alt: "Hasil jahitan jas formal dan kemeja kerja",
    caption:
      "Struktur bahu tegak dengan jatuhan kain yang bersih untuk tampilan formal di kantor maupun acara resmi.",
  },
  {
    id: "permak-presisi",
    title: "Permak & Penyesuaian Ukuran",
    category: "Permak",
    src: "/images/permak.webp",
    alt: "Hasil permak dan perbaikan pakaian yang rapi",
    caption:
      "Penyesuaian lingkar pinggang, panjang lengan, hingga penggantian resleting tanpa merusak karakter asli pakaian.",
  },
];

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("Semua");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === "Semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portofolio"
      className="border-t border-[#1C1B19]/10 bg-[#F1ECE3] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5C38]">
                Portofolio Terkurasi
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
                Hasil Jahitan &amp; Kerapian Detail
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori portofolio"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 motion-reduce:transition-none ${
                      isActive
                        ? "border-[#1C1B19] bg-[#1C1B19] text-[#FAF8F4]"
                        : "border-[#1C1B19]/15 bg-[#FAF8F4] text-[#5C5852] hover:border-[#7A5C38] hover:text-[#1C1B19]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex h-full flex-col border border-[#1C1B19]/10 bg-[#FAF8F4] text-left transition-colors duration-200 hover:border-[#7A5C38] motion-reduce:transition-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E5DEC9]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={`object-cover object-top transition-transform duration-200 motion-reduce:transition-none ${
                    item.imageClassName ??
                    "group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-[#7A5C38]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1B19]">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#5C5852]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B19]/80 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl border border-[#1C1B19]/20 bg-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup detail foto"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-[#1C1B19]/15 bg-[#FAF8F4] text-[#1C1B19] transition-colors duration-150 hover:border-[#7A5C38] hover:text-[#7A5C38] motion-reduce:transition-none"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#E5DEC9]">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7A5C38]">
                {selectedItem.category}
              </span>
              <h3
                id="lightbox-title"
                className="mt-1 font-serif text-2xl font-semibold text-[#1C1B19]"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
