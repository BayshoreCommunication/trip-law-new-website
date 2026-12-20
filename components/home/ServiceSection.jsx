import { bitter } from "@/lib/fonts";
import Image from "next/image";
import CardMotion from "../motion/CardMotion";
import ScondayButton from "../shared/ScondayButton";
import SectionLayout from "../shared/SectionLayout";

const serviceData = [
  {
    icon: "/assets/home/icon/waivers.png",
    iconWidth: 30,
    iconHeight: 24,
    bgImg: "/assets/home/optimized/waivertwo.webp",
    title: "Waivers",
    dec: "We can help you sort through all the confusing waiver rules and build a strong case to get your application approved.",
  },
  {
    icon: "/assets/home/icon/e2-treaty-visas.png",
    iconWidth: 27,
    iconHeight: 24,
    bgImg: "/assets/home/optimized/e2-employees.webp",
    title: "E2 Treaty Visas",
    dec: "We can simplify the E2 Treaty Visa process, ensuring all papers, documents, and waivers are met for your investment in the USA",
  },
  {
    icon: "/assets/home/icon/citizenship.png",
    iconWidth: 27,
    iconHeight: 24,
    bgImg: "/assets/home/optimized/citizenship.webp",
    title: "Citizenship",
    dec: "Our team will be with you each step of getting citizenship and help you meet the eligibility criteria for a successful application.",
  },
  {
    icon: "/assets/home/icon/naturalization-citizenship.png",
    iconWidth: 29,
    iconHeight: 24,
    bgImg: "/assets/home/optimized/citizenshipbg.webp",
    title: "Naturalization & Citizenship",
    dec: "We walk you through the entire naturalization process and prepare all your legal documents, proofs, and citizenship interviews and exams.",
  },
  {
    icon: "/assets/home/icon/asylum.png",
    iconWidth: 30,
    iconHeight: 25,
    bgImg: "/assets/home/optimized/waivertwo.webp",
    title: "Asylum",
    dec: "Our years of experienced attorneys will build a strong asylum case by presenting compelling evidence for your safety and protection.",
  },
  {
    icon: "/assets/home/icon/green-card.png",
    iconWidth: 21,
    iconHeight: 25,
    bgImg: "/assets/home/optimized/e2-tready-visas.webp",
    title: "Green Card",
    dec: "We can guide you through the Green Card application process, ensuring all the requirements are met for smooth approval.",
  },
];

const ServiceSection = () => {
  return (
    <SectionLayout bg="bg-[#1B2639]">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <CardMotion
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 1.1,
              },
            }}
            initial={{
              opacity: 0,
              y: 100,
            }}
          >
            <div>
              <h2
                className={`text-stone-50 font-bold text-3xl md:text-5xl mt-5 mb-4 text-center md:text-left ${bitter.className}`}
              >
                Additional Services
              </h2>
            </div>
          </CardMotion>
          <CardMotion
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 1.1,
              },
            }}
            initial={{
              opacity: 0,
              y: 100,
            }}
          >
            <div className="hidden md:flex justify-end">
              <ScondayButton
                title="View All"
                ariaLabel="View all immigration services"
                link="/services"
                style="bg-slate-50 text-black"
                radius="none"
              />
            </div>
          </CardMotion>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center items-start mt-6 md:mt-12">
          {serviceData.map((item) => (
            <CardMotion
              key={item.title}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 1.1,
                },
              }}
              initial={{
                opacity: 0,
                y: 100,
              }}
            >
              <div className="relative flex text-center h-[300px] items-center overflow-hidden">
                <Image
                  src={item.bgImg}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover z-0"
                />
                <div
                  className="absolute inset-0 z-[1] bg-[#1B2639]/75"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-6 items-start w-full">
                  <div className="bg-[#1B2639] p-3 rounded-full bg-opacity-50 flex justify-center items-center mx-auto w-[60px] h-[60px]">
                    <Image
                      width={item.iconWidth}
                      height={item.iconHeight}
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="mx-auto"
                    />
                  </div>
                  <h3
                    className={`text-stone-50 font-semibold text-xl mt-5 mb-4 text-center ${bitter.className}`}
                  >
                    {item.title}
                  </h3>
                  <p className="font-normal text-[1rem] text-white text-center">
                    {item.dec}
                  </p>
                </div>
              </div>
            </CardMotion>
          ))}
        </div>

        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 1.1,
            },
          }}
          initial={{
            opacity: 0,
            y: 100,
          }}
        >
          <div className="flex justify-center md:hidden mt-12">
            <ScondayButton
              title="View All"
              ariaLabel="View all immigration services"
              link="/services"
              style="bg-slate-50 text-black"
              radius="none"
            />
          </div>
        </CardMotion>
      </div>
    </SectionLayout>
  );
};

export default ServiceSection;
