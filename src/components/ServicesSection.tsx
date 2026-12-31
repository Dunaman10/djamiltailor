import { ArrowUpRight, Scissors, Shirt, Sparkles, Ruler } from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "@/lib/business";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Reveal } from "@/components/Reveal";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "jahit-kebaya": <Sparkles className="h-5 w-5 text-[#7A5C38]" strokeWidth={1.5} />,
  "baju-mengajar-seragam": <Shirt className="h-5 w-5 text-[#7A5C38]" strokeWidth={1.5} />,
  "kemeja": <Ruler className="h-5 w-5 text-[#7A5C38]" strokeWidth={1.5} />,
  "permak-perbaikan": <Scissors className="h-5 w-5 text-[#7A5C38]" strokeWidth={1.5} />,
};

export function ServicesSection() {
  return (
    <section
      id="layanan"
      className="border-t border-[#1C1B19]/10 bg-[#FAF8F4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl md:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5C38]">
              Layanan Inti
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
              Jahitan Presisi untuk Setiap Kebutuhan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5852]">
              Dikerjakan langsung dengan ketelitian tinggi untuk kenyamanan dan
              kerapian busana Anda.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 60}>
              <article className="flex h-full flex-col justify-between border border-[#1C1B19]/10 bg-[#F1ECE3] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#1C1B19]/10 bg-[#FAF8F4]">
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <span className="tabular-nums text-xs font-semibold tracking-widest text-[#7A5C38]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1C1B19]">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C1B19]/10 pt-4">
                  <WhatsAppLink
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    source={`service_${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1B19] underline decoration-[#7A5C38]/50 underline-offset-4 transition-colors duration-150 hover:text-[#7A5C38] motion-reduce:transition-none"
                  >
                    <span>Konsultasi {service.category}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </WhatsAppLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
