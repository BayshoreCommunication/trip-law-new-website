import CardMotion from "@/components/motion/CardMotion";
import NewsPage from "@/components/news/NewsPage";
import PageHeroSection from "@/components/shared/PageHeroSection";
import SectionLayout from "@/components/shared/SectionLayout";
import React from "react";

export const metadata = {
  title: "Stay Updated on U.S. Immigration News and Policy Changes",
  description:
    "Follow Trip Law's immigration news for updates on USCIS policy, visa rules and court changes that may affect your case. Read more or call (863) 599-6735.",
  alternates: {
    canonical: "/news",
  },
};

const page = () => {
  return (
    <>
      <PageHeroSection image={"/assets/hero-img/news.jpg"} titleH1={"News"} />
      <NewsPage />
    </>
  );
};

export default page;
