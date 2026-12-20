import AboutSection from "@/components/about-us/AboutSection";
import HeroSection from "@/components/about-us/HeroSection";
import TestimonialSection from "@/components/about-us/TestimonialSection";
import TripLawObligation from "@/components/shared/TripLawObligation";
import Head from "next/head";

export const metadata = {
  title: "Meet Hardam Tripathi and Our Lakeland Immigration Lawyers",
  description:
    "Meet Attorney Hardam Tripathi, a former federal legal professional leading Trip Law. Learn how our team combines strong advocacy with real care for families.",
  alternates: {
    canonical: "/about",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TripLawObligation />
      {/* <TestimonialSection /> */}
    </>
  );
};

export default page;
