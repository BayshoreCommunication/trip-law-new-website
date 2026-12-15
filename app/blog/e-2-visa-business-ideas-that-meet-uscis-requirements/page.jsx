import PageHeroSection from "@/components/shared/PageHeroSection";
import E2VisaBusinessIdeasThatMeetUscisRequirements from "@/components/static-blogs/blogs/e-2-visa-business-ideas-that-meet-uscis-requirements";
import {
  E2_VISA_BUSINESS_IDEAS_CANONICAL_URL,
  E2_VISA_BUSINESS_IDEAS_FEATURE_IMAGE,
  E2_VISA_BUSINESS_IDEAS_FEATURE_IMAGE_ALT,
  E2_VISA_BUSINESS_IDEAS_META_DESCRIPTION,
  E2_VISA_BUSINESS_IDEAS_META_TITLE,
} from "@/components/static-blogs/blogs/e2VisaBusinessIdeasThatMeetUscisRequirementsMeta";
import GetAllPostData from "@/lib/GetAllPostData";

const canonicalUrl = E2_VISA_BUSINESS_IDEAS_CANONICAL_URL;
const featureImageUrl = `https://www.trip-law.com${E2_VISA_BUSINESS_IDEAS_FEATURE_IMAGE}`;

export const metadata = {
  title: `${E2_VISA_BUSINESS_IDEAS_META_TITLE} | Trip Law`,
  description: E2_VISA_BUSINESS_IDEAS_META_DESCRIPTION,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: E2_VISA_BUSINESS_IDEAS_META_TITLE,
    description: E2_VISA_BUSINESS_IDEAS_META_DESCRIPTION,
    images: [
      {
        url: featureImageUrl,
        width: 1000,
        height: 510,
        alt: E2_VISA_BUSINESS_IDEAS_FEATURE_IMAGE_ALT,
      },
    ],
    url: canonicalUrl,
    type: "article",
    siteName: "Trip Law",
  },
  twitter: {
    card: "summary_large_image",
    title: E2_VISA_BUSINESS_IDEAS_META_TITLE,
    description: E2_VISA_BUSINESS_IDEAS_META_DESCRIPTION,
    images: [featureImageUrl],
  },
};

export default async function E2VisaBusinessIdeasThatMeetUscisRequirementsPage() {
  const allBlogsData = await GetAllPostData();

  return (
    <>
      <PageHeroSection image="/assets/hero-img/blog.jpg" titleH2="Blog" />
      <E2VisaBusinessIdeasThatMeetUscisRequirements
        allBlogsData={allBlogsData}
      />
    </>
  );
}
