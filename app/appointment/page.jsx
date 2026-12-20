import AppointmentFrom from "@/components/appointment/AppointmentFrom";
import AppointmentSection from "@/components/appointment/AppointmentSection";
import HeroSection from "@/components/appointment/HeroSection";
import Head from "next/head";

export const metadata = {
  title: "Book Your Free Immigration Consultation in Minutes Today",
  description:
    "Ready to start your immigration case? Schedule a free, no-obligation consultation with Trip Law online or call (863) 599-6735. Get clear answers fast.",
  alternates: {
    canonical: "/appointment",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <AppointmentSection />
      <AppointmentFrom />
    </>
  );
};

export default page;
