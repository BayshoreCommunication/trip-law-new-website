import Image from "next/image";
import React from "react";
import SectionLayout from "../shared/SectionLayout";
import CardMotion from "../motion/CardMotion";
import { bitter } from "@/lib/fonts";

const obligations = [
  {
    src: "/assets/home/one.png",
    width: 100,
    height: 102,
    alt: "Free no-obligation consultation icon",
    line1: "FREE NO-OBLIGATION",
    line2: "CONSULTATION",
  },
  {
    src: "/assets/home/two.png",
    width: 100,
    height: 102,
    alt: "Superior consultation icon",
    line1: "SUPERIOR",
    line2: "CONSULTATION",
  },
  {
    src: "/assets/home/three.png",
    width: 105,
    height: 97,
    alt: "Aggressive advocacy icon",
    line1: "AGGRESSIVE",
    line2: "ADVOCACY",
  },
  {
    src: "/assets/home/four.png",
    width: 108,
    height: 109,
    alt: "Payment plan options icon",
    line1: "PAYMENT PLAN",
    line2: "OPTIONS",
  },
];

const TripLawObligation = () => {
  return (
    <SectionLayout bg="bg-[#F1F5FA]">
      <div>
        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 1.1,
            },
          }}
          initial={{
            opacity: 0,
            y: 100,
          }}
        >
          <h2
            className={`text-stone-950 font-bold text-3xl md:text-5xl mt-0 mb-5 text-center ${bitter.className}`}
          >
            TRIP LAW OBLIGATION TO YOU
          </h2>

          <p className="text-base text-stone-950 text-center">
            Our firm is focused on the client&apos;s demands for an exceptional
            legal service <br />
            model that provides value, quality, and exemplary client service.
          </p>
        </CardMotion>
        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 1.1,
            },
          }}
          initial={{
            opacity: 0,
            y: 100,
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-start mt-16">
            {obligations.map((item) => (
              <div key={item.line1}>
                <div className="bg-[#1B2639] p-6 rounded-xl w-[120px] h-[120px] flex items-center justify-center mx-auto transition-transform duration-200 hover:scale-110 active:scale-95">
                  <Image
                    width={item.width}
                    height={item.height}
                    src={item.src}
                    alt={item.alt}
                    className="w-[72px] h-auto"
                  />
                </div>
                <h3
                  className={`text-stone-950 font-bold text-xl mt-5 mb-0 text-center ${bitter.className}`}
                >
                  {item.line1} <br />
                  {item.line2}
                </h3>
              </div>
            ))}
          </div>
        </CardMotion>
      </div>
    </SectionLayout>
  );
};

export default TripLawObligation;
