import React from "react";
import Image from "next/image";
import { bitter } from "@/lib/fonts";
import { BOND_IMAGE_METADATA } from "./bondImagesMeta";

const evidenceCards = [
  {
    title: "Proof of Family Relationships",
    intro:
      "Family records can show the person's responsibilities and connections in the United States.",
    listLabel: "Examples include:",
    items: [
      "Marriage certificates.",
      "Children's birth certificates.",
      "School enrollment records.",
      "Documents showing responsibility for dependent family members.",
      "Medical records when a family member depends on the detained person for care.",
    ],
  },
  {
    title: "Proof of Residence and Community Connections",
    intro:
      "A stable address can support an argument about where the person plans to live after release.",
    listLabel: "Possible documents include:",
    items: [
      "Lease agreements.",
      "Mortgage statements.",
      "Utility bills.",
      "Property records.",
      "Letters from household members.",
      "Documents confirming a long-term residential address.",
    ],
  },
  {
    title: "Employment and Financial Records",
    intro:
      "Employment records may help establish a person's routine and community connections.",
    listLabel: "Examples include:",
    items: [
      "Employer letters.",
      "Recent pay statements.",
      "Employment verification.",
      "Tax returns.",
      "Business ownership records.",
      "Documents showing ongoing financial responsibilities.",
    ],
  },
  {
    title: "Criminal History and Court Records",
    intro:
      "The judge may examine criminal history when assessing danger and bond eligibility.",
    listLabel: "Relevant records can include:",
    items: [
      "Certified criminal court dispositions.",
      "Police reports when relevant.",
      "Proof of completed probation.",
      "Sentencing records.",
      "Evidence of rehabilitation or completed treatment programs.",
    ],
    footer:
      "A criminal charge and a criminal conviction are different legal events. The record must accurately explain the outcome of each case.",
  },
  {
    title: "Sponsor and Support Letters",
    intro:
      "A family member, employer, or community member may provide a letter describing their relationship with the detained person and their willingness to support future court attendance.",
    listLabel: "A useful support letter may explain:",
    items: [
      "How long the writer has known the person.",
      "The relationship between the writer and the detained individual.",
      "Where the person can live after release.",
      "Whether transportation to immigration court is available.",
      "What practical support the writer can provide.",
    ],
  },
  {
    title: "Immigration and Court Records",
    intro:
      "The immigration file can contain important information about the person's detention and court history.",
    listLabel: "Relevant documents may include:",
    items: [
      "Notice to Appear (Form I-862).",
      "Notice of Custody Determination (Form I-286), when issued.",
      "Previous immigration court orders.",
      "Prior removal or deportation orders.",
      "Immigration applications and notices.",
      "Records of previous court appearances.",
      "ICE custody and transfer information.",
    ],
  },
];

const step1ReviewItems = [
  "Full legal name and date of birth.",
  "Country of birth.",
  "Alien Registration Number (A-Number).",
  "Current detention facility.",
  "ICE arrest and custody information.",
  "Notice to Appear and previous immigration records.",
];

const contactSituations = [
  {
    label: "ICE has arrested a family member:",
    detail:
      "You need to locate the person and understand the reason for detention.",
  },
  {
    label: "The detained person has received a custody decision:",
    detail: "You want an attorney to review the ICE bond determination.",
  },
  {
    label: "ICE has transferred the person:",
    detail:
      "You need to confirm the new facility and the immigration court responsible for the detention location.",
  },
  {
    label: "The person has a previous removal order:",
    detail:
      "You need to understand how the order affects detention and possible legal remedies.",
  },
  {
    label: "The person has a criminal record:",
    detail:
      "You need a review of convictions, charges, and mandatory detention provisions.",
  },
  {
    label: "The family has strong community ties:",
    detail:
      "You want to organize proof of residence, employment, family responsibilities, and available support.",
  },
  {
    label: "A previous bond request was denied:",
    detail:
      "You need to understand possible appeal rights or whether materially changed circumstances support another request.",
  },
  {
    label: "The person has an upcoming immigration court date:",
    detail:
      "You want to understand how the detention matter relates to the removal case.",
  },
];

export function BondEvidenceSection() {
  const { bondEvidence } = BOND_IMAGE_METADATA;

  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7 space-y-4">
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
              >
                What Evidence Can Support an Immigration Bond Request?
              </h2>
              <div className="h-[3px] w-20 bg-red-700 rounded-full" />
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                The exact documents depend on the person&apos;s circumstances. A
                strong evidence package presents accurate, organized records
                rather than relying on unsupported statements.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200">
                <Image
                  src={bondEvidence.src}
                  alt={bondEvidence.alt}
                  title={bondEvidence.title}
                  data-description={bondEvidence.description}
                  width={bondEvidence.width}
                  height={bondEvidence.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {evidenceCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
              >
                <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                  {card.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {card.intro}
                </p>
                <p className="text-slate-900 font-semibold text-sm sm:text-base">
                  {card.listLabel}
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {card.footer && (
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed pt-1">
                    {card.footer}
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

export function BondProcessSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              How the Immigration Bond Hearing Process Works
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The immigration bond process begins with locating the detained
              person and identifying the legal authority for detention. The
              attorney then reviews eligibility, prepares evidence, and handles
              the appropriate court request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Step 1: Locate the Detained Person and Review the Records
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The first step is confirming where ICE is holding the person.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Families can use the official ICE Online Detainee Locator System
                with the person&apos;s A-Number or biographical details.
              </p>
              <p className="text-slate-900 font-semibold text-sm sm:text-base">
                The legal review may involve:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                {step1ReviewItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                ICE may transfer a person between facilities. The family should
                confirm the current detention location before making
                arrangements.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Step 2: Review Bond Eligibility and Prepare Evidence
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The attorney reviews the applicable detention statute and
                determines whether an immigration judge can consider a bond
                request.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If a bond hearing is legally available, the evidence package can
                include residence records, family documents, employment
                information, court records, and sponsor letters.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The preparation also addresses possible government concerns
                about flight risk, public safety, and compliance with future
                court proceedings.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Step 3: Request the Bond Hearing and Present the Case
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A bond redetermination request is generally submitted in
                writing, although an oral request may also be available under
                EOIR procedures.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The hearing takes place separately from the removal case. The
                immigration judge reviews the evidence and arguments before
                making a custody decision.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The person may receive a bond order, a denial, or another ruling
                based on jurisdiction and the evidence.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-7 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Step 4: Follow the Release or Further Review Procedures
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If the judge grants bond, the release process requires
                completion of the applicable ICE bond requirements.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The person may need an eligible obligor to pay the bond through
                the designated ICE process. Payment and release arrangements are
                separate from the judge&apos;s decision.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                If the judge denies bond or sets an amount the person wishes to
                challenge, an appeal or a later request based on materially
                changed circumstances may be available, depending on the case.
              </p>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A bond hearing does not replace the removal case. The released
                person must continue attending scheduled immigration court
                hearings and comply with all applicable reporting requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BondWhenToContactSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="max-w-4xl space-y-4">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              When Should You Contact an Immigration Bond Hearing Lawyer?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Contact an immigration bond hearing lawyer as soon as you learn
              ICE has detained you or a family member. A family member can begin
              gathering documents even while the detained person remains in ICE
              custody. Do not wait for a scheduled removal hearing before
              checking whether a separate custody review is available.
            </p>
            <p className="text-slate-900 font-semibold text-base">
              Consider requesting legal guidance in situations such as:
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {contactSituations.map((item) => (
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
