import React from "react";
import Image from "next/image";
import { bitter } from "@/lib/fonts";
import { WAIVER_IMAGE_METADATA } from "./waiverImagesMeta";

const whyChooseItems = [
  {
    title: "Education and Legal Background",
    body: "Hardam Tripathi, Esq. earned his law degree from Western Michigan University. He holds a Master of Policy from the University of Florida. He completed his undergraduate studies in Business Management and Marketing at the University of South Florida.",
  },
  {
    title: "Experience in Regulatory and Policy Matters",
    body: "Before founding Trip Law, Hardam worked on government-related regulatory and policy matters. His professional background includes risk management consulting with a major professional services firm. His immigration practice covers family-based applications, visa and Green Card services, and waivers of inadmissibility.",
  },
  {
    title: "Federal Immigration Law Practice",
    body: "Hardam Tripathi is admitted to practice law in Wisconsin and the District of Columbia. He handles U.S. immigration and nationality law under federal jurisdiction. His federal immigration practice serves clients across the United States.",
  },
];

const apartRows = [
  {
    question:
      "Can I speak to someone about my case before committing to legal services?",
    answer: "Yes. We offer a free, no-obligation initial consultation.",
  },
  {
    question: "Do you offer payment plan options?",
    answer: "Yes. Ask our office about available payment plans and their terms.",
  },
  {
    question: "Can you prepare an explanation of why I deserve a waiver?",
    answer:
      "Yes. Our waiver services include developing legal arguments based on the relevant facts, such as hardship, rehabilitation or humanitarian circumstances.",
  },
  {
    question:
      "Can I get legal representation at a required hearing or interview?",
    answer:
      "We offer representation at applicable interviews and hearings within the agreed scope of your case. Ask which proceedings apply to you.",
  },
  {
    question:
      "Can your firm assist if my visa case involves a U.S. consulate abroad?",
    answer:
      "Yes. Our federal immigration practice includes matters involving U.S. embassies and consulates overseas.",
  },
  {
    question: "Can I contact your firm from another state?",
    answer:
      "Yes. We serve clients in all 50 states and U.S. territories for federal immigration matters.",
  },
];

const caseGroups = [
  {
    title: "Deportation Cases We Defend",
    items: [
      "Waivers",
      "Bond Hearing",
      "Master Calendar Hearing",
      "Individual Hearing",
    ],
  },
  {
    title: "Humanitarian Immigration Cases We Resolve",
    items: ["VAWA", "Asylum", "U Visa", "T Visa"],
  },
  {
    title: "Family Based Immigration Cases We Serve",
    items: [
      "Green Card",
      "Green Card Through Marriage",
      "Green Card Through Immediate Relative",
      "Green Card Through Consular Processing",
      "Naturalization & Citizenship",
    ],
  },
  {
    title: "Employment Based Immigration Cases We Manage",
    items: [
      "H1B Visa",
      "L 1 Visa",
      "O 1 Visa",
      "EB 1 Visa",
      "EB 2 Visa",
      "EB 3 Visa",
      "E2 Treaty Visa",
    ],
  },
];

export function WaiverWhyChooseSection() {
  const { attorneyTeam } = WAIVER_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Why Choose Trip Law for Immigration Waiver Assistance?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              An immigration waiver case requires a clear understanding of the
              legal issue, the correct application, and the evidence needed to
              support the request. Trip Law, P.A. handles family-based
              immigration matters involving waivers of inadmissibility,
              adjustment of status, citizenship, visas, and Green Cards.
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

          <div className="lg:col-span-7 space-y-5">
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-2"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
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

export function WaiverApartSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Sets Trip Law Apart From Other Immigration Firms?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full mx-auto" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Here are some practical questions you may have before choosing a
              law firm for your waiver case.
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
                    What we offer at Trip Law
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {apartRows.map((row, idx) => (
                  <tr
                    key={row.question}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top leading-relaxed">
                      {row.question}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.answer}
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

export function WaiverCasesWeHandleSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Immigration Cases We Handle Across Lakeland, FL
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              We handle a wide range of immigration matters for individuals,
              families and businesses throughout Lakeland, FL. Our attorneys
              provide personalized legal guidance based on your immigration
              goals and circumstances.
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
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-red-700 font-bold" aria-hidden="true">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
