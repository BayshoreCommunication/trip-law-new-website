import React from "react";
import Link from "next/link";
import { bitter } from "@/lib/fonts";

const costRows = [
  {
    category: "USCIS Filing Fees",
    item: "Form I-360 (VAWA Self-Petition)",
    cost: "$0",
    notes: "Fee-exempt for VAWA petitioners",
  },
  {
    category: "USCIS Filing Fees",
    item: "Form I-485 (Green Card / Adjustment of Status)",
    cost: "$0",
    notes: "Fee-exempt for VAWA petitioners",
  },
  {
    category: "USCIS Filing Fees",
    item: "Form I-765 (Work Permit) & Form I-131 (Travel)",
    cost: "$0",
    notes: "Fee-exempt for VAWA petitioners",
  },
  {
    category: "Supporting Evidence",
    item: "Psychological Evaluation (Telehealth/FL)",
    cost: "$900 – $1,800",
    notes: "Optional; only needed if documenting extreme cruelty without other records",
  },
  {
    category: "Supporting Evidence",
    item: "Certified Document Translations",
    cost: "$25 – $60 / page",
    notes:
      "Required for any non-English document submitted to USCIS (such as birth, marriage, police, medical, or court records, or witness statements)",
  },
];

export function VawaAlternativesSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-white text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              When Is It Better to Apply for Other Immigration Protection Than
              VAWA?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              VAWA may be an option for certain people abused by a qualifying
              U.S. citizen or lawful permanent resident family member. However,
              your circumstances may fit another form of immigration protection
              if you experienced human trafficking, suffered harm from a
              qualifying crime, or fear persecution in your home country.
            </p>
            <p className="text-slate-900 font-semibold text-base">
              Other immigration options include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                T Visa for Survivors of Human Trafficking
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                You may qualify for a{" "}
                <Link
                  href="/t-visa-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  T Visa
                </Link>{" "}
                if you experienced a qualifying form of human trafficking, are
                physically present in the United States because of trafficking,
                and meet the program&apos;s other requirements. Applicants must
                generally also comply with reasonable requests for assistance
                from law enforcement, subject to exceptions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                U Visa for Victims of Qualifying Crimes
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                A{" "}
                <Link
                  href="/u-visa-immigration-lawyer"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  U Visa
                </Link>{" "}
                may be available if you experienced a qualifying criminal
                activity, suffered substantial physical or mental abuse, and
                have information about the crime. You must generally have been
                helpful, be helpful, or be likely to be helpful to law
                enforcement or another qualifying authority. A required law
                enforcement certification is also part of the petition process.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-sm space-y-3">
              <h3 className={`text-xl font-bold text-[#0B1829] ${bitter.className}`}>
                Asylum for People Who Fear Persecution
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                You may qualify for{" "}
                <Link
                  href="/asylum-lawyer-lakeland"
                  className="font-semibold text-[#0B1829] underline decoration-red-700 underline-offset-4 hover:text-red-700"
                >
                  asylum
                </Link>{" "}
                if you are in the United States and have suffered past
                persecution or fear future persecution in your home country
                because of your race, religion, nationality, political opinion,
                or membership in a particular social group. Asylum has specific
                eligibility rules and filing deadlines, with limited exceptions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VawaCostsSection() {
  return (
    <section className="w-full py-12 lg:py-16 bg-[#FAFBFD] text-slate-800 border-b border-slate-200">
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl space-y-4 mb-8">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1829] leading-tight ${bitter.className}`}
            >
              VAWA Application Costs: What Should You Expect?
            </h2>
            <div className="h-[3px] w-20 bg-red-700 rounded-full" />
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              The cost of pursuing a VAWA case depends on the legal services
              required and any related applications you may need.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[640px] w-full text-left border-collapse bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
              <thead>
                <tr className="bg-[#0B1829] text-white">
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Category
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Item
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Estimated Cost
                  </th>
                  <th scope="col" className="py-4 px-5 text-sm font-bold uppercase tracking-wider">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {costRows.map((row, idx) => (
                  <tr
                    key={row.item}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-[#0B1829] align-top">
                      {row.category}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-800 align-top">
                      {row.item}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-semibold text-red-700 align-top whitespace-nowrap">
                      {row.cost}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700 align-top leading-relaxed">
                      {row.notes}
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
