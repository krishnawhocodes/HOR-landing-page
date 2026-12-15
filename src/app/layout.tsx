import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-dm-serif",
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title = "House of Rivaem — Apparel Manufacturing & Branding Solutions";
const description =
  "B2B apparel manufacturing, private label, printing, embroidery and packaging for fashion brands, startups and retailers. MOQ 50 pcs / single colour. New Delhi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://houseofrivaem.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://houseofrivaem.com",
    siteName: "House of Rivaem",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "House of Rivaem" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
