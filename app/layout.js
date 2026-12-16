import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import { SITE, whatsappUrl } from "@/lib/data";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const shareTitle = `${SITE.name} — Architecture, urbanisme & ingénierie`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${shareTitle} à Niamey`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    title: shareTitle,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Vue aérienne du projet BCEAO de Tahoua" }],
  },
  twitter: { card: "summary_large_image" },
};

// Données structurées (référencement local) : nom, téléphones, e-mail et adresse viennent de SITE.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: SITE.fullName,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/logo/ataia.png`,
  image: `${SITE.url}/og.jpg`,
  telephone: SITE.contact.phones.map((p) => p.tel),
  email: SITE.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.contact.addressLines[0].replace(" — ", ", "),
    addressLocality: "Niamey",
    addressCountry: "NE",
  },
  areaServed: { "@type": "Country", name: "Niger" },
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", url: whatsappUrl(), availableLanguage: "fr" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#20201D",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${inter.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('rv-on');}",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
