// Read by the article server component. Keep references out of the search index.

const references = {
  visa: {
    name: "MOS • Entering Poland for work",
    description:
      "Follow the visa pathway for employment lasting more than three months when a national visa is required.",
    url: "https://mos.cudzoziemcy.gov.pl/en/options/intentional-arrival/lack-of-title-presidential/visa-necessary/work/over-3-months-to-12-months/",
  },
  single: {
    name: "MOS • Single residence and work permit",
    description:
      "Compare the purpose of your stay with the eligibility conditions and the evidence required from your employer.",
    url: "https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/",
  },
  travel: {
    name: "Your Europe • Travel documents",
    description:
      "Check passport and entry requirements for non-EU travellers, including the documents that may be requested at the border.",
    url: "https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-nationals/index_en.htm",
  },
  change: {
    name: "MOS • Amending a permit",
    description:
      "Check which changes to employment conditions can be dealt with by amendment and which changes are exempt.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/permit-amendment/",
  },
  loss: {
    name: "Office for Foreigners • Changing employment (PDF)",
    description:
      "Follow the sequence for notifying job loss and applying to change an existing single permit.",
    url: "https://www.mos.cudzoziemcy.gov.pl/media/x13pewac/8_amending-single-permit_eng-20.pdf#page=1",
  },
  permit: {
    name: "Mazowieckie province • Work permits (Polish)",
    description:
      "Identify the employer’s filing route under the Polish rules introduced in June 2025.",
    url: "https://www.gov.pl/web/uw-mazowiecki/zezwolenia-na-prace-cudzoziemcow2",
  },
  jobs: {
    name: "EURES • Recruitment fraud",
    description:
      "Check the sender, payment requests and suspicious links before passing personal information to a recruiter.",
    url: "https://eures.europa.eu/how-spot-and-avoid-fake-jobs-abroad-2026-12-18_en",
  },
  agency: {
    name: "Kraków labour office • Recruitment agencies (Polish)",
    description:
      "Use the agency register link and review the warning signs before dealing with an intermediary.",
    url: "https://psz.praca.gov.pl/web/gupkrakow/-/informacja-o-bezpiecznym-szukaniu-pracy-za-pomoca-agencji-zatrudnienia",
  },
  check: {
    name: "Ministry of Justice • KRS portal",
    description:
      "Find a registered company and check its current representation rules against the proposed signatories.",
    url: "https://prs.ms.gov.pl/krs",
  },
  season: {
    name: "MOS • Seasonal employment",
    description:
      "Check the narrower residence route for people already in Poland in connection with seasonal work.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/permit-seasonal/",
  },
  inspect: {
    name: "National Labour Inspectorate • Hiring an employee",
    description:
      "Compare the written terms and preliminary obligations for a Polish employment contract with the arrangements offered.",
    url: "https://www.pip.gov.pl/en/for-employers/how-to-hire-a-worker",
  },
  workhr: {
    name: "European Commission • Working time",
    description:
      "Review EU minimum rest and night work protections, including where sector rules or national arrangements matter.",
    url: "https://employment-social-affairs.ec.europa.eu/policies-and-activities/rights-work/labour-law/working-conditions/working-time-directive_en",
  },
  student: {
    name: "Wielkopolska province • Studies",
    description:
      "Compare student residence evidence with the current instructions of the province handling your case.",
    url: "https://migrant.poznan.uw.gov.pl/en/wskazowki/studies-what-should-i-know",
  },
  study: {
    name: "Office for Foreigners • Graduate route",
    description:
      "Check the application window, duration and separate rules for access to employment after graduation.",
    url: "https://www.gov.pl/web/udsc-en/permit-for-temporary-residence--graduate",
  },
  posting: {
    name: "European Commission • Social security coordination",
    description:
      "Identify the rules for temporary assignments and work in several states before asking the competent institution about coverage.",
    url: "https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/frequently-asked-questions/faq-social-security-which-rules-apply-me_en",
  },
  eutax: {
    name: "Your Europe • Double taxation",
    description:
      "Check which cross-border situations may need a tax treaty analysis and which authorities to approach.",
    url: "https://europa.eu/youreurope/citizens/work/taxes/double-taxation/index_en.htm",
  },
  mos: {
    name: "Office for Foreigners • MOS questions and answers",
    description:
      "Check the practical instructions for preparing attachments, signing an application and confirming electronic submission.",
    url: "https://www.gov.pl/web/udsc-en/mos-QA",
  },
  driver: {
    name: "Your Europe • Road transport workers",
    description:
      "Compare working time, driving limits and rest requirements for journeys that fall within the EU rules.",
    url: "https://europa.eu/youreurope/business/hiring-managing-staff/transport-sector-workers/road-transportation-workers/index_en.htm",
  },
  family: {
    name: "MOS • Family residence questions",
    description:
      "Find the guidance for your relationship and the residence status of the person you are joining.",
    url: "https://mos.cudzoziemcy.gov.pl/en/question-and-answer-database/other-temporary-residence-permits/family/",
  },
  stay: {
    name: "MOS • Residence card holders",
    description:
      "Check the travel rights attached to a valid card and when you also need a travel document.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/options/intentional-arrival/charter-or-other-rp/card-holding/",
  },
  card: {
    name: "Wielkopolska province • Residence cards",
    description:
      "Review the office’s instructions for issuing, collecting and replacing a physical card. Local appointment arrangements can vary.",
    url: "https://migrant.poznan.uw.gov.pl/en/wskazowki/what-should-i-know-residence-card",
  },
  returnPL: {
    name: "Wielkopolska province • Official glossary",
    description:
      "Look up the entry for a passport stamp and its limits for travel while a residence case is pending.",
    url: "https://migrant.poznan.uw.gov.pl/en/slownik-pojec/s",
  },
  launch: {
    name: "MOS • Electronic filing rules",
    description:
      "Identify the applications covered by the April 2026 change and the exceptions that still use paper.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/articles/information-on-the-launch-of-the-mos-system/",
  },
  send: {
    name: "Biznes.gov.pl • Trusted profile",
    description:
      "Distinguish proving your identity online from applying a trusted signature to a document.",
    url: "https://biznes.gov.pl/en/portal/004724",
  },
  notices: {
    name: "MOS • Administrative procedure",
    description:
      "Review common procedural mistakes that can affect delivery of correspondence and responses to an official request.",
    url: "https://mos.cudzoziemcy.gov.pl/en/most-common-mistakes/administrative-procedure/",
  },
  long: {
    name: "MOS • EU long-term residence",
    description:
      "Compare qualifying periods, continuity, income, insurance and language evidence before working out a potential filing date.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-for-residence-of-a-long-term-eu-resident/requirements/",
  },
  rent: {
    name: "Polish legislation • Tenant protection (Polish)",
    description:
      "Consult the consolidated text for residential tenancy and deposit provisions, checking later amendments and your lease type.",
    url: "https://eli.gov.pl/api/acts/DU/2023/725/text.html",
  },
  nfz: {
    name: "National Health Fund • Primary care (Polish)",
    description:
      "Check how to choose a primary care provider and what the declaration of choice covers.",
    url: "https://www.nfz.gov.pl/dla-pacjenta/informacje-o-swiadczeniach/podstawowa-opieka-zdrowotna/",
  },
  pay: {
    name: "Labour Inspectorate • Pay calculations (Polish)",
    description:
      "Read how employees can ask to see the records used to calculate remuneration.",
    url: "https://www.pip.gov.pl/dla-pracodawcow/pytania-i-odpowiedzi/czy-mam-mozliwosc-sprawdzenia-w-jaki-sposob-pracodawca-naliczyl-moje-wynagrodzenie",
  },
  child: {
    name: "MOS • Children born in Poland",
    description:
      "Check how the parent’s status at birth affects the available temporary residence route for a minor.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/other-circumstances/permits-decision-related/permit-male-born-in-pl/",
  },
  birth: {
    name: "Gov.pl • Civil status records (Polish)",
    description:
      "Compare the different forms of official extracts and the information reproduced in each.",
    url: "https://www.gov.pl/web/gov/odpis-aktu-stanu-cywilnego-informacje-ogolne",
  },
  appeal: {
    name: "Office for Foreigners • Appeal procedure (PDF)",
    description:
      "Trace where an appeal goes and check the deadline against the instructions in your own decision.",
    url: "https://www.gov.pl/attachment/12e66f02-e65e-49e7-b9e7-98818ac16a0b#page=1",
  },
  biz: {
    name: "MOS • Business activity",
    description:
      "Review the residence conditions for entrepreneurs separately from the formalities for registering a business.",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/activity-business/",
  },
  startup: {
    name: "European e-Justice • Polish business registers",
    description:
      "Identify which register covers a business form and what information can be obtained from an extract.",
    url: "https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-eu-countries/pl_en",
  },
  euwork: {
    name: "Europass • Work in Europe",
    description:
      "Explore country-specific employment resources and tools for presenting skills across borders.",
    url: "https://europass.europa.eu/en/work-europe",
  },
  cv: {
    name: "Europass • CV builder",
    description:
      "Select relevant experience from a profile and create a vacancy-specific CV in the language requested.",
    url: "https://europass.europa.eu/en/create-europass-cv",
  },
  eures: {
    name: "EURES • Living and working in Poland",
    description:
      "Compare local employment practices, housing and everyday costs with the promises in a relocation offer.",
    url: "https://eures.europa.eu/living-and-working/living-and-working-conditions-europe/living-and-working-conditions-poland_en",
  },
  languagePL: {
    name: "Gov.pl • Polish language materials",
    description:
      "Find learning resources for practising everyday Polish with learners at different levels.",
    url: "https://www.gov.pl/web/udsc/materialy-dydaktyczne-do-nauki-jezyka-polskiego3",
  },
  letter: {
    name: "Europass • Cover letters",
    description:
      "Use the letter editor to organise your motivation, evidence and request for an interview.",
    url: "https://europass.europa.eu/en/create-europass-cover-letter",
  },
  fx: {
    name: "National Bank of Poland • Exchange rates",
    description:
      "Use a dated reference rate for comparisons and get a separate quote for the actual transfer.",
    url: "https://nbp.pl/statystyka-i-sprawozdawczosc/kursy/tabela-a/",
  },
  contract: {
    name: "Your Europe • Employment terms",
    description:
      "Review the written information employees should receive under EU rules and check national provisions for the specific contract.",
    url: "https://europa.eu/youreurope/business/hiring-managing-staff/general-employment-terms-conditions/employment-terms/indexamp_en.htm",
  },
  interview: {
    name: "EURES • Video interviews",
    description:
      "Review equipment, setting and communication tips before meeting a hiring team online.",
    url: "https://eures.europa.eu/do-you-have-virtual-job-interview-heres-how-ace-it-2024-04-26_en",
  },
  reg: {
    name: "European Commission • Professional qualifications",
    description:
      "Find out whether the occupation is regulated in the destination and which authority handles recognition.",
    url: "https://employment-social-affairs.ec.europa.eu/policies-and-activities/skills-and-qualifications/recognition-professional-qualifications/getting-recognition-professional-qualifications_en",
  },
  nawa: {
    name: "NAWA • Kwalifikator",
    description:
      "Look up the level of a foreign qualification and its general academic treatment in Poland.",
    url: "https://nawa.gov.pl/en/recognition/system-kwalifikator",
  },
  data: {
    name: "European Commission • Data protection principles",
    description:
      "Review purpose limitation, data minimisation, accuracy, retention and safeguards for personal records.",
    url: "https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en",
  },
  benefits: {
    name: "Your Europe • Unemployment abroad",
    description:
      "Check which country deals with a claim and when employment records from another country may matter.",
    url: "https://europa.eu/youreurope/citizens/work/social-security-and-benefits/cannot-find-work-abroad/index_en.htm",
  },
  sim: {
    name: "Your Europe • Mobile roaming",
    description:
      "Review the scope of roaming protections and fair use limits when travelling within the EU.",
    url: "https://europa.eu/youreurope/citizens/consumers/internet-telecoms/mobile-roaming-costs/index_en.htm",
  },
  rights: {
    name: "Your Europe • Basic bank accounts",
    description:
      "Check who can apply for a basic payment account and what to do if an application is refused.",
    url: "https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/bank-accounts-eu/",
  },
  prep: {
    name: "Biznes.gov.pl • Starting a business (Polish)",
    description:
      "Work through the registration decisions including eligibility, address, activity and accounting arrangements.",
    url: "https://biznes.gov.pl/pl/portal/00120",
  },
  math: {
    name: "US Small Business Administration • Break-even analysis",
    description:
      "Check the fixed cost and contribution formula used in the examples. The calculation is independent of local tax rules.",
    url: "https://legacy.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point",
  },
  vatnum: {
    name: "European Commission • VIES",
    description:
      "Validate an EU VAT number for cross-border trade and retain the date and result with the customer record.",
    url: "https://ec.europa.eu/taxation_customs/vies/",
  },
  debt: {
    name: "Your Europe • Overdue business payments",
    description:
      "Check the conditions for interest and recovery costs on qualifying commercial transactions.",
    url: "https://europa.eu/youreurope/business/finance-and-tax/making-receiving-payments/late-payment/",
  },
  vatbill: {
    name: "European Commission • VAT invoicing",
    description:
      "Check which invoice details apply under EU rules and follow the national procedure for issuing the document.",
    url: "https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en",
  },
  ksef: {
    name: "Ministry of Finance • KSeF",
    description:
      "Check the national e-invoicing timetable, exceptions and access instructions for your business.",
    url: "https://ksef.podatki.gov.pl/",
  },
  vat: {
    name: "Your Europe • Cross-border VAT",
    description:
      "Follow the separate branches for goods, services, business customers and private buyers before agreeing the tax treatment.",
    url: "https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm",
  },
  rightsEU: {
    name: "Your Europe • Returns and withdrawal",
    description:
      "Distinguish distance purchase cancellation rights and exceptions from remedies for faulty goods.",
    url: "https://europa.eu/youreurope/citizens/consumers/shopping/returns/",
  },
  consumer: {
    name: "Your Europe • Consumer contracts",
    description:
      "Review the information a trader must give customers and the rules on fair contract terms.",
    url: "https://europa.eu/youreurope/business/selling-in-eu/consumer-contracts-guarantees/consumer-contracts/index_en.htm",
  },
  apost: {
    name: "Hague Conference • Apostille section",
    description:
      "Use the status table and designated authorities list to check the countries involved and locate the issuing authority.",
    url: "https://www.hcch.net/Apostille",
  },
  doc: {
    name: "Your Europe • Public documents",
    description:
      "Check the covered EU records, translation arrangements and limits of the exemption from authentication.",
    url: "https://europa.eu/youreurope/citizens/family/couple/getting-public-documents-accepted/",
  },
  translator: {
    name: "Ministry of Justice • Sworn translators (Polish)",
    description:
      "Search the official register by language and verify the spelling of a translator’s name before commissioning work.",
    url: "https://www.gov.pl/web/sprawiedliwosc/tlumacze-przysiegli/",
  },
  krk: {
    name: "National Criminal Register • Certificate requests",
    description:
      "Compare the Polish application channels and the form in which each result is supplied.",
    url: "https://www.gov.pl/web/krk-en/jak-moge-uzyskac-zaswiadczenie-z-krajowego-rejestru-karnego-zaswiadczenie-o-niekaralnosci",
  },
  photo: {
    name: "Mazowieckie province • Passport photos (Polish)",
    description:
      "Compare the official Polish passport photograph guidance with the requirements for the specific service you need.",
    url: "https://www.gov.pl/web/uw-mazowiecki/fotografia-paszportowa",
  },
  inflation: {
    name: "Statistics Poland • Household budgets",
    description:
      "Use the national survey to compare broad spending categories. A countrywide average cannot predict your individual bills.",
    url: "https://stat.gov.pl/en/topics/living-conditions/living-conditions/the-situation-of-households-in-2025-on-the-basis-of-results-of-the-household-budget-survey%2C12%2C25.html",
  },
  pesel: {
    name: "Gov.pl • PESEL for foreigners",
    description:
      "Choose the address registration or separate application route and check the evidence for the municipality.",
    url: "https://www.gov.pl/web/gov/uzyskaj-numer-pesel--usluga-dla-cudzoziemcow-en",
  },
  tram: {
    name: "City of Warsaw • Short-term tickets (Polish)",
    description:
      "Read the validity and zone conditions for Warsaw products. Other cities set their own fares.",
    url: "https://warszawa19115.pl/-/bilety-kr%C3%B3tkookresowe-w-komunikacji-miejskiej",
  },
  cyber: {
    name: "Szczecin police • Rental scams (Polish)",
    description:
      "Review the warning signs in local reports of fraudulent listings and advance payment demands.",
    url: "https://www.szczecin.policja.gov.pl/szm/dzialania-policji/aktualnosci/90479%2CUwaga-na-oszustow-oferujacych-mieszkania-na-wynajem-Apelujemy-o-ostroznosc.html",
  },
  food: {
    name: "Your Europe • Price displays",
    description:
      "Check how selling prices, unit prices and discounts should be presented to consumers.",
    url: "https://europa.eu/youreurope/citizens/consumers/unfair-treatment/unfair-pricing/",
  },
  trade: {
    name: "Labour Inspectorate • Sunday trading (Polish)",
    description:
      "Check the restrictions and exceptions for Sundays and public holidays before planning a shopping trip.",
    url: "https://krakow.pip.gov.pl/aktualnosci/zasady-handlu-w-niedziele-i-swieta-vademecum-prawa-pracy",
  },
  locker: {
    name: "CERT Polska • Parcel scams (Polish)",
    description:
      "Compare delivery messages with the warning signs in the national incident response team’s examples.",
    url: "https://moje.cert.pl/komunikaty/2026/211/uwazaj-na-falszywe-wiadomosci-o-przesylkach/",
  },
  school2: {
    name: "Ministry of Education • Pupils arriving from abroad (Polish)",
    description:
      "Check how Polish schools place pupils from other systems and what support is available for learning Polish.",
    url: "https://www.gov.pl/web/edukacja/informacja-o-ksztalceniu-w-polskim-systemie-oswiaty-osob-przybywajacych-z-zagranicy",
  },
  cold: {
    name: "Warsaw police • Icy roads (Polish)",
    description:
      "Read local guidance on visibility, slippery surfaces and allowing more time for travel.",
    url: "https://ksp.policja.gov.pl/wrd/aktualnosci/154772%2CGololedz-na-drogach-Apelujemy-o-ostroznosc.html",
  },
};

const readingLists: Record<string, (keyof typeof references)[]> = {
  "how-to-get-a-work-permit-in-poland": ["permit", "visa", "single"],
  "temporary-residence-card-poland-guide": ["single", "launch", "card"],
  "choosing-your-first-work-destination-in-europe": ["euwork", "contract", "eures"],
  "eu-blue-card-vs-national-work-permit": ["single", "permit"],
  "registering-a-company-in-poland": ["prep", "startup", "biz"],
  "hiring-foreign-workers-in-poland": ["permit", "inspect", "agency"],
  "apostille-legalization-sworn-translation-poland": ["apost", "doc", "translator"],
  "bringing-your-family-to-poland": ["family", "birth", "doc"],
  "how-to-spot-a-fake-job-offer-abroad": ["jobs", "agency", "check"],
  "first-30-days-in-poland-checklist": ["pesel", "nfz", "tram"],
  "poland-work-visa-vs-permit": ["visa", "single", "travel"],
  "poland-change-employer-single-permit": ["change", "loss"],
  "visa-sponsorship-job-ad-poland": ["permit", "jobs", "agency"],
  "poland-work-permit-authenticity": ["permit", "check", "jobs"],
  "poland-seasonal-work-offer": ["season", "inspect"],
  "poland-second-job-permit": ["change", "single", "workhr"],
  "poland-student-work-status": ["student", "study"],
  "after-graduation-poland-job": ["study", "single"],
  "work-permit-poland-delay": ["permit", "visa"],
  "remote-work-poland-foreign-employer": ["posting", "eutax", "permit"],
  "poland-agency-direct-contract": ["agency", "change", "inspect"],
  "poland-promotion-permit-conditions": ["change", "permit"],
  "poland-work-permit-expiry-calendar": ["single", "mos", "visa"],
  "poland-job-loss-permit": ["loss", "change"],
  "work-permit-cost-breakdown-poland": ["permit", "agency", "jobs"],
  "poland-van-driver-job": ["driver", "permit"],
  "posted-worker-poland-assignment": ["posting", "permit", "eutax"],
  "poland-trial-shift": ["inspect", "permit"],
  "poland-couple-work-rights": ["family", "single"],
  "poland-work-authorisation-first-day": ["inspect", "single", "permit"],
  "residence-card-vs-decision-poland": ["stay", "card", "change"],
  "travel-pending-residence-poland": ["returnPL", "travel", "stay"],
  "mos-residence-application-receipt": ["launch", "mos", "send"],
  "poland-residence-fingerprint-visit": ["mos", "launch", "notices"],
  "poland-residence-missing-documents": ["notices", "mos"],
  "change-address-residence-poland": ["notices", "card"],
  "residence-proof-of-housing-poland": ["long", "rent"],
  "poland-health-insurance-residence-proof": ["long", "nfz"],
  "residence-income-proof-poland": ["long", "pay"],
  "poland-long-term-eu-resident-absences": ["long", "travel"],
  "permanent-vs-long-term-eu-poland": ["long", "card", "family"],
  "student-residence-course-change-poland": ["student", "notices"],
  "residence-newborn-poland": ["child", "birth", "family"],
  "residence-card-lost-poland": ["card", "travel"],
  "new-passport-residence-case-poland": ["mos", "notices", "travel"],
  "poland-residence-rejection-letter": ["appeal", "notices"],
  "poland-residence-status-enquiry": ["notices", "mos"],
  "poland-residence-self-employed": ["biz", "startup"],
  "residence-card-collection-poland": ["card", "stay"],
  "poland-residence-representative": ["notices", "mos", "appeal"],
  "find-jobs-europe-from-abroad": ["euwork", "jobs", "cv"],
  "english-speaking-jobs-poland": ["eures", "euwork", "languagePL"],
  "europass-cv-first-page": ["cv", "euwork"],
  "cover-letter-relocation-example": ["letter", "cv"],
  "compare-salaries-europe-rent": ["fx", "eutax", "eures"],
  "germany-or-poland-job-offer": ["contract", "eures", "posting"],
  "warehouse-job-interview-europe": ["interview", "contract"],
  "overseas-video-interview": ["interview", "jobs"],
  "job-abroad-no-experience": ["cv", "euwork", "reg"],
  "negotiate-relocation-package": ["contract", "eures"],
  "night-shift-job-abroad": ["workhr", "contract"],
  "employee-housing-europe": ["eures", "contract"],
  "recognition-qualifications-eu": ["reg", "nawa"],
  "job-abroad-employment-gap": ["cv", "interview"],
  "references-overseas-employers": ["data", "cv"],
  "working-abroad-first-payday": ["pay", "contract", "fx"],
  "job-abroad-offer-withdrawn": ["jobs", "contract", "benefits"],
  "eures-job-search-europe": ["euwork", "jobs", "eures"],
  "move-abroad-alone-first-week": ["eures", "sim", "rights"],
  "return-home-after-working-abroad": ["benefits", "posting", "eutax"],
  "poland-sole-trader-or-limited-company": ["startup", "prep", "biz"],
  "poland-business-startup-costs": ["prep", "math"],
  "check-polish-company-krs-ceidg": ["check", "startup", "vatnum"],
  "first-b2b-contract-poland": ["debt", "vatbill"],
  "how-to-price-freelance-work-poland": ["math", "prep"],
  "first-invoice-polish-client": ["vatbill", "ksef"],
  "late-invoice-payment-email": ["debt", "vatbill"],
  "poland-company-bank-account-meeting": ["check", "prep", "fx"],
  "poland-vat-net-gross-quote": ["vat", "vatbill"],
  "poland-hire-first-employee-budget": ["inspect", "contract", "workhr"],
  "business-partner-agreement-poland": ["check", "startup"],
  "poland-online-shop-returns-budget": ["rightsEU", "consumer"],
  "poland-business-address-virtual-office": ["prep", "notices", "data"],
  "small-business-break-even-poland": ["math", "prep"],
  "poland-accountant-questions": ["ksef", "prep", "data"],
  "cross-border-client-europe": ["vat", "vatnum", "eutax"],
  "poland-commercial-lease-checklist": ["check", "prep"],
  "poland-start-business-while-employed": ["prep", "biz", "contract"],
  "poland-freelance-scope-creep": ["debt", "vatbill"],
  "poland-first-year-business-calendar": ["prep", "ksef", "vatbill"],
  "apostille-which-country-issues-it": ["apost", "doc"],
  "sworn-translator-poland-quote": ["translator", "doc"],
  "poland-document-translation-order": ["apost", "translator", "doc"],
  "passport-name-mismatch-poland": ["birth", "translator"],
  "polish-birth-certificate-short-full": ["birth", "doc"],
  "poland-marriage-certificate-eu": ["doc", "birth"],
  "police-clearance-abroad-poland": ["krk", "apost"],
  "poland-diploma-recognition-file": ["nawa", "reg"],
  "certified-copy-vs-original-poland": ["doc", "mos"],
  "scan-documents-phone-application": ["mos", "data"],
  "pdf-upload-rejected-poland": ["mos", "send", "data"],
  "passport-photos-poland": ["photo", "mos"],
  "poland-document-expiry-planner": ["krk", "apost", "mos"],
  "polish-document-vocabulary": ["notices", "appeal"],
  "polish-document-cover-letter": ["notices", "mos"],
  "foreign-document-courier": ["apost", "data"],
  "poland-power-of-attorney-abroad": ["apost", "notices", "send"],
  "poland-trusted-profile-first-login": ["send", "mos"],
  "documents-translation-error": ["translator", "birth"],
  "secure-document-folder-relocation": ["data", "send"],
  "cost-of-living-poland-monthly-budget": ["inflation", "eures", "fx"],
  "pesel-number-poland-foreigners": ["pesel", "send"],
  "rent-flat-poland-czynsz-media": ["rent", "eures"],
  "warsaw-vs-krakow-vs-wroclaw": ["eures", "inflation", "tram"],
  "poland-rental-deposit-handover": ["rent", "cyber"],
  "poland-bank-account-foreigners": ["rights", "fx", "data"],
  "poland-payslip-brutto-netto": ["pay", "inspect"],
  "poland-public-transport-ticket": ["tram", "eures"],
  "poland-monthly-pass-vs-tickets": ["tram", "eures"],
  "poland-grocery-budget-one-person": ["food", "inflation", "trade"],
  "poland-nfz-family-doctor": ["nfz", "pesel"],
  "poland-apartment-winter-heating": ["rent", "inflation"],
  "polish-language-first-week": ["languagePL", "eures"],
  "poland-parcel-locker-first-delivery": ["locker", "rightsEU", "data"],
  "poland-grocery-shopping-sunday": ["trade", "eures"],
  "poland-flatmates-shared-costs": ["rent", "eures"],
  "poland-moving-with-children-school": ["school2", "languagePL"],
  "poland-local-sim-mobile-plan": ["sim", "consumer"],
  "poland-flat-viewing-scam": ["cyber", "rent"],
  "poland-first-winter-commute": ["cold", "tram"],
};

export function guideSources(slug: string) {
  return readingLists[slug]?.map((key) => references[key]) ?? [];
}
