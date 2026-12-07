import parse from "html-react-parser";
import Image from "next/image";
import Link from "next/link";
import {
  BUY_EXISTING_BUSINESS_E2_ARTICLE_TITLE,
  BUY_EXISTING_BUSINESS_E2_CANONICAL_URL,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_ALT,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_CAPTION,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_DESCRIPTION,
  BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_TITLE,
  BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
  BUY_EXISTING_BUSINESS_E2_META_TITLE,
} from "./canYouBuyAnExistingBusinessForAnE2VisaMeta";
import { getPublishedBlogsWithStatic } from "./staticBlogs";

const keyTakeaways = [
  "Buy an existing company for the E-2 Visa.",
  "You will need to make a substantial investment.",
  "You need to be in control of the business and involved in its development.",
  "The visa application will be stronger if you will be creating jobs.",
  "You need to be a national from an E-2 treaty country.",
];

const coreRequirementRows = [
  [
    "1. Substantial Investment",
    "Capital at risk; proportional to total business value.",
    "Purchase payments, equipment invoices, escrow proof, source of funds.",
  ],
  [
    "2. Operational Control",
    "At least 50% ownership or active management control.",
    "Operating agreement, stock certificates, management contracts.",
  ],
  [
    "3. Non-Marginality & Jobs",
    "Generates more than minimum living wage; creates U.S. jobs.",
    "Past tax returns, current payroll, profit/loss statements, business plan.",
  ],
];

const acquisitionBullets = [
  {
    label: "Pick the right Business:",
    text: "Look at its revenue, its business, and its growth potential",
  },
  {
    label: "Do Due Diligence:",
    text: "Investigate the business finances, liabilities, agreements, and employees",
  },
  {
    label: "Make a commitment to invest:",
    text: "Document payments and money at commercial risk",
  },
  {
    label: "Prepare Your Application:",
    text: "Show ownership, finance and business plans",
  },
];

const acquisitionSteps = [
  {
    step: "Step 1",
    title: "Target Selection",
    detail: "Analyze revenue & growth potential",
  },
  {
    step: "Step 2",
    title: "Due Diligence",
    detail: "Inspect financials & liabilities",
  },
  {
    step: "Step 3",
    title: "Commit Capital",
    detail: "Put funds at risk or into escrow",
  },
  {
    step: "Step 4",
    title: "Visa Submission",
    detail: "Present ownership & business plan",
  },
];

const supportingDocuments = [
  "Business purchase agreement and ownership information.",
  "Tax returns and previous financial statements",
  "Money proof and legal sources of funds.",
  "Employee information, payroll information",
  "Business plan and the financial projections",
  "Proof that you are managing",
];

const faqItems = [
  [
    "1. Is There A Minimum Investment For An E-2 Visa?",
    "There is no minimum investment for E2 visas. The officers will compare the amount of investment with the cost of the business, the expenses of running the business, and the financial needs.",
  ],
  [
    "2. Can You Buy A Franchise For An E-2 Visa?",
    "Yes, you can qualify by buying an existing franchise. But you will have to show that you are making a substantial investment in the business, that you have control, and that you have a business with potential.",
  ],
  [
    "3. Can You Apply Before Completing The Business Purchase?",
    "Yes, you can apply with some escrow arrangements. But the money must be committed with conditions that qualify. You can't make the money freely available to withdraw.",
  ],
  [
    "4. Can An Existing Business With Employees Qualify?",
    "Yes. An existing business with employees may qualify. The existing payrolls, revenue, and financial statements show that the business is making a contribution to the economy.",
  ],
  [
    "5. Can Bangladeshi Citizens Apply For An E-2 Visa?",
    "Yes. Bangladesh is an E2 treaty country, and Bangladeshi citizens may qualify to apply if their investment, their ownership, their business, and other factors meet the requirements for E2.",
  ],
];

const postDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function Paragraph({ children, className = "" }) {
  return (
    <p
      className={`mb-4 text-left text-[16px] leading-[1.65] text-[#2C2C2C] ${className}`}
    >
      {children}
    </p>
  );
}

function SectionHeading({ children }) {
  return (
    <div className="mb-4 mt-10 border-t-2 border-[#C9A84C] pt-4 text-left">
      <h2 className="border-l-4 border-[#C9A84C] pl-4 text-[22px] font-bold leading-tight text-[#1A2B4A] sm:text-[24px]">
        {children}
      </h2>
    </div>
  );
}

function SubSectionHeading({ children }) {
  return (
    <h3 className="mb-3 mt-6 text-left text-[19px] font-bold leading-tight text-[#1A2B4A] sm:text-[20px]">
      {children}
    </h3>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="font-semibold text-[#1A2B4A] underline decoration-[#C9A84C] underline-offset-4 hover:text-[#C9A84C]"
    >
      {children}
    </a>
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
    <div className="mb-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] px-4 py-4 text-left sm:px-6 sm:py-5">
      <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#1A2B4A] sm:text-[13px]">
        Business Immigration Law | E-2 Treaty Investor Visa | Business Acquisition
      </p>
      <p className="text-[15px] font-semibold leading-[1.55] text-[#1A2B4A] sm:text-[17px]">
        Hardam Tripathi | TripLaw | Published December 7, 2026 | Updated December 7, 2026
      </p>
    </div>
  );
}

function KeyPointsPanel() {
  return (
    <div className="my-8 border-l-4 border-[#C9A84C] bg-[#F0F4FA] px-5 py-6 text-left sm:px-8">
      <h2 className="mb-4 text-[22px] font-bold leading-tight text-[#1A2B4A]">
        Key Takeaways
      </h2>
      <ul className="space-y-2.5 text-[16px] leading-[1.65] text-[#2C2C2C]">
        {keyTakeaways.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span className="font-bold text-[#C9A84C]">▪</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CoreRequirementsTable() {
  return (
    <div className="my-8 overflow-x-auto rounded-md border border-slate-200">
      <table className="min-w-[600px] w-full border-separate border-spacing-0 text-left text-[15px] text-[#2C2C2C]">
        <thead className="bg-[#1A2B4A] text-white">
          <tr>
            <th className="px-4 py-3 font-bold">Core Requirement</th>
            <th className="px-4 py-3 font-bold">Key Qualification Criteria</th>
            <th className="px-4 py-3 font-bold">Supporting Evidence Needed</th>
          </tr>
        </thead>
        <tbody>
          {coreRequirementRows.map((row, index) => (
            <tr
              key={row[0]}
              className={index % 2 === 0 ? "bg-[#EAF2FB]" : "bg-white"}
            >
              {row.map((cell, cIndex) => (
                <td
                  key={cIndex}
                  className={`px-4 py-3.5 align-top ${
                    cIndex === 0 ? "font-semibold text-[#1A2B4A]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AcquisitionFlowGrid() {
  return (
    <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {acquisitionSteps.map((item) => (
        <div
          key={item.step}
          className="flex flex-col items-center justify-start rounded-b-md border border-slate-200 border-t-4 border-t-[#1A2B4A] bg-[#F0F4FA] px-4 py-5 text-center"
        >
          <span className="mb-1.5 text-[13px] font-extrabold uppercase tracking-wider text-[#C9A84C]">
            {item.step}
          </span>
          <h4 className="mb-2 text-[16px] font-bold leading-snug text-[#1A2B4A]">
            {item.title}
          </h4>
          <p className="text-[14px] leading-[1.55] text-[#2C2C2C]">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

function MidPageCta() {
  return (
    <div className="my-8 rounded-md border-t-4 border-[#C9A84C] bg-[#F0F4FA] px-5 py-7 text-center sm:px-8">
      <h2 className="text-[20px] font-bold leading-tight text-[#1A2B4A] sm:text-[22px]">
        Need Expert Guidance on Your E-2 Visa Investment?
      </h2>
      <p className="mx-auto mt-2.5 max-w-2xl text-[16px] leading-[1.65] text-[#2C2C2C]">
        At Trip Law, we assist treaty investors through every step of business
        acquisition and E-2 compliance.
      </p>
      <div className="mt-5">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center rounded-md bg-[#1A2B4A] px-6 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[#162030]"
        >
          Contact Trip Law Today
        </Link>
      </div>
    </div>
  );
}

function BottomCta() {
  return (
    <div className="my-12 rounded-md bg-[#1A2B4A] px-6 py-10 text-center text-white">
      <h2 className="mb-3 text-[22px] font-bold leading-tight text-[#C9A84C] sm:text-[24px]">
        Ready to Take the Next Step in Your Business Investment?
      </h2>
      <p className="mx-auto max-w-3xl text-[16px] leading-[1.65] text-white">
        Let Trip Law walk you through the essential requirements and help you
        evaluate your E-2 business acquisition options.
      </p>
      <div className="mt-6">
        <Link
          href="/appointment"
          className="inline-flex items-center justify-center rounded-md bg-[#C9A84C] px-6 py-3 text-[15px] font-bold text-[#1A2B4A] transition-colors hover:bg-[#d8bb68]"
        >
          Schedule a Consultation with Trip Law
        </Link>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <div className="mt-10 text-left">
      <SectionHeading>Frequently Asked Questions</SectionHeading>
      <div className="mt-6 space-y-5">
        {faqItems.map(([question, answer]) => (
          <div
            key={question}
            className="border-l-4 border-[#C9A84C] py-1 pl-4 sm:pl-5"
          >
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
    <div className="col-span-1 h-[100%] overflow-x-hidden overflow-y-auto lg:h-[1000px]">
      {recentBlogs.map((blogs, index) => (
        <Link
          className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:flex-row"
          key={index}
          href={`/blog/${blogs?.slug}`}
        >
          <Image
            width={180}
            height={180}
            src={blogs?.featuredImage?.image?.url}
            alt={blogs?.featuredImage?.altText || blogs?.title}
            className="h-[140px] w-full flex-shrink-0 rounded-sm object-cover sm:h-[110px] sm:w-[150px]"
            style={{ objectFit: "cover" }}
          />
          <div>
            <div className="mt-0 text-left text-[0.8rem] italic text-[#2C2C2C] md:text-[.8rem]">
              {postDate(blogs?.createdAt)}
            </div>
            <div className="line-clamp-2 text-left text-md font-bold text-[#1A2B4A]">
              {blogs?.title}
            </div>
            <div className="mb-2 line-clamp-1 h-6 text-[.8rem] font-normal text-[#2C2C2C] md:mb-3">
              {parse(blogs?.body || "")}
            </div>
            <button
              type="button"
              className="me-2 rounded-md bg-[#1A2B4A] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#162030] focus:outline-none md:text-base"
            >
              Read More
            </button>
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
      "@id": `${BUY_EXISTING_BUSINESS_E2_CANONICAL_URL}#breadcrumb`,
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
          name: BUY_EXISTING_BUSINESS_E2_ARTICLE_TITLE,
          item: BUY_EXISTING_BUSINESS_E2_CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "ImageObject",
      "@id": `${BUY_EXISTING_BUSINESS_E2_CANONICAL_URL}#primaryimage`,
      url: `https://www.trip-law.com${BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE}`,
      contentUrl: `https://www.trip-law.com${BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE}`,
      width: 1000,
      height: 510,
      name: BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_TITLE,
      description: BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_DESCRIPTION,
      caption: BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_CAPTION,
      encodingFormat: "image/webp",
    },
    {
      "@type": "BlogPosting",
      "@id": `${BUY_EXISTING_BUSINESS_E2_CANONICAL_URL}#blogposting`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": BUY_EXISTING_BUSINESS_E2_CANONICAL_URL,
      },
      headline: BUY_EXISTING_BUSINESS_E2_ARTICLE_TITLE,
      name: `${BUY_EXISTING_BUSINESS_E2_META_TITLE} | Trip Law`,
      description: BUY_EXISTING_BUSINESS_E2_META_DESCRIPTION,
      url: BUY_EXISTING_BUSINESS_E2_CANONICAL_URL,
      image: {
        "@id": `${BUY_EXISTING_BUSINESS_E2_CANONICAL_URL}#primaryimage`,
      },
      isPartOf: {
        "@type": "Blog",
        name: "Trip Law Blog",
        url: "https://www.trip-law.com/blog",
      },
      about: {
        "@type": "Thing",
        name: "Buying an Existing U.S. Business for an E-2 Treaty Investor Visa",
      },
      keywords: [
        "buy existing business E-2 visa",
        "E-2 visa business purchase requirements",
        "E-2 treaty investor visa",
        "E-2 substantial investment",
        "E-2 business acquisition process",
        "E-2 escrow agreement",
        "E-2 non-marginality",
        "E-2 treaty countries",
      ],
      author: {
        "@type": "Person",
        name: "Hardam Tripathi",
        url: "https://www.trip-law.com/",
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
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
    },
    {
      "@type": "FAQPage",
      "@id": `${BUY_EXISTING_BUSINESS_E2_CANONICAL_URL}#faq`,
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

export default function CanYouBuyAnExistingBusinessForAnE2Visa({
  allBlogsData,
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <article className="col-span-1 text-left text-[#2C2C2C] lg:col-span-2">
              <IntroPanel />

              <h1 className="mb-8 max-w-3xl border-b-2 border-[#C9A84C] pb-5 text-left text-[28px] font-bold leading-tight text-[#1A2B4A] sm:text-[34px] md:text-[42px]">
                {BUY_EXISTING_BUSINESS_E2_ARTICLE_TITLE}
              </h1>

              <figure className="mb-8">
                <Image
                  src={BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE}
                  alt={BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_ALT}
                  title={BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_TITLE}
                  aria-describedby="buy-existing-business-e2-feature-image-description"
                  width={1000}
                  height={510}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1000px"
                  className="h-auto w-full rounded-sm object-cover"
                />
                <figcaption className="mt-3 text-left text-[14px] italic leading-[1.55] text-[#2C2C2C]">
                  {BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_CAPTION}
                </figcaption>
                <p
                  id="buy-existing-business-e2-feature-image-description"
                  className="sr-only"
                >
                  {BUY_EXISTING_BUSINESS_E2_FEATURE_IMAGE_DESCRIPTION}
                </p>
              </figure>

              <Paragraph>
                <strong className="font-bold text-[#1A2B4A]">Yes</strong>, you
                can qualify for an E-2 Treaty Investor visa by buying an
                existing US business. A common E-2 pathway is to buy an
                established enterprise. Several legal requirements can be easier
                to prove with an established enterprise than with a startup due
                to the active operations, historical financials and
                market-tested purchase price.
              </Paragraph>

              <KeyPointsPanel />

              <SectionHeading>
                Can You Buy An Existing Business For An E-2 Visa?
              </SectionHeading>
              <Paragraph>
                It is possible to acquire an existing company to qualify for the{" "}
                <InternalLink href="/e2-visa-lawyer-florida">
                  E-2 Visa
                </InternalLink>
                . But there are some important conditions that need to be met.
                You will need to purchase a legitimate, operational commercial
                enterprise and show that you will be financially invested as
                well as in the control of the business operations.
              </Paragraph>
              <Paragraph>
                One of the benefits of buying an existing company instead of
                starting your own is that you could already have a customer
                base, employees, and revenue going for you. This will all help
                prove the financial viability of the business, but, at the same
                time, it&apos;s not guaranteed that it will help your application
                if you have no past history of success.
              </Paragraph>

              <SectionHeading>
                What Are The E-2 Visa Business Purchase Requirements?
              </SectionHeading>
              <Paragraph>
                There are specific requirements that need to be met for your E-2
                Visa to qualify based on purchasing an existing company.
                Here&apos;s an overview of these requirements.
              </Paragraph>

              <SubSectionHeading>
                1. Make A Substantial Financial Investment
              </SubSectionHeading>
              <Paragraph>
                There are no requirements regarding the amount of investment
                needed in your{" "}
                <strong className="font-semibold text-[#1A2B4A]">
                  E-2 visa
                </strong>
                . Instead, it&apos;s up to the immigration officers to decide on
                the amount of investment based on the cost of the business
                overall. Typically, if the business is cheaper, the amount of
                investment should be higher as a percentage of the total
                investment.
              </Paragraph>
              <Paragraph>
                Additionally, the investment that you make must be committed to
                and put at risk. Having the money in your own bank account is
                not sufficient. Examples of having your money committed are
                making payments for the purchase, purchasing equipment, and
                having operational costs. You also have to prove the lawful
                source of the money you use.
              </Paragraph>

              <SubSectionHeading>
                2. Establish Ownership and Operational Control
              </SubSectionHeading>
              <Paragraph>
                Just buying an existing company is not enough to be{" "}
                <strong className="font-semibold text-[#1A2B4A]">
                  eligible for the E-2 Visa
                </strong>
                . You need to show that you are in control of the business
                operations. In most cases, this would be that you are the owner
                of at least a 50% stake in the business. Other situations would
                be when you have management arrangements that will show that you
                are in control of the business operations.
              </Paragraph>
              <Paragraph>
                You need to be involved in the development and operation of the
                business and not just own a passive stake.
              </Paragraph>

              <SubSectionHeading>
                3. Demonstrate Financial Viability and Job Creation
              </SubSectionHeading>
              <Paragraph>
                You will have to show that you are acquiring a legitimate,
                operational commercial business that is not a marginal one. In
                other words, the income that the business will generate will not
                be just enough to support your livelihood. It will either be
                able to contribute significantly to the economy, or you will
                show that you are capable of creating jobs.
              </Paragraph>
              <Paragraph>
                Having income that the business is already generating, tax
                returns, and financial statements will help to prove the
                viability. You can also include information about the employees
                that you have on staff. Even though job creation is not
                necessarily a requirement in itself, adding that you will be
                creating jobs will show that you can contribute significantly to
                the economy. You can also show that you have a credible plan to
                expand the business in the future.
              </Paragraph>

              <CoreRequirementsTable />

              <MidPageCta />

              <SectionHeading>
                How Does The E-2 Visa Business Acquisition Process Work?
              </SectionHeading>
              <Paragraph>
                <InternalLink href="/blog/how-to-prepare-an-e-2-business-plan">
                  Getting an E2 visa
                </InternalLink>{" "}
                for buying an existing company: You will have to prepare before
                you buy a company:
              </Paragraph>
              <ul className="mb-4 ml-4 space-y-2.5 text-left text-[16px] leading-[1.65] text-[#2C2C2C] sm:ml-6">
                {acquisitionBullets.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="font-bold text-[#C9A84C]">•</span>
                    <span>
                      <strong className="font-bold text-[#1A2B4A]">
                        {item.label}
                      </strong>{" "}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <Paragraph>
                Also, you may have an escrow agreement, but it must have
                conditions to show that you are committed to investing.
              </Paragraph>

              <AcquisitionFlowGrid />

              <SectionHeading>Who Can Qualify For An E-2 Visa?</SectionHeading>
              <Paragraph>
                Your nationality is as important as your money. You have to be a
                citizen of a{" "}
                <ExternalLink href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/treaty.html">
                  qualifying E2 treaty country
                </ExternalLink>
                , and the business has to satisfy the E2 treaty requirements for
                nationality. For example, an investor usually must be a citizen
                of a treaty country and have control.
              </Paragraph>
              <Paragraph>
                <ExternalLink href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/e-2-treaty-investors">
                  USCIS
                </ExternalLink>{" "}
                processes some E2 applications within the U.S., but E2 visas are
                issued by the{" "}
                <ExternalLink href="https://fam.state.gov/fam/09FAM/09FAM040209.html">
                  U.S. embassies and consulates
                </ExternalLink>
                . So your application will be dependent on the route you are
                taking to get the visa.
              </Paragraph>
              <Paragraph>
                Buying a U.S. business does not make you eligible for an E2.
                Before investing a lot of money, check your nationality.
              </Paragraph>

              <SectionHeading>
                What Documents Support An E-2 Visa Business Purchase?
              </SectionHeading>
              <Paragraph>
                Your application must show that you are making a real
                investment. Provide documents that show the buying and operating
                of the business.
              </Paragraph>
              <Paragraph>Here is a list of important documents:</Paragraph>
              <ul className="mb-4 ml-4 space-y-2 text-left text-[16px] leading-[1.65] text-[#2C2C2C] sm:ml-6">
                {supportingDocuments.map((docItem) => (
                  <li key={docItem} className="flex items-start gap-3">
                    <span className="font-bold text-[#C9A84C]">•</span>
                    <span>{docItem}</span>
                  </li>
                ))}
              </ul>
              <Paragraph>
                These documents will prove that you are eligible and committed
                to investing in the business you are buying.
              </Paragraph>

              <SectionHeading>Conclusion</SectionHeading>
              <Paragraph>
                Buying an established business will make your investment process
                easier. But you will have to plan properly to fulfill the
                immigration requirements. At{" "}
                <InternalLink href="/immigration-lawyer-lakeland-fl">
                  Trip Law
                </InternalLink>
                , we will help you to understand what options are available to
                you. We will walk you through the important things to consider
                in business acquisition. Contact us to discuss your next
                business investment opportunity!
              </Paragraph>

              <BottomCta />

              <FaqSection />

              <div className="mt-10 border-t border-gray-200 pt-6 text-left text-[14px] italic text-[#666666]">
                Disclaimer: This blog is for informational purposes only. If you
                want to know anything in detail, please contact Trip Law.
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
