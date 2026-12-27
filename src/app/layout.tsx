import { RouteMotion } from "@/components/journal/PageMotion";
import { PageLink } from "@/components/journal/PageLink";
import type { Metadata } from "next";
import "./globals.css";
import "./interior.css";
import "./navigation.css";
import "./picker.css";
import "./theme.css";
import "./transitions.css";
import "./interactions.css";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { fontVariables } from "@/fonts";
import { ThemeProvider } from "next-themes";
import { client } from "@/lib/ads";
import {
  origin,
  library,
  services,
  sections,
  company,
  policies,
  registration,
} from "@/lib/publishing";
import {
  Header,
  Brand,
  ReadingList,
  FooterGroup,
} from "@/components/journal/Navigation";
import { PrivacyChoices } from "@/components/journal/Advertising";
import { CONTACT_EMAIL } from "@/constants/site";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "EU Prime Serwis | Working and living in Europe",
  description:
    "Read practical guides and immigration news on work permits, residence, hiring and building a life in Poland and across Europe.",
  other: client ? { "google-adsense-account": client } : undefined,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {client && (
          <script
            async
            crossOrigin="anonymous"
            src={
              "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
              client
            }
          />
        )}
      </head>
      <body id="top" className={fontVariables}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <ReadingList>
            <RouteMotion />
            <a className="skip" href="#main">
              Skip to content
            </a>
            <Header
              library={library.map(
                ({
                  href,
                  title,
                  category,
                  tags,
                  excerpt,
                  image,
                  readingTime,
                }) => ({
                  image,
                  readingTime,
                  href,
                  title,
                  category,
                  tags,
                  excerpt,
                }),
              )}
              services={services}
              sections={sections}
              company={company}
            />
            <main id="main" className="wrap">
              {children}
            </main>
            <footer className="siteFooter">
              <div className="wrap">
                <div className="footgrid">
                  <div className="signature">
                    <Brand />
                    <p>
                      Practical guides to work, residence and everyday life in
                      Europe.
                    </p>
                    <a className="emailLink" href={"mailto:" + CONTACT_EMAIL}>
                      {CONTACT_EMAIL}
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                  {Object.entries({
                    Explore: [...sections, ...company],
                    Services: services,
                    Policies: policies,
                  }).map(([name, links]) => (
                    <FooterGroup key={name} title={name}>
                      {links.map(([url, label]) => (
                        <PageLink prefetch={false} key={url} href={url}>
                          {label}
                        </PageLink>
                      ))}
                      {name === "Policies" && <PrivacyChoices />}
                    </FooterGroup>
                  ))}
                </div>
                <div className="copyright">
                  <span>© {new Date().getFullYear()} EU Prime Serwis</span>
                  <span>{registration}</span>
                  <a href="#top" className="toTop">
                    Back to top <ArrowUp size={18} />
                  </a>
                </div>
              </div>
            </footer>
          </ReadingList>
        </ThemeProvider>
      </body>
    </html>
  );
}
