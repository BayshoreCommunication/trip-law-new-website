import {
  BOND_FAQS,
  BOND_IMAGE_METADATA,
  BondHeroSection,
  BondQualifyAndConsultationSection,
  BondWhatIsSection,
  BondHowTripLawAssistsSection,
  BondWhatHappensDuringSection,
  BondEvidenceSection,
  BondProcessSection,
  BondWhenToContactSection,
  BondFactorsSection,
  BondTimelineSection,
  BondAfterGrantSection,
  BondWhyContactSection,
  BondDifferentSection,
  BondCasesWeHandleSection,
  BondOfficeLocationSection,
  BondFaqSection,
  BondFinalCtaSection,
} from "@/components/seo-service/immigration-bond-hearing-lawyer";
import ScheduleConsultationCta from "@/components/shared/ScheduleConsultationCta";

const CANONICAL_URL =
  "https://www.trip-law.com/immigration-bond-hearing-lawyer";
const META_TITLE = "Immigration Bond Hearing Lawyer | For ICE Detained Families";
const META_DESCRIPTION =
  "If ICE has detained you or family members, Trip Law, P.A. can help you understand the available bond hearing options. Call (863) 599-6735 for free consultation.";

const { heroBg, bondEvidence, attorneyTeam, consultation } =
  BOND_IMAGE_METADATA;

const schemaImages = [
  ["#hero-banner-image", heroBg],
  ["#bond-evidence-image", bondEvidence],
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

const bondHearingSchema = {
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
          name: "Immigration Bond Hearing Lawyer",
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
      name: "Trip Law, P.A. - Immigration Bond Hearing Lawyer",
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
        "Immigration Bond Hearing Representation",
        "ICE Custody Redetermination",
        "Detention and Removal Defense",
        "Immigration Court Bond Requests",
      ],
    },
    ...schemaImages,
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL_URL}#faq`,
      mainEntity: BOND_FAQS.map((faq) => ({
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

export default function ImmigrationBondHearingLawyerPage() {
  return (
    <>
      <script
        id="immigration-bond-hearing-lawyer-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bondHearingSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-[600px] md:min-h-[720px] bg-white">
        <BondHeroSection />
        <BondQualifyAndConsultationSection />
        <BondWhatIsSection />
        <ScheduleConsultationCta />
        <BondHowTripLawAssistsSection />
        <BondWhatHappensDuringSection />
        <BondEvidenceSection />
        <ScheduleConsultationCta />
        <BondProcessSection />
        <BondWhenToContactSection />
        <BondFactorsSection />
        <ScheduleConsultationCta />
        <BondTimelineSection />
        <BondAfterGrantSection />
        <BondWhyContactSection />
        <ScheduleConsultationCta />
        <BondDifferentSection />
        <BondCasesWeHandleSection />
        <BondOfficeLocationSection />
        <ScheduleConsultationCta />
        <BondFaqSection />
        <BondFinalCtaSection />
      </main>
    </>
  );
}
