import { Star } from "lucide-react";
import Reveal from "../ui/Reveal";
import type { Review } from "@/utils/supabase/types";

type Props = {
  reviews: Review[];
};

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-[4px]"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={18}
          aria-hidden="true"
          className={
            i < rating
              ? "fill-[#D2A449] text-[#D2A449]"
              : "fill-transparent text-[#D2A449]/40"
          }
        />
      ))}
    </div>
  );
}

export default function Reviews({ reviews }: Props) {
  if (reviews.length === 0) return null;

  return (
    <section className="bg-[#FDFBF7]">
      <div className="container mx-auto px-4 md:px-0">
        <div className="py-[48px] md:py-[66px]">
          <p className="text-[#D2A449] text-[16px] md:text-[18px] lg:text-[20px] font-body leading-[100%] text-center font-semibold">
            Reviews
          </p>
          <h2 className="font-poppins text-[24px] md:text-[28px] lg:text-[39px] leading-[160%] text-center font-semibold text-[#1C2A38] mb-[8px] md:mb-[16px]">
            What Families Say About Us
          </h2>
          <p className="font-body text-[18px] leading-[160%] text-[#43586C] max-w-[700px] mx-auto text-center mb-[32px] md:mb-[48px]">
            Kind words from the families and older adults we support across
            Dublin.
          </p>

          <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3 px-0 xl:px-8">
            {reviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 100}>
                <figure className="flex h-full flex-col rounded-[16px] border border-[#E8E1D3] bg-white p-[24px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_12px_28px_0px_#00000014] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <Stars rating={review.rating} />
                  <blockquote className="mt-[16px] mb-[24px] font-body text-[16px] leading-[160%] text-[#43586C]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto border-t border-dotted border-[#D2A449] pt-[16px]">
                    <p className="font-poppins text-[16px] font-semibold text-[#1C2A38]">
                      {review.name}
                    </p>
                    {review.relation && (
                      <p className="font-body text-[14px] text-[#43586C]">
                        {review.relation}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
