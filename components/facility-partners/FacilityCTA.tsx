"use client";

import Link from "next/link";
import Button from "../ui/Button";
import Image from "next/image";

export default function FacilityCTA() {
  return (
    <section className="bg-[#FDFBF7]">
      <div className="container mx-auto">
        <div className="py-[46px] md:py-[66px] text-center">
          <div className="px-4 md:px-0 mb-[32px] md:mb-[48px]">
            <div className="relative w-full max-w-[1000px] mx-auto aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-[24px] shadow-[0_12px_40px_rgba(28,42,56,0.08)]">
              <Image
                src="/images/partners.jpg"
                fill
                sizes="(min-width: 1024px) 1000px, 100vw"
                alt="Care partners working together with a facility team"
                className="object-cover object-center"
              />
            </div>
          </div>
          <h2 className="text-[#1C2A38] text-[24px] md:text-[28px] lg:text-[32px] font-poppins font-semibold leading-[120%] mb-[16px]">
            Let&apos;s discuss a partnership
          </h2>
          <p className="text-[#43586C] text-[16px] md:text-[18px] leading-[160%] font-body max-w-[700px] mx-auto mb-[32px]">
            Whether it&apos;s a handful of residents or a facility-wide
            arrangement, we&apos;d love to talk through what would work for your
            team.
          </p>
          <div className="flex items-center justify-center">
            <Link href="/Request-consultation">
              <Button
                style="tertiary"
                type="button"
                css="w-full md:w-auto px-8 text-white"
              >
                Contact Us About a Facility Partnership
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
