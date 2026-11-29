import PageHeroSection from "@/components/shared/PageHeroSection";
import E2VisaEmployeeEligibilityExplained from "@/components/static-blogs/blogs/e-2-visa-employee-eligibility-explained";
import {
  E2_EMPLOYEE_ELIGIBILITY_CANONICAL_URL,
  E2_EMPLOYEE_ELIGIBILITY_FEATURE_IMAGE,
  E2_EMPLOYEE_ELIGIBILITY_FEATURE_IMAGE_ALT,
  E2_EMPLOYEE_ELIGIBILITY_META_DESCRIPTION,
  E2_EMPLOYEE_ELIGIBILITY_META_TITLE,
} from "@/components/static-blogs/blogs/e2VisaEmployeeEligibilityExplainedMeta";
import GetAllPostData from "@/lib/GetAllPostData";

const canonicalUrl = E2_EMPLOYEE_ELIGIBILITY_CANONICAL_URL;
const featureImageUrl = `https://www.trip-law.com${E2_EMPLOYEE_ELIGIBILITY_FEATURE_IMAGE}`;

export const metadata = {
  title: `${E2_EMPLOYEE_ELIGIBILITY_META_TITLE} | Trip Law`,
  description: E2_EMPLOYEE_ELIGIBILITY_META_DESCRIPTION,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: E2_EMPLOYEE_ELIGIBILITY_META_TITLE,
    description: E2_EMPLOYEE_ELIGIBILITY_META_DESCRIPTION,
    images: [
      {
        url: featureImageUrl,
        width: 1000,
        height: 510,
        alt: E2_EMPLOYEE_ELIGIBILITY_FEATURE_IMAGE_ALT,
      },
    ],
    url: canonicalUrl,
    type: "article",
    siteName: "Trip Law",
  },
  twitter: {
    card: "summary_large_image",
    title: E2_EMPLOYEE_ELIGIBILITY_META_TITLE,
    description: E2_EMPLOYEE_ELIGIBILITY_META_DESCRIPTION,
    images: [featureImageUrl],
  },
};

export default async function E2VisaEmployeeEligibilityExplainedPage() {
  const allBlogsData = await GetAllPostData();

  return (
    <>
      <PageHeroSection image="/assets/hero-img/blog.jpg" titleH2="Blog" />
      <E2VisaEmployeeEligibilityExplained allBlogsData={allBlogsData} />
    </>
  );
}
