import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const eligibilityBullets = [
  {
    label: "A ground of inadmissibility:",
    detail:
      "The immigration record must show a legal issue covered by a waiver provision.",
  },
  {
    label: "An eligible immigration category:",
    detail: "The law must permit a waiver for the benefit you are seeking.",
  },
  {
    label: "A qualifying relationship, where required:",
    detail:
      "Some applications require a U.S. citizen or lawful permanent resident spouse or parent.",
  },
  {
    label:
      "The required hardship or other legal standard and favorable discretion:",
    detail:
      "You must meet the specific statutory test for your waiver category and show that positive equities outweigh adverse factors.",
  },
  {
    label: "Supporting records:",
    detail:
      "Your application needs evidence of the relevant facts and legal requirements.",
  },
  {
    label: "Correct filing stage:",
    detail:
      "Some waivers must be filed before departure, while others are filed after a consular finding or through a different agency.",
  },
];

const hardshipCategories = [
  {
    title: "Medical and Caregiving Needs",
    paragraphs: [
      "A spouse with a long-term medical condition may rely on you for transportation, medication management, meals, or daily care. A relative who moves abroad may face difficulties continuing treatment or finding suitable specialists.",
      "The extent of the medical need, the care you provide, and the availability of alternatives can affect the hardship assessment.",
    ],
  },
  {
    title: "Financial and Employment Difficulties",
    paragraphs: [
      "Your departure may leave a spouse responsible for paying rent, maintaining the household, or providing for family members on one income. Relocation could also affect the qualifying relative's career, business, or access to employment.",
      "USCIS considers the actual economic impact in context. Income loss may carry more weight alongside serious medical expenses or caregiving duties.",
    ],
  },
  {
    title: "Family Responsibilities and Emotional Health",
    paragraphs: [
      "Your spouse or parent might care for children with special educational needs, an elderly family member, or someone with a disability. Your absence could change who provides care and make existing responsibilities harder to manage.",
      "A documented mental health condition, prior trauma, or the loss of essential family support may also be relevant.",
    ],
  },
  {
    title: "Living Conditions Abroad",
    paragraphs: [
      "If your family member would relocate, the availability of health care, education, employment, and support in the destination country may affect their well-being. Language difficulties or documented safety concerns can also matter.",
      "The strongest explanation connects each difficulty with the qualifying relative's specific circumstances. A general description of life in another country gives the officer little information about the actual impact on your family.",
    ],
  },
];

export function WaiverEligibilitySection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              Who Is Eligible to Apply for an Immigration Waiver?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Eligibility depends on the ground of inadmissibility and the
              immigration category involved. A person may qualify for one waiver
              but fail to meet the requirements for another. A family
              relationship, previous visa approval, or job offer alone does not
              establish waiver eligibility.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-8">
            <p className="text-slate-900 font-semibold text-base sm:text-lg mb-4">
              Before applying, you generally need to establish the following:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
              {eligibilityBullets.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-slate-900">
                    {item.label}
                  </span>{" "}
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Family-Based Immigration Applicants
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Many waiver cases involve a family member who wants to sponsor a
                spouse, parent, or another eligible relative for permanent
                residence. A family petition and a waiver application serve
                separate purposes. The petition establishes the family
                relationship required for the immigrant category, while the
                waiver addresses a specific ground of inadmissibility and may
                require a narrower qualifying relative (such as a U.S. citizen
                or lawful permanent resident spouse or parent).
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                For example, a U.S. citizen or lawful permanent resident may
                begin a{" "}
                <Link
                  href="/immigration-lawyer-for-marriage-based-green-card"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  marriage-based Green Card
                </Link>{" "}
                process for a spouse. If the spouse has accumulated unlawful
                presence, a provisional waiver may become relevant if all I-601A
                requirements are met.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A family-based case may also involve adjustment of status,
                consular processing, or another legal step. The right process
                depends on how the person entered the United States, their
                immigration history, and any applicable bars.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Employment and Business Immigration Applicants
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A waiver issue may also arise during an employment or business
                immigration case. The applicant must meet the requirements for
                the underlying visa or immigrant category, along with any
                separate waiver rules.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Trip Law handles several employment and business immigration
                matters, including{" "}
                <Link
                  href="/eb1-visa-lawyer-florida"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  EB-1 visas
                </Link>
                , EB-2 Green Cards,{" "}
                <Link
                  href="/eb3-visa-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  EB-3 visas
                </Link>
                , H-1B visas,{" "}
                <Link
                  href="/immigration-lawyer-for-l1-visa"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  L-1 visas
                </Link>
                , O-1 visas, and{" "}
                <Link
                  href="/e2-visa-lawyer-florida"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  E-2 investor visas
                </Link>
                .
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A waiver addresses a specific inadmissibility issue. It does not
                replace the education, work experience, employer, investment, or
                other requirements for the underlying category.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Humanitarian Immigration Applicants
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Some people may qualify for humanitarian immigration options
                based on trafficking, certain crimes, or fear of persecution. T
                and U visa applicants may need a Form I-192 waiver for an
                applicable inadmissibility ground.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                People who fear persecution in their home country may have a
                separate protection option through asylum. Asylum has its own
                eligibility rules, filing requirements, and statutory bars, with
                inadmissibility grounds generally arising later at the
                adjustment-of-status stage. Our{" "}
                <Link
                  href="/asylum-lawyer-lakeland"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  asylum lawyer in Lakeland
                </Link>{" "}
                explains this separate immigration process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WaiverHardshipSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              What Counts as Extreme Hardship for an Immigration Waiver?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Extreme hardship refers to difficulties a qualifying relative
              would face if the government refuses your admission to the United
              States. USCIS assesses the full circumstances and considers how
              different hardships affect the family member together. Ordinary
              separation or financial difficulties alone may fall short of the
              legal standard.
            </p>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A qualifying relative is a family member specifically recognized
              by the waiver provision. For an I-601A waiver, the qualifying
              relative is a U.S. citizen or permanent resident spouse or parent.
              A child&apos;s circumstances may be relevant to the extent they
              affect the qualifying spouse or parent.
            </p>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              There are two situations to consider: your relative remains in the
              United States without you, or your relative moves abroad to live
              with you. The relevant analysis depends on the expected family
              arrangement and available evidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hardshipCategories.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {item.title}
                </h3>
                {item.paragraphs.map((p) => (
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
