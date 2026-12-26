import { CONTACT_EMAIL } from "@/constants/site";
export const metadata = {
  title: "Contact | EU Prime Serwis",
  description: "Email EU Prime Serwis.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <h1 className="contact">
      <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
    </h1>
  );
}
