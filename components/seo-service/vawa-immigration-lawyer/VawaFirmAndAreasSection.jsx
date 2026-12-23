import React from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { VAWA_IMAGE_METADATA } from "./vawaImagesMeta";

const whyChooseItems = [
  {
    title: "Federal Immigration Law Practice",
    body: "Trip Law handles U.S. immigration and nationality law matters. We serve clients across the United States and at U.S. embassies and consulates abroad.",
  },
  {
    title: "Attorney Background",
    body: "Hardam Tripathi, Esq. earned his Juris Doctor from Western Michigan University, a Master of Policy from the University of Florida, and a bachelor's degree in Business Management and Marketing from the University of South Florida. (Bar Admission Disclosure: Licensed in the District of Columbia and Wisconsin only; not licensed in Florida. Practices federal immigration law nationwide and before U.S. embassies/consulates pursuant to 8 C.F.R. § 292.1.)",
  },
  {
    title: "Attention to Individual Circumstances",
    body: "VAWA cases depend on personal relationships, immigration history, and available evidence. Your circumstances need an individual review before the firm can advise on eligibility and filing options.",
  },
  {
    title: "Evidence and Petition Preparation",
    body: "The firm can assist with reviewing supporting documents, preparing the Form I-360 petition, and addressing related filing requirements within the agreed scope of representation.",
  },
  {
    title: "Related Immigration Options",
    body: "Some applicants may have more than one possible immigration route. A review of your circumstances can help identify whether a VAWA petition or another form of relief may be relevant.",
  },
  {
    title: "Confidentiality Considerations",
    body: "VAWA filings receive strict federal confidentiality protections under 8 U.S.C. § 1367, which generally bars DHS from disclosing protected information or relying solely on an abuser’s tip to find you inadmissible or deportable. Prohibited-source protections do not apply to noncitizens with criminal convictions under INA § 237(a)(2).",
  },
];

const apartRows = [
  {
    lookFor: "Low-Risk Initial Evaluation",
    delivers: "Free, No-Obligation Consultation",
  },
  {
    lookFor: "Financial Flexibility",
    delivers: "Flexible Payment Plan Options",
  },
  {
    lookFor: "Insider Government Insight",
    delivers:
      "Former Federal Government Legal Experience. including the U.S. Department of State, U.S. Attorney’s Office, Federal Defenders Office, and U.S. Air Force JAG Corps.",
  },
  {
    lookFor: "Full-Service Humanitarian & Removal Support",
    delivers:
      "VAWA self-petitions, Green Cards, Waivers (I-601, I-601A, I-212), U/T Visas, Asylum, and Deportation Defense.",
  },
  {
    lookFor: "Verified Immigration Credentials",
    delivers:
      "Active AILA Member; federal U.S. immigration and nationality law practice across all 50 states, U.S. territories, and consulates abroad.",
  },
  {
    lookFor: "Local Accessibility in Lakeland",
    delivers:
      "Local in-person access at 5304 Florida Ave S, Suite 406-I in Lakeland, FL, backed by a team with 10 years of combined immigration law experience.",
  },
];

const caseGroups = [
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
      { label: "H1B Visa", href: "/h1b-visa-lawyer" },
      { label: "L 1 Visa", href: "/immigration-lawyer-for-l1-visa" },
      { label: "O 1 Visa", href: "/immigration-lawyer-for-o1-visa" },
      { label: "EB 1 Visa", href: "/eb1-visa-lawyer-florida" },
      { label: "EB 2 Visa", href: "/eb2-green-card-lawyer" },
      { label: "EB 3 Visa", href: "/eb3-visa-lawyer" },
      "E2 Treaty Visa",
    ],
  },
  {
    title: "Deportation Cases We Defend",
    items: [
      "Bond Hearing",
      "Master Calendar Hearing",
      "Individual Hearing",
      "Waivers",
    ],
  },
];

export function VawaWhyChooseSection() {
  const { attorneyTeam } = VAWA_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Why Choose Trip Law for VAWA Immigration Assistance?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              At Trip Law, P.A., Hardam Tripathi, Esq. reviews your
              circumstances, explains your legal options, and guides you through
              the filing process. If you are searching for a vawa immigration
              lawyer near me, our firm can discuss your situation and explain
              how we may assist with your self-petition and related immigration
              steps.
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
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-2"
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

export function VawaApartSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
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
              Choosing an attorney for a VAWA case requires careful
              consideration. You need clear legal guidance, a strong
              understanding of immigration law, and support throughout the
              petition process. Here are some factors applicants may consider
              when choosing Trip Law, P.A.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/3">
                    What Applicants Look For
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-2/3">
                    How Trip Law Delivers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {apartRows.map((row, idx) => (
                  <tr
                    key={row.lookFor}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.lookFor}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.delivers}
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

export function VawaCasesWeHandleSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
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
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] mb-4 ${bitter.className}`}>
                  {group.title}
                </h3>
                <ul className="space-y-2 text-slate-700 text-sm sm:text-base">
                  {caseGroups &&
                    group.items.map((item) => {
                      const label = typeof item === "string" ? item : item.label;
                      const href = typeof item === "string" ? null : item.href;
                      return (
                        <li key={label} className="flex items-start gap-2.5">
                          <span className="text-red-700 font-bold" aria-hidden="true">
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
