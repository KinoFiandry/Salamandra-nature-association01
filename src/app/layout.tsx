import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { Navbar } from "@/components/Navbar";
import VisitTracker from "@/components/VisitTracker";
import BackToTop from "@/components/BackToTop";

const SITE_URL = "https://salamandranature.org"; // Remplacez par votre domaine définitif si vous en achetez un

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Salamandra Nature | Protection des tortues et de la biodiversité à Madagascar",
    template: "%s | Salamandra Nature",
  },
  description:
    "Association à but non lucratif engagée en France et à Madagascar pour la conservation des tortues terrestres endémiques (Sokake, Sokapila), la préservation des habitats naturels et le développement durable.",
  keywords: [
    "salamandranature",
    "Salamandra Nature",
    "Association Salamandra Nature",
    "Salamandra Nature",
    "Association Salamandra Nature",
    "tortues Madagascar",
    "Sokake",
    "Sokapila",
    "Astrochelys radiata",
    "Pyxis arachnoides",
    "conservation biodiversité Madagascar",
    "protection environnement Madagascar",
  ],
  openGraph: {
    title: "Salamandra Nature",
    description:
      "Association engagée en France et à Madagascar pour la protection des tortues terrestres endémiques et de la biodiversité.",
    url: SITE_URL,
    siteName: "Salamandra Nature",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
        alt: "Logo Salamandra Nature",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Salamandra Nature",
    alternateName: [
      "salamandranature",
      "Salamandra Nature Association",
      "Association Salamandra Nature",
    ],
    url: SITE_URL,
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Salamandra Nature",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    foundingDate: "2004",
    email: "salamandra.nature2@gmail.com",
    telephone: "+33665442947",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Résidence les Villas de Saint Florent",
      postalCode: "20232",
      addressLocality: "OLETTA",
      addressCountry: "FR",
    },
    sameAs: [
      "https://web.facebook.com/SalamandraNature", // Remplacez par vos vrais liens sociaux
      "https://instagram.com...",
    ],
  };

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://supabase.co" />
        <link rel="preconnect" href="https://unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://supabase.co" />
        {/* Anti-flash: apply theme class before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d)){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        {/* Données structurées Google (Site Web + Organisation ONG) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteJsonLd, organizationJsonLd]),
          }}
        />
      </head>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="bd492751-bbb2-4296-9351-6b26737eb5c7"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <ThemeProvider>
          <I18nProvider>
            <VisitTracker />
            <Navbar />
            {children}
            <BackToTop />
          </I18nProvider>
        </ThemeProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
