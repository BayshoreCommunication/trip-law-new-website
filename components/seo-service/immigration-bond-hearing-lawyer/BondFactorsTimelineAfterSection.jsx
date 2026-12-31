import React from "react";
import { bitter } from "@/lib/fonts";

const bondFactorsRows = [
  {
    factor: "Criminal history",
    review:
      "Convictions, the nature of the offenses, court outcomes, and any history of violence",
  },
  {
    factor: "Family connections",
    review:
      "Spouse, children, dependent relatives, and family responsibilities",
  },
  {
    factor: "Residence",
    review: "Length of residence, stable housing, and an available release address",
  },
  {
    factor: "Employment",
    review:
      "Work history, current employment opportunities, and financial responsibilities",
  },
  {
    factor: "Immigration history",
    review:
      "Previous removal orders, prior immigration violations, and compliance with immigration requirements",
  },
  {
    factor: "Court attendance",
    review:
      "Previous appearances, missed hearings, and ability to attend future proceedings",
  },
  {
    factor: "Community support",
    review: "Sponsor letters, family assistance, and other reliable support",
  },
  {
    factor: "Public safety",
    review: "Evidence relevant to possible danger to people or property",
  },
  {
    factor: "National security",
    review: "Any security-related concerns raised under the applicable law",
  },
];

const timelineRows = [
  {
    stage: "Initial case review",
    timing: "Depends on when records become available",
  },
  {
    stage: "Bond hearing request",
    timing: "After the initial review",
  },
  {
    stage: "Hearing scheduling",
    timing: "Depends on court availability",
  },
  {
    stage: "Bond hearing",
    timing: "Usually scheduled as a separate custody proceeding",
  },
  {
    stage: "Bond decision",
    timing: "Often at the hearing",
  },
  {
    stage: "Payment and release",
    timing: "Depends on payment and agency processing",
  },
];

const delayReasons = [
  {
    label: "Unclear detention authority:",
    detail: "The attorney may need to investigate which statute ICE used.",
  },
  {
    label: "Missing immigration records:",
    detail:
      "Prior applications, court orders, or entry records may take time to obtain.",
  },
  {
    label: "Criminal case records:",
    detail:
      "Certified dispositions and sentencing documents may require requests to state or local courts.",
  },
  {
    label: "Court scheduling:",
    detail:
      "Immigration court availability and detention-related scheduling affect hearing dates.",
  },
  {
    label: "Government objections:",
    detail:
      "DHS may challenge eligibility, jurisdiction, or the proposed release conditions.",
  },
  {
    label: "Prior bond decisions:",
    detail:
      "A later request may require evidence of a material change in circumstances.",
  },
  {
    label: "Appeals or stays:",
    detail:
      "An appeal or stay request can affect release after a bond decision.",
  },
];

const afterGrantCards = [
  {
    title: "Understanding the Bond Amount and Conditions",
    paragraphs: [
      "The judge sets the bond amount when granting bond. The decision may also involve release conditions. The person and sponsor should understand the payment requirements and any instructions before proceeding.",
    ],
  },
  {
    title: "Paying the Immigration Bond",
    paragraphs: [
      "ICE administers immigration bond payments. The person responsible for paying should follow current ICE instructions and confirm the correct payment location and accepted payment method.",
      "The ICE bond process generally requires an eligible obligor to complete the required paperwork and payment steps. Review the current ICE immigration bond information before arranging payment.",
    ],
  },
  {
    title: "Completing ICE Release Procedures",
    paragraphs: [
      "After payment, ICE must process the release. The timing can vary based on the detention facility, agency procedures, identity checks, and any additional custody issue.",
      "Families should keep copies of the bond receipt and release paperwork.",
    ],
  },
  {
    title: "Following Immigration Court Requirements After Release",
    paragraphs: [
      "Release on bond does not end removal proceedings or grant lawful immigration status. The person must continue attending immigration court hearings and comply with all release conditions.",
      "A change of address should be reported to the immigration court and relevant agencies as required. Missing a hearing can lead to serious consequences, including an order of removal in some cases.",
    ],
  },
];

export function BondFactorsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            What Factors Affect an Immigration Bond Decision?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            The judge needs reliable information to assess the person&apos;s
            circumstances. General statements about good character may carry
            less weight when the case could include documented criminal or
            immigration concerns.
          </p>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            An immigration bond hearing lawyer can identify evidence gaps before
            the hearing and prepare a response to concerns raised by the
            Department of Homeland Security (DHS).
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/3"
                  >
                    Factor
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-2/3"
                  >
                    What the judge may review
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {bondFactorsRows.map((row, idx) => (
                  <tr
                    key={row.factor}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.factor}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.review}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="rounded-xl border-l-4 border-red-700 bg-[#FAFBFD] p-5 text-slate-800 text-sm sm:text-base leading-relaxed">
            <span className="font-bold text-[#0B1829]">Important:</span> Strong
            family ties or a stable job do not automatically create bond
            eligibility. The immigration judge must first have legal authority
            to review the detention and the person must qualify under the
            applicable law.
          </p>
        </div>
      </div>
    </section>
  );
}

export function BondTimelineSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            How Long Does an Immigration Bond Hearing Take?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            There is no single timeline for every immigration bond case. The
            schedule depends on the immigration court, detention facility, court
            availability, case records, and whether the government disputes the
            judge&apos;s authority to review custody.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/3"
                  >
                    Stage
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-2/3"
                  >
                    General timing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {timelineRows.map((row, idx) => (
                  <tr
                    key={row.stage}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.stage}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.timing}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3
              className={`text-xl sm:text-2xl font-bold text-[#0B1829] mb-3 ${bitter.className}`}
            >
              What Can Delay an Immigration Bond Hearing?
            </h3>
            <p className="text-slate-700 text-base mb-4">
              Several issues can extend the process:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
              {delayReasons.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-slate-900">
                    {item.label}
                  </span>{" "}
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BondAfterGrantSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Happens After an Immigration Judge Grants Bond?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A favorable bond decision may permit release from ICE custody
              after the required payment and agency procedures. The person must
              still follow the conditions of release and continue with the
              immigration case.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {afterGrantCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {card.title}
                </h3>
                {card.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-slate-700 text-sm sm:text-base leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
