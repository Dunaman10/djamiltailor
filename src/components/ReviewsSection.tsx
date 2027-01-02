import { Star, ExternalLink } from "lucide-react";
import { BUSINESS, MANUAL_REVIEWS } from "@/lib/business";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  const reviews = MANUAL_REVIEWS.filter((review) => review.rating >= 4);

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section
      id="ulasan"
      className="border-t border-[#1C1B19]/10 bg-[#FAF8F4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5C38]">
                Ulasan Google Maps
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
                Kata Pelanggan Kami
              </h2>
            </div>

            <a
              href={BUSINESS.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 border border-[#1C1B19]/20 bg-[#F1ECE3] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#1C1B19] transition-colors duration-150 hover:border-[#7A5C38] motion-reduce:transition-none"
            >
              <span>Tulis Ulasan</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={`${review.authorName}-${index}`} delayMs={index * 70}>
              <article className="flex h-full flex-col justify-between border border-[#1C1B19]/10 bg-[#F1ECE3]/60 p-6">
                <div>
                  <div
                    className="flex items-center gap-1 text-[#7A5C38]"
                    aria-label={`Rating ${review.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: Math.round(review.rating) }).map(
                      (_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-current"
                          strokeWidth={1.5}
                        />
                      ),
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#1C1B19]">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C1B19]/10 pt-4 text-xs text-[#5C5852]">
                  <p className="font-semibold text-[#1C1B19]">
                    {review.authorName}
                  </p>
                  {review.relativeTime && (
                    <p className="mt-0.5">{review.relativeTime}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
