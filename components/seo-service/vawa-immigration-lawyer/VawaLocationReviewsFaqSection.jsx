"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { VAWA_IMAGE_METADATA } from "./vawaImagesMeta";

const testimonials = [
  {
    name: "Chintan Patel",
    text: "Working with Trip and his team has been the best decision by far! The team is very professional, always on point, paying attention to the details and always anticipating my needs. Anytime I had a question or needed some clarity they were always available quickly by phone or email.",
  },
  {
    name: "Mike Gruer Sullivan",
    text: 'Hardam Tripathi is my legal "goto." I don\'t do anything without running it by him. He and his firm have guided me through some very tricky times and I have always come out ahead, no doubt, due to the outstanding guidance I have received from Trip Law. Hardam has earned all my respect and business.',
  },
  {
    name: "Chandara Chea",
    text: "Trip and his team have been professional in helping both my sister in law and mom’s immigration case. Overall, the firm is very knowledgeable and professional in all they do. Miscommunication happens from time to time but overall I am satisfied with the service. My sister in law has successfully passed her interview and will be heading to the US in the near future. Next up is my mom’s case. Hopefully the same outcome will follow through. Thank you for your help thus far.",
  },
  {
    name: "Michael McClelland",
    text: "I want to Thank Trip for all he has done in helping get my Application For Permanent Residence Approved by The U.S. Immigration Service. I was dealt with in a very friendly, caring way by Trip. He explained all the procedures to me, fully and in a very friendly way, regarding my Application and Encouraged me through all the form filling. I would recommend Trip to anyone going through an Immigration situation. Thank you Trip for your friendship and support. Mike McClelland Bartow Florida.",
  },
];

const faqs = [
  {
    question: "Can I file a VAWA petition if my spouse does not know about it?",
    answer:
      "Yes. A VAWA self-petitioner can file Form I-360 without the abusive spouse's knowledge or consent. USCIS also applies special confidentiality protections to VAWA filings.",
  },
  {
    question: "Can I file under VAWA after getting divorced?",
    answer:
      "Some former spouses may remain eligible if they meet the applicable requirements. The petition must be filed within two years after the divorce, the divorce must have a connection to the abuse, and you generally must not remarry before Form I-360 is approved.",
  },
  {
    question: "Can I include my children in my VAWA case?",
    answer:
      "Unmarried children under age 21 may generally be included as derivative beneficiaries if you are filing as an abused spouse or an abused child self-petitioner. However, under INA § 204(a)(1)(A)(vii), abused parent self-petitioners cannot include derivative children on their Form I-360. Because age-out protections and family circumstances vary, an individual eligibility review can confirm whether a child qualifies to be included.",
  },
  {
    question: "Can I receive work authorization through a VAWA case?",
    answer:
      "Some VAWA applicants may qualify for employment authorization, depending on the status of the petition and their eligibility for related immigration benefits. Filing Form I-360 alone does not automatically grant permission to work.",
  },
  {
    question: "Does a VAWA approval automatically give me a Green Card?",
    answer:
      "No. Approval of Form I-360 establishes the relevant immigrant classification, but you must also meet the requirements for lawful permanent residence. Some applicants may file Form I-485 when a visa is available and other conditions are met.",
  },
];

export function VawaOfficeLocationSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-center text-center mb-8">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight mb-4 ${bitter.className}`}
          >
            Our Office Location
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-xl border border-slate-200 min-h-[360px]">
            <iframe
              title="Trip Law Lakeland Main Office Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.5188612151624!2d-81.95662768493196!3d27.97805598268153!2m3!1f0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dd396b27e1d5eb%3A0x6b7fa579294e5e41!2s1820%20Florida%20Ave%20S%20ste%20c%2C%20Lakeland%2C%20FL%2033803!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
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
              Lakeland Main Office
            </h3>
            <p className="text-slate-200 text-base leading-relaxed">
              1820 Florida Ave S, Ste. C, Lakeland, FL 33803
            </p>
            <p className="text-slate-200 text-base leading-relaxed">
              Phone: (863) 599-6735
            </p>
            <p className="text-slate-200 text-base leading-relaxed">
              Email:{" "}
              <a
                href="mailto:info@triplaw.com"
                className="underline decoration-red-400 underline-offset-4 hover:text-red-300"
              >
                info@triplaw.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VawaTestimonialsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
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
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3"
              >
                <p className={`font-bold text-[#0B1829] text-lg ${bitter.className}`}>
                  {t.name}
                </p>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t.text}
                </p>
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

export function VawaFinalCtaSection() {
  const { consultation } = VAWA_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#0B1829] text-white">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight ${bitter.className}`}
            >
              Talk With Trip Law About Your VAWA Immigration Options
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              If abuse by a qualifying family member has affected your safety or
              immigration situation, you may have questions about eligibility,
              evidence, confidentiality, or your next immigration step. Trip Law
              can review your circumstances, explain the self-petition process,
              and discuss the services available for your case. Call (863)
              599-6735.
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

export function VawaFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Frequently Asked Questions About VAWA
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full mx-auto" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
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
                    <div className="px-5 pb-5 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-3">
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
