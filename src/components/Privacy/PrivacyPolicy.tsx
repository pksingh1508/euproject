import { PageLink } from "@/components/journal/PageLink";
import { CONTACT_EMAIL } from "@/constants/site";
import { publisher, registration } from "@/lib/publishing";
import { LegalPage, LegalSection } from "./LegalLayout";

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy and cookies" crumb="Privacy Policy">
      <LegalSection number={1} title="Who runs this site">
        <p>
          {publisher}, Warsaw, Poland, publishes these articles and handles
          enquiries sent to us. Our registration details are {registration}.
        </p>
        <p>
          For privacy questions or requests, email{" "}
          <a className="link" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL}
          </a>
          . You can read the guides without creating an account or sending us
          documents.
        </p>
      </LegalSection>
      <LegalSection number={2} title="Browsing and saved guides">
        <p>
          To deliver pages, our hosting provider receives technical information
          including your IP address, requested URL, browser information and
          request time. Technical logs can help diagnose errors and protect the
          site against abuse.
        </p>
        <p>
          Your theme preference and saved article links use this browser’s local
          storage. Remove individual bookmarks in Saved articles or clear site
          data in your browser to remove all local preferences. Bookmarks do not
          sync through a publisher account.
        </p>
      </LegalSection>
      <LegalSection
        number={3}
        title="Advertising, cookies and privacy choices"
        id="advertising"
      >
        <p>
          This site loads Google’s AdSense script for site verification. Even if
          you see no ad, the request can send Google your IP address, browser
          information and referring page.
        </p>
        <p>
          When ads are served, Google and other advertising partners may set or
          read cookies, use web beacons and process device identifiers and
          browsing activity to deliver ads, measure performance, limit
          repetition and detect fraud. With applicable consent, ads may be
          personalised using visits to this and other sites. Non-personalised
          advertising can still use storage for measurement and fraud
          prevention.
        </p>
        <p>
          Where Google presents a consent message, you can review partners and
          purposes and change or withdraw consent using Privacy and cookie
          settings when shown at the bottom of the page. You can also control
          cookies in your browser. Changing ad personalisation in your Google
          account is separate from changing consent on this site.
        </p>
        <p>
          <a
            className="link"
            href="https://policies.google.com/technologies/partner-sites"
          >
            How Google uses data on partner sites
          </a>{" "}
          ·{" "}
          <a className="link" href="https://myadcenter.google.com/">
            Google ad preferences
          </a>{" "}
          ·{" "}
          <a className="link" href="https://www.youronlinechoices.com/">
            Other advertising providers
          </a>
        </p>
      </LegalSection>
      <LegalSection number={4} title="When you email us">
        <p>
          We receive your address, message and attachments through our email
          provider to respond to enquiries, investigate corrections or discuss
          services you request. Please leave passport scans, financial records,
          health information and other sensitive details out of general
          enquiries.
        </p>
        <p>
          We use information supplied for a service to deliver that service. We
          do not sell client data. See our{" "}
          <PageLink className="link" href="/terms">
            terms
          </PageLink>{" "}
          and{" "}
          <PageLink className="link" href="/refund">
            refund policy
          </PageLink>{" "}
          for service conditions.
        </p>
      </LegalSection>
      <LegalSection number={5} title="How we use and retain information">
        <p>
          Our interests in running a reliable site, preventing abuse and
          responding to correspondence guide routine processing. Where
          applicable we also process information to take requested steps before
          a contract, perform a contract, meet legal obligations or follow your
          consent choices.
        </p>
        <p>
          How long records are needed depends on the enquiry, any ongoing
          service, applicable record-keeping obligations and the resolution of
          disputes. Hosting, email and advertising providers may process
          information outside your country. See{" "}
          <a
            className="link"
            href="https://policies.google.com/privacy/frameworks"
          >
            Google’s information on international transfers
          </a>{" "}
          for its arrangements.
        </p>
      </LegalSection>
      <LegalSection number={6} title="Your rights">
        <p>
          Depending on the applicable law, you can request access, correction,
          deletion, restriction or a portable copy of your personal data, object
          to processing and withdraw consent. Withdrawing consent does not
          affect earlier lawful processing.
        </p>
        <p>
          Email{" "}
          <a className="link" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL}
          </a>{" "}
          with enough information to locate your correspondence. You can also
          contact your local supervisory authority or{" "}
          <a className="link" href="https://www.uodo.gov.pl/en/681/1404">
            lodge a complaint with Poland’s Personal Data Protection Office
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
