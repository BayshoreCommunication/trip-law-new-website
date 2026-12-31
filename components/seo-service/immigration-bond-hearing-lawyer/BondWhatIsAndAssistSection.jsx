import React from "react";
import { bitter } from "@/lib/fonts";

const quickFacts = [
  "ICE can detain noncitizens while removal proceedings are pending.",
  "People detained under INA § 236(a) may request a bond redetermination hearing before an immigration judge, subject to applicable legal requirements.",
  "People subject to mandatory detention under INA § 236(c) generally cannot receive bond through an immigration judge.",
  "People detained under INA § 235 or INA § 241 generally follow different custody rules, and an immigration judge may lack authority to grant bond.",
  "A bond hearing focuses on whether the detained person can be released from custody.",
  "A removal hearing determines whether the person can remain in the United States or qualify for immigration relief.",
  "ICE detention can separate spouses and partners.",
  "Parents may need to arrange childcare after a detention.",
  "Children may lose access to their primary caregiver.",
  "ICE transfers can make it harder for families to locate detained relatives.",
];

const assistServices = [
  {
    label: "Initial detention review:",
    detail:
      "Examine available ICE custody information, the Notice to Appear (Form I-862), and the circumstances of the arrest.",
  },
  {
    label: "Bond eligibility assessment:",
    detail:
      "Review the applicable detention statute, immigration history, criminal history, and any legal restrictions on immigration judge jurisdiction.",
  },
  {
    label: "Custody record review:",
    detail:
      "Examine the ICE custody determination, including Form I-286 when available.",
  },
  {
    label: "Evidence preparation:",
    detail:
      "Organize records showing family connections, residence, employment, community ties, and plans for future court appearances.",
  },
  {
    label: "Bond hearing request:",
    detail:
      "Prepare the appropriate written or oral request for custody redetermination when the immigration judge has jurisdiction.",
  },
  {
    label: "Hearing preparation:",
    detail:
      "Explain the hearing process, review possible questions, and prepare arguments supported by the available evidence.",
  },
  {
    label: "Court representation:",
    detail:
      "Provide legal representation in immigration court within the agreed scope of engagement.",
  },
  {
    label: "Post-hearing guidance:",
    detail:
      "Explain the judge's decision and discuss the applicable release, bond payment, appeal, or further legal procedures.",
  },
];

const jurisdictionFactors = [
  "Whether ICE arrested the person inside the United States or at a port of entry.",
  "Whether the person was previously admitted or paroled.",
  "Whether the person is considered an arriving alien.",
  "Whether certain criminal or security-related detention provisions apply.",
  "Whether a final removal order already exists.",
  "Whether a federal court has issued an applicable order concerning detention.",
];

const releaseEvalFactors = [
  "Whether the person presents a danger to people or property.",
  "Whether the person is likely to attend future immigration hearings.",
  "Whether the person presents a national security concern.",
];

export function BondWhatIsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
          >
            What Is an Immigration Bond Hearing?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            An immigration bond hearing is a legal proceeding where an eligible
            person in ICE custody asks an immigration judge to review the
            government&apos;s detention decision. The judge considers whether
            the person qualifies for release and, if eligible, whether a bond or
            other release conditions are appropriate.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm">
            <h3
              className={`text-xl sm:text-2xl font-bold text-[#0B1829] mb-4 ${bitter.className}`}
            >
              Quick Facts
            </h3>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
              {quickFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BondHowTripLawAssistsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="max-w-4xl space-y-4">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              How Trip Law Can Assist With an Immigration Bond Hearing
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              An immigration bond matter requires an early review of detention
              records, eligibility rules, and supporting evidence. Trip Law can
              discuss the following legal services:
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {assistServices.map((item) => (
              <li
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-slate-700 text-sm sm:text-base leading-relaxed"
              >
                <span className="font-bold text-[#0B1829]">{item.label}</span>{" "}
                {item.detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function BondWhatHappensDuringSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="max-w-4xl space-y-4">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Happens During an Immigration Bond Hearing?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              An immigration bond hearing gives an eligible detained person an
              opportunity to ask an immigration judge for release from ICE
              custody. The judge reviews the evidence and arguments before
              deciding whether to grant bond and, if so, setting an amount.
            </p>
            <p className="text-slate-900 font-semibold text-base sm:text-lg">
              The proceeding generally involves three important questions:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                1. Immigration Judge Must Have Legal Authority to Review
                Detention
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The first issue is whether the immigration judge has legal
                authority to review the detention decision.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Many people detained under INA Section 236(a), codified at 8
                U.S.C. § 1226(a), may request a custody redetermination. Other
                detention categories have restrictions or mandatory detention
                rules.
              </p>
              <p className="text-slate-900 font-semibold text-sm sm:text-base">
                The following circumstances can affect jurisdiction:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                {jurisdictionFactors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A person&apos;s immigration status alone does not answer every
                jurisdiction question. The detention authority and relevant
                court decisions must be reviewed.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                2. The Judge Evaluates the Person’s Qualification for Release
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If the judge has jurisdiction and the person is eligible for
                bond, the court considers the evidence supporting release.
              </p>
              <p className="text-slate-900 font-semibold text-sm sm:text-base">
                The judge generally evaluates:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                {releaseEvalFactors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The evidence must address the concerns relevant to the
                individual case.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                3. The Judge Determines the Appropriate Bond Amount
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If the immigration judge grants bond, the judge determines the
                amount based on the circumstances.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The decision may consider the person&apos;s family and community
                connections, immigration history, past compliance with court
                requirements, and ability to attend future proceedings.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A bond order does not automatically end removal proceedings. The
                person must continue to comply with immigration court
                requirements after release.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
