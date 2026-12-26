import { LegalList, LegalPage, LegalSection } from "./LegalLayout";
import React from "react";

interface Section {
  title: string;
  point1?: string;
  point2?: string;
  point3?: string;
  point4?: string;
  point5?: string;
}

interface PrivacyPolicyData {
  "term&Conditions": {
    mainHeading: string;
    [key: string]: Section | string;
  };
}

const privacyPolicyData: PrivacyPolicyData = {
  "term&Conditions": {
    mainHeading: "EU Prime Serwis – Terms, Conditions & Policies",
    heading1: {
      title: "Organisation Affiliation & Disclaimer",
      point1:
        "EU Prime Serwis charges a service fee and provides general information on immigration and job markets through its private publishing website www.euprimeserwis.pl.",
      point2:
        "We are not affiliated with any government, embassy, or consulate.",
      point3: "We are not a law firm and do not offer legal representation.",
      point4:
        "Information on our site is for guidance only and should not be considered legal advice.",
      point5:
        "By purchasing any service, you agree to be bound by our Terms of Use.",
    },
    heading2: {
      title: "Certifications & Legitimacy",
      point1:
        "EU Prime Serwis has undergone verification checks to prove legitimacy.",
      point2:
        "The company is registered in Poland and supported by legal professionals who ensure all services and documentation are compliant with regulations.",
    },
    heading3: {
      title: "Intellectual Property Rights",
      point1:
        "The website content, including design, text, graphics, logos, and data, belongs to EU Prime Serwis unless otherwise stated.",
      point2: "It is protected under Polish and international copyright law.",
      point3:
        "Unauthorised use, copying, or distribution is strictly prohibited and may lead to legal enforcement.",
    },
    heading4: {
      title: "Limitation of Liability",
      point1:
        "EU Prime Serwis shall not be held liable for any direct, indirect, or consequential damages resulting from the use of our services or website.",
      point2:
        "This limitation applies even if we have been informed of possible damages.",
      point3:
        "Some jurisdictions may not allow full limitations, in which case local law applies.",
    },
    heading5: {
      title: "Legal Structure & Governing Law",
      point1:
        "By using our website or services, you agree to enter into a legally binding agreement with EU Prime Serwis.",
      point2:
        "In case of disputes, the prevailing party may recover legal fees.",
      point3:
        "All matters will be governed under the jurisdiction of the Warsaw Courts, Poland.",
    },
    heading6: {
      title: "Limitations for Personal Use",
      point1:
        "Services, content, and products are strictly for personal, non-commercial use.",
      point2:
        "You may not copy, modify, resell, or distribute our content without permission.",
    },
    heading7: {
      title: "Pricing Errors & Typographical Mistakes",
      point1:
        "While we aim for accuracy, errors in pricing or details may occur.",
      point2:
        "EU Prime Serwis reserves the right to refuse or cancel orders listed at incorrect prices.",
      point3: "Refunds will be processed if payment has already been made.",
    },
    heading8: {
      title: "Bulletin & Newsletter Policy",
      point1:
        "Clients may subscribe to receive newsletters, guides, and updates.",
      point2: "You may unsubscribe at any time.",
      point3: "We do not sell subscriber data.",
      point4:
        "External links in bulletins are for information only, and EU Prime Serwis is not responsible for third-party content.",
    },
    heading9: {
      title: "Refund Policy",
      point1:
        "Non-refundable services: evaluations, guidebooks, directories, job search tools.",
      point2:
        "Refunds are not provided if: Client withdraws after payment; Documents are false or incomplete; Medical/security checks are failed; Funds are insufficient; Client has prior immigration violations.",
      point3: "Refunds, if approved, may take up to 45 working days.",
      point4: "Refunds are issued only via company check.",
      point5: "Clients agree not to initiate chargebacks.",
    },
    heading10: {
      title: "Services & Products",
      point1:
        "Evaluations – profile assessments within 48 hours (non-refundable).",
      point2: "Immigration Guidance – consultancy and document support.",
      point3: "Guidebooks & Kits – informational resources for clients.",
      point4: "Directories – curated lists of employers and agencies.",
      point5: "Requisition Forms – official forms from government sources.",
    },
    heading11: {
      title: "Copyright & Distribution Rules",
      point1: "Digital products are copyright-protected.",
      point2:
        "Sharing, copying, or republishing without permission is prohibited.",
      point3: "Violations will result in legal action.",
    },
    heading12: {
      title: "Shipping Policy",
      point1: "Most products are delivered electronically via email.",
      point2:
        "Physical delivery (if applicable) is made to the address provided by the client.",
      point3: "We are not responsible for postal or courier delays.",
    },
    heading13: {
      title: "Warranty Disclaimer",
      point1: "Services are provided on an as-is basis.",
      point2: "We do not guarantee visa approvals, employment, or residency.",
      point3: "Final decisions rest with government authorities.",
    },
    heading14: {
      title: "Terms & Conditions Amendments",
      point1: "We may update or revise these terms without prior notice.",
      point2:
        "Continued use of services implies agreement with updated policies.",
    },
    heading15: {
      title: "Data Protection & Privacy",
      point1: "EU Prime Serwis follows strict privacy protocols.",
      point2:
        "Client information supplied for a service is used only for service delivery and is never sold to third parties.",
      point3: "We comply with GDPR and Polish data protection laws.",
    },
    heading16: {
      title: "GDPR Principles & Sensitive Data",
      point1: "Fairness, transparency, and lawfulness.",
      point2: "Limited use of data for specified purposes.",
      point3: "Accuracy and accountability.",
      point4:
        "Special protection for sensitive data (medical, biometric, criminal records).",
      point5:
        "Clients may request correction or deletion of their personal data.",
    },
    heading17: {
      title: "Advertising, cookies and privacy choices",
      point1:
        "We store your display theme and bookmarked articles locally in this browser. Clear site data to remove those preferences.",
      point2:
        "When advertising is enabled, Google AdSense and other advertising partners may read or set cookies, use web beacons and process IP addresses, device identifiers and browsing activity to deliver and measure ads, limit repetition and detect fraud.",
      point3:
        "With applicable consent, Google and its partners may personalise ads using visits to this and other websites. Non-personalised advertising may still use storage for measurement and fraud prevention.",
      point4:
        "Where a consent message is available, you can accept, decline or manage your choices and reopen Privacy choices in the footer to withdraw consent. You can also manage cookies in your browser.",
    },
    heading18: {
      title: "Data Subject Rights",
      point1: "Request access to your data.",
      point2: "Correct inaccuracies.",
      point3: "Request deletion right to be forgotten.",
      point4: "Object to certain processing.",
      point5: "File a complaint with supervisory authorities.",
    },
    heading19: {
      title: "CCPA Privacy Notice (California Residents)",
      point1: "You may request details about data collected.",
      point2: "You may request deletion of personal data.",
      point3: "We do not sell client data.",
      point4: "Requests may be made in writing or electronically.",
    },
    heading20: {
      title: "Trademark & Legal Protection",
      point1: "EU Prime Serwis, its name, and logo are protected trademarks.",
      point2: "Any misuse, imitation, or misrepresentation is prohibited.",
      point3:
        "We actively enforce our rights under Polish, EU, and international law.",
    },
  },
};

const byNumericSuffix =
  (prefix: string) =>
  ([a]: [string, unknown], [b]: [string, unknown]) =>
    parseInt(a.replace(prefix, "")) - parseInt(b.replace(prefix, ""));

const PrivacyPolicy: React.FC = () => {
  const sections = Object.entries(privacyPolicyData["term&Conditions"])
    .filter(
      ([key, value]) => key.startsWith("heading") && typeof value === "object",
    )
    .sort(byNumericSuffix("heading"))
    .map(([, value]) => value as Section);

  const pointsOf = (section: Section) =>
    Object.entries(section)
      .filter(([key, value]) => key.startsWith("point") && value)
      .sort(byNumericSuffix("point"))
      .map(([, value]) => value as string);

  return (
    <LegalPage
      title={privacyPolicyData["term&Conditions"].mainHeading}
      crumb="Privacy Policy"
    >
      {sections.map((section, index) => (
        <LegalSection
          key={section.title}
          number={index + 1}
          title={section.title}
        >
          <LegalList items={pointsOf(section)} />
          {section.title.startsWith("Advertising") && (
            <p id="advertising">
              <a
                className="link"
                href="https://policies.google.com/technologies/partner-sites"
              >
                How Google uses data on partner sites
              </a>{" "}
              ·{" "}
              <a className="link" href="https://myadcenter.google.com/">
                Manage or opt out of Google ad personalisation
              </a>{" "}
              ·{" "}
              <a className="link" href="https://www.youronlinechoices.com/">
                Other advertising providers
              </a>
            </p>
          )}
        </LegalSection>
      ))}
    </LegalPage>
  );
};

export default PrivacyPolicy;
