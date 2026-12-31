import React from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { WAIVER_IMAGE_METADATA } from "./waiverImagesMeta";

const evidenceRows = [
  {
    id: "identity-1",
    category: "Identity and immigration history",
    documents:
      "Passports, visa pages, Form I-94 arrival and departure records, previous applications and immigration notices.",
  },
  {
    id: "family-1",
    category: "Qualifying family relationship",
    documents:
      "Marriage or birth certificates, U.S. passports, naturalization certificates or copies of Green Cards.",
  },
  {
    id: "medical",
    category: "Medical needs",
    documents:
      "Physician letters, treatment records, prescriptions and documentation of care arrangements.",
  },
  {
    id: "financial",
    category: "Financial circumstances",
    documents:
      "Tax returns, pay stubs, bank records, housing agreements and documented household expenses.",
  },
  {
    id: "court",
    category: "Court and removal records",
    documents:
      "Certified criminal case dispositions, sentencing records, immigration court orders and records of prior removal.",
  },
  {
    id: "personal",
    category: "Personal and family circumstances",
    documents:
      "Written declarations, letters from people with direct knowledge and relevant supporting records.",
  },
  {
    id: "identity-2",
    category: "Identity and immigration history",
    documents:
      "Passports, visa pages, Form I-94 arrival and departure records, previous applications and immigration notices.",
  },
  {
    id: "family-2",
    category: "Qualifying family relationship",
    documents:
      "Marriage or birth certificates, U.S. passports, naturalization certificates or copies of Green Cards.",
  },
];

const attorneyProcessSteps = [
  {
    title: "Reviewing Your Immigration History",
    paragraphs: [
      "We begin by reviewing your entries, departures, visa applications, previous petitions, immigration court history, and any notices from USCIS or the Department of State.",
      "The review can reveal issues beyond the concern you initially raised. For example, a person may be worried about unlawful presence but also have a previous removal order or a past misrepresentation finding. Each ground needs separate legal review.",
    ],
  },
  {
    title: "Identifying the Correct Waiver",
    paragraphs: [
      "We compare the ground of inadmissibility with the requirements for the immigration benefit you are seeking. This step helps identify whether Form I-601, I-601A, I-212, I-192, or another legal option may apply.",
      "If more than one ground exists, the case may require more than one application or a different immigration strategy.",
    ],
  },
  {
    title: "Preparing the Evidence",
    paragraphs: [
      "We identify the documents needed for the waiver and review the records you provide. Depending on the case, the evidence may include family records, medical documents, financial statements, court records, personal declarations, and other supporting material.",
      "We also review dates, names, translations, and details across the documents to address inconsistencies before filing.",
    ],
  },
  {
    title: "Preparing the Legal Argument",
    paragraphs: [
      "The application must connect the evidence to the legal requirements. For a hardship-based waiver, the argument should explain the effect on the qualifying relative. For a removal-related case, the filing should address the applicant's immigration history and the factors relevant to permission to reapply.",
      "The legal explanation should focus on the actual facts of your case. General statements about family separation or personal hardship may be insufficient without supporting evidence.",
    ],
  },
];

const uscisSteps = [
  {
    title: "Receipt Notice",
    body: "After intake review, the filing agency sends a receipt notice if it accepts the application. If there is a filing issue, such as an incorrect fee, missing signature, or outdated form edition, the agency will reject and return the filing before issuing a receipt. Once accepted, the receipt notice includes a receipt number used to track the case. Keep the notice with your immigration records and check the spelling of your name and other details.",
  },
  {
    title: "Biometrics Appointment",
    body: "Some applicants must attend a biometrics appointment. USCIS may collect fingerprints, a photograph, and a signature for identity and background checks. Follow the appointment instructions and contact the agency if you need to request a change.",
  },
  {
    title: "Request for Evidence",
    body: "USCIS may issue a Request for Evidence (RFE) if the officer needs more documents or clarification. The notice explains which information is missing and gives a response deadline. Read the entire notice before preparing a response. Submit the requested evidence in the required format and within the stated time.",
  },
  {
    title: "Interview or Further Review",
    body: "Some immigration cases involve an interview or review by another government agency. Consular processing cases may require a separate interview at a U.S. embassy or consulate after the waiver stage.",
    secondBody:
      "The applicant should follow the instructions for the specific form and immigration category. An approval notice for one application may not complete the entire immigration process.",
  },
  {
    title: "Final Decision",
    body: "Following a review of the application and the legal requirements, the government will approve or deny the waiver. (Note: This is distinct from an initial intake rejection, where a filing is returned unreviewed due to a technical error.)",
  },
];

export function WaiverDocumentsSection() {
  const { waiverEvidence } = WAIVER_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7 space-y-4">
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
              >
                What Documents Can Support an Immigration Waiver Application?
              </h2>
              <div className="h-[3px] w-20 bg-red-700 rounded-full" />
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                The documents you submit should establish your eligibility and
                support your reasons for requesting the waiver. The precise
                evidence depends on the application, and your attorney can
                explain which records are relevant.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200">
                <Image
                  src={waiverEvidence.src}
                  alt={waiverEvidence.alt}
                  title={waiverEvidence.title}
                  data-description={waiverEvidence.description}
                  width={waiverEvidence.width}
                  height={waiverEvidence.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[540px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-1/3"
                  >
                    Evidence category
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider w-2/3"
                  >
                    Documents you may need
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {evidenceRows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.category}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.documents}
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

export function WaiverHowAttorneyHandlesSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              How Our Attorney Handles Your Immigration Waiver Application
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A waiver case requires a review of the immigration record before
              the correct form can be selected. Our legal work focuses on the
              facts, the applicable law, and the evidence needed for the
              requested waiver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {attorneyProcessSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {step.title}
                </h3>
                {step.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-slate-700 text-sm sm:text-base leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Filing and Following Up
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                We prepare the applicable forms and supporting documents for
                submission to the correct government office. After filing, we
                review notices and explain any required action.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If the waiver involves a{" "}
                <Link
                  href="/services/green-card-through-consular-processing"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  Green Card through consular processing
                </Link>
                , we consider how it fits into the underlying visa case. The
                National Visa Center (NVC) handles immigrant visa preparation
                for many applicants, while a U.S. consular officer conducts the
                visa interview.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverAfterUscisReceivesSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Happens After USCIS Receives Your Waiver Application?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              After filing, the government follows its review process. The exact
              steps depend on the form, the filing agency, and the immigration
              category.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uscisSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {step.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {step.body}
                </p>
                {step.secondBody && (
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {step.secondBody}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
