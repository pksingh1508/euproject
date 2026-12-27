import { CONTACT_EMAIL } from "@/constants/site";
import { Panorama } from "@/components/journal/PageElements";
import { CopyEmail } from "@/components/journal/CopyEmail";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Contact | EU Prime Serwis",
  description: "Email EU Prime Serwis.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  const mail = "mailto:" + CONTACT_EMAIL;
  return (
    <div className="inside">
      <Panorama
        image="warsaw"
        title="Talk to our team"
        description="Contact our Warsaw team about working in Europe, recruiting abroad or starting a business in Poland."
        primary={[mail, "Write an email"]}
        secondary={["/our-serwis", "Our services"]}
      />
      <section className="mailroom">
        <div>
          <h2>What to include</h2>
          <p>
            Tell us where you’re based, which country you’re interested in and
            what you need help with. Please leave out passport numbers and other
            sensitive details.
          </p>
        </div>
        <div>
          <a href={mail}>
            <Mail />
            {CONTACT_EMAIL}
          </a>
          <CopyEmail />
        </div>
      </section>
    </div>
  );
}
