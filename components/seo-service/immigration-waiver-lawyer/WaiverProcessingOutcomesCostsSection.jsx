import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const processingRows = [
  {
    form: "Form I-601",
    estimate: "About 42.5 months",
    notes: "Service Center Operations estimate",
  },
  {
    form: "Form I-601A",
    estimate: "About 29.5 months",
    notes: "Service Center Operations estimate",
  },
  {
    form: "Form I-212",
    estimate: "About 43.5 months",
    notes: "Service Center Operations estimate",
  },
  {
    form: "Form I-192",
    estimate: "Varies",
    notes: "Depends on the filing agency and applicant category",
  },
];

const delayReasons = [
  {
    label: "Missing records:",
    detail:
      "USCIS may need more documents to review eligibility or hardship.",
  },
  {
    label: "Requests for Evidence:",
    detail:
      "A request for additional information adds time for preparation and review.",
  },
  {
    label: "Incomplete forms:",
    detail:
      "Missing signatures, incorrect editions, or filing errors can lead to rejection.",
  },
  {
    label: "Criminal history:",
    detail:
      "Older charges, multiple cases, or missing court records may require further review.",
  },
  {
    label: "Previous removal proceedings:",
    detail:
      "Court records and removal history can make the case more complex.",
  },
  {
    label: "Background checks:",
    detail: "Government checks may remain pending with another agency.",
  },
  {
    label: "Multiple inadmissibility grounds:",
    detail:
      "Each legal issue may require a separate waiver analysis or application.",
  },
  {
    label: "Government workload:",
    detail:
      "USCIS and other agencies may have backlogs or changes in staffing.",
  },
  {
    label: "Consular scheduling:",
    detail:
      "A visa interview may take additional time after the waiver decision.",
  },
];

const denialSteps = [
  {
    label: "Review the denial notice:",
    detail:
      "Check the reasons for denial and identify which eligibility requirements or evidence were insufficient.",
  },
  {
    label: "Check available legal options:",
    detail:
      "Depending on the form, you may be able to file a motion or appeal (typically on Form I-290B) within 30 days of the decision (33 days if mailed). Note that if you lack lawful U.S. status, a denial may also carry enforcement risks, including referral to removal proceedings.",
  },
  {
    label: "Consider filing again:",
    detail:
      "You may be able to submit a new application if you remain eligible and can address the reasons for denial.",
  },
  {
    label: "Review other waiver options:",
    detail:
      "A different application may be available if your immigration history involves another waivable ground.",
  },
  {
    label: "Get legal guidance before taking action:",
    detail:
      "Review the denial and your immigration history before submitting another application or making travel plans.",
  },
];

const feeRows = [
  {
    form: "Form I-601",
    fee: "$1,050",
    exemptions:
      "Certain VAWA, T, U, and other eligible filing categories may be exempt.",
  },
  {
    form: "Form I-601A",
    fee: "$795",
    exemptions:
      "Certain VAWA self-petitioners and special immigrant juveniles may be exempt.",
  },
  {
    form: "Form I-212",
    fee: "$1,175",
    exemptions:
      "Certain VAWA self-petitioners, T and U nonimmigrants, and Special Immigrant Juveniles may be exempt when filing with USCIS. Filing instructions and payment procedures depend on the filing agency.",
  },
  {
    form: "Form I-192",
    fee: "$1,100",
    exemptions: "Certain T and U nonimmigrant applicants may be exempt.",
  },
];

export function WaiverProcessingTimeSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            How Long Does Immigration Waiver Processing Take?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            The table below provides USCIS 80th-percentile processing-time
            estimates (the time it took to complete 80% of cases) for selected
            forms at the relevant service centers, as retrieved from USCIS in
            December 2026.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-[600px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Waiver Application
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Estimated Processing Time
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Processing Office or Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {processingRows.map((row, idx) => (
                  <tr
                    key={row.form}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top whitespace-nowrap">
                      {row.form}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-semibold text-red-700 align-top whitespace-nowrap">
                      {row.estimate}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-700 text-base leading-relaxed">
            For certain Form I-192 applications submitted to U.S. Customs and
            Border Protection through its electronic system, CBP reports a
            processing range of 90 to 120 days after biometrics. T and U visa
            applicants generally file Form I-192 with USCIS, so the CBP estimate
            does not apply to every I-192 case.
          </p>

          <p className="text-slate-600 text-sm sm:text-base italic leading-relaxed rounded-xl border-l-4 border-red-700 bg-[#FAFBFD] p-5">
            Processing time disclaimer: These are historical government figures,
            and your case may take a shorter or longer period. Petition
            preparation, immigrant visa availability, consular scheduling and
            other application steps may add time. Use the USCIS processing time
            tool for the current estimate applicable to your case.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm">
            <h3
              className={`text-xl sm:text-2xl font-bold text-[#0B1829] mb-4 ${bitter.className}`}
            >
              What Can Delay an Immigration Waiver Application?
            </h3>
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

export function WaiverApprovedOrDeniedSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-4xl space-y-4">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Happens After an Immigration Waiver Is Approved or Denied?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Your next step depends on the waiver decision and the immigration
              benefit you are seeking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className={`text-xl sm:text-2xl font-bold text-[#0B1829] ${bitter.className}`}>
                After Waiver Approval
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900">
                    Continue your immigration process:
                  </span>{" "}
                  You may proceed with consular processing or adjustment of
                  status if you meet the requirements.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Complete your visa interview:
                  </span>{" "}
                  If USCIS approves Form I-601A, you must still attend your
                  immigrant visa interview abroad.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Meet all remaining requirements:
                  </span>{" "}
                  A waiver covers only the specific inadmissibility ground
                  addressed in the approval. A consular officer may identify
                  another issue during the visa interview.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Understand the limits of approval:
                  </span>{" "}
                  A waiver alone does not grant a Green Card, lawful status,
                  work authorization, or guarantee admission or reentry to the
                  United States.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Consider future citizenship:
                  </span>{" "}
                  After receiving a Green Card and meeting the required
                  residence and other eligibility rules, you may qualify to
                  apply for{" "}
                  <Link
                    href="/immigration-lawyer-for-citizenship-lakeland"
                    className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                  >
                    U.S. citizenship
                  </Link>
                  .
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className={`text-xl sm:text-2xl font-bold text-[#0B1829] ${bitter.className}`}>
                After Waiver Denial
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                {denialSteps.map((step) => (
                  <li key={step.label}>
                    <span className="font-semibold text-slate-900">
                      {step.label}
                    </span>{" "}
                    {step.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 max-w-5xl">
            <p className="text-slate-700 text-base leading-relaxed">
              Form I-601A has specific rules after denial. USCIS does not
              provide an administrative appeal or a motion to reopen or
              reconsider for an I-601A denial. In some situations, an applicant
              may file a new I-601A or pursue a Form I-601 after a consular
              officer makes a formal inadmissibility finding for unlawful
              presence or another waivable ground.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              A rejection is different from a denial. USCIS may reject a filing
              before reviewing its legal merits because of an incorrect fee,
              missing signature, or outdated form edition. A rejected package
              may be corrected and filed again if the applicant remains eligible
              and follows the current instructions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverCostSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            How Much Does an Immigration Waiver Cost?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            The following table lists general USCIS filing fees under the fee
            schedule effective April 1, 2024.
          </p>
          <p className="text-slate-700 text-base leading-relaxed">
            Government filing fees are subject to change and submitting an
            incorrect amount can result in rejection. Always confirm the exact
            fee before filing using the current official USCIS Fee Schedule
            (Form G-1055) or the USCIS Fee Calculator.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-[600px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Form
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    General USCIS Filing Fee
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Possible Exemptions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {feeRows.map((row, idx) => (
                  <tr
                    key={row.form}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top whitespace-nowrap">
                      {row.form}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-red-700 align-top whitespace-nowrap">
                      {row.fee}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.exemptions}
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
