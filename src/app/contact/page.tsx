import { CONTACT_EMAIL } from "@/constants/site";

export default function ContactPage() {
  return (
    <div className="page-container flex min-h-[50svh] items-center justify-center py-16">
      <h1 className="text-center text-xl font-medium tracking-tight sm:text-3xl lg:text-4xl">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="break-all text-primary underline decoration-primary/30 underline-offset-8 hover:decoration-current"
        >
          {CONTACT_EMAIL}
        </a>
      </h1>
    </div>
  );
}
