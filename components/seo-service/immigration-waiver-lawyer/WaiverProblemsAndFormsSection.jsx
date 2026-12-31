import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const waiverFormRows = [
  {
    form: "I-601",
    purpose: "Waiver of certain grounds of inadmissibility",
    when: "An eligible immigrant visa or adjustment applicant needs relief from a covered ground.",
  },
  {
    form: "I-601A",
    purpose: "Provisional unlawful presence waiver",
    when: "An eligible applicant in the United States seeks a waiver before departing for an immigrant visa interview.",
  },
  {
    form: "I-212",
    purpose: "Permission to reapply for admission",
    when: "A person seeks consent to return after a prior removal or other qualifying immigration violation.",
  },
  {
    form: "I-192",
    purpose: "Advance permission to enter as a nonimmigrant",
    when: "Certain temporary immigration applicants, including eligible humanitarian applicants, need an inadmissibility waiver.",
  },
];

const i601aRequirements = [
  "Be physically present in the United States and at least 17 years old.",
  "Have an eligible immigrant visa case pending with the Department of State and meet the relevant visa-processing requirements.",
  "Expect the three-year or ten-year unlawful presence restriction to be your only ground of inadmissibility.",
  "Establish extreme hardship to a qualifying U.S. citizen or permanent resident spouse or parent.",
  "Meet the remaining filing requirements and qualify for a favorable discretionary decision.",
];

export function WaiverProblemsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Immigration Problems Can a Waiver Address?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Some restrictions have an established waiver process, while others
              have narrow exceptions or no waiver for a particular visa
              category.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Visa Overstays and Unlawful Presence
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                You may start accruing unlawful presence if you remain in the
                United States beyond your authorized stay or are present without
                admission or parole, subject to exceptions.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Under INA Section 212(a)(9)(B), certain departures after more
                than 180 days but less than one year of unlawful presence can
                trigger a three-year bar to admission. A departure after
                accruing one year or more during a single stay generally
                triggers a ten-year bar. Special rules and exceptions apply.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The dates on your visa stamp alone may give an incomplete
                picture. Your authorized period of stay, immigration category,
                age during the period in question, and previous applications may
                affect the calculation.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Fraud and Misrepresentation
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                An immigration officer may find someone inadmissible under INA
                Section 212(a)(6)(C)(i) for fraud or deliberately providing
                false information about an important fact to obtain an
                immigration benefit.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                For example, earlier applications may contain conflicting
                employment or marital information. The legal significance of a
                discrepancy depends on the circumstances, including whether the
                statement was deliberate and material to the benefit sought. A
                simple mistake and a formal finding of fraud are separate
                issues. In addition, false claims to U.S. citizenship fall under
                a separate statutory provision and generally do not qualify for
                an immigrant waiver.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Criminal Grounds of Inadmissibility
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Certain convictions or admissions involving criminal conduct can
                affect visa and Green Card eligibility. Examples include some
                crimes involving moral turpitude, certain drug-related offenses,
                and multiple convictions meeting statutory conditions.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Federal immigration law can treat a criminal disposition
                differently from state law. A dismissed charge, a conviction,
                and a completed diversion program can carry different
                consequences. So if your case also involves a criminal charge,
                Hardam Tripathi also handles such cases as a{" "}
                <Link
                  href="/lakeland-dui-defense-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  Lakeland DUI defense lawyer
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Previous Deportation or Removal
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A prior removal order may make you inadmissible under INA
                Section 212(a)(9)(A). The type of order, how many times you were
                removed, and your departure history can affect when you may seek
                admission again.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A later return or attempted return without lawful admission
                after certain prior violations may create a separate and
                particularly serious bar under INA Section 212(a)(9)(C).
              </p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Certain Health-Related Issues
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A required immigration medical examination may identify a
                condition or vaccination issue covered by the health-related
                grounds of inadmissibility. Some applicants qualify for a waiver
                based on the specific medical ground and applicable legal
                requirements.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Medical waivers differ from family hardship waivers. Relevant
                reports from an authorized physician and the supporting
                documents required for your immigration category may be
                important.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverFormsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Which Immigration Waiver Do You Need?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The following forms address different immigration restrictions.
            </p>
          </div>

          <div className="overflow-x-auto mb-10">
            <table className="min-w-[640px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Form or application
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    Purpose
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-5 text-sm font-bold uppercase tracking-wider"
                  >
                    When It May Apply
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {waiverFormRows.map((row, idx) => (
                  <tr
                    key={row.form}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top whitespace-nowrap">
                      {row.form}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-medium text-slate-800 align-top">
                      {row.purpose}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.when}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Form I-601: Application for Waiver of Grounds of Inadmissibility
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Form I-601 covers several waiver provisions under immigration
                law. Eligible applicants may use it for certain unlawful
                presence, fraud, criminal, or health-related grounds.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The requirements change with the ground involved. For example, a
                waiver under INA Section 212(i) for fraud generally requires
                extreme hardship to a U.S. citizen or lawful permanent resident
                spouse or parent. Different rules may apply to certain
                humanitarian applicants.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Some criminal waivers under Section 212(h) use different
                qualifying relatives or other statutory tests. Certain offenses
                and immigration histories prevent applicants from using this
                provision.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                An applicant seeking adjustment of status may be able to request
                relief through Form I-601 in the United States. An immigrant
                visa applicant abroad may need to apply following a consular
                finding of inadmissibility. USCIS provides filing instructions
                for each applicable situation.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Form I-601A: Provisional Unlawful Presence Waiver
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Form I-601A gives certain people the opportunity to receive a
                decision on an unlawful presence waiver before leaving the
                United States for their immigrant visa interview.
              </p>
              <p className="text-slate-900 font-semibold text-sm sm:text-base">
                To qualify, you generally must:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                {i601aRequirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed pt-1">
                The provisional waiver only covers unlawful presence under INA
                Section 212(a)(9)(B). You still need to think about fraud,
                criminal inadmissibility, and removal restrictions separately.
                Under federal rules, an approved Form I-601A is automatically
                canceled if a consular officer finds another reason you cannot
                enter the United States. This check happens at your visa
                interview abroad. If you have a prior final removal order, you
                generally must first get a conditionally approved Form I-212
                before you apply for Form I-601A.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Form I-212: Permission to Reapply After Removal
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A person affected by a removal-related bar may need Form I-212
                before seeking lawful admission to the United States. This
                application asks the government for permission to reapply for
                admission.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The circumstances of a previous removal affect both eligibility
                and the proper filing procedure. Some applicants can request
                conditional permission before departing, while others face
                restrictions on when they may apply.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                In particular, the permanent bar under INA Section 212(a)(9)(C)
                generally requires ten years outside the United States before
                requesting consent to reapply, subject to limited exceptions. An
                I-212 approval addresses the particular reentry restriction;
                additional grounds may require separate legal relief.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Form I-192: Advance Permission to Enter as a Nonimmigrant
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                People seeking temporary immigration benefits may encounter a
                different waiver process. Form I-192 applies to certain
                inadmissible nonimmigrants and applicants seeking T or U
                nonimmigrant status.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                For example, a person seeking a{" "}
                <Link
                  href="/t-visa-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  T Visa
                </Link>{" "}
                or{" "}
                <Link
                  href="/u-visa-immigration-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  U Visa
                </Link>{" "}
                may need Form I-192 to address an applicable ground of
                inadmissibility.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                This form has a different purpose from I-601 and I-601A. It
                relates to certain nonimmigrant categories, mainly T and U visa
                applicants and visa-exempt nonimmigrants rather than serving as
                a general Green Card waiver. Visa-requiring nonimmigrants
                applying at a U.S. consulate abroad generally seek an INA
                Section 212(d)(3) waiver through the consular process instead.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
