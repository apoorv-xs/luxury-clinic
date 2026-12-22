import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { clinicConfig } from "@/config/site.config";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap"
});

const OG_IMAGE_URL = "https://apoorv-xs.github.io/luxury-clinic/og-image.png";

export const metadata: Metadata = {
  title: `${clinicConfig.clinicName} | ${clinicConfig.tagline}`,
  description: clinicConfig.heroSubline,
  openGraph: {
    type: "website",
    title: `${clinicConfig.clinicName} | ${clinicConfig.tagline}`,
    description: clinicConfig.heroSubline,
    url: "https://apoorv-xs.github.io/luxury-clinic/",
    siteName: clinicConfig.clinicName,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: `${clinicConfig.clinicName} sanctuary reception`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${clinicConfig.clinicName} | ${clinicConfig.tagline}`,
    description: clinicConfig.heroSubline,
    images: [OG_IMAGE_URL]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const key = clinicConfig.themeStorageKey;
  return (
    <html
      lang="en"
      data-theme="day"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/luxury-clinic/images/clinic-treatment.webp" />
        <link rel="preload" as="image" href="/luxury-clinic/images/clinic-hero.webp" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('${key}');if(t==='night'||t==='day'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`
          }}
        />
        {children}
      </body>
    </html>
  );
}
