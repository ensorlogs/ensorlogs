import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Press_Start_2P, VT323 } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SiteLoader from "@/components/site/SiteLoader";
import ChatWidget from "@/components/site/ChatWidget";
import TrackPageview from "@/components/site/TrackPageview";
import "../../globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const description = t("description");
  const title = t("title");
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "https://ensorlogs.com"),
    title: {
      default: title,
      template: "%s — Ensor.Logs",
    },
    description,
    keywords: [
      "IA para negocios",
      "inteligencia artificial empresas",
      "automatización con IA",
      "desarrollo web Venezuela",
      "desarrollo web República Dominicana",
      "apps Venezuela",
      "sistemas a medida RD",
      "desarrollo web Punta Cana",
      "domótica Venezuela",
      "domótica República Dominicana",
      "domótica Punta Cana",
      "sistemas El Hatillo",
      "soporte IT Caracas",
      "PropTech Punta Cana",
      "automatización hogar",
      "trabajo remoto EE.UU.",
      "Ensor",
      "ensorlogs",
    ],
    alternates: {
      languages: {
        es: "/",
        "es-VE": "/",
        "es-DO": "/",
        en: "/en",
        "x-default": "/",
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
    openGraph: {
      siteName: "Ensor.Logs",
      title,
      description,
      type: "website",
      images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: title }],
      locale: locale === "en" ? "en_US" : "es_ES",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-cover.jpg"],
    },
    other: {
      "geo.region": "VE",
      "geo.placename": "El Hatillo, Caracas, Venezuela",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${pressStart.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://ensorlogs.com/#website",
                  url: "https://ensorlogs.com/",
                  name: "Ensor.Logs",
                  description:
                    locale === "en"
                      ? "Ensor — systems engineer. Applied AI for business, web & app development, domotics, self-hosting and data. Venezuela and Dominican Republic."
                      : "Ensor — ingeniero de sistemas. IA aplicada a negocios, desarrollo web y apps, domótica, self-hosting y data. Venezuela y República Dominicana.",
                  inLanguage: ["es", "en"],
                  publisher: { "@id": "https://ensorlogs.com/#services" },
                },
                {
                  "@type": "Person",
                  "@id": "https://ensorlogs.com/#ensor",
                  name: "Ensor",
                  url: "https://ensorlogs.com/",
                  image: "https://ensorlogs.com/ensor-avatar.webp",
                  description:
                    locale === "en"
                      ? "Systems engineer with 10+ years applying technology to real-world sectors: data, real estate and tourism."
                      : "Ingeniero de sistemas con más de 10 años aplicando tecnología en sectores reales: data, inmobiliaria y turismo.",
                  jobTitle:
                    locale === "en"
                      ? "Systems Engineer — AI & Web Development"
                      : "Ingeniero de Sistemas — IA y Desarrollo Web",
                  nationality: { "@type": "Country", name: "Venezuela" },
                  knowsAbout: [
                    "Artificial Intelligence",
                    "AI agents",
                    "Web development",
                    "Next.js",
                    "Python",
                    "Home automation",
                    "IoT",
                    "Self-hosting",
                    "Data analytics",
                    "Power BI",
                    "Digital marketing",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "El Hatillo",
                    addressRegion: "Caracas",
                    addressCountry: "VE",
                  },
                  sameAs: [
                    "https://github.com/ensorlogs",
                    "https://www.instagram.com/ensorlogs/",
                    "https://www.youtube.com/@ensorlogs",
                    "https://www.tiktok.com/@ensorlogs",
                    "https://linkedin.com/in/ensorlogs",
                  ],
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://ensorlogs.com/#services",
                  name: "Ensor.Logs",
                  url: "https://ensorlogs.com/",
                  description:
                    locale === "en"
                      ? "AI applied to business, custom web & app development, domotics and IoT, servers and self-hosting, data analytics and digital marketing."
                      : "IA aplicada a negocios, desarrollo web y apps a medida, domótica e IoT, servidores y self-hosting, analítica de datos y marketing digital.",
                  founder: { "@id": "https://ensorlogs.com/#ensor" },
                  sameAs: [
                    "https://github.com/ensorlogs",
                    "https://www.instagram.com/ensorlogs/",
                    "https://www.youtube.com/@ensorlogs",
                    "https://www.tiktok.com/@ensorlogs",
                    "https://linkedin.com/in/ensorlogs",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "El Hatillo",
                    addressRegion: "Caracas",
                    addressCountry: "VE",
                  },
                  areaServed: [
                    { "@type": "Country", name: "Venezuela" },
                    { "@type": "Country", name: "Dominican Republic" },
                    { "@type": "City", name: "Punta Cana" },
                    {
                      "@type": "Country",
                      name: "United States",
                      description: "remote work",
                    },
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name:
                      locale === "en"
                        ? "Technology services"
                        : "Servicios de tecnología",
                    itemListElement: [
                      "Applied AI for business — agents, chatbots, AI in existing systems",
                      "Web & app development — Next.js, Angular, Python",
                      "Domotics & IoT — smart homes, sensors, cameras, networks",
                      "Servers & self-hosting — homelab, private cloud, VPS",
                      "Data & marketing — Power BI dashboards, report automation",
                    ].map((name) => ({
                      "@type": "Offer",
                      itemOffered: { "@type": "Service", name },
                    })),
                  },
                  serviceType: [
                    "Inteligencia Artificial aplicada a negocios",
                    "Desarrollo Web",
                    "Apps y sistemas a medida",
                    "Automatización de procesos con IA",
                    "Domótica e IoT",
                    "Cámaras y Redes",
                    "Marketing Digital",
                    "Data Analytics",
                  ],
                },
              ],
            }),
          }}
        />
        <NextIntlClientProvider>
          <SiteLoader />
          <Header />
          <main id="content" className="landing-light w-full flex-1">
            {children}
          </main>
          <Footer />
          <ChatWidget />
          <TrackPageview />
          <Analytics />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
