import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

/**
 * Three voices, and the brief is resolved in the gap between two of them.
 *
 * The client's rule was that the theme should follow the logo. The first build
 * read that as "make everything as loud as the mark" -- sticker borders, hard
 * offset shadows, a black grotesque set enormous -- and it came back reading as
 * 1990s merch rather than as a house you would want to work in.
 *
 * The mark is still the loudest thing here. It is now the ONLY loud thing.
 * Everything around it is quiet, exact and expensive, which is what makes a
 * hand-painted mark read as deliberate instead of dated: the same move a
 * fashion house makes when it puts a scrawl on a very clean campaign.
 *
 * Bodoni Moda is the fashion voice -- a Didone, the face of the industry this
 * unit makes for, and the thing that says at a glance that the subject is
 * garments and not light engineering.
 *
 * IBM Plex Mono is the floor: station numbers, dockets, specifications,
 * measurements. Everything a real unit writes down is set in it.
 *
 * Inter is the reading voice, and the quiet tie to the parent company, whose
 * site uses nothing else.
 */
const display = Bodoni_Moda({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  /* Plex Mono is not variable, so every weight listed here is another file
     fetched. The page uses two. */
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://houseofrivaem.com"),
  title: "House of Rivaem — garment manufacturing and product development",
  description:
    "The manufacturing and product development unit of Rivaem. A drawing goes in at one end of the floor and a finished run comes out of the other: development, patterns, sampling, cutting, stitching, finishing, quality and dispatch.",
  openGraph: {
    title: "House of Rivaem — garment manufacturing and product development",
    description:
      "The unit that takes a drawing to a sample, and a sample to a run.",
    url: "https://houseofrivaem.com",
    siteName: "House of Rivaem",
    type: "website",
    images: [
      { url: "/share.jpg", width: 1200, height: 630, alt: "House of Rivaem" },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/share.jpg"] },
  icons: { icon: "/logos/hor.png" },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${body.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
