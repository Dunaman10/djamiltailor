import Image from "next/image";
import { MessageCircle, Star, Clock, MapPin, Scissors, Ruler } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LocationFooter } from "@/components/LocationFooter";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";

export default function HomePage() {
  const heroWaUrl = getWhatsAppUrl(
    "Halo Djamil Busana Tailor, saya ingin konsultasi jahit."
  );

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#1C1B19]/10 bg-[#FAF8F4]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight text-[#1C1B19] sm:text-xl"
          >
            <Image
              src="/images/logo.jpg"
              alt={`Logo ${BUSINESS.name}`}
              width={36}
              height={36}
              className="h-9 w-9 border border-[#1C1B19]/10 object-cover"
            />
            <span className="hidden sm:inline">{BUSINESS.name}</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-medium text-[#5C5852] md:flex"
          >
            <a
              href="#layanan"
              className="transition-colors hover:text-[#1C1B19] motion-reduce:transition-none"
            >
              Layanan
            </a>
            <a
              href="#portofolio"
              className="transition-colors hover:text-[#1C1B19] motion-reduce:transition-none"
            >
              Portofolio
            </a>
            <a
              href="#lokasi"
              className="transition-colors hover:text-[#1C1B19] motion-reduce:transition-none"
            >
              Lokasi
            </a>
          </nav>

          <a
            href={heroWaUrl}
            className="inline-flex items-center gap-2 border border-[#1C1B19] bg-[#1C1B19] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#7A5C38] hover:bg-[#7A5C38] motion-reduce:transition-none sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero Asimetris */}
        <section className="bg-[#FAF8F4] py-12 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5C38]">
                Pondok Petir, Bojongsari &middot; Berpengalaman Puluhan Tahun
              </p>

              <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#1C1B19] sm:text-5xl lg:text-[3.4rem]">
                Jahitan Presisi untuk Kebaya, Seragam, dan Kemeja Anda
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5852] sm:text-lg">
                Setiap potongan dikerjakan langsung dengan ukuran yang pas di
                badan, jahitan rapi, dan nyaman dikenakan dari pagi hingga
                malam.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <WhatsAppLink
                  href={heroWaUrl}
                  source="hero_cta"
                  className="inline-flex items-center gap-2 border border-[#1C1B19] bg-[#1C1B19] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:border-[#7A5C38] hover:bg-[#7A5C38] motion-reduce:transition-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Konsultasi WhatsApp</span>
                </WhatsAppLink>

                <a
                  href="#portofolio"
                  className="inline-flex items-center border border-[#1C1B19]/20 bg-[#F1ECE3] px-6 py-3.5 text-sm font-medium text-[#1C1B19] transition-colors hover:border-[#7A5C38] motion-reduce:transition-none"
                >
                  Lihat Hasil Jahitan
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1C1B19]/10 pt-6 text-sm text-[#5C5852]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="h-4 w-4 fill-[#7A5C38] text-[#7A5C38]" />
                  <strong className="font-semibold text-[#1C1B19]">
                    {BUSINESS.rating}
                  </strong>{" "}
                  Rating Google
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-4 w-4 text-[#7A5C38]" />
                  Buka {BUSINESS.openingHoursDisplay}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#1C1B19]/15 bg-[#F1ECE3] p-3">
                {/* Ornamen garis jahitan (stitching) */}
                <div className="pointer-events-none absolute inset-3 border border-dashed border-[#7A5C38]/35" />

                {/* Ornamen gunting & meteran di sudut */}
                <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-1.5 border border-[#1C1B19]/10 bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium uppercase tracking-widest text-[#7A5C38]">
                  <Scissors className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Master Tailor</span>
                </div>

                <div className="pointer-events-none absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center border border-[#1C1B19]/10 bg-[#FAF8F4] text-[#7A5C38]">
                  <Ruler className="h-4 w-4" strokeWidth={1.5} />
                </div>

                {/* Foto setengah badan */}
                <div className="relative h-full w-full overflow-hidden bg-[#EAE3D5]">
                  <Image
                    src="/images/hero-owner.webp"
                    alt="Owner Djamil Busana Tailor"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="origin-top scale-[1.32] object-cover object-top"
                  />
                </div>

                {/* Label bawah */}
                <div className="absolute inset-x-5 bottom-5 z-10 border border-[#1C1B19]/10 bg-[#FAF8F4] px-4 py-2.5">
                  <p className="font-serif text-sm font-semibold text-[#1C1B19]">
                    Djamil Busana Tailor
                  </p>
                  <p className="text-xs text-[#5C5852]">
                    Dikerjakan langsung dengan ukuran presisi
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section
          aria-label="Keunggulan dan area layanan"
          className="border-t border-[#1C1B19]/10 bg-[#F1ECE3] py-8"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-3 sm:px-8">
            <div className="flex items-start gap-3">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C38]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1B19]">
                  Rekam Jejak Terpercaya
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5C5852]">
                  Dipercaya pelanggan untuk kebaya acara, baju mengajar, hingga
                  permak harian.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C38]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1B19]">
                  Area Layanan Sekitar
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5C5852]">
                  {BUSINESS.serviceAreas.join(", ")} dan sekitarnya.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C38]" />
              <div>
                <p className="text-sm font-semibold text-[#1C1B19]">
                  Jam Operasional Panjang
                </p>
                <p className="tabular-nums mt-0.5 text-xs leading-relaxed text-[#5C5852]">
                  Buka setiap hari pukul {BUSINESS.openingHoursDisplay}.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection />
        <PortfolioGallery />
        <ProcessSteps />
        <ReviewsSection />
        <FAQAccordion />
      </main>

      <LocationFooter />
      <MobileStickyCTA />
    </>
  );
}
