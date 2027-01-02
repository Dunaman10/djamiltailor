import { MapPin, Clock, Phone, Star, ExternalLink } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function LocationFooter() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${BUSINESS.coordinates.lat},${BUSINESS.coordinates.lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <footer
      id="lokasi"
      className="border-t border-[#1C1B19]/10 bg-[#1C1B19] pb-24 pt-16 text-[#FAF8F4] md:pb-14 md:pt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A97E]">
                Lokasi &amp; Kontak
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FAF8F4]">
                {BUSINESS.name}
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#FAF8F4]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A97E]" />
                <p className="leading-relaxed">{BUSINESS.address}</p>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#C8A97E]" />
                <p className="tabular-nums">
                  Setiap hari, {BUSINESS.openingHoursDisplay}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C8A97E]" />
                <WhatsAppLink
                  href={getWhatsAppUrl(
                    "Halo Djamil Busana Tailor, saya ingin menanyakan lokasi dan jam buka."
                  )}
                  source="footer_phone"
                  className="tabular-nums underline decoration-[#FAF8F4]/30 underline-offset-4 hover:text-[#C8A97E]"
                >
                  {BUSINESS.phoneDisplay}
                </WhatsAppLink>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#FAF8F4] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#1C1B19] transition-colors hover:border-[#C8A97E] hover:bg-[#C8A97E] motion-reduce:transition-none"
              >
                <span>Rute Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={BUSINESS.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#FAF8F4]/25 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:border-[#C8A97E] hover:text-[#C8A97E] motion-reduce:transition-none"
              >
                <Star className="h-4 w-4" />
                <span>Tulis Ulasan</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden border border-[#FAF8F4]/15 bg-[#2A2825]">
              <iframe
                title={`Peta lokasi ${BUSINESS.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#FAF8F4]/10 pt-6 text-xs text-[#FAF8F4]/60 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BUSINESS.name}. Dibuat oleh{" "}
            <a
              href="https://syarifhidayatullah.net"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#FAF8F4]/30 underline-offset-4 transition-colors hover:text-[#C8A97E]"
            >
              Syarif Hidayatullah
            </a>
            .
          </p>
          <p className="tabular-nums">
            Rating Google {BUSINESS.rating} &middot; {BUSINESS.openingHoursDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
