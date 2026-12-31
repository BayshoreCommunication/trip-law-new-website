"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { WAIVER_FAQS, WAIVER_IMAGE_METADATA } from "./waiverImagesMeta";

const testimonials = [
  {
    name: "Ana Carolina",
    text: "I have had a great experience with Trip Law so far! My application is still processing, but they have been professional, timely, and dedicated throughout the process. You can tell they have a lot of experience and knowledge about what they do, and I would recommended them to any and all who need help with visas, green cards, naturalization, etc.",
  },
  {
    name: "Chandara Chea",
    text: "Trip and his team has been professional in helping both my sister in law and mom’s immigration case. Overall, the firm is very knowledgeable and professional in all they do. Miscommunication happens from time to time but overall I am satisfied with the service. My sister in law has successfully passed her interview and will be heading to the US in the near future. Next up is my mom’s case. Hopefully the same outcome will follow through. Thank you for your help thus far.",
  },
  {
    name: "tanjia mou",
    text: "I’m very grateful to Mr.Trip and his team for their support throughout my IR-1 visa process.They were always professional, patient and attentive providing video guidance and helping me prepare for my interview.They carefully ensured all my documents were in order and kept me informed at every step.I truly appreciate their dedication and highly recommend Mr.Trip for anyone seeking assistance with immigration matters.",
  },
  {
    name: "Samuel Bissu",
    text: "Attorney Tripathy helped me and my family get an E-2 visa. Every step of the way we were successful because of Trip’s attention to detail on every form we sent.",
    secondText: "He got the job done!",
  },
  {
    name: "Chintan Patel",
    text: "Working with Trip and his team, has been the best decision by far! The team is very professional, always on point, paying attention to the details and were always anticipating my needs. Anytime I had a question or needed some clarity they were always available quickly by phone or email.",
  },
];

export function WaiverOfficeLocationSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-center text-center mb-8">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight mb-4 ${bitter.className}`}
          >
            Trip Law&apos;s Main Office
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-xl border border-slate-200 min-h-[360px]">
            <iframe
              title="Trip Law Lakeland Main Office Location Map"
              src="https://maps.google.com/maps?q=5304+Florida+Ave+S+Ste.+406-I,+Lakeland,+FL+33813,+United+States&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "360px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

          <div className="lg:col-span-5 bg-[#0B1829] text-white rounded-3xl p-6 sm:p-9 shadow-xl border border-slate-800 flex flex-col justify-center space-y-4">
            <h3 className={`text-2xl sm:text-3xl font-bold text-white ${bitter.className}`}>
              Office Address:
            </h3>
            <p className="text-slate-200 text-base leading-relaxed">
              5304 Florida Ave S Ste. 406-I, Lakeland, FL 33813, United States
            </p>
            <p className="text-slate-200 text-base leading-relaxed">
              Phone: (863) 599-6735
            </p>
            <p className="text-slate-200 text-base leading-relaxed">
              Email:{" "}
              <a
                href="mailto:info@trip-law.com"
                className="underline decoration-red-400 underline-offset-4 hover:text-red-300"
              >
                info@trip-law.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverTestimonialsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Clients Say About Trip Law
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
              >
                <p className={`font-bold text-[#0B1829] text-lg ${bitter.className}`}>
                  {t.name}
                </p>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t.text}
                </p>
                {t.secondText && (
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {t.secondText}
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 text-slate-600 text-sm sm:text-base italic leading-relaxed text-center max-w-4xl mx-auto">
            Disclaimer: Past results do not guarantee a similar outcome. Every
            immigration case is unique and depends on its specific facts,
            history, and circumstances.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WaiverFinalCtaSection() {
  const { consultation } = WAIVER_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#0B1829] text-white">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight ${bitter.className}`}
            >
              Get Legal Guidance Before Your Next Immigration Step
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              An inadmissibility issue can affect your plans to enter the United
              States, receive a visa, or obtain permanent residence. The right
              waiver depends on your immigration history and the legal ground
              involved.
            </p>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              If you have a consular interview coming up, a previous removal
              order, or an inadmissibility issue and need an immigration waiver
              lawyer near me to address it, arrange a consultation with Trip Law
              before making travel or filing decisions.
            </p>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Contact Trip Law, P.A. to discuss your situation with Hardam
              Tripathi, Esq. Call (863) 599-6735 or email info@trip-law.com to
              request a consultation.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Disclaimer: The information on this page is for general
              informational purposes only and does not constitute legal advice.
              Contacting Trip Law, P.A., calling, emailing, or requesting a
              consultation does not establish an attorney-client relationship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="tel:+18635996735"
                className="inline-flex items-center justify-center px-8 py-4 bg-red-700 hover:bg-red-800 text-white font-bold text-sm sm:text-base tracking-wider uppercase rounded-md sm:rounded-full transition-colors"
              >
                Call (863) 599-6735
              </a>
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold text-sm sm:text-base tracking-wider uppercase rounded-md sm:rounded-full transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-2xl border border-white/15">
              <Image
                src={consultation.src}
                alt={consultation.alt}
                title={consultation.title}
                data-description={consultation.description}
                width={consultation.width}
                height={consultation.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Frequently Asked Questions About Immigration Waivers
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full mx-auto" />
          </div>

          <div className="space-y-4">
            {WAIVER_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `waiver-faq-panel-${idx}`;
              const btnId = `waiver-faq-btn-${idx}`;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-inset"
                    >
                      <span className={`text-base sm:text-lg font-bold text-[#0B1829] ${bitter.className}`}>
                        {faq.question}
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className={`w-5 h-5 text-red-700 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 9l6 6 6-6"
                        />
                      </svg>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 pb-5 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-3"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
