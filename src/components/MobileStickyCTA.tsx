import { MessageCircle } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function MobileStickyCTA() {
  const waUrl = getWhatsAppUrl(
    "Halo Djamil Busana Tailor, saya ingin konsultasi jahit."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1C1B19]/15 bg-[#FAF8F4] px-4 py-3 md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-serif text-sm font-semibold text-[#1C1B19]">
            {BUSINESS.name}
          </p>
          <p className="tabular-nums text-xs text-[#5C5852]">
            Buka {BUSINESS.openingHoursDisplay}
          </p>
        </div>

        <WhatsAppLink
          href={waUrl}
          source="mobile_sticky_cta"
          className="inline-flex shrink-0 items-center gap-2 border border-[#1C1B19] bg-[#1C1B19] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#7A5C38] hover:bg-[#7A5C38] motion-reduce:transition-none"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chat WhatsApp</span>
        </WhatsAppLink>
      </div>
    </div>
  );
}
