import React from "react";
import Image from "next/image";
import Link from "next/link";
import { bitter } from "@/lib/fonts";
import { VAWA_IMAGE_METADATA } from "./vawaImagesMeta";

const relationshipEvidence = [
  "Marriage certificates",
  "Divorce decrees, when applicable",
  "Birth certificates",
  "Adoption records",
  "Documents showing the abusive relative's U.S. citizenship or permanent resident status",
];

const abuseEvidence = [
  "Police reports",
  "Medical records",
  "Counseling or mental health records",
  "Photographs of injuries or property damage",
  "Court documents",
  "Protective orders",
  "Statements from witnesses",
  "Records from domestic violence support organizations",
];

const residenceEvidence = [
  "Lease agreements",
  "Utility bills",
  "Bank statements",
  "Insurance records",
  "Official mail",
  "School or medical records showing a shared address",
];

export function VawaProcessSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight mb-4 ${bitter.className}`}
          >
            How Our Attorney Helps With Your VAWA Application Process
          </h2>
          <div className="h-[3px] w-20 bg-red-700 rounded-full mb-6" />

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-8">
            A VAWA self-petition requires careful preparation. The application
            must explain your qualifying relationship, the abuse, your shared
            residence, and other eligibility requirements. The evidence should
            support the facts in your personal statement and application.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Reviewing Your Immigration and Family History
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The process begins with a review of your relationship with the
                abusive family member and your immigration background. The
                review may cover marriage records, birth certificates, prior
                immigration filings, residence history, and any earlier contact
                with immigration authorities.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Preparing Form I-360
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Form I-360 is the main petition used for VAWA self-petitioning.
                The form and supporting documents must accurately describe your
                eligibility. Your petition should address the relevant legal
                requirements and include credible evidence.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Organizing Supporting Documents
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Evidence may come from different sources. Trip Law can review
                available records and help organize documents relevant to your
                case. If certain records are unavailable, the legal team can
                discuss other forms of evidence permitted under the rules.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Reviewing Related Immigration Options
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Depending on their circumstances and visa availability, VAWA
                self-petitioners may also qualify to apply for lawful permanent
                residence (Form I-485) or work authorization. During the Green
                Card stage and when evaluating good moral character for Form
                I-360, USCIS reviews potential grounds of inadmissibility,
                though VAWA applicants receive special statutory protections.
                Specifically, VAWA self-petitioners are exempt from the public
                charge rule (INA § 212(a)(4)(E)), may adjust status despite
                entering without inspection or violating visa terms (INA §
                245(a), (c)), and may qualify for VAWA-specific exceptions or{" "}
                <Link
                  href="/immigration-waiver-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  immigration waivers
                </Link>{" "}
                if other issues arise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VawaEvidenceSection() {
  const { evidenceGuide } = VAWA_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7 space-y-4">
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
              >
                What Evidence Can Support a VAWA Petition?
              </h2>
              <div className="h-[3px] w-20 bg-red-700 rounded-full" />
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                USCIS considers any credible relevant evidence when reviewing a
                VAWA self-petition, while retaining discretion to determine
                credibility and evidentiary weight. You do not need every
                document listed below. The evidence available in your case will
                depend on your circumstances.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200 bg-white">
                <Image
                  src={evidenceGuide.src}
                  alt={evidenceGuide.alt}
                  title={evidenceGuide.title}
                  data-description={evidenceGuide.description}
                  width={evidenceGuide.width}
                  height={evidenceGuide.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Evidence of the Qualifying Relationship
              </h3>
              <p className="text-slate-700 text-sm sm:text-base">Examples include:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base">
                {relationshipEvidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Evidence of Abuse
              </h3>
              <p className="text-slate-700 text-sm sm:text-base">Possible records include:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base">
                {abuseEvidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Evidence of Shared Residence
              </h3>
              <p className="text-slate-700 text-sm sm:text-base">You may use documents such as:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base">
                {residenceEvidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Personal Statement
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Your written statement can explain the relationship, good-faith
                marriage, events involving abuse, shared residence, and relevant
                details about your circumstances. It should be truthful, clear,
                and consistent with the supporting evidence.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3 md:col-span-2">
              <h3 className={`text-lg sm:text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Good Moral Character Evidence
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Depending on your circumstances, USCIS may review police
                clearances, background information, and other records relevant
                to good moral character.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
