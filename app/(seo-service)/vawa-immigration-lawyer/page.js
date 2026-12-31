import {
  VAWA_IMAGE_METADATA,
  VawaHeroSection,
  VawaEligibilitySection,
  VawaBenefitsSection,
  VawaProcessSection,
  VawaEvidenceSection,
  VawaDenialSection,
  VawaTimelineSection,
  VawaAlternativesSection,
  VawaCostsSection,
  VawaWhyChooseSection,
  VawaApartSection,
  VawaCasesWeHandleSection,
  VawaOfficeLocationSection,
  VawaTestimonialsSection,
  VawaFinalCtaSection,
  VawaFaqSection,
} from "@/components/seo-service/vawa-immigration-lawyer";
import ScheduleConsultationCta from "@/components/shared/ScheduleConsultationCta";

const CANONICAL_URL = "https://www.trip-law.com/vawa-immigration-lawyer";
const META_TITLE = "VAWA Immigration Lawyer Near Me in Lakeland, FL | Trip Law";
const META_DESCRIPTION =
  "Trip Law, P.A. assists eligible survivors with VAWA Form I-360 self-petitions in Lakeland, FL. Call (863) 599-6735 for a confidential consultation.";

const { heroBg, evidenceGuide, attorneyTeam, consultation } =
  VAWA_IMAGE_METADATA;

const schemaImages = [
  ["#hero-banner-image", heroBg],
  ["#evidence-guide-image", evidenceGuide],
  ["#attorney-team-image", attorneyTeam],
  ["#consultation-image", consultation],
].map(([fragment, imgMeta]) => ({
  "@type": "ImageObject",
  "@id": `${CANONICAL_URL}${fragment}`,
  contentUrl: `https://www.trip-law.com${imgMeta.src}`,
  url: `https://www.trip-law.com${imgMeta.src}`,
  name: imgMeta.title,
  caption: imgMeta.alt,
  description: imgMeta.description,
  width: imgMeta.width,
  height: imgMeta.height,
  encodingFormat: "image/webp",
}));

export const metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: "Trip Law",
    images: [
      {
        url: `https://www.trip-law.com${heroBg.src}`,
        width: heroBg.width,
        height: heroBg.height,
        alt: heroBg.alt,
        type: "image/webp",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [
      {
        url: `https://www.trip-law.com${heroBg.src}`,
        width: heroBg.width,
        height: heroBg.height,
        alt: heroBg.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

const vawaSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.trip-law.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "VAWA Immigration Lawyer Near Me in Lakeland, FL",
          item: CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: META_TITLE,
      description: META_DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.trip-law.com/#website",
        url: "https://www.trip-law.com/",
        name: "Trip Law",
      },
      mainEntity: {
        "@id": `${CANONICAL_URL}#legalservice`,
      },
      primaryImageOfPage: {
        "@id": `${CANONICAL_URL}#hero-banner-image`,
      },
      breadcrumb: {
        "@id": `${CANONICAL_URL}#breadcrumb`,
      },
    },
    {
      "@type": ["LegalService", "Attorney"],
      "@id": `${CANONICAL_URL}#legalservice`,
      name: "Trip Law, P.A.",
      url: CANONICAL_URL,
      telephone: "+1-863-599-6735",
      email: "info@triplaw.com",
      image: [
        `https://www.trip-law.com${heroBg.src}`,
        `https://www.trip-law.com${attorneyTeam.src}`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5304 Florida Ave S Ste. 406-I",
        addressLocality: "Lakeland",
        addressRegion: "FL",
        postalCode: "33813",
        addressCountry: "US",
      },
      founder: {
        "@type": "Person",
        name: "Hardam Tripathi, Esq.",
      },
      serviceType: "VAWA Immigration Lawyer Near Me in Lakeland, FL",
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    ...schemaImages,
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I file a VAWA petition if my spouse does not know about it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A VAWA self-petitioner can file Form I-360 without the abusive spouse's knowledge or consent. USCIS also applies special confidentiality protections to VAWA filings.",
          },
        },
        {
          "@type": "Question",
          name: "Can I file under VAWA after getting divorced?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some former spouses may remain eligible if they meet the applicable requirements. The petition must be filed within two years after the divorce, the divorce must have a connection to the abuse, and you generally must not remarry before Form I-360 is approved.",
          },
        },
        {
          "@type": "Question",
          name: "Can I include my children in my VAWA case?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Unmarried children under age 21 may generally be included as derivative beneficiaries if you are filing as an abused spouse or an abused child self-petitioner. However, under INA § 204(a)(1)(A)(vii), abused parent self-petitioners cannot include derivative children on their Form I-360. Because age-out protections and family circumstances vary, an individual eligibility review can confirm whether a child qualifies to be included.",
          },
        },
        {
          "@type": "Question",
          name: "Can I receive work authorization through a VAWA case?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some VAWA applicants may qualify for employment authorization, depending on the status of the petition and their eligibility for related immigration benefits. Filing Form I-360 alone does not automatically grant permission to work.",
          },
        },
        {
          "@type": "Question",
          name: "Does a VAWA approval automatically give me a Green Card?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Approval of Form I-360 establishes the relevant immigrant classification, but you must also meet the requirements for lawful permanent residence. Some applicants may file Form I-485 when a visa is available and other conditions are met.",
          },
        },
      ],
    },
  ],
};

export default function VawaImmigrationLawyerPage() {
  return (
    <>
      <script
        id="vawa-immigration-lawyer-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vawaSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-[600px] md:min-h-[720px] bg-white">
        <VawaHeroSection />
        <VawaEligibilitySection />
        <VawaBenefitsSection />
        <ScheduleConsultationCta />
        <VawaProcessSection />
        <VawaEvidenceSection />
        <VawaDenialSection />
        <ScheduleConsultationCta />
        <VawaTimelineSection />
        <VawaAlternativesSection />
        <VawaCostsSection />
        <ScheduleConsultationCta />
        <VawaWhyChooseSection />
        <VawaApartSection />
        <VawaCasesWeHandleSection />
        <ScheduleConsultationCta />
        <VawaOfficeLocationSection />
        <VawaTestimonialsSection />
        <VawaFinalCtaSection />
        <ScheduleConsultationCta />
        <VawaFaqSection />
      </main>
    </>
  );
}
