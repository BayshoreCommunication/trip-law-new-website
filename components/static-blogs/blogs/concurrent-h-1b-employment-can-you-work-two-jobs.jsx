import parse from "html-react-parser";
import Image from "next/image";
import Link from "next/link";
import {
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ARTICLE_TITLE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_ALT,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_CAPTION,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_DESCRIPTION,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_HEIGHT,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_TITLE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_WIDTH,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ISO_DATE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_META_DESCRIPTION,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_META_TITLE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_PUBLISH_DATE,
  CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_UPDATED_DATE,
} from "./concurrentH1BEmploymentCanYouWorkTwoJobsMeta";
import { getPublishedBlogsWithStatic } from "./staticBlogs";

const keyTakeaways = [
  "You can legally have concurrent H-1B employment with multiple H-1B employers.",
  "Each H-1B employer will require their own petition for H-1B employment.",
  "Part-time and full-time work are both available under H1-B.",
  "Each H-1B employer is required to meet wage and LCA requirements.",
  "You may be eligible for employment with portability with eligible workers.",
  "Unauthorized employment can come with serious immigration implications.",
];

const employerRequirements = [
  "They must have an approved Labor Condition Application (LCA) from the Department of Labor.",
  "They must submit Form I-129 and have relevant employment documents to support the petition.",
  "They must give details about the job description, the wages, the number of hours, the location of work, etc.",
  "They must establish a bona fide employer-employee relationship.",
];

const filingRequirementRows = [
  ["LCA Approval", "Required (DOL)", "Required (Separate DOL LCA)"],
  ["Form I-129 Petition", "Filed with USCIS", "Filed Separately with USCIS"],
  [
    "Wage Compliance",
    "Higher of Actual/Prevailing",
    "Higher of Actual/Prevailing",
  ],
  [
    "Work Authorization Scope",
    "Authorized for Primary Job Only",
    "Authorized for Second Job Only",
  ],
];

const complianceRequirements = [
  {
    label: "Job Duties:",
    detail: "Perform the specialty occupation duties listed in each petition.",
  },
  {
    label: "Work Locations:",
    detail: "Follow the worksite details and applicable LCA requirements.",
  },
  {
    label: "Wages:",
    detail: "Receive the required wages from each sponsoring employer.",
  },
  {
    label: "Employment Records:",
    detail: "Maintain accurate records of working hours and payments.",
  },
  {
    label: "Status:",
    detail: "Keep your H-1B status valid throughout both jobs.",
  },
];

const processSteps = [
  {
    title: "STEP 1: Primary H-1B",
    description:
      "Full-time position authorized with Employer A (LCA & I-129 approved)",
  },
  {
    title: "STEP 2: Second Petition",
    description:
      "Employer B files separate LCA & Form I-129 for part-time/full-time",
  },
  {
    title: "STEP 3: Concurrent Status",
    description: "Legally work dual jobs under separate authorized filings",
  },
];

const faqItems = [
  [
    "1. Can You Work Two Full-Time Jobs On An H-1B Visa?",
    "Yes. You can have concurrent H1-B employment with two full-time jobs. Both employers will need to file petitions. Your eligibility to work in each position will also need to be met. You will also need to have your immigration status in order.",
  ],
  [
    "2. Does Your First H-1B Employer Need To Approve Your Second Job?",
    "You won’t necessarily need to get the first H-1B employer’s permission, but you should review your employment terms and restrictions outside Work. However, you will still need to get authorization from the second employer to work under H-1B.",
  ],
  [
    "3. Can You Work Part-Time For A Second H-1B Employer?",
    "Yes. It is possible to have concurrent H1-B employment and part-time work. You will need to file a petition with your second H-1B employer. The hours you work and conditions of your employment will need to be accurately represented on the petition.",
  ],
  [
    "4. Can You Start a Second H-1B Job While the Petition Is Pending?",
    "Maybe. It is possible for you to use the portability provisions as an eligible H-1B worker. However, there are certain eligibility requirements that must be met. Ensure that you check your eligibility before you begin working for your second H-1B employer while your petition is pending.",
  ],
  [
    "5. What Happens If You Work Without A Second H-1B Petition?",
    "Working with another employer without authorization can be a breach of immigration rules and regulations. This can have an impact on your H1-B status and future H1-B extensions and immigration applications. Make sure you always get the authorization before you start working.",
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
        Employment Immigration Law | Concurrent H-1B Visa | U.S. Work Visa Guide
      </p>
      <p className="text-[17px] font-semibold leading-[1.55] text-[#1A2B4A]">
        Hardam Tripathi | Trip Law, P.A. | Published{" "}
        {CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_PUBLISH_DATE} | Updated{" "}
        {CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_UPDATED_DATE}
      </p>
    </div>
  );
}

function KeyPointsPanel() {
  return (
    <div className="my-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] px-6 py-6 md:px-8">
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

function FilingRequirementsTable() {
  return (
    <div className="my-9 overflow-x-auto">
      <table className="min-w-[600px] w-full border-separate border-spacing-0 text-left text-[15px] text-[#2C2C2C]">
        <thead className="bg-[#1A2B4A] text-white">
          <tr>
            <th scope="col" className="px-4 py-3 font-bold">
              Filing Requirement
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Primary Employer
            </th>
            <th scope="col" className="px-4 py-3 font-bold">
              Concurrent Employer
            </th>
          </tr>
        </thead>
        <tbody>
          {filingRequirementRows.map((row, index) => (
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
    <div className="my-8 rounded-r-md border-l-4 border-[#C9A84C] bg-[#F0F4FA] p-6">
      <h2 className="text-[20px] font-bold text-[#1A2B4A]">
        Need Assistance With Concurrent H-1B Filing?
      </h2>
      <p className="mt-2 text-[16px] leading-[1.65] text-[#2C2C2C]">
        Navigating H-1B portability rules and concurrent petitions requires
        expert legal alignment. Contact Trip Law today to review your
        eligibility before accepting a second role.
      </p>
      <div className="mt-4">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center rounded-md bg-[#1A2B4A] px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[#162030]"
        >
          CONTACT TRIP LAW TODAY →
        </Link>
      </div>
    </div>
  );
}

function ProcessStepsGrid() {
  return (
    <div className="my-8 grid grid-cols-1 gap-4 md:grid-cols-3">
      {processSteps.map((step) => (
        <div
          key={step.title}
          className="rounded-md border-t-4 border-[#C9A84C] bg-[#F0F4FA] p-5 text-center shadow-sm"
        >
          <p className="mb-2 text-[16px] font-bold text-[#1A2B4A]">
            {step.title}
          </p>
          <p className="text-[15px] leading-[1.6] text-[#2C2C2C]">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}

function BottomCta() {
  return (
    <div className="my-12 rounded-md bg-[#1A2B4A] px-6 py-10 text-center text-white">
      <h2 className="mb-3 text-[24px] font-bold leading-tight text-[#C9A84C]">
        Get Expert Guidance on Concurrent H-1B Visas
      </h2>
      <p className="mx-auto max-w-3xl text-[16px] leading-[1.65] text-white">
        Avoid costly immigration mistakes and secure your secondary H-1B filings
        seamlessly. Connect with the experts at Trip Law today!
      </p>
      <div className="mt-6">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center rounded-md bg-[#C9A84C] px-5 py-3 text-[15px] font-bold text-[#1A2B4A] transition-colors hover:bg-[#d8bb68]"
        >
          GET STARTED WITH TRIP LAW
        </Link>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <div className="mt-10">
      <SectionHeading>Frequently Asked Questions</SectionHeading>
      <div className="mt-6 space-y-5">
        {faqItems.map(([question, answer]) => (
          <div key={question} className="border-l-4 border-[#C9A84C] py-1 pl-5">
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
    <div className="h-[100%] overflow-x-hidden overflow-y-scroll md:h-[1000px]">
      {recentBlogs.map((blogs, index) => (
        <Link
          className="mb-4 flex items-center gap-6"
          key={blogs?.slug || index}
          href={`/blog/${blogs?.slug}`}
        >
          <Image
            width={180}
            height={180}
            src={blogs?.featuredImage?.image?.url}
            alt={blogs?.featuredImage?.altText || blogs?.title}
            className="flex-shrink-0 object-cover"
            style={{ objectFit: "cover" }}
          />
          <div>
            <div className="mt-0 text-left text-[0.8rem] italic text-[#2C2C2C] md:text-[.8rem]">
              {postDate(blogs?.createdAt)}
            </div>
            <div className="line-clamp-2 text-left text-md font-bold text-[#1A2B4A]">
              {blogs?.title}
            </div>
            <div className="mb-2 h-6 line-clamp-1 text-[.8rem] font-normal text-[#2C2C2C] md:mb-4">
              {parse(blogs?.body || "")}
            </div>
            <span className="me-2 inline-block rounded-md bg-[#1A2B4A] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#162030] md:text-lg">
              Read More
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL}#breadcrumb`,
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
          name: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ARTICLE_TITLE,
          item: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id": `${CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL}#blogposting`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL,
      },
      headline: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ARTICLE_TITLE,
      name: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_META_TITLE,
      description:
        CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_META_DESCRIPTION,
      url: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL,
      image: {
        "@type": "ImageObject",
        url: `https://www.trip-law.com${CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE}`,
        width:
          CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_WIDTH,
        height:
          CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_HEIGHT,
        name: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_TITLE,
        caption:
          CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_CAPTION,
        description:
          CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_DESCRIPTION,
        encodingFormat: "image/webp",
      },
      isPartOf: {
        "@type": "Blog",
        name: "Trip Law Blog",
        url: "https://www.trip-law.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Concurrent H-1B Employment",
      },
      keywords: [
        "concurrent H-1B employment",
        "H-1B two jobs",
        "concurrent H-1B petition",
        "H-1B portability",
        "Form I-129",
        "Labor Condition Application",
        "H-1B compliance",
        "U.S. work visa",
        "Trip Law",
      ],
      author: {
        "@type": "Person",
        name: "Hardam Tripathi",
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
      datePublished: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ISO_DATE,
      dateModified: CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ISO_DATE,
    },
    {
      "@type": "FAQPage",
      "@id": `${CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_CANONICAL_URL}#faq`,
      mainEntity: faqItems.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default function ConcurrentH1BEmploymentCanYouWorkTwoJobs({
  allBlogsData,
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            <article className="col-span-1 text-[#2C2C2C] sm:col-span-2">
              <IntroPanel />

              <h1 className="mb-8 max-w-3xl border-b-2 border-[#C9A84C] pb-5 text-[34px] font-bold leading-tight text-[#1A2B4A] md:text-[42px]">
                {CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_ARTICLE_TITLE}
              </h1>

              <figure className="mb-8">
                <Image
                  src={
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE
                  }
                  alt={
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_ALT
                  }
                  title={
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_TITLE
                  }
                  aria-describedby="concurrent-h1b-feature-image-description"
                  width={
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_WIDTH
                  }
                  height={
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_HEIGHT
                  }
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 760px"
                  className="h-auto w-full object-cover"
                />
                <figcaption className="mt-3 text-[14px] italic leading-[1.55] text-[#2C2C2C]">
                  {
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_CAPTION
                  }
                </figcaption>
                <p
                  id="concurrent-h1b-feature-image-description"
                  className="sr-only"
                >
                  {
                    CONCURRENT_H1B_EMPLOYMENT_CAN_YOU_WORK_TWO_JOBS_FEATURE_IMAGE_DESCRIPTION
                  }
                </p>
              </figure>

              <Paragraph>
                Yes, you are allowed to work for two employers under H-1B status
                through concurrent H-1B employment as long as your second
                employer files a separate H-1B petition for you. Your H-1B
                approval initially allows you to work only with your primary
                sponsoring employer. Working a side gig, freelance work or a
                second W-2 job without a separate filing is unauthorized
                employment.
              </Paragraph>

              <KeyPointsPanel />

              <SectionHeading>
                What Is Concurrent H-1B Employment?
              </SectionHeading>
              <Paragraph>
                Concurrent H-1B employment refers to working for two or more
                employers on H-1B simultaneously. It means that while you are
                working full time with one employer, you are working part time
                with the other. H-1B employment must satisfy the requirements
                for the{" "}
                <InternalLink href="/h1b-visa-lawyer">
                  H-1B visa program
                </InternalLink>
                .
              </Paragraph>
              <Paragraph>
                Unlike a transfer of employment, this means you are working for
                two employers, and neither will terminate your employment. You
                will not have to change your first job. But you need separate
                authorization to work for each employer.
              </Paragraph>

              <SectionHeading>
                How Does The Concurrent H-1B Petition Process Work?
              </SectionHeading>
              <Paragraph>
                To begin working for a second employer, you must be sponsored by
                your new employer. A separate petition must be filed by your
                employer with the USCIS. Even if you are working part-time, this
                is a necessary step.
              </Paragraph>
              <Paragraph>
                The following are some of the requirements that the employers
                will have to fulfill:
              </Paragraph>
              <ul className="mb-4 ml-6 space-y-2 text-[16px] leading-[1.65] text-[#2C2C2C]">
                {employerRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <span
                      className="font-bold text-[#C9A84C]"
                      aria-hidden="true"
                    >
                      •
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              <Paragraph>
                Each petition will have to meet the H-1B requirements
                individually. This means that your second employer will not be
                able to use the first petition already filed for your
                employment.
              </Paragraph>

              <FilingRequirementsTable />

              <SectionHeading>
                Can You Start Working Before USCIS Approves The Petition?
              </SectionHeading>
              <Paragraph>
                Yes, sometimes the{" "}
                <InternalLink href="/blog/concurrent-h-1b-employment-can-you-work-two-jobs">
                  H-1B workers
                </InternalLink>{" "}
                who are eligible may use the portability provisions to work
                after the filing of a qualifying petition is made. You should
                already have an eligible H-1B status and must not have been
                employed in an unauthorized capacity during the period in
                question.
              </Paragraph>
              <Paragraph>
                You will be eligible to begin working on the date of the later
                filing or request for employment start date. But keep in mind
                that your eligibility will depend on your own case. You should
                not expect that the petition will be immediately approved for
                every pending case.
              </Paragraph>

              <MidPageCta />

              <SectionHeading>
                Are There Limits On Working Hours With Multiple H-1B Employers?
              </SectionHeading>
              <Paragraph>
                There is not a universal set of weekly working hours for
                concurrent H-1B employment. But each of your employers has to
                comply with the employment terms specified in their respective
                petitions.
              </Paragraph>
              <Paragraph>
                For example, one employer may be sponsoring you for full-time
                employment while the other is for part-time employment. The
                details in the petitions should reflect the employment terms for
                each employer.
              </Paragraph>
              <Paragraph>
                The employers also need to comply with wage requirements as a
                general rule. They should pay at least the higher of applicable
                actual wages or prevailing wages. Part-time employers will have
                to pay the number of hours stated in the petition.
              </Paragraph>

              <SectionHeading>
                What Compliance Rules Must You Follow?
              </SectionHeading>
              <Paragraph>
                In the case of concurrent H-1B employment, you will need to
                comply with the compliance requirements of each of the
                employers. Both the employers will have to adhere to the
                immigration compliance rules individually.
              </Paragraph>
              <Paragraph>
                You must ensure that you are meeting the following key
                requirements:
              </Paragraph>
              <ul className="mb-4 ml-6 space-y-2 text-[16px] leading-[1.65] text-[#2C2C2C]">
                {complianceRequirements.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span
                      className="font-bold text-[#C9A84C]"
                      aria-hidden="true"
                    >
                      •
                    </span>
                    <span>
                      <strong className="text-[#1A2B4A]">{item.label}</strong>{" "}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
              <Paragraph>
                Additionally, you should consult with an attorney on changes
                that you may have to make. Material changes may necessitate
                amendment of the petition.
              </Paragraph>

              <ProcessStepsGrid />

              <SectionHeading>
                What Are The Risks Of Unauthorized H-1B Employment?
              </SectionHeading>
              <Paragraph>
                Working without authorization for another employer can come with
                significant immigration risks. This even applies to freelancing
                or side work. This also includes work that is not in line with
                your approved work under your H-1B.
              </Paragraph>
              <Paragraph>
                Unauthorized employment can have an impact on your immigration.
                This could affect your future extensions and visa applications,
                so it is important you don&apos;t attempt any second job work
                without authorization. Remember that with concurrent H-1B
                employment, you need authorization from different employers. An
                approved H1-B petition doesn’t automatically grant authorization
                for all other employment.
              </Paragraph>

              <SectionHeading>Conclusion</SectionHeading>
              <Paragraph>
                Having concurrent H1-B employment is a complex area of
                immigration law that needs careful attention. At Trip Law, we
                make sure that you have a full understanding of your immigration
                requirements and help you through all of the required
                documentation and process to ensure you are making informed
                immigration decisions with confidence!
              </Paragraph>

              <BottomCta />

              <FaqSection />

              <SectionHeading>Disclaimer</SectionHeading>
              <Paragraph>
                This blog is for informational purposes only. If you want to
                know anything in details, please contact Trip Law.
              </Paragraph>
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
