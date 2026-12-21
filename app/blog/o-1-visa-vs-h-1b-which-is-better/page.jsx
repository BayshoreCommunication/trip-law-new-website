import PageHeroSection from "@/components/shared/PageHeroSection";
import O1VisaVsH1bWhichIsBetter from "@/components/static-blogs/blogs/o-1-visa-vs-h-1b-which-is-better";
import {
  O1_VS_H1B_CANONICAL_URL,
  O1_VS_H1B_FEATURE_IMAGE,
  O1_VS_H1B_FEATURE_IMAGE_ALT,
  O1_VS_H1B_META_DESCRIPTION,
  O1_VS_H1B_META_TITLE,
} from "@/components/static-blogs/blogs/o1VisaVsH1bWhichIsBetterMeta";
import GetAllPostData from "@/lib/GetAllPostData";

const canonicalUrl = O1_VS_H1B_CANONICAL_URL;
const featureImageUrl = `https://www.trip-law.com${O1_VS_H1B_FEATURE_IMAGE}`;

export const metadata = {
  title: `${O1_VS_H1B_META_TITLE} | Trip Law`,
  description: O1_VS_H1B_META_DESCRIPTION,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: O1_VS_H1B_META_TITLE,
    description: O1_VS_H1B_META_DESCRIPTION,
    images: [
      {
        url: featureImageUrl,
        width: 720,
        height: 367,
        alt: O1_VS_H1B_FEATURE_IMAGE_ALT,
      },
    ],
    url: canonicalUrl,
    type: "article",
    siteName: "Trip Law",
  },
  twitter: {
    card: "summary_large_image",
    title: O1_VS_H1B_META_TITLE,
    description: O1_VS_H1B_META_DESCRIPTION,
    images: [featureImageUrl],
  },
};

export default async function O1VisaVsH1bWhichIsBetterPage() {
  const allBlogsData = await GetAllPostData(1, 3);

  return (
    <>
      <PageHeroSection image="/assets/hero-img/blog.jpg" titleH2="Blog" />
      <O1VisaVsH1bWhichIsBetter allBlogsData={allBlogsData} />
    </>
  );
}
