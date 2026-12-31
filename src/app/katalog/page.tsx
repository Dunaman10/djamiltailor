import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { KatalogGallery } from "@/components/KatalogGallery";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export const metadata: Metadata = {
  title: "Katalog Jahitan | Djamil Busana Tailor",
  description:
    "Katalog editorial hasil jahitan kebaya, seragam, kemeja kerja & sehari-hari, serta permak presisi dari Djamil Busana Tailor.",
};

interface CatalogSlot {
  id: string;
  spanClass: string;
  src?: string;
  alt?: string;
}

const CATALOG_SLOTS: CatalogSlot[] = [
  // Baris 1: 3 kotak sama besar
  { id: "slot-1", spanClass: "col-span-1" },
  { id: "slot-2", spanClass: "col-span-1" },
  { id: "slot-3", spanClass: "col-span-1" },
  // Baris 2: 1 kotak kecil + 1 kotak lebar
  { id: "slot-4", spanClass: "col-span-1" },
  { id: "slot-5", spanClass: "col-span-2" },
  // Baris 3: 1 kotak lebar + 1 kotak kecil
  { id: "slot-6", spanClass: "col-span-2" },
  { id: "slot-7", spanClass: "col-span-1" },
  // Baris 4: 3 kotak sama besar
  { id: "slot-8", spanClass: "col-span-1" },
  { id: "slot-9", spanClass: "col-span-1" },
  { id: "slot-10", spanClass: "col-span-1" },
];

export default function KatalogPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#1C1B19]">
      <header className="border-b border-[#1C1B19]/10 bg-[#FAF8F4]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5C5852] transition-colors duration-150 hover:text-[#1C1B19] motion-reduce:transition-none"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Kembali ke Beranda</span>
          </Link>

          <Image
            src="/images/logo.jpg"
            alt={BUSINESS.name}
            width={32}
            height={32}
            className="h-8 w-8 object-contain sm:hidden"
          />
          <span className="hidden font-serif text-base font-semibold tracking-tight text-[#1C1B19] sm:inline">
            {BUSINESS.name}
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5C38]">
            Katalog
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-5xl">
            Arsip Karya Jahitan
          </h1>
        </div>

        <KatalogGallery />

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#1C1B19]/10 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1B19]">
              Ingin Konsultasi Model atau Ukuran?
            </p>
            <p className="mt-1 text-sm text-[#5C5852]">
              Buka setiap hari pukul {BUSINESS.openingHoursDisplay}.
            </p>
          </div>
          <WhatsAppLink
            href={getWhatsAppUrl(
              "Halo Djamil Busana Tailor, saya ingin konsultasi jahitan dari katalog.",
            )}
            source="katalog_cta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#1C1B19] bg-[#1C1B19] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#FAF8F4] transition-colors duration-150 hover:border-[#7A5C38] hover:bg-[#7A5C38] motion-reduce:transition-none"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            <span>Konsultasi WhatsApp</span>
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
