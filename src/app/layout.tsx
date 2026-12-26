import type { Metadata } from "next";
import "./globals.css";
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
import { Header, Brand, ReadingList } from "@/components/journal/Navigation";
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
      <body className={fontVariables}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <ReadingList>
            <a className="skip" href="#main">
              Skip to content
            </a>
            <Header
              library={library.map(
                ({ href, title, category, tags, excerpt }) => ({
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
            <footer>
              <div className="wrap">
                <div className="footgrid">
                  <div>
                    <Brand />
                    <p>
                      Practical guides to work, residence and everyday life in
                      Europe.
                    </p>
                    <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
                  </div>
                  {Object.entries({
                    Explore: [...sections, ...company],
                    Services: services,
                    Policies: policies,
                  }).map(([name, links]) => (
                    <div key={name}>
                      <strong>{name}</strong>
                      {links.map(([url, label]) => (
                        <a key={url} href={url}>
                          {label}
                        </a>
                      ))}
                      {name === "Policies" && <PrivacyChoices />}
                    </div>
                  ))}
                </div>
                <div className="copyright">
                  <span>© {new Date().getFullYear()} EU Prime Serwis</span>
                  <span>{registration}</span>
                </div>
              </div>
            </footer>
          </ReadingList>
        </ThemeProvider>
      </body>
    </html>
  );
}
