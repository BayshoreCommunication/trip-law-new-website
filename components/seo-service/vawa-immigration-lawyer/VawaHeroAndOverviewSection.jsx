"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { bitter } from "@/lib/fonts";
import { VAWA_IMAGE_METADATA } from "./vawaImagesMeta";

const guidanceFacts = [
  {
    text: "Attorney: Hardam Tripathi, Esq.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    ),
  },
  {
    text: "Practice: U.S. Immigration and Nationality Law",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 21V10M5 21V10M3 10l9-7 9 7M4 21h16M9 21v-7a1 1 0 011-1h4a1 1 0 011 1v7"
      />
    ),
  },
  {
    text: "Education: Juris Doctor, Western Michigan University",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422A12.083 12.083 0 0118 20.055M12 14l-6.16-3.422A12.083 12.083 0 006 20.055"
      />
    ),
  },
  {
    text: "Additional Education: Master of Policy, University of Florida",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    ),
  },
  {
    text: "Office Location: Lakeland, Florida",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </>
    ),
  },
  {
    text: "Phone: (863) 599-6735",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    ),
  },
];

export function VawaHeroSection() {
  const { heroBg } = VAWA_IMAGE_METADATA;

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
                  Confidential Legal Guidance for Survivors Seeking Immigration
                  Protection
                </span>
                <div className="h-[3px] w-16 bg-red-700 rounded-full" />
              </div>

              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] mb-6 ${bitter.className}`}
              >
                VAWA Immigration Lawyer Near Me in Lakeland, FL
              </h1>

              <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mb-4">
                If you experienced abuse by a U.S. citizen or lawful permanent
                resident spouse or parent, or a U.S. citizen adult child, you
                may have an option to pursue immigration protection through the
                Violence Against Women Act (VAWA).
              </p>

              <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mb-6">
                Trip Law, P.A. assists eligible individuals with VAWA
                self-petitions and related immigration matters.{" "}
                <Link
                  href="/about"
                  className="font-semibold text-white underline decoration-red-500 underline-offset-4 hover:text-red-300"
                >
                  Hardam Tripathi, Esq.
                </Link>{" "}
                handles U.S. immigration and nationality law matters. Our team
                can review your circumstances, explain the eligibility
                requirements, and discuss the steps involved in preparing a Form
                I-360 petition.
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
                <h2
                  className={`text-xl sm:text-2xl font-bold text-white mb-5 ${bitter.className}`}
                >
                  Immigration Guidance From Trip Law
                </h2>
                <div className="flex flex-col divide-y divide-slate-800/80">
                  {guidanceFacts.map((fact, idx) => (
                    <div
                      key={fact.text}
                      className={`flex items-center gap-5 ${
                        idx === 0
                          ? "pb-4"
                          : idx === guidanceFacts.length - 1
                            ? "pt-4"
                            : "py-4"
                      }`}
                    >
                      <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-red-700/10 border border-red-700/30">
                        <svg
                          className="w-5 h-5 text-red-700"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {fact.icon}
                        </svg>
                      </div>
                      <span className="text-white font-medium text-sm sm:text-base tracking-wide">
                        {fact.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="w-full py-8 lg:py-10 bg-[#F1F5FA] border-b border-slate-200">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2
                className={`text-2xl sm:text-3xl font-bold text-[#0B1829] mb-2 ${bitter.className}`}
              >
                Request a Confidential VAWA Consultation
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Looking for a vawa immigration lawyer near me? You can contact
                Trip Law to discuss your immigration concerns and ask about
                possible VAWA options.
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
