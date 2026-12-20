import AboutSection from "@/components/home/AboutSection";
import DeportationDefense from "@/components/home/DeportationDefense";
import EmploymentBasedImmigration from "@/components/home/EmploymentBasedImmigration";
import FamilyBasedImmigration from "@/components/home/FamilyBasedImmigration";
import HeroSection from "@/components/home/HeroSection";
import HumanitarianImmigration from "@/components/home/HumanitarianImmigration";
import NewsSection from "@/components/home/NewsSection";
import ScheduleSection from "@/components/home/ScheduleSection";
import ServiceSection from "@/components/home/ServiceSection";
import YoutubeVideoSection from "@/components/home/YoutubeVideoSection";
import TripLawObligation from "@/components/shared/TripLawObligation";

export const revalidate = 3600;

export const metadata = {
  title: "Need a Green Card or Visa? Talk to Our Lakeland Attorneys",
  description:
    "Trip Law helps families and businesses with green cards, work visas, asylum, citizenship and deportation defense. Book your free consultation: (863) 599-6735.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <AboutSection />
      <YoutubeVideoSection />
      <FamilyBasedImmigration />
      <EmploymentBasedImmigration />
      <TripLawObligation />
      <HumanitarianImmigration />
      <DeportationDefense />
      <ScheduleSection />
      <NewsSection />
      <ServiceSection />
      {/* <TestimonialSection /> */}
    </main>
  );
}
