import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/store";
import { siteUrl } from "@/lib/format";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ProdNxt Academy | Product & AI Training Partnerships", template: "%s · ProdNxt Academy" },
  description:
    "ProdNxt Academy runs standalone Product Management and Applied AI bootcamps for colleges and universities, and hands-on training for employees.",
  keywords: ["college bootcamps", "employee upskilling", "AI training", "product management training", "ProdNxt Academy"],
  openGraph: {
    type: "website",
    siteName: "ProdNxt Academy",
    title: "ProdNxt Academy | Product & AI Training Partnerships",
    description: "Instructor-led Product Management and Applied AI bootcamps for colleges, plus practical training for workplace teams.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F7F7FB", width: "device-width", initialScale: 1 };

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-primary btn-sm">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer site={content.site} />
      </body>
    </html>
  );
}
