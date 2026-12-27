import { PageLink } from "@/components/journal/PageLink";
import { featured, registration, publisher, services } from "@/lib/publishing";
import { DESTINATION_DATA } from "@/constants/data";
import { Cards } from "./Stories";
import { Ad } from "./Advertising";
import { Panorama, NextStep } from "./PageElements";
import { Chapter } from "./PageMotion";
import { ServicePanels, Topics } from "./FrontPage";

const pages = {
  work: {
    title: "Work in Europe",
    image: "skilled-worker",
    read: [0, 2, 8],
    intro:
      "Compare destinations, prepare for interviews and check the terms of a job offer before you move.",
    entries: [
      [
        "Start with the role",
        "Tell us about your experience, preferred country, languages and availability. We work across manufacturing, construction, logistics, hospitality, agriculture, healthcare and office roles. Language requirements depend on the workplace and the job.",
      ],
      [
        "Compare offers in writing",
        "Ask for the employer’s registered name, job location, gross salary and guaranteed hours. Check the cost of accommodation and transport. A higher monthly salary can leave you with less after rent and travel.",
      ],
      [
        "Plan the move",
        "Ask which documents the employer will prepare and which steps you must complete yourself. Keep copies of the signed offer and all receipts. Check the latest work and residence requirements with the destination authority before booking travel.",
      ],
    ],
  },
  "register-company": {
    title: "Register a company in Poland",
    image: "company-registration",
    read: [4, 5, 6],
    intro:
      "Choose a business structure, plan the paperwork and prepare for your first hire in Poland.",
    entries: [
      [
        "Compare business structures",
        "Consider who will own the business, how decisions will be made and what liability each owner can accept. We help founders compare a sole proprietorship, a limited liability company, a joint-stock company and a European company.",
      ],
      [
        "Prepare your registration file",
        "List the proposed business name, registered address, activities, shareholders and directors. Check which documents need a translation and ask your adviser to confirm the filing route and total costs before signing.",
      ],
      [
        "Prepare for trading",
        "Plan who will handle banking, accounts, tax correspondence and payroll. Agree a handover date for the registration documents and keep access to company accounts under your control.",
      ],
    ],
  },
  employer: {
    title: "For employers",
    image: "warehouse",
    read: [5, 0, 3],
    intro:
      "Recruit international staff, organise onboarding and plan staffing for seasonal or long-term demand.",
    entries: [
      [
        "Define the vacancy",
        "Share the job description, workplace, pay range, shift patterns, start date and required skills. Include any language, safety training or professional licensing requirements so candidates understand the role.",
      ],
      [
        "Choose a hiring model",
        "Direct recruitment carries a one-time employer fee for a placement. For temporary staffing or outsourced services, clarify who manages schedules, supervises the work and handles payroll in the written agreement.",
      ],
      [
        "Prepare the first week",
        "Identify who will check documents, arrange induction and answer questions in a language the employee understands. Give new staff written details of their first shift, travel options and any accommodation costs.",
      ],
    ],
  },
  "become-partner": {
    title: "Become a partner",
    image: "partnership",
    read: [5, 8, 6],
    intro:
      "Work with our Warsaw team on international recruitment and relocation across Europe.",
    entries: [
      [
        "Introduce your organisation",
        "Email a short profile with your registered business name, markets, sectors and recruitment experience. Explain which destinations you cover and where you need local support. Leave personal candidate files out of the introduction.",
      ],
      [
        "Agree responsibilities",
        "Before starting a search, we discuss how vacancies are verified, how candidates are informed of costs and who coordinates interviews. Establish who can receive candidate data and how permission is recorded.",
      ],
      [
        "Plan a first placement",
        "Choose a vacancy and agree a timeline with named contacts for each stage. Review the offer, document requirements and arrival arrangements together before expanding to further roles.",
      ],
    ],
  },
  "our-serwis": {
    title: "Our services",
    image: "consultation",
    read: [0, 4, 7],
    intro:
      "From a first job search to a family move, choose the kind of support you need.",
    entries: [
      [
        "Recruitment and career coaching",
        "Get help preparing a CV and cover letter, rehearsing interviews or reviewing potential roles. Employers can request help sourcing and screening staff for temporary or permanent vacancies.",
      ],
      [
        "Work permits and residence",
        "We help organise files for visas, work permits, residence applications and renewals. Document services include sworn translations, notarisation and apostille support. Public authorities decide applications.",
      ],
      [
        "Family and relocation",
        "Discuss school admission, study programmes, language test preparation, housing and health insurance. Bring a list of deadlines for each family member so that we can plan the steps together.",
      ],
      [
        "Business support",
        "Founders can discuss company registration, investment plans, business visas and introductions to tax advisers. Ask for the scope and fees in writing before committing.",
      ],
    ],
  },
  about: {
    title: "About EU Prime Serwis",
    image: "success",
    read: [8, 9, 5],
    intro:
      "We are a Warsaw-based recruitment and immigration consultancy publishing guides for people who work, hire and settle in Europe.",
    entries: [
      [
        "Who we help",
        "Our team supports jobseekers, families, employers and recruitment partners. We help organise applications and interviews, prepare documents and explain the practical steps involved in moving to another country.",
      ],
      [
        "About our articles",
        "EU Prime Serwis publishes these guides and news updates. We used AI to help draft and expand guides. Worked examples illustrate decisions and costs using sample figures. Check the dates and linked official guidance before acting, especially for immigration or tax matters. Articles provide general information and advertising is labelled separately.",
      ],
      [
        "Corrections and questions",
        "Email us with the article link, the passage you are asking about and any relevant official notice. Please leave passport details and other sensitive information out of your message.",
      ],
      [
        "O nas",
        "EU Prime Serwis to firma z Warszawy wspierająca pracowników i pracodawców w rekrutacji międzynarodowej, przygotowaniu dokumentów i organizacji przeprowadzki. " +
          registration,
      ],
    ],
  },
};
type Page = keyof typeof pages;
export function pageMeta(page: Page) {
  const { title, intro } = pages[page];
  return {
    title: title + " | " + publisher,
    description: intro,
    alternates: { canonical: "/" + page },
  };
}
const chapterTitles: Record<Page, string> = {
  work: "Planning your move to Europe",
  "register-company": "From business structure to first hire",
  employer: "Hiring across borders",
  "become-partner": "Working together on your first placement",
  "our-serwis": "How we can help",
  about: "Our team and our editorial approach",
};

export function Information({ page }: { page: Page }) {
  const { title, intro, image, entries, read } = pages[page];
  return (
    <div className="inside">
      <Panorama
        title={title}
        image={image}
        description={intro}
        primary={["/contact", "Contact us"]}
        secondary={[
          "#details",
          page === "about" ? "Meet the team" : "Learn more",
        ]}
      />
      <Chapter title={chapterTitles[page]}>
        {entries.map(([heading, copy]) => (
          <section
            className="entry"
            key={heading}
            lang={heading === "O nas" ? "pl" : undefined}
          >
            <h3>{heading}</h3>
            <p className="bodytext">{copy}</p>
          </section>
        ))}
      </Chapter>
      {page === "work" && (
        <section className="block">
          <div className="line">
            <h2>Destinations</h2>
          </div>
          <ul className="places">
            {DESTINATION_DATA.map((x) => (
              <li key={x.name}>
                <img src={x.url} loading="lazy" alt="" />
                {x.name}
              </li>
            ))}
          </ul>
        </section>
      )}
      {page === "our-serwis" && <ServicePanels links={services.slice(0, 4)} />}
      {page === "about" && (
        <Topics topics={[...new Set(featured.map((x) => x.category))]} />
      )}
      <Ad />
      <section className="block">
        <div className="line">
          <h2>Related guides</h2>
          <PageLink href="/blog">All guides</PageLink>
        </div>
        <Cards stories={read.map((i) => featured[i])} />
      </section>
      <NextStep />
    </div>
  );
}
