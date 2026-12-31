import React from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { BOND_IMAGE_METADATA } from "./bondImagesMeta";

const whyContactItems = [
  {
    title: "Federal Immigration Law Practice",
    body: "Immigration detention and removal proceedings operate under federal law. Attorney Hardam Tripathi practices U.S. immigration and nationality law and is admitted to the Wisconsin and District of Columbia bars.",
  },
  {
    title: "Review of Detention and Bond Eligibility",
    body: "A bond hearing is only available when the applicable law gives the immigration judge authority to review detention. Trip Law can review the custody information and explain the legal questions relevant to the case.",
  },
  {
    title: "Evidence-Based Case Preparation",
    body: "Family records, employment information, residential documents, criminal court dispositions, and sponsor letters may all matter. The team can discuss which records are relevant to the person's circumstances.",
  },
  {
    title: "Attention to Related Immigration Proceedings",
    body: "A bond decision addresses custody. The removal case remains a separate matter. The legal strategy should account for both proceedings and any related immigration applications or defenses.",
  },
  {
    title: "Lakeland Office and Statewide Service",
    body: "Trip Law operates from Lakeland, Florida, and advertises immigration services across the United States. Families in Polk County and other Florida communities can contact the office about their immigration concerns.",
  },
  {
    title: "Free Initial Consultation",
    body: "Trip Law advertises a free, no-obligation consultation. Call the office to explain the detention situation and ask about the available representation options.",
  },
];

const differentRows = [
  {
    question: "Do you focus on U.S. immigration law?",
    info: "Yes. Hardam Tripathi practices U.S. immigration and nationality law under federal jurisdiction.",
  },
  {
    question: "Can I consult with Hardam Tripathi, Esq.?",
    info: "Trip Law offers consultations with Attorney Hardam Tripathi.",
  },
  {
    question: "Is an initial consultation available?",
    info: "The firm advertises a free, no-obligation consultation.",
  },
  {
    question: "Does the firm offer payment options?",
    info: "Trip Law lists payment plan options among its client service offerings.",
  },
  {
    question: "Is the attorney involved in immigration law organizations?",
    info: "Trip Law identifies Hardam Tripathi as an active member of the American Immigration Lawyers Association (AILA).",
  },
  {
    question: "Does the firm serve clients outside Lakeland?",
    info: "Yes. The firm states it handles federal immigration matters across the United States.",
  },
];

const caseGroups = [
  {
    title: "Deportation and Removal Defense",
    items: [
      "Immigration Bond Hearings",
      "Master Calendar Hearings",
      "Individual Hearings",
      { label: "Immigration Waivers", href: "/immigration-waiver-lawyer" },
    ],
  },
  {
    title: "Family-Based Immigration",
    items: [
      {
        label: "Green Card Through Marriage",
        href: "/immigration-lawyer-for-marriage-based-green-card",
      },
      "Green Card Through Immediate Relative",
      "Green Card Through Consular Processing",
      {
        label: "Naturalization and Citizenship",
        href: "/immigration-lawyer-for-citizenship-lakeland",
      },
    ],
  },
  {
    title: "Employment-Based Immigration",
    items: [
      { label: "H-1B Visa", href: "/h1b-visa-lawyer" },
      { label: "L-1 Visa", href: "/immigration-lawyer-for-l1-visa" },
      { label: "O-1 Visa", href: "/immigration-lawyer-for-o1-visa" },
      { label: "EB-1 Visa", href: "/eb1-visa-lawyer-florida" },
      { label: "EB-2 Visa", href: "/eb2-green-card-lawyer" },
      { label: "EB-3 Visa", href: "/eb3-visa-lawyer" },
      { label: "E-2 Treaty Investor Visa", href: "/e2-visa-lawyer-florida" },
    ],
  },
  {
    title: "Humanitarian Immigration",
    items: [
      { label: "Asylum", href: "/asylum-lawyer-lakeland" },
      { label: "U Visa", href: "/u-visa-immigration-lawyer" },
      { label: "T Visa", href: "/t-visa-lawyer" },
      { label: "VAWA Immigration", href: "/vawa-immigration-lawyer" },
    ],
  },
];

export function BondWhyContactSection() {
  const { attorneyTeam } = BOND_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Why Contact Trip Law About an Immigration Bond Hearing?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              An immigration bond matter requires a review of federal detention
              rules, court jurisdiction, and the evidence supporting release.
              Trip Law provides immigration law services from its Lakeland
              office and handles U.S. immigration matters across state lines.
            </p>
            <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200">
              <Image
                src={attorneyTeam.src}
                alt={attorneyTeam.alt}
                title={attorneyTeam.title}
                data-description={attorneyTeam.description}
                width={attorneyTeam.width}
                height={attorneyTeam.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            {whyContactItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-2"
              >
                <h3 className={`text-lg font-bold text-[#0B1829] ${bitter.className}`}>
                  {item.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BondDifferentSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Makes Trip Law Different?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full mx-auto" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Families contacting an immigration lawyer need clear information
              about the attorney&apos;s practice, consultation process, and
              available services. Trip Law&apos;s published firm information
              identifies several points clients can review before contacting the
              office.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/2"
                  >
                    What you may want to know
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/2"
                  >
                    Trip Law&apos;s published information
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {differentRows.map((row, idx) => (
                  <tr
                    key={row.question}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top leading-relaxed">
                      {row.question}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.info}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BondCasesWeHandleSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Immigration Cases Trip Law Handles Across Lakeland, FL
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Trip Law handles several areas of U.S. immigration law. Families
              dealing with detention may also need help with an underlying
              immigration application, a removal case, or another legal issue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] mb-4 ${bitter.className}`}>
                  {group.title}
                </h3>
                <ul className="space-y-2 text-slate-700 text-sm sm:text-base">
                  {group.items.map((item) => {
                    const label = typeof item === "string" ? item : item.label;
                    const href = typeof item === "string" ? null : item.href;
                    return (
                      <li key={label} className="flex items-start gap-2.5">
                        <span
                          className="text-red-700 font-bold"
                          aria-hidden="true"
                        >
                          •
                        </span>
                        {href ? (
                          <Link
                            href={href}
                            className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                          >
                            {label}
                          </Link>
                        ) : (
                          <span>{label}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
