"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { bitter } from "@/lib/fonts";
import { WAIVER_IMAGE_METADATA } from "./waiverImagesMeta";

const NumberCounter = ({ target = 15, suffix = "+", duration = 1800 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;

    const incrementTime = Math.max(Math.floor(duration / end), 20);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

const waiverFacts = [
  "Some waivers are available before an immigrant visa interview, while others follow an official inadmissibility finding.",
  "An approved waiver and an approved visa are separate decisions.",
  "Federal waiver requirements apply throughout the United States, regardless of the state where you live.",
];

export function WaiverHeroSection() {
  const { heroBg } = WAIVER_IMAGE_METADATA;

  return (
    <>
      <section className="relative w-full min-h-[700px] lg:min-h-[820px] flex items-center justify-center bg-slate-950 text-white overflow-hidden py-8 lg:py-16 mt-[70px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBg.src}
            alt={heroBg.alt}
            title={heroBg.title}
            data-description={heroBg.description}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#061224]/85 to-[#030914]/90 md:bg-gradient-to-r md:from-[#040B17]/95 md:via-[#081427]/85 md:to-black/40" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7 flex flex-col items-start text-left"
            >
              <div className="flex flex-col items-start gap-2.5 mb-5">
                <span className="text-red-500 font-bold text-xs sm:text-sm md:text-base tracking-widest uppercase">
                  Legal Help With U.S. Waivers of Inadmissibility
                </span>
                <div className="h-[3px] w-16 bg-red-700 rounded-full" />
              </div>

              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] mb-6 ${bitter.className}`}
              >
                Immigration Waiver Lawyer Near Me
              </h1>

              <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mb-4">
                An immigration waiver is a legal request for the U.S. government
                to excuse a specific issue preventing you from entering the
                country or receiving an immigration benefit. If a visa overstay,
                previous removal, criminal record, or mistake on an earlier
                application has put your plans on hold, you may still have legal
                options.
              </p>

              <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mb-6">
                If you&apos;ve been searching for an immigration waiver lawyer
                near me, our attorney, Hardam Tripathi, Esq., at Trip Law, P.A.,
                can review your immigration history and explain which legal
                options may be available. We assist clients preparing for visa
                interviews abroad and people facing immigration barriers to
                joining or remaining with their families in the United States.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
                <Link
                  href="/appointment"
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-red-700 hover:bg-red-800 text-white font-bold text-sm sm:text-base tracking-wider uppercase rounded-md sm:rounded-full shadow-xl shadow-red-900/30 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <svg
                    className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>SCHEDULE CONSULTATION</span>
                </Link>

                <a
                  href="tel:+18635996735"
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent hover:bg-red-700/20 text-white border-2 border-red-700 hover:border-red-600 font-bold text-sm sm:text-base tracking-wider uppercase rounded-md sm:rounded-full transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <svg
                    className="w-5 h-5 text-red-700 group-hover:text-white transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>(863) 599-6735</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-5 w-full"
            >
              <div className="bg-[#091424]/95 backdrop-blur-xl border border-slate-700/70 hover:border-red-700/60 rounded-2xl p-6 sm:p-9 shadow-2xl shadow-black/80 transition-all duration-300">
                <div className="flex flex-col divide-y divide-slate-800/80">
                  <div className="flex items-center gap-5 pb-6">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-red-700/10 border border-red-700/30">
                      <svg
                        className="w-6 h-6 sm:w-7 sm:h-7 text-red-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 15a4 4 0 100-8 4 4 0 000 8z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 19l-2.5 2.5L10 18.5M12 19l2.5 2.5L14 18.5"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.3 8.3a8 8 0 000 7.4M17.7 8.3a8 8 0 010 7.4"
                        />
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span
                        className={`text-3xl sm:text-4xl font-bold text-red-500 ${bitter.className}`}
                      >
                        <NumberCounter target={15} suffix="+" />
                      </span>
                      <span className="text-white font-medium text-base sm:text-lg tracking-wide">
                        Years Experience
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 py-5">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-red-700/10 border border-red-700/30">
                      <svg
                        className="w-6 h-6 text-red-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 14l-2 3h4l-2-3z"
                        />
                      </svg>
                    </div>
                    <span className="text-white font-medium text-base sm:text-lg tracking-wide">
                      Attorney-Led Cases
                    </span>
                  </div>

                  <div className="flex items-center gap-5 py-5">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-red-700/10 border border-red-700/30">
                      <svg
                        className="w-6 h-6 text-red-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 21V10M5 21V10M3 10l9-7 9 7M4 21h16M9 21v-7a1 1 0 011-1h4a1 1 0 011 1v7"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 10h8"
                        />
                      </svg>
                    </div>
                    <span className="text-white font-medium text-base sm:text-lg tracking-wide">
                      USCIS Interview Support
                    </span>
                  </div>

                  <div className="flex items-center gap-5 pt-5">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-red-700/10 border border-red-700/30">
                      <svg
                        className="w-6 h-6 text-red-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 4h10l1 4 3 2v6l-2 4-4 1-1-4-3-1-1-4-3-1V4z"
                        />
                        <circle cx="12" cy="11" r="1.5" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-white font-medium text-base sm:text-lg tracking-wide">
                      Florida Immigration Practice
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="w-full py-10 lg:py-12 bg-[#F1F5FA] border-b border-slate-200">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2
                className={`text-2xl sm:text-3xl font-bold text-[#0B1829] mb-2 ${bitter.className}`}
              >
                Tell Us About Your Immigration Waiver Case
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Do you have a notice from USCIS or a U.S. embassy? Tell us which
                immigration benefit you are seeking and what problem has come
                up. We can arrange a consultation to discuss the issue.
              </p>
            </div>
            <Link
              href="/appointment"
              className="flex-shrink-0 inline-flex items-center justify-center px-7 py-3.5 bg-red-700 hover:bg-red-800 text-white font-bold text-sm sm:text-base tracking-wider uppercase rounded-md sm:rounded-full shadow-lg transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function WaiverWhatIsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-5">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            What Is an Immigration Waiver?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            A waiver addresses a legal barrier called inadmissibility. Under
            Section 212(a) of the Immigration and Nationality Act (INA), certain
            circumstances can prevent someone from receiving a U.S. visa,
            entering the country, or becoming a lawful permanent resident.
          </p>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            You might first learn about inadmissibility when a U.S. embassy
            issues a visa refusal notice or U.S. Citizenship and Immigration
            Services (USCIS) raises an issue during your Green Card application.
            Some people discover the problem much earlier, when they begin
            reviewing their immigration history.
          </p>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Even an approved family petition establishes only part of your
            immigrant visa eligibility. If you are seeking a{" "}
            <Link
              href="/services/green-card-through-marriage"
              className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
            >
              Green Card through marriage
            </Link>
            , you must also meet the admission requirements.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm">
            <p className="text-slate-900 font-semibold text-base sm:text-lg mb-3">
              Here are three important facts about immigration waivers:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 text-sm sm:text-base leading-relaxed">
              {waiverFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
