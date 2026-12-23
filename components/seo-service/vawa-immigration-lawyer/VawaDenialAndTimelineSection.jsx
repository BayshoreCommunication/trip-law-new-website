import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const denialIssues = [
  {
    title: "Administrative Filing Errors (Intake Rejections)",
    body: "Missing signatures, using outdated versions of Form I-360, leaving required fields blank, or mailing the packet to the wrong USCIS lockbox or service center will cause USCIS to reject the filing at intake. Because a rejected packet does not establish a receipt date, fixing and refiling it late can jeopardize time-sensitive eligibility.",
  },
  {
    title: "Missing or Insufficient Evidence",
    body: "Applicants must submit credible evidence of the qualifying relationship, abuse, shared residence, and other eligibility requirements. Missing records or statements with limited detail may make it harder for USCIS to verify the claims, often triggering an RFE or leading to a substantive denial. USCIS can consider any credible evidence, so applicants may use personal declarations and other supporting documents when traditional records are unavailable.",
  },
  {
    title: "Failure to Meet Relationship Requirements",
    body: "VAWA eligibility depends on the applicant's relationship with the abuser. A spouse, former spouse, child, or parent must meet specific legal requirements. For example, a former spouse generally must file within two years of the marriage ending, with additional conditions applying to the circumstances of the divorce.",
  },
  {
    title: "Insufficient Evidence of Battery or Extreme Cruelty",
    body: "USCIS reviews whether the applicant experienced battery or extreme cruelty by a qualifying family member. Physical violence is not the only form of abuse considered. Threats, intimidation, isolation, coercive control, and certain forms of emotional or psychological abuse may also be relevant. The application should explain the conduct and provide available supporting evidence.",
  },
  {
    title: "Failure to Establish Good Moral Character",
    body: "Most VAWA self-petitioners must demonstrate good moral character during the relevant period. Certain criminal records or other conduct may raise concerns during review. Applicants should disclose their history accurately and provide relevant explanations or records when needed.",
  },
  {
    title: "Inconsistent Information Across Filings",
    body: "Differences between the Form I-360 application, personal declaration, supporting documents, and prior immigration filings can raise questions about credibility and lead to a substantive denial. Reviewing past immigration records before filing helps ensure dates, addresses, and personal history match consistently.",
  },
  {
    title: "Missing a USCIS Deadline",
    body: "Applicants must respond by the stated deadline and address the issues raised in the notice. Missing the deadline can result in denial as abandoned or a decision on the existing record, and USCIS may also deny deficient petitions without first issuing an RFE or NOID.",
  },
];

const processingRows = [
  {
    stage: "Preparing the VAWA petition",
    time: "Varies by case",
    happens:
      "The legal team reviews eligibility, gathers supporting documents, and prepares Form I-360 and the personal declaration.",
  },
  {
    stage: "USCIS review of Form I-360",
    time: "Approximately 54 to 58.5 months (based on USCIS Service Center Operations data as of December 2026)",
    happens:
      "USCIS reviews the self-petition and decides whether the applicant meets VAWA eligibility requirements.",
  },
  {
    stage: "Employment authorization after I-360 approval",
    time: "Depends on eligibility and filing",
    happens:
      "Principal U.S.-based applicants can check a box on Form I-360 for an initial (c)(31) work permit issued only upon I-360 approval (derivatives must file Form I-765 separately), while concurrent Form I-485 filers (such as immediate relatives of U.S. citizens) can submit Form I-765 for a (c)(9) work permit while pending.",
  },
  {
    stage: "Green Card application",
    time: "Additional processing time",
    happens:
      "Eligible applicants may file Form I-485 or pursue consular processing. The timeline depends on visa availability and individual circumstances.",
  },
];

const delayReasons = [
  { label: "Missing documents:", text: "USCIS needs more evidence to verify eligibility." },
  { label: "RFEs:", text: "USCIS requests additional documents or information." },
  { label: "Inconsistent information:", text: "Conflicting details in your records require clarification." },
  { label: "Immigration history:", text: "Past applications, overstays, or removal proceedings need review." },
  { label: "Criminal history:", text: "Arrests or convictions require further review." },
  { label: "USCIS workload:", text: "High application volume can increase wait times." },
  { label: "Missed deadlines:", text: "Late responses or missed appointments delay processing." },
  { label: "Visa availability:", text: "Some applicants must wait for an immigrant visa number before applying for a Green Card." },
];

export function VawaDenialSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-10">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Causes VAWA Applications to Be Denied or Rejected?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              USCIS handles filing problems in two distinct ways: administrative
              rejections and substantive denials.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Administrative rejections occur at intake when a package has
              technical defects, such as missing signatures, outdated forms, or
              being sent to the wrong filing address. USCIS returns the
              application unaccepted without issuing a receipt notice or locking
              in a filing date, which can cause an applicant to miss strict
              statutory deadlines (such as the two-year post-divorce window).
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Substantive denials occur after USCIS accepts a filing for review
              but determines on the merits that the applicant has not proven
              eligibility, or when an applicant submits an incomplete response
              to a Request for Evidence (RFE) or Notice of Intent to Deny
              (NOID).
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Working with an{" "}
              <Link
                href="/immigration-lawyer-lakeland-fl"
                className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
              >
                experienced immigration lawyer
              </Link>{" "}
              helps prevent both intake rejections and substantive denials.
              Common issues include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {denialIssues.map((issue) => (
              <div
                key={issue.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3"
              >
                <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {issue.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {issue.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VawaTimelineSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              How Long Does VAWA Immigration Processing Take?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A VAWA immigration case can take several years, depending on the
              petition, the evidence submitted, and USCIS processing workloads.
              While applicants tied to lawful permanent resident abusers
              generally file Form I-360 first and wait for approval and visa
              availability before pursuing a Green Card, immediate relatives of
              U.S. citizens (abused spouses, parents of adult U.S. citizens, and
              unmarried children under 21) have an immediately available visa
              number.
            </p>
          </div>

          <div className="overflow-x-auto mb-10">
            <table className="min-w-[640px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Processing Stage
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Estimated Time
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    What Happens
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {processingRows.map((row, idx) => (
                  <tr
                    key={row.stage}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.stage}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top">
                      {row.time}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.happens}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className={`text-xl sm:text-2xl font-bold text-[#0B1829] mb-4 ${bitter.className}`}>
              What Can Delay a VAWA Application?
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700 text-sm sm:text-base">
              {delayReasons.map((reason) => (
                <li key={reason.label} className="flex items-start gap-2.5">
                  <span className="text-red-700 font-bold" aria-hidden="true">
                    •
                  </span>
                  <span>
                    <strong className="text-slate-900">{reason.label}</strong>{" "}
                    {reason.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
