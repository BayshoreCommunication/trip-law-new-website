import parse from "html-react-parser";
import Image from "next/image";
import Link from "next/link";
import {
  O1_VS_H1B_ARTICLE_TITLE,
  O1_VS_H1B_CANONICAL_URL,
  O1_VS_H1B_FEATURE_IMAGE,
  O1_VS_H1B_FEATURE_IMAGE_ALT,
  O1_VS_H1B_FEATURE_IMAGE_CAPTION,
  O1_VS_H1B_FEATURE_IMAGE_DESCRIPTION,
  O1_VS_H1B_FEATURE_IMAGE_TITLE,
  O1_VS_H1B_ISO_DATE,
  O1_VS_H1B_META_DESCRIPTION,
  O1_VS_H1B_META_TITLE,
  O1_VS_H1B_PUBLISH_DATE,
  O1_VS_H1B_UPDATED_DATE,
} from "./o1VisaVsH1bWhichIsBetterMeta";
import { getPublishedBlogsWithStatic } from "./staticBlogs";

const keyTakeaways = [
  "The O1 visa is for professionals with extraordinary accomplishments.",
  "H1B visas are suitable for qualified professionals who have specialty occupations.",
  "Both visas need an eligible U.S. petitioner.",
  "O1 visas don’t have annual numerical caps.",
  "H1B visas have a structured pathway for employment.",
  "Both visas can assist with future permanent residence goals",
];

const comparisonRows = [
  ["Eligibility", "Extraordinary ability", "Specialty occupation"],
  [
    "Education",
    "No fixed degree requirement",
    "Usually a relevant bachelor's degree or equivalent",
  ],
  ["Sponsorship", "U.S. employer or agent", "U.S. employer"],
  [
    "Annual Cap",
    "No annual numerical cap",
    "Generally 85,000 regular cap slots",
  ],
  ["Initial Stay", "Up to 3 years", "Up to 3 years"],
  ["Extensions", "Usually 1 year at a time", "Generally up to 6 years total"],
  [
    "Work Flexibility",
    "Approved activities and engagements",
    "Approved employer and position",
  ],
  ["Green Card", "Possible", "Possible"],
];

const faqItems = [
  [
    "1. Is The O-1 Visa Better Than The H-1B Visa?",
    "You may find the O-1 Visa to be better if you are an exceptional professional. You may find the H-1B visa to be better if you qualify and want a traditional job. The Better Visa will depend on your qualifications and your career goals.",
  ],
  [
    "2. Can You Switch From H-1B To O-1?",
    "You can switch from H-1B status to O-1 status. To do so, you will need to meet the requirements to qualify for an O-1 Visa. You also need to have a qualifying U.S employer or an agent who can file the petition for you.",
  ],
  [
    "3. Does the O-1 Visa Have an Annual Cap?",
    "There is no annual number limit for the O-1 Visa. Unlike for the H-1B Visa, you do not have to compete with other applicants to be among the limited number of visas issued each year through the general cap process for the O-1 Visa.",
  ],
  [
    "4. Can O-1 And H-1B Visa Holders Apply For Green Cards?",
    "You can apply for a green card for permanent residency with both visas. But you can't be guaranteed a green card with either Visa. You need to meet the requirements of the relevant employment-based green card or another immigration route.",
  ],
  [
    "5. How Long Can You Stay In The U.S. With These Visas?",
    "With the O-1 Visa, you will generally be allowed to stay for three years at first. For the H-1B visa, you will typically be allowed to stay for three years at first. Your total stay will depend on your extensions and other eligibility requirements.",
  ],
];

const postDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

function Paragraph({ children, className = "" }) {
  return (
    <p
      className={`mb-4 text-[16px] leading-[1.65] text-[#2C2C2C] ${className}`}
    >
      {children}
    </p>
  );
}

function SectionHeading({ children }) {
  return (
    <div className="mb-4 mt-10 border-t-2 border-[#C9A84C] pt-4">
      <h2 className="border-l-4 border-[#C9A84C] pl-4 text-[24px] font-bold leading-tight text-[#1A2B4A]">
        {children}
      </h2>
    </div>
  );
}

function SubSectionHeading({ children }) {
  return (
    <h3 className="mb-3 mt-6 text-[20px] font-bold leading-tight text-[#1A2B4A]">
      {children}
    </h3>
  );
}

function InternalLink({ href, children }) {
  return (
    <Link
      href={href}
      className="font-semibold text-[#1A2B4A] underline decoration-[#C9A84C] underline-offset-4 hover:text-[#C9A84C]"
    >
      {children}
    </Link>
  );
}

function IntroPanel() {
  return (
    <div className="mb-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] px-6 py-5">
      <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#1A2B4A]">
        Employment Immigration Law | O-1 Visa vs. H-1B Visa | U.S. Work Visa Guide
      </p>
      <p className="text-[17px] font-semibold leading-[1.55] text-[#1A2B4A]">
        Hardam Tripathi | Trip Law, P.A. | Published {O1_VS_H1B_PUBLISH_DATE} |
        Updated {O1_VS_H1B_UPDATED_DATE}
      </p>
    </div>
  );
}

function KeyPointsPanel() {
  return (
    <div className="my-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] px-6 md:px-8 py-6">
      <h2 className="mb-4 text-[22px] font-bold leading-tight text-[#1A2B4A]">
        Key Takeaways
      </h2>
      <ul className="space-y-2 text-[16px] leading-[1.65] text-[#2C2C2C]">
        {keyTakeaways.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span className="font-bold text-[#C9A84C]" aria-hidden="true">
              ▪
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ComparisonTable() {
  return (
    <div className="my-9 overflow-x-auto">
      <table className="min-w-[540px] w-full border-separate border-spacing-0 text-left text-[15px] text-[#2C2C2C]">
        <thead className="bg-[#1A2B4A] text-white">
          <tr>
            <th scope="col" className="px-4 py-3 font-bold">
              Criteria
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              O-1 Visa
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              H-1B Visa
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row, index) => (
            <tr
              key={row[0]}
              className={index % 2 === 0 ? "bg-[#EAF2FB]" : "bg-white"}
            >
              <td className="px-4 py-4 align-top font-semibold text-[#1A2B4A]">
                {row[0]}
              </td>
              <td className="px-4 py-4 align-top">{row[1]}</td>
              <td className="px-4 py-4 align-top">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MidPageCta() {
  return (
    <div className="my-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] p-6 rounded-r-md">
      <h2 className="text-[20px] font-bold text-[#1A2B4A]">
        NEED HELP NAVIGATING YOUR U.S. VISA OPTIONS?
      </h2>
      <p className="mt-2 text-[16px] leading-[1.65] text-[#2C2C2C]">
        Find the Best Visa Pathway for Your Career Goals
      </p>
      <div className="mt-4">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center bg-[#1A2B4A] text-white px-5 py-2.5 text-[15px] font-bold hover:bg-[#162030] rounded-md transition-colors"
        >
          Consult with Trip Law
        </Link>
      </div>
    </div>
  );
}

function BottomCta() {
  return (
    <div className="my-12 bg-[#1A2B4A] px-6 py-10 text-center text-white rounded-md">
      <h2 className="mb-3 text-[24px] font-bold leading-tight text-[#C9A84C]">
        Ready to Take the Next Step in Your U.S. Visa Journey?
      </h2>
      <p className="mx-auto max-w-3xl text-[16px] leading-[1.65] text-white">
        Get expert guidance from Trip Law tailored to your professional
        accomplishments and career vision.
      </p>
      <div className="mt-6">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center bg-[#C9A84C] px-5 py-3 text-[15px] font-bold text-[#1A2B4A] hover:bg-[#d8bb68] rounded-md transition-colors"
        >
          Get in Touch with Trip Law Today →
        </Link>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <div className="mt-10">
      <SectionHeading>Frequently Asked Questions</SectionHeading>
      <div className="space-y-5 mt-6">
        {faqItems.map(([question, answer]) => (
          <div key={question} className="border-l-4 border-[#C9A84C] pl-5 py-1">
            <h3 className="mb-2 text-[18px] font-bold leading-tight text-[#1A2B4A]">
              {question}
            </h3>
            <Paragraph className="mb-0">{answer}</Paragraph>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogSidebar({ allBlogsData }) {
  const recentBlogs = getPublishedBlogsWithStatic(allBlogsData);

  return (
    <div className="h-full overflow-x-hidden overflow-y-auto lg:h-[1000px]">
      {recentBlogs.map((blogs) => {
        const imageUrl = blogs?.featuredImage?.image?.url;
        const isLocalImage =
          typeof imageUrl === "string" && imageUrl.startsWith("/");

        return (
          <Link
            className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center"
            key={blogs?.slug}
            href={`/blog/${blogs?.slug}`}
          >
            {imageUrl ? (
              isLocalImage ? (
                <Image
                  width={180}
                  height={92}
                  src={imageUrl}
                  alt={blogs?.featuredImage?.altText || blogs?.title}
                  className="flex-shrink-0 w-full sm:w-[150px] lg:w-full xl:w-[140px] h-auto aspect-[1000/510] object-cover rounded-sm"
                />
              ) : (
                <img
                  width={180}
                  height={92}
                  src={imageUrl}
                  alt={blogs?.featuredImage?.altText || blogs?.title}
                  loading="lazy"
                  className="flex-shrink-0 w-full sm:w-[150px] lg:w-full xl:w-[140px] h-auto aspect-[1000/510] object-cover rounded-sm"
                />
              )
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="mt-0 text-left text-[0.8rem] italic text-[#2C2C2C] md:text-[.8rem]">
                {postDate(blogs?.createdAt)}
              </div>
              <div className="line-clamp-2 text-left text-md font-bold text-[#1A2B4A]">
                {blogs?.title}
              </div>
              <div className="mb-2 h-6 line-clamp-1 text-[.8rem] font-normal text-[#2C2C2C] md:mb-4">
                {parse(blogs?.body || "")}
              </div>
              <span className="inline-block me-2 rounded-md bg-[#1A2B4A] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#162030]">
                Read More
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${O1_VS_H1B_CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.trip-law.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.trip-law.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: O1_VS_H1B_ARTICLE_TITLE,
          item: O1_VS_H1B_CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${O1_VS_H1B_CANONICAL_URL}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": O1_VS_H1B_CANONICAL_URL,
      },
      headline: O1_VS_H1B_ARTICLE_TITLE,
      name: O1_VS_H1B_META_TITLE,
      description: O1_VS_H1B_META_DESCRIPTION,
      url: O1_VS_H1B_CANONICAL_URL,
      image: {
        "@type": "ImageObject",
        url: `https://www.trip-law.com${O1_VS_H1B_FEATURE_IMAGE}`,
        width: 720,
        height: 367,
        caption: O1_VS_H1B_FEATURE_IMAGE_CAPTION,
      },
      author: {
        "@type": "Person",
        name: "Hardam Tripathi, Esq.",
        url: "https://www.trip-law.com/about",
      },
      publisher: {
        "@type": "Organization",
        name: "Trip Law, P.A.",
        url: "https://www.trip-law.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.trip-law.com/assets/site-logo/trip-law-logo.png",
        },
      },
      datePublished: O1_VS_H1B_ISO_DATE,
      dateModified: O1_VS_H1B_ISO_DATE,
    },
    {
      "@type": "FAQPage",
      "@id": `${O1_VS_H1B_CANONICAL_URL}#faq`,
      mainEntity: faqItems.map(([question, answer]) => ({
        "@type": "Question",
        name: question.replace(/^\d+\.\s*/, ""),
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default function O1VisaVsH1bWhichIsBetter({ allBlogsData }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="bg-white py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <h1 className="mb-6 text-3xl font-bold leading-tight text-[#1A2B4A] md:text-4xl">
                {O1_VS_H1B_ARTICLE_TITLE}
              </h1>

              <IntroPanel />

              <figure className="mb-8">
                <div className="overflow-hidden rounded-md bg-gray-50">
                  <Image
                    src={O1_VS_H1B_FEATURE_IMAGE}
                    alt={O1_VS_H1B_FEATURE_IMAGE_ALT}
                    title={O1_VS_H1B_FEATURE_IMAGE_TITLE}
                    width={720}
                    height={367}
                    sizes="(max-width: 1024px) 100vw, 800px"
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm italic text-[#666666]">
                  {O1_VS_H1B_FEATURE_IMAGE_CAPTION}
                </figcaption>
                <span className="sr-only">
                  {O1_VS_H1B_FEATURE_IMAGE_DESCRIPTION}
                </span>
              </figure>

              <Paragraph>
                The O-1 visa is generally better if you qualify because it skips
                the annual lottery, doesn&apos;t have a strict start date, and
                allows for unlimited extensions. But if you need spousal work
                authorization, or you don’t yet have the extensive career
                accomplishments necessary for an O-1, the H-1B visa is better.
                There is no one visa that is better than the other. It really
                depends on your career profile, timeline and family situation.
              </Paragraph>

              <KeyPointsPanel />

              <SectionHeading>
                What Are The Main Differences Between O-1 Visa And H-1B?
              </SectionHeading>
              <Paragraph>
                The primary distinction between the two visas is their
                eligibility criteria. O1 visa is based on extraordinary ability,
                whereas H1B is based on specialized knowledge.
              </Paragraph>
              <Paragraph>
                Below is a comparison between an O1 Visa and an H1B based on
                their requirements.
              </Paragraph>
              <Paragraph className="font-semibold text-[#1A2B4A]">
                Comparison
              </Paragraph>
              <ComparisonTable />

              <SectionHeading>
                O-1 Visa Requirements Vs. H-1B Visa Requirements
              </SectionHeading>
              <Paragraph>
                O1 visas and H1B visas are very different when it comes to their
                eligibility criteria. Both visas have different criteria to
                evaluate your professional career.
              </Paragraph>

              <SubSectionHeading>O1 Visa Requirements</SubSectionHeading>
              <Paragraph>
                The O1 visa is awarded to people who have an extraordinary
                ability to work in the specific field, and the categories for
                which O1 visas can be issued are science, business, education,
                athletics, or arts. The criteria of the O1 visa include that you
                need to show that you have sustained national and international
                recognition in the specific field.
              </Paragraph>
              <Paragraph>
                Most people must have a major international recognition award to
                qualify for the visa or must meet at least 3 of the evidentiary
                criteria, which includes awards, publications, originality, and
                key roles.
              </Paragraph>

              <SubSectionHeading>H1B Visa Requirements</SubSectionHeading>
              <Paragraph>
                The H1B visa is granted to individuals who have specialized
                occupations and where one usually needs a bachelor’s degree (or
                the equivalent) that is directly related to the position for
                which you apply.
              </Paragraph>
              <Paragraph>
                Therefore, in the case of the criteria of the O1 Visa, the focus
                is on your achievements, whereas for the H1B, the focus is on
                the specialized qualifications of the individual.
              </Paragraph>

              <SectionHeading>
                Sponsorship and Application Requirements
              </SectionHeading>
              <Paragraph>
                However, there are certain distinctions that we need to look out
                for in this regard. For the O1 Petition, the petition can be
                filed by either an employer or a qualifying U.S. Agent.
              </Paragraph>
              <Paragraph>
                In some cases, a qualifying agent can represent the
                professionals who have multiple engagements for the petition,
                which usually needs an advisory opinion along with the support
                for evidence. For an H1B petition, you need to file Form I-129
                with the employer.
              </Paragraph>
              <Paragraph>
                Your employer has to apply for a certified Labor Condition
                Application first. For this, you also need to look into
                applicable registration as well as caps requirements. Therefore,
                an O1 visa vs. an H1B application will depend on your mode of
                employment.
              </Paragraph>

              <MidPageCta />

              <SectionHeading>
                Work Flexibility and Career Opportunities
              </SectionHeading>
              <Paragraph>
                With the O-1 Visa, you have the flexibility to work on various
                projects. Your work must, however, comply with your approved
                petition. To work for other employers, you would need separate
                petitions for each.
              </Paragraph>
              <Paragraph>
                You are tied to your sponsoring employer with the{" "}
                <InternalLink href="/h1b-visa-lawyer">H-1B visa</InternalLink>.
                However, as an eligible worker, you have the option to change
                employers using portability rules. You can begin your employment
                with a new employer after filing your application.
              </Paragraph>
              <Paragraph>
                <InternalLink href="/blog/concurrent-h-1b-employment-can-you-work-two-jobs">
                  Advantages of the O-1 Visa
                </InternalLink>{" "}
                include no yearly cap. The advantages of the H-1B visa include
                established rules for employer portability.
              </Paragraph>

              <SectionHeading>
                Long-Term Opportunities: Which Visa Is Better?
              </SectionHeading>
              <Paragraph>
                You can plan for permanent residency with either visa. But
                neither is a guarantee for a green card.
              </Paragraph>
              <Paragraph>
                The H-1B offers dual-intent protections. This will help you
                pursue a green card for permanent residency with more ease.
                Similarly, you may apply for a green card with an O-1 visa. You
                would need to meet the requirements for maintaining your
                nonimmigrant visa status, however.
              </Paragraph>
              <Paragraph>
                Generally, the maximum stay in H-1B status is six years.
                However, some exceptions to applying for a green card could
                extend your stay. You may get an additional one-year extension
                to your O-1 status. These would depend on your continued
                performance of the approved duties.
              </Paragraph>

              <SectionHeading>
                O-1 Visa vs H-1B: Which One Should You Choose?
              </SectionHeading>
              <Paragraph>
                Your professional profile would guide you to make the right
                decision between the O-1 Visa and the H-1B Visa.
              </Paragraph>
              <Paragraph>
                If you have significant recognition in your industry, then you
                should go with the{" "}
                <InternalLink href="/immigration-lawyer-for-o1-visa">
                  O-1 Visa
                </InternalLink>
                . It works best for researchers, artists, entrepreneurs, and
                other accomplished professionals. If you qualify for a specialty
                occupation based on your qualifications, then you can go with
                the H-1B visa. It can work best for professionals who hold the
                required degrees and have job offers in the profession.
              </Paragraph>
              <Paragraph>
                However, remember that neither option is always the best choice.
                Ultimately, your experience, evidence, employer, and career
                goals would be most important.
              </Paragraph>

              <SectionHeading>Conclusion</SectionHeading>
              <Paragraph>
                Deciding between the two visas requires proper planning and
                preparations. Trip Law can help you understand the options. At
                the same time, we can assist you to get ready for your journey.
                Get in touch with us today and discuss your goals and steps
                ahead.
              </Paragraph>

              <BottomCta />

              <FaqSection />

              <SectionHeading>Disclaimer</SectionHeading>
              <div className="mt-2 border-t border-gray-200 pt-4 text-[14px] italic text-[#666666]">
                This blog is for informational purposes only. If you want to
                know anything in details, please contact Trip Law.
              </div>
            </article>

            <aside className="col-span-1">
              <BlogSidebar allBlogsData={allBlogsData} />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
