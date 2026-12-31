"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";

export interface CatalogSlot {
  id: string;
  spanClass: string;
  src?: string;
  alt?: string;
}

const CATALOG_SLOTS: CatalogSlot[] = [
  // Baris 1: 3 kotak sama besar
  {
    id: "slot-1",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-01.jpg",
    alt: "Katalog jahitan gamis bordir ungu",
  },
  {
    id: "slot-2",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-03.jpg",
    alt: "Katalog jahitan blus putih kerah peter pan",
  },
  {
    id: "slot-3",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-04.jpg",
    alt: "Katalog jahitan tunik kemeja biru muda",
  },
  // Baris 2: 1 kotak kecil + 1 kotak lebar
  {
    id: "slot-4",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-05.jpg",
    alt: "Katalog jahitan gamis cokelat aksen garis",
  },
  {
    id: "slot-5",
    spanClass: "col-span-2",
    src: "/images/katalog/katalog-02.jpg",
    alt: "Katalog jahitan kebaya biru muda",
  },
  // Baris 3: 1 kotak lebar + 1 kotak kecil
  {
    id: "slot-6",
    spanClass: "col-span-2",
    src: "/images/katalog/katalog-10.jpg",
    alt: "Katalog jahitan kemeja batik motif klasik",
  },
  {
    id: "slot-7",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-06.jpg",
    alt: "Katalog jahitan kemeja batik hitam kombinasi",
  },
  // Baris 4: 3 kotak sama besar
  {
    id: "slot-8",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-07.jpg",
    alt: "Katalog jahitan gamis brokat merah muda",
  },
  {
    id: "slot-9",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-08.jpg",
    alt: "Katalog jahitan tunik batik kuning oranye",
  },
  {
    id: "slot-10",
    spanClass: "col-span-1",
    src: "/images/katalog/katalog-09.jpg",
    alt: "Katalog jahitan kemeja batik cokelat",
  },
];

export function KatalogGallery() {
  const [selectedSlot, setSelectedSlot] = useState<CatalogSlot | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const timer = window.setTimeout(() => setIsVisible(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="mt-8 grid grid-cols-3 auto-rows-[160px] gap-2 sm:mt-10 sm:auto-rows-[260px] sm:gap-3 md:auto-rows-[340px] md:gap-4 lg:auto-rows-[380px]">
        {CATALOG_SLOTS.map((slot, index) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => setSelectedSlot(slot)}
            aria-label={slot.alt ?? `Lihat detail ${slot.id}`}
            className={`group relative h-full w-full overflow-hidden border border-[#1C1B19]/15 bg-[#F1ECE3] p-1 text-left transition-colors duration-200 hover:border-[#7A5C38] sm:p-1.5 motion-reduce:transition-none ${slot.spanClass}`}
          >
            <div
              className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#E5DEC9]/70 ${
                !isVisible ? "animate-pulse" : ""
              }`}
            >
              {slot.src ? (
                <div
                  style={{ transitionDelay: isVisible ? `${index * 90}ms` : "0ms" }}
                  className={`relative h-full w-full transition-[transform,opacity] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                >
                  <Image
                    src={slot.src}
                    alt={slot.alt ?? "Hasil jahitan Djamil Busana Tailor"}
                    fill
                    quality={80}
                    sizes={
                      slot.spanClass.includes("col-span-2")
                        ? "(max-width: 768px) 66vw, 640px"
                        : "(max-width: 768px) 33vw, 320px"
                    }
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              ) : (
                <ImageIcon
                  className="h-5 w-5 text-[#7A5C38]/40 transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6 motion-reduce:transition-none"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail gambar katalog"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B19]/85 p-4"
          onClick={() => setSelectedSlot(null)}
        >
          <div
            className="relative w-full max-w-3xl border border-[#1C1B19]/20 bg-[#FAF8F4] p-2 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSlot(null)}
              aria-label="Tutup detail gambar"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-[#1C1B19]/15 bg-[#FAF8F4]/95 text-[#1C1B19] transition-colors duration-150 hover:border-[#7A5C38] hover:text-[#7A5C38] motion-reduce:transition-none"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#E5DEC9]/70 sm:aspect-[4/3]">
              {selectedSlot.src ? (
                <Image
                  src={selectedSlot.src}
                  alt={selectedSlot.alt ?? "Detail hasil jahitan Djamil Busana Tailor"}
                  fill
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="object-contain"
                />
              ) : (
                <ImageIcon
                  className="h-12 w-12 text-[#7A5C38]/40"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
