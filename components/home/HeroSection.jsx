import React from "react";
import SectionLayout from "../shared/SectionLayout";
import { bitter } from "@/lib/fonts";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="relative mt-[70px] md:overflow-hidden">
      <div className="relative h-[480px] md:h-[800px] bg-[#1B2639]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/home/optimized/trip-low-hero-bg.webp"
            type="image/webp"
          />
          <img
            src="/assets/home/optimized/trip-low-hero-bg-for-mobile.webp"
            alt="Trip Law Immigration Attorney Hardam Tripathi, Esq."
            width={768}
            height={320}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover z-10"
          />
        </picture>

        <div className="absolute inset-0 z-20 flex items-center my-0">
          <SectionLayout>
            <div className="grid items-center grid-cols-1 md:grid-cols-3">
              <div className="col-span-2">
                <p className="text-xl font-black text-center text-red-700 md:text-3xl md:text-left">
                  Giving You Advices That Matters
                </p>
                <hr className="h-[2px] my-2 bg-red-700 border-0 w-20 mx-auto md:mx-0" />
                <h1
                  className={`text-[50px] md:text-[90px] font-[800] text-white text-center md:text-left leading-tight tracking-normal ${bitter.className}`}
                >
                  Hardam Tripathi, Esq.
                </h1>
                <p className="mt-4 text-center text-white text-md md:text-lg md:mt-5 md:text-left">
                  Connecting Families To Their Immigration Dream
                </p>

                <div className="flex justify-center mt-5 md:mt-8 md:justify-start">
                  <Link
                    className="flex items-center justify-center px-2 py-2 mb-2 text-sm font-medium text-white uppercase bg-red-700 hover:bg-red-800 md:text-lg md:px-8 me-3 md:me-6"
                    href="/appointment"
                  >
                    Consultation
                  </Link>
                  <a
                    href="tel:+18635996735"
                    className="flex items-center justify-center px-2 py-2 mb-2 text-sm font-medium text-white border border-white bg-none hover:bg-red-800 md:text-lg md:px-8 me-0 md:me-6"
                  >
                    (863)-599-6735
                  </a>
                </div>
              </div>
            </div>
          </SectionLayout>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
