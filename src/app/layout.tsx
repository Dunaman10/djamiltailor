import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/lib/business";
import { JsonLd } from "@/components/JsonLd";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.djamiltailor.biz.id"),
  title: "Djamil Busana Tailor | Penjahit Kebaya, Seragam, Kemeja & Permak Depok",
  description:
    "Penjahit berpengalaman di Pondok Petir, Bojongsari, Depok. Melayani jahit kebaya, baju mengajar & seragam, kemeja kerja & sehari-hari, serta permak presisi. Buka setiap hari 08.00–23.00 WIB.",
  alternates: {
    canonical: "https://www.djamiltailor.biz.id/",
  },
  verification: {
    google: "j7Vv_6qIrZ3Bc2hcHssF2U4uqW130u-ayL9AB2d0nQs",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.djamiltailor.biz.id/",
    siteName: BUSINESS.name,
    title: "Djamil Busana Tailor | Penjahit Presisi di Bojongsari, Depok",
    description:
      "Jahit kebaya, baju mengajar & seragam, kemeja kerja & sehari-hari, serta permak rapi dengan pengalaman puluhan tahun. Konsultasi langsung via WhatsApp.",
    images: [
      {
        url: "https://www.djamiltailor.biz.id/images/logo.jpg",
        width: 1024,
        height: 1024,
        alt: "Logo Djamil Busana Tailor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Djamil Busana Tailor | Penjahit Presisi di Bojongsari, Depok",
    description:
      "Jahit kebaya, baju mengajar & seragam, kemeja kerja & sehari-hari, serta permak rapi dengan pengalaman puluhan tahun.",
    images: ["https://www.djamiltailor.biz.id/images/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-[#FAF8F4] font-sans text-[#1C1B19] antialiased selection:bg-[#7A5C38] selection:text-[#FAF8F4]">
        <AnalyticsProvider />
        {children}
      </body>
    </html>
  );
}
