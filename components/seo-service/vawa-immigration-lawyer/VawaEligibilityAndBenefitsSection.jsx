import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const otherRequirements = [
  "A qualifying family relationship with the abusive relative.",
  "Battery or extreme cruelty during the qualifying relationship.",
  "Current or previous residence with the abusive relative during the qualifying relationship.",
  "Good moral character.",
  "A good-faith marriage, when applying as a spouse.",
];

const noteItems = [
  "within two years of a final divorce (if linked to the abuse),",
  "within two years of an abusive U.S. citizen spouse's or adult child's death (this exception does not apply if the deceased abuser was a green card holder),",
  "or within two years of the abuser losing U.S. citizenship or permanent resident status due to an incident of domestic violence.",
];

export function VawaEligibilitySection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight mb-4 ${bitter.className}`}
          >
            VAWA Eligibility Requirements: Who Qualifies?
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full mb-6" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-3">
            VAWA allows certain people abused by qualifying U.S. citizens or
            lawful permanent resident family members to file their own
            immigration petition.
          </p>
          <p className="text-slate-900 font-semibold text-base sm:text-lg mb-6">
            You may qualify under one of the following family relationships:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                1. Spouse or Former Spouse
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                You may be eligible if you are married to, or were married to, a
                U.S. citizen or lawful permanent resident who subjected you or
                your child to battery or extreme cruelty.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A spouse filing under VAWA must generally show the marriage was
                entered into in good faith. Certain former spouses may remain
                eligible if they file within the applicable period after divorce
                and meet the related legal requirements.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                2. Child of an Abusive U.S. Citizen or Permanent Resident
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                An abused child may qualify if the parent is a U.S. citizen or
                lawful permanent resident. The child&apos;s age, marital status,
                relationship, and other statutory requirements matter.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                3. Parent of an Abusive U.S. Citizen
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A parent may qualify if the abusive son or daughter is a U.S.
                citizen and at least 21 years old.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 mb-6">
            <h3 className={`text-xl sm:text-2xl font-bold text-[#0B1829] mb-3 ${bitter.className}`}>
              Other Requirements USCIS Reviews
            </h3>
            <p className="text-slate-700 text-base mb-4">
              Applicants generally need to establish:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 text-sm sm:text-base">
              {otherRequirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-l-4 border-red-700 bg-[#F1F5FA] p-6">
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed mb-3">
              Note: You do not need to stay in the abusive relationship to file
              a VAWA self-petition. Under qualifying circumstances, you may
              still apply
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-800 text-sm sm:text-base">
              {noteItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VawaBenefitsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight mb-4 ${bitter.className}`}
          >
            Benefits of VAWA Immigration
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full mb-6" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-8">
            Filing a VAWA self-petition offers immediate legal safeguards while
            your case is pending, as well as potential long-term immigration
            benefits after approval. However, approval of Form I-360 does not
            automatically grant a Green Card, work permit, or U.S. citizenship.
            Your options depend on your eligibility, immigration status, and
            visa availability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Immediate Filing Protections (Apply Upon Submission):
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900">
                    Ability to petition independently:
                  </span>{" "}
                  Your VAWA case does not require the abusive family member to
                  file or support your petition.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Protection under VAWA confidentiality rules:
                  </span>{" "}
                  USCIS must follow special federal privacy protections (8
                  U.S.C. § 1367) when handling VAWA-related information while
                  your petition is pending and after adjudication.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Post-Approval Immigration Benefits (After Form I-360 Approval):
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900">
                    Green Card eligibility:
                  </span>{" "}
                  You may apply for lawful permanent residence if you meet the
                  requirements and an immigrant visa is available.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Work authorization:
                  </span>{" "}
                  You may qualify for an Employment Authorization Document
                  (EAD), depending on your case and filing category.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">
                    Path to{" "}
                    <Link
                      href="/immigration-lawyer-for-citizenship-lakeland"
                      className="text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                    >
                      U.S. citizenship
                    </Link>
                    :
                  </span>{" "}
                  After receiving a Green Card, you may become eligible to apply
                  for naturalization once you meet the required residency and
                  other conditions.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
