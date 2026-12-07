import PageHeroSection from "@/components/shared/PageHeroSection";
import CanYouBuyAnExistingBusinessForAnE2Visa from "@/components/static-blogs/blogs/can-you-buy-an-existing-business-for-an-e-2-visa";
import {
  BUY_EXISTING_BUSINESS_E2_CANONICAL_URL,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_ALT,
  BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
  BUY_EXISTING_BUSINESS_E2_META_TITLE,
} from "@/components/static-blogs/blogs/canYouBuyAnExistingBusinessForAnE2VisaMeta";
import GetAllPostData from "@/lib/GetAllPostData";

const canonicalUrl = BUY_EXISTING_BUSINESS_E2_CANONICAL_URL;
const featureImageUrl = `https://www.trip-law.com${BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE}`;

export const metadata = {
  title: `${BUY_EXISTING_BUSINESS_E2_META_TITLE} | Trip Law`,
  description: BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: BUY_EXISTING_BUSINESS_E2_META_TITLE,
    description: BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
    images: [
      {
        url: featureImageUrl,
        width: 1000,
        height: 510,
        alt: BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_ALT,
      },
    ],
    url: canonicalUrl,
    type: "article",
    publishedTime: "2026-12-07",
    modifiedTime: "2026-12-07",
    siteName: "Trip Law",
  },
  twitter: {
    card: "summary_large_image",
    title: BUY_EXISTING_BUSINESS_E2_META_TITLE,
    description: BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
    images: [featureImageUrl],
  },
};

export default async function CanYouBuyAnExistingBusinessForAnE2VisaPage() {
  const allBlogsData = await GetAllPostData();

  return (
    <>
      <PageHeroSection image="/assets/hero-img/blog.jpg" titleH2="Blog" />
      <CanYouBuyAnExistingBusinessForAnE2Visa allBlogsData={allBlogsData} />
    </>
  );
}
