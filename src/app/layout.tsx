import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import { localBusinessSchema } from "@/lib/jsonld";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — CCTV Cameras, DVRs & Intercoms in Kenya`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "CCTV Kenya",
    "CCTV cameras Nairobi",
    "security cameras Kenya",
    "CCTV installation Kenya",
    "Dahua intercom Kenya",
    "solar CCTV camera",
    "DVR Kenya",
    "UNIRESP",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — CCTV Cameras, DVRs & Intercoms in Kenya`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — CCTV Cameras & Installation in Kenya`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
