import AngelInvestor from "@/components/angel-investor/AngelInvestor";
import HeroSection from "@/components/angel-investor/HeroSection";
import Head from "next/head";

export const metadata = {
  title: "Understanding Angel Investors and the Legal Rules Involved",
  description:
    "Learn what angel investors do, who qualifies, how to build an investor profile and the legal rules for early-stage startup funding. Read the full guide.",
  alternates: {
    canonical: "/angel-investor",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <AngelInvestor />
    </>
  );
};

export default page;
