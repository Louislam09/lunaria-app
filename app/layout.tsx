import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lunaria - Rastrea Tu Ciclo Menstrual con Precisión",
  description: "Tu compañera digital para entender y predecir tu ciclo menstrual. Privado, inteligente y diseñado para ti. Disponible gratis en Google Play.",
  keywords: [
    "app ciclo menstrual",
    "calendario menstrual",
    "predicción ovulación",
    "app período",
    "period tracker",
    "menstrual cycle app",
    "ovulation calendar",
    "fertility tracker",
    "Lunaria",
  ],
  authors: [{ name: "Luis Martinez" }],
  creator: "Luis Martinez",
  publisher: "Lunaria",
  metadataBase: new URL("https://lunaria-app.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "es": "/",
      "en": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    alternateLocale: ["en_US"],
    url: "https://lunaria-app.vercel.app",
    title: "Lunaria - Rastrea Tu Ciclo Menstrual con Precisión",
    description: "Tu compañera digital para entender y predecir tu ciclo menstrual. Privado, inteligente y diseñado para ti.",
    siteName: "Lunaria",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Lunaria App Icon",
      },
      {
        url: "/store-logo.png",
        width: 1024,
        height: 500,
        alt: "Lunaria App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lunaria - Rastrea Tu Ciclo Menstrual con Precisión",
    description: "Tu compañera digital para entender y predecir tu ciclo menstrual. Privado, inteligente y diseñado para ti.",
    images: ["/store-logo.png"],
    creator: "@luismartinez",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Lunaria",
  },
  applicationName: "Lunaria",
  category: "Health & Fitness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              name: "Lunaria",
              description: "Tu compañera digital para entender y predecir tu ciclo menstrual. Privado, inteligente y diseñado para ti.",
              applicationCategory: "HealthApplication",
              operatingSystem: "Android",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "1000",
              },
              author: {
                "@type": "Person",
                name: "Luis Martinez",
              },
              downloadUrl: "https://play.google.com/store/apps/details?id=com.louislam09.lunaria",
              screenshot: [
                "https://lunaria-app.vercel.app/store-images/es/1.png",
                "https://lunaria-app.vercel.app/store-images/es/2.png",
                "https://lunaria-app.vercel.app/store-images/es/3.png",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
