import {
  WAIVER_FAQS,
  WAIVER_IMAGE_METADATA,
  WaiverHeroSection,
  WaiverWhatIsSection,
  WaiverProblemsSection,
  WaiverFormsSection,
  WaiverEligibilitySection,
  WaiverHardshipSection,
  WaiverDocumentsSection,
  WaiverHowAttorneyHandlesSection,
  WaiverAfterUscisReceivesSection,
  WaiverProcessingTimeSection,
  WaiverApprovedOrDeniedSection,
  WaiverCostSection,
  WaiverWhyChooseSection,
  WaiverApartSection,
  WaiverCasesWeHandleSection,
  WaiverOfficeLocationSection,
  WaiverTestimonialsSection,
  WaiverFinalCtaSection,
  WaiverFaqSection,
} from "@/components/seo-service/immigration-waiver-lawyer";
import ScheduleConsultationCta from "@/components/shared/ScheduleConsultationCta";

const CANONICAL_URL = "https://www.trip-law.com/immigration-waiver-lawyer";
const META_TITLE = "Immigration Waiver Lawyer Near Me | Trip Law, Lakeland";
const META_DESCRIPTION =
  "Need an immigration waiver in Lakeland, FL? Trip Law helps with I-601, I-601A, prior removal and other inadmissibility issues. Request a free consultation.";

const { heroBg, waiverEvidence, attorneyTeam, consultation } =
  WAIVER_IMAGE_METADATA;

const schemaImages = [
  ["#hero-banner-image", heroBg],
  ["#waiver-evidence-image", waiverEvidence],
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

const waiverSchema = {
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
          name: "Immigration Waiver Lawyer Near Me",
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
        name: "Trip Law, P.A.",
        url: "https://www.trip-law.com/",
      },
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@id": `${CANONICAL_URL}#hero-banner-image` },
      about: { "@id": `${CANONICAL_URL}#legalservice` },
    },
    {
      "@type": ["LegalService", "Attorney"],
      "@id": `${CANONICAL_URL}#legalservice`,
      name: "Trip Law, P.A. - Immigration Waiver Lawyer Near Me",
      url: CANONICAL_URL,
      telephone: "+1-863-599-6735",
      email: "info@trip-law.com",
      image: schemaImages.map((img) => ({ "@id": img["@id"] })),
      description: META_DESCRIPTION,
      priceRange: "$$",
      founder: {
        "@type": "Person",
        name: "Hardam Tripathi, Esq.",
        jobTitle: "Immigration Attorney",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "5304 Florida Ave S Ste. 406-I",
        addressLocality: "Lakeland",
        addressRegion: "FL",
        postalCode: "33813",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Lakeland" },
        { "@type": "State", name: "Florida" },
        { "@type": "Country", name: "United States" },
      ],
      serviceType: [
        "Immigration Waiver of Inadmissibility",
        "Form I-601 Waiver",
        "Form I-601A Provisional Unlawful Presence Waiver",
        "Form I-212 Permission to Reapply After Removal",
        "Form I-192 Advance Permission to Enter as a Nonimmigrant",
      ],
    },
    ...schemaImages,
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL_URL}#faq`,
      mainEntity: WAIVER_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ImmigrationWaiverLawyerPage() {
  return (
    <>
      <script
        id="immigration-waiver-lawyer-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(waiverSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-[600px] md:min-h-[720px] bg-white">
        <WaiverHeroSection />
        <WaiverWhatIsSection />
        <WaiverProblemsSection />
        <ScheduleConsultationCta />
        <WaiverFormsSection />
        <WaiverEligibilitySection />
        <WaiverHardshipSection />
        <ScheduleConsultationCta />
        <WaiverDocumentsSection />
        <WaiverHowAttorneyHandlesSection />
        <WaiverAfterUscisReceivesSection />
        <ScheduleConsultationCta />
        <WaiverProcessingTimeSection />
        <WaiverApprovedOrDeniedSection />
        <WaiverCostSection />
        <ScheduleConsultationCta />
        <WaiverWhyChooseSection />
        <WaiverApartSection />
        <WaiverCasesWeHandleSection />
        <ScheduleConsultationCta />
        <WaiverOfficeLocationSection />
        <WaiverTestimonialsSection />
        <WaiverFinalCtaSection />
        <ScheduleConsultationCta />
        <WaiverFaqSection />
      </main>
    </>
  );
}
