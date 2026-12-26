import { permits } from "./guides/permits";
import { residence } from "./guides/residence";
import { abroad } from "./guides/abroad";
import { business } from "./guides/business";
import { documents } from "./guides/documents";
import { living } from "./guides/living";
import type { BlogPost } from "@/lib/content";

/**
 * Blog posts shown on the home page and at /blog.
 *
 * To add a post, append an entry with a unique `slug` — its page at
 * /blog/<slug> is generated at build time. `content` is Markdown; keep it
 * flush-left so indented lines aren't rendered as code blocks. Images must
 * come from a host allowed in next.config.ts.
 */
export const featuredGuides: BlogPost[] = [
  {
    slug: "how-to-get-a-work-permit-in-poland",
    title: "How to Get a Work Permit in Poland: A Step-by-Step Guide",
    excerpt:
      "From choosing the right permit type to collecting your visa, here is how the Polish work permit process works under the rules in force since June 2025 — and where most applications go wrong.",
    category: "Work Permits",
    tags: ["Poland", "Work Permit", "Employment"],
    publishedAt: "2026-09-22",
    image: "/assets/hero/warsaw.webp",
    likes: 142,
    content: `Poland has become one of the most important destinations for non-EU workers in Europe. Employers in logistics, manufacturing, construction, hospitality and IT recruit abroad every year, and the process for hiring foreigners is well established. But for most non-EU citizens, a job offer is only the first step: before you can start work, you need the right permission — and your paperwork has to match your job exactly.

This guide walks you through the process, step by step.

## Do you need a work permit?

Citizens of the EU, the European Economic Area and Switzerland can work in Poland without a permit. Most other nationals need one, although some groups are exempt — for example:

- holders of a permanent residence permit or an EU long-term resident permit,
- full-time students at Polish universities and graduates of full-time studies in Poland,
- holders of the Pole's Card (Karta Polaka).

If you are not sure whether an exemption applies to you, check before you sign anything. Working without the required permission can lead to fines for your employer and a return decision for you.

## The main routes to legal work

Start with the actual employment arrangement. The [Mazowieckie province work permit guide](https://www.gov.pl/web/uw-mazowiecki/zezwolenia-na-prace-cudzoziemcow2) describes the categories under the June 2025 law. Older decisions and job adverts may still use letter codes.

| Arrangement | What to establish |
| --- | --- |
| Work for a Polish entity | Which company or temporary employment agency signs the contract |
| A specified company function | The legal role, responsibilities and time spent in Poland |
| Posting by a foreign employer | The sending employer, host, service and duration |
| Seasonal employment | Whether the activity qualifies under the seasonal procedure handled by the district labour office |

A registered employer declaration is available only for specified nationalities and eligible work. Ask the district labour office to confirm eligibility for the filing date and whether a special notification procedure applies. The worker also needs a compatible basis of stay.

## What changed in June 2025

A new law on employing foreigners came into force on 1 June 2025. The most important changes for applicants are:

- applications are now submitted **only electronically**, through the praca.gov.pl portal,
- the **labour market test** has been abolished, although authorities can refuse permits for occupations on local restricted lists,
- the contract must be concluded **in writing before work begins**, and its terms must match the permit,
- penalties for illegal employment are significantly higher.

You can read more in our news story on [Poland's new law on employing foreigners](/immigration-news/poland-new-law-on-employing-foreigners).

## Step by step: from job offer to first day

1. **Get a genuine job offer.** Confirm that the employer exists, check its entry in the National Court Register (KRS) and make sure the job title, working hours and salary are in writing. Confirm the wage requirements for both the contract and the permit route.
2. **The employer applies for the permit.** The application is filed online by the employer, not by you. You will be asked for a copy of your passport and details of your qualifications and experience.
3. **Receive the permit.** Once the permit is issued, the employer sends you a copy. Check that your name, passport number, position and salary are correct.
4. **Apply for a national (D-type) visa.** Book an appointment at the Polish consulate or visa centre responsible for your country of residence. You will typically need your passport, photos, the work permit, travel medical insurance, proof of accommodation and proof of sufficient funds.
5. **Travel, sign and start.** Sign your written contract before your first working day. Check which social and health insurance registrations apply to your agreement.
6. **Plan your next step early.** Your visa has an end date. If you plan to stay longer, prepare your [temporary residence card application](/blog/temporary-residence-card-poland-guide) well before it expires.

Processing times differ between regions and seasons — anything from several weeks to a few months — so start as early as you can.

## Common mistakes that cost time

- **Details that don't match.** The position, salary or working hours in your contract differ from those in the permit.
- **Working for someone else.** An employer-specific authorisation has defined conditions. Taking a second job or switching employers usually requires a new permit.
- **Letting your visa run out.** Residence applications must be filed while your stay is still legal.
- **Paying for "guaranteed" permits.** No one can guarantee a decision. Read our guide on [how to spot a fake job offer](/blog/how-to-spot-a-fake-job-offer-abroad).

## How EU Prime Serwis can help

Our team reviews job offers and contracts, helps you put together a complete application file, coordinates with your employer and guides you through the consulate stage — so that your paperwork matches your job from day one. [Contact our team](/contact) to discuss your case.

> This guide summarises the rules in force at the time of writing. Immigration rules change regularly and every case is different, so always confirm the current requirements before you apply.`
  },
  {
    slug: "temporary-residence-card-poland-guide",
    title:
      "Temporary Residence Card in Poland: Documents, Process and Common Mistakes",
    excerpt:
      "A temporary residence permit lets you live in Poland for up to three years and travel within the Schengen area with your card. Here is how the application works now that it has moved online — and how to avoid the mistakes that delay most cases.",
    category: "Residence",
    tags: ["Poland", "Residence Card", "Karta Pobytu"],
    publishedAt: "2026-09-08",
    image: "/assets/hero/passport.webp",
    likes: 118,
    content: `A national visa gets you into Poland, but it has an end date. If you plan to stay longer — to keep working, run a business, study or live with your family — you will usually need a **temporary residence permit** (zezwolenie na pobyt czasowy). It is granted for up to three years and comes with a residence card (karta pobytu) which, together with your passport, also lets you travel to other Schengen countries for up to 90 days in any 180-day period.

## Common grounds for a temporary residence permit

- **Work** — the combined temporary residence and work permit, Poland's version of the EU "single permit".
- **Highly qualified work** — the EU Blue Card (see our [Blue Card comparison](/blog/eu-blue-card-vs-national-work-permit)).
- **Running a business** in Poland.
- **Studies** at a Polish university.
- **Family reunification** with a family member who lives in Poland legally.

Each ground has its own conditions and documents, so the first step is choosing the right one for your situation.

## When to apply

You must apply **while you are still in Poland legally** — before your visa or visa-free stay ends. If your application is filed on time and has no formal defects, your stay remains legal while the case is being decided. Note, however, that this does not by itself allow you to travel to other Schengen countries.

Our advice: start preparing at least two to three months before your visa expires.

## How the process works now

On **27 April 2026**, Poland launched electronic filing through MOS for most temporary residence, permanent residence and EU long-term resident applications. The [official launch notice](https://www.mos.cudzoziemcy.gov.pl/en/articles/information-on-the-launch-of-the-mos-system/) lists paper exceptions including specified intra-company transfers and some family cases involving a person abroad.

1. **Check access early.** Read the [MOS account instructions](https://www.gov.pl/web/udsc-en/mos-QA) and confirm you can authenticate through login.gov.pl.
2. **Prepare the right attachments.** Follow the requirements for your purpose, including your passport, photograph and proof of required payments.
3. **Coordinate annexes.** Where Annex 1 is required, give the employer time to complete and sign it electronically.
4. **Sign and send.** Use the accepted signature method and save the official receipt (UPO). A saved draft is insufficient.
5. **Attend when summoned.** Present originals and give fingerprints where required. Check notices promptly and meet the deadlines specified in them.

Once the decision is positive, your card is produced and you will be told when and where to collect it.

## Documents you will typically need

- a valid passport,
- a recent biometric photograph,
- health insurance — usually through your employer's ZUS registration,
- proof of stable and regular income,
- proof of accommodation, such as a rental agreement,
- documents specific to your purpose — for example an employment contract and the employer's annex,
- proof of payment of the fees.

Check authentication and translation requirements with the recipient. Some [EU public documents](https://europa.eu/youreurope/citizens/family/couple/getting-public-documents-accepted/) are exempt from apostille requirements. Our guide to [preparing documents for Poland](/blog/apostille-legalization-sworn-translation-poland) explains how.

## Mistakes that delay most cases

- **Applying too late.** An application filed after your legal stay has ended will not keep you legal.
- **Incomplete employer documents.** A missing or unsigned Annex 1 is one of the most common reasons for delays.
- **Contracts that don't match.** Your salary, working hours and position must match what your employer declared.
- **Ignoring letters from the office.** Missed deadlines can mean your application is left unprocessed.
- **Changing jobs without checking.** A work-based permit is linked to your employer and position. Changing employer usually means applying for a new or amended permit — check before you switch.

## After you receive your card

Keep your details up to date, and remember that the permit is not renewed automatically: to stay longer, you need to submit a new application before your current permit expires.

After **five years of continuous legal residence**, you may qualify for an EU long-term resident permit, which also requires stable income, health insurance and Polish language skills at B1 level. Some types of stay — such as studies — count only partially towards the five years.

## Let us guide you

EU Prime Serwis guides you through the whole residence application — from choosing the right ground and checking your documents to coordinating your employer's part and keeping track of deadlines. [Contact our team](/contact) and we will review your situation.`
  },
  {
    slug: "choosing-your-first-work-destination-in-europe",
    title:
      "Poland, Lithuania, Germany or Croatia? Choosing Your First Work Destination in Europe",
    excerpt:
      "Our four most popular work destinations each offer something different — from Poland's broad job market to Germany's high salaries and Croatia's tourism season. Here is how they compare on the factors that matter most.",
    category: "Working Abroad",
    tags: ["Poland", "Lithuania", "Germany", "Croatia"],
    publishedAt: "2026-08-25",
    image: "/assets/banner/Italy--page-banner.jpg",
    likes: 97,
    content: `"Which country should I choose?" is one of the first questions we hear from candidates. There is no single right answer: the best destination depends on your skills, your budget, your family plans and how long you intend to stay. Here is how our four most popular work destinations compare.

## Poland: Central Europe's busiest market for foreign workers

Poland has one of the largest and most diverse labour markets in Central Europe, with steady demand in **logistics and warehousing, manufacturing, construction, food processing and IT**. Living costs are lower than in Western Europe, cities such as Warsaw, Kraków, Wrocław and Poznań have large international communities, and the immigration process for workers is well established.

- **Currency:** Polish złoty (PLN)
- **Language at work:** Polish is a big advantage, but many roles in production, logistics and IT are open to English speakers
- **Good fit for:** first-time movers, skilled and semi-skilled workers, and anyone planning a long-term stay

## Lithuania: compact, digital and well connected

Lithuania is a smaller market, but it has a strong **transport and logistics** sector — international truck drivers are in constant demand — as well as opportunities in **construction, manufacturing, IT and services**. The country maintains a list of occupations in shortage, and hiring for those roles is simpler. Public services are highly digitalised.

- **Currency:** euro (EUR)
- **Language at work:** Lithuanian, with Russian and English common in some sectors
- **Good fit for:** drivers, tradespeople and IT specialists who want a smaller, well-organised country

## Germany: higher salaries, higher expectations

Germany is the EU's largest economy and offers some of the highest wages in the region, especially in **healthcare, engineering, IT and skilled trades**. In return, expectations are higher: formal recognition of your qualifications often matters, German language skills make a big difference, and living costs — particularly rents in big cities — are significant. Options include the skilled worker visa, the EU Blue Card and the job-seeker [Opportunity Card](/immigration-news/germany-opportunity-card-chancenkarte).

- **Currency:** euro (EUR)
- **Language at work:** German in most roles; English mainly in IT and international companies
- **Good fit for:** qualified professionals with recognised diplomas or vocational training

## Croatia: tourism, construction and the Adriatic coast

Croatia has seen fast growth in foreign employment, especially in **tourism and hospitality, construction and shipbuilding**. Much of the hospitality work is seasonal and concentrated on the coast between spring and autumn. Croatia adopted the euro and joined the Schengen area on 1 January 2023.

- **Currency:** euro (EUR)
- **Language at work:** Croatian; English is widely used in tourism
- **Good fit for:** hospitality staff, chefs, construction workers and anyone looking for seasonal contracts

## At a glance

| | Poland | Lithuania | Germany | Croatia |
| --- | --- | --- | --- | --- |
| Currency | PLN | EUR | EUR | EUR |
| Main language | Polish | Lithuanian | German | Croatian |
| In-demand sectors | Logistics, manufacturing, construction, IT | Transport, construction, IT | Healthcare, engineering, IT, trades | Tourism, construction, shipbuilding |
| Entry barrier | Moderate | Moderate | Higher | Moderate |
| Schengen member | Yes | Yes | Yes | Yes |

## Four questions to help you decide

1. **What are your qualifications?** If you have a degree or recognised vocational training, Germany or the EU Blue Card route may be realistic. If you are building your career, Poland, Lithuania or Croatia are usually easier entry points.
2. **Which languages do you speak?** Even basic knowledge of the local language widens your options and speeds up integration.
3. **Are you moving alone or with family?** Family reunification rules, housing costs and schooling differ from country to country.
4. **How long do you want to stay?** If permanent residence is your goal, choose a country where you can see yourself living for at least five years.

## Talk it through with us

We help candidates find opportunities in all four countries. Explore our [work destinations](/work), or [contact our team](/contact) and we will help you match your profile with the right country and the right employer.`
  },
  {
    slug: "eu-blue-card-vs-national-work-permit",
    title: "EU Blue Card or National Work Permit: Which Route Is Right for You?",
    excerpt:
      "Highly qualified professionals can often choose between an EU Blue Card and a standard work-based residence permit. We compare the requirements, salary thresholds and long-term benefits so you can pick the right route.",
    category: "Work Permits",
    tags: ["EU Blue Card", "Skilled Workers", "Residence Permit"],
    publishedAt: "2026-08-11",
    image: "/assets/hero/skilled-worker.webp",
    likes: 131,
    content: `If you are an engineer, IT specialist, doctor or another highly qualified professional, you may be eligible for two different routes into the European labour market: the **EU Blue Card** and a standard **national work-based permit**. Both let you live and work legally, but they differ in their requirements — and in what they offer you over time.

## What is the EU Blue Card?

The EU Blue Card is a residence and work permit for highly qualified non-EU workers, available in every EU country except Denmark and Ireland. The rules were modernised by a revised EU directive that member states had to apply from November 2023, making the card easier to obtain and more attractive to hold.

To qualify, you generally need:

- **a binding job offer or employment contract of at least six months**,
- **higher professional qualifications** — usually a university degree; for IT specialists, at least three years of relevant professional experience gained in the last seven years can be accepted instead,
- **a salary above the national threshold**, which each country sets at between 1 and 1.6 times its average gross annual salary.

In Poland, the threshold is linked to the average monthly salary in the national economy (currently 150% of it), so it rises every year. Germany publishes its own thresholds annually, with a lower threshold for shortage occupations and recent graduates.

## What is a national work-based permit?

In Poland, the standard route is the combined **temporary residence and work permit**, Poland's version of the EU "single permit". It is open to workers of all skill levels — no degree and no special salary threshold is required beyond the minimum wage and the conditions of the role. In exchange, it is closely tied to a specific employer and position.

## How the two compare

| | EU Blue Card | National work-based permit |
| --- | --- | --- |
| Qualifications | Degree or, in IT, relevant experience | No minimum level |
| Salary | High threshold, set nationally | At least the minimum wage and the conditions of the role |
| Contract | At least 6 months | Linked to one employer and position |
| Family | Can join you without a waiting period, with access to work | Usually requires a longer period of residence first |
| Moving within the EU | Possible after 12 months, under simplified rules | Generally requires a new application in the other country |
| Long-term residence | Time spent in different EU countries can be combined | Time counts only in the issuing country |

## Which route should you choose?

The Blue Card is usually the better choice if you:

- hold a degree (or have strong IT experience) and a well-paid offer,
- plan to bring your family soon after you arrive,
- may want to move to another EU country later in your career.

A national work-based permit is usually the better choice if:

- your role does not require a degree or does not meet the salary threshold,
- you want the most straightforward route for a specific job,
- you plan to build your career in one country.

You are not locked in forever: many professionals start on a national permit and switch to a Blue Card when their salary or role changes.

## Get the right route from the start

Choosing the wrong route can mean extra costs and months of delay. Our team reviews your qualifications, contract and salary and recommends the option that fits your plans. [Contact our team](/contact) to get started.

> Salary thresholds and requirements are updated regularly. Always check the current figures before signing a contract.`
  },
  {
    slug: "registering-a-company-in-poland",
    title:
      "Registering a Company in Poland: LLC, Joint-Stock, European Company or Sole Proprietorship?",
    excerpt:
      "Poland offers several legal forms for new businesses. We compare the four most common options for foreign founders — capital requirements, liability, setup steps and who each one suits best.",
    category: "Business",
    tags: ["Poland", "Company Registration", "Business Setup"],
    publishedAt: "2026-07-28",
    image: "/assets/hero/company-registration.webp",
    likes: 88,
    content: `Poland is a popular base for entrepreneurs entering the European market: it offers access to the EU single market, competitive costs and a largely digital company registration process. The first big decision is the **legal form** of your business. Here are the four options we are asked about most often.

## Limited liability company (sp. z o.o.)

The limited liability company — spółka z ograniczoną odpowiedzialnością — is the most popular choice for foreign founders, and for good reason.

- **Minimum share capital:** PLN 5,000
- **Liability:** shareholders are not personally liable for the company's debts (management board members can be liable in specific situations — for example, if a bankruptcy petition is not filed on time)
- **Registration:** online through the S24 system using standard articles of association, or with articles signed before a notary
- **Open to foreigners:** yes — non-EU citizens can be shareholders and board members

It suits most small and medium-sized businesses, trading companies, service providers and startups.

## Joint-stock company (S.A.)

The joint-stock company — spółka akcyjna — is designed for larger ventures.

- **Minimum share capital:** PLN 100,000
- **Governance:** a management board and a mandatory supervisory board
- **Formation:** articles of association in the form of a notarial deed

It suits businesses that expect substantial investment, many shareholders or a future stock exchange listing. For smaller, investor-backed startups, the **simple joint-stock company (P.S.A.)** — available since 2021 with a minimum capital of just PLN 1 — is worth considering too.

## European Company (SE)

The Societas Europaea is a public limited company governed by EU law.

- **Minimum subscribed capital:** EUR 120,000
- **Formation:** only by existing companies from different EU member states — for example through a cross-border merger, a holding company or a joint subsidiary
- **Key advantage:** a single corporate form for groups operating in several EU countries, with the option of moving the registered office within the EU

It suits established international groups rather than first-time founders.

## Sole proprietorship (JDG)

A sole proprietorship — jednoosobowa działalność gospodarcza — is the simplest form of business in Poland.

- **Capital:** none required
- **Liability:** unlimited — you are personally liable with all your assets
- **Registration:** online and free of charge in the CEIDG register

There is an important catch for foreigners: only non-EU nationals with certain residence statuses — such as permanent residence or EU long-term resident status — can register a sole proprietorship. Most other non-EU founders set up a limited liability company instead.

## Comparison at a glance

| | sp. z o.o. | S.A. | SE | JDG |
| --- | --- | --- | --- | --- |
| Minimum capital | PLN 5,000 | PLN 100,000 | EUR 120,000 | None |
| Personal liability | Limited | Limited | Limited | Unlimited |
| Accounting | Full books | Full books | Full books | Simplified options available |
| Typical founder | SMEs and startups | Large ventures | International groups | Freelancers and small traders |

## Setting up a limited liability company, step by step

1. **Choose a name** and the business activity codes (PKD) that describe what you will do.
2. **Secure a registered office address** — a virtual office is acceptable for many businesses.
3. **Sign the articles of association**, online through S24 or before a notary.
4. **Register in the National Court Register (KRS).** All filings are electronic, and the tax (NIP) and statistical (REGON) numbers are assigned automatically.
5. **Report the beneficial owners** to the Central Register of Beneficial Owners (CRBR) where required. Check the [Ministry of Finance filing rules](https://www.gov.pl/web/finanse/zgloszenie-informacji-o-beneficjentach) as soon as the KRS entry is made.
6. **Register for VAT** if your activity requires it, and open a business bank account.
7. **Prepare for invoicing and accounting.** Companies keep full accounting books, and structured e-invoicing through KSeF is now mandatory — see our article on [KSeF e-invoicing](/immigration-news/ksef-mandatory-e-invoicing-poland).

## A note on taxes

Polish companies pay corporate income tax (CIT) at a standard rate of **19%**, or **9%** for small taxpayers with annual revenue of up to EUR 2 million. Dividends paid to shareholders are generally taxed at 19%. Some companies can opt for the so-called Estonian CIT, under which tax is due only when profits are distributed. The right setup depends on your plans, so it is worth taking advice before you register.

## Register your company with EU Prime Serwis

Our team and lawyers guide foreign founders through company registration in Poland — from choosing the legal form to registration and the first compliance steps. Visit our [company registration page](/register-company) or [contact our team](/contact).`
  },
  {
    slug: "hiring-foreign-workers-in-poland",
    title: "Hiring Foreign Workers in Poland: A Practical Guide for Employers",
    excerpt:
      "Labour shortages are pushing more Polish companies to recruit outside the EU. Here is what employers need to know about permits, contracts and compliance — and how to make international hiring predictable.",
    category: "Business",
    tags: ["Employers", "Recruitment", "Compliance"],
    publishedAt: "2026-07-14",
    image: "/assets/hero/warehouse.webp",
    likes: 76,
    content: `Across Poland, employers in logistics, manufacturing, construction, hospitality, transport and healthcare are struggling to fill vacancies locally, and recruiting from outside the EU has become a long-term strategy for many of them. Done well, it brings in motivated, reliable staff. Done badly, it leads to delays, fines and workers who cannot legally start.

Here is how to get it right.

## Step 1: Choose the right legal route

The route depends on the candidate's nationality and current status:

- **EU, EEA and Swiss citizens** can be hired without any permit.
- **Candidates already in Poland** may hold a residence card or permit that allows work — but check the exact document, as many work-based permits are tied to a specific employer.
- **Declaration or notification routes** have eligibility conditions that can change. Confirm current nationality, stay and activity rules with the district labour office before relying on either procedure.
- **Other cases** may require an [employer work permit](https://www.gov.pl/web/uw-mazowiecki/zezwolenia-na-prace-cudzoziemcow2) or a seasonal permit. Confirm any exemption separately.

## Step 2: Apply the new rules correctly

Since 1 June 2025, a new law governs the employment of foreigners. For employers, the key points are:

- **All applications are electronic**, submitted through the praca.gov.pl portal.
- **The labour market test is gone**, but authorities can refuse permits for occupations on local restricted lists.
- **Pay must be at least the minimum wage** — PLN 4,806 gross per month for full-time work in 2026 — and must match the conditions declared in the application.
- **Contracts for specific work (umowa o dzieło) can no longer be used** as the basis for employing foreigners.
- **Penalties are higher**: fines for illegal employment can reach PLN 50,000.

## Step 3: Get the contract right

- Sign a **written contract before the employee starts work**, with terms that match the permit exactly: position, salary, working hours and place of work.
- Give the employee a **translation of the contract** into a language they understand before they sign it.
- Keep in mind that changing the position or salary later may require changes to the permit.

## Step 4: Onboard properly

- Register the employee with **ZUS within 7 days** of the start of employment.
- Arrange the **occupational medical examination** and **health and safety training** before work begins.
- Help with **accommodation and address registration** — new arrivals who settle in quickly stay longer.
- Support the employee's **temporary residence card application** by completing the employer's part (Annex 1) promptly and accurately.

## Step 5: Stay compliant

- Keep copies of each foreign employee's residence and work documents for the whole period of employment.
- Track expiry dates for visas, permits and residence cards — and start renewals early.
- Meet the reporting obligations that apply to your route, such as informing the authorities when an employee starts, does not start or stops work.

## Recruitment, leasing or outsourcing?

At EU Prime Serwis, we work with employers in three ways:

- **Recruitment** — we find and prepare candidates, and you employ them directly, for a one-time fee.
- **Employee leasing** — workers are employed through a temporary work agency, in line with Polish temporary work rules (including the limit of 18 months with the same user employer within a 36-month period).
- **Outsourcing** — we take over defined personnel-related tasks within your company.

## Plan your next hire with us

We provide end-to-end support — from sourcing and screening candidates to visa processes and legal documentation. Visit our [For Employer page](/employer) or [contact our team](/contact) to discuss your hiring needs.`
  },
  {
    slug: "apostille-legalization-sworn-translation-poland",
    title:
      "Apostille, Legalization and Sworn Translations: Getting Your Documents Ready for Poland",
    excerpt:
      "Diplomas, marriage certificates and police records issued abroad usually need an apostille or legalization — and a sworn Polish translation — before Polish offices will accept them. Here is how to get it right the first time.",
    category: "Documents",
    tags: ["Apostille", "Translation", "Documents"],
    publishedAt: "2026-06-30",
    image: "/assets/hero/consultation.webp",
    likes: 64,
    content: `Almost every immigration process in Poland involves documents issued abroad: diplomas for a Blue Card, birth and marriage certificates for family reunification, police clearance certificates for some visas. Polish offices will generally only accept these documents if they have been **authenticated** in the country where they were issued and **translated into Polish by a sworn translator**. Getting this wrong is one of the most common — and most avoidable — causes of delay.

## Step 1: Authenticate the document

How a document is authenticated depends on the country that issued it.

**Apostille.** Poland has been a party to the Hague Apostille Convention since 2005. If your document comes from another member country of the Convention, it needs an **apostille** — a certificate added by the designated authority in the issuing country (often the foreign ministry or a court). No further certification by a Polish consul is needed.

**Consular legalization.** If the issuing country is not a party to the Convention, the document usually has to be **legalized**: first certified by the competent authorities of the issuing country (typically its foreign ministry), and then by the Polish consul responsible for that country.

**Documents from EU countries.** Under EU rules on public documents, certain documents issued in one EU member state — such as birth and marriage certificates — are exempt from the apostille requirement when used in another member state. Multilingual standard forms are also available for many of them, which can remove the need for a translation.

You can check whether a country is a party to the Apostille Convention on the website of the Hague Conference on Private International Law (HCCH).

## Step 2: Get a sworn translation

Documents in a foreign language must be translated into Polish by a **sworn translator** (tłumacz przysięgły) on the list kept by the Polish Ministry of Justice. A few practical points:

- **Translate the apostille too.** The translation should cover the whole document, including stamps, seals and the apostille itself.
- **Translations made abroad** are generally accepted only if they have been certified by a Polish consul.
- **Order certified copies** if you will need the same document for more than one procedure.

## Which documents usually need this?

| Document | Typically needed for |
| --- | --- |
| University diploma and transcript | EU Blue Card, recognition of qualifications, studies |
| Birth certificate | Family reunification, enrolling children at school |
| Marriage certificate | Family reunification, dependent visas |
| Police clearance certificate | Some visa and permit applications |
| Professional licences and certificates | Regulated professions such as healthcare |

## Tips that save time

- **Authenticate before you translate.** The apostille must be translated together with the document, so get it first.
- **Check validity periods.** Some documents — police certificates in particular — are accepted only if they were issued recently.
- **Make names consistent.** Your name should be spelled the same way in your passport, certificates and translations. Differences in transliteration are a common reason for extra questions.
- **Keep the originals safe.** You may be asked to show them at your appointment.
- **Plan for lead times.** Authentication in some countries takes weeks, so start early.

## Let us take care of the details

Our Authentication Serwis covers apostille support, document notarization, power of attorney preparation and document verification, and we also offer document translation. See [Our Serwis](/our-serwis) or [contact our team](/contact) and we will tell you exactly what your documents need.`
  },
  {
    slug: "bringing-your-family-to-poland",
    title: "Bringing Your Family to Poland: Family Reunification Explained",
    excerpt:
      "Once they have settled in Poland, many of our clients want to bring their spouse and children. We explain who can apply, what you will need to show and how to prepare your family for the move.",
    category: "Residence",
    tags: ["Family Reunification", "Poland", "Relocation"],
    publishedAt: "2026-06-16",
    image: "/assets/hero/relocation.webp",
    likes: 109,
    content: `Building a new life abroad is easier with your family by your side. Polish law allows foreigners who live in Poland legally to be joined by their closest family members through a **temporary residence permit for family reunification**. Here is how it works.

## Who counts as family?

For family reunification, family members generally include:

- your **spouse**, where the marriage is recognised under Polish law,
- your **minor children** — and your spouse's minor children — including adopted children who depend on you.

Other relatives, such as parents or adult siblings, usually need to use a different route.

## Who can act as the sponsor?

Eligibility depends on your own status in Poland. Holders of a **permanent residence permit**, an **EU long-term resident permit** or an **EU Blue Card** can usually apply for their family straight away. Holders of other temporary permits, including standard work-based permits, generally need to have lived in Poland legally for a longer period and to hold a permit that remains valid for some time. Because these conditions depend on the details of your permit, it is worth having your situation checked before you start.

## What you will need to show

- **stable and regular income** that is sufficient for you and your family — it is assessed against Polish social assistance thresholds for each person in the household,
- **health insurance** for every family member,
- **accommodation** — usually a rental agreement or proof of ownership,
- **proof of family ties**, such as marriage and birth certificates, authenticated and translated into Polish (see our guide to [preparing documents for Poland](/blog/apostille-legalization-sworn-translation-poland)).

## How the process works

In most cases, family members first come to Poland on a **national visa** and then apply for their own temporary residence permit through the online MOS system before their visa expires. The procedure is similar to other residence applications: an online application, supporting documents, fingerprints at the voivodeship office and, finally, a residence card.

## What your family can do in Poland

- **Work:** family members who hold a residence permit granted for family reunification can generally work in Poland without a separate work permit.
- **Go to school:** children of foreigners have the right to free education in Polish public schools under the same conditions as Polish children, and schools offer additional Polish lessons to children who need them.
- **Access healthcare:** an employee covered by public health insurance can register family members for coverage through their employer's ZUS registration.

## Practical tips for a smooth move

- **Start collecting documents early.** Authentication and translation can take weeks.
- **Find family-sized housing first.** A suitable rental agreement is part of your application.
- **Research schools and nurseries** in your area before you arrive.
- **Keep copies of everything.** You will need the same documents again for future renewals.

## We help families move together

Our Family and Education Support service covers family relocation, dependent visas, study programmes and school admission assistance. [Contact our team](/contact) and we will map out the steps for your family.`
  },
  {
    slug: "how-to-spot-a-fake-job-offer-abroad",
    title: "How to Spot a Fake Job Offer Abroad (and Protect Yourself)",
    excerpt:
      "Recruitment scams cost job seekers their savings — and sometimes their legal status. Learn the warning signs, the five-minute checks that expose most fakes and what to do if something feels wrong.",
    category: "Working Abroad",
    tags: ["Fraud Prevention", "Job Search", "Safety"],
    publishedAt: "2026-06-02",
    image: "/assets/hero/partnership.webp",
    likes: 156,
    content: `The demand for jobs in Europe is huge, and fraudsters know it. Fake recruiters advertise attractive jobs, collect "processing fees" and disappear — sometimes after sending documents that turn out to be forged. Some even pretend to represent well-known agencies or employers. The good news: most scams follow the same patterns, and a few simple checks expose them.

## Ten warning signs

1. **A "guaranteed" visa or work permit.** No one can guarantee a decision by a consulate or a voivodeship office.
2. **Pressure to pay quickly.** "Only two places left — pay today" is a sales tactic, not a recruitment process.
3. **Payment to a personal account**, a money-transfer service or in cryptocurrency.
4. **No written contract**, or a vague one with no employer name, address or salary.
5. **Contact only through messaging apps or free email addresses**, from personal numbers, with no office you can visit.
6. **A salary far above the market rate** for the job.
7. **A job offer without an interview** or any questions about your skills.
8. **Advice to travel on a tourist visa** and "sort out the papers later" — which would mean working illegally.
9. **Someone posing as a visa officer.** Genuine consular officers meet applicants only at official embassy or consulate premises, and never ask for payments.
10. **Documents you never applied for**, such as a work permit that arrives before you have provided any details.

## Five-minute checks

- **Check the company register.** Polish companies are listed in the National Court Register (KRS), which you can search online for free. Look for the company name, registration number and address.
- **Check the employment agency.** Employment agencies operating in Poland must be entered in the national register of employment agencies (KRAZ).
- **Verify contact details independently.** Find the company's official website and phone number yourself — don't rely on the details in the message you received.
- **Ask for the case details.** A genuine employer can tell you which office is processing your permit and give you the case reference.
- **Use official channels for visas.** Visa appointments are booked through the official consular system or authorised visa centres. Never pay a third party for a "guaranteed appointment".

## If you think you have been targeted

- **Stop all payments** and do not send any more documents.
- **Keep the evidence** — messages, receipts, account numbers and documents.
- **Contact your bank** immediately; it may be able to stop or recall a transfer.
- **Report it to the police** in your country, and to the Polish police if the fraud involves Poland.
- **Report fake job adverts** to the website or platform where you saw them.

If you are already working in Poland and your employer is not respecting your contract, the National Labour Inspectorate (Państwowa Inspekcja Pracy) can help.

## How we protect our clients

EU Prime Serwis is a registered Polish company (KRS: 0001133506). All payments are made directly to the company — never to individual employees — and we issue a receipt for every payment. No one, including our staff, can influence visa processing times or decisions: those are made only by authorised officials. If someone contacts you claiming to represent us and anything feels wrong, check with us through the official channels on our [Contact page](/contact) before you pay or share documents. Read our full [Anti-Fraud Policy](/anti-fraud).`
  },
  {
    slug: "first-30-days-in-poland-checklist",
    title: "Your First 30 Days in Poland: A Practical Checklist for Newcomers",
    excerpt:
      "Arriving in Poland is the start, not the finish. This week-by-week checklist covers address registration, PESEL, banking, healthcare and the other steps that make your first month smooth.",
    category: "Living in Poland",
    tags: ["Poland", "Relocation", "Checklist"],
    publishedAt: "2026-05-19",
    image: "/assets/banner/lithuaniapage-banner.jpg",
    likes: 124,
    content: `You have your visa, your contract and your plane ticket — congratulations! The first weeks in a new country can feel overwhelming, but most of what you need to do follows a predictable order. Use this checklist to settle in with confidence.

## Before you fly

- Make **digital copies** of your passport, visa, contract, diplomas and certificates, and store them securely online.
- Carry your **original documents** in your hand luggage.
- Confirm your **first accommodation** and how you will get there from the airport.
- Have some **Polish złoty** for the first few days — and let your bank know you are travelling.

## Week 1: arrive and start work

- **Check address registration (zameldowanie) immediately.** Deadlines vary by nationality, family status and length of stay. Check the [municipal registration instructions](https://www.gov.pl/web/gov/zamelduj-sie-na-pobyt-staly-dla-cudzoziemcow-en) before arrival and prepare identity, stay and housing documents.
- **Get a Polish SIM card.** Prepaid cards must be registered with an ID document, which shop staff can do for you.
- **Sign your employment contract** if you have not done so already — it must be in writing before you start work.
- **Complete your onboarding:** the occupational medical examination and health and safety training.
- **Check your ZUS registration.** Ask payroll to confirm your health insurance registration and effective date.

## Week 2: make it official

- **Get your PESEL number.** It is usually assigned when you register your address, and you will need it for banking, healthcare and online public services.
- **Open a bank account.** Many Polish banks offer accounts for foreigners; bring your passport and, if you have them, your PESEL number and residence documents.
- **Set up a trusted profile (Profil Zaufany).** It lets you sign documents and handle official matters online — including residence applications in the MOS system.

## Week 3: everyday life

- **Choose a family doctor.** Register with a primary care clinic (POZ) near your home by submitting a simple declaration.
- **Save the emergency number:** 112.
- **Sort out transport.** City cards and mobile ticket apps make public transport cheap and easy in all major cities.
- **Understand your payslip.** Your gross salary is reduced by social security and health contributions and an income tax advance, which your employer pays on your behalf.

## Week 4: plan ahead

- **Note your visa expiry date** and work backwards: your [temporary residence card application](/blog/temporary-residence-card-poland-guide) must be filed while your stay is legal.
- **Keep a document folder** — contracts, payslips, your rental agreement and ZUS confirmations are all needed later.
- **Start learning Polish.** Even basic phrases help at work, at the doctor's and with your neighbours.
- **Know your tax deadline.** The annual tax return (PIT) for the previous year is due by 30 April.

## A few final tips

- Get your **rental agreement in writing** — you will need it for both your address registration and your residence application.
- Check [Polish tax residence](https://podatki.gov.pl/en/tax-residence). Poland considers both the centre of your personal or economic interests and whether you spend more than 183 days in Poland during the tax year. Either can establish residence under domestic rules. A tax treaty may resolve dual residence.
- Join local **expat and community groups** — they are a great source of practical advice.

## Settling in with EU Prime Serwis

We support our clients beyond the visa: accommodation support, document translation, health insurance, tax advisory and residence applications are all part of [Our Serwis](/our-serwis). [Contact us](/contact) if you need a hand during your first weeks.`
  }
];

// Rotate the six sections in the main feed when publication dates tie.
const sections = [permits, residence, abroad, business, documents, living];
const rows = Math.max(...sections.map(section => section.length));
export const BLOGS: BlogPost[] = [
  ...Array.from({length:rows},(_,row)=>sections.flatMap(section=>section.slice(row,row+1))).flat(),
  ...featuredGuides
];
